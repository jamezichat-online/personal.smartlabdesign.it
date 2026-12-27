var Mi=Uint8Array,ws=Uint16Array,h1=Int32Array,em=new Mi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),tm=new Mi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),u1=new Mi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),nm=function(n,e){for(var t=new ws(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new h1(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},im=nm(em,2),rm=im.b,d1=im.r;rm[28]=258,d1[258]=28;var am=nm(tm,0),p1=am.b,K_=am.r,ku=new ws(32768);for(Lt=0;Lt<32768;++Lt)Er=(Lt&43690)>>1|(Lt&21845)<<1,Er=(Er&52428)>>2|(Er&13107)<<2,Er=(Er&61680)>>4|(Er&3855)<<4,ku[Lt]=((Er&65280)>>8|(Er&255)<<8)>>1;var Er,Lt,ko=(function(n,e,t){for(var i=n.length,r=0,a=new ws(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new ws(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new ws(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[ku[u]>>l]=c}else for(o=new ws(i),r=0;r<i;++r)n[r]&&(o[r]=ku[s[n[r]-1]++]>>15-n[r]);return o}),Vo=new Mi(288);for(Lt=0;Lt<144;++Lt)Vo[Lt]=8;var Lt;for(Lt=144;Lt<256;++Lt)Vo[Lt]=9;var Lt;for(Lt=256;Lt<280;++Lt)Vo[Lt]=7;var Lt;for(Lt=280;Lt<288;++Lt)Vo[Lt]=8;var Lt,sm=new Mi(32);for(Lt=0;Lt<32;++Lt)sm[Lt]=5;var Lt;var f1=ko(Vo,9,1);var m1=ko(sm,5,1),Bu=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Gi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Ou=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},g1=function(n){return(n+7)/8|0},v1=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Mi(n.subarray(e,t))};var y1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Hi=function(n,e,t){var i=new Error(e||y1[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Hi),!t)throw i;return i},x1=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,m=e.d,v=e.m,p=e.n;if(!r||h&&!f)return o?new Mi(0):t.subarray(0,e.b||0);o&&(t=new Mi(r*3));var g=function(O){var C=t.length;if(O>C){var I=new Mi(Math.max(C*2,O));I.set(t),t=I}};do{if(!f){h=Gi(n,u,1);var y=Gi(n,u+1,3);if(u+=3,y)if(y==1)f=f1,m=m1,v=9,p=5;else if(y==2){var w=Gi(n,u,31)+257,A=Gi(n,u+10,15)+4,b=w+Gi(n,u+5,31)+1;u+=14;for(var U=new Mi(b),z=new Mi(19),H=0;H<A;++H)z[u1[H]]=Gi(n,u+H*3,7);u+=A*3;for(var Y=Bu(z),te=(1<<Y)-1,ee=ko(z,Y,1),H=0;H<b;){var ne=ee[Gi(n,u,te)];u+=ne&15;var x=ne>>4;if(x<16)U[H++]=x;else{var ae=0,re=0;for(x==16?(re=3+Gi(n,u,3),u+=2,ae=U[H-1]):x==17?(re=3+Gi(n,u,7),u+=3):x==18&&(re=11+Gi(n,u,127),u+=7);re--;)U[H++]=ae}}var q=U.subarray(0,w),X=U.subarray(w);v=Bu(q),p=Bu(X),f=ko(q,v,1),m=ko(X,p,1)}else Hi(1);else{var x=g1(u)+4,M=n[x-4]|n[x-3]<<8,E=x+M;if(E>r){l&&Hi(0);break}c&&g(d+M),t.set(n.subarray(x,Math.min(E,x+t.length-d)),d),e.b=d+=M,e.p=u=E*8,e.f=h;continue}if(u>s){l&&Hi(0);break}}c&&g(d+131072);for(var Z=(1<<v)-1,j=(1<<p)-1,J=u;;J=u){var ae=f[Ou(n,u)&Z],ie=ae>>4;if(u+=ae&15,u>s){l&&Hi(0);break}if(ae||Hi(2),ie<256)t[d++]=ie;else if(ie==256){J=u,f=null;break}else{var oe=ie-254;if(ie>264){var H=ie-257,le=em[H];oe=Gi(n,u,(1<<le)-1)+rm[H],u+=le}var S=m[Ou(n,u)&j],T=S>>4;S||Hi(3),u+=S&15;var X=p1[T];if(T>3){var le=tm[T];X+=Ou(n,u)&(1<<le)-1,u+=le}if(u>s){l&&Hi(0);break}c&&g(d+131072);var N=d+oe;if(d<X){var k=a-X,R=Math.min(X,N);for(k+d<0&&Hi(3);d<R;++d)t[d]=i[k+d]}for(;d<N;++d)t[d]=t[d-X]}}e.l=f,e.p=J,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=m,e.n=p)}while(!h&&(c||d<t.length));return d!=t.length&&o?v1(t,0,d):t.subarray(0,d)};var _1=new Mi(0);var M1=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Hi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},b1=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function om(n,e){var t=M1(n),i=n.length-t-8,r=b1(n);return(i<0||r>i*1032)&&Hi(6,"invalid gzip data"),x1(n.subarray(t,-8),{i:2},e&&e.out||new Mi(r),e&&e.dictionary)}var S1=typeof TextDecoder<"u"&&new TextDecoder,w1=0;try{S1.decode(_1,{stream:!0}),w1=1}catch{}var gc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?om(e):e).slice().buffer};var Gm=0,Ed=1,Hm=2;var Cd=1,Sh=2,fr=3,eo=0,ui=1,zt=2,_a=0,Ml=1,Rd=2,Ld=3,Pd=4,wh=5,to=100,Wm=101,qm=102,Xm=103,jm=104,Th=200,Ym=201,$m=202,Zm=203,Ah=204,bl=205,Jm=206,Km=207,Qm=208,e0=209,t0=210,n0=211,i0=212,r0=213,a0=214,Eh=0,Ch=1,Rh=2,Sl=3,Lh=4,Ph=5,Ih=6,Dh=7,s0=0,o0=1,l0=2,Gr=0,c0=1,h0=2,u0=3,Uh=4,d0=5,p0=6,f0=7,md="attached",m0="detached",Id=300,Ka=301,Qa=302,Nh=303,Fh=304,wl=306,Gn=1e3,Vs=1001,Wc=1002,Di=1003,g0=1004;var Tl=1005;var An=1006,zh=1007;var Yi=1008;var $i=1009,Dd=1010,Ud=1011,no=1012,Bh=1013,Ma=1014,Zn=1015,Jn=1016,Oh=1017,kh=1018,io=1020,Nd=35902,v0=1021,y0=1022,fn=1023,x0=1024,_0=1025,Gs=1026,Wa=1027,ro=1028,Vh=1029,M0=1030,Fd=1031;var zd=1033,Gh=33776,Hh=33777,Wh=33778,qh=33779,Bd=35840,Od=35841,kd=35842,Vd=35843,Gd=36196,Hd=37492,Wd=37496,qd=37808,Xd=37809,jd=37810,Yd=37811,$d=37812,Zd=37813,Jd=37814,Kd=37815,Qd=37816,ep=37817,tp=37818,np=37819,ip=37820,rp=37821,Xh=36492,ap=36494,sp=36495,b0=36283,op=36284,lp=36285,cp=36286;var Jo=2300,qc=2301,Hc=2302,gd=2400,vd=2401,yd=2402;var S0=3201;var w0=0,T0=1,Hr="",ln="srgb",qa="srgb-linear",Ko="linear",Nt="srgb";var Ha=7680;var A0=512,E0=513,C0=514,hp=515,R0=516,L0=517,P0=518,I0=519,xd=35044;var up="300 es",Xa=2e3,Qo=2001,Fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lm=1234567,Os=Math.PI/180,Hs=180/Math.PI;function ba(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Yn[255&n]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[255&e]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[63&t|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[255&i]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function _d(n,e){return(n%e+e)%e}function Yo(n,e,t){return(1-t)*n+t*e}function zs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function li(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Xt={DEG2RAD:Os,RAD2DEG:Hs,generateUUID:ba,clamp:ht,euclideanModulo:_d,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Yo,damp:function(n,e,t,i){return Yo(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(_d(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(lm=n);let e=lm+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Os},radToDeg:function(n){return n*Hs},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),f=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:li,denormalize:zs},ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=r[0],p=r[3],g=r[6],y=r[1],x=r[4],M=r[7],E=r[2],w=r[5],A=r[8];return a[0]=s*v+o*y+l*E,a[3]=s*p+o*x+l*w,a[6]=s*g+o*M+l*A,a[1]=c*v+h*y+u*E,a[4]=c*p+h*x+u*w,a[7]=c*g+h*M+u*A,a[2]=d*v+f*y+m*E,a[5]=d*p+f*x+m*w,a[8]=d*g+f*M+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,f=c*a-s*l,m=t*u+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new Xe;function dp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function D0(){let n=Ws("canvas");return n.style.display="block",n}var cm={};function es(n){n in cm||(cm[n]=!0,console.warn(n))}function U0(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function N0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function F0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var hm=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),um=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T1(){let n={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Nt&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Nt&&(r.r=ks(r.r),r.g=ks(r.g),r.b=ks(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Ko:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qa]:{primaries:e,whitePoint:i,transfer:Ko,toXYZ:hm,fromXYZ:um,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:hm,fromXYZ:um,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var At=T1();function Ur(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function ks(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Ts,Xc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ts===void 0&&(Ts=Ws("canvas")),Ts.width=e.width,Ts.height=e.height;let i=Ts.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Ur(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ur(t[i]/255)):t[i]=Ur(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A1=0,el=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=ba(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Gu(r[s].image)):a.push(Gu(r[s]))}else a=Gu(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var E1=0,an=class n extends Fr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=ba(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case Vs:e.x=e.x<0?0:1;break;case Wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case Vs:e.y=e.y<0?0:1;break;case Wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null,an.DEFAULT_MAPPING=Id,an.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(f+1)/2,E=(g+1)/2,w=(h+d)/4,A=(u+v)/4,b=(m+p)/4;return x>M&&x>E?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=w/i,a=A/i):M>E?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=w/r,a=b/r):E<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(E),i=A/a,r=b/a),this.set(i,r,a,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends Fr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new an(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new el(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends jc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fa=class extends an{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Di,this.minFilter=Di,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qs=class extends an{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Di,this.minFilter=Di,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ct=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],f=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=m,void(e[t+3]=v);if(u!==v||l!==d||c!==f||h!==m){let p=1-o,g=l*d+c*f+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let E=Math.sqrt(x),w=Math.atan2(E,g*y);p=Math.sin(p*w)/E,o=Math.sin(o*w)/E}let M=o*y;if(l=l*p+d*M,c=c*p+f*M,h=h*p+m*M,u=u*p+v*M,p===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],f=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),f=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hu=new D,dm=new ct,hi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Wi):Wi.fromBufferAttribute(a,s),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vc.copy(i.boundingBox)),vc.applyMatrix4(e.matrixWorld),this.union(vc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),yc.subVectors(this.max,Go),As.subVectors(e.a,Go),Es.subVectors(e.b,Go),Cs.subVectors(e.c,Go),sa.subVectors(Es,As),oa.subVectors(Cs,Es),Oa.subVectors(As,Cs);let t=[0,-sa.z,sa.y,0,-oa.z,oa.y,0,-Oa.z,Oa.y,sa.z,0,-sa.x,oa.z,0,-oa.x,Oa.z,0,-Oa.x,-sa.y,sa.x,0,-oa.y,oa.x,0,-Oa.y,Oa.x,0];return!!Wu(t,As,Es,Cs,yc)&&(t=[1,0,0,0,1,0,0,0,1],!!Wu(t,As,Es,Cs,yc)&&(xc.crossVectors(sa,oa),t=[xc.x,xc.y,xc.z],Wu(t,As,Es,Cs,yc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Wi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cr=[new D,new D,new D,new D,new D,new D,new D,new D],Wi=new D,vc=new hi,As=new D,Es=new D,Cs=new D,sa=new D,oa=new D,Oa=new D,Go=new D,yc=new D,xc=new D,ka=new D;function Wu(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){ka.fromArray(n,a);let o=r.x*Math.abs(ka.x)+r.y*Math.abs(ka.y)+r.z*Math.abs(ka.z),l=e.dot(ka),c=t.dot(ka),h=i.dot(ka);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var C1=new hi,Ho=new D,qu=new D,Nn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):C1.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let t=Ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(qu)),this.expandByPoint(Ho.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rr=new D,Xu=new D,_c=new D,la=new D,ju=new D,Mc=new D,Yu=new D,zr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,t),Rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xu.copy(e).add(t).multiplyScalar(.5),_c.copy(t).sub(e).normalize(),la.copy(this.origin).sub(Xu);let a=.5*e.distanceTo(t),s=-this.direction.dot(_c),o=la.dot(this.direction),l=-la.dot(_c),c=la.lengthSq(),h=Math.abs(1-s*s),u,d,f,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Xu).addScaledVector(_c,d),f}intersectSphere(e,t){Rr.subVectors(e.center,this.origin);let i=Rr.dot(this.direction),r=Rr.dot(Rr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,t,i,r,a){ju.subVectors(t,e),Mc.subVectors(i,e),Yu.crossVectors(ju,Mc);let s,o=this.direction.dot(Yu);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}la.subVectors(this.origin,e);let l=s*this.direction.dot(Mc.crossVectors(la,Mc));if(l<0)return null;let c=s*this.direction.dot(ju.cross(la));if(c<0||l+c>o)return null;let h=-s*la.dot(Yu);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p)}set(e,t,i,r,a,s,o,l,c,h,u,d,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Rs.setFromMatrixColumn(e,0).length(),a=1/Rs.setFromMatrixColumn(e,1).length(),s=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,f=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,f=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R1,e,L1)}lookAt(e,t,i){let r=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),ca.crossVectors(i,bi),ca.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),ca.crossVectors(i,bi)),ca.normalize(),bc.crossVectors(bi,ca),r[0]=ca.x,r[4]=bc.x,r[8]=bi.x,r[1]=ca.y,r[5]=bc.y,r[9]=bi.y,r[2]=ca.z,r[6]=bc.z,r[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],y=i[3],x=i[7],M=i[11],E=i[15],w=r[0],A=r[4],b=r[8],U=r[12],z=r[1],H=r[5],Y=r[9],te=r[13],ee=r[2],ne=r[6],ae=r[10],re=r[14],q=r[3],X=r[7],Z=r[11],j=r[15];return a[0]=s*w+o*z+l*ee+c*q,a[4]=s*A+o*H+l*ne+c*X,a[8]=s*b+o*Y+l*ae+c*Z,a[12]=s*U+o*te+l*re+c*j,a[1]=h*w+u*z+d*ee+f*q,a[5]=h*A+u*H+d*ne+f*X,a[9]=h*b+u*Y+d*ae+f*Z,a[13]=h*U+u*te+d*re+f*j,a[2]=m*w+v*z+p*ee+g*q,a[6]=m*A+v*H+p*ne+g*X,a[10]=m*b+v*Y+p*ae+g*Z,a[14]=m*U+v*te+p*re+g*j,a[3]=y*w+x*z+M*ee+E*q,a[7]=y*A+x*H+M*ne+E*X,a[11]=y*b+x*Y+M*ae+E*Z,a[15]=y*U+x*te+M*re+E*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+a*s*d-r*s*f+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*f-a*s*u+i*s*f+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=u*p*c-v*d*c+v*l*f-o*p*f-u*l*g+o*d*g,x=m*d*c-h*p*c-m*l*f+s*p*f+h*l*g-s*d*g,M=h*v*c-m*u*c+m*o*f-s*v*f-h*o*g+s*u*g,E=m*u*l-h*v*l-m*o*d+s*v*d+h*o*p-s*u*p,w=t*y+i*x+r*M+a*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(v*d*a-u*p*a-v*r*f+i*p*f+u*r*g-i*d*g)*A,e[2]=(o*p*a-v*l*a+v*r*c-i*p*c-o*r*g+i*l*g)*A,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*f-i*l*f)*A,e[4]=x*A,e[5]=(h*p*a-m*d*a+m*r*f-t*p*f-h*r*g+t*d*g)*A,e[6]=(m*l*a-s*p*a-m*r*c+t*p*c+s*r*g-t*l*g)*A,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*f+t*l*f)*A,e[8]=M*A,e[9]=(m*u*a-h*v*a-m*i*f+t*v*f+h*i*g-t*u*g)*A,e[10]=(s*v*a-m*o*a+m*i*c-t*v*c-s*i*g+t*o*g)*A,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*f-t*o*f)*A,e[12]=E*A,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*p+t*u*p)*A,e[14]=(m*o*r-s*v*r-m*i*l+t*v*l+s*i*p-t*o*p)*A,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,f=a*h,m=a*u,v=s*h,p=s*u,g=o*u,y=l*c,x=l*h,M=l*u,E=i.x,w=i.y,A=i.z;return r[0]=(1-(v+g))*E,r[1]=(f+M)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(f-M)*w,r[5]=(1-(d+g))*w,r[6]=(p+y)*w,r[7]=0,r[8]=(m+x)*A,r[9]=(p-y)*A,r[10]=(1-(d+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Rs.set(r[0],r[1],r[2]).length(),s=Rs.set(r[4],r[5],r[6]).length(),o=Rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],qi.copy(this);let l=1/a,c=1/s,h=1/o;return qi.elements[0]*=l,qi.elements[1]*=l,qi.elements[2]*=l,qi.elements[4]*=c,qi.elements[5]*=c,qi.elements[6]*=c,qi.elements[8]*=h,qi.elements[9]*=h,qi.elements[10]*=h,t.setFromRotationMatrix(qi),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),f,m;if(o===Xa)f=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Qo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,f=(i+r)*h,m,v;if(o===Xa)m=(s+a)*u,v=-2*u;else{if(o!==Qo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rs=new D,qi=new Ie,R1=new D(0,0,0),L1=new D(1,1,1),ca=new D,bc=new D,bi=new D,pm=new Ie,fm=new ct,En=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fm.setFromEuler(this),this.setFromQuaternion(fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var tl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},P1=0,mm=new D,Ls=new ct,Lr=new Ie,Sc=new D,Wo=new D,I1=new D,D1=new ct,gm=new D(1,0,0),vm=new D(0,1,0),ym=new D(0,0,1),xm={type:"added"},U1={type:"removed"},Ps={type:"childadded",child:null},$u={type:"childremoved",child:null},Vn=class n extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new En,i=new ct,r=new D(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Xe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(gm,e)}rotateY(e){return this.rotateOnAxis(vm,e)}rotateZ(e){return this.rotateOnAxis(ym,e)}translateOnAxis(e,t){return mm.copy(e).applyQuaternion(this.quaternion),this.position.add(mm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gm,e)}translateY(e){return this.translateOnAxis(vm,e)}translateZ(e){return this.translateOnAxis(ym,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sc.copy(e):Sc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lr.lookAt(Wo,Sc,this.up):Lr.lookAt(Sc,Wo,this.up),this.quaternion.setFromRotationMatrix(Lr),r&&(Lr.extractRotation(r.matrixWorld),Ls.setFromRotationMatrix(Lr),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xm),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(U1),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xm),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,I1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,D1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Vn.DEFAULT_UP=new D(0,1,0),Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new D,Pr=new D,Zu=new D,Ir=new D,Is=new D,Ds=new D,_m=new D,Ju=new D,Ku=new D,Qu=new D,ed=new ut,td=new ut,nd=new ut,ji=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Xi.subVectors(e,t),r.cross(Xi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Xi.subVectors(r,t),Pr.subVectors(i,t),Zu.subVectors(e,t);let s=Xi.dot(Xi),o=Xi.dot(Pr),l=Xi.dot(Zu),c=Pr.dot(Pr),h=Pr.dot(Zu),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ir)!==null&&Ir.x>=0&&Ir.y>=0&&Ir.x+Ir.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ir.x),l.addScaledVector(s,Ir.y),l.addScaledVector(o,Ir.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return ed.setScalar(0),td.setScalar(0),nd.setScalar(0),ed.fromBufferAttribute(e,t),td.fromBufferAttribute(e,i),nd.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(ed,a.x),s.addScaledVector(td,a.y),s.addScaledVector(nd,a.z),s}static isFrontFacing(e,t,i,r){return Xi.subVectors(i,t),Pr.subVectors(e,t),Xi.cross(Pr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),.5*Xi.cross(Pr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Is.subVectors(r,i),Ds.subVectors(a,i),Ju.subVectors(e,i);let l=Is.dot(Ju),c=Ds.dot(Ju);if(l<=0&&c<=0)return t.copy(i);Ku.subVectors(e,r);let h=Is.dot(Ku),u=Ds.dot(Ku);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Is,s);Qu.subVectors(e,a);let f=Is.dot(Qu),m=Ds.dot(Qu);if(m>=0&&f<=m)return t.copy(a);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ds,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return _m.subVectors(a,r),o=(u-h)/(u-h+(f-m)),t.copy(r).addScaledVector(_m,o);let g=1/(p+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(Is,s).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ha={h:0,s:0,l:0},wc={h:0,s:0,l:0};function id(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=At.workingColorSpace){if(e=_d(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=id(s,a,e+1/3),this.g=id(s,a,e),this.b=id(s,a,e-1/3)}return At.toWorkingColorSpace(this,r),this}setStyle(e,t=ln){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=z0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return At.fromWorkingColorSpace($n.copy(this),e),65536*Math.round(ht(255*$n.r,0,255))+256*Math.round(ht(255*$n.g,0,255))+Math.round(ht(255*$n.b,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace($n.copy(this),t);let i=$n.r,r=$n.g,a=$n.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=ln){At.fromWorkingColorSpace($n.copy(this),e);let t=$n.r,i=$n.g,r=$n.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(ha),this.setHSL(ha.h+e,ha.s+t,ha.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ha),e.getHSL(wc);let i=Yo(ha.h,wc.h,t),r=Yo(ha.s,wc.s,t),a=Yo(ha.l,wc.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new Ve;Ve.NAMES=z0;var N1=0,ma=class extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=ba(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ha&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ha&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ha&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fi=class extends ma{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dr=F1();function F1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function z1(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ht(n,-65504,65504),Dr.floatView[0]=n;let e=Dr.uint32View[0],t=e>>23&511;return Dr.baseTable[t]+((8388607&e)>>Dr.shiftTable[t])}function B1(n){let e=n>>10;return Dr.uint32View[0]=Dr.mantissaTable[Dr.offsetTable[e]+(1023&n)]+Dr.exponentTable[e],Dr.floatView[0]}var ao={toHalfFloat:z1,fromHalfFloat:B1},Mn=new D,Tc=new ye,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xd,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tc.fromBufferAttribute(this,t),Tc.applyMatrix3(e),this.setXY(t,Tc.x,Tc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=li(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=li(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=li(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=li(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=li(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=li(t,this.array),i=li(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=li(t,this.array),i=li(i,this.array),r=li(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=li(t,this.array),i=li(i,this.array),r=li(r,this.array),a=li(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xd&&(e.usage=this.usage),e}};var nl=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var il=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ze=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},O1=0,Pi=new Ie,rd=new Vn,Us=new D,Si=new hi,qo=new hi,Un=new D,mt=class n extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=ba(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?il:nl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Xe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Si.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];qo.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(Si.min,qo.min),Si.expandByPoint(Un),Un.addVectors(Si.max,qo.max),Si.expandByPoint(Un)):(Si.expandByPoint(qo.min),Si.expandByPoint(qo.max))}Si.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Un.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Un));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Un.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(e,c),Un.add(Us)),r=Math.max(r,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let b=0;b<i.count;b++)o[b]=new D,l[b]=new D;let c=new D,h=new D,u=new D,d=new ye,f=new ye,m=new ye,v=new D,p=new D;function g(b,U,z){c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,z),d.fromBufferAttribute(a,b),f.fromBufferAttribute(a,U),m.fromBufferAttribute(a,z),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let H=1/(f.x*m.y-m.x*f.y);isFinite(H)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(H),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(H),o[b].add(v),o[U].add(v),o[z].add(v),l[b].add(p),l[U].add(p),l[z].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,U=y.length;b<U;++b){let z=y[b],H=z.start;for(let Y=H,te=H+z.count;Y<te;Y+=3)g(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let x=new D,M=new D,E=new D,w=new D;function A(b){E.fromBufferAttribute(r,b),w.copy(E);let U=o[b];x.copy(U),x.sub(E.multiplyScalar(E.dot(U))).normalize(),M.crossVectors(w,U);let z=M.dot(l[b])<0?-1:1;s.setXYZW(b,x.x,x.y,x.z,z)}for(let b=0,U=y.length;b<U;++b){let z=y[b],H=z.start;for(let Y=H,te=H+z.count;Y<te;Y+=3)A(e.getX(Y+0)),A(e.getX(Y+1)),A(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new D,a=new D,s=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new it(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mm=new Ie,Va=new zr,Ac=new Nn,bm=new D,Ec=new D,Cc=new D,Rc=new D,ad=new D,Lc=new D,Sm=new D,Pc=new D,Qe=class extends Vn{constructor(e=new mt,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Lc.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(ad.fromBufferAttribute(u,e),s?Lc.addScaledVector(ad,h):Lc.addScaledVector(ad.sub(t),h))}t.add(Lc)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(a),Va.copy(e.ray).recast(e.near),Ac.containsPoint(Va.origin)===!1&&(Va.intersectSphere(Ac,bm)===null||Va.origin.distanceToSquared(bm)>(e.far-e.near)**2))return;Mm.copy(a).invert(),Va.copy(e.ray).applyMatrix4(Mm),i.boundingBox!==null&&Va.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Va)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let y=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));y<x;y+=3)r=Ic(this,g,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);m<v;m+=3)r=Ic(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=s[p.materialIndex];for(let y=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));y<x;y+=3)r=Ic(this,g,e,i,c,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}else for(let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);m<v;m+=3)r=Ic(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Ic(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Ec),n.getVertexPosition(l,Cc),n.getVertexPosition(c,Rc);let h=(function(u,d,f,m,v,p,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,p,v,!0,y):m.intersectTriangle(v,p,g,d.side===0,y),x===null)return null;Pc.copy(y),Pc.applyMatrix4(u.matrixWorld);let M=f.ray.origin.distanceTo(Pc);return M<f.near||M>f.far?null:{distance:M,point:Pc.clone(),object:u}})(n,e,t,i,Ec,Cc,Rc,Sm);if(h){let u=new D;ji.getBarycoord(Sm,Ec,Cc,Rc,u),r&&(h.uv=ji.getInterpolatedAttribute(r,o,l,c,u,new ye)),a&&(h.uv1=ji.getInterpolatedAttribute(a,o,l,c,u,new ye)),s&&(h.normal=ji.getInterpolatedAttribute(s,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};ji.getNormal(Ec,Cc,Rc,d.normal),h.face=d,h.barycoord=u}return h}var Br=class n extends mt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,f=0;function m(v,p,g,y,x,M,E,w,A,b,U){let z=M/A,H=E/b,Y=M/2,te=E/2,ee=w/2,ne=A+1,ae=b+1,re=0,q=0,X=new D;for(let Z=0;Z<ae;Z++){let j=Z*H-te;for(let J=0;J<ne;J++){let ie=J*z-Y;X[v]=ie*y,X[p]=j*x,X[g]=ee,c.push(X.x,X.y,X.z),X[v]=0,X[p]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(J/A),u.push(1-Z/b),re+=1}}for(let Z=0;Z<b;Z++)for(let j=0;j<A;j++){let J=d+j+ne*Z,ie=d+j+ne*(Z+1),oe=d+(j+1)+ne*(Z+1),le=d+(j+1)+ne*Z;l.push(J,ie,le),l.push(ie,oe,le),q+=6}o.addGroup(f,q,U),f+=q,d+=re}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ts(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Kn(n){let e={};for(let t=0;t<n.length;t++){let i=ts(n[t]);for(let r in i)e[r]=i[r]}return e}function pp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var B0={clone:ts,merge:Kn},sn=class extends ma{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ga=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Xa}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ua=new D,wm=new ye,Tm=new ye,Tn=class extends ga{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Hs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Os*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Hs*Math.atan(Math.tan(.5*Os*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ua.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ua.x,ua.y).multiplyScalar(-e/ua.z),ua.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ua.x,ua.y).multiplyScalar(-e/ua.z)}getViewSize(e,t){return this.getViewBounds(e,wm,Tm),t.subVectors(Tm,wm)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Os*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=-90,Xs=class extends Vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tn(Ns,1,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Ns,1,e,t);a.layers=this.layers,this.add(a);let s=new Tn(Ns,1,e,t);s.layers=this.layers,this.add(s);let o=new Tn(Ns,1,e,t);o.layers=this.layers,this.add(o);let l=new Tn(Ns,1,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Ns,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Xa)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Qo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},rl=class extends an{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ka,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},js=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new rl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:An}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Br(5,5,5),a=new sn({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Qe(r,a),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=An),new Xs(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var al=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},va=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var nM=new D;var iM=new D,rM=new D,aM=new D,sM=new ye,oM=new ye,lM=new Ie,cM=new D,hM=new D,uM=new D,dM=new ye,pM=new ye,fM=new ye;var mM=new D,gM=new D;var Am=new D,Em=new ut,Cm=new ut,k1=new D,Rm=new Ie,Dc=new D,sd=new Nn,Lm=new Ie,od=new zr,Or=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=md,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dc),this.boundingBox.expandByPoint(Dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dc),this.boundingSphere.expandByPoint(Dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sd.copy(this.boundingSphere),sd.applyMatrix4(r),e.ray.intersectsSphere(sd)!==!1&&(Lm.copy(r).invert(),od.copy(e.ray).applyMatrix4(Lm),this.boundingBox!==null&&od.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,od)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===md?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===m0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Em.fromBufferAttribute(r.attributes.skinIndex,e),Cm.fromBufferAttribute(r.attributes.skinWeight,e),Am.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Cm.getComponent(a);if(s!==0){let o=Em.getComponent(a);Rm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(k1.copy(Am).applyMatrix4(Rm),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Fn=class extends Vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},mi=class extends an{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pm=new Ie,V1=new Ie,ur=class n{constructor(e=[],t=[]){this.uuid=ba(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ie;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:V1;Pm.multiplyMatrices(o,t[a]),Pm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new mi(t,e,e,fn,Zn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new Fn),this.bones.push(s),this.boneInverses.push(new Ie().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},dr=class extends it{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new Ie,Im=new Ie,Uc=[],Dm=new hi,G1=new Ie,Xo=new Qe,jo=new Nn,pr=class extends Qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,G1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),Dm.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Dm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),jo.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),e.ray.intersectsSphere(jo)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Fs),Im.multiplyMatrices(i,Fs),Xo.matrixWorld=Im,Xo.raycast(e,Uc);for(let s=0,o=Uc.length;s<o;s++){let l=Uc[s];l.instanceId=a,l.object=this,t.push(l)}Uc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(r*this.count),r,this.count,ro,Zn));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ld=new D,H1=new D,W1=new Xe,hr=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ld.subVectors(i,t).cross(H1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ld),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||W1.getNormalMatrix(e),r=this.coplanarPoint(ld).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ga=new Nn,Nc=new D,kr=class{constructor(e=new hr,t=new hr,i=new hr,r=new hr,a=new hr,s=new hr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],m=r[9],v=r[10],p=r[11],g=r[12],y=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-a,d-c,p-f,M-g).normalize(),i[1].setComponents(l+a,d+c,p+f,M+g).normalize(),i[2].setComponents(l+s,d+h,p+m,M+y).normalize(),i[3].setComponents(l-s,d-h,p-m,M-y).normalize(),i[4].setComponents(l-o,d-u,p-v,M-x).normalize(),t===Xa)i[5].setComponents(l+o,d+u,p+v,M+x).normalize();else{if(t!==Qo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ga.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ga.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ga)}intersectsSprite(e){return Ga.center.set(0,0,0),Ga.radius=.7071067811865476,Ga.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ga)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Nc.x=r.normal.x>0?e.max.x:e.min.x,Nc.y=r.normal.y>0?e.max.y:e.min.y,Nc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Md=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},vM=new Ie,yM=new Ve(1,1,1),xM=new kr,_M=new hi,MM=new Nn,bM=new D,SM=new D,wM=new D,TM=new Md,AM=new Qe;var EM=new D,CM=new D,RM=new Ie,LM=new zr,PM=new Nn,IM=new D,DM=new D;var UM=new D,NM=new D;var FM=new Ie,zM=new zr,BM=new Nn,OM=new D;var bn=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var sl=class extends an{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ol=class extends an{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==Gs&&h!==Wa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Gs&&(i=Ma),i===void 0&&h===Wa&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Di,this.minFilter=l!==void 0?l:Di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ye:new D);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],a=[],s=[],o=new D,l=new Ie;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new D)}a[0]=new D,s[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ht(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,m))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(ht(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ys=class extends wi{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yc=class extends Ys{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function fp(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,f*=h,r(s,o,d,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Fc=new D,cd=new fp,hd=new fp,ud=new fp,$s=class extends wi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(Fc.subVectors(r[0],r[1]).add(r[0]),o=Fc);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Fc.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),cd.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,v,p),hd.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,v,p),ud.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,v,p)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),hd.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),ud.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(cd.calc(h),hd.calc(h),ud.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Um(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function $o(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Zo(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var ll=class extends wi{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Zo(e,r.x,a.x,s.x,o.x),Zo(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends wi{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Zo(e,r.x,a.x,s.x,o.x),Zo(e,r.y,a.y,s.y,o.y),Zo(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends wi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends wi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends wi{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set($o(e,r.x,a.x,s.x),$o(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends wi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set($o(e,r.x,a.x,s.x),$o(e,r.y,a.y,s.y),$o(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Um(o,l.x,c.x,h.x,u.x),Um(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:$s,CubicBezierCurve:ll,CubicBezierCurve3:$c,EllipseCurve:Ys,LineCurve:cl,LineCurve3:Zc,QuadraticBezierCurve:hl,QuadraticBezierCurve3:ul,SplineCurve:dl}),Kc=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Jc[r.type]().fromJSON(r))}return this}},Zs=class extends Kc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new cl(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new hl(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new ll(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new dl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Ys(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ja=class n extends mt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ht(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new D,d=new ye,f=new D,m=new D,v=new D,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=1*g,f.y=-p,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=1*g,f.y=-p,f.z=0*g,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,M=Math.sin(x),E=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*E,s.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),o.push(d.x,d.y);let A=l[3*w+0]*M,b=l[3*w+1],U=l[3*w+0]*E;c.push(A,b,U)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let M=x+y*e.length,E=M,w=M+e.length,A=M+e.length+1,b=M+1;a.push(E,w,b),a.push(A,b,w)}this.setIndex(a),this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(o,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Qc=class n extends ja{constructor(e=1,t=1,i=4,r=8){let a=new Zs;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Js=class n extends mt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new D,h=new ye;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(o,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vr=class n extends mt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],f=[],m=0,v=[],p=i/2,g=0;function y(x){let M=m,E=new ye,w=new D,A=0,b=x===!0?e:t,U=x===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,p*U,0),d.push(0,U,0),f.push(.5,.5),m++;let z=m;for(let H=0;H<=r;H++){let Y=H/r*l+o,te=Math.cos(Y),ee=Math.sin(Y);w.x=b*ee,w.y=p*U,w.z=b*te,u.push(w.x,w.y,w.z),d.push(0,U,0),E.x=.5*te+.5,E.y=.5*ee*U+.5,f.push(E.x,E.y),m++}for(let H=0;H<r;H++){let Y=M+H,te=z+H;x===!0?h.push(te,te+1,Y):h.push(te+1,te,Y),A+=3}c.addGroup(g,A,x===!0?1:2),g+=A}(function(){let x=new D,M=new D,E=0,w=(t-e)/i;for(let A=0;A<=a;A++){let b=[],U=A/a,z=U*(t-e)+e;for(let H=0;H<=r;H++){let Y=H/r,te=Y*l+o,ee=Math.sin(te),ne=Math.cos(te);M.x=z*ee,M.y=-U*i+p,M.z=z*ne,u.push(M.x,M.y,M.z),x.set(ee,w,ne).normalize(),d.push(x.x,x.y,x.z),f.push(Y,1-U),b.push(m++)}v.push(b)}for(let A=0;A<r;A++)for(let b=0;b<a;b++){let U=v[b][A],z=v[b+1][A],H=v[b+1][A+1],Y=v[b][A+1];(e>0||b!==0)&&(h.push(U,z,Y),E+=3),(t>0||b!==a-1)&&(h.push(z,H,Y),E+=3)}c.addGroup(g,E,0),g+=E})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eh=class n extends Vr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ya=class n extends mt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,f,m,v){let p=v+1,g=[];for(let y=0;y<=p;y++){g[y]=[];let x=d.clone().lerp(m,y/p),M=f.clone().lerp(m,y/p),E=p-y;for(let w=0;w<=E;w++)g[y][w]=w===0&&y===p?x:x.clone().lerp(M,w/E)}for(let y=0;y<p;y++)for(let x=0;x<2*(p-y)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[y][M+1]),l(g[y+1][M]),l(g[y][M])):(l(g[y][M+1]),l(g[y+1][M+1]),l(g[y+1][M]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,f){let m=3*d;f.x=e[m+0],f.y=e[m+1],f.z=e[m+2]}function h(d,f,m,v){v<0&&d.x===1&&(s[f]=d.x-1),m.x===0&&m.z===0&&(s[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new D,m=new D,v=new D;for(let p=0;p<t.length;p+=3)c(t[p+0],f),c(t[p+1],m),c(t[p+2],v),o(f,m,v,d)})(r),(function(d){let f=new D;for(let m=0;m<a.length;m+=3)f.x=a[m+0],f.y=a[m+1],f.z=a[m+2],f.normalize().multiplyScalar(d),a[m+0]=f.x,a[m+1]=f.y,a[m+2]=f.z})(i),(function(){let d=new D;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,p=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(v,1-p)}var f;(function(){let m=new D,v=new D,p=new D,g=new D,y=new ye,x=new ye,M=new ye;for(let E=0,w=0;E<a.length;E+=9,w+=6){m.set(a[E+0],a[E+1],a[E+2]),v.set(a[E+3],a[E+4],a[E+5]),p.set(a[E+6],a[E+7],a[E+8]),y.set(s[w+0],s[w+1]),x.set(s[w+2],s[w+3]),M.set(s[w+4],s[w+5]),g.copy(m).add(v).add(p).divideScalar(3);let A=u(g);h(y,w+0,m,A),h(x,w+2,v,A),h(M,w+4,p,A)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],p=s[m+2],g=s[m+4],y=Math.max(v,p,g),x=Math.min(v,p,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),p<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(a.slice(),3)),this.setAttribute("uv",new ze(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},th=class n extends ya{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zc=new D,Bc=new D,dd=new D,Oc=new ji,nh=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Os*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:p,c:g}=Oc;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Oc.getNormal(dd),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,M=u[y],E=u[x],w=Oc[h[y]],A=Oc[h[x]],b=`${M}_${E}`,U=`${E}_${M}`;U in d&&d[U]?(dd.dot(d[U].normal)<=a&&(f.push(w.x,w.y,w.z),f.push(A.x,A.y,A.z)),d[U]=null):b in d||(d[b]={index0:c[y],index1:c[x],normal:dd.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:p}=d[m];zc.fromBufferAttribute(o,v),Bc.fromBufferAttribute(o,p),f.push(zc.x,zc.y,zc.z),f.push(Bc.x,Bc.y,Bc.z)}this.setAttribute("position",new ze(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},pl=class extends Zs{constructor(e){super(e),this.uuid=ba(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Zs().fromJSON(r))}return this}},q1=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Nm(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,f;if(i&&(a=(function(m,v,p,g){let y=[],x,M,E,w,A;for(x=0,M=v.length;x<M;x++)E=v[x]*g,w=x<M-1?v[x+1]*g:m.length,A=Nm(m,E,w,g,!1),A===A.next&&(A.steiner=!0),y.push(Q1(A));for(y.sort(Z1),x=0;x<y.length;x++)p=J1(y[x],p);return p})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return fl(a,s,t,o,l,f,0),s};function Nm(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Fm(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Fm(a,n[a],n[a+1],s);return s&&jh(s,s.next)&&(gl(s),s=s.next),s}function Ya(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!jh(i,i.next)&&rn(i.prev,i,i.next)!==0)i=i.next;else{if(gl(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function fl(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,f){let m=h;do m.z===0&&(m.z=bd(m.x,m.y,u,d,f)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let p,g,y,x,M,E,w,A,b=1;do{for(g=v,v=null,M=null,E=0;g;){for(E++,y=g,w=0,p=0;p<b&&(w++,y=y.nextZ,y);p++);for(A=b;w>0||A>0&&y;)w!==0&&(A===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,w--):(x=y,y=y.nextZ,A--),M?M.nextZ=x:v=x,x.prevZ=M,M=x;g=y}M.nextZ=null,b*=2}while(E>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?j1(n,i,r,a):X1(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),gl(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?fl(n=Y1(Ya(n),e,t),e,t,i,r,a,2):s===2&&$1(n,e,t,i,r,a):fl(Ya(n),e,t,i,r,a,1);break}}function X1(n){let e=n.prev,t=n,i=n.next;if(rn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Bs(r,o,a,l,s,c,m.x,m.y)&&rn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function j1(n,e,t,i){let r=n.prev,a=n,s=n.next;if(rn(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,g=bd(f,m,e,t,i),y=bd(v,p,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=g&&M&&M.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==r&&x!==s&&Bs(o,h,l,u,c,d,x.x,x.y)&&rn(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==r&&M!==s&&Bs(o,h,l,u,c,d,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==r&&x!==s&&Bs(o,h,l,u,c,d,x.x,x.y)&&rn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==r&&M!==s&&Bs(o,h,l,u,c,d,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Y1(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!jh(r,a)&&O0(r,i,i.next,a)&&ml(r,a)&&ml(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),gl(i),gl(i.next),i=n=a),i=i.next}while(i!==n);return Ya(i)}function $1(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ey(s,o)){let l=k0(s,o);return s=Ya(s,s.next),l=Ya(l,l.next),fl(s,e,t,i,r,a,0),void fl(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Z1(n,e){return n.x-e.x}function J1(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let p=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=c&&p>l&&(l=p,s=o.x<o.next.x?o:o.next,p===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,f=s.y,m,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Bs(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),ml(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&K1(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=k0(t,n);return Ya(i,i.next),Ya(t,t.next)}function K1(n,e){return rn(n.prev,n,e.prev)<0&&rn(e.next,n,n.next)<0}function bd(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Q1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Bs(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function ey(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&O0(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(ml(n,e)&&ml(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(rn(n.prev,n,e.prev)||rn(n,e.prev,e))||jh(n,e)&&rn(n.prev,n,n.next)>0&&rn(e.prev,e,e.next)>0)}function rn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function jh(n,e){return n.x===e.x&&n.y===e.y}function O0(n,e,t,i){let r=Vc(rn(n,e,t)),a=Vc(rn(n,e,i)),s=Vc(rn(t,i,n)),o=Vc(rn(t,i,e));return r!==a&&s!==o||!(r!==0||!kc(n,t,e))||!(a!==0||!kc(n,i,e))||!(s!==0||!kc(t,n,i))||!(o!==0||!kc(t,e,i))}function kc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Vc(n){return n>0?1:n<0?-1:0}function ml(n,e){return rn(n.prev,n,n.next)<0?rn(n,e,n.next)>=0&&rn(n,n.prev,e)>=0:rn(n,e,n.prev)<0||rn(n,n.next,e)<0}function k0(n,e){let t=new Sd(n.i,n.x,n.y),i=new Sd(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Fm(n,e,t,i){let r=new Sd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function gl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Nr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];zm(e),Bm(i,e);let s=e.length;t.forEach(zm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Bm(i,t[l]);let o=q1(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function zm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Bm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ih=class n extends mt{constructor(e=new pl([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ty,x,M,E,w,A,b=!1;g&&(x=g.getSpacedPoints(h),b=!0,d=!1,M=g.computeFrenetFrames(h,!1),E=new D,w=new D,A=new D),d||(p=0,f=0,m=0,v=0);let U=o.extractPoints(c),z=U.shape,H=U.holes;if(!Nr.isClockWise(z)){z=z.reverse();for(let k=0,R=H.length;k<R;k++){let O=H[k];Nr.isClockWise(O)&&(H[k]=O.reverse())}}let Y=Nr.triangulateShape(z,H),te=z;for(let k=0,R=H.length;k<R;k++){let O=H[k];z=z.concat(O)}function ee(k,R,O){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(R,O)}let ne=z.length,ae=Y.length;function re(k,R,O){let C,I,_,L=k.x-R.x,P=k.y-R.y,G=O.x-k.x,V=O.y-k.y,W=L*L+P*P,ce=L*V-P*G;if(Math.abs(ce)>Number.EPSILON){let pe=Math.sqrt(W),ve=Math.sqrt(G*G+V*V),ue=R.x-P/pe,Ae=R.y+L/pe,Te=((O.x-V/ve-ue)*V-(O.y+G/ve-Ae)*G)/(L*V-P*G);C=ue+L*Te-k.x,I=Ae+P*Te-k.y;let be=C*C+I*I;if(be<=2)return new ye(C,I);_=Math.sqrt(be/2)}else{let pe=!1;L>Number.EPSILON?G>Number.EPSILON&&(pe=!0):L<-Number.EPSILON?G<-Number.EPSILON&&(pe=!0):Math.sign(P)===Math.sign(V)&&(pe=!0),pe?(C=-P,I=L,_=Math.sqrt(W)):(C=L,I=P,_=Math.sqrt(W/2))}return new ye(C/_,I/_)}let q=[];for(let k=0,R=te.length,O=R-1,C=k+1;k<R;k++,O++,C++)O===R&&(O=0),C===R&&(C=0),q[k]=re(te[k],te[O],te[C]);let X=[],Z,j=q.concat();for(let k=0,R=H.length;k<R;k++){let O=H[k];Z=[];for(let C=0,I=O.length,_=I-1,L=C+1;C<I;C++,_++,L++)_===I&&(_=0),L===I&&(L=0),Z[C]=re(O[C],O[_],O[L]);X.push(Z),j=j.concat(Z)}for(let k=0;k<p;k++){let R=k/p,O=f*Math.cos(R*Math.PI/2),C=m*Math.sin(R*Math.PI/2)+v;for(let I=0,_=te.length;I<_;I++){let L=ee(te[I],q[I],C);oe(L.x,L.y,-O)}for(let I=0,_=H.length;I<_;I++){let L=H[I];Z=X[I];for(let P=0,G=L.length;P<G;P++){let V=ee(L[P],Z[P],C);oe(V.x,V.y,-O)}}}let J=m+v;for(let k=0;k<ne;k++){let R=d?ee(z[k],j[k],J):z[k];b?(w.copy(M.normals[0]).multiplyScalar(R.x),E.copy(M.binormals[0]).multiplyScalar(R.y),A.copy(x[0]).add(w).add(E),oe(A.x,A.y,A.z)):oe(R.x,R.y,0)}for(let k=1;k<=h;k++)for(let R=0;R<ne;R++){let O=d?ee(z[R],j[R],J):z[R];b?(w.copy(M.normals[k]).multiplyScalar(O.x),E.copy(M.binormals[k]).multiplyScalar(O.y),A.copy(x[k]).add(w).add(E),oe(A.x,A.y,A.z)):oe(O.x,O.y,u/h*k)}for(let k=p-1;k>=0;k--){let R=k/p,O=f*Math.cos(R*Math.PI/2),C=m*Math.sin(R*Math.PI/2)+v;for(let I=0,_=te.length;I<_;I++){let L=ee(te[I],q[I],C);oe(L.x,L.y,u+O)}for(let I=0,_=H.length;I<_;I++){let L=H[I];Z=X[I];for(let P=0,G=L.length;P<G;P++){let V=ee(L[P],Z[P],C);b?oe(V.x,V.y+x[h-1].y,x[h-1].x+O):oe(V.x,V.y,u+O)}}}function ie(k,R){let O=k.length;for(;--O>=0;){let C=O,I=O-1;I<0&&(I=k.length-1);for(let _=0,L=h+2*p;_<L;_++){let P=ne*_,G=ne*(_+1);S(R+C+P,R+I+P,R+I+G,R+C+G)}}}function oe(k,R,O){l.push(k),l.push(R),l.push(O)}function le(k,R,O){T(k),T(R),T(O);let C=r.length/3,I=y.generateTopUV(i,r,C-3,C-2,C-1);N(I[0]),N(I[1]),N(I[2])}function S(k,R,O,C){T(k),T(R),T(C),T(R),T(O),T(C);let I=r.length/3,_=y.generateSideWallUV(i,r,I-6,I-3,I-2,I-1);N(_[0]),N(_[1]),N(_[3]),N(_[1]),N(_[2]),N(_[3])}function T(k){r.push(l[3*k+0]),r.push(l[3*k+1]),r.push(l[3*k+2])}function N(k){a.push(k.x),a.push(k.y)}(function(){let k=r.length/3;if(d){let R=0,O=ne*R;for(let C=0;C<ae;C++){let I=Y[C];le(I[2]+O,I[1]+O,I[0]+O)}R=h+2*p,O=ne*R;for(let C=0;C<ae;C++){let I=Y[C];le(I[0]+O,I[1]+O,I[2]+O)}}else{for(let R=0;R<ae;R++){let O=Y[R];le(O[2],O[1],O[0])}for(let R=0;R<ae;R++){let O=Y[R];le(O[0]+ne*h,O[1]+ne*h,O[2]+ne*h)}}i.addGroup(k,r.length/3-k,0)})(),(function(){let k=r.length/3,R=0;ie(te,R),R+=te.length;for(let O=0,C=H.length;O<C;O++){let I=H[O];ie(I,R),R+=I.length}i.addGroup(k,r.length/3-k,1)})()}this.setAttribute("position",new ze(r,3)),this.setAttribute("uv",new ze(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Jc[r.type]().fromJSON(r)),new n(i,e.options)}},ty={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ye(a,s),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],f=e[3*r+1],m=e[3*r+2],v=e[3*a],p=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ye(s,1-l),new ye(c,1-u),new ye(d,1-m),new ye(v,1-g)]:[new ye(o,1-l),new ye(h,1-u),new ye(f,1-m),new ye(p,1-g)]}},rh=class n extends ya{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ah=class n extends ya{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qt=class n extends mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<c;x++){let M=x*u-a;m.push(M,-y,0),v.push(0,0,1),p.push(x/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,M=y+c*(g+1),E=y+1+c*(g+1),w=y+1+c*g;f.push(x,M,w),f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},xa=class n extends mt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),f=new D,m=new ye;for(let v=0;v<=r;v++){for(let p=0;p<=i;p++){let g=a+p/i*s;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let p=v*(i+1);for(let g=0;g<i;g++){let y=g+p,x=y,M=y+i+1,E=y+i+2,w=y+1;o.push(x,M,w),o.push(M,E,w)}}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sh=class n extends mt{constructor(e=new pl([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Nr.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Nr.isClockWise(y)===!0&&(m[p]=y.reverse())}let v=Nr.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];f=f.concat(y)}for(let p=0,g=f.length;p<g;p++){let y=f[p];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let p=0,g=v.length;p<g;p++){let y=v[p],x=y[0]+u,M=y[1]+u,E=y[2]+u;i.push(x,M,E),l+=3}}this.setIndex(i),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Ui=class n extends mt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let y=[],x=g/i,M=0;g===0&&s===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let w=E/t;u.x=-e*Math.cos(r+w*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+w*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(w+M,1-x),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],M=h[g][y],E=h[g+1][y],w=h[g+1][y+1];(g!==0||s>0)&&f.push(x,M,w),(g!==i-1||l<Math.PI)&&f.push(M,E,w)}this.setIndex(f),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},oh=class n extends ya{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ks=class n extends mt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){let v=m/r*a,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){let v=(r+1)*f+m-1,p=(r+1)*(f-1)+m-1,g=(r+1)*(f-1)+m,y=(r+1)*f+m;s.push(v,p,y),s.push(p,g,y)}this.setIndex(s),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},lh=class n extends mt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new D,d=new D,f=new D,m=new D,v=new D,p=new D,g=new D;for(let x=0;x<=i;++x){let M=x/i*a*Math.PI*2;y(M,a,s,e,f),y(M+.01,a,s,e,m),p.subVectors(m,f),g.addVectors(m,f),v.crossVectors(p,g),g.crossVectors(v,p),v.normalize(),g.normalize();for(let E=0;E<=r;++E){let w=E/r*Math.PI*2,A=-t*Math.cos(w),b=t*Math.sin(w);u.x=f.x+(A*g.x+b*v.x),u.y=f.y+(A*g.y+b*v.y),u.z=f.z+(A*g.z+b*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(E/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){let E=(r+1)*(x-1)+(M-1),w=(r+1)*x+(M-1),A=(r+1)*x+M,b=(r+1)*(x-1)+M;o.push(E,w,b),o.push(w,A,b)}function y(x,M,E,w,A){let b=Math.cos(x),U=Math.sin(x),z=E/M*x,H=Math.cos(z);A.x=w*(2+H)*.5*b,A.y=w*(2+H)*U*.5,A.z=w*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ch=class n extends mt{constructor(e=new ul(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,l=new D,c=new ye,h=new D,u=[],d=[],f=[],m=[];function v(p){h=e.getPointAt(p/t,h);let g=s.normals[p],y=s.binormals[p];for(let x=0;x<=r;x++){let M=x/r*Math.PI*2,E=Math.sin(M),w=-Math.cos(M);l.x=w*g.x+E*y.x,l.y=w*g.y+E*y.y,l.z=w*g.z+E*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let p=0;p<t;p++)v(p);v(a===!1?t:0),(function(){for(let p=0;p<=t;p++)for(let g=0;g<=r;g++)c.x=p/t,c.y=g/r,f.push(c.x,c.y)})(),(function(){for(let p=1;p<=t;p++)for(let g=1;g<=r;g++){let y=(r+1)*(p-1)+(g-1),x=(r+1)*p+(g-1),M=(r+1)*p+g,E=(r+1)*(p-1)+g;m.push(y,x,E),m.push(x,M,E)}})()})(),this.setIndex(m),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},hh=class extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,m=d+u.count;f<m;f+=3)for(let v=0;v<3;v++){let p=o.getX(f+v),g=o.getX(f+(v+1)%3);r.fromBufferAttribute(s,p),a.fromBufferAttribute(s,g),Om(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Om(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new ze(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Om(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var kM=Object.freeze({__proto__:null,BoxGeometry:Br,CapsuleGeometry:Qc,CircleGeometry:Js,ConeGeometry:eh,CylinderGeometry:Vr,DodecahedronGeometry:th,EdgesGeometry:nh,ExtrudeGeometry:ih,IcosahedronGeometry:rh,LatheGeometry:ja,OctahedronGeometry:ah,PlaneGeometry:Qt,PolyhedronGeometry:ya,RingGeometry:xa,ShapeGeometry:sh,SphereGeometry:Ui,TetrahedronGeometry:oh,TorusGeometry:Ks,TorusKnotGeometry:lh,TubeGeometry:ch,WireframeGeometry:hh});var bt=class extends ma{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var uh=class extends ma{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dh=class extends ma{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ny(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $a=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ph=class extends $a{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case vd:a=e,o=2*t-i;break;case yd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vd:s=e,l=2*i-t;break;case yd:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-f)*p+(1.5+f)*v+.5*m,M=f*p-f*v;for(let E=0;E!==o;++E)a[E]=g*s[h+E]+y*s[c+E]+x*s[l+E]+M*s[u+E];return a}},fh=class extends $a{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},mh=class extends $a{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gc(t,this.TimeBufferType),this.values=Gc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gc(e.times,Array),values:Gc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ph(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jo:t=this.InterpolantFactoryMethodDiscrete;break;case qc:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&ny(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Hc,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let m=t[h+f];if(m!==t[u+f]||m!==t[d+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ii.prototype.TimeBufferType=Float32Array,Ii.prototype.ValueBufferType=Float32Array,Ii.prototype.DefaultInterpolation=qc;var da=class extends Ii{constructor(e,t,i){super(e,t,i)}};da.prototype.ValueTypeName="bool",da.prototype.ValueBufferType=Array,da.prototype.DefaultInterpolation=Jo,da.prototype.InterpolantFactoryMethodLinear=void 0,da.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends Ii{};gh.prototype.ValueTypeName="color";var vh=class extends Ii{};vh.prototype.ValueTypeName="number";var yh=class extends $a{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)ct.slerpFlat(a,0,s,c-o,s,c,l);return a}},vl=class extends Ii{InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}};vl.prototype.ValueTypeName="quaternion",vl.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Ii{constructor(e,t,i){super(e,t,i)}};pa.prototype.ValueTypeName="string",pa.prototype.ValueBufferType=Array,pa.prototype.DefaultInterpolation=Jo,pa.prototype.InterpolantFactoryMethodLinear=void 0,pa.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends Ii{};xh.prototype.ValueTypeName="vector";var wd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},_h=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},V0=new _h,Qs=class{constructor(e){this.manager=e!==void 0?e:V0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mh=class extends Qs{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=wd.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=Ws("img");function l(){h(),wd.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var Za=class extends Qs{constructor(e){super(e)}load(e,t,i,r){let a=new an,s=new Mh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},yl=class extends Vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xl=class extends yl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pd=new Ie,km=new D,Vm=new D,Td=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;km.setFromMatrixPosition(e.matrixWorld),t.position.copy(km),Vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vm),t.updateMatrixWorld(),pd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var VM=new Ie,GM=new D,HM=new D;var _l=class extends ga{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ad=class extends Td{constructor(){super(new _l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new Ad}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var WM=new Ie,qM=new Ie,XM=new Ie;var bh=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var jM=new D,YM=new ct,$M=new D,ZM=new D;var JM=new D,KM=new ct,QM=new D,e2=new D;var mp="\\[\\]\\.:\\/",iy=new RegExp("["+mp+"]","g"),fd="[^"+mp+"]",ry="[^"+mp.replace("\\.","")+"]",ay=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",fd)+/(WCOD+)?/.source.replace("WCOD",ry)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd)+"$"),sy=["material","materials","bones","map"],$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iy,"")}static parseTrackName(e){let t=ay.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);sy.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=class{constructor(n,e,t){let i=t||$t.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray],$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t2=new Float32Array(1);var n2=new Ie;var i2=new ye;var r2=new D,a2=new D;var s2=new D;var o2=new D,l2=new Ie,c2=new Ie;var h2=new D,u2=new Ve,d2=new Ve;var p2=new D,f2=new D,m2=new D;var g2=new D,v2=new ga;var y2=new hi;var x2=new D;function gp(n,e,t,i){let r=(function(a){switch(a){case $i:case Dd:return{byteLength:1,components:1};case no:case Ud:case Jn:return{byteLength:2,components:1};case Oh:case kh:return{byteLength:2,components:4};case Ma:case Bh:case Zn:return{byteLength:4,components:1};case Nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case ro:case Vh:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case fn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function ug(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function ly(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];n.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var dt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Re={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},mr={basic:{uniforms:Kn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Kn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ve(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Kn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Kn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Kn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ve(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Kn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Kn([Re.points,Re.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Kn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Kn([Re.common,Re.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Kn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Kn([Re.sprite,Re.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Kn([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Kn([Re.lights,Re.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};mr.physical={uniforms:Kn([mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Yh={r:0,b:0,g:0},ns=new En,cy=new Ie;function hy(n,e,t,i,r,a,s){let o=new Ve(0),l,c,h=a===!0?0:1,u=null,d=0,f=null;function m(p){let g=p.isScene===!0?p.background:null;return g&&g.isTexture&&(g=(p.backgroundBlurriness>0?t:e).get(g)),g}function v(p,g){p.getRGB(Yh,pp(n)),i.buffers.color.setClear(Yh.r,Yh.g,Yh.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(p,g=1){o.set(p),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,v(o,h)},render:function(p){let g=!1,y=m(p);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(p,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===wl)?(c===void 0&&(c=new Qe(new Br(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ts(mr.backgroundCube.uniforms),vertexShader:mr.backgroundCube.vertexShader,fragmentShader:mr.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ns.copy(g.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(ns)),c.material.toneMapped=At.getTransfer(y.colorSpace)!==Nt,u===y&&d===y.version&&f===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Qe(new Qt(2,2),new sn({name:"BackgroundMaterial",uniforms:ts(mr.background.uniforms),vertexShader:mr.background.vertexShader,fragmentShader:mr.background.fragmentShader,side:eo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=At.getTransfer(y.colorSpace)!==Nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&f===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function uy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let y=[],x=[],M=[];for(let E=0;E<t;E++)y[E]=0,x[E]=0,M[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,M=a.enabledAttributes,E=a.attributeDivisors;x[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),E[g]!==y&&(n.vertexAttribDivisor(g,y),E[g]=y)}function f(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,M=y.length;x<M;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,M,E,w,A){A===!0?n.vertexAttribIPointer(g,y,x,E,w):n.vertexAttribPointer(g,y,x,M,E,w)}function v(){p(),s=!0,a!==r&&(a=r,o(a.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,M,E){let w=!1,A=(function(b,U,z){let H=z.wireframe===!0,Y=i[b.id];Y===void 0&&(Y={},i[b.id]=Y);let te=Y[U.id];te===void 0&&(te={},Y[U.id]=te);let ee=te[H];return ee===void 0&&(ee=c(n.createVertexArray()),te[H]=ee),ee})(M,x,y);a!==A&&(a=A,o(a.object)),w=(function(b,U,z,H){let Y=a.attributes,te=U.attributes,ee=0,ne=z.getAttributes();for(let ae in ne)if(ne[ae].location>=0){let re=Y[ae],q=te[ae];if(q===void 0&&(ae==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),ae==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),re===void 0||re.attribute!==q||q&&re.data!==q.data)return!0;ee++}return a.attributesNum!==ee||a.index!==H})(g,M,x,E),w&&(function(b,U,z,H){let Y={},te=U.attributes,ee=0,ne=z.getAttributes();for(let ae in ne)if(ne[ae].location>=0){let re=te[ae];re===void 0&&(ae==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),ae==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));let q={};q.attribute=re,re&&re.data&&(q.data=re.data),Y[ae]=q,ee++}a.attributes=Y,a.attributesNum=ee,a.index=H})(g,M,x,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(w||s)&&(s=!1,(function(b,U,z,H){h();let Y=H.attributes,te=z.getAttributes(),ee=U.defaultAttributeValues;for(let ne in te){let ae=te[ne];if(ae.location>=0){let re=Y[ne];if(re===void 0&&(ne==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),ne==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){let q=re.normalized,X=re.itemSize,Z=e.get(re);if(Z===void 0)continue;let j=Z.buffer,J=Z.type,ie=Z.bytesPerElement,oe=J===n.INT||J===n.UNSIGNED_INT||re.gpuType===Bh;if(re.isInterleavedBufferAttribute){let le=re.data,S=le.stride,T=re.offset;if(le.isInstancedInterleavedBuffer){for(let N=0;N<ae.locationSize;N++)d(ae.location+N,le.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let N=0;N<ae.locationSize;N++)u(ae.location+N);n.bindBuffer(n.ARRAY_BUFFER,j);for(let N=0;N<ae.locationSize;N++)m(ae.location+N,X/ae.locationSize,J,q,S*ie,(T+X/ae.locationSize*N)*ie,oe)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<ae.locationSize;le++)d(ae.location+le,re.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<ae.locationSize;le++)u(ae.location+le);n.bindBuffer(n.ARRAY_BUFFER,j);for(let le=0;le<ae.locationSize;le++)m(ae.location+le,X/ae.locationSize,J,q,X*ie,X/ae.locationSize*le*ie,oe)}}else if(ee!==void 0){let q=ee[ne];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(ae.location,q);break;case 3:n.vertexAttrib3fv(ae.location,q);break;case 4:n.vertexAttrib4fv(ae.location,q);break;default:n.vertexAttrib1fv(ae.location,q)}}}}f()})(g,y,x,M),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:v,resetDefaultState:p,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let M=y[x];for(let E in M)l(M[E].object),delete M[E];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let M=y[x];for(let E in M)l(M[E].object),delete M[E];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let M=x[g.id];for(let E in M)l(M[E].object),delete M[E];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function dy(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function py(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===fn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==$i&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Zn&&!f)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function fy(n){let e=this,t=null,i=0,r=!1,a=!1,s=new hr,o=new Xe,l={value:null,needsUpdate:!1};function c(h,u,d,f){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,f!==!0||v===null){let p=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,p=n.get(h);if(!r||f===null||f.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=p.clippingState||null;l.value=x,x=c(f,u,y,d);for(let M=0;M!==y;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function my(n){let e=new WeakMap;function t(r,a){return a===Nh?r.mapping=Ka:a===Fh&&(r.mapping=Qa),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Nh||a===Fh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new js(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var G0=[.125,.215,.35,.446,.526,.582],Al=20,vp=new _l,H0=new Ve,yp=null,xp=0,_p=0,Mp=!1,rs=(1+Math.sqrt(5))/2,so=1/rs,W0=[new D(-rs,so,0),new D(rs,so,0),new D(-so,0,rs),new D(so,0,rs),new D(0,rs,-so),new D(0,rs,so),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],as=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){yp=this._renderer.getRenderTarget(),xp=this._renderer.getActiveCubeFace(),_p=this._renderer.getActiveMipmapLevel(),Mp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=X0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yp,xp,_p),this._renderer.xr.enabled=Mp,e.scissorTest=!1,$h(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ka||e.mapping===Qa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yp=this._renderer.getRenderTarget(),xp=this._renderer.getActiveCubeFace(),_p=this._renderer.getActiveMipmapLevel(),Mp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:Jn,format:fn,colorSpace:qa,depthBuffer:!1},r=q0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=q0(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+G0.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let m=1/f;d>s-4?m=G0[d-s+4-1]:d===0&&(m=0),c.push(m);let v=1/(f-2),p=-v,g=1+v,y=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,M=6,E=3,w=2,A=1,b=new Float32Array(E*M*x),U=new Float32Array(w*M*x),z=new Float32Array(A*M*x);for(let Y=0;Y<x;Y++){let te=Y%3*2/3-1,ee=Y>2?0:-1,ne=[te,ee,0,te+2/3,ee,0,te+2/3,ee+1,0,te,ee,0,te+2/3,ee+1,0,te,ee+1,0];b.set(ne,E*M*Y),U.set(y,w*M*Y);let ae=[Y,Y,Y,Y,Y,Y];z.set(ae,A*M*Y)}let H=new mt;H.setAttribute("position",new it(b,E)),H.setAttribute("uv",new it(U,w)),H.setAttribute("faceIndex",new it(z,A)),o.push(H),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Al),h=new D(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Al,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Pp(),fragmentShader:`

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
		`,blending:_a,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,vp)}_sceneToCubeUV(e,t,i,r){let a=new Tn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(H0),l.toneMapping=Gr,l.autoClear=!1;let u=new fi({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),d=new Qe(new Br,u),f=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,f=!0):(u.color.copy(H0),f=!0);for(let v=0;v<6;v++){let p=v%3;p===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):p===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;$h(r,p*g,v>2?g:0,g,g),l.setRenderTarget(r),f&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ka||e.mapping===Qa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=X0());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Qe(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;$h(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,vp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=W0[(r-a-1)%W0.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Qe(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/f,v=isFinite(a)?1+Math.floor(3*m):Al;v>Al&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let p=[],g=0;for(let M=0;M<Al;++M){let E=M/m,w=Math.exp(-E*E/2);p.push(w),M===0?g+=w:M<v&&(g+=2*w)}for(let M=0;M<p.length;M++)p[M]=p[M]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=p,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=f,u.mipInt.value=y-i;let x=this._sizeLods[r];$h(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,vp)}};function q0(n,e,t){let i=new ci(n,e,t);return i.texture.mapping=wl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $h(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function X0(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pp(),fragmentShader:`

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
		`,blending:_a,depthTest:!1,depthWrite:!1})}function j0(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_a,depthTest:!1,depthWrite:!1})}function Pp(){return`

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
	`}function gy(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Nh||a===Fh,o=a===Ka||a===Qa;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new as(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let m=0;m<f;m++)u[m]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new as(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function vy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&es("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function yy(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let p=0,g=v.length;p<g;p+=3){let y=v[p+0],x=v[p+1],M=v[p+2];c.push(y,x,x,M,M,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let p=0,g=v.length/3-1;p<g;p+=3){let y=p+0,x=p+1,M=p+2;c.push(y,x,x,M,M,y)}}}let f=new(dp(c)?il:nl)(c,1);f.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function xy(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,i,1)}}}function _y(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function My(n,e,t){let i=new WeakMap,r=new ut;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let b=function(){w.dispose(),i.delete(s),s.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),f===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*M*4*h),w=new fa(E,x,M,h);w.type=Zn,w.needsUpdate=!0;let A=4*y;for(let U=0;U<h;U++){let z=v[U],H=p[U],Y=g[U],te=x*M*4*U;for(let ee=0;ee<z.count;ee++){let ne=ee*A;d===!0&&(r.fromBufferAttribute(z,ee),E[te+ne+0]=r.x,E[te+ne+1]=r.y,E[te+ne+2]=r.z,E[te+ne+3]=0),f===!0&&(r.fromBufferAttribute(H,ee),E[te+ne+4]=r.x,E[te+ne+5]=r.y,E[te+ne+6]=r.z,E[te+ne+7]=0),m===!0&&(r.fromBufferAttribute(Y,ee),E[te+ne+8]=r.x,E[te+ne+9]=r.y,E[te+ne+10]=r.z,E[te+ne+11]=Y.itemSize===4?r.w:1)}}u={count:h,texture:w,size:new ye(x,M)},i.set(s,u),s.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let f=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",f),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function by(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var dg=new an,Y0=new ol(1,1),pg=new fa,fg=new qs,mg=new rl,$0=[],Z0=[],J0=new Float32Array(16),K0=new Float32Array(9),Q0=new Float32Array(4);function lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=$0[r];if(a===void 0&&(a=new Float32Array(r),$0[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kh(n,e){let t=Z0[e];t===void 0&&(t=new Int32Array(e),Z0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Sy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function wy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2fv(this.addr,e),Rn(t,e)}}function Ty(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;n.uniform3fv(this.addr,e),Rn(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4fv(this.addr,e),Rn(t,e)}}function Ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,i))return;Q0.set(i),n.uniformMatrix2fv(this.addr,!1,Q0),Rn(t,i)}}function Cy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,i))return;K0.set(i),n.uniformMatrix3fv(this.addr,!1,K0),Rn(t,i)}}function Ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,i))return;J0.set(i),n.uniformMatrix4fv(this.addr,!1,J0),Rn(t,i)}}function Ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Py(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2iv(this.addr,e),Rn(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3iv(this.addr,e),Rn(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4iv(this.addr,e),Rn(t,e)}}function Uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ny(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2uiv(this.addr,e),Rn(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3uiv(this.addr,e),Rn(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4uiv(this.addr,e),Rn(t,e)}}function By(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Y0.compareFunction=hp,a=Y0):a=dg,t.setTexture2D(e||a,r)}function Oy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fg,r)}function ky(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||mg,r)}function Vy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||pg,r)}function Gy(n,e){n.uniform1fv(this.addr,e)}function Hy(n,e){let t=lo(e,this.size,2);n.uniform2fv(this.addr,t)}function Wy(n,e){let t=lo(e,this.size,3);n.uniform3fv(this.addr,t)}function qy(n,e){let t=lo(e,this.size,4);n.uniform4fv(this.addr,t)}function Xy(n,e){let t=lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jy(n,e){let t=lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yy(n,e){let t=lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $y(n,e){n.uniform1iv(this.addr,e)}function Zy(n,e){n.uniform2iv(this.addr,e)}function Jy(n,e){n.uniform3iv(this.addr,e)}function Ky(n,e){n.uniform4iv(this.addr,e)}function Qy(n,e){n.uniform1uiv(this.addr,e)}function ex(n,e){n.uniform2uiv(this.addr,e)}function tx(n,e){n.uniform3uiv(this.addr,e)}function nx(n,e){n.uniform4uiv(this.addr,e)}function ix(n,e,t){let i=this.cache,r=e.length,a=Kh(t,r);Cn(i,a)||(n.uniform1iv(this.addr,a),Rn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||dg,a[s])}function rx(n,e,t){let i=this.cache,r=e.length,a=Kh(t,r);Cn(i,a)||(n.uniform1iv(this.addr,a),Rn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||fg,a[s])}function ax(n,e,t){let i=this.cache,r=e.length,a=Kh(t,r);Cn(i,a)||(n.uniform1iv(this.addr,a),Rn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||mg,a[s])}function sx(n,e,t){let i=this.cache,r=e.length,a=Kh(t,r);Cn(i,a)||(n.uniform1iv(this.addr,a),Rn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||pg,a[s])}var Sp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Sy;case 35664:return wy;case 35665:return Ty;case 35666:return Ay;case 35674:return Ey;case 35675:return Cy;case 35676:return Ry;case 5124:case 35670:return Ly;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Dy;case 5125:return Uy;case 36294:return Ny;case 36295:return Fy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Vy}})(t.type)}},wp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Gy;case 35664:return Hy;case 35665:return Wy;case 35666:return qy;case 35674:return Xy;case 35675:return jy;case 35676:return Yy;case 5124:case 35670:return $y;case 35667:case 35671:return Zy;case 35668:case 35672:return Jy;case 35669:case 35673:return Ky;case 5125:return Qy;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return sx}})(t.type)}},Tp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},bp=/(\w+)(\])?(\[|\.)?/g;function eg(n,e){n.seq.push(e),n.map[e.id]=e}function ox(n,e,t){let i=n.name,r=i.length;for(bp.lastIndex=0;;){let a=bp.exec(i),s=bp.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){eg(t,c===void 0?new Sp(o,n,e):new wp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Tp(o),eg(t,h)),t=h}}}var oo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);ox(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function tg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var lx=0,ng=new Xe;function ig(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let m=f+1;h.push(`${m===l?">":" "} ${m}: ${c[f]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function cx(n,e){let t=(function(i){At._getMatrix(ng,At.workingColorSpace,i);let r=`mat3( ${ng.elements.map((a=>a.toFixed(4)))} )`;switch(At.getTransfer(i)){case Ko:return[r,"LinearTransferOETF"];case Nt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hx(n,e){let t;switch(e){case c0:t="Linear";break;case h0:t="Reinhard";break;case u0:t="Cineon";break;case Uh:t="ACESFilmic";break;case p0:t="AgX";break;case f0:t="Neutral";break;case d0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zh=new D;function ux(){return At.getLuminanceCoefficients(Zh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Zh.x.toFixed(4)}, ${Zh.y.toFixed(4)}, ${Zh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function El(n){return n!==""}function rg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ag(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ap(n){return n.replace(dx,fx)}var px=new Map;function fx(n,e){let t=dt[e];if(t===void 0){let i=px.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Ap(t)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sg(n){return n.replace(mx,gx)}function gx(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function og(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function vx(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(H){let Y="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===Cd?Y="SHADOWMAP_TYPE_PCF":H.shadowMapType===Sh?Y="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===fr&&(Y="SHADOWMAP_TYPE_VSM"),Y})(t),c=(function(H){let Y="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case Ka:case Qa:Y="ENVMAP_TYPE_CUBE";break;case wl:Y="ENVMAP_TYPE_CUBE_UV"}return Y})(t),h=(function(H){let Y="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===Qa&&(Y="ENVMAP_MODE_REFRACTION"),Y})(t),u=(function(H){let Y="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case s0:Y="ENVMAP_BLENDING_MULTIPLY";break;case o0:Y="ENVMAP_BLENDING_MIX";break;case l0:Y="ENVMAP_BLENDING_ADD"}return Y})(t),d=(function(H){let Y=H.envMapCubeUVHeight;if(Y===null)return null;let te=Math.log2(Y)-2,ee=1/Y;return{texelWidth:1/(3*Math.max(Math.pow(2,te),112)),texelHeight:ee,maxMip:te}})(t),f=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)})(t),m=(function(H){let Y=[];for(let te in H){let ee=H[te];ee!==!1&&Y.push("#define "+te+" "+ee)}return Y.join(`
`)})(a),v=r.createProgram(),p,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(El).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(El).join(`
`),g.length>0&&(g+=`
`)):(p=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),g=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gr?"#define TONE_MAPPING":"",t.toneMapping!==Gr?dt.tonemapping_pars_fragment:"",t.toneMapping!==Gr?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,cx("linearToOutputTexel",t.outputColorSpace),ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(El).join(`
`)),s=Ap(s),s=rg(s,t),s=ag(s,t),o=Ap(o),o=rg(o,t),o=ag(o,t),s=sg(s),o=sg(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===up?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+p+s,M=y+g+o,E=tg(r,r.VERTEX_SHADER,x),w=tg(r,r.FRAGMENT_SHADER,M);function A(H){if(n.debug.checkShaderErrors){let Y=r.getProgramInfoLog(v).trim(),te=r.getShaderInfoLog(E).trim(),ee=r.getShaderInfoLog(w).trim(),ne=!0,ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,E,w);else{let re=ig(r,E,"vertex"),q=ig(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+Y+`
`+re+`
`+q)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):te!==""&&ee!==""||(ae=!1);ae&&(H.diagnostics={runnable:ne,programLog:Y,vertexShader:{log:te,prefix:p},fragmentShader:{log:ee,prefix:g}})}r.deleteShader(E),r.deleteShader(w),b=new oo(r,v),U=(function(Y,te){let ee={},ne=Y.getProgramParameter(te,Y.ACTIVE_ATTRIBUTES);for(let ae=0;ae<ne;ae++){let re=Y.getActiveAttrib(te,ae),q=re.name,X=1;re.type===Y.FLOAT_MAT2&&(X=2),re.type===Y.FLOAT_MAT3&&(X=3),re.type===Y.FLOAT_MAT4&&(X=4),ee[q]={type:re.type,location:Y.getAttribLocation(te,q),locationSize:X}}return ee})(r,v)}let b,U;r.attachShader(v,E),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return b===void 0&&A(this),b},this.getAttributes=function(){return U===void 0&&A(this),U};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(v,37297)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var yx=0,Ep=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Cp(e),t.set(e,i)),i}},Cp=class{constructor(e){this.id=yx++,this.code=e,this.usedTimes=0}};function xx(n,e,t,i,r,a,s){let o=new tl,l=new Ep,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,g,y,x,M){let E=x.fog,w=M.geometry,A=p.isMeshStandardMaterial?x.environment:null,b=(p.isMeshStandardMaterial?t:e).get(p.envMap||A),U=b&&b.mapping===wl?b.image.height:null,z=m[p.type];p.precision!==null&&(f=r.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let H=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,Y=H!==void 0?H.length:0,te,ee,ne,ae,re=0;if(w.morphAttributes.position!==void 0&&(re=1),w.morphAttributes.normal!==void 0&&(re=2),w.morphAttributes.color!==void 0&&(re=3),z){let un=mr[z];te=un.vertexShader,ee=un.fragmentShader}else te=p.vertexShader,ee=p.fragmentShader,l.update(p),ne=l.getVertexShaderID(p),ae=l.getFragmentShaderID(p);let q=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),Z=M.isInstancedMesh===!0,j=M.isBatchedMesh===!0,J=!!p.map,ie=!!p.matcap,oe=!!b,le=!!p.aoMap,S=!!p.lightMap,T=!!p.bumpMap,N=!!p.normalMap,k=!!p.displacementMap,R=!!p.emissiveMap,O=!!p.metalnessMap,C=!!p.roughnessMap,I=p.anisotropy>0,_=p.clearcoat>0,L=p.dispersion>0,P=p.iridescence>0,G=p.sheen>0,V=p.transmission>0,W=I&&!!p.anisotropyMap,ce=_&&!!p.clearcoatMap,pe=_&&!!p.clearcoatNormalMap,ve=_&&!!p.clearcoatRoughnessMap,ue=P&&!!p.iridescenceMap,Ae=P&&!!p.iridescenceThicknessMap,Te=G&&!!p.sheenColorMap,be=G&&!!p.sheenRoughnessMap,Ne=!!p.specularMap,We=!!p.specularColorMap,Ke=!!p.specularIntensityMap,Ee=V&&!!p.transmissionMap,Oe=V&&!!p.thicknessMap,Je=!!p.gradientMap,Bt=!!p.alphaMap,Sn=p.alphaTest>0,Ot=!!p.alphaHash,wn=!!p.extensions,Xn=Gr;p.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(Xn=n.toneMapping));let $={shaderID:z,shaderType:p.type,shaderName:p.name,vertexShader:te,fragmentShader:ee,defines:p.defines,customVertexShaderID:ne,customFragmentShaderID:ae,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:j,batchingColor:j&&M._colorsTexture!==null,instancing:Z,instancingColor:Z&&M.instanceColor!==null,instancingMorph:Z&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:qa,alphaToCoverage:!!p.alphaToCoverage,map:J,matcap:ie,envMap:oe,envMapMode:oe&&b.mapping,envMapCubeUVHeight:U,aoMap:le,lightMap:S,bumpMap:T,normalMap:N,displacementMap:d&&k,emissiveMap:R,normalMapObjectSpace:N&&p.normalMapType===T0,normalMapTangentSpace:N&&p.normalMapType===w0,metalnessMap:O,roughnessMap:C,anisotropy:I,anisotropyMap:W,clearcoat:_,clearcoatMap:ce,clearcoatNormalMap:pe,clearcoatRoughnessMap:ve,dispersion:L,iridescence:P,iridescenceMap:ue,iridescenceThicknessMap:Ae,sheen:G,sheenColorMap:Te,sheenRoughnessMap:be,specularMap:Ne,specularColorMap:We,specularIntensityMap:Ke,transmission:V,transmissionMap:Ee,thicknessMap:Oe,gradientMap:Je,opaque:p.transparent===!1&&p.blending===Ml&&p.alphaToCoverage===!1,alphaMap:Bt,alphaTest:Sn,alphaHash:Ot,combine:p.combine,mapUv:J&&v(p.map.channel),aoMapUv:le&&v(p.aoMap.channel),lightMapUv:S&&v(p.lightMap.channel),bumpMapUv:T&&v(p.bumpMap.channel),normalMapUv:N&&v(p.normalMap.channel),displacementMapUv:k&&v(p.displacementMap.channel),emissiveMapUv:R&&v(p.emissiveMap.channel),metalnessMapUv:O&&v(p.metalnessMap.channel),roughnessMapUv:C&&v(p.roughnessMap.channel),anisotropyMapUv:W&&v(p.anisotropyMap.channel),clearcoatMapUv:ce&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&v(p.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:be&&v(p.sheenRoughnessMap.channel),specularMapUv:Ne&&v(p.specularMap.channel),specularColorMapUv:We&&v(p.specularColorMap.channel),specularIntensityMapUv:Ke&&v(p.specularIntensityMap.channel),transmissionMapUv:Ee&&v(p.transmissionMap.channel),thicknessMapUv:Oe&&v(p.thicknessMap.channel),alphaMapUv:Bt&&v(p.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(N||I),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!w.attributes.uv&&(J||Bt),fog:!!E,useFog:p.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:X,skinning:M.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:re,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xn,decodeVideoTexture:J&&p.map.isVideoTexture===!0&&At.getTransfer(p.map.colorSpace)===Nt,decodeVideoTextureEmissive:R&&p.emissiveMap.isVideoTexture===!0&&At.getTransfer(p.emissiveMap.colorSpace)===Nt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===zt,flipSided:p.side===ui,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:wn&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wn&&p.extensions.multiDraw===!0||j)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return $.vertexUv1s=c.has(1),$.vertexUv2s=c.has(2),$.vertexUv3s=c.has(3),c.clear(),$},getProgramCacheKey:function(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let y in p.defines)g.push(y),g.push(p.defines[y]);return p.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,p),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,p),g.push(n.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()},getUniforms:function(p){let g=m[p.type],y;if(g){let x=mr[g];y=B0.clone(x.uniforms)}else y=p.uniforms;return y},acquireProgram:function(p,g){let y;for(let x=0,M=h.length;x<M;x++){let E=h[x];if(E.cacheKey===g){y=E,++y.usedTimes;break}}return y===void 0&&(y=new vx(n,g,p,a),h.push(y)),y},releaseProgram:function(p){if(--p.usedTimes==0){let g=h.indexOf(p);h[g]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function _x(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Mx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function lg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cg(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Mx),i.length>1&&i.sort(o||lg),r.length>1&&r.sort(o||lg)}}}function bx(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new cg,n.set(e,[r])):t>=i.length?(r=new cg,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Sx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ve};break;case"SpotLight":t={position:new D,direction:new D,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var wx=0;function Tx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ax(n){let e=new Sx,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new D);let r=new D,a=new Ie,s=new Ie;return{setup:function(o){let l=0,c=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let u=0,d=0,f=0,m=0,v=0,p=0,g=0,y=0,x=0,M=0,E=0;o.sort(Tx);for(let A=0,b=o.length;A<b;A++){let U=o[A],z=U.color,H=U.intensity,Y=U.distance,te=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)l+=z.r*H,c+=z.g*H,h+=z.b*H;else if(U.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(U.sh.coefficients[ee],H);E++}else if(U.isDirectionalLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ne=U.shadow,ae=t.get(U);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,i.directionalShadow[u]=ae,i.directionalShadowMap[u]=te,i.directionalShadowMatrix[u]=U.shadow.matrix,p++}i.directional[u]=ee,u++}else if(U.isSpotLight){let ee=e.get(U);ee.position.setFromMatrixPosition(U.matrixWorld),ee.color.copy(z).multiplyScalar(H),ee.distance=Y,ee.coneCos=Math.cos(U.angle),ee.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ee.decay=U.decay,i.spot[f]=ee;let ne=U.shadow;if(U.map&&(i.spotLightMap[x]=U.map,x++,ne.updateMatrices(U),U.castShadow&&M++),i.spotLightMatrix[f]=ne.matrix,U.castShadow){let ae=t.get(U);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,i.spotShadow[f]=ae,i.spotShadowMap[f]=te,y++}f++}else if(U.isRectAreaLight){let ee=e.get(U);ee.color.copy(z).multiplyScalar(H),ee.halfWidth.set(.5*U.width,0,0),ee.halfHeight.set(0,.5*U.height,0),i.rectArea[m]=ee,m++}else if(U.isPointLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),ee.distance=U.distance,ee.decay=U.decay,U.castShadow){let ne=U.shadow,ae=t.get(U);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,ae.shadowCameraNear=ne.camera.near,ae.shadowCameraFar=ne.camera.far,i.pointShadow[d]=ae,i.pointShadowMap[d]=te,i.pointShadowMatrix[d]=U.shadow.matrix,g++}i.point[d]=ee,d++}else if(U.isHemisphereLight){let ee=e.get(U);ee.skyColor.copy(U.color).multiplyScalar(H),ee.groundColor.copy(U.groundColor).multiplyScalar(H),i.hemi[v]=ee,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let w=i.hash;w.directionalLength===u&&w.pointLength===d&&w.spotLength===f&&w.rectAreaLength===m&&w.hemiLength===v&&w.numDirectionalShadows===p&&w.numPointShadows===g&&w.numSpotShadows===y&&w.numSpotMaps===x&&w.numLightProbes===E||(i.directional.length=u,i.spot.length=f,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,w.directionalLength=u,w.pointLength=d,w.spotLength=f,w.rectAreaLength=m,w.hemiLength=v,w.numDirectionalShadows=p,w.numPointShadows=g,w.numSpotShadows=y,w.numSpotMaps=x,w.numLightProbes=E,i.version=wx++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,m=l.matrixWorldInverse;for(let v=0,p=o.length;v<p;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[f];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),f++}}},state:i}}function hg(n){let e=new Ax(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function Ex(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new hg(n),e.set(t,[a])):i>=r.length?(a=new hg(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function Cx(n,e,t){let i=new kr,r=new ye,a=new ye,s=new ut,o=new uh({depthPacking:S0}),l=new dh,c={},h=t.maxTextureSize,u={[eo]:ui,[ui]:eo,[zt]:zt},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new mt;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cd;let g=this.type;function y(w,A){let b=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ci(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,b,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,b,f,v,null)}function x(w,A,b,U){let z=null,H=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(H!==void 0)z=H;else if(z=b.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let Y=z.uuid,te=A.uuid,ee=c[Y];ee===void 0&&(ee={},c[Y]=ee);let ne=ee[te];ne===void 0&&(ne=z.clone(),ee[te]=ne,A.addEventListener("dispose",E)),z=ne}return z.visible=A.visible,z.wireframe=A.wireframe,z.side=U===fr?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],z.alphaMap=A.alphaMap,z.alphaTest=A.alphaTest,z.map=A.map,z.clipShadows=A.clipShadows,z.clippingPlanes=A.clippingPlanes,z.clipIntersection=A.clipIntersection,z.displacementMap=A.displacementMap,z.displacementScale=A.displacementScale,z.displacementBias=A.displacementBias,z.wireframeLinewidth=A.wireframeLinewidth,z.linewidth=A.linewidth,b.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(n.properties.get(z).light=b),z}function M(w,A,b,U,z){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===fr)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let Y=e.update(w),te=w.material;if(Array.isArray(te)){let ee=Y.groups;for(let ne=0,ae=ee.length;ne<ae;ne++){let re=ee[ne],q=te[re.materialIndex];if(q&&q.visible){let X=x(w,q,U,z);w.onBeforeShadow(n,w,A,b,Y,X,re),n.renderBufferDirect(b,null,Y,X,w,re),w.onAfterShadow(n,w,A,b,Y,X,re)}}}else if(te.visible){let ee=x(w,te,U,z);w.onBeforeShadow(n,w,A,b,Y,ee,null),n.renderBufferDirect(b,null,Y,ee,w,null),w.onAfterShadow(n,w,A,b,Y,ee,null)}}let H=w.children;for(let Y=0,te=H.length;Y<te;Y++)M(H[Y],A,b,U,z)}function E(w){w.target.removeEventListener("dispose",E);for(let A in c){let b=c[A],U=w.target.uuid;U in b&&(b[U].dispose(),delete b[U])}}this.render=function(w,A,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let U=n.getRenderTarget(),z=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(_a),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let te=g!==fr&&this.type===fr,ee=g===fr&&this.type!==fr;for(let ne=0,ae=w.length;ne<ae;ne++){let re=w[ne],q=re.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let X=q.getFrameExtents();if(r.multiply(X),a.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/X.x),r.x=a.x*X.x,q.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/X.y),r.y=a.y*X.y,q.mapSize.y=a.y)),q.map===null||te===!0||ee===!0){let j=this.type!==fr?{minFilter:Di,magFilter:Di}:{};q.map!==null&&q.map.dispose(),q.map=new ci(r.x,r.y,j),q.map.texture.name=re.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let Z=q.getViewportCount();for(let j=0;j<Z;j++){let J=q.getViewport(j);s.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),Y.viewport(s),q.updateMatrices(re,j),i=q.getFrustum(),M(A,b,q.camera,re,this.type)}q.isPointLightShadow!==!0&&this.type===fr&&y(q,b),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(U,z,H)}}var Rx={[Eh]:Ch,[Rh]:Ih,[Lh]:Dh,[Sl]:Ph,[Ch]:Eh,[Ih]:Rh,[Dh]:Lh,[Ph]:Sl};function Lx(n,e){let t=new function(){let C=!1,I=new ut,_=null,L=new ut(0,0,0,0);return{setMask:function(P){_===P||C||(n.colorMask(P,P,P,P),_=P)},setLocked:function(P){C=P},setClear:function(P,G,V,W,ce){ce===!0&&(P*=W,G*=W,V*=W),I.set(P,G,V,W),L.equals(I)===!1&&(n.clearColor(P,G,V,W),L.copy(I))},reset:function(){C=!1,_=null,L.set(-1,0,0,0)}}},i=new function(){let C=!1,I=!1,_=null,L=null,P=null;return{setReversed:function(G){if(I!==G){let V=e.get("EXT_clip_control");I?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT);let W=P;P=null,this.setClear(W)}I=G},getReversed:function(){return I},setTest:function(G){G?oe(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(G){_===G||C||(n.depthMask(G),_=G)},setFunc:function(G){if(I&&(G=Rx[G]),L!==G){switch(G){case Eh:n.depthFunc(n.NEVER);break;case Ch:n.depthFunc(n.ALWAYS);break;case Rh:n.depthFunc(n.LESS);break;case Sl:n.depthFunc(n.LEQUAL);break;case Lh:n.depthFunc(n.EQUAL);break;case Ph:n.depthFunc(n.GEQUAL);break;case Ih:n.depthFunc(n.GREATER);break;case Dh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}L=G}},setLocked:function(G){C=G},setClear:function(G){P!==G&&(I&&(G=1-G),n.clearDepth(G),P=G)},reset:function(){C=!1,_=null,L=null,P=null,I=!1}}},r=new function(){let C=!1,I=null,_=null,L=null,P=null,G=null,V=null,W=null,ce=null;return{setTest:function(pe){C||(pe?oe(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(pe){I===pe||C||(n.stencilMask(pe),I=pe)},setFunc:function(pe,ve,ue){_===pe&&L===ve&&P===ue||(n.stencilFunc(pe,ve,ue),_=pe,L=ve,P=ue)},setOp:function(pe,ve,ue){G===pe&&V===ve&&W===ue||(n.stencilOp(pe,ve,ue),G=pe,V=ve,W=ue)},setLocked:function(pe){C=pe},setClear:function(pe){ce!==pe&&(n.clearStencil(pe),ce=pe)},reset:function(){C=!1,I=null,_=null,L=null,P=null,G=null,V=null,W=null,ce=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,y=null,x=null,M=new Ve(0,0,0),E=0,w=!1,A=null,b=null,U=null,z=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ee=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=ee>=1):ne.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=ee>=2);let ae=null,re={},q=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),Z=new ut().fromArray(q),j=new ut().fromArray(X);function J(C,I,_,L){let P=new Uint8Array(4),G=n.createTexture();n.bindTexture(C,G),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let V=0;V<_;V++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(I,0,n.RGBA,1,1,L,0,n.RGBA,n.UNSIGNED_BYTE,P):n.texImage2D(I+V,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,P);return G}let ie={};function oe(C){o[C]!==!0&&(n.enable(C),o[C]=!0)}function le(C){o[C]!==!1&&(n.disable(C),o[C]=!1)}ie[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),oe(n.DEPTH_TEST),i.setFunc(Sl),k(!1),R(Ed),oe(n.CULL_FACE),N(_a);let S={[to]:n.FUNC_ADD,[Wm]:n.FUNC_SUBTRACT,[qm]:n.FUNC_REVERSE_SUBTRACT};S[Xm]=n.MIN,S[jm]=n.MAX;let T={[Th]:n.ZERO,[Ym]:n.ONE,[$m]:n.SRC_COLOR,[Ah]:n.SRC_ALPHA,[t0]:n.SRC_ALPHA_SATURATE,[Qm]:n.DST_COLOR,[Jm]:n.DST_ALPHA,[Zm]:n.ONE_MINUS_SRC_COLOR,[bl]:n.ONE_MINUS_SRC_ALPHA,[e0]:n.ONE_MINUS_DST_COLOR,[Km]:n.ONE_MINUS_DST_ALPHA,[n0]:n.CONSTANT_COLOR,[i0]:n.ONE_MINUS_CONSTANT_COLOR,[r0]:n.CONSTANT_ALPHA,[a0]:n.ONE_MINUS_CONSTANT_ALPHA};function N(C,I,_,L,P,G,V,W,ce,pe){if(C!==_a){if(d===!1&&(oe(n.BLEND),d=!0),C===wh)P=P||I,G=G||_,V=V||L,I===m&&P===g||(n.blendEquationSeparate(S[I],S[P]),m=I,g=P),_===v&&L===p&&G===y&&V===x||(n.blendFuncSeparate(T[_],T[L],T[G],T[V]),v=_,p=L,y=G,x=V),W.equals(M)!==!1&&ce===E||(n.blendColor(W.r,W.g,W.b,ce),M.copy(W),E=ce),f=C,w=!1;else if(C!==f||pe!==w){if(m===to&&g===to||(n.blendEquation(n.FUNC_ADD),m=to,g=to),pe)switch(C){case Ml:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rd:n.blendFunc(n.ONE,n.ONE);break;case Ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}else switch(C){case Ml:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}v=null,p=null,y=null,x=null,M.set(0,0,0),E=0,f=C,w=pe}}else d===!0&&(le(n.BLEND),d=!1)}function k(C){A!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),A=C)}function R(C){C!==Gm?(oe(n.CULL_FACE),C!==b&&(C===Ed?n.cullFace(n.BACK):C===Hm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),b=C}function O(C,I,_){C?(oe(n.POLYGON_OFFSET_FILL),z===I&&H===_||(n.polygonOffset(I,_),z=I,H=_)):le(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:oe,disable:le,bindFramebuffer:function(C,I){return l[C]!==I&&(n.bindFramebuffer(C,I),l[C]=I,C===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=I),C===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(C,I){let _=h,L=!1;if(C){_=c.get(I),_===void 0&&(_=[],c.set(I,_));let P=C.textures;if(_.length!==P.length||_[0]!==n.COLOR_ATTACHMENT0){for(let G=0,V=P.length;G<V;G++)_[G]=n.COLOR_ATTACHMENT0+G;_.length=P.length,L=!0}}else _[0]!==n.BACK&&(_[0]=n.BACK,L=!0);L&&n.drawBuffers(_)},useProgram:function(C){return u!==C&&(n.useProgram(C),u=C,!0)},setBlending:N,setMaterial:function(C,I){C.side===zt?le(n.CULL_FACE):oe(n.CULL_FACE);let _=C.side===ui;I&&(_=!_),k(_),C.blending===Ml&&C.transparent===!1?N(_a):N(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),i.setFunc(C.depthFunc),i.setTest(C.depthTest),i.setMask(C.depthWrite),t.setMask(C.colorWrite);let L=C.stencilWrite;r.setTest(L),L&&(r.setMask(C.stencilWriteMask),r.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),r.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),O(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:k,setCullFace:R,setLineWidth:function(C){C!==U&&(te&&n.lineWidth(C),U=C)},setPolygonOffset:O,setScissorTest:function(C){C?oe(n.SCISSOR_TEST):le(n.SCISSOR_TEST)},activeTexture:function(C){C===void 0&&(C=n.TEXTURE0+Y-1),ae!==C&&(n.activeTexture(C),ae=C)},bindTexture:function(C,I,_){_===void 0&&(_=ae===null?n.TEXTURE0+Y-1:ae);let L=re[_];L===void 0&&(L={type:void 0,texture:void 0},re[_]=L),L.type===C&&L.texture===I||(ae!==_&&(n.activeTexture(_),ae=_),n.bindTexture(C,I||ie[C]),L.type=C,L.texture=I)},unbindTexture:function(){let C=re[ae];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},updateUBOMapping:function(C,I){let _=s.get(I);_===void 0&&(_=new WeakMap,s.set(I,_));let L=_.get(C);L===void 0&&(L=n.getUniformBlockIndex(I,C.name),_.set(C,L))},uniformBlockBinding:function(C,I){let _=s.get(I).get(C);a.get(I)!==_&&(n.uniformBlockBinding(I,_,C.__bindingPointIndex),a.set(I,_))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},scissor:function(C){Z.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Z.copy(C))},viewport:function(C){j.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),j.copy(C))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},ae=null,re={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,m=null,v=null,p=null,g=null,y=null,x=null,M=new Ve(0,0,0),E=0,w=!1,A=null,b=null,U=null,z=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Px(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,T){return f?new OffscreenCanvas(S,T):Ws("canvas")}function v(S,T,N){let k=1,R=le(S);if((R.width>N||R.height>N)&&(k=N/Math.max(R.width,R.height)),k<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let O=Math.floor(k*R.width),C=Math.floor(k*R.height);u===void 0&&(u=m(O,C));let I=T?m(O,C):u;return I.width=O,I.height=C,I.getContext("2d").drawImage(S,0,0,O,C),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+O+"x"+C+")."),I}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),S}return S}function p(S){return S.generateMipmaps}function g(S){n.generateMipmap(S)}function y(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(S,T,N,k,R=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let O=T;if(T===n.RED&&(N===n.FLOAT&&(O=n.R32F),N===n.HALF_FLOAT&&(O=n.R16F),N===n.UNSIGNED_BYTE&&(O=n.R8)),T===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(O=n.R8UI),N===n.UNSIGNED_SHORT&&(O=n.R16UI),N===n.UNSIGNED_INT&&(O=n.R32UI),N===n.BYTE&&(O=n.R8I),N===n.SHORT&&(O=n.R16I),N===n.INT&&(O=n.R32I)),T===n.RG&&(N===n.FLOAT&&(O=n.RG32F),N===n.HALF_FLOAT&&(O=n.RG16F),N===n.UNSIGNED_BYTE&&(O=n.RG8)),T===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(O=n.RG8UI),N===n.UNSIGNED_SHORT&&(O=n.RG16UI),N===n.UNSIGNED_INT&&(O=n.RG32UI),N===n.BYTE&&(O=n.RG8I),N===n.SHORT&&(O=n.RG16I),N===n.INT&&(O=n.RG32I)),T===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(O=n.RGB8UI),N===n.UNSIGNED_SHORT&&(O=n.RGB16UI),N===n.UNSIGNED_INT&&(O=n.RGB32UI),N===n.BYTE&&(O=n.RGB8I),N===n.SHORT&&(O=n.RGB16I),N===n.INT&&(O=n.RGB32I)),T===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),N===n.UNSIGNED_INT&&(O=n.RGBA32UI),N===n.BYTE&&(O=n.RGBA8I),N===n.SHORT&&(O=n.RGBA16I),N===n.INT&&(O=n.RGBA32I)),T===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),T===n.RGBA){let C=R?Ko:At.getTransfer(k);N===n.FLOAT&&(O=n.RGBA32F),N===n.HALF_FLOAT&&(O=n.RGBA16F),N===n.UNSIGNED_BYTE&&(O=C===Nt?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return O!==n.R16F&&O!==n.R32F&&O!==n.RG16F&&O!==n.RG32F&&O!==n.RGBA16F&&O!==n.RGBA32F||e.get("EXT_color_buffer_float"),O}function M(S,T){let N;return S?T===null||T===Ma||T===io?N=n.DEPTH24_STENCIL8:T===Zn?N=n.DEPTH32F_STENCIL8:T===no&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ma||T===io?N=n.DEPTH_COMPONENT24:T===Zn?N=n.DEPTH_COMPONENT32F:T===no&&(N=n.DEPTH_COMPONENT16),N}function E(S,T){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Di&&S.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?T.mipmaps.length:1}function w(S){let T=S.target;T.removeEventListener("dispose",w),(function(N){let k=i.get(N);if(k.__webglInit===void 0)return;let R=N.source,O=d.get(R);if(O){let C=O[k.__cacheKey];C.usedTimes--,C.usedTimes===0&&b(N),Object.keys(O).length===0&&d.delete(R)}i.remove(N)})(T),T.isVideoTexture&&h.delete(T)}function A(S){let T=S.target;T.removeEventListener("dispose",A),(function(N){let k=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(k.__webglFramebuffer[O]))for(let C=0;C<k.__webglFramebuffer[O].length;C++)n.deleteFramebuffer(k.__webglFramebuffer[O][C]);else n.deleteFramebuffer(k.__webglFramebuffer[O]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[O])}else{if(Array.isArray(k.__webglFramebuffer))for(let O=0;O<k.__webglFramebuffer.length;O++)n.deleteFramebuffer(k.__webglFramebuffer[O]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let O=0;O<k.__webglColorRenderbuffer.length;O++)k.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[O]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let R=N.textures;for(let O=0,C=R.length;O<C;O++){let I=i.get(R[O]);I.__webglTexture&&(n.deleteTexture(I.__webglTexture),s.memory.textures--),i.remove(R[O])}i.remove(N)})(T)}function b(S){let T=i.get(S);n.deleteTexture(T.__webglTexture);let N=S.source;delete d.get(N)[T.__cacheKey],s.memory.textures--}let U=0;function z(S,T){let N=i.get(S);if(S.isVideoTexture&&(function(k){let R=s.render.frame;h.get(k)!==R&&(h.set(k,R),k.update())})(S),S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){let k=S.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void ae(N,S,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+T)}let H={[Gn]:n.REPEAT,[Vs]:n.CLAMP_TO_EDGE,[Wc]:n.MIRRORED_REPEAT},Y={[Di]:n.NEAREST,[g0]:n.NEAREST_MIPMAP_NEAREST,[Tl]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[zh]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},te={[A0]:n.NEVER,[I0]:n.ALWAYS,[E0]:n.LESS,[hp]:n.LEQUAL,[C0]:n.EQUAL,[P0]:n.GEQUAL,[R0]:n.GREATER,[L0]:n.NOTEQUAL};function ee(S,T){if(T.type!==Zn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==An&&T.magFilter!==zh&&T.magFilter!==Tl&&T.magFilter!==Yi&&T.minFilter!==An&&T.minFilter!==zh&&T.minFilter!==Tl&&T.minFilter!==Yi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,H[T.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,H[T.wrapT]),S!==n.TEXTURE_3D&&S!==n.TEXTURE_2D_ARRAY||n.texParameteri(S,n.TEXTURE_WRAP_R,H[T.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,Y[T.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Di||T.minFilter!==Tl&&T.minFilter!==Yi||T.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ne(S,T){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,T.addEventListener("dispose",w));let k=T.source,R=d.get(k);R===void 0&&(R={},d.set(k,R));let O=(function(C){let I=[];return I.push(C.wrapS),I.push(C.wrapT),I.push(C.wrapR||0),I.push(C.magFilter),I.push(C.minFilter),I.push(C.anisotropy),I.push(C.internalFormat),I.push(C.format),I.push(C.type),I.push(C.generateMipmaps),I.push(C.premultiplyAlpha),I.push(C.flipY),I.push(C.unpackAlignment),I.push(C.colorSpace),I.join()})(T);if(O!==S.__cacheKey){R[O]===void 0&&(R[O]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,N=!0),R[O].usedTimes++;let C=R[S.__cacheKey];C!==void 0&&(R[S.__cacheKey].usedTimes--,C.usedTimes===0&&b(T)),S.__cacheKey=O,S.__webglTexture=R[O].texture}return N}function ae(S,T,N){let k=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(k=n.TEXTURE_3D);let R=ne(S,T),O=T.source;t.bindTexture(k,S.__webglTexture,n.TEXTURE0+N);let C=i.get(O);if(O.version!==C.__version||R===!0){t.activeTexture(n.TEXTURE0+N);let I=At.getPrimaries(At.workingColorSpace),_=T.colorSpace===Hr?null:At.getPrimaries(T.colorSpace),L=T.colorSpace===Hr||I===_?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let P=v(T.image,!1,r.maxTextureSize);P=oe(T,P);let G=a.convert(T.format,T.colorSpace),V=a.convert(T.type),W,ce=x(T.internalFormat,G,V,T.colorSpace,T.isVideoTexture);ee(k,T);let pe=T.mipmaps,ve=T.isVideoTexture!==!0,ue=C.__version===void 0||R===!0,Ae=O.dataReady,Te=E(T,P);if(T.isDepthTexture)ce=M(T.format===Wa,T.type),ue&&(ve?t.texStorage2D(n.TEXTURE_2D,1,ce,P.width,P.height):t.texImage2D(n.TEXTURE_2D,0,ce,P.width,P.height,0,G,V,null));else if(T.isDataTexture)if(pe.length>0){ve&&ue&&t.texStorage2D(n.TEXTURE_2D,Te,ce,pe[0].width,pe[0].height);for(let be=0,Ne=pe.length;be<Ne;be++)W=pe[be],ve?Ae&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,W.width,W.height,G,V,W.data):t.texImage2D(n.TEXTURE_2D,be,ce,W.width,W.height,0,G,V,W.data);T.generateMipmaps=!1}else ve?(ue&&t.texStorage2D(n.TEXTURE_2D,Te,ce,P.width,P.height),Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,G,V,P.data)):t.texImage2D(n.TEXTURE_2D,0,ce,P.width,P.height,0,G,V,P.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ce,pe[0].width,pe[0].height,P.depth);for(let be=0,Ne=pe.length;be<Ne;be++)if(W=pe[be],T.format!==fn)if(G!==null)if(ve){if(Ae)if(T.layerUpdates.size>0){let We=gp(W.width,W.height,T.format,T.type);for(let Ke of T.layerUpdates){let Ee=W.data.subarray(Ke*We/W.data.BYTES_PER_ELEMENT,(Ke+1)*We/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,Ke,W.width,W.height,1,G,Ee)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,W.width,W.height,P.depth,G,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,ce,W.width,W.height,P.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,W.width,W.height,P.depth,G,V,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,ce,W.width,W.height,P.depth,0,G,V,W.data)}else{ve&&ue&&t.texStorage2D(n.TEXTURE_2D,Te,ce,pe[0].width,pe[0].height);for(let be=0,Ne=pe.length;be<Ne;be++)W=pe[be],T.format!==fn?G!==null?ve?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,W.width,W.height,G,W.data):t.compressedTexImage2D(n.TEXTURE_2D,be,ce,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ae&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,W.width,W.height,G,V,W.data):t.texImage2D(n.TEXTURE_2D,be,ce,W.width,W.height,0,G,V,W.data)}else if(T.isDataArrayTexture)if(ve){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ce,P.width,P.height,P.depth),Ae)if(T.layerUpdates.size>0){let be=gp(P.width,P.height,T.format,T.type);for(let Ne of T.layerUpdates){let We=P.data.subarray(Ne*be/P.data.BYTES_PER_ELEMENT,(Ne+1)*be/P.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,P.width,P.height,1,G,V,We)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,G,V,P.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,P.width,P.height,P.depth,0,G,V,P.data);else if(T.isData3DTexture)ve?(ue&&t.texStorage3D(n.TEXTURE_3D,Te,ce,P.width,P.height,P.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,G,V,P.data)):t.texImage3D(n.TEXTURE_3D,0,ce,P.width,P.height,P.depth,0,G,V,P.data);else if(T.isFramebufferTexture){if(ue)if(ve)t.texStorage2D(n.TEXTURE_2D,Te,ce,P.width,P.height);else{let be=P.width,Ne=P.height;for(let We=0;We<Te;We++)t.texImage2D(n.TEXTURE_2D,We,ce,be,Ne,0,G,V,null),be>>=1,Ne>>=1}}else if(pe.length>0){if(ve&&ue){let be=le(pe[0]);t.texStorage2D(n.TEXTURE_2D,Te,ce,be.width,be.height)}for(let be=0,Ne=pe.length;be<Ne;be++)W=pe[be],ve?Ae&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,G,V,W):t.texImage2D(n.TEXTURE_2D,be,ce,G,V,W);T.generateMipmaps=!1}else if(ve){if(ue){let be=le(P);t.texStorage2D(n.TEXTURE_2D,Te,ce,be.width,be.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,G,V,P)}else t.texImage2D(n.TEXTURE_2D,0,ce,G,V,P);p(T)&&g(k),C.__version=O.version,T.onUpdate&&T.onUpdate(T)}S.__version=T.version}function re(S,T,N,k,R,O){let C=a.convert(N.format,N.colorSpace),I=a.convert(N.type),_=x(N.internalFormat,C,I,N.colorSpace),L=i.get(T),P=i.get(N);if(P.__renderTarget=T,!L.__hasExternalTextures){let G=Math.max(1,T.width>>O),V=Math.max(1,T.height>>O);R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?t.texImage3D(R,O,_,G,V,T.depth,0,C,I,null):t.texImage2D(R,O,_,G,V,0,C,I,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),ie(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,R,P.__webglTexture,0,J(T)):(R===n.TEXTURE_2D||R>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,R,P.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function q(S,T,N){if(n.bindRenderbuffer(n.RENDERBUFFER,S),T.depthBuffer){let k=T.depthTexture,R=k&&k.isDepthTexture?k.type:null,O=M(T.stencilBuffer,R),C=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=J(T);ie(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I,O,T.width,T.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,I,O,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,O,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,C,n.RENDERBUFFER,S)}else{let k=T.textures;for(let R=0;R<k.length;R++){let O=k[R],C=a.convert(O.format,O.colorSpace),I=a.convert(O.type),_=x(O.internalFormat,C,I,O.colorSpace),L=J(T);N&&ie(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,L,_,T.width,T.height):ie(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L,_,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function X(S){let T=i.get(S),N=S.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==S.depthTexture){let k=S.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),k){let R=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,k.removeEventListener("dispose",R)};k.addEventListener("dispose",R),T.__depthDisposeCallback=R}T.__boundDepthTexture=k}if(S.depthTexture&&!T.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");(function(k,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(R.depthTexture);O.__renderTarget=R,O.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),z(R.depthTexture,0);let C=O.__webglTexture,I=J(R);if(R.depthTexture.format===Gs)ie(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,C,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,C,0);else{if(R.depthTexture.format!==Wa)throw new Error("Unknown depthTexture format");ie(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,C,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,C,0)}})(T.__webglFramebuffer,S)}else if(N){T.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[k]),T.__webglDepthbuffer[k]===void 0)T.__webglDepthbuffer[k]=n.createRenderbuffer(),q(T.__webglDepthbuffer[k],S,!1);else{let R=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=T.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,O)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),q(T.__webglDepthbuffer,S,!1);else{let k=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,R)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let Z=[],j=[];function J(S){return Math.min(r.maxSamples,S.samples)}function ie(S){let T=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function oe(S,T){let N=S.colorSpace,k=S.format,R=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==qa&&N!==Hr&&(At.getTransfer(N)===Nt?k===fn&&R===$i||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),T}function le(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=U;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),U+=1,S},this.resetTextureUnits=function(){U=0},this.setTexture2D=z,this.setTexture2DArray=function(S,T){let N=i.get(S);S.version>0&&N.__version!==S.version?ae(N,S,T):t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(S,T){let N=i.get(S);S.version>0&&N.__version!==S.version?ae(N,S,T):t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(S,T){let N=i.get(S);S.version>0&&N.__version!==S.version?(function(k,R,O){if(R.image.length!==6)return;let C=ne(k,R),I=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+O);let _=i.get(I);if(I.version!==_.__version||C===!0){t.activeTexture(n.TEXTURE0+O);let L=At.getPrimaries(At.workingColorSpace),P=R.colorSpace===Hr?null:At.getPrimaries(R.colorSpace),G=R.colorSpace===Hr||L===P?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let V=R.isCompressedTexture||R.image[0].isCompressedTexture,W=R.image[0]&&R.image[0].isDataTexture,ce=[];for(let Ee=0;Ee<6;Ee++)ce[Ee]=V||W?W?R.image[Ee].image:R.image[Ee]:v(R.image[Ee],!0,r.maxCubemapSize),ce[Ee]=oe(R,ce[Ee]);let pe=ce[0],ve=a.convert(R.format,R.colorSpace),ue=a.convert(R.type),Ae=x(R.internalFormat,ve,ue,R.colorSpace),Te=R.isVideoTexture!==!0,be=_.__version===void 0||C===!0,Ne=I.dataReady,We,Ke=E(R,pe);if(ee(n.TEXTURE_CUBE_MAP,R),V){Te&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,Ae,pe.width,pe.height);for(let Ee=0;Ee<6;Ee++){We=ce[Ee].mipmaps;for(let Oe=0;Oe<We.length;Oe++){let Je=We[Oe];R.format!==fn?ve!==null?Te?Ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Oe,0,0,Je.width,Je.height,ve,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Oe,Ae,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Oe,0,0,Je.width,Je.height,ve,ue,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Oe,Ae,Je.width,Je.height,0,ve,ue,Je.data)}}}else{if(We=R.mipmaps,Te&&be){We.length>0&&Ke++;let Ee=le(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,Ae,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(W){Te?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ce[Ee].width,ce[Ee].height,ve,ue,ce[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,ce[Ee].width,ce[Ee].height,0,ve,ue,ce[Ee].data);for(let Oe=0;Oe<We.length;Oe++){let Je=We[Oe].image[Ee].image;Te?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Oe+1,0,0,Je.width,Je.height,ve,ue,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Oe+1,Ae,Je.width,Je.height,0,ve,ue,Je.data)}}else{Te?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ve,ue,ce[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,ve,ue,ce[Ee]);for(let Oe=0;Oe<We.length;Oe++){let Je=We[Oe];Te?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Oe+1,0,0,ve,ue,Je.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Oe+1,Ae,ve,ue,Je.image[Ee])}}}p(R)&&g(n.TEXTURE_CUBE_MAP),_.__version=I.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version})(N,S,T):t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(S,T,N){let k=i.get(S);T!==void 0&&re(k.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&X(S)},this.setupRenderTarget=function(S){let T=S.texture,N=i.get(S),k=i.get(T);S.addEventListener("dispose",A);let R=S.textures,O=S.isWebGLCubeRenderTarget===!0,C=R.length>1;if(C||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=T.version,s.memory.textures++),O){N.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){N.__webglFramebuffer[I]=[];for(let _=0;_<T.mipmaps.length;_++)N.__webglFramebuffer[I][_]=n.createFramebuffer()}else N.__webglFramebuffer[I]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){N.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)N.__webglFramebuffer[I]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(C)for(let I=0,_=R.length;I<_;I++){let L=i.get(R[I]);L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture(),s.memory.textures++)}if(S.samples>0&&ie(S)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let I=0;I<R.length;I++){let _=R[I];N.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[I]);let L=a.convert(_.format,_.colorSpace),P=a.convert(_.type),G=x(_.internalFormat,L,P,_.colorSpace,S.isXRRenderTarget===!0),V=J(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,G,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,N.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),q(N.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),ee(n.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let _=0;_<T.mipmaps.length;_++)re(N.__webglFramebuffer[I][_],S,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,_);else re(N.__webglFramebuffer[I],S,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);p(T)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(C){for(let I=0,_=R.length;I<_;I++){let L=R[I],P=i.get(L);t.bindTexture(n.TEXTURE_2D,P.__webglTexture),ee(n.TEXTURE_2D,L),re(N.__webglFramebuffer,S,L,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,0),p(L)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let I=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(I=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,k.__webglTexture),ee(I,T),T.mipmaps&&T.mipmaps.length>0)for(let _=0;_<T.mipmaps.length;_++)re(N.__webglFramebuffer[_],S,T,n.COLOR_ATTACHMENT0,I,_);else re(N.__webglFramebuffer,S,T,n.COLOR_ATTACHMENT0,I,0);p(T)&&g(I),t.unbindTexture()}S.depthBuffer&&X(S)},this.updateRenderTargetMipmap=function(S){let T=S.textures;for(let N=0,k=T.length;N<k;N++){let R=T[N];if(p(R)){let O=y(S),C=i.get(R).__webglTexture;t.bindTexture(O,C),g(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(ie(S)===!1){let T=S.textures,N=S.width,k=S.height,R=n.COLOR_BUFFER_BIT,O=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=i.get(S),I=T.length>1;if(I)for(let _=0;_<T.length;_++)t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,C.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,C.__webglFramebuffer);for(let _=0;_<T.length;_++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(R|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(R|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,C.__webglColorRenderbuffer[_]);let L=i.get(T[_]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,N,k,0,0,N,k,R,n.NEAREST),l===!0&&(Z.length=0,j.length=0,Z.push(n.COLOR_ATTACHMENT0+_),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Z.push(O),j.push(O),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let _=0;_<T.length;_++){t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.RENDERBUFFER,C.__webglColorRenderbuffer[_]);let L=i.get(T[_]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,C.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let T=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ie}function Ix(n,e){return{convert:function(t,i=Hr){let r,a=At.getTransfer(i);if(t===$i)return n.UNSIGNED_BYTE;if(t===Oh)return n.UNSIGNED_SHORT_4_4_4_4;if(t===kh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Dd)return n.BYTE;if(t===Ud)return n.SHORT;if(t===no)return n.UNSIGNED_SHORT;if(t===Bh)return n.INT;if(t===Ma)return n.UNSIGNED_INT;if(t===Zn)return n.FLOAT;if(t===Jn)return n.HALF_FLOAT;if(t===v0)return n.ALPHA;if(t===y0)return n.RGB;if(t===fn)return n.RGBA;if(t===x0)return n.LUMINANCE;if(t===_0)return n.LUMINANCE_ALPHA;if(t===Gs)return n.DEPTH_COMPONENT;if(t===Wa)return n.DEPTH_STENCIL;if(t===ro)return n.RED;if(t===Vh)return n.RED_INTEGER;if(t===M0)return n.RG;if(t===Fd)return n.RG_INTEGER;if(t===zd)return n.RGBA_INTEGER;if(t===Gh||t===Hh||t===Wh||t===qh)if(a===Nt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Gh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Hh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Wh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===qh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Gh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Hh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Wh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===qh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Bd||t===Od||t===kd||t===Vd){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Bd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Od)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===kd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Vd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Gd||t===Hd||t===Wd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Gd||t===Hd)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Wd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===qd||t===Xd||t===jd||t===Yd||t===$d||t===Zd||t===Jd||t===Kd||t===Qd||t===ep||t===tp||t===np||t===ip||t===rp){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===qd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Xd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===jd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Yd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===$d)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Zd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Jd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Kd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Qd)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===ep)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===tp)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===np)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ip)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===rp)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Xh||t===ap||t===sp){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Xh)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ap)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===sp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===b0||t===op||t===lp||t===cp){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Xh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===op)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===lp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===cp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===io?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Dx={type:"move"},Cl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new an;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new sn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lp=class extends Fr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=new Rp,p=t.getContextAttributes(),g=null,y=null,x=[],M=[],E=new ye,w=null,A=new Tn;A.viewport=new ut;let b=new Tn;b.viewport=new ut;let U=[A,b],z=new bh,H=null,Y=null;function te(j){let J=M.indexOf(j.inputSource);if(J===-1)return;let ie=x[J];ie!==void 0&&(ie.update(j.inputSource,j.frame,c||s),ie.dispatchEvent({type:j.type,data:j.inputSource}))}function ee(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",ne);for(let j=0;j<x.length;j++){let J=M[j];J!==null&&(M[j]=null,x[j].disconnect(J))}H=null,Y=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,y=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function ne(j){for(let J=0;J<j.removed.length;J++){let ie=j.removed[J],oe=M.indexOf(ie);oe>=0&&(M[oe]=null,x[oe].disconnect(ie))}for(let J=0;J<j.added.length;J++){let ie=j.added[J],oe=M.indexOf(ie);if(oe===-1){for(let S=0;S<x.length;S++){if(S>=M.length){M.push(ie),oe=S;break}if(M[S]===null){M[S]=ie,oe=S;break}}if(oe===-1)break}let le=x[oe];le&&le.connect(ie)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=x[j];return J===void 0&&(J=new Cl,x[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=x[j];return J===void 0&&(J=new Cl,x[j]=J),J.getGripSpace()},this.getHand=function(j){let J=x[j];return J===void 0&&(J=new Cl,x[j]=J),J.getHandSpace()},this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",ne),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let J=null,ie=null,oe=null;p.depth&&(oe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?Wa:Gs,ie=p.stencil?io:Ma);let le={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(le),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ci(d.textureWidth,d.textureHeight,{format:fn,type:$i,depthTexture:new ol(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ci(f.framebufferWidth,f.framebufferHeight,{format:fn,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Z.setContext(r),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let ae=new D,re=new D;function q(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let J=j.near,ie=j.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(ie=v.depthFar)),z.near=b.near=A.near=J,z.far=b.far=A.far=ie,H===z.near&&Y===z.far||(r.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,Y=z.far),A.layers.mask=2|j.layers.mask,b.layers.mask=4|j.layers.mask,z.layers.mask=A.layers.mask|b.layers.mask;let oe=j.parent,le=z.cameras;q(z,oe);for(let S=0;S<le.length;S++)q(le[S],oe);le.length===2?(function(S,T,N){ae.setFromMatrixPosition(T.matrixWorld),re.setFromMatrixPosition(N.matrixWorld);let k=ae.distanceTo(re),R=T.projectionMatrix.elements,O=N.projectionMatrix.elements,C=R[14]/(R[10]-1),I=R[14]/(R[10]+1),_=(R[9]+1)/R[5],L=(R[9]-1)/R[5],P=(R[8]-1)/R[0],G=(O[8]+1)/O[0],V=C*P,W=C*G,ce=k/(-P+G),pe=ce*-P;if(T.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(pe),S.translateZ(ce),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),R[10]===-1)S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let ve=C+ce,ue=I+ce,Ae=V-pe,Te=W+(k-pe),be=_*I/ue*ve,Ne=L*I/ue*ve;S.projectionMatrix.makePerspective(Ae,Te,be,Ne,ve,ue),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(z,A,b):z.projectionMatrix.copy(A.projectionMatrix),(function(S,T,N){N===null?S.matrix.copy(T.matrixWorld):(S.matrix.copy(N.matrixWorld),S.matrix.invert(),S.matrix.multiply(T.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrixInverse.copy(T.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*Hs*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(j,z,oe)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)};let X=null,Z=new ug;Z.setAnimationLoop((function(j,J){if(h=J.getViewerPose(c||s),m=J,h!==null){let ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let oe=!1;ie.length!==z.cameras.length&&(z.cameras.length=0,oe=!0);for(let S=0;S<ie.length;S++){let T=ie[S],N=null;if(f!==null)N=f.getViewport(T);else{let R=u.getViewSubImage(d,T);N=R.viewport,S===0&&(e.setRenderTargetTextures(y,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(y))}let k=U[S];k===void 0&&(k=new Tn,k.layers.enable(S),k.viewport=new ut,U[S]=k),k.matrix.fromArray(T.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(T.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(N.x,N.y,N.width,N.height),S===0&&(z.matrix.copy(k.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),oe===!0&&z.cameras.push(k)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")){let S=u.getDepthInformation(ie[0]);S&&S.isValid&&S.texture&&v.init(e,S,r.renderState)}}for(let ie=0;ie<x.length;ie++){let oe=M[ie],le=x[ie];oe!==null&&le!==void 0&&le.update(oe,J,c||s)}X&&X(j,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null})),this.setAnimationLoop=function(j){X=j},this.dispose=function(){}}},is=new En,Ux=new Ie;function Nx(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===ui&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===ui&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,is.copy(l),is.x*=-1,is.y*=-1,is.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),r.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(is)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,pp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ui&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Fx(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,m){let v=u.value,p=d+"_"+f;if(m[p]===void 0)return m[p]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[p];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[p]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=s.indexOf(d.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=r[u.id];f===void 0&&((function(p){let g=p.uniforms,y=0,x=16;for(let E=0,w=g.length;E<w;E++){let A=Array.isArray(g[E])?g[E]:[g[E]];for(let b=0,U=A.length;b<U;b++){let z=A[b],H=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,te=H.length;Y<te;Y++){let ee=c(H[Y]),ne=y%x,ae=ne%ee.boundary,re=ne+ae;y+=ae,re!==0&&x-re<ee.storage&&(y+=x-re),z.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=ee.storage}}}let M=y%x;M>0&&(y+=x-M),p.__size=y,p.__cache={}})(u),f=(function(p){let g=(function(){for(let E=0;E<o;E++)if(s.indexOf(E)===-1)return s.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();p.__bindingPointIndex=g;let y=n.createBuffer(),x=p.__size,M=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=f,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(p){let g=r[p.id],y=p.uniforms,x=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,E=y.length;M<E;M++){let w=Array.isArray(y[M])?y[M]:[y[M]];for(let A=0,b=w.length;A<b;A++){let U=w[A];if(l(U,M,A,x)===!0){let z=U.__offset,H=Array.isArray(U.value)?U.value:[U.value],Y=0;for(let te=0;te<H.length;te++){let ee=H[te],ne=c(ee);typeof ee=="number"||typeof ee=="boolean"?(U.__data[0]=ee,n.bufferSubData(n.UNIFORM_BUFFER,z+Y,U.__data)):ee.isMatrix3?(U.__data[0]=ee.elements[0],U.__data[1]=ee.elements[1],U.__data[2]=ee.elements[2],U.__data[3]=0,U.__data[4]=ee.elements[3],U.__data[5]=ee.elements[4],U.__data[6]=ee.elements[5],U.__data[7]=0,U.__data[8]=ee.elements[6],U.__data[9]=ee.elements[7],U.__data[10]=ee.elements[8],U.__data[11]=0):(ee.toArray(U.__data,Y),Y+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var Jh=class{constructor(e={}){let{canvas:t=D0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let m=new Uint32Array(4),v=new Int32Array(4),p=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=Gr,this.toneMappingExposure=1;let M=this,E=!1,w=0,A=0,b=null,U=-1,z=null,H=new ut,Y=new ut,te=null,ee=new Ve(0),ne=0,ae=t.width,re=t.height,q=1,X=null,Z=null,j=new ut(0,0,ae,re),J=new ut(0,0,ae,re),ie=!1,oe=new kr,le=!1,S=!1;this.transmissionResolutionScale=1;let T=new Ie,N=new Ie,k=new D,R=new ut,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},C=!1;function I(){return b===null?q:1}let _,L,P,G,V,W,ce,pe,ve,ue,Ae,Te,be,Ne,We,Ke,Ee,Oe,Je,Bt,Sn,Ot,wn,Xn,$=i;function un(F,se){return t.getContext(F,se)}try{let F={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",he,!1),$===null){let se="webgl2";if($=un(se,F),$===null)throw un(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function pi(){_=new vy($),_.init(),Ot=new Ix($,_),L=new py($,_,e,Ot),P=new Lx($,_),L.reverseDepthBuffer&&d&&P.buffers.depth.setReversed(!0),G=new _y($),V=new _x,W=new Px($,_,P,V,L,Ot,G),ce=new my(M),pe=new gy(M),ve=new ly($),wn=new uy($,ve),ue=new yy($,ve,G,wn),Ae=new by($,ue,ve,G),Je=new My($,L,W),Ke=new fy(V),Te=new xx(M,ce,pe,_,L,wn,Ke),be=new Nx(M,V),Ne=new bx,We=new Ex(_),Oe=new hy(M,ce,pe,P,Ae,f,l),Ee=new Cx(M,Ae,L),Xn=new Fx($,G,L,P),Bt=new dy($,_,G),Sn=new xy($,_,G),G.programs=Te.programs,M.capabilities=L,M.extensions=_,M.properties=V,M.renderLists=Ne,M.shadowMap=Ee,M.state=P,M.info=G}pi();let B=new Lp(M,$);function K(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let F=G.autoReset,se=Ee.enabled,me=Ee.autoUpdate,_e=Ee.needsUpdate,de=Ee.type;pi(),G.autoReset=F,Ee.enabled=se,Ee.autoUpdate=me,Ee.needsUpdate=_e,Ee.type=de}function he(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function xe(F){let se=F.target;se.removeEventListener("dispose",xe),(function(me){(function(_e){let de=V.get(_e).programs;de!==void 0&&(de.forEach((function(Se){Te.releaseProgram(Se)})),_e.isShaderMaterial&&Te.releaseShaderCache(_e))})(me),V.remove(me)})(se)}function we(F,se,me){F.transparent===!0&&F.side===zt&&F.forceSinglePass===!1?(F.side=ui,F.needsUpdate=!0,ia(F,se,me),F.side=eo,F.needsUpdate=!0,ia(F,se,me),F.side=zt):ia(F,se,me)}this.xr=B,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let F=_.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=_.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(F){F!==void 0&&(q=F,this.setSize(ae,re,!1))},this.getSize=function(F){return F.set(ae,re)},this.setSize=function(F,se,me=!0){B.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ae=F,re=se,t.width=Math.floor(F*q),t.height=Math.floor(se*q),me===!0&&(t.style.width=F+"px",t.style.height=se+"px"),this.setViewport(0,0,F,se))},this.getDrawingBufferSize=function(F){return F.set(ae*q,re*q).floor()},this.setDrawingBufferSize=function(F,se,me){ae=F,re=se,q=me,t.width=Math.floor(F*me),t.height=Math.floor(se*me),this.setViewport(0,0,F,se)},this.getCurrentViewport=function(F){return F.copy(H)},this.getViewport=function(F){return F.copy(j)},this.setViewport=function(F,se,me,_e){F.isVector4?j.set(F.x,F.y,F.z,F.w):j.set(F,se,me,_e),P.viewport(H.copy(j).multiplyScalar(q).round())},this.getScissor=function(F){return F.copy(J)},this.setScissor=function(F,se,me,_e){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,se,me,_e),P.scissor(Y.copy(J).multiplyScalar(q).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(F){P.setScissorTest(ie=F)},this.setOpaqueSort=function(F){X=F},this.setTransparentSort=function(F){Z=F},this.getClearColor=function(F){return F.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(F=!0,se=!0,me=!0){let _e=0;if(F){let de=!1;if(b!==null){let Se=b.texture.format;de=Se===zd||Se===Fd||Se===Vh}if(de){let Se=b.texture.type,De=Se===$i||Se===Ma||Se===no||Se===io||Se===Oh||Se===kh,Ue=Oe.getClearColor(),qe=Oe.getClearAlpha(),ot=Ue.r,rt=Ue.g,lt=Ue.b;De?(m[0]=ot,m[1]=rt,m[2]=lt,m[3]=qe,$.clearBufferuiv($.COLOR,0,m)):(v[0]=ot,v[1]=rt,v[2]=lt,v[3]=qe,$.clearBufferiv($.COLOR,0,v))}else _e|=$.COLOR_BUFFER_BIT}se&&(_e|=$.DEPTH_BUFFER_BIT),me&&(_e|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Oe.dispose(),Ne.dispose(),We.dispose(),V.dispose(),ce.dispose(),pe.dispose(),Ae.dispose(),wn.dispose(),Xn.dispose(),Te.dispose(),B.dispose(),B.removeEventListener("sessionstart",Be),B.removeEventListener("sessionend",Ct),st.stop()},this.renderBufferDirect=function(F,se,me,_e,de,Se){se===null&&(se=O);let De=de.isMesh&&de.matrixWorld.determinant()<0,Ue=(function(Ft,dn,oi,ft,at){dn.isScene!==!0&&(dn=O),W.resetTextureUnits();let Oi=dn.fog,Du=ft.isMeshStandardMaterial?dn.environment:null,mc=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:qa,ra=(ft.isMeshStandardMaterial?pe:ce).get(ft.envMap||Du),lr=ft.vertexColors===!0&&!!oi.attributes.color&&oi.attributes.color.itemSize===4,bs=!!oi.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Ar=!!oi.morphAttributes.position,Uu=!!oi.morphAttributes.normal,Ss=!!oi.morphAttributes.color,Zf=Gr;ft.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Zf=M.toneMapping));let Jf=oi.morphAttributes.position||oi.morphAttributes.normal||oi.morphAttributes.color,o1=Jf!==void 0?Jf.length:0,_t=V.get(ft),l1=g.state.lights;if(le===!0&&(S===!0||Ft!==z)){let Li=Ft===z&&ft.id===U;Ke.setState(ft,Ft,Li)}let ki=!1;ft.version===_t.__version?_t.needsLights&&_t.lightsStateVersion!==l1.state.version||_t.outputColorSpace!==mc||at.isBatchedMesh&&_t.batching===!1?ki=!0:at.isBatchedMesh||_t.batching!==!0?at.isBatchedMesh&&_t.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&_t.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&_t.instancing===!1?ki=!0:at.isInstancedMesh||_t.instancing!==!0?at.isSkinnedMesh&&_t.skinning===!1?ki=!0:at.isSkinnedMesh||_t.skinning!==!0?at.isInstancedMesh&&_t.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&_t.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&_t.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&_t.instancingMorph===!1&&at.morphTexture!==null||_t.envMap!==ra||ft.fog===!0&&_t.fog!==Oi?ki=!0:_t.numClippingPlanes===void 0||_t.numClippingPlanes===Ke.numPlanes&&_t.numIntersection===Ke.numIntersection?(_t.vertexAlphas!==lr||_t.vertexTangents!==bs||_t.morphTargets!==Ar||_t.morphNormals!==Uu||_t.morphColors!==Ss||_t.toneMapping!==Zf||_t.morphTargetsCount!==o1)&&(ki=!0):ki=!0:ki=!0:ki=!0:ki=!0:(ki=!0,_t.__version=ft.version);let Ba=_t.currentProgram;ki===!0&&(Ba=ia(ft,dn,at));let Kf=!1,Oo=!1,Nu=!1,pn=Ba.getUniforms(),aa=_t.uniforms;if(P.useProgram(Ba.program)&&(Kf=!0,Oo=!0,Nu=!0),ft.id!==U&&(U=ft.id,Oo=!0),Kf||z!==Ft){P.buffers.depth.getReversed()?(T.copy(Ft.projectionMatrix),N0(T),F0(T),pn.setValue($,"projectionMatrix",T)):pn.setValue($,"projectionMatrix",Ft.projectionMatrix),pn.setValue($,"viewMatrix",Ft.matrixWorldInverse);let Li=pn.map.cameraPosition;Li!==void 0&&Li.setValue($,k.setFromMatrixPosition(Ft.matrixWorld)),L.logarithmicDepthBuffer&&pn.setValue($,"logDepthBufFC",2/(Math.log(Ft.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&pn.setValue($,"isOrthographic",Ft.isOrthographicCamera===!0),z!==Ft&&(z=Ft,Oo=!0,Nu=!0)}if(at.isSkinnedMesh){pn.setOptional($,at,"bindMatrix"),pn.setOptional($,at,"bindMatrixInverse");let Li=at.skeleton;Li&&(Li.boneTexture===null&&Li.computeBoneTexture(),pn.setValue($,"boneTexture",Li.boneTexture,W))}at.isBatchedMesh&&(pn.setOptional($,at,"batchingTexture"),pn.setValue($,"batchingTexture",at._matricesTexture,W),pn.setOptional($,at,"batchingIdTexture"),pn.setValue($,"batchingIdTexture",at._indirectTexture,W),pn.setOptional($,at,"batchingColorTexture"),at._colorsTexture!==null&&pn.setValue($,"batchingColorTexture",at._colorsTexture,W));let Fu=oi.morphAttributes;Fu.position===void 0&&Fu.normal===void 0&&Fu.color===void 0||Je.update(at,oi,Ba),(Oo||_t.receiveShadow!==at.receiveShadow)&&(_t.receiveShadow=at.receiveShadow,pn.setValue($,"receiveShadow",at.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(aa.envMap.value=ra,aa.flipEnvMap.value=ra.isCubeTexture&&ra.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&dn.environment!==null&&(aa.envMapIntensity.value=dn.environmentIntensity),Oo&&(pn.setValue($,"toneMappingExposure",M.toneMappingExposure),_t.needsLights&&(Vi=Nu,(cr=aa).ambientLightColor.needsUpdate=Vi,cr.lightProbe.needsUpdate=Vi,cr.directionalLights.needsUpdate=Vi,cr.directionalLightShadows.needsUpdate=Vi,cr.pointLights.needsUpdate=Vi,cr.pointLightShadows.needsUpdate=Vi,cr.spotLights.needsUpdate=Vi,cr.spotLightShadows.needsUpdate=Vi,cr.rectAreaLights.needsUpdate=Vi,cr.hemisphereLights.needsUpdate=Vi),Oi&&ft.fog===!0&&be.refreshFogUniforms(aa,Oi),be.refreshMaterialUniforms(aa,ft,q,re,g.state.transmissionRenderTarget[Ft.id]),oo.upload($,fc(_t),aa,W));var cr,Vi;if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(oo.upload($,fc(_t),aa,W),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&pn.setValue($,"center",at.center),pn.setValue($,"modelViewMatrix",at.modelViewMatrix),pn.setValue($,"normalMatrix",at.normalMatrix),pn.setValue($,"modelMatrix",at.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){let Li=ft.uniformsGroups;for(let zu=0,c1=Li.length;zu<c1;zu++){let Qf=Li[zu];Xn.update(Qf,Ba),Xn.bind(Qf,Ba)}}return Ba})(F,se,me,_e,de);P.setMaterial(_e,De);let qe=me.index,ot=1;if(_e.wireframe===!0){if(qe=ue.getWireframeAttribute(me),qe===void 0)return;ot=2}let rt=me.drawRange,lt=me.attributes.position,vt=rt.start*ot,qt=(rt.start+rt.count)*ot;Se!==null&&(vt=Math.max(vt,Se.start*ot),qt=Math.min(qt,(Se.start+Se.count)*ot)),qe!==null?(vt=Math.max(vt,0),qt=Math.min(qt,qe.count)):lt!=null&&(vt=Math.max(vt,0),qt=Math.min(qt,lt.count));let jn=qt-vt;if(jn<0||jn===1/0)return;let Yt;wn.setup(de,_e,Ue,me,qe);let Kt=Bt;if(qe!==null&&(Yt=ve.get(qe),Kt=Sn,Kt.setIndex(Yt)),de.isMesh)_e.wireframe===!0?(P.setLineWidth(_e.wireframeLinewidth*I()),Kt.setMode($.LINES)):Kt.setMode($.TRIANGLES);else if(de.isLine){let Ft=_e.linewidth;Ft===void 0&&(Ft=1),P.setLineWidth(Ft*I()),de.isLineSegments?Kt.setMode($.LINES):de.isLineLoop?Kt.setMode($.LINE_LOOP):Kt.setMode($.LINE_STRIP)}else de.isPoints?Kt.setMode($.POINTS):de.isSprite&&Kt.setMode($.TRIANGLES);if(de.isBatchedMesh)if(de._multiDrawInstances!==null)Kt.renderMultiDrawInstances(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount,de._multiDrawInstances);else if(_.get("WEBGL_multi_draw"))Kt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let Ft=de._multiDrawStarts,dn=de._multiDrawCounts,oi=de._multiDrawCount,ft=qe?ve.get(qe).bytesPerElement:1,at=V.get(_e).currentProgram.getUniforms();for(let Oi=0;Oi<oi;Oi++)at.setValue($,"_gl_DrawID",Oi),Kt.render(Ft[Oi]/ft,dn[Oi])}else if(de.isInstancedMesh)Kt.renderInstances(vt,jn,de.count);else if(me.isInstancedBufferGeometry){let Ft=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,dn=Math.min(me.instanceCount,Ft);Kt.renderInstances(vt,jn,dn)}else Kt.render(vt,jn)},this.compile=function(F,se,me=null){me===null&&(me=F),g=We.get(me),g.init(se),x.push(g),me.traverseVisible((function(de){de.isLight&&de.layers.test(se.layers)&&(g.pushLight(de),de.castShadow&&g.pushShadow(de))})),F!==me&&F.traverseVisible((function(de){de.isLight&&de.layers.test(se.layers)&&(g.pushLight(de),de.castShadow&&g.pushShadow(de))})),g.setupLights();let _e=new Set;return F.traverse((function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Se=de.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let Ue=Se[De];we(Ue,me,de),_e.add(Ue)}else we(Se,me,de),_e.add(Se)})),x.pop(),g=null,_e},this.compileAsync=function(F,se,me=null){let _e=this.compile(F,se,me);return new Promise((de=>{function Se(){_e.forEach((function(De){V.get(De).currentProgram.isReady()&&_e.delete(De)})),_e.size!==0?setTimeout(Se,10):de(F)}_.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)}))};let Me=null;function Be(){st.stop()}function Ct(){st.start()}let st=new ug;function Jt(F,se,me,_e){if(F.visible===!1)return;if(F.layers.test(se.layers)){if(F.isGroup)me=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(se);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||oe.intersectsSprite(F)){_e&&R.setFromMatrixPosition(F.matrixWorld).applyMatrix4(N);let Se=Ae.update(F),De=F.material;De.visible&&p.push(F,Se,De,me,R.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||oe.intersectsObject(F))){let Se=Ae.update(F),De=F.material;if(_e&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),R.copy(F.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),R.copy(Se.boundingSphere.center)),R.applyMatrix4(F.matrixWorld).applyMatrix4(N)),Array.isArray(De)){let Ue=Se.groups;for(let qe=0,ot=Ue.length;qe<ot;qe++){let rt=Ue[qe],lt=De[rt.materialIndex];lt&&lt.visible&&p.push(F,Se,lt,me,R.z,rt)}}else De.visible&&p.push(F,Se,De,me,R.z,null)}}let de=F.children;for(let Se=0,De=de.length;Se<De;Se++)Jt(de[Se],se,me,_e)}function kt(F,se,me,_e){let de=F.opaque,Se=F.transmissive,De=F.transparent;g.setupLightsView(me),le===!0&&Ke.setGlobalState(M.clippingPlanes,me),_e&&P.viewport(H.copy(_e)),de.length>0&&Vt(de,se,me),Se.length>0&&Vt(Se,se,me),De.length>0&&Vt(De,se,me),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Ut(F,se,me,_e){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[_e.id]===void 0&&(g.state.transmissionRenderTarget[_e.id]=new ci(1,1,{generateMipmaps:!0,type:_.has("EXT_color_buffer_half_float")||_.has("EXT_color_buffer_float")?Jn:$i,minFilter:Yi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let de=g.state.transmissionRenderTarget[_e.id],Se=_e.viewport||H;de.setSize(Se.z*M.transmissionResolutionScale,Se.w*M.transmissionResolutionScale);let De=M.getRenderTarget();M.setRenderTarget(de),M.getClearColor(ee),ne=M.getClearAlpha(),ne<1&&M.setClearColor(16777215,.5),M.clear(),C&&Oe.render(me);let Ue=M.toneMapping;M.toneMapping=Gr;let qe=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),g.setupLightsView(_e),le===!0&&Ke.setGlobalState(M.clippingPlanes,_e),Vt(F,me,_e),W.updateMultisampleRenderTarget(de),W.updateRenderTargetMipmap(de),_.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let rt=0,lt=se.length;rt<lt;rt++){let vt=se[rt],qt=vt.object,jn=vt.geometry,Yt=vt.material,Kt=vt.group;if(Yt.side===zt&&qt.layers.test(_e.layers)){let Ft=Yt.side;Yt.side=ui,Yt.needsUpdate=!0,kn(qt,me,_e,jn,Yt,Kt),Yt.side=Ft,Yt.needsUpdate=!0,ot=!0}}ot===!0&&(W.updateMultisampleRenderTarget(de),W.updateRenderTargetMipmap(de))}M.setRenderTarget(De),M.setClearColor(ee,ne),qe!==void 0&&(_e.viewport=qe),M.toneMapping=Ue}function Vt(F,se,me){let _e=se.isScene===!0?se.overrideMaterial:null;for(let de=0,Se=F.length;de<Se;de++){let De=F[de],Ue=De.object,qe=De.geometry,ot=_e===null?De.material:_e,rt=De.group;Ue.layers.test(me.layers)&&kn(Ue,se,me,qe,ot,rt)}}function kn(F,se,me,_e,de,Se){F.onBeforeRender(M,se,me,_e,de,Se),F.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),de.onBeforeRender(M,se,me,_e,F,Se),de.transparent===!0&&de.side===zt&&de.forceSinglePass===!1?(de.side=ui,de.needsUpdate=!0,M.renderBufferDirect(me,se,_e,de,F,Se),de.side=eo,de.needsUpdate=!0,M.renderBufferDirect(me,se,_e,de,F,Se),de.side=zt):M.renderBufferDirect(me,se,_e,de,F,Se),F.onAfterRender(M,se,me,_e,de,Se)}function ia(F,se,me){se.isScene!==!0&&(se=O);let _e=V.get(F),de=g.state.lights,Se=g.state.shadowsArray,De=de.state.version,Ue=Te.getParameters(F,de.state,Se,se,me),qe=Te.getProgramCacheKey(Ue),ot=_e.programs;_e.environment=F.isMeshStandardMaterial?se.environment:null,_e.fog=se.fog,_e.envMap=(F.isMeshStandardMaterial?pe:ce).get(F.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&F.envMap===null?se.environmentRotation:F.envMapRotation,ot===void 0&&(F.addEventListener("dispose",xe),ot=new Map,_e.programs=ot);let rt=ot.get(qe);if(rt!==void 0){if(_e.currentProgram===rt&&_e.lightsStateVersion===De)return $f(F,Ue),rt}else Ue.uniforms=Te.getUniforms(F),F.onBeforeCompile(Ue,M),rt=Te.acquireProgram(Ue,qe),ot.set(qe,rt),_e.uniforms=Ue.uniforms;let lt=_e.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(lt.clippingPlanes=Ke.uniform),$f(F,Ue),_e.needsLights=(function(vt){return vt.isMeshLambertMaterial||vt.isMeshToonMaterial||vt.isMeshPhongMaterial||vt.isMeshStandardMaterial||vt.isShadowMaterial||vt.isShaderMaterial&&vt.lights===!0})(F),_e.lightsStateVersion=De,_e.needsLights&&(lt.ambientLightColor.value=de.state.ambient,lt.lightProbe.value=de.state.probe,lt.directionalLights.value=de.state.directional,lt.directionalLightShadows.value=de.state.directionalShadow,lt.spotLights.value=de.state.spot,lt.spotLightShadows.value=de.state.spotShadow,lt.rectAreaLights.value=de.state.rectArea,lt.ltc_1.value=de.state.rectAreaLTC1,lt.ltc_2.value=de.state.rectAreaLTC2,lt.pointLights.value=de.state.point,lt.pointLightShadows.value=de.state.pointShadow,lt.hemisphereLights.value=de.state.hemi,lt.directionalShadowMap.value=de.state.directionalShadowMap,lt.directionalShadowMatrix.value=de.state.directionalShadowMatrix,lt.spotShadowMap.value=de.state.spotShadowMap,lt.spotLightMatrix.value=de.state.spotLightMatrix,lt.spotLightMap.value=de.state.spotLightMap,lt.pointShadowMap.value=de.state.pointShadowMap,lt.pointShadowMatrix.value=de.state.pointShadowMatrix),_e.currentProgram=rt,_e.uniformsList=null,rt}function fc(F){if(F.uniformsList===null){let se=F.currentProgram.getUniforms();F.uniformsList=oo.seqWithValue(se.seq,F.uniforms)}return F.uniformsList}function $f(F,se){let me=V.get(F);me.outputColorSpace=se.outputColorSpace,me.batching=se.batching,me.batchingColor=se.batchingColor,me.instancing=se.instancing,me.instancingColor=se.instancingColor,me.instancingMorph=se.instancingMorph,me.skinning=se.skinning,me.morphTargets=se.morphTargets,me.morphNormals=se.morphNormals,me.morphColors=se.morphColors,me.morphTargetsCount=se.morphTargetsCount,me.numClippingPlanes=se.numClippingPlanes,me.numIntersection=se.numClipIntersection,me.vertexAlphas=se.vertexAlphas,me.vertexTangents=se.vertexTangents,me.toneMapping=se.toneMapping}st.setAnimationLoop((function(F){Me&&Me(F)})),typeof self<"u"&&st.setContext(self),this.setAnimationLoop=function(F){Me=F,B.setAnimationLoop(F),F===null?st.stop():st.start()},B.addEventListener("sessionstart",Be),B.addEventListener("sessionend",Ct),this.render=function(F,se){if(se!==void 0&&se.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(se),se=B.getCamera()),F.isScene===!0&&F.onBeforeRender(M,F,se,b),g=We.get(F,x.length),g.init(se),x.push(g),N.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),oe.setFromProjectionMatrix(N),S=this.localClippingEnabled,le=Ke.init(this.clippingPlanes,S),p=Ne.get(F,y.length),p.init(),y.push(p),B.enabled===!0&&B.isPresenting===!0){let Se=M.xr.getDepthSensingMesh();Se!==null&&Jt(Se,se,-1/0,M.sortObjects)}Jt(F,se,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(X,Z),C=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,C&&Oe.addToRenderList(p,F),this.info.render.frame++,le===!0&&Ke.beginShadows();let me=g.state.shadowsArray;Ee.render(me,F,se),le===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=p.opaque,de=p.transmissive;if(g.setupLights(),se.isArrayCamera){let Se=se.cameras;if(de.length>0)for(let De=0,Ue=Se.length;De<Ue;De++)Ut(_e,de,F,Se[De]);C&&Oe.render(F);for(let De=0,Ue=Se.length;De<Ue;De++){let qe=Se[De];kt(p,F,qe,qe.viewport)}}else de.length>0&&Ut(_e,de,F,se),C&&Oe.render(F),kt(p,F,se);b!==null&&A===0&&(W.updateMultisampleRenderTarget(b),W.updateRenderTargetMipmap(b)),F.isScene===!0&&F.onAfterRender(M,F,se),wn.resetDefaultState(),U=-1,z=null,x.pop(),x.length>0?(g=x[x.length-1],le===!0&&Ke.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),p=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(F,se,me){V.get(F.texture).__webglTexture=se,V.get(F.depthTexture).__webglTexture=me;let _e=V.get(F);_e.__hasExternalTextures=!0,_e.__autoAllocateDepthBuffer=me===void 0,_e.__autoAllocateDepthBuffer||_.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_e.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,se){let me=V.get(F);me.__webglFramebuffer=se,me.__useDefaultFramebuffer=se===void 0};let r1=$.createFramebuffer();this.setRenderTarget=function(F,se=0,me=0){b=F,w=se,A=me;let _e=!0,de=null,Se=!1,De=!1;if(F){let Ue=V.get(F);if(Ue.__useDefaultFramebuffer!==void 0)P.bindFramebuffer($.FRAMEBUFFER,null),_e=!1;else if(Ue.__webglFramebuffer===void 0)W.setupRenderTarget(F);else if(Ue.__hasExternalTextures)W.rebindTextures(F,V.get(F.texture).__webglTexture,V.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let rt=F.depthTexture;if(Ue.__boundDepthTexture!==rt){if(rt!==null&&V.has(rt)&&(F.width!==rt.image.width||F.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(F)}}let qe=F.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(De=!0);let ot=V.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(de=Array.isArray(ot[se])?ot[se][me]:ot[se],Se=!0):de=F.samples>0&&W.useMultisampledRTT(F)===!1?V.get(F).__webglMultisampledFramebuffer:Array.isArray(ot)?ot[me]:ot,H.copy(F.viewport),Y.copy(F.scissor),te=F.scissorTest}else H.copy(j).multiplyScalar(q).floor(),Y.copy(J).multiplyScalar(q).floor(),te=ie;if(me!==0&&(de=r1),P.bindFramebuffer($.FRAMEBUFFER,de)&&_e&&P.drawBuffers(F,de),P.viewport(H),P.scissor(Y),P.setScissorTest(te),Se){let Ue=V.get(F.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue.__webglTexture,me)}else if(De){let Ue=V.get(F.texture),qe=se;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ue.__webglTexture,me,qe)}else if(F!==null&&me!==0){let Ue=V.get(F.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ue.__webglTexture,me)}U=-1},this.readRenderTargetPixels=function(F,se,me,_e,de,Se,De){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=V.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue){P.bindFramebuffer($.FRAMEBUFFER,Ue);try{let qe=F.texture,ot=qe.format,rt=qe.type;if(!L.textureFormatReadable(ot))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(rt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");se>=0&&se<=F.width-_e&&me>=0&&me<=F.height-de&&$.readPixels(se,me,_e,de,Ot.convert(ot),Ot.convert(rt),Se)}finally{let qe=b!==null?V.get(b).__webglFramebuffer:null;P.bindFramebuffer($.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(F,se,me,_e,de,Se,De){if(!F||!F.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=V.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue){let qe=F.texture,ot=qe.format,rt=qe.type;if(!L.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=F.width-_e&&me>=0&&me<=F.height-de){P.bindFramebuffer($.FRAMEBUFFER,Ue);let lt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,lt),$.bufferData($.PIXEL_PACK_BUFFER,Se.byteLength,$.STREAM_READ),$.readPixels(se,me,_e,de,Ot.convert(ot),Ot.convert(rt),0);let vt=b!==null?V.get(b).__webglFramebuffer:null;P.bindFramebuffer($.FRAMEBUFFER,vt);let qt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await U0($,qt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,lt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Se),$.deleteBuffer(lt),$.deleteSync(qt),Se}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,se=null,me=0){F.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,F=arguments[1]);let _e=Math.pow(2,-me),de=Math.floor(F.image.width*_e),Se=Math.floor(F.image.height*_e),De=se!==null?se.x:0,Ue=se!==null?se.y:0;W.setTexture2D(F,0),$.copyTexSubImage2D($.TEXTURE_2D,me,0,0,De,Ue,de,Se),P.unbindTexture()};let a1=$.createFramebuffer(),s1=$.createFramebuffer();this.copyTextureToTexture=function(F,se,me=null,_e=null,de=0,Se=null){let De,Ue,qe,ot,rt,lt,vt,qt,jn;F.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),_e=arguments[0]||null,F=arguments[1],se=arguments[2],Se=arguments[3]||0,me=null),Se===null&&(de!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=de,de=0):Se=0);let Yt=F.isCompressedTexture?F.mipmaps[Se]:F.image;if(me!==null)De=me.max.x-me.min.x,Ue=me.max.y-me.min.y,qe=me.isBox3?me.max.z-me.min.z:1,ot=me.min.x,rt=me.min.y,lt=me.isBox3?me.min.z:0;else{let lr=Math.pow(2,-de);De=Math.floor(Yt.width*lr),Ue=Math.floor(Yt.height*lr),qe=F.isDataArrayTexture?Yt.depth:F.isData3DTexture?Math.floor(Yt.depth*lr):1,ot=0,rt=0,lt=0}_e!==null?(vt=_e.x,qt=_e.y,jn=_e.z):(vt=0,qt=0,jn=0);let Kt=Ot.convert(se.format),Ft=Ot.convert(se.type),dn;se.isData3DTexture?(W.setTexture3D(se,0),dn=$.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(W.setTexture2DArray(se,0),dn=$.TEXTURE_2D_ARRAY):(W.setTexture2D(se,0),dn=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,se.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,se.unpackAlignment);let oi=$.getParameter($.UNPACK_ROW_LENGTH),ft=$.getParameter($.UNPACK_IMAGE_HEIGHT),at=$.getParameter($.UNPACK_SKIP_PIXELS),Oi=$.getParameter($.UNPACK_SKIP_ROWS),Du=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Yt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Yt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,ot),$.pixelStorei($.UNPACK_SKIP_ROWS,rt),$.pixelStorei($.UNPACK_SKIP_IMAGES,lt);let mc=F.isDataArrayTexture||F.isData3DTexture,ra=se.isDataArrayTexture||se.isData3DTexture;if(F.isDepthTexture){let lr=V.get(F),bs=V.get(se),Ar=V.get(lr.__renderTarget),Uu=V.get(bs.__renderTarget);P.bindFramebuffer($.READ_FRAMEBUFFER,Ar.__webglFramebuffer),P.bindFramebuffer($.DRAW_FRAMEBUFFER,Uu.__webglFramebuffer);for(let Ss=0;Ss<qe;Ss++)mc&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,V.get(F).__webglTexture,de,lt+Ss),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,V.get(se).__webglTexture,Se,jn+Ss)),$.blitFramebuffer(ot,rt,De,Ue,vt,qt,De,Ue,$.DEPTH_BUFFER_BIT,$.NEAREST);P.bindFramebuffer($.READ_FRAMEBUFFER,null),P.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(de!==0||F.isRenderTargetTexture||V.has(F)){let lr=V.get(F),bs=V.get(se);P.bindFramebuffer($.READ_FRAMEBUFFER,a1),P.bindFramebuffer($.DRAW_FRAMEBUFFER,s1);for(let Ar=0;Ar<qe;Ar++)mc?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,lr.__webglTexture,de,lt+Ar):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,lr.__webglTexture,de),ra?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,bs.__webglTexture,Se,jn+Ar):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,bs.__webglTexture,Se),de!==0?$.blitFramebuffer(ot,rt,De,Ue,vt,qt,De,Ue,$.COLOR_BUFFER_BIT,$.NEAREST):ra?$.copyTexSubImage3D(dn,Se,vt,qt,jn+Ar,ot,rt,De,Ue):$.copyTexSubImage2D(dn,Se,vt,qt,ot,rt,De,Ue);P.bindFramebuffer($.READ_FRAMEBUFFER,null),P.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else ra?F.isDataTexture||F.isData3DTexture?$.texSubImage3D(dn,Se,vt,qt,jn,De,Ue,qe,Kt,Ft,Yt.data):se.isCompressedArrayTexture?$.compressedTexSubImage3D(dn,Se,vt,qt,jn,De,Ue,qe,Kt,Yt.data):$.texSubImage3D(dn,Se,vt,qt,jn,De,Ue,qe,Kt,Ft,Yt):F.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Se,vt,qt,De,Ue,Kt,Ft,Yt.data):F.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Se,vt,qt,Yt.width,Yt.height,Kt,Yt.data):$.texSubImage2D($.TEXTURE_2D,Se,vt,qt,De,Ue,Kt,Ft,Yt);$.pixelStorei($.UNPACK_ROW_LENGTH,oi),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ft),$.pixelStorei($.UNPACK_SKIP_PIXELS,at),$.pixelStorei($.UNPACK_SKIP_ROWS,Oi),$.pixelStorei($.UNPACK_SKIP_IMAGES,Du),Se===0&&se.generateMipmaps&&$.generateMipmap(dn),P.unbindTexture()},this.copyTextureToTexture3D=function(F,se,me=null,_e=null,de=0){return F.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),me=arguments[0]||null,_e=arguments[1]||null,F=arguments[2],se=arguments[3],de=arguments[4]||0),es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,se,me,_e,de)},this.initRenderTarget=function(F){V.get(F).__webglFramebuffer===void 0&&W.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?W.setTextureCube(F,0):F.isData3DTexture?W.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?W.setTexture2DArray(F,0):W.setTexture2D(F,0),P.unbindTexture()},this.resetState=function(){w=0,A=0,b=null,P.reset(),wn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var zx=[.0091,.0097,.009,.0073];async function vg(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=35").then(gc)]),i=e.vertexCount,r=e.parts,a=(u,d,f)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*f),s=new Za,o=(u,d)=>new Promise((f,m)=>s.load(n+u,v=>{v.colorSpace=d?ln:Hr,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>f(v))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var Ip=8,Dp=.043;function yg(n){let e=[],t=[],i=new D,r=new D,a=new D(0,1,0),s=new ct,o=new D;for(let c=0;c<Ip;c++)if(t.push(new Ie),c){let h=new Fn;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<Ip;u++){let d=u/Ip;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-Dp*(1-d)*(1-d)).addScaledVector(a,Dp*d*d).addScaledVector(r,Dp*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function xg(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new mt;return l.setAttribute("position",new it(i,3)),l.setAttribute("normal",new it(r,3)),l.setAttribute("uv",new it(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new it(a,4)),l.setAttribute("skinWeight",new it(s,4)),l.setIndex(new it(o,1)),l}function _g(n,e={}){let t=new bt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new ye(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new ut(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function gg(n,e,t,i){let r=n.meta.rig,a=new D(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new D(e*m[0],m[1]-r.wrist[1],m[2])),u=new ct,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),p=v.length(),g=new ct().setFromUnitVectors(a,v.clone().normalize()),y=new Fn;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new D(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:p}),i.push(y),u=g}let f=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:f,spread:f?e*.68:e*[.111,.035,-.054,-.153][c],wide:(f?.0139:zx[c])*.77,anchor:h[0].clone()})}),s}function Mg(n,e,t,i,r,a,s){let o=new Fn,l=new Fn,c=new Fn;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new Or(new mt);u.add(o),gg(n,e,c,h),u.bind(new ur(h));let d=[t,i,r],f=gg(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new ur(d,m),new Ie),f}var et=(n=0,e=0,t=0)=>new D(n,e,t),Ni=Math.PI/180,fo=Xt.clamp,mo=(n,e,t)=>Xt.smoothstep(t,n,e),Up=et(1,0,0),gr=et(0,1,0),nw=et(0,0,1);function gt(n,e,t=20,i=0,r=.4,a=null){let s=et(...n).normalize(),o=et(...e).normalize(),l=s.angleTo(o)/Ni,c=a?et(...a):l>20?s.clone().cross(o):et(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var St=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),co=[.035,7,0,0,0,.5,0,0,0],ho=gt([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),Qn=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),uo=[-1,0,0],wa={dig:{keys:[St(-1,co,ho),St(-.72,[.1,16,0,0,0,.5,0,0,0],gt([.2,-.86,.46],[0,-.42,.91],28,4,.45)),St(-.44,[.25,32,0,0,0,.5,0,.02,.12],gt([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,uo)),St(-.25,[.27,34,0,0,0,.5,0,.03,.82],gt([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,uo)),St(-.11,[.245,28,0,0,0,.5,0,.04,1],gt([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,uo)),St(0,[.185,20,0,0,0,.5,0,.06,1],gt([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,uo)),St(.13,[.09,17,0,0,0,.5,0,.09,1],gt([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,uo)),St(.3,[.05,12,0,0,0,.5,0,.07,.8],gt([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,uo)),St(.52,[.04,9,0,0,0,.5,0,.02,.1],gt([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),St(.95,co,ho)],steps:[Qn("L",-.74,-.52,.31,.1,8),Qn("R",-.66,-.44,-.31,-.02,-8),Qn("L",.34,.58,.17,.04),Qn("R",.55,.78,-.17,0)]},set:{keys:[St(-1,co,ho),St(-.78,[.045,5,0,0,0,.5,0,0,0],gt([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),St(-.56,[.07,-1,0,0,0,.5,0,0,0],gt([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),St(-.34,[.13,-4,0,0,0,.5,0,.01,0],gt([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),St(-.1,[.165,-5,0,0,0,.5,0,.02,0],gt([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),St(0,[.13,-3,0,0,0,.5,0,.03,0],gt([.11,.08,.99],[-.29,.91,.3],36,40,.26)),St(.07,[.06,0,0,0,0,.5,0,.05,0],gt([.08,.32,.94],[-.23,.91,.35],42,24,.22)),St(.17,[-.02,2,0,0,0,.5,0,.07,0],gt([.05,.44,.9],[-.22,.9,.37],46,6,.24)),St(.34,[0,4,0,0,0,.5,0,.07,0],gt([.06,.12,.99],[-.26,.82,.5],46,2,.34)),St(.56,[.03,6,0,0,0,.5,0,.03,0],gt([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),St(.95,co,ho)],steps:[Qn("L",-1.16,-1,.19,.02,0,.035),Qn("R",-1.02,-.86,-.19,.03,0,.035),Qn("L",-.8,-.58,.25,-.03,6),Qn("R",-.6,-.38,-.25,.08,-4),Qn("L",.42,.64,.17,.02),Qn("R",.62,.82,-.17,0)]},spike:{keys:[St(-1.45,co,ho),St(-1.18,[.05,6,0,0,0,.5,0,0,0],gt([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),St(-.88,[.05,0,0,-4,-6,.58,0,0,0],gt([.16,.2,.97],[-.1,.9,.42],65,8,.3),gt([.26,.04,.96],[-.26,.94,.22],60,8,.3)),St(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],gt([.08,.52,.85],[.02,.8,.6],72,4,.2),gt([.8,.12,.35],[-.42,.7,.58],28,12,.3)),St(-.34,[.09,-10,0,-24,-30,.62,0,0,0],gt([.05,.6,.8],[.03,.76,.65],75,0,.18),gt([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),St(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],gt([.1,.3,.95],[-.02,.55,.84],70,0,.25),gt([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),St(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],gt([.18,-.2,.96],[-.12,.3,.95],60,0,.4),gt([.66,.72,.22],[.02,.66,-.75],6,34,.15)),St(0,[.03,8,-9,4,12,.2,0,.12,0],gt([.22,-.62,.75],[-.24,.2,.95],45,0,.6),gt([.44,.76,.47],[.05,.93,.36],4,8,.12)),St(.07,[.035,15,-8,9,22,.16,0,.14,0],gt([.24,-.8,.55],[-.3,.12,.95],40,0,.7),gt([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),St(.17,[.05,21,-5,12,30,.14,0,.15,0],gt([.25,-.88,.4],[-.3,0,.95],40,0,.7),gt([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),St(.32,[.06,20,-2,10,28,.22,0,.13,0],gt([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),gt([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),St(.62,[.045,11,0,4,8,.45,0,.04,0],gt([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),gt([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),St(1.05,co,ho)],steps:[Qn("R",-1.12,-.86,-.17,-.16,-14),Qn("L",-.62,-.26,.13,.4,2,.07),Qn("R",.13,.44,-.17,.3,0,.075),Qn("L",.52,.76,.17,.1),Qn("R",.78,1,-.17,0),Qn("L",.98,1.18,.17,0)]}},Zi=29,eu=9,wg=10;for(let n of Object.values(wa)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(Zi));for(let i=0;i<Zi;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function Pl(n,e,t){let i=wa[n],r=i.keys;e=fo(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,f=c-l;for(let m=0;m<Zi;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+f*s*i.m[a+1][m];return t}var Np=class{constructor(){this.out=new Float64Array(Zi),this.off=new Float64Array(Zi),this.a=new Float64Array(Zi),this.b=new Float64Array(Zi),this.fresh=!0}raw(e,t,i,r){Pl(e,t,this.a),Pl(i,-r,this.b);let a=wa[i],s=mo(a.start,a.start+.3,-r);for(let o=0;o<Zi;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<Zi;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<Zi;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},Ln=et(),Sa=et(),zn=et(),Rl=new ct,Bx=new Ie,Ox=()=>({u:et(),h:et(),f:et(),g:et(),n:et(),shoulder:et(),elbow:et(),wrist:et(),curl:.4,pron:0,ext:0});function kx(n,e,t,i,r,a,s){let o=e>0?eu:eu+wg;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(gr,a),s.h.applyAxisAngle(gr,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*Ni),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),Tg(s,e),s}function Tg(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*Ni),Ln.crossVectors(n.f,Sa.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(Ln,n.ext*Ni),n.n.applyAxisAngle(Ln,n.ext*Ni)}function Fp(n,e,t,i,r){Ln.copy(t).sub(n.shoulder);let a=fo(Ln.length(),Math.abs(i-r)+.02,(i+r)*.9985);Ln.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));zn.copy(n.h).addScaledVector(Ln,-n.h.dot(Ln)).normalize(),Sa.crossVectors(Ln,zn).normalize(),n.elbow.copy(n.shoulder).addScaledVector(Ln,s).addScaledVector(Sa,o),n.wrist.copy(n.shoulder).addScaledVector(Ln,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),zn.crossVectors(n.u,n.f),zn.lengthSq()>.004?(zn.normalize(),zn.dot(n.h)<0&&zn.negate(),n.h.copy(zn)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),Tg(n,e)}function bg(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=et(1,0,0).applyAxisAngle(gr,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),f=fo(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(f).addScaledVector(m,Math.sqrt(d*d-f*f));Fp(c,h,u.lerp(v,t).setLength(d).add(c.shoulder),i,r)}}function Ll(n,e,t,i,r=et()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=gr.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(Ln.set(0,i*.5,i*.42))}var zp=(n,e,t)=>Math.max(n==="set"?mo(-.48,-.04,-t):mo(-.17,-.01,-t),0),po=(n,e,t)=>(Ln.copy(e).addScaledVector(n,-e.dot(n)).normalize(),Sa.crossVectors(n,Ln),t.setFromRotationMatrix(Bx.makeBasis(n,Ln,Sa))),Qh=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],Sg=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],Il=class{constructor(e,t,i,r=null){this.H=i,this.corrL=et(),this.corrR=et(),this.onStep=null;let a=t.joints,s=h=>et(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[et(0,.52,-.012),et(0,.585,-.012),et(0,.69,-.018),et(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new bn,this.root.scale.setScalar(i),e.add(this.root),this.bones=Qh.map(h=>{let u=new Fn;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=Sg[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new ur(this.bones,l.map(h=>new Ie().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=Qh.map(()=>new ct),this.P=Qh.map(()=>et()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>po(h,u,new ct).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],f=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),p=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),M={u:m.clone().sub(f).normalize(),f:v.clone().sub(m).normalize(),g:p.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},E=et(-1,0,0);this.side[h]={s:u,lu:r?r.lu:f.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:c(M.u,E),iff:c(M.f,E),ig:c(M.g,et(-u,0,0)),it:c(M.t,Up),is:c(M.s,Up),du:M.u,arm:Ox(),foot:{p:et(u*.17,0,0),a:et(u*.17,0,0),b:et(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new Np,this.hip=et(0,0,0),this.anchor=et(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(p,g)=>g.set(p.x,0,p.z).applyAxisAngle(gr,this.face).add(Sa.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[p,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[M,E]of wa[p].steps.entries()){if(x!==E.t0<0||g<E.t0||g>E.t1)continue;let w=this.side[E.f].foot,A=y+":"+M;if(w.id===A)continue;w.id=A,w.goal={x:E.x,z:E.z,yaw:E.yaw*Ni};let b=h(w.goal,et()),U=w.p.distanceTo(b);this.begin(w,b,w.goal.yaw+this.face,Math.max(E.t1-g,.13+U*.22),Math.max(.022,Math.min(E.h,.03+U*.16)))}let{L:d,R:f}=this.side,m=d.foot,v=f.foot;if(m.k>=1&&v.k>=1){let p=[m,v].map(y=>{let x=h(y.goal,et()).sub(y.p);return x.y=0,x}),g=p[0].clone().add(p[1]);if(Math.max(p[0].length(),p[1].length())>.085){let y=p[0].length()>p[1].length()+.05?0:p[1].length()>p[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],M=p[y].clampLength(0,this.run?1.05:.6),E=M.length();this.begin(x,M.add(x.p),x.goal.yaw+this.face,this.run?.115+E*.105:(.14+E*.25)*u,.02+E*.07)}}for(let p of["L","R"]){let g=this.side[p].foot;if(g.k<1){g.tm+=e,g.k=fo(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,zn),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(p==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(Qh.map((Z,j)=>[Z,j])),f=h.L.foot,m=h.R.foot,v=e[0],p=e[1]*Ni,g=e[2]*Ni,y=e[3]*Ni+this.face,x=e[4]*Ni,M=e[5],E=et(e[6],0,e[7]-Math.sin(Math.max(0,p))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(gr,this.face),w=f.p.x+(m.p.x-f.p.x)*M+E.x,A=f.p.z+(m.p.z-f.p.z)*M+E.z,b=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(w-this.hip.x)*b,this.hip.z+=(A-this.hip.z)*b;let U=this.rest[0].y*c-v,z=new En(0,0,0,"YXZ");o[0].setFromEuler(z.set(p*.35,y,g*.4)),o[1].setFromEuler(z.set(p*.7,y+x*.5,g*.7)),o[2].setFromEuler(z.set(p,y+x,g)),l[0].set(this.hip.x,U,this.hip.z);let H=(Z,j)=>l[Z].copy(u[Z]).multiplyScalar(c).applyQuaternion(o[j]).add(l[j]);H(1,0),H(2,1),H(3,2),zn.copy(i).sub(l[3]);let Y=this.face+fo(Math.atan2(zn.x,Math.max(.15,zn.z))-this.face,-1,1),te=fo(-Math.atan2(zn.y-.1,Math.hypot(zn.x,zn.z)),-.85,.55),ee=t>=1?1:1-Math.exp(-t*11);this.headY+=(Y-this.headY)*ee,this.headP+=(te-this.headP)*ee,o[3].setFromEuler(z.set(this.headP*.9,this.headY*.85,g*.3));let ne=y+x;for(let Z of["L","R"]){let j=h[Z],J=d["up"+Z],ie=j.s>0?eu:eu+wg,oe=mo(-.3,.8,e[ie+1]),le=mo(.3,1,e[ie+2]);s[J].position.copy(u[J]).add(zn.set(-j.s*(this.med*oe+.022*e[8]),.026*oe,.016*le+.02*e[8])),l[J].copy(s[J].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),kx(e,j.s,l[J],j.lu,j.lf,ne,j.arm)}let ae=h.L.arm,re=h.R.arm,q=h.L.lu,X=h.L.lf;bg(ae,re,e[8],q,X,ne);{let Z=et();r&&a>0&&Z.copy(r.p).sub(Ll(r.act,ae,re,r.r,et())).clampLength(0,.4).multiplyScalar(a);let j=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let J=Z.clone(),ie=Z;if(r?.act==="spike"&&J.set(0,0,0),r?.act==="set"&&a>0)for(let[oe,le,S]of[[ae,1,J],[re,-1,ie]])S.set(le*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(oe.wrist).addScaledVector(oe.g,-.09).addScaledVector(oe.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(ie,j),this.corrL.lerp(J,j);for(let[oe,le,S]of[[ae,1,this.corrL],[re,-1,this.corrR]])if(S.lengthSq()>1e-7){let T=oe.wrist.clone().sub(oe.shoulder),N=T.length(),k=T.clone().add(S),R=k.length();Fp(oe,le,k.setLength(R+(N-R)*Math.min(1,e[8])).add(oe.shoulder),q,X)}if(r&&a>.6&&r.act!=="set")for(let oe=0;oe<4;oe++){let le=r.p.clone().sub(Ll(r.act,ae,re,r.r,et())).clampLength(0,.25).multiplyScalar(mo(.6,1,a));if(r.act==="dig"){let S=ae.wrist.clone().add(re.wrist).sub(ae.shoulder).sub(re.shoulder).normalize();le.addScaledVector(S,-le.dot(S))}if(le.lengthSq()<1e-6)break;for(let[S,T]of r.act==="spike"?[[re,-1]]:[[ae,1],[re,-1]]){let N=S.wrist.clone().sub(S.shoulder),k=N.length(),R=N.add(le),O=R.length();Fp(S,T,R.setLength(O+(k-O)*Math.min(1,e[8])).add(S.shoulder),q,X)}}e[8]>.01&&bg(ae,re,Math.min(1,e[8]),q,X,ne,!0)}for(let Z of["L","R"]){let j=h[Z],J=j.arm,ie=d["up"+Z],oe=po(J.u,J.h,new ct).multiply(j.iu),le=et(j.s,0,0),S=new ct().setFromUnitVectors(le,J.u).multiply(Rl.setFromUnitVectors(j.du,le));o[ie].copy(S).slerp(oe,.55),zn.copy(j.du).applyQuaternion(o[ie]),o[ie].premultiply(Rl.setFromUnitVectors(zn,J.u)),o[ie+1].copy(oe);let T=po(J.f,J.h,new ct).multiply(j.iff);o[ie+2].copy(T),o[ie+3].copy(Rl.setFromAxisAngle(J.f,j.s*J.pron*Ni*.6)).multiply(T),o[ie+4].copy(po(J.g,J.n,new ct).multiply(j.ig))}for(let Z of["L","R"]){let j=h[Z],J=j.foot,ie=d["thigh"+Z],oe=new ct().setFromAxisAngle(gr,J.yaw),le=.066*c,S=.047*c;l[ie].copy(u[ie]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let T=J.p.clone();this.air>0&&T.add(Sa.set(0,this.air*(Z==="R"?.24:.13),-this.air*(Z==="R"?.36:.2)).applyAxisAngle(gr,this.face));let N=J.lift,k=(j.lt+j.ls)*.993,R=et();for(let W=0;W<56&&(R.set(0,S*Math.cos(N)+le*Math.sin(N),le+S*Math.sin(N)-le*Math.cos(N)).applyQuaternion(oe).add(T),R.z+=j.rz*.4,!(R.distanceTo(l[ie])<=k));W++)N+=.02;let O=J.smooth??N;J.smooth=O+(N-O)*(t>=1?1:1-Math.exp(-t*26)),N=J.smooth+this.air*(Z==="R"?.85:.6),R.set(0,S*Math.cos(N)+le*Math.sin(N),le+S*Math.sin(N)-le*Math.cos(N)).applyQuaternion(oe).add(T),R.z+=j.rz*.4,Ln.copy(R).sub(l[ie]);let C=Math.min(Ln.length(),k);Ln.normalize();let I=Ln.clone(),_=(j.lt**2-j.ls**2+C*C)/(2*C),L=Math.sqrt(Math.max(0,j.lt**2-_*_)),P=et(j.s*.16,0,1).applyAxisAngle(gr,(J.yaw+y)*.5);P.addScaledVector(I,-P.dot(I)).normalize();let G=l[ie].clone().addScaledVector(I,_).addScaledVector(P,L),V=P.clone().cross(I).normalize();o[ie].copy(po(G.clone().sub(l[ie]).normalize(),V,new ct).multiply(j.it)),o[ie+1].copy(po(R.clone().sub(G).normalize(),V,new ct).multiply(j.is)),o[ie+2].copy(oe).multiply(Rl.setFromAxisAngle(Up,N))}s[0].position.copy(l[0]).divideScalar(c);for(let Z=0;Z<s.length;Z++){let j=Sg[Z];j<0?s[Z].quaternion.copy(o[Z]):s[Z].quaternion.copy(Rl.copy(o[j]).invert()).multiply(o[Z])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),l=this.face;this.face=this.faceT;let c={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let p=this.side[v].foot;c[v]=[p.p.clone(),p.yaw,p.lift,p.smooth];let g=wa[e].steps.filter(y=>y.f===v&&y.t0<0).pop();p.p.set(g.x,0,g.z).applyAxisAngle(gr,this.face).add(Sa.set(t,0,i)),p.yaw=g.yaw*Ni+this.face,p.lift=0}let f=Pl(e,0,new Float64Array(Zi));this.pose(f,1,et(0,2,3),null,0);let m=Ll(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let p=this.side[v].foot;[p.yaw,p.lift]=[c[v][1],c[v][2]],p.p.copy(c[v][0]),p.smooth=c[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=l,this.air=a,m}};var ss=21,Bp=6;function Ag(n,e,t){let i={type:Jn,samples:4},r=Array.from({length:6},()=>({rt:new ci(16,16,i),cam:new Tn,q:new ct,b:[0,0,0,0],on:!1})),a=new ci(16,16,i),s={...Object.fromEntries(r.map((X,Z)=>["v"+Z,{value:X.rt.texture}])),vR:{value:r.map(()=>new Xe)},vB:{value:r.map(()=>new ut)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},zone:{value:0},lo:{value:new D(-11,0,-22)},hi:{value:new D(11,9.4,11)},lamps:{value:new ut(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new ye(1,1)},dofK:{value:1},keep:{value:new ut},him:{value:new ut(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new ye(1,1)},kick:{value:1},rush:{value:0},focus:{value:new ye},px:{value:new ye},hit:{value:0},rings:{value:Array.from({length:4},()=>new ut)},eye:{value:new D},eye0:{value:new D},rot:{value:new Xe},rot0:{value:new Xe},shut:{value:0},pt:{value:Array.from({length:Bp},()=>new ut)}},o=new sn({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec3 lo,hi;uniform vec4 lamps;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${Bp}];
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
    for(int i=0;i<${ss};i++){vec2 q=p-v*((float(i)+j)/${ss}.-.35);float w=float(i)/${ss-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${ss}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${Bp};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${ss+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${ss+4}.-.42)),vec4(12.));s/=${ss+4}.;}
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
  }`}),l=[0,1].map(()=>new ci(16,16,{type:Jn,depthBuffer:!1})),c={src:{value:null},step:{value:new ye}},h=new ci(16,16,{type:Jn,depthBuffer:!1}),u=h.clone(),d=new sn({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),f=new sn({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new sn({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),v=new va,p=new Qe(new Qt(2,2),o);p.frustumCulled=!1,v.add(p);for(let X of r)X.cam.matrixAutoUpdate=!1,X.cam.matrixWorldAutoUpdate=!1;let g=new Ie,y=new ga,x=new Tn(60,1,.05,6);x.layers.set(1);let M={vmF:{value:new ye},vmOn:{value:0},vmPx:{value:new ye},vmRes:{value:new ye},vmHalf:{value:new ye},vmEye:{value:new D},vmRot:{value:new Xe},vmBall:{value:new ut(0,-9,0,.1)}},E=[2,3,0,1,4,5].map(X=>r[X]),w=new kr,A=new Ie,b=200,U=1,z=1,H=!0,Y=!0,te=new D,ee=new ye,ne=new D,ae=new Xe,re=[],q={place(X){s.lo.value.fromArray(X?X.box:[-11,0,-22]),s.hi.value.fromArray(X?X.box.slice(3):[11,9.4,11]);let Z=X?.hz;Z&&Z[0]?s.lamps.value.set(Z[0],Z[1],Z[2],Z[3]):s.lamps.value.set(6,3.4,7.5,-18.3),s.lampN.value=Z&&Z[0]?Z[4]:8,s.air_.value.set(X?Z[0]?.75:0:1,X?0:1),s.dofK.value=X?.62:1},set zone(X){s.zone.value=X},set dof(X){s.dofK.value=X},get dof(){return s.dofK.value},get wide(){return H},set wide(X){H=X,Y=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:M.vmF,focus:new ye,rig:null,cull:[],ball:M.vmBall.value,viewmodel(X,Z,j=!1){let J=X.onBeforeCompile;return X.onBeforeCompile=(ie,oe)=>{J?.call(X,ie,oe),Object.assign(ie.uniforms,M,Z),ie.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+ie.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(j?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),j&&(ie.fragmentShader=ie.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),ie.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+ie.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},X.customProgramCacheKey=()=>"vm"+X.type+j,X},resize(X){U=innerWidth,z=innerHeight;let Z=U/z,j=Math.min(devicePixelRatio||1,X?1.5:1);n.setPixelRatio(j),n.setSize(U,z),t.aspect=Z,t.fov=Z<.8?86:70,t.updateProjectionMatrix(),x.aspect=Z,x.updateProjectionMatrix(),b=z*Xt.lerp(.285,.36,Xt.smoothstep(Z,.7,1.35));let J=Z<1;s.half_.value.set(U/2/b,z/2/b),s.px.value.set(1/(b*j),1/(b*j));let ie=U/2/b*1.27,oe=z/2/b*1.27,le=J?9:Math.min(.9,ie*.4),S=b*j*(X?1.12:.85)*q.scale;s.split.value=le;let T=[],N=new D(1,0,0),k=new D(0,1,0),R=new D,O=new ct,C=(L,P)=>{let G=L*L+P*P;return R.set(4*L,4*P,G-4).multiplyScalar(1/(4+G))};r.forEach((L,P)=>{let G=P>>1,V=P%2?-1:1;if(L.on=!J||G===1,!L.on)return;let W=G===0?-ie:G===1?-Math.min(le,ie):le,ce=G===0?-le:G===1?Math.min(le,ie):ie,pe=10,ve=10,ue=null;for(let Te=0;Te<(G===1?1:6);Te++)for(let be=0;be<7;be++){let Ne=G===1?0:(G===0?1:-1)*(.6+Te*.12),We=V*(.22+be*.12),Ke=new ct().setFromAxisAngle(k,Ne).multiply(new ct().setFromAxisAngle(N,We));O.copy(Ke).invert();let Ee=9,Oe=-9,Je=9,Bt=-9,Sn=9,Ot=!0,wn=(un,pi)=>(C(un,pi).applyQuaternion(O),R.z>-.12&&(Ot=!1),[R.x/-R.z,R.y/-R.z]);for(let un=0;un<=pe&&Ot;un++)for(let pi=0;pi<=ve&&Ot;pi++){let B=W+(ce-W)*un/pe,K=V*oe*pi/ve,[fe,he]=wn(B,K);if(Ee=Math.min(Ee,fe),Oe=Math.max(Oe,fe),Je=Math.min(Je,he),Bt=Math.max(Bt,he),Math.abs(B)>U/2/b*1.02||Math.abs(K)>z/2/b*1.02)continue;let xe=.004,we=wn(B+xe,K),Me=wn(B,K+xe),Be=(we[0]-fe)/xe,Ct=(Me[0]-fe)/xe,st=(we[1]-he)/xe,Jt=(Me[1]-he)/xe,kt=Be*Be+Ct*Ct+st*st+Jt*Jt,Ut=Be*Jt-Ct*st;Sn=Math.min(Sn,Math.sqrt(Math.max(0,(kt-Math.sqrt(Math.max(0,kt*kt-4*Ut*Ut)))/2)))}if(!Ot)continue;let Xn=(Oe-Ee+.06)/Sn,$=(Bt-Je+.06)/Sn;(!ue||Xn*$<ue.a)&&(ue={a:Xn*$,w:Xn,t:$,q:Ke,b:[Ee-.03,Oe+.03,Je-.03,Bt+.03],sv:Sn})}L.q.copy(ue.q),L.b=ue.b;let Ae=S*(J||G===1?1:.8);L.w=Math.min(4096,Math.max(16,Math.round(ue.w*Ae))),L.h=Math.min(4096,Math.max(16,Math.round(ue.t*Ae)));{let Te=X?4:2;L.rt.samples!==Te&&(L.rt.dispose(),L.rt.samples=Te)}L.rt.setSize(L.w,L.h);{O.copy(ue.q).invert();let Te=1.045,be=Math.max(W,-U/2/b*Te),Ne=Math.min(ce,U/2/b*Te),We=z/2/b*Te,Ke=9,Ee=-9,Oe=9,Je=-9;for(let $=0;$<=24;$++)for(let un=0;un<=24;un++){C(be+(Ne-be)*$/24,V*We*un/24-V*.012).applyQuaternion(O);let pi=R.x/-R.z,B=R.y/-R.z;Ke=Math.min(Ke,pi),Ee=Math.max(Ee,pi),Oe=Math.min(Oe,B),Je=Math.max(Je,B)}let Bt=L.b,Sn=L.w/(Bt[1]-Bt[0]),Ot=L.h/(Bt[3]-Bt[2]),wn=Math.max(0,Math.floor((Ke-Bt[0])*Sn)-3),Xn=Math.max(0,Math.floor((Oe-Bt[2])*Ot)-3);L.cut=[wn,Xn,Math.min(L.w,Math.ceil((Ee-Bt[0])*Sn)+3)-wn,Math.min(L.h,Math.ceil((Je-Bt[2])*Ot)+3)-Xn]}s.vR.value[P].setFromMatrix4(new Ie().makeRotationFromQuaternion(O.copy(ue.q).invert())),s.vB.value[P].set(ue.b[0],ue.b[2],1/(ue.b[1]-ue.b[0]),1/(ue.b[3]-ue.b[2]))});let I=L=>Math.min(4096,Math.max(16,Math.round(L)));for(let L of l)L.setSize(Math.max(16,Math.round(U/5)),Math.max(16,Math.round(z/5)));for(let L of[h,u])L.setSize(Math.max(16,Math.round(U/3)),Math.max(16,Math.round(z/3)));let _=j*Math.max(.7,q.scale);a.setSize(I(U*_),I(z*_)),M.vmRes.value.set(a.width,a.height),Y=!0},arms(X){let Z=t.matrixWorldInverse.copy(t.matrixWorld).invert(),j=q.back,J=new D(0,0,-1),ie=new ct,oe=new Ie,le=0;x.position.copy(t.position),x.quaternion.copy(t.quaternion),x.updateMatrixWorld(),M.vmPx.value.set(2/U,2/z);for(let S of q.rig){let T=S.wrist.clone().applyMatrix4(Z),N=T.length(),k=T.clone().divideScalar(N),R=Math.min(1.15,Math.acos(Xt.clamp(-k.z,-1,1)));ie.setFromUnitVectors(k,J);let O=b*q.kick*(1+Math.tan(R/2)**2)/Math.max(.4,N),C=q.toScreen(S.wrist,new D),I=C.x/U*2-1,_=1-C.y/z*2;S.u.vmR.value.setFromMatrix4(oe.makeRotationFromQuaternion(ie)),S.u.vmP.value.set(O,j,N),S.u.vmA.value.set(I,_),S.u.vmE.value.copy(S.elbow).applyMatrix4(Z).applyQuaternion(ie),S.u.vmS.value.copy(S.shoulder).applyMatrix4(Z).applyQuaternion(ie);{let L=S.u.vmE.value,P=S.u.vmS.value,G=Math.max(.12,j-L.z),V=O*(N+j)*2/U,W=O*(N+j)*2/z,ce=.13*V/G,pe=.13*W/G,ve=.72,ue=()=>{let Ae=1/(G*(1-ve)),Te=I+P.x*Ae*V,be=_+P.y*Ae*W;return S.end=[Te,be],Math.abs(Te)>1.02+ce||Math.abs(be)>1.02+pe};for(;!ue()&&ve<.985;)ve+=.008;S.u.vmC.value=ve,S.out=ue()}for(let L of["tip","wrist","elbow"]){te.copy(S[L]).applyMatrix4(Z).applyQuaternion(ie);let P=O*(N+j)/Math.max(.2,j-te.z),G=(I*U/2+te.x*P)/b,V=(_*z/2+te.y*P)/b,W=re[le]??={x:G,y:V,vx:0,vy:0};q.freeze?W.vx=W.vy=0:X>0&&(W.vx=Y?0:(G-W.x)/X,W.vy=Y?0:(V-W.y)/X),W.x=G,W.y=V,s.pt.value[le++].set(G,V,W.vx*q.shutterArms,W.vy*q.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(X=1/60){let Z=q.rig?q.rig.flatMap(S=>S.mats):[];if(!H){M.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let j=t.near,J=t.far;for(let S of Z)S.colorWrite=!1,S.depthWrite=!1;M.vmOn.value=0;let ie=q.kick>.985&&q.rush<=0&&q.shutter<=0&&!q.freeze&&!q.rings.some(S=>S.w>0),oe=!0,le=q.rig?q.rig.flatMap(S=>S.meshes||[]):[];for(let S of E){if(!S.on)continue;let T=S.cam,N=S.b;if(T.matrixWorld.copy(t.matrixWorld).multiply(g.makeRotationFromQuaternion(S.q)),T.matrixWorldInverse.copy(T.matrixWorld).invert(),T.projectionMatrix.makePerspective(N[0]*j,N[1]*j,N[3]*j,N[2]*j,j,J),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.near=j,T.far=J,!oe&&!q.warm){w.setFromProjectionMatrix(A.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));for(let k of q.cull)k.o.visible=w.intersectsSphere(k.s);for(let k of le)k.visible=!1}oe=!1,ie&&S.rt.scissor.set(...S.cut),S.rt.scissorTest=ie,n.setRenderTarget(S.rt),n.render(e,T),n.shadowMap.needsUpdate=!1}for(let S of q.cull)S.o.visible=!0;for(let S of le)S.visible=!0;for(let S of Z)S.colorWrite=!0,S.depthWrite=!0;if(s.hasArms.value=q.rig?1:0,q.rig){q.arms(X),M.vmOn.value=1,M.vmHalf.value.copy(s.half_.value).divideScalar(q.kick),M.vmEye.value.copy(t.position),M.vmRot.value.setFromMatrix4(t.matrixWorld);let S=e.background,T=n.getClearAlpha(),N=n.getClearColor(new Ve);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,x),e.background=S,n.setClearColor(N,T)}s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!q.freeze||Y)&&(s.eye0.value.copy(Y?t.position:ne),s.rot0.value.copy(Y?s.rot.value:ae),s.shut.value=X>0?q.shutter/Math.max(X,1/240):0),ne.copy(t.position),ae.copy(s.rot.value),Y=!1,s.kick.value=q.kick,s.rush.value=q.rush,s.hit.value=q.hit,s.cap.value=q.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(q.focus);{p.material=d,n.setRenderTarget(h),n.render(v,y),p.material=m;for(let[S,T,N,k]of[[h,u,.55,0],[u,h,0,.55]])c.src.value=S.texture,c.step.value.set(N/h.width,k/h.height),n.setRenderTarget(T),n.render(v,y);s.haze.value=h.texture,p.material=f,n.setRenderTarget(l[0]),n.render(v,y),p.material=m;for(let S of[1,2.6])for(let[T,N,k,R]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[T].texture,c.step.value.set(k*S/l[0].width,R*S/l[0].height),n.setRenderTarget(l[N]),n.render(v,y);p.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(v,y)},toScreen(X,Z,j){if(t.updateMatrixWorld(),!H)return Z.copy(X).project(t),Z.set((Z.x+1)/2*U,(1-Z.y)/2*z,0);Z.copy(X).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let J=Z.length(),ie=Math.acos(Xt.clamp(-Z.z/J,-1,1)),oe=2*Math.tan(Math.min(ie,2.5)/2),le=Math.hypot(Z.x,Z.y)+1e-9,S=Z.x/le*oe,T=Z.y/le*oe;return j?.set(S,T),Z.set(U/2+S*b*q.kick,z/2-T*b*q.kick,0)}};return q}var os=8,Ta=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),Eg=new fa(new Uint8Array(4*os).fill(128),1,1,os);Eg.needsUpdate=!0;var gi={mic:{value:Eg},relief:{value:0},ampio:{value:1}},ls=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform float relief,ampio;
 const vec3 LUX=vec3(0.,10.5,-3.75);
 // piega la normale e restituisce quanta luce prende il punto rispetto alla superficie liscia
 float rilievo(vec3 p,inout vec3 N,int c,float d){
  float s,k,q;if(c==0){s=.22;k=.055;q=.5;}else if(c==1){s=.80;k=.115;q=.7;}else if(c==2){s=.62;k=.20;q=.8;}else if(c==3){s=.55;k=.22;q=.7;}else if(c==4){s=.30;k=.085;q=.6;}else if(c==5){s=1.15;k=.52;q=1.;}else if(c==6){s=.13;k=.30;q=.5;}else{s=1.0;k=.62;q=0.;}
  vec3 a=abs(N),u,v;vec2 w;if(a.y>max(a.x,a.z)*1.07){w=p.xz;u=vec3(1.,0.,0.);v=vec3(0.,0.,1.);}else if(a.x>a.z*1.07){w=p.zy;u=vec3(0.,0.,1.);v=vec3(0.,1.,0.);}else{w=p.xy;u=vec3(1.,0.,0.);v=vec3(0.,1.,0.);}
  vec4 f=texture(mic,vec3(w/s,float(c))),g=vec4(.502);if(ampio>.5)g=texture(mic,vec3(w/(s*4.7)+.37,float(c)));
  vec2 e=((f.xy*2.-1.)+(g.xy*2.-1.)*q)*k*relief;vec3 M=N;N=normalize(N-u*e.x-v*e.y);
  vec3 L=normalize(LUX-p);float cav=((f.z-.5)+(g.z-.5)*q)*relief*min(1.,k*2.2);
  return clamp(1.+1.15*dot(N-M,L)+.42*cav,.35,1.7);}
`,Op=null,tu=()=>Op||(Op=(async()=>{let n=await fetch("./micro.webp?v=35");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*os;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*os).data,s=new Uint8Array(t*t*os*4),o=t-1;for(let c=0;c<os;c++){let h=c*t*t;for(let u=0;u<t;u++){let d=h+u*t,f=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let p=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,y=(a[(m+v)*4]-a[(f+v)*4])*1.5,x=p*4;s[x]=Math.max(0,Math.min(255,128+g)),s[x+1]=Math.max(0,Math.min(255,128+y)),s[x+2]=a[p*4],s[x+3]=255}}}i.width=i.height=1;let l=new fa(s,t,t,os);l.format=fn,l.wrapS=l.wrapT=Gn,l.minFilter=Yi,l.magFilter=An,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,gi.mic.value=l})().catch(n=>{throw Op=null,n}));var Ea=-3.75,cs=2.43,Aa={netOn:{value:0},netCol:{value:new Ve(.05,.04,.12)}};function Cg(n,e){let t=new bn;t.visible=!1,t.position.z=Ea,n.add(t);let i={hitAt:{value:new D(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(A,b)=>(A.onBeforeCompile=U=>{Object.assign(U.uniforms,i),U.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(b?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${b?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},A.customProgramCacheKey=()=>"rete"+b,A),a=A=>(Object.assign(A,{transparent:!0,depthWrite:!1,blending:wh,blendSrc:Ah,blendDst:bl,blendSrcAlpha:Th,blendDstAlpha:bl}),A),s=e(256,256,(A,b,U)=>{A.clearRect(0,0,b,U),A.fillStyle="#fff";for(let z=0;z<4;z++)A.fillRect(z*64,0,5,U),A.fillRect(0,z*64,b,5);A.fillStyle="rgba(255,255,255,1)";for(let z=0;z<4;z++)for(let H=0;H<4;H++)A.beginPath(),A.arc(z*64+2.5,H*64+2.5,5.5,0,7),A.fill()});s.wrapS=s.wrapT=Gn,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new bt({map:s,color:"#0c0d11",roughness:.7,side:zt}),0)),l=e(128,128,(A,b,U)=>{A.fillStyle="#f3f2ec",A.fillRect(0,0,b,U);for(let z=0;z<b;z+=4)A.fillStyle=`rgba(60,60,70,${.05+.05*(z/4%2)})`,A.fillRect(z,0,2,U),A.fillRect(0,z,b,2)});l.wrapS=l.wrapT=Gn,l.repeat.set(120,1);let c=r(new bt({map:l,roughness:.75,side:zt}),0),h=(A,b,U,z,H=0,Y=120,te=2)=>{let ee=new Qe(new Qt(b,U,Y,te),A);return ee.position.set(0,z,H),t.add(ee),ee},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let A of[-.006,.006])h(c,9.5,.07,cs-.035,A);let d=h(c,9.5,.05,1.43),f=new bt({color:"#c9ced6",metalness:.75,roughness:.32}),m=new bt({color:"#2b1d78",roughness:.55}),v=new bt({color:"#23262d",roughness:.5,metalness:.5}),p=(A,b,U,z,H)=>{let Y=new Qe(new Vr(A,A,b,24),H);return Y.position.set(U,z,0),Y.castShadow=!0,t.add(Y),Y};for(let A of[-1,1]){p(.045,2.55,A*5.15,1.275,f),p(.13,1.95,A*5.15,.98,m);for(let U of[2.4,1.43]){let z=new Qe(new Vr(.006,.006,.42,8),v);z.rotation.z=Math.PI/2,z.position.set(A*4.95,U,0),t.add(z)}for(let U=0;U<18;U++){let z=new Qe(new Vr(.005,.005,.1,8),new bt({color:U%2?"#f4f4f0":"#d3202c",roughness:.4}));z.position.set(A*4.5,1.48+U*.1,.02),t.add(z)}let b=new Qe(new Qt(.05,1),c);b.position.set(A*4.5,1.93,.008),t.add(b)}let g=e(2048,512,(A,b,U)=>{let z=A.createLinearGradient(0,0,0,U);z.addColorStop(0,"#2a1d63"),z.addColorStop(1,"#150f36"),A.fillStyle=z,A.fillRect(0,0,b,U);for(let H=0;H<9e3;H++)A.fillStyle=`rgba(${H%2?"255,255,255":"0,0,0"},.028)`,A.fillRect(Math.random()*b,Math.random()*U,2,1);A.fillStyle="#cbbdff",A.globalAlpha=.9,A.fillRect(0,26,b,5),A.fillRect(0,U-34,b,5),A.globalAlpha=1,A.textAlign="center",A.textBaseline="middle",A.fillStyle="#fff",A.font='italic 900 300px "Sofia Extra",sans-serif',A.fillText("MIA!",b/2,U/2+16),A.fillStyle="#3dffa0",A.font='italic 900 74px "Sofia Extra",sans-serif';for(let H of[-1,1])A.fillText("PALLA NASCOSTA",b/2+H*640,U/2+8)});g.anisotropy=16;let y=new Qt(9.5,2.4,240,40),x=y.attributes.position;for(let A=0;A<x.count;A++){let b=x.getX(A),U=.5-x.getY(A)/2.4,z=Math.abs(Math.sin(b*Math.PI/.95));x.setZ(A,.05*U*Math.sin(b*4.1)+.03*(.2+U)*Math.sin(b*11.3+U*1.5)+.016*Math.sin(b*23+2*U)),x.setY(A,x.getY(A)-.03*z*(1-U)**2)}y.computeVertexNormals();let M=r(new bt({map:g,roughness:.86,side:zt}),1),E=new Qe(y,M);E.position.set(0,1.215,.03),E.castShadow=!0,t.add(E);let w={group:t,veil:E,set black(A){m.color.set(A?"#12141b":"#2b1d78")},get mode(){return Aa.netOn.value},set mode(A){Aa.netOn.value=A,t.visible=A>0,E.visible=A>1,u.visible=d.visible=A<2},hit(A,b){i.hitAt.value.copy(A),i.amp.value=b,i.tm.value=0},update(A){i.tm.value+=A,i.clock.value+=A}};return w.mode=0,w}var wt=-22,yr=11,ke=11,vr=(wt+yr)/2,vi=yr-wt,Dl=9.6,ei={feet:Array.from({length:4},()=>new ut(0,-9,0,.16)),him:new ut(0,0,-7.5,1.78),ball:new ut(0,-9,0,.105)};function Vx(){let t=new Uint16Array(49152),i=[];for(let o=wt+3.7;o<yr;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=wt+2;l<yr;l+=3)i.push([o*ke,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,wt,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let f=[0,0,0];for(let m of i){let v=m[0]-o,p=m[1]-l,g=m[2]-c,y=v*v+p*p+g*g+.5,x=Math.sqrt(y),M=Math.max(0,(v*h+p*u+g*d)/x),E=Math.max(0,-(v*m[3]+p*m[4]+g*m[5])/x),w=M*E/y*m[9];f[0]+=w*m[6],f[1]+=w*m[7],f[2]+=w*m[8]}return f},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let f=0;f<3;f++)t[d+f]=ao.toHalfFloat(h[f]+u[f]);t[d+3]=ao.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-ke+2*ke*c,d=wt+vi*h,f=wt+vi*c,m=Dl*h,v=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,Dl-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-ke+.05,m,f,1,0,0),[v*1.05,v*.98,v*.92]),a(3,l,o,r(u,m,wt+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new mi(t,256,48,fn,Jn);return s.minFilter=s.magFilter=An,s.needsUpdate=!0,s}var qr=.125,kp=-11.25,Vp=-.25,Gp=-22.25,nu=180,iu=84,Hp=268;function Gx(n){let e=new Uint8Array(nu*iu*Hp).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let f=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...f)||1e-6;l.push(m/2),o.push(f.map(v=>v/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-kp)/qr)),Math.max(0,Math.ceil((s[1]-c[1]-Vp)/qr)),Math.max(0,Math.ceil((s[2]-c[2]-Gp)/qr))],u=[Math.min(nu-1,Math.floor((s[0]+c[0]-kp)/qr)),Math.min(iu-1,Math.floor((s[1]+c[1]-Vp)/qr)),Math.min(Hp-1,Math.floor((s[2]+c[2]-Gp)/qr))];for(let d=h[2];d<=u[2];d++)for(let f=h[1];f<=u[1];f++){let m=Gp+d*qr-s[2],v=Vp+f*qr-s[1],p=(d*iu+f)*nu+h[0];for(let g=h[0];g<=u[0];g++,p++){let y=kp+g*qr-s[0],x=0,M=-9;for(let A=0;A<3;A++){let b=Math.abs(y*o[A][0]+v*o[A][1]+m*o[A][2])-l[A];b>0&&(x+=b*b),b>M&&(M=b)}let E=M>0?Math.sqrt(x):M,w=(E+.2)*255;w<e[p]&&(e[p]=w<0?0:w)}}}let i=new qs(e,nu,iu,Hp);return i.format=ro,i.type=$i,i.minFilter=i.magFilter=An,i.unpackAlignment=1,i.needsUpdate=!0,i}var Wp=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,Hx=`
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
 float sunIn(vec3 p){float t=(p.x+${ke}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-wt-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${ke}.)/${2*ke}.,z=(p.z+${-wt}.)/${vi}.,y=p.y/${Dl};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${ke}.-abs(p.x),.50,n.x)*corner(p.z+${-wt}.,.50,n.z)*corner(${yr}.-p.z,.5,n.z)*corner(${Dl}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${ke}.:-${ke}.)-o.x)/r.x,tz=((r.z>0.?${yr}.:${wt}.)-o.z)/r.z,ty=(${Dl}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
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
`;function Rg(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:Vx()},feet:{value:ei.feet},him:{value:ei.him},balls:{value:ei.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...Aa},r=(_,L=0,P=null,G=[6,3,1,6][L],V=!1)=>(_.userData={kind:L,cls:G,surf:V},_.onBeforeCompile=W=>{Object.assign(W.uniforms,i,gi,{cls:{value:G}}),P&&(W.uniforms.tint={value:new Ve(P)}),W.vertexShader=(V?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+W.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${V?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),W.fragmentShader="uniform float zone;"+(V?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+Hx+ls+(L===1?"uniform sampler2D planks,boards,wear;"+(P?"uniform vec3 tint;":""):"")+`
`+W.fragmentShader.replace("#include <roughnessmap_fragment>",V?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",V?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Wp).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${P?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${ke}.)/${2*ke}.,(vW.z+${-wt}.)/${vi}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${ke-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][L]).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${L===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${L===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},_.customProgramCacheKey=()=>"gym"+L+!!P+V,_),a=(_,L,P={},G=0,V)=>r(new bt({color:_,roughness:L,...P}),G,null,V),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),f=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:zt},0,6),v=a("#8c97a8",.5,{},0,0),p=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),y=new fi({color:new Ve("#cfe0ff").multiplyScalar(1.7)}),x=new fi({color:new Ve("#fff6e0").multiplyScalar(5)}),M=new Map,E=new Ie,w=new ct,A=new En,b=(_,L,P,G,V,W,ce,pe=0,ve=0,ue=!1)=>{let Ae=_.uuid+ue;M.has(Ae)||M.set(Ae,{mat:_,cast:ue,list:[]}),M.get(Ae).list.push(E.compose(new D(V,W,ce),w.setFromEuler(A.set(ve,0,pe)).clone(),new D(L,P,G)).clone())},U,z=e(512,1024,(_,L,P)=>{U=_,_.fillStyle="rgb(128,128,90)",_.fillRect(0,0,L,P)},!1),H=e(1024,2048,(_,L,P)=>{for(let G=0;G<L;G+=64)for(let V=-600;V<P;){let W=320+t()*620,ce=57+t()*11;_.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${ce}%)`,_.fillRect(G,V,64,W),U.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,U.fillRect(G/2,V/2,32,W/2),U.fillStyle="rgb(128,128,255)",U.fillRect(G/2,V/2,32,1),U.fillRect(G/2,V/2,1,W/2),_.fillStyle="rgba(70,38,14,.42)",_.fillRect(G,V,64,2.5),_.fillRect(G,V,2,W);for(let pe=0;pe<26;pe++)_.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,_.fillRect(G+t()*62,V+t()*W*.7,1+t(),W*(.15+t()*.5));V+=W}});H.wrapS=H.wrapT=Gn,H.anisotropy=16,z.wrapS=z.wrapT=Gn,z.anisotropy=16,i.planks.value=H,i.boards.value=z,i.wear.value=e(1408,2112,(_,L,P)=>{_.fillStyle="#000",_.fillRect(0,0,L,P),_.globalCompositeOperation="lighter";let G=L/(2*ke),V=ce=>(ce+ke)*G,W=ce=>(ce-wt)*G;_.lineCap="round";for(let ce=0;ce<520;ce++){let pe=t()<.7,ve=pe?(t()+t()-1)*3.2:(t()-.5)*10,ue=pe?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Ae=t()*6.28,Te=.05+t()*.32,be=(t()-.5)*.25;_.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,_.lineWidth=1+t()*2.6,_.beginPath(),_.moveTo(V(ve),W(ue)),_.quadraticCurveTo(V(ve+Math.cos(Ae)*Te/2-Math.sin(Ae)*be),W(ue+Math.sin(Ae)*Te/2+Math.cos(Ae)*be),V(ve+Math.cos(Ae)*Te),W(ue+Math.sin(Ae)*Te)),_.stroke()}for(let ce=0;ce<46;ce++){let pe=V((t()-.5)*9),ve=W(-16+t()*22),ue=_.createRadialGradient(pe,ve,0,pe,ve,9);ue.addColorStop(0,"rgba(255,0,0,.13)"),ue.addColorStop(1,"rgba(255,0,0,0)"),_.fillStyle=ue,_.fillRect(pe-9,ve-9,18,18)}_.fillStyle="#0f0";for(let[ce,pe,ve]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])_.save(),_.translate(V(ce),W(pe)),_.rotate(ve),_.fillRect(-.16*G,-.024*G,.32*G,.048*G),_.restore()},!1);let Y=new Map,te=(_,L,P,G,V)=>{_.rotateX(-Math.PI/2).translate(P,G,V),Y.has(L)||Y.set(L,[]),Y.get(L).push(_)},ee=_=>{let L=new mt,P=[],G=0;for(let V of _){for(let W of V.index.array)P.push(W+G);G+=V.attributes.position.count}for(let[V,W]of[["position",3],["normal",3],["uv",2]]){let ce=new Float32Array(G*W),pe=0;for(let ve of _)ce.set(ve.attributes[V].array,pe),pe+=ve.attributes[V].array.length;L.setAttribute(V,new it(ce,W))}return L.setIndex(P),L};te(new Qt(2*ke,vi),r(new bt({roughness:1}),1),0,0,vr);let ne=r(new bt({roughness:1}),1,"#235089"),ae=r(new bt({roughness:1}),1,"#e9e6de");for(let _ of[-1,1])te(new Qt(ke-5.2,vi),ne,_*(5.2+(ke-5.2)/2),.0015,vr);let re=(_,L,P,G)=>te(new Qt(P,G),ae,_,.004,L);for(let _ of[-4.5,4.5])re(_,-4.5,.055,18);for(let _ of[4.5,-1.5,-4.5,-7.5,-13.5])re(0,_,9.05,.055);for(let _ of[-1,1])re(_*5.2,vr,.05,vi);te(new Js(1.8,72),ne,0,.0025,-7.5),te(new xa(1.78,1.835,90),ae,0,.0045,-7.5),te(new xa(1.78,1.835,90),ae,0,.0045,1.2),te(new xa(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),ae,0,.0045,-1.6),b(s,2*ke,9.5,.2,0,4.75,wt-.1),b(s,2*ke,9.5,.2,0,4.75,yr+.1);for(let _ of[-1,1]){b(s,.2,9.5,vi,_*(ke+.1),4.75,vr),b(o,.05,1.5,vi,_*(ke-.01),2.55,vr);for(let L=wt+2;L<yr;L+=3)b(y,.06,1.9,2.3,_*(ke-.02),6,L),b(h,.1,2,.07,_*(ke-.05),6,L),b(h,.1,.07,2.4,_*(ke-.05),6.95,L),b(h,.1,.07,2.4,_*(ke-.05),5.05,L),b(d,.28,9.5,.34,_*(ke-.12),4.75,L+1.5)}b(o,2*ke,1.5,.05,0,2.55,wt+.02);for(let _=-ke+.8;_<ke;_+=1.6)b(l,1.54,1.8,.16,_,.9,wt+.1);for(let _=wt+1;_<yr;_+=2)b(l,.14,1.8,1.93,-ke+.08,.9,_);for(let _=-8;_<=8;_+=4)b(y,2.6,1.3,.06,_,6.2,wt+.03),b(h,.07,1.3,.1,_,6.2,wt+.06);for(let _ of[-7,-5.5,5.5,7]){for(let L of[-.45,.45])b(c,.07,3,.07,_+L,1.5,wt+.26);for(let L=.3;L<3;L+=.2)b(c,.9,.045,.045,_,L,wt+.29)}let q=null,X=[],Z=(_,L)=>{let P=new $s([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(ve=>new D(ve[0],ve[1],0))),G=L.length-1,V=[],W=[];for(let ve of[0,1])for(let ue=0;ue<=_;ue++){let Ae=P.getPoint(ue/_),Te=P.getTangent(ue/_),be=-Te.y,Ne=Te.x;for(let We=0;We<=G;We++){let Ke=L[We],Ee=ue/_,Oe=.215*(1-.16*Math.pow(Math.abs(Ee*2-1),6)),Je=.028*Ke*Ke,Bt=(ve?-.013:.013)*(1-Math.pow(Math.abs(Ke),8))+Je;V.push(Ae.x+be*Bt,Ae.y+Ne*Bt,Ke*Oe)}}let ce=(ve,ue,Ae)=>ve*(_+1)*(G+1)+ue*(G+1)+Ae;for(let ve=0;ve<_;ve++)for(let ue=0;ue<G;ue++)W.push(ce(0,ve,ue),ce(0,ve,ue+1),ce(0,ve+1,ue),ce(0,ve,ue+1),ce(0,ve+1,ue+1),ce(0,ve+1,ue),ce(1,ve,ue),ce(1,ve+1,ue),ce(1,ve,ue+1),ce(1,ve,ue+1),ce(1,ve+1,ue),ce(1,ve+1,ue+1));let pe=new mt;return pe.setAttribute("position",new ze(V,3)),pe.setIndex(W),pe.computeVertexNormals(),pe},j=Z(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),J=Z(12,[-1,-.86,0,.86,1]),ie=null;for(let _=0;_<4;_++){b(d,.9,.42*(_+1),24,ke-.55-(3-_)*.9,.21*(_+1),-8);for(let L=-19.4;L<3.6;L+=.56)t()>.05&&X.push(E.makeTranslation(ke-.62-(3-_)*.9,.42*(_+1),L).clone())}{let _=ie=new pr(J,m,X.length);X.forEach((L,P)=>_.setMatrixAt(P,L)),_.receiveShadow=!0,_.computeBoundingSphere(),n.add(_);for(let L of X){let P=new D().setFromMatrixPosition(L);b(h,.05,.24,.05,P.x,P.y+.12,P.z)}}for(let _=0;_<4;_++)b(h,.012,.05,24,ke-1.006-(3-_)*.9,.42*(_+1)-.03,-8);for(let _=-19.6;_<4;_+=2.4)b(u,.045,1,.045,7.36,.5,_);for(let _ of[.55,1])b(u,.045,.045,23.9,7.36,_,-8);let oe=(_,L,P,G,V,W,ce,pe=0)=>{let ve=e(1024,Math.round(1024*L/_),ce),ue=pe?new fi({map:ve,color:new Ve(pe,pe,pe)}):r(new bt({map:ve,roughness:.7})),Ae=new Qe(new Qt(_,L),ue);return Ae.position.set(P,G,V),Ae.rotation.y=W,n.add(Ae),Ae};b(h,3.3,1.5,.14,0,4.35,wt+.12),oe(3.1,1.32,0,4.35,wt+.2,0,(_,L,P)=>{_.fillStyle="#07090d",_.fillRect(0,0,L,P),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#c9d2e2",_.font="700 58px system-ui,sans-serif",_.fillText("CASA",190,62),_.fillText("OSPITI",L-190,62),_.fillText("SET",L/2,62),_.fillStyle="#ff4a2e",_.font="800 210px ui-monospace,monospace",_.fillText("21",190,235),_.fillText("18",L-190,235),_.fillStyle="#ffc23a",_.font="800 120px ui-monospace,monospace",_.fillText("2",L/2,190),_.font="800 84px ui-monospace,monospace",_.fillText("12:47",L/2,330)},1.5);{let P=ke-.33,G=4.05,V=-8.5,W;W=e(4096,369,(ue,Ae,Te)=>{let be=ue.createLinearGradient(0,0,0,Te);be.addColorStop(0,"#14305f"),be.addColorStop(1,"#0e2349"),ue.fillStyle=be,ue.fillRect(0,0,Ae,Te),ue.lineCap="round";for(let We=0;We<70;We++){let Ke=We<35,Ee=Ke?t()*430:Ae-430+t()*330,Oe=t()*Te,Je=60+t()*170;ue.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,ue.lineWidth=2+t()*9,ue.beginPath(),ue.moveTo(Ee,Oe),ue.quadraticCurveTo(Ee+Je*.5,Oe-30-t()*30,Ee+Je,Oe-40-t()*60),ue.stroke()}ue.fillStyle="#f4f3ee",ue.fillRect(0,14,Ae,8),ue.fillRect(0,Te-22,Ae,8),ue.textAlign="center",ue.textBaseline="middle",ue.font='900 214px "Arial Black",Impact,system-ui,sans-serif',ue.fillText("PAPIRO VOLLEY",Ae/2,Te/2-34),ue.font="800 78px system-ui,sans-serif",ue.fillText("F I U M E F R E D D O",Ae/2,Te-66);let Ne=new Image;Ne.onload=()=>{let Ke=322*Ne.width/Ne.height;for(let Ee of[Ae/2-1215,Ae/2+1215])ue.save(),ue.shadowColor="rgba(0,0,0,.45)",ue.shadowBlur=14,ue.shadowOffsetY=5,ue.drawImage(Ne,Ee-Ke/2,(Te-322)/2,Ke,322),ue.restore();W.needsUpdate=!0},Ne.src="./logo.webp"});let ce=new Qt(15,1.35,180,8),pe=ce.attributes.position;for(let ue=0;ue<pe.count;ue++){let Ae=pe.getX(ue),Te=pe.getY(ue),be=.5-Te/1.35,Ne=Math.cos((Ae+V*0)/3*6.283);pe.setZ(ue,.022*Math.sin(Ae*5.3+be*1.2)*(.35+be)+.03*be*Math.sin(Ae*1.7)),pe.setY(ue,Te-.035*(1+Ne)*.5*(1-be*.4))}ce.computeVertexNormals(),W.anisotropy=16;let ve=new Qe(ce,r(new bt({map:W,roughness:.72,side:zt})));ve.position.set(P,G,V),ve.rotation.y=-Math.PI/2,n.add(ve),b(u,.03,.03,15+.2,P-.005,G+1.35/2-.01,V),q=[.05,1.35,15,P+.01,G,V]}for(let _ of[-9.4,9.4]){b(h,1.9,2.25,.1,_,1.12,wt+.22);for(let L of[-.44,.44])b(v,.84,2.08,.06,_+L,1.06,wt+.27),b(u,.62,.05,.06,_+L,1.02,wt+.33);oe(.62,.26,_,2.44,wt+.24,0,(L,P,G)=>{L.fillStyle="#0c8f4c",L.fillRect(0,0,P,G),L.fillStyle="#fff",L.textAlign="center",L.textBaseline="middle",L.font="800 230px system-ui,sans-serif",L.fillText("USCITA",P/2,G/2+12)},1.35)}for(let _ of[-16,-3]){b(p,.05,1.05,1.8,-ke+.62,3.35,_),b(h,.055,.05,1.84,-ke+.62,3.86,_),b(h,.055,.05,1.84,-ke+.62,2.84,_);for(let P of[-.6,.6])b(u,.6,.06,.06,-ke+.32,3.35,_+P);let L=new Qe(new Ks(.225,.012,8,28),g);L.rotation.x=Math.PI/2,L.position.set(-ke+.9,3.05,_),n.add(L)}{for(let V of[-.42,.42])for(let W of[-.3,.3])b(u,.03,.95,.03,-8.6+W,.55,-7.2+V),b(h,.05,.07,.05,-8.6+W,.05,-7.2+V);for(let V of[.42,1.02])for(let W of[-.42,.42])b(u,.62,.025,.025,-8.6,V,-7.2+W);for(let V of[.42,1.02])for(let W of[-.3,.3])b(u,.025,.025,.86,-8.6+W,V,-7.2);let P=[];for(let V=0;V<2;V++)for(let W=0;W<3;W++)for(let ce=0;ce<4;ce++)P.push([-8.6-.2+W*.2+V*.03,.52+V*.19,-7.2-.31+ce*.207]);let G=new pr(new Ui(.103,20,14),r(new bt({map:e(256,128,(V,W,ce)=>{V.fillStyle="#e8a623",V.fillRect(0,0,W,ce),V.strokeStyle="#17206b",V.lineWidth=26;for(let pe=0;pe<4;pe++)V.beginPath(),V.moveTo(pe*W/4,-10),V.bezierCurveTo(pe*W/4+60,ce*.35,pe*W/4-20,ce*.65,pe*W/4+40,ce+10),V.stroke()}),roughness:.5})),P.length);P.forEach((V,W)=>G.setMatrixAt(W,E.compose(new D(...V),w.setFromEuler(A.set(W*1.7,W*2.3,W)).clone(),new D(1,1,1)))),G.computeBoundingSphere(),n.add(G)}let le=e(256,256,(_,L)=>{for(let P=0;P<L;P+=16){let G=_.createLinearGradient(P,0,P+16,0);G.addColorStop(0,"#868c96"),G.addColorStop(.35,"#b2b8c0"),G.addColorStop(.6,"#a2a8b0"),G.addColorStop(1,"#848a94"),_.fillStyle=G,_.fillRect(P,0,16,L)}_.fillStyle="rgba(30,34,40,.45)",_.fillRect(0,0,L,3)});le.wrapS=le.wrapT=Gn,le.repeat.set(11,9);let S=r(new bt({map:le,color:"#aeb6c2",roughness:.8}),0,null,4);for(let _ of[-1,1]){let L=new Qe(new Qt(ke+.4,vi),S);L.rotation.set(Math.PI/2,_*.13,0,"XYZ"),L.position.set(_*ke/2,9.35,vr),n.add(L)}let T=_=>9.95-Math.abs(_)*.13,N=(_,L,P,G,V,W)=>b(u,Math.hypot(P-_,G-L),W,W,(_+P)/2,(L+G)/2,V,Math.atan2(G-L,P-_));for(let _=wt+2;_<=yr;_+=3.4){N(-ke,T(ke),0,T(0),_,.13),N(0,T(0),ke,T(ke),_,.13),N(-ke,7.9,ke,7.9,_,.12);for(let L=-ke,P=0;L<ke-.1;L+=1.57,P++)N(L,P%2?T(L):7.9,Math.min(ke,L+1.57),P%2?7.9:T(Math.min(ke,L+1.57)),_,.055);for(let L of[-6,0,6])b(h,1.1,.08,.5,L,7.55,_+1.7),b(x,.95,.02,.38,L,7.5,_+1.7)}for(let _ of[-7,-3,3,7])b(u,.09,.09,vi,_,8.6,vr);b(f,.75,.6,vi,-4.6,8.35,vr);for(let _ of[-1,1])b(h,.07,.44,.3,-8.4+_,.22,-12,0,0,!0);b(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let k=new Br(1,1,1);for(let[_,L]of Y){let P=new Qe(ee(L),_);P.receiveShadow=!0,n.add(P)}let R=new Map,O=new fi;for(let _ of M.values()){let L=_.mat.userData,P=_.mat.isMeshBasicMaterial?"luci":L.kind+"/"+_.cast;R.has(P)||R.set(P,{cast:_.cast,kind:L.kind,luci:P==="luci",L:[]}),R.get(P).L.push(_)}for(let _ of R.values()){let L=_.L.reduce((ce,pe)=>ce+pe.list.length,0),P=k.clone(),G=new Float32Array(L*3),V=new pr(P,_.luci?O:r(new bt,_.kind,null,0,!0),L),W=0;for(let{mat:ce,list:pe}of _.L)for(let ve of pe)V.setMatrixAt(W,ve),V.setColorAt(W,ce.color),G.set([ce.roughness||0,ce.metalness||0,ce.userData.cls||0],W*3),W++;_.luci||P.setAttribute("aS",new dr(G,3)),V.receiveShadow=!0,V.castShadow=_.cast,V.computeBoundingSphere(),n.add(V)}let C=[];for(let{list:_}of M.values())C.push(..._);let I=(_,L,P,G,V,W,ce=0)=>C.push(new Ie().compose(new D(G,V,W),new ct().setFromEuler(new En(0,0,ce)),new D(_,L,P)));for(let _ of X){let L=new D().setFromMatrixPosition(_);I(.4,.05,.42,L.x-.03,L.y+.245,L.z),I(.05,.32,.42,L.x+.215,L.y+.43,L.z)}I(.6,.42,.82,-8.6,.7,-7.2),I(...q),I(2*ke+1,.4,vi+1,0,-.2,vr);for(let _ of[-1,1])I(ke+.6,.3,vi+1,_*ke/2,9.53,vr,-_*.13);return i.field.value=Gx(C),{set vicino(_){ie.geometry=_?j:J},set fine(_){i.fine.value=_?1:0},set zone(_){i.zone.value=_,O.color.setScalar(1-.93*_)}}}var Dg={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona"},ru=-3.75,Lg=1.72,Pg=12,Ig="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function Wx(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=c=>(c+9.6)*a,o=c=>(c+15)*a,l=n(i,r,c=>{c.fillStyle="#000",c.fillRect(0,0,i,r),c.globalCompositeOperation="lighter",c.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),f=30+t()*190,m=c.createRadialGradient(u,d,0,u,d,f),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),c.fillStyle=m,c.fillRect(u-f,d-f,2*f,2*f)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,f=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,p=.05+t()*.38,g=(t()-.5)*.28;c.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,c.lineWidth=.8+t()*2.4,c.beginPath(),c.moveTo(s(m),o(f)),c.quadraticCurveTo(s(m+Math.cos(v)*p/2-Math.sin(v)*g),o(f+Math.sin(v)*p/2+Math.cos(v)*g),s(m+Math.cos(v)*p),o(f+Math.sin(v)*p)),c.stroke()}},!1);return l.flipY=!1,l}function Ug(n,e){let t=new bn;t.visible=!1,n.add(t);let i=(p=[90,90,90,255])=>{let g=new mi(new Uint8Array(p),1,1);return g.needsUpdate=!0,g},r=(()=>{let p=new mi(new Float32Array(4).fill(1),1,1,fn,Zn);return p.needsUpdate=!0,p})(),a={pano:{value:i()},zone:{value:0},half_:{value:new ye(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:Wx(e)},lo:{value:new D(-30,0,-40)},hi:{value:new D(30,14,32)},wood:{value:0},feet:{value:ei.feet},him:{value:ei.him},balls:{value:ei.ball},...Aa},s="mix(1.,.10,zone)",o=new sn({uniforms:a,side:zt,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano;uniform vec2 half_;uniform float zone;${Ig}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${ru.toFixed(2)}))<half_.y)discard;
    gl_FragColor=vec4(hdr(texture2D(pano,vUv).rgb)*${s},1.);}`}),l=new bt({roughness:1});l.onBeforeCompile=p=>{Object.assign(p.uniforms,a,gi),p.vertexShader=`varying vec3 vW;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),p.fragmentShader=`varying vec3 vW;${ls}uniform sampler2D pano,irr,paint,wear;uniform vec2 half_;uniform float wood,zone,vmax,span,netOn;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${Ig}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${Lg},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${ru.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
  `+p.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Wp).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${ru.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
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
    reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=hall(vW,rr,mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g)*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;}`)},l.customProgramCacheKey=()=>"campo";let c=new Qe(new Qt(1,1),l);c.rotation.x=-Math.PI/2,c.position.z=ru,c.receiveShadow=!0,t.add(c);let h=Array.from({length:Pg},()=>{let p=new Qe(new mt,o);return p.geometry.setAttribute("position",new ze([0,0,-5,.1,0,-5,0,.1,-5],3)),p.geometry.setAttribute("uv",new ze([0,0,0,0,0,0],2)),t.add(p),p});function u(p){let g=Math.min(144,4096/(2*p.FZ)),y=Math.round(2*p.FX*g),x=Math.round(2*p.FZ*g),M=5,E=()=>(M=M*16807%2147483647)/2147483647,w=e(y,x,A=>{let b=.0715*g;for(let re=0,q=0;re<y;re+=b,q++)for(let X=-E()*.5*g;X<x;){let Z=(.38+E()*.16)*g,j=E();A.fillStyle=`hsl(${29+E()*5},${29+E()*8}%,${j<.1?56+E()*4:j>.88?72+E()*3:63+E()*6}%)`,A.fillRect(re,X,b+.6,Z+.6);for(let J=0;J<4;J++)A.fillStyle=`rgba(${E()<.6?"120,78,40":"255,236,205"},${.04+E()*.08})`,A.fillRect(re+E()*b,X,1,Z);A.fillStyle="rgba(74,44,20,.34)",A.fillRect(re,X,b,.8),A.fillStyle="rgba(74,44,20,.22)",A.fillRect(re,X,.7,Z),X+=Z}let U=re=>(re+p.FX)*g,z=re=>(re+p.FZ)*g,H=(re,q,...X)=>{A.strokeStyle=re,A.lineWidth=q*g,A.beginPath(),X.forEach(([Z,j],J)=>J?A.lineTo(U(Z),z(j)):A.moveTo(U(Z),z(j))),A.stroke()},Y=(re,q,X,Z,j,J,ie)=>{A.strokeStyle=re,A.lineWidth=q*g,A.beginPath(),A.arc(U(X),z(Z),j*g,J,ie),A.stroke()},te="rgba(95,112,128,.38)",ee="rgba(100,140,178,.55)",ne="#eeece4",ae="#b02a33";for(let re of[-1.9,1.9])H(te,.035,[re,-7.5],[re,7.5]);H(ee,.05,[-1,6.4],[-1,-3.2]),H(ee,.05,[1.1,5.9],[1.1,-3.8]),H(te,.035,[-4.5,5.4],[4.4,5.4]),H(te,.035,[-4.5,-5.4],[4.4,-5.4]),H(ne,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),H(ne,.05,[-7.25,0],[7.25,0]),Y(ne,.05,0,0,1.8,0,7);for(let re of[-1,1]){let q=re*12.65,X=re*(12.65-5.8);H(ne,.05,[-2.45,q],[-2.45,X],[2.45,X],[2.45,q]),Y(ne,.05,0,X,1.8,re>0?Math.PI:0,re>0?2*Math.PI:Math.PI);let Z=re*(12.65-1.575),j=6.75,J=Math.acos(6.6/6.75);H(ne,.05,[-6.6,q],[-6.6,Z-re*6.75*Math.sin(J)]),H(ne,.05,[6.6,q],[6.6,Z-re*6.75*Math.sin(J)]),re>0?Y(ne,.05,0,Z,j,Math.PI+J,2*Math.PI-J):Y(ne,.05,0,Z,j,J,Math.PI-J),Y(ne,.05,0,Z,1.25,re>0?Math.PI:0,re>0?2*Math.PI:Math.PI);for(let ie of[-1,1]){for(let S of[1.75,2.95,3.8,4.65])H(ne,.05,[ie*2.45,re*(12.65-S)],[ie*2.6,re*(12.65-S)]);A.fillStyle=ne;let oe=ie>0?2.45:-2.61,le=re>0?12.65-2.6:-12.65+2.2;A.fillRect(U(oe),z(le),.16*g,.4*g),H(ne,.05,[ie*7.25,re*4.3],[ie*7.4,re*4.3])}}H(ae,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let re of[-1,1]){H(ae,.055,[-4.5,re*3],[4.5,re*3]);for(let q of[-1,1])for(let X=0;X<5;X++)H(ae,.055,[q*(4.7+X*.35),re*3],[q*(4.85+X*.35),re*3])}});return w.flipY=!1,w.anisotropy=16,w}function d(p){if(p.floor==="wood")return u(p);let g=Math.min(100,4096/(2*p.FZ)),y=Math.round(2*p.FX*g),x=Math.round(2*p.FZ*g),M=e(y,x,E=>{let w=(z,H,Y,te,ee)=>{E.fillStyle=z,E.fillRect((H+p.FX)*g,(Y+p.FZ)*g,te*g,ee*g)};w(p.out,-p.FX,-p.FZ,2*p.FX,2*p.FZ),p.tri?p.tri.forEach((z,H)=>w(z,-4.5+H*3,-9,3.01,18)):w(p.inn,-4.5,-9,9,18);let A=.05,b="#f6f6f2";for(let z of[-1,1]){w(b,z*4.5-(z>0?A:0),-9,A,18),w(b,-4.5,z*9-(z>0?A:0),9,A),w(b,-4.5,z*3-(z>0?0:A),9,A);for(let H=0;H<5;H++)for(let Y of[-1,1])w(b,Y>0?4.7+H*.35:-4.85-H*.35,z*3-(z>0?0:A),.15,A)}w(b,-4.5,-A/2,9,A),E.textAlign="center",E.textBaseline="middle";let U=(z,H,Y,te,ee)=>{E.save(),E.translate((Y+p.FX)*g,(te+p.FZ)*g),E.rotate(ee),E.font=`italic 900 ${H*g}px "Sofia Extra",sans-serif`,E.fillStyle=p.ink,E.globalAlpha=.94,E.fillText(z,0,0),E.restore()};U(p.name,1.35,0,-(9+p.FZ)/2-.2,0),U(p.name,1.35,0,(9+p.FZ)/2+.2,Math.PI);for(let z of[-1,1])U("MIA!",1.5,z*(4.5+p.FX)/2+z*.35,-6.2,z*Math.PI/2),U("MIA!",1.5,z*(4.5+p.FX)/2+z*.35,6.2,z*Math.PI/2)});return M.flipY=!1,M.anisotropy=16,M}let f=null,m=matchMedia("(pointer:coarse)").matches,v={pano:a.pano,set walls(p){for(let g of h)g.visible=p},group:t,parts:[c,...h],get name(){return f},get cfg(){return v.c},async load(p,g){if(p===f)return v.c;let y=async X=>{let Z=await fetch(X);if(!Z.ok)throw new Error(X+" "+Z.status);return Z},[x,M]=await Promise.all([y(`./venues/${p}.bin?v=35`).then(X=>X.arrayBuffer()),y(`./venues/${p}.webp?v=35`).then(X=>X.blob())]),E=new DataView(x).getUint32(0,!0),w=JSON.parse(new TextDecoder().decode(new Uint8Array(x,4,E))),{gw:A,gh:b}=w,U=A*(b+1),z=new Uint16Array(x,4+E,U),H=new Float32Array(x.slice(4+E+2*(U+U%2))),Y=await createImageBitmap(M,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),te=Math.min(g.capabilities.maxTextureSize,m?4096:8192);if(Y.width>te){let X=Y;Y=await createImageBitmap(X,{resizeWidth:te,resizeHeight:Math.round(X.height*te/X.width),resizeQuality:"high"}),X.close()}let ee=Ta(new an(Y));ee.flipY=!1,ee.wrapS=Gn,ee.minFilter=Yi,ee.anisotropy=4,ee.generateMipmaps=!0,ee.needsUpdate=!0,g.initTexture(ee),a.pano.value.dispose(),a.pano.value=ee;let ne=new Float32Array(1024*4);for(let X=0;X<1024;X++)ne[X*4]=H[X*3],ne[X*4+1]=H[X*3+1],ne[X*4+2]=H[X*3+2],ne[X*4+3]=1;for(let X=0;X<16;X++)for(let Z=0;Z<128;Z++){let j=X*128+Z,J=(31-X)*128+Z,ie=ne[j];ne[j]=ne[J],ne[J]=ie}let ae=new Uint16Array(ne.length);for(let X=0;X<ne.length;X++)ae[X]=ao.toHalfFloat(Math.min(60,ne[X]));let re=new mi(ae,32,32,fn,Jn);re.minFilter=re.magFilter=An,re.needsUpdate=!0,a.irr.value.dispose(),a.irr.value=re,a.paint.value.dispose(),a.paint.value=Ta(d(w)),g.initTexture(a.paint.value),a.half_.value.set(w.FX,w.FZ),a.wood.value=w.floor==="wood"?1:0,a.span.value=w.span,a.vmax.value=w.vmax,a.lo.value.fromArray(w.box),a.hi.value.fromArray(w.box,3),c.scale.set(2*w.FX,2*w.FZ,1);let q=A/Pg;return h.forEach((X,Z)=>{let j=q+1,J=new Float32Array(j*(b+1)*3),ie=new Float32Array(j*(b+1)*2),oe=new Uint16Array(q*b*6),le=0,S=0,T=0;for(let k=0;k<=b;k++)for(let R=0;R<j;R++){let O=(Z*q+R)/A,C=k/b,I=(.5-C*w.vmax)*Math.PI,_=(O-.5)*2*Math.PI,L=z[k*A+(Z*q+R)%A]/900,P=Math.cos(I);J[le++]=Math.sin(_)*P*L,J[le++]=Lg+Math.sin(I)*L,J[le++]=-Math.cos(_)*P*L,ie[S++]=O,ie[S++]=C}for(let k=0;k<b;k++)for(let R=0;R<q;R++){let O=k*j+R;oe[T++]=O,oe[T++]=O+j,oe[T++]=O+1,oe[T++]=O+1,oe[T++]=O+j,oe[T++]=O+j+1}X.geometry.dispose();let N=new mt;N.setAttribute("position",new it(J,3)),N.setAttribute("uv",new it(ie,2)),N.setIndex(new it(oe,1)),N.computeBoundingSphere(),X.geometry=N}),f=p,v.c=w,w},set zone(p){a.zone.value=p}};return v}var qx=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},xr=-3.75,Hn=1/450,go=1,Ul=1.68,Xx=.62,Ng=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Fg(n,e){let t=new bn;t.visible=!1,n.add(t);let r={mats:{value:(()=>{let q=new mi(new Float32Array(768),64,3,fn,Zn);return q.needsUpdate=!0,q})()},pano:e,vmax:{value:.625},half_:{value:new ye(9,15)},...Aa,...gi},a={map:{value:new mi(new Uint8Array([200,200,200,255]),1,1)}};a.map.value.needsUpdate=!0;let s=new sn({uniforms:r,side:zt,vertexShader:`attribute vec3 la,lb;attribute float mi;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vec4 w=vec4(position*${(32767*Hn).toFixed(6)},1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano;uniform vec2 half_;uniform float vmax;${Ng}${ls}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z+3.75)<half_.y)discard;
    vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;
    vec3 E=hdr(gl_FrontFacing?vA:vB);float d=length(cameraPosition-vW),k=vM.z;if(relief>.0)E*=rilievo(vW,N,int(vK+.5),d);
    float n=v3(vW*.7)*.5+v3(vW*2.3)*.3+v3(vW*9.)*.2*exp(-d*.08)+.1*(1.-exp(-d*.08));
    vec3 c=vC.rgb*(1.+(n-.5)*(1.3*k+.04));
    // riflesso della sala, tanto pi\xF9 sfocato quanto pi\xF9 ruvida \xE8 la superficie
    vec3 r=reflect(-V,N);vec2 uv=vec2(atan(r.x,-r.z)/6.28318+.5,(.5-asin(clamp(r.y,-1.,1.))/3.14159)/vmax);float ro=vM.x,F=mix(.035+.75*pow(1.-max(0.,dot(N,V)),5.)*(1.-ro),1.,vM.y)*(1.-.75*ro*(1.-vM.y));
    vec3 S=min(hdr(textureLod(pano,vec2(uv.x,min(uv.y,.98)),3.+6.*ro).rgb),vec3(3.))*mix(vec3(1.),vC.rgb,vM.y);
    vec3 K=c*E*(1.-vM.y*.7)+S*F*smoothstep(0.,.25,dot(E,vec3(.33)))+vE.rgb*vM.w;float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,1.);}`}),o=new sn({uniforms:a,side:zt,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),l=new sn({uniforms:gi,side:zt,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vT,vW,vP;${ls} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=normalize(LUX-vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   vec3 K=vT*.88*R*(.42+.62*up)*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),c={map:{value:a.map.value}},h=new sn({uniforms:c,side:ui,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;${Ng} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.),1.);}`}),u=q=>{let X=new Qe(new Ui(1,32,20),q);return X.frustumCulled=!1,X.renderOrder=-5,X},d=(q,X)=>{let Z=new mt;Z.setAttribute("position",new ze([0,0,-5,.1,0,-5,0,.1,-5],3)),Z.setAttribute("uv",new ze([0,0,0,0,0,0],2));for(let j of["la","lb"])Z.setAttribute(j,new ze([0,0,0,0,0,0,0,0,0],3));return Z.setAttribute("mi",new ze([0,0,0],1)),X&&Z.setAttribute("tint",new dr(new Float32Array(3),3)),X?new pr(Z,q,1):new Qe(Z,q)},f=[d(s),d(o),d(l,1),u(h)];t.add(...f);let m=null,v=null,p=null,g=9,y=15,x=null,M=null,E=(q,X)=>(Math.floor(q/go)+200)*1e3+Math.floor(X/go)+400,w=[new D,new D,new D],A=new ji(...w),b=new zr,U=new D,z=q=>{for(let X=0;X<3;X++){let Z=M[q*3+X]*3;w[X].set(x[Z]*Hn,x[Z+1]*Hn,x[Z+2]*Hn)}},H=!1,Y=(q,X)=>{if(X<-20||X>4||q<6.95)return 0;for(let Z=3;Z>=0;Z--)if(q>10.45-.45-(3-Z)*.9)return .42*(Z+1);return q>7.3?.42:0};function te(q,X,Z,j=Xx){if(H)return Y(q,X);let J=Math.abs(q)<g&&Math.abs(X-xr)<y&&Z+j>=0?0:-1e9,ie=m.get(E(q,X));if(ie)for(let oe of ie){z(oe);let[le,S,T]=w,N=(S.z-T.z)*(le.x-T.x)+(T.x-S.x)*(le.z-T.z);if(Math.abs(N)<1e-6)continue;let k=((S.z-T.z)*(q-T.x)+(T.x-S.x)*(X-T.z))/N,R=((T.z-le.z)*(q-T.x)+(le.x-T.x)*(X-T.z))/N;if(k<-.002||R<-.002||k+R>1.002)continue;let O=k*le.y+R*S.y+(1-k-R)*T.y;O<=Z+j&&O>J&&(J=O)}return J}function ee(q,X,Z,j,J){if(H)return Math.abs(Z)>10.55||j<-21.4||j>10.6?!0:j>-20.2&&j<4.2&&q<7.42!=Z<7.42||q>7.42&&(j<-19.8||j>3.8);let ie=Math.hypot(Z-q,j-X);if(ie<1e-6)return!1;let oe=(Z-q)/ie,le=(j-X)/ie,S=ie+.28,T=new Set;for(let N of[0,.5,1])for(let k of[-.2,.2]){let R=m.get(E(q+oe*S*N-le*k,X+le*S*N+oe*k));if(R)for(let O of R)T.add(O)}for(let N of T){z(N);for(let k of[.7,1.15,1.6]){b.origin.set(q,J+k,X),b.direction.set(oe,0,le);let R=b.intersectTriangle(w[0],w[1],w[2],!1,U);if(R&&R.distanceTo(b.origin)<S)return!0}}return!1}let ne=new D,ae={group:t,get parts(){return f},pos:ne,yaw:0,pitch:0,spots:[],on:!1,bob:0,gym(){H=!0,t.visible=!1,ae.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},free(q){if(!(!p||p===q)){for(let X of f)t.remove(X),X.geometry.dispose(),X.dispose?.();f=[],a.map.value.dispose(),c.map.value.dispose(),m=v=x=M=null,p=null,ae.spots=[]}},async load(q,X){if(H=!1,p===q)return;let[Z,j]=await Promise.all([fetch(`./venues/${q}_v.bin.gz?v=35`).then(qx),fetch(`./venues/${q}_c.webp?v=35`).then(I=>{if(!I.ok)throw new Error(q);return I.blob()}).then(I=>createImageBitmap(I))]),J=new DataView(Z).getUint32(0,!0),ie=JSON.parse(new TextDecoder().decode(new Uint8Array(Z,4,J))),oe=4+J,le=(I,_)=>{let L=new I(Z,oe,_);return oe+=L.byteLength,oe+=(4-oe%4)%4,L};M=le(Uint32Array,ie.nf*3),x=le(Int16Array,ie.nv*3);let S=le(Uint8Array,ie.nv*3),T=le(Uint8Array,ie.nv*3),N=le(Uint8Array,ie.nv),k=new Float32Array(768);ie.mats.forEach((I,_)=>{k.set([...I.c,I.a],_*4),k.set([I.r,I.m,I.n,Math.min(14,I.e)],(64+_)*4),k.set([...I.ec,I.t||0],(128+_)*4)}),r.mats.value.image.data.set(k),r.mats.value.needsUpdate=!0;for(let I of f)t.remove(I),I.geometry.dispose(),I.dispose?.();f=[];let R=14,O=new Map;for(let I=0;I<ie.nf;I++){let _=M[I*3]*3,L=(Math.floor(x[_]*Hn/R)+9)*100+Math.floor((x[_+2]*Hn-xr)/R)+9,P=O.get(L);P||O.set(L,P=[]),P.push(M[I*3],M[I*3+1],M[I*3+2])}let C={position:new it(x,3,!0),la:new it(S,3,!0),lb:new it(T,3,!0),mi:new it(N,1)};for(let I of O.values()){let _=new mt;for(let G in C)_.setAttribute(G,C[G]);_.setIndex(new it(new Uint32Array(I),1));let L=new hi;for(let G of I)L.expandByPoint(w[0].set(x[G*3]*Hn,x[G*3+1]*Hn,x[G*3+2]*Hn));_.boundingSphere=L.getBoundingSphere(new Nn);let P=new Qe(_,s);f.push(P)}if(ie.cards.length){let I=[],_=[],L=[],P=[];ie.cards.forEach((ce,pe)=>{I.push(...ce.p);let[ve,ue,Ae,Te]=ce.u,be=8e-4;_.push(ve+be,ue+Te-be,ve+Ae-be,ue+Te-be,ve+Ae-be,ue+be,ve+be,ue+be);for(let We=0;We<4;We++)L.push(...ce.l);let Ne=pe*4;P.push(Ne,Ne+1,Ne+2,Ne,Ne+2,Ne+3)});let G=new mt;G.setAttribute("position",new ze(I,3)),G.setAttribute("uv",new ze(_,2)),G.setAttribute("la",new ze(L,3)),G.setIndex(P);let V=Ta(new an(j));V.flipY=!1,V.colorSpace=ln,V.anisotropy=8,V.needsUpdate=!0,a.map.value.dispose(),a.map.value=V;let W=new Qe(G,o);W.frustumCulled=!1,f.push(W)}if(ie.sky){let I=await fetch(`./venues/${q}_s.webp?v=35`).then(L=>{if(!L.ok)throw new Error(q);return L.blob()}).then(L=>createImageBitmap(L,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),_=Ta(new an(I));_.flipY=!1,_.wrapS=Gn,_.minFilter=_.magFilter=An,_.generateMipmaps=!1,_.needsUpdate=!0,c.map.value.dispose(),c.map.value=_,X.initTexture(_),f.push(u(h))}if(v=null,ie.ni){let I=le(Int16Array,ie.ni*3),_=le(Uint16Array,ie.ni),L=le(Uint8Array,ie.ni*3),P=le(Uint8Array,ie.ni),G=new Map,V=new Ie;if(ie.ni>2e3&&!ie.sky){v=new Map;for(let W=0;W<ie.ni;W++){let ce=E(I[W*3]*Hn,I[W*3+2]*Hn),pe=v.get(ce);pe||v.set(ce,pe=[]),pe.push(I[W*3+1]*Hn)}}for(let W=0;W<ie.ni;W++){let ce=P[W]+":"+Math.floor(I[W*3]*Hn/R)+":"+Math.floor(I[W*3+2]*Hn/R),pe=G.get(ce);pe||G.set(ce,pe=[]),pe.push(W)}for(let W of G.values()){let ce=ie.pro[P[W[0]]],pe=new mt;pe.setAttribute("position",new ze(ce.v.flat(),3)),pe.setIndex(ce.f.flat());let ve=new pr(pe,l,W.length),ue=new Float32Array(W.length*3),Ae=Te=>{let be=(Te/255)**2;return be/Math.max(.0045,1-be)};W.forEach((Te,be)=>{V.makeRotationY(_[Te]/1e4-Math.PI).setPosition(I[Te*3]*Hn,I[Te*3+1]*Hn,I[Te*3+2]*Hn),ve.setMatrixAt(be,V);for(let Ne=0;Ne<3;Ne++)ue[be*3+Ne]=Ae(L[Te*3+Ne])*ce.mat.c[Ne]}),pe.setAttribute("tint",new dr(ue,3)),ve.computeBoundingSphere(),f.push(ve)}}t.add(...f),m=new Map;for(let I=0;I<ie.nf;I++){z(I);let _=Math.min(w[0].x,w[1].x,w[2].x),L=Math.max(w[0].x,w[1].x,w[2].x),P=Math.min(w[0].z,w[1].z,w[2].z),G=Math.max(w[0].z,w[1].z,w[2].z);if(!(Math.min(w[0].y,w[1].y,w[2].y)>24))for(let V=Math.floor(_/go);V<=Math.floor(L/go);V++)for(let W=Math.floor(P/go);W<=Math.floor(G/go);W++){let ce=(V+200)*1e3+W+400,pe=m.get(ce);pe||m.set(ce,pe=[]),pe.push(I)}}p=q},place(q){g=q.FX-.25,y=q.FZ-.25,r.half_.value.set(q.FX,q.FZ),r.vmax.value=q.vmax;let X=(N,k,R)=>{let O=0;for(let[C,I]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])te(N+C,k+I,R)>R-.8&&O++;return O>=3},Z=(N,k,R)=>{let O=1e9,C=m.get(E(N,k));if(C)for(let I of C){z(I);let[_,L,P]=w,G=(L.z-P.z)*(_.x-P.x)+(P.x-L.x)*(_.z-P.z);if(Math.abs(G)<1e-6)continue;let V=((L.z-P.z)*(N-P.x)+(P.x-L.x)*(k-P.z))/G,W=((P.z-_.z)*(N-P.x)+(_.x-P.x)*(k-P.z))/G;if(V<0||W<0||V+W>1)continue;let ce=V*_.y+W*L.y+(1-V-W)*P.y;ce>R&&ce<O&&(O=ce)}return O},j=new D,J=new D,ie=(N,k,R,O,C,I)=>{j.set(N,k,R),J.set(O-N,C-k,I-R);let _=J.length();J.divideScalar(_);let L=new Set;for(let P=0;P<_;P+=.45){let G=m.get(E(N+J.x*P,R+J.z*P));if(G)for(let V of G){if(L.has(V))continue;L.add(V),z(V),b.origin.copy(j),b.direction.copy(J);let W=b.intersectTriangle(w[0],w[1],w[2],!1,U);if(W&&W.distanceTo(j)<_-.3)return!1}}return!0},oe=[];for(let N=0;N<48;N++){let k=N/48*6.2832,R=Math.sin(k),O=Math.cos(k);for(let C=5;C<66;C+=.4){let I=R*C,_=xr+O*C;if(Math.abs(I)<g+.8&&Math.abs(_-xr)<y+.8)continue;let L=te(I,_,30,0);for(let P=0;P<8&&L>-1;P++){if(L<20&&(!v||[0,1,-1].some(G=>[0,1,-1].some(V=>v.get(E(I+G,_+V))?.some(W=>Math.abs(W-L)<.75))))&&Z(I,_,L+.25)>L+2&&X(I,_,L)&&ie(I,L+Ul,_,0,1.2,xr)&&ie(I,L+Ul,_,2.5,1.2,xr+5)&&ie(I,L+Ul,_,-2.5,1.2,xr-5)){oe.push({p:[I,L,_],w:k,r:C});break}L=te(I,_,L-.9,0)}}}let le=N=>Math.abs(Math.sin(N.w)),S=(N,k)=>{let R=oe.filter(O=>O.p[1]>.9&&!T.some(C=>Math.hypot(C.p[0]-O.p[0],C.p[2]-O.p[2])<4)).sort((O,C)=>k(C)-k(O));R.length&&T.push({name:N,p:R[0].p})},T=[{name:"Campo",p:[0,0,xr+6]}];S("Tribuna",N=>le(N)*8-Math.abs(N.p[1]-3.2)),S("In alto",N=>N.p[1]+le(N)*1.5-Math.abs(N.p[2]-xr)*.12),S("Curva",N=>-le(N)*8+Math.min(N.p[1],6)*.4),S("Di fronte",N=>N.p[0]*-Math.sign(T[1]?.p[0]||1)*.3-Math.abs(N.p[1]-4)),ae.spots=T,ae.count=oe.length},go(q){let X=ae.spots[q];if(!X)return;ne.set(X.p[0],X.p[1],X.p[2]);let Z=-ne.x,j=xr-ne.z;ae.yaw=q?Math.atan2(-Z,-j):0,ae.pitch=q?-Math.atan2(ne.y+Ul-.5,Math.hypot(Z,j))*.75:.06,re=ne.y},update(q,X,Z,j){let J=Math.hypot(X,Z),ie=(j?5.2:2.7)*Math.min(1,J),oe=0;if(J>.05){let le=Math.sin(ae.yaw),S=Math.cos(ae.yaw),T=(X*S-Z*le)/J,N=(-X*le-Z*S)/J,k=ie*q;for(let[R,O]of[[T,N],[T,0],[0,N]]){let C=ne.x+R*k,I=ne.z+O*k;if(Math.hypot(R,O)<.05||ee(ne.x,ne.z,C,I,ne.y))continue;let _=te(C,I,ne.y);if(!(_<ne.y-.75)){ne.set(C,_,I),oe=k*Math.hypot(R,O);break}}}return re+=(ne.y-re)*(1-Math.exp(-q*11)),ae.bob+=oe,oe},eye(q){return q.set(ne.x,re+Ul+Math.sin(ae.bob*4.6)*.012,ne.z)}},re=0;return ae}var Bg=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],jx=Object.fromEntries(Bg.map(n=>[n,fetch(`./snd/${n}.wav?v=35`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Ze=null,Ji,ou,vo,Og={},Fl=0,zl=null,au=null,kg=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function Vg(n){let e=Ze.sampleRate,t=n?kg(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Ze.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let p=v/i;o+=(Math.random()*2-1-o)*(.55-.45*p),s[v]=o*(1-p)**3.2}continue}let[l,c,h,u,d]=n,f=2*(c-1.7)/343;for(let v=0;v<i;v++){let p=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-p*2.6/t)),!(p<(d?.09:f))&&(s[v]=o*Math.exp(-6.9*p/t)*(d?.1:.5)*Math.min(1,(p-(d?.09:f))*30+.15))}let m=(v,p,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=p*(1+(a?1:-1)*g*.35),M=Math.round(e*(.004+v*12e-5)),E=0;for(let w=0;w<M&&y+w<i;w++)E+=(Math.random()*2-1-E)*Math.max(.12,.6-v*.004),s[y+w]+=E*x*(1-w/M)};d||m(2*(c-1.7),1.5,0),m(l*.94,d?.9:1.1,-1),m(l*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(l*1.35,.5,.6):(m(2*l,.45,1),m(2*Math.hypot(l/2,c),.7,-.6))}return r}var lu=!0,jp=.8,Bl=null,yo=null,Ol=!1;var Yp=!1,su=()=>lu&&Yp&&!Ol?.1:0,qp=(n,e=.1)=>vo?.gain.setTargetAtTime(n,Ze.currentTime,e),Rt={get on(){return lu},set on(n){lu=n,qp(su())},get room(){return vo?vo.gain.value:null},get state(){return Ze?.state},set live(n){Yp=n,Ze&&(n&&Ze.resume().catch(()=>{}),qp(su(),n?.4:.18))},sleep(){Ze?.suspend()},get vol(){return jp},set vol(n){jp=n,Bl?.gain.setTargetAtTime(n/.8,Ze.currentTime,.03)},set space(n){zl=n,Fl=n?n[4]?.7:.5:0,!(!Ze||!yo)&&(au.buffer=Vg(n),Ol||yo.gain.setTargetAtTime(Fl,Ze.currentTime,.1))},get space(){return zl&&{size:zl,rt:kg(zl)}},set zone(n){Ol!==n&&(Ol=n,!(!Ze||!Ji)&&(qp(su(),n?.5:.25),yo.gain.setTargetAtTime(n?Math.max(.55,Fl*1.35):Fl,Ze.currentTime,.2)))}},Yx=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{Ze?Yp&&Ze.state!=="running"&&Ze.resume().catch(()=>{}):xo()},{capture:!0,passive:!0});function xo(){Yx();try{Ze=Ze||new AudioContext,Ze.resume().catch(()=>{})}catch{return}if(Ji)return;let n=Ze.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,Bl=Ze.createGain(),Bl.gain.value=jp/.8,n.connect(Bl).connect(Ze.destination),Ji=Ze.createGain(),Ji.connect(n),ou=Ze.createBuffer(1,Ze.sampleRate,Ze.sampleRate);let e=ou.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;au=Ze.createConvolver(),au.buffer=Vg(zl),yo=Ze.createGain(),yo.gain.value=Ol?.55:Fl,Ji.connect(yo).connect(au).connect(n);for(let t of Bg)jx[t].then(i=>i&&Ze.decodeAudioData(i.slice(0))).then(i=>{if(i&&(Og[t]=i,t==="room")){let r=Ze.createBufferSource();vo=Ze.createGain(),vo.gain.value=su(),r.buffer=i,r.loop=!0,r.connect(vo).connect(Bl),r.start()}}).catch(()=>{})}var Xr=()=>Ze&&Ji&&lu;function hs(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=Og[n];if(!s)return!1;let o=Ze.createBufferSource(),l=Ze.createGain(),c=Ze.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=Ze.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(Ji),o.start(),!0}function Nl(n,e,t,i){let r=Ze.currentTime,a=Ze.createOscillator(),s=Ze.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(Ji),a.start(r),a.stop(r+i+.05)}function Xp(n,e,t,i){let r=Ze.currentTime,a=Ze.createBufferSource(),s=Ze.createBiquadFilter(),o=Ze.createGain();a.buffer=ou,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(Ji),a.start(r),a.stop(r+i+.1)}function zg(n){let e=Ze.currentTime,t=Ze.createBufferSource(),i=Ze.createBiquadFilter(),r=Ze.createGain();t.buffer=ou,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(Ji),t.start(e),t.stop(e+.5)}var Gt={hit(n,e,t){if(!Xr())return;if(!t){hs(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e),{cut:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)hs("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&hs(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&hs(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?Nl(120,38,.42*h*h,.12+.16*h):n==="dig"&&Nl(100,40,.32*h*h,.22),n!=="set"&&e>.55&&zg((e-.55)*(n==="spike"?.6:.34))},bounce(n){Xr()&&hs("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e){Xr()&&(Nl(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&hs("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5}))},note(n,e=.07){if(!Xr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Ze.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=Ze.createOscillator(),h=Ze.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(Ji),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){Xr()&&(Nl(62,40,.3,.16),setTimeout(()=>Xr()&&Nl(54,38,.2,.16),190))},net(n){Xr()&&(Xp(1400,380,.3*n,.05),zg(.26*n),hs("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){Xr()&&Xp(500,1200,.12,.12)},rush(n){Xr()&&Xp(260,1500,.17,n)}};var yi={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},_o=[{name:"Pepper",k:1,sub:"A coppie senza rete: attacco, difesa, alzata"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],$x={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},Gg={A:"Attacco",E:"Alzata",D:"Difesa"},Zp=6,Ht={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${Gg[n]} positiva al ${e}% (min. ${t})`,v:i=>Ca(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Ca(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>Ca(t,"A")>=e?qg(t,"A"):0,n})},on=[{name:"Under 17",goals:[Ht.rally(6),Ht.att(3),Ht.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[Ht.rally(12),Ht.shot("roll",2,"roll shot"),Ht.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[Ht.rally(15),Ht.shot("topspin",3,"topspin"),Ht.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[Ht.shot("cut",3,"diagonali strette"),Ht.combo("Cambio di ritmo",2),Ht.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[Ht.zone(1),Ht.combo("Repertorio completo",1),Ht.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[Ht.hard(5,48),Ht.combo("Giro perfetto",3),Ht.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[Ht.zone(12),Ht.eff(60,10),Ht.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[Ht.combo("Contrattacco",5),Ht.rally(50),Ht.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[Ht.zone(24),Ht.hard(10,56),Ht.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],Hg=n=>n/(on.length-1);function Wg(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Ca=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),qg=(n,e)=>{let t=Ca(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},$p=()=>({"#":0,"+":0,"-":0,"=":0}),hu=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:_o[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:$p(),E:$p(),D:$p()},prev:null}),kl=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function Xg(n,e){let t=kl(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=$x[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=yi[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:yi[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=Zp&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=kl(n),i}function jg(n){n.kills++;let e=kl(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Yg(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function $g(n){let e=["A","E","D"].reduce((c,h)=>c+Ca(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:Gg[c],n:Ca(n,c),h:n.tot[c]["#"],pos:Ca(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/Ca(n,c)):0,err:n.tot[c]["="],eff:qg(n,c)}))}}var Jp=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",cu=n=>n>=100?3:n>=30?2:n>=8?1:0,Zg=[8,30,100],Jg="vp-carriera",Zx=()=>({cat:0,sel:0,goals:on.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function Kg(){let n=Zx();try{let e=JSON.parse(localStorage.getItem(Jg)||"null");e?n={...n,...e,goals:on.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function jr(n){try{localStorage.setItem(Jg,JSON.stringify(n))}catch{}}function Qg(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};on[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=cu(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],cu(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<on.length-1&&(n.cat++,n.sel=n.cat,t.promo=on[n.cat].name),jr(n),t}var Wn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var Jx="MIA!";var Kp="sites.smartlabdesign.it/mia",Q=n=>document.getElementById(n),Ti=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),us=(n,e,t)=>Math.max(e,Math.min(t,n)),ds={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},ev={"#":"g","+":"p","-":"m","=":"e"},Ra=matchMedia("(pointer:coarse)").matches,tv='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',Kx={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},Qx=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena"],nv=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena"],ps=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"All'ora blu",tag:"USA-URSS 1988, Europei 2023"},{name:"Beach volley",sub:"Sabbia, vento, due contro due",beach:1}].map(n=>n.id!=="palestra"&&Qx.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),iv=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),e_=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function rv({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:l,duel:c}){let h=Q("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),f=null,m=0,v=0,p=0,g=null,y=0,x="",M=()=>{p=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=p*4*d,h.style.width=h.style.height=p*4+"px"};M(),addEventListener("resize",M);function E(B,K,fe,he,xe=0){u.strokeStyle=fe;for(let[we,Me]of xe?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=he*(we===1?1:Me*xe),u.lineWidth=K*we,u.beginPath(),u.arc(0,0,B,0,6.2832),u.stroke();u.globalAlpha=1}let w=0;function A(B,K){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,p*4,p*4);let fe=!1,he=p*.5;if(B){fe=!0,h.style.transform=`translate(${B.x-p*2}px,${B.y-p*2}px)`,u.translate(p*2,p*2);let xe=B.left,we=Math.abs(xe)<=B.win,Me=we?1:xe>0?us(1-(xe-B.win)/.34,0,1)**1.6*.75:0,Be=!we&&xe<0,Ct=(Ut,Vt,kn)=>Math.round(Ut+(Vt-Ut)*kn),st=Be?ds["-"]:`rgb(${Ct(255,61,Me)},255,${Ct(255,160,Me)})`,Jt=1+Math.max(0,xe)*2.2-(xe<0?Math.min(.12,-xe):0);if(we){let Ut=1-Math.abs(xe)/B.win*.45,Vt=u.createRadialGradient(0,0,0,0,0,he*1.7);Vt.addColorStop(0,"rgba(61,255,160,0)"),Vt.addColorStop(.4,`rgba(61,255,160,${.05*Ut})`),Vt.addColorStop(.6,`rgba(61,255,160,${.38*Ut})`),Vt.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=Vt,u.beginPath(),u.arc(0,0,he*1.7,0,6.2832),u.fill()}E(he,we?5:2,we?ds["#"]:"#fff",we?1:.62,we?1:.35),u.strokeStyle=we?ds["#"]:"#fff",u.lineWidth=we?6:3,u.lineCap="round";let kt=we?he*1.17:he*1.3-he*.1*Me;u.globalAlpha=we?1:.35+.5*Me;for(let Ut=0;Ut<4;Ut++){let Vt=Ut*1.5708+.7854;u.beginPath(),u.arc(0,0,kt,Vt-.2,Vt+.2),u.stroke()}u.globalAlpha=1,(Jt>1.01||Be)&&E(he*Jt,2.5+4*Me,st,us((.8-xe)*5,0,1),.5+.5*Me),we&&(fe="go")}if(g){g.t+=K;let xe=g.t/.42;xe>=1?g=null:B||(h.style.transform=`translate(${g.x-p*2}px,${g.y-p*2}px)`,u.translate(p*2,p*2),fe=!0,E(he*(1+.75*(1-(1-xe)**3)),7*(1-xe)+1,g.c,(1-xe)**1.5,g.g))}h.style.opacity=fe?1:0,w+=((fe==="go"?1:0)-w)*(1-Math.exp(-K*(fe==="go"?40:7))),Q("edge").style.opacity=w*.85,document.body.classList.toggle("now",fe==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-K*11)),Math.abs(v-m)<3&&(m=v),Q("pts").textContent=Ti(m)),y>0&&!re&&(y-=K)<=0&&Q("judge").classList.remove("on")}let b=(B,K)=>{B.classList.remove(K),B.offsetWidth,B.classList.add(K)};function U(){let B=kl(f);Q("mult").textContent="\xD7"+B,Q("mult").className=B>1?"up":"",Q("rally").textContent=f.rally,Q("left").innerHTML=[0,1,2].map(xe=>`<i class="${xe<f.balls?"":"off"}">${tv}</i>`).join(""),Q("left").setAttribute("aria-label",`Palloni rimasti: ${f.balls}`),Q("flow").style.setProperty("--k",f.zone?1:Math.min(1,f.hash/Zp));let K=on[f.cat].goals,fe=K.findIndex((xe,we)=>!n.goals[f.cat][we]&&xe.v(f)<xe.n),he=K[fe];Q("goal").hidden=!he,he&&(Q("gname").textContent=he.t,Q("gbar").style.transform=`scaleX(${us(he.v(f)/he.n,0,1)})`)}function z(B){let K=Q("strip"),fe=document.createElement("b");for(fe.className=ev[B[1]]+" in",fe.textContent=B,K.append(fe);K.children.length>(innerWidth<600?8:14);)K.firstChild.remove()}let H=document.title,Y=B=>B==="Avversario"?"Il tuo avversario":B,te=0;function ee(B,K){let fe=Q("dpres");fe.hidden=!1,[B.seat,1-B.seat].forEach((he,xe)=>{let we=fe.children[xe],Me=B.on[he],Be=Me&&B.ready[he];we.className=Be?"ok":Me?"on":"",we.children[1].textContent=K[xe],we.children[2].textContent=Be?he?"Ha accettato":"Pronto":Me?xe?he?"Sta per accettare":"Fuori dalla pagina":he?"Tocca a te":"Ti preparo il campo":he?"Non ancora arrivato":"Fuori dalla pagina"})}let ne=[],ae=["Tu","Avversario"],re="",q=null,X=B=>[ps.find(K=>K.id===B.place)?.name,_o[B.mode].name.toLowerCase(),B.tre?"tre tocchi":"un tocco a testa"].join(", ");function Z(){let{mine:B,his:K,names:fe}=q,he=(Me,Be)=>{let Ct=Me?+Be(Me):NaN;return Number.isFinite(Ct)?Ti(Math.max(0,Math.min(999,Ct))):"\u2013"},xe=[["Attacchi perfetti",Me=>Me.tot?.A?.["#"]],["Alzate perfette",Me=>Me.tot?.E?.["#"]],["Difese perfette",Me=>Me.tot?.D?.["#"]],["Errori",Me=>(Me.tot?.A?.["="]||0)+(Me.tot?.E?.["="]||0)+(Me.tot?.D?.["="]||0)],["Pi\xF9 forte, km/h",Me=>Me.top]];Q("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+xe.map(([Me,Be])=>`<tr><th>${Me}</th><td>${he(B,Be)}</td><td>${he(K,Be)}</td></tr>`).join("");let we=Q("erows").querySelectorAll("tr:first-child th");we[1].textContent=fe[0],we[2].textContent=fe[1]}function j(){Q("dmodi").innerHTML=_o.map((K,fe)=>`<button data-v="${fe}" aria-pressed="${n.mode===fe}">${K.name}</button>`).join(""),Q("dtocchi").innerHTML=[["1","Tre per parte","Difesa, alzata e attacco sono tuoi"],["0","Uno a testa","Un tocco tu, uno l'altro"]].map(([K,fe,he])=>`<button data-v="${K}" aria-pressed="${String(+!!n.tre)===K}"><b>${fe}</b><small>${he}</small></button>`).join(""),Q("dv").textContent=`Si gioca in ${ps.find(K=>K.id===n.place)?.name}, con ${iv.find(K=>K.id===n.ball)?.name}`;let B=(K,fe)=>K.parentNode.querySelectorAll("button").forEach(he=>he.setAttribute("aria-pressed",he===K));Q("dmodi").querySelectorAll("button").forEach(K=>K.onclick=async()=>{B(K),await o("mode",+K.dataset.v),Q("modes").querySelectorAll("button").forEach(fe=>fe.setAttribute("aria-pressed",+fe.dataset.id===n.mode)),c.change()}),Q("dtocchi").querySelectorAll("button").forEach(K=>K.onclick=()=>{B(K),n.tre=K.dataset.v==="1",c.change()})}let J="";async function ie(){if(Ra&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"Un amico"} ti sfida a MIA! Rispondi a questa palla:`,url:J});return}catch(B){if(B.name==="AbortError")return}try{await navigator.clipboard.writeText(J),Q("dok").textContent="Link copiato"}catch{Q("dlink").select()}}Q("davv").onclick=async()=>{let B="";try{B=await Notification.requestPermission()}catch{}Q("davv").hidden=!0,B==="granted"&&(Q("dn").textContent="Fatto: puoi cambiare scheda, ti avviso io quando accetta.")},Q("duel").onclick=()=>oe.duel({}),Q("dx").onclick=()=>c.leave(),Q("dnome").oninput=B=>{n.nome=B.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},Q("dok").onclick=()=>{let B=Q("sfida"),K=B.dataset.st;if(K==="arriva")B.dataset.st="pronto",Q("dok").disabled=!0,Q("dok").textContent="Preparo il campo\u2026",c.accept();else if(K==="scegli"){if(!c.can){Q("dn").textContent="Le sfide funzionano dal sito: "+Kp;return}B.dataset.st="attesa",J=c.open({}),Q("dlink").value=J,Q("dt").textContent="Invito pronto",Q("dok").textContent=Ra&&navigator.share?"Manda l'invito":"Copia il link",Q("dn").textContent="Preparo la stanza\u2026",Q("davv").hidden=Ra||window.Notification?.permission!=="default"}else K==="attesa"&&ie()};let oe={play(B){un(),document.body.classList.remove("vs"),f=B,m=v=0,Q("pts").textContent="0",Q("strip").innerHTML="",Q("rcat").textContent=on[B.cat].name,ne=on[B.cat].goals.map((K,fe)=>!!n.goals[B.cat][fe]),document.body.className="play"+(B.vs?" vs":"")+(Ra&&n.runs<3?" guide":""),oe.clear(),U()},cue(B,K=""){x!==B+K&&(x=B+K,Q("act").innerHTML=B?`${B}${K?` <span>${K}</span>`:""}`:"")},clear(){Q("judge").classList.remove("on"),y=0},say(B,K,fe,he=1.15){let xe=Q("judge");xe.style.setProperty("--c",ds[B]||"#fff"),xe.innerHTML=`<strong>${K}</strong><small>${fe}</small>`,b(xe,"on"),y=he},touch(B,K,fe){fe.skill==="A"&&document.body.classList.remove("guide"),U(),z(fe.skill+fe.grade),v=B.pts,b(Q("pts"),"hit");let he=fe.skill==="A"?yi[fe.shot].name:{E:"Alzata",D:"Difesa"}[fe.skill],xe=fe.clean?"pulita":fe.grade==="#"?"perfetta":fe.grade==="+"?fe.early?"in anticipo":"in ritardo":fe.early?"troppo presto":"troppo tardi",we=K.zoneOn?"In trance":K.tags.at(-1);oe.say(fe.grade,we&&!K.zoneOn?we:`${he} ${fe.grade}`,`+${Ti(K.pts)}${fe.kmh?` \xB7 ${fe.kmh} km/h`:""}${K.same&&!we?" \xB7 colpo gi\xE0 letto":fe.grade==="#"?fe.clean?" \xB7 palla pulita":"":` \xB7 ${xe}`}`,we?1.6:1.1),g={t:0,x:parseFloat(oe.x||innerWidth/2),y:parseFloat(oe.y||innerHeight/2),c:ds[fe.grade],g:fe.grade==="#"?1:.4},K.zoneOn&&(Q("zt").textContent="In trance",b(Q("zt"),"on")),document.body.classList.toggle("zone",!!B.zone),on[B.cat].goals.forEach((Me,Be)=>{!ne[Be]&&Me.v(B)>=Me.n&&!Me.t.includes("%")&&(ne[Be]=!0,Q("toast").innerHTML=`<b>Obiettivo centrato</b> ${Me.t}`,b(Q("toast"),"on"))})},point(B,K){U(),v=B.pts,b(Q("pts"),"hit"),oe.say("#","Punto!",K.back?`+${Ti(K.pts)} \xB7 pallone recuperato`:B.balls<3?`+${Ti(K.pts)} \xB7 ${K.left===1?"ancora uno":"ancora "+K.left} e recuperi un pallone`:`+${Ti(K.pts)}`,1.9)},tape(){oe.say("-","Nastro!","la palla rallenta",.9)},miss(B){oe.say("=",B,"")},ground(B){U(),document.body.classList.remove("zone");let K=B.code.at(-1);z(K),oe.say("=",Q("judge").querySelector("strong")?.textContent||"Palla a terra",B.balls?`Palla a terra \xB7 ${B.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(B,K){document.body.className="visit"+(Ra?" tch":""),Q("spots").innerHTML=B.map((fe,he)=>`<button data-i="${he}">${fe}</button>`).join("")+'<button id="vout">Esci</button>',Q("vout").onclick=i,Q("spots").querySelectorAll("[data-i]").forEach(fe=>fe.onclick=()=>{K(+fe.dataset.i),fe.blur()}),Q("vhelp").textContent=Ra?"Pollice sinistro per camminare, destro per guardare":"WASD per camminare, trascina per guardare, Maiusc per correre, Esc per uscire",Q("vname").textContent=ps.find(fe=>fe.id===n.place)?.name||""},at(B,K){oe.x=B,oe.y=K},marker:A,stick(B,K){let fe=Q("stick");if(fe.style.opacity=B?1:0,!B)return;fe.style.transform=`translate(${B[0]}px,${B[1]}px)`;let he=K[0]-B[0],xe=K[1]-B[1],we=Math.max(1,Math.hypot(he,xe)/44);fe.firstElementChild.style.transform=`translate(${he/we}px,${xe/we}px)`},end(B,K){S(B,K)},panel:()=>!Q("sfida").hidden,titolo(B){document.title=B?`(1) ${B} \xB7 MIA!`:H},notifica(B,K){try{if(window.Notification?.permission==="granted"){let fe=new Notification(B,{body:K,icon:"favicon-64.png",tag:"mia-sfida"});fe.onclick=()=>{window.focus(),fe.close()}}}catch{}},contro(B,K,fe){clearInterval(te);let he=Q("contro");if(!B){he.hidden=!0;return}Q("c1").textContent=B[0],Q("c2").textContent=B[1],Q("c3").textContent=X(K),he.hidden=!1;let xe=3,we=()=>{xe>0?(Q("c4").textContent=xe,b(Q("c4"),"on"),fe(xe),xe--):(clearInterval(te),he.hidden=!0,fe(0))};we(),te=setInterval(we,1e3)},hold(B){re=B,Q("attesa").textContent=B,Q("attesa").hidden=!B},note(B){Q("toast").textContent=B,b(Q("toast"),"on")},score(B){let K=B.seat,fe=1-K;[[K,"sa"],[fe,"sb"]].forEach(([he,xe])=>{let we=Q(xe),Me=we.children[1];we.classList.toggle("bt",B.serve===he),Me.textContent!==String(B.score[he])&&(Me.textContent=B.score[he],b(Me,"hit"))}),Q("sn").textContent=ae[0],Q("so").textContent=ae[1],Q("vsb").setAttribute("aria-label",`${ae[0]} ${B.score[K]}, ${ae[1]} ${B.score[fe]}`)},tap(B,K){document.body.classList.remove("guide"),Q("rally").textContent=B.rally;let fe=K.skill==="A"?yi[K.shot].name:{E:"Alzata",D:"Difesa"}[K.skill],he=K.grade==="#"?K.clean?"pulita":"perfetta":K.grade==="+"?K.early?"in anticipo":"in ritardo":K.early?"troppo presto":"troppo tardi";oe.say(K.grade,`${fe} ${K.grade}`,(K.kmh?`${K.kmh} km/h \xB7 `:"")+he,1),g={t:0,x:parseFloat(oe.x||innerWidth/2),y:parseFloat(oe.y||innerHeight/2),c:ds[K.grade],g:K.grade==="#"?1:.4}},duel(B){let K=Q("sfida");if(!B){K.hidden=!0;return}K.hidden=!1,K.dataset.st=B.dead?"no":B.guest?"arriva":"scegli",Q("dt").textContent=B.dead?"Niente sfida":B.guest?"Sei stato sfidato":"Sfida un amico",Q("dn").textContent=B.dead||(B.guest?"Cerco la sfida\u2026":""),Q("dnome").value=n.nome||"",Q("dpres").hidden=!0,Q("davv").hidden=!0,Q("dok").disabled=!1,Q("dok").textContent=B.guest?"Accetta la sfida":"Crea l'invito",B.guest&&!B.dead&&(Q("dok").disabled=!0,c.open(B)),j()},duelNote(B){Q("dn").textContent=B},duelRoom(B,K,fe){ae=K;let he=Q("sfida");if(he.hidden)return;ee(B,K);let xe=B.on[1-B.seat],we=he.dataset.st,Me=B.cfg;fe?(xe?Q("dn").textContent=we==="pronto"?B.ready[1-B.seat]?"Si comincia":`Hai accettato. ${K[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${K[1]} ti aspetta in campo: ${X(Me)}`:Q("dn").textContent=we==="pronto"?`Hai accettato. ${K[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${K[1]} ti ha sfidato: ${X(Me)}`,we==="arriva"?Q("dok").disabled=!1:we==="pronto"&&B.ready[B.seat]&&(Q("dok").textContent="Accettata"),Q("dv").textContent=""):we==="attesa"&&(Q("dn").textContent=xe?B.ready[1-B.seat]?`${Y(K[1])} ha accettato, si comincia`:`${Y(K[1])} ha aperto l'invito, sta per accettare`:"Manda il link, poi torna qui: quando accetta senti un suono e si comincia da soli.")},endVs(B){document.body.className="end vsend",q=B;let K=B.score[B.seat]>B.score[1-B.seat];ae=B.names,Q("ehead").textContent=B.resa?`${B.names[1]} ha lasciato il campo`:K?"Hai vinto":`Ha vinto ${B.names[1]}`,Q("ehead").className=K?"promo":"",Q("evote").textContent=`${B.score[B.seat]}-${B.score[1-B.seat]}`,Q("ecat").textContent=X(B.cfg),Q("epts").innerHTML=`Scambio pi\xF9 lungo <b>${B.best}</b>`,Q("erally").textContent=Q("etop").textContent="";for(let fe of["ecode","egoals"])Q(fe).innerHTML="";Q("ecard").hidden=Q("share").hidden=!0,Q("again").textContent="Rivincita",Q("again").disabled=!1,Q("tomenu").textContent="Esci",Q("enext").textContent="",Z();{let fe=B.fluido,he=B.solo;Q("eflu").hidden=!fe,fe&&(Q("eflu").textContent=`Fluidit\xE0: ${fe.fps} fotogrammi al secondo, ${fe.salti} saltati al minuto${he?`. Da solo: ${he.fps} e ${he.salti}`:""}`)}},hisStats(B){q&&(q.his=B,Z())},rematch(B,K){let fe=!B||!B.on[1-B.seat];Q("enext").textContent=fe?`${K[1]} \xE8 uscito`:B.ready[1-B.seat]?`${K[1]} vuole la rivincita`:B.ready[B.seat]?`Aspetto ${K[1]}\u2026`:"",fe?Q("again").disabled=!0:B.ready[B.seat]||(Q("again").disabled=!1,Q("again").textContent="Rivincita")},ready(){Q("go").disabled=!1,Q("go").textContent="Scendi in campo",oe.intro()},fail(B){un(),Q("go").textContent=B},menu(B){document.body.className="menu",Q("resume").hidden=!B,Q("go").classList.toggle("ghost",B),Q("go").textContent=B?"Ricomincia":"Scendi in campo",_(),B||Oe()}},le=null;Q("elogo").innerHTML=`<svg viewBox="${Wn.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${Wn.word}"/><path fill="#3dffa0" d="${Wn.mark+Wn.ball}"/></svg>`;function S(B,K){let fe=$g(B);le={r:B,R:fe},q=null,Q("eflu").hidden=!0,Q("share").hidden=!1,Q("again").disabled=!1,Q("again").textContent="Ancora",Q("tomenu").textContent="Menu",document.body.className="end";let he=n.bestRally-B.bestRally,xe=on[B.cat].goals.map((Me,Be)=>({g:Me,i:Be,ok:n.goals[B.cat][Be],v:Me.v(B)})),we=xe.filter(Me=>!Me.ok).sort((Me,Be)=>Be.v/Be.g.n-Me.v/Me.g.n)[0];Q("ehead").innerHTML=K.promo?`Promosso in ${K.promo}`:Jp(fe.vote),Q("ehead").className=K.promo?"promo":"",Q("evote").textContent=String(fe.vote).replace(".",","),Q("ecat").textContent=[on[B.cat].name,T(B)].filter(Boolean).join(" \xB7 "),Q("epts").innerHTML=`<b>${Ti(B.pts)}</b> punti${K.record?" <em>record</em>":""}`,Q("erally").innerHTML=`<b>${B.bestRally}</b> tocchi di fila${K.rallyRecord?" <em>record</em>":""}`,Q("etop").innerHTML=`<b>${B.top}</b> km/h`,Q("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+fe.rows.map(Me=>`<tr><th>${Me.name}</th><td>${Me.n}</td><td class="g">${Me.h}</td><td>${Me.err}</td><td>${Me.pos}</td><td>${Me.eff}</td></tr>`).join(""),Q("ecode").innerHTML=B.code.slice(-36).map(Me=>`<b class="${ev[Me[1]]}">${Me}</b>`).join(""),Q("egoals").innerHTML=xe.map(Me=>`<li class="${Me.ok?"ok":""}"><span>${Me.g.t}</span><i>${Me.ok?"fatto":`${Ti(Math.min(Me.v,Me.g.n))} su ${Ti(Me.g.n)}`}</i></li>`).join(""),Q("enext").textContent=K.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":K.stars.length?`${yi[K.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:he>0&&he<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${he===1?"un tocco":he+" tocchi"}.`:we?`Per salire di categoria manca: ${we.g.t}.`:"",Q("ecard").hidden=!0,Q("share").textContent="Condividi il tabellino"}let T=B=>[B.mode?_o[B.mode].name:"",B.place!=="palestra"?ps.find(K=>K.id===B.place)?.name:""].filter(Boolean).join(" \xB7 "),N=()=>{let{r:B,R:K}=le;return`${Jx} ${on[B.cat].name}${T(B)?", "+T(B):""}, voto ${String(K.vote).replace(".",",")}
${Ti(B.pts)} punti, scambio di ${B.bestRally} tocchi
${B.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${Kp}/`};function k(){let{r:B,R:K}=le,fe=document.createElement("canvas");fe.width=1080,fe.height=1350;let he=fe.getContext("2d"),xe="italic 900 ",we='"Sofia Extra",sans-serif',Me='"Sofia Text",sans-serif',Be=he.createLinearGradient(0,0,500,1350);Be.addColorStop(0,"#23184f"),Be.addColorStop(.45,"#0d0c18"),Be.addColorStop(1,"#07080c"),he.fillStyle=Be,he.fillRect(0,0,1080,1350);let Ct=he.createRadialGradient(860,240,0,860,240,560);Ct.addColorStop(0,"#6d4cff88"),Ct.addColorStop(1,"#6d4cff00"),he.fillStyle=Ct,he.fillRect(0,0,1080,900);let st=(kt,Ut,Vt,kn,ia="#fff",fc="left")=>{he.font=kn,he.fillStyle=ia,he.textAlign=fc,he.fillText(kt,Ut,Vt)};he.save(),he.translate(66,62),he.scale(.352,.352),he.translate(-Wn.box[0],-Wn.box[1]),he.fillStyle="#fff",he.fill(new Path2D(Wn.word),"evenodd"),he.fillStyle="#3dffa0",he.fill(new Path2D(Wn.mark+Wn.ball)),he.restore(),st(on[B.cat].name,1008,398,"700 42px "+Me,"#b9a8ff","right"),st(String(K.vote).replace(".",","),1008,250,xe+"270px "+we,"#3dffa0","right"),st(Jp(K.vote),1008,340,"700 42px "+Me,"#fff","right"),st(Ti(B.pts),72,520,xe+"190px "+we),st(`punti \xB7 scambio di ${B.bestRally} tocchi \xB7 ${B.top} km/h`,76,578,"700 42px "+Me,"#d9d6ea"),T(B)&&st(T(B),76,630,"700 36px "+Me,"#b9a8ff");let Jt=690;["Tot","#","Err","Pos%","Eff%"].forEach((kt,Ut)=>st(kt,482+Ut*127,Jt,"700 36px "+Me,"#a9a4c4","right"));for(let kt of K.rows)Jt+=86,he.fillStyle="#ffffff14",he.fillRect(72,Jt-62,936,74),st(kt.name,92,Jt-10,"700 46px "+Me),[kt.n,kt.h,kt.err,kt.pos,kt.eff].forEach((Ut,Vt)=>st(String(Ut),482+Vt*127,Jt-8,xe+"60px "+we,Vt===1?"#3dffa0":"#fff","right"));return Jt=1040,B.code.slice(-24).forEach((kt,Ut)=>st(kt,72+Ut%12*79,Jt+Math.floor(Ut/12)*78,xe+"58px "+we,ds[kt[1]])),st("La prossima \xE8 tua?",72,1242,xe+"84px "+we),st(Kp,76,1300,"700 38px "+Me,"#b9a8ff"),fe}Q("share").onclick=async()=>{let B=k(),K=await new Promise(xe=>B.toBlob(xe,"image/png")),fe=new File([K],"tabellino.png",{type:"image/png"});if(Ra&&navigator.canShare?.({files:[fe]}))try{await navigator.share({files:[fe],text:N()});return}catch(xe){if(xe.name==="AbortError")return}let he=!1;try{await navigator.clipboard.writeText(N()),he=!0}catch{}Q("ecard").src=B.toDataURL("image/png"),Q("ecard").hidden=!1,Q("share").textContent=he?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",Q("ecard").scrollIntoView({block:"center",behavior:"smooth"})},Q("again").onclick=()=>{if(!q){e();return}Q("again").disabled=!0,Q("again").textContent="Aspetto\u2026",c.again()},Q("tomenu").onclick=()=>{q?(q=null,c.leave()):oe.menu(!1)};let R=n.sel,O=!1,C=null;function I(){let B=on[R],K=R<=n.cat;Q("cgoals").innerHTML=B.goals.map((fe,he)=>`<li class="${n.goals[R][he]?"ok":""}">${fe.t}</li>`).join(""),Q("cnote").textContent=K?R===n.cat?R<on.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${on[R+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${on[R-1].name}.`}function _(){R=n.sel,Q("cats").innerHTML=on.map((he,xe)=>`<button data-c="${xe}" aria-pressed="${xe===R}" class="${xe>n.cat?"lk":xe<n.cat?"dn":""}">${he.name}</button>`).join(""),I(),Q("cats").querySelectorAll("button").forEach(he=>he.onclick=()=>{R=+he.dataset.c,R<=n.cat&&(n.sel=R,s()),Q("cats").querySelectorAll("button").forEach(xe=>xe.setAttribute("aria-pressed",xe===he)),I()});let B=Q("cats").querySelector("[aria-pressed=true]");B&&(Q("cats").scrollLeft=B.offsetLeft-Q("cats").clientWidth/2+B.offsetWidth/2),Q("tour").hidden=!nv.includes(n.place);let K={sc:n.place,bl:n.ball},fe=(he,xe)=>`<button class="card ${xe}${K[xe]===he.id&&he.on?" on":""}" ${he.on?`data-id="${he.id}" aria-pressed="${K[xe]===he.id}"`:"disabled"}>${he.img?`<img src="${he.img}" alt="" loading="lazy">`:xe==="sc"?e_(he.beach):`<span class="ph">${tv}</span>`}<div><b>${he.name}</b><small>${he.sub}${he.tag?`<br>${he.tag}`:""}</small></div>${he.on?"":"<em>In arrivo</em>"}</button>`;Q("scenes").innerHTML=ps.map(he=>fe(he,"sc")).join(""),Q("balls").innerHTML=iv.map(he=>fe(he,"bl")).join(""),Q("modes").innerHTML=_o.map((he,xe)=>`<button data-id="${xe}" aria-pressed="${n.mode===xe}"><b>${he.name}${he.k>1?` <i>punti \xD7${String(he.k).replace(".",",")}</i>`:""}</b><small>${he.sub}</small></button>`).join("");for(let[he,xe]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let we=[...Q(he).querySelectorAll("[data-id]")],Me=Be=>we.forEach(Ct=>{Ct.setAttribute("aria-pressed",Ct===Be),xe!=="mode"&&Ct.classList.toggle("on",Ct===Be)});we.forEach(Be=>Be.onclick=async()=>{if(O){C=Be;return}if(Be.getAttribute("aria-pressed")==="true")return;O=!0;let Ct=we.find(kn=>kn.getAttribute("aria-pressed")==="true"),st=Q("go"),Jt=Q("veil");Me(Be),Q("resume").hidden||(Q("resume").hidden=!0,st.classList.remove("ghost"),st.textContent="Scendi in campo");let kt=st.textContent,Ut=setTimeout(()=>{st.disabled=!0,st.textContent=xe==="ball"?"Gonfio il pallone\u2026":"Preparo la sala\u2026",Be.classList.add("ld")},350);xe==="place"?(Jt.classList.add("on"),await new Promise(kn=>setTimeout(kn,170))):await new Promise(kn=>setTimeout(kn,0));let Vt=!0;try{await o(xe,xe==="mode"?+Be.dataset.id:Be.dataset.id)}catch{Vt=!1}if(clearTimeout(Ut),Be.classList.remove("ld"),st.disabled=!1,st.textContent=Vt?kt:"Non si carica, riprova",Vt||Me(Ct),Q("tour").hidden=!nv.includes(n.place),requestAnimationFrame(()=>Jt.classList.remove("on")),O=!1,C){let kn=C;C=null,kn.click()}})}Q("shots").innerHTML=Object.entries(yi).map(([he,xe])=>{let we=n.shots[he]||0,Me=cu(we),Be=Zg[Math.min(2,Me)],Ct=Me>=3?1:we/Be;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Kx[he]}"/></svg><div><b>${xe.name}</b><small>${Ra?xe.how:xe.key}</small><span class="st" style="--p:${Ct}">${Me>=3?`${we} #, padronanza completa`:`${we} su ${Be} #`}<i>${"\u2605".repeat(Me)}${"\u2606".repeat(3-Me)}</i></span></div></div>`}).join(""),Q("tot").innerHTML=n.runs?`Record <b>${Ti(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${Ti(n.total)}</b>`:""}Q("tour").onclick=async()=>{if(O)return;O=!0;let B=Q("tour"),K=B.textContent;B.disabled=!0,B.textContent="Apro le porte\u2026",await new Promise(fe=>setTimeout(fe,30));try{un(),await l()}catch(fe){console.error(fe),B.textContent="Non si carica, riprova",B.disabled=!1,O=!1;return}B.textContent=K,B.disabled=!1,O=!1},Q("go").onclick=e,Q("resume").onclick=t,Q("esc").onclick=i,Q("vol").value=n.vol,Q("vol").oninput=B=>r(+B.target.value);for(let[B,K]of Object.entries(a))Q(B).onclick=fe=>{fe.currentTarget.textContent=K()};let[L,P]=Wn.c;Q("logo").innerHTML=`<svg viewBox="${Wn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${Wn.word}"/><g clip-path="url(#lc)"><path d="${Wn.cut}"/></g><path d="${Wn.leg}"/></g><path class="x" d="${Wn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${Wn.ball}"/></svg>`;let G=Q("logo"),V=G.querySelector(".w"),W=G.querySelector("rect"),ce=V.children[1],pe=V.children[2],ve=G.querySelector(".x"),ue=G.querySelector("circle"),Ae=G.querySelector(".b"),Te=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[L,P]],be=.72,Ne=B=>{let K=us(B,0,.99999)*(Te.length-1),fe=Math.floor(K),he=K-fe,xe=we=>Te[us(we,0,Te.length-1)];return[0,1].map(we=>{let Me=xe(fe-1)[we],Be=xe(fe)[we],Ct=xe(fe+1)[we],st=xe(fe+2)[we];return .5*(2*Be+(Ct-Me)*he+(2*Me-5*Be+4*Ct-st)*he*he+(3*Be-Me-3*Ct+st)*he*he*he)})};function We(B){let K=B<be,fe=us(B/be,0,1),he=1/(1+11*(1-fe)),xe=((he-1/12)/(11/12))**.62,[we,Me]=K?Ne(xe):[L,P],Be=B-be,Ct=(kn,ia)=>K?0:Math.exp(-Be*ia)*Math.sin(Be*kn),st=58*Ct(19,5.6),Jt=K?0:.15*Math.exp(-Be*7)*Math.cos(Be*19),kt=Ct(23,6.5);Ae.setAttribute("transform",`translate(${we+.31*st} ${Me+.95*st}) rotate(70) scale(${he*(1-Jt)} ${he*(1+Jt*.7)}) rotate(${-70+(K?-560*(1-xe):0)}) translate(${-L} ${-P})`),ue.setAttribute("transform",`translate(${we} ${Me}) scale(${he})`),ue.style.display=K?"":"none",pe.style.display=K?"":"none",W.setAttribute("x",K?we:1600),ce.style.display=K?"":"none",V.setAttribute("transform",`translate(${22*kt} ${15*kt})`);let Ut=us(Be/.13,0,1),Vt=(1-Ut)**2;return ve.style.opacity=K?0:Math.min(1,Ut*4),ve.setAttribute("transform",`translate(${70*Vt+.31*st*.35} ${-250*Vt+.95*st*.35})`),B<be+1.15}let Ke=matchMedia("(prefers-reduced-motion: reduce)").matches,Ee=0;function Oe(B=.26){let K=++Ee;return new Promise(fe=>{if(Ke){We(9),fe();return}let he=-B,xe=0;We(0);let we=Me=>{if(K!==Ee){fe();return}he+=xe?Math.min(1/30,(Me-xe)/1e3):0,xe=Me,We(Math.max(0,he))?requestAnimationFrame(we):(We(9),fe())};requestAnimationFrame(we)})}let Je=Q("intro"),Bt=Je.firstElementChild,Sn=G.firstElementChild,Ot=!0,wn=Q("av");We(0),Sn.style.opacity=0,Bt.append(Sn),oe.busy=!1;let Xn=()=>new Promise(requestAnimationFrame),$=B=>new Promise(K=>setTimeout(K,B));function un(){Ot&&(Ot=!1,oe.busy=!1,Ee++,We(9),Sn.style.opacity="",G.append(Sn),Je.remove())}oe.intro=async()=>{let B=0,K=performance.now(),fe=K;for(;B<4&&K-fe<4e3;){let Me=await Xn();B=Me-K<70?B+1:0,K=Me}let he=performance.now()-(window.avvioT||0);if(await $(Ke?0:Math.max(620,1500-he)),!Ot||(Je.classList.add("on","via"),await $(Ke?0:430),!Ot)||(Sn.style.opacity="",wn?.remove(),oe.busy=!0,await Oe(.05),!Ot)||(await $(Ke?500:380),!Ot))return;let xe=Bt.getBoundingClientRect(),we=G.getBoundingClientRect();Je.classList.add("up"),Ke||await Bt.animate([{transform:"none"},{transform:`translate(${we.left-xe.left}px,${we.top-xe.top}px) scale(${we.width/xe.width})`}],{duration:620,easing:"cubic-bezier(.7,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),un()};for(let B of["pointerdown","keydown"])addEventListener(B,K=>{Ot&&Je.classList.contains("on")&&(K.stopImmediatePropagation(),K.preventDefault(),un())},!0);let pi=0;Q("logo").addEventListener("pointerdown",()=>{pi=setTimeout(()=>{n.cat=on.length-1,s(),_()},3e3)});for(let B of["pointerup","pointerleave","pointercancel"])Q("logo").addEventListener(B,()=>clearTimeout(pi));return oe.logoAt=We,_(),oe}async function av(n,e){let t=n.gl,i=new Uint8Array(4),r=g=>new Promise(y=>setTimeout(y,g)),a=g=>g.sort((y,x)=>y-x)[g.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),l=document.createElement("pre"),c=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",l.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",c.textContent="Copia i risultati",c.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",c.hidden=!0,c.onclick=()=>navigator.clipboard.writeText(l.textContent).then(()=>{c.textContent="Copiati"}),s.append(o,l,c),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=g=>{let y=performance.now();for(let x=0;x<4;x++)g();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-y)/4},f=async g=>{let y=[],x=[],M=+location.hash.split("=")[1]||6;for(let E=0;E<(M<6?1:4);E++)for(let w of E&1?[1,0]:[0,1]){n.relief(w),d(g);for(let A=0;A<M;A++)(w?x:y).push(d(g));await r(0)}return[a(y),a(x)]},m=g=>g.toFixed(2).padStart(6),v=[],p=()=>`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  +rilievo  visita  +rilievo
`;try{for(let[g,y]of e){o.textContent=y+"\u2026",await r(30),await n.play(g);let x=await f(n.playStep);n.stop(),await n.visit(g);let M=await f(n.visitStep);if(n.leave(),t.isContextLost())throw v.push(y.slice(0,18).padEnd(19)+"  grafica spenta dal telefono"),l.textContent=p()+v.join(`
`),new Error("memoria esaurita a "+y);v.push(y.slice(0,18).padEnd(19)+m(x[0])+m(x[1]).padStart(10)+m(M[0]).padStart(8)+m(M[1]).padStart(10)),l.textContent=p()+v.join(`
`)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo.",c.hidden=!1}catch(g){o.textContent="La prova si \xE8 fermata: "+g.message,c.hidden=!1}window.misura=l.textContent}var sv=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),t_=sv?"ws://127.0.0.1:8799":"wss://mia-sfide.smartlabdesign-tools.workers.dev",n_="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Qp=sv||location.hostname==="sites.smartlabdesign.it",ov=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>n_[n%32]).join(""),lv=()=>location.hash.match(/^#sfida-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,cv=n=>location.href.split("#")[0]+"#sfida-"+n;function hv(n,e,t){let i=null,r=!1,a=0,s=0,o=0,l=0,c;try{c=sessionStorage["mia-"+n]||(sessionStorage["mia-"+n]=crypto.randomUUID())}catch{c=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),f())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(f,Math.min(4e3,400*2**a++))};function f(){let m=i=new WebSocket(`${t_}/s/${n}`);m.onopen=()=>{a=0,l=performance.now(),m.send(JSON.stringify({k:"hi",id:c,...e()}))},m.onmessage=v=>{if(m!==i)return;let p;try{p=JSON.parse(v.data)}catch{return}if(l=performance.now(),p.k==="q")h.tx({k:"e",t:p.t});else if(p.k==="e"){let g=(performance.now()-p.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else p.k==="no"&&(r=!0),t(p)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-l>7e3){l=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),f(),h}var i_=n=>document.getElementById(n),nt=(n=0,e=0,t=0)=>new D(n,e,t),or=9.81,Ql=1.78,r_=1.66,qn=7.5,On=new Jh({antialias:!0,powerPreference:"high-performance"});On.outputColorSpace=ln;On.toneMapping=Uh;On.toneMappingExposure=1.05;On.shadowMap.enabled=!0;On.shadowMap.type=Sh;document.body.prepend(On.domElement);var Dt=new va;Dt.background=new Ve("#3a4048");Dt.fog=new al("#a9a59c",20,90);var en=new Tn(70,1,.03,160);en.position.set(0,r_,0);en.rotation.order="YXZ";Dt.add(en);var ir=!0,Ge=Ag(On,Dt,en),Lo=()=>Ge.resize(ir),rr=n=>Ge.render(n);addEventListener("resize",Lo);Lo();var Au=n=>(n.layers.enable(1),Dt.add(n),n);function sc(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new sl(r);return i&&(a.colorSpace=ln),a.anisotropy=8,a}var uv=7,Zr=()=>(uv=uv*16807%2147483647)/2147483647;{let n=new va;n.background=new Ve("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new Qe(new Qt(a,s),new fi({color:new Ve(l).multiplyScalar(o),side:zt}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),Dt.environment=new as(On).fromScene(n,.03).texture,Dt.environmentIntensity=.62}Au(new xl("#dfe8ff","#6b4a30",.75));var _i=new Ja("#fff3e2",2.3);_i.position.set(-3.5,9,-1);_i.target.position.set(0,0,-3.6);_i.castShadow=!0;_i.shadow.mapSize.set(2048,2048);_i.shadow.bias=-4e-4;_i.shadow.normalBias=.02;Object.assign(_i.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});_i.shadow.radius=4;Au(_i);Dt.add(_i.target);var Mu=new Ja("#ffdcae",1.5);Mu.position.set(-9,8,-10);Au(Mu);var oc=new Ja("#fff4e6",1.25);oc.position.set(2,4,6);oc.target.position.set(0,1,-6);Au(oc);Dt.add(oc.target);var Eu=new bn;Dt.add(Eu);var ec=Rg(Eu,sc,Zr),ta=Ug(Dt,sc),si=Cg(Dt,sc),tn=Fg(Dt,ta.pano),Mo={},uu={};function Nv(n){for(let a in Mo)a!=="palestra"&&a!==n&&(uu[a].dispose(),delete Mo[a],delete uu[a]);if(Mo[n])return Mo[n];let e=[];Dt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==Dt;)s=s.parent;s!==Eu&&s!==ta.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new js(256,{type:Jn}),i=new Xs(.1,120,t);i.position.set(0,1.7,-3.5),Dt.add(i),i.update(On,Dt),Dt.remove(i);let r=new as(On);uu[n]=r.fromCubemap(t.texture),Mo[n]=uu[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Mo[n]}var Mr="palestra";async function Po(n){tn.free(n);let e=Dg[n]?n:null,t=e?await ta.load(e,On):null;Mr=e||"palestra",Eu.visible=!e,ta.group.visible=!!e,Ge.place(t),si.black=e==="fiume",_i.position.set(...e==="arena"?[-5.5,9,-1]:e?[-1.6,10,-2.2]:[-3.5,9,-1]),_i.color.set(e==="arena"?"#fff1dc":e?"#fff8ee":"#fff3e2"),_i.intensity=e?1.75:2.3,Mu.intensity=e?1.15:1.5,Mu.color.set(e==="arena"?"#8ea8ff":e?"#fff0dc":"#ffdcae"),oc.intensity=e?.95:1.25,Dt.environment=Nv(Mr),Dt.environmentIntensity=e?1.1:1.25;{let i=t?.box;Rt.space=i?[i[3]-i[0],i[4],i[5]-i[2],-i[2],e==="arena"]:null}}Dt.environment=Nv("palestra");Dt.environmentIntensity=1.25;var Fv=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},It=.105,Ce=new Qe(new Ui(It,24,16),new bt({color:"#e8a623",roughness:.46})),vu=null;async function tc(n="v200w"){if(n===vu)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=35`).then(f=>{if(!f.ok)throw new Error("pallone");return f.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(f,m)=>new m(e.slice(r+i[f][0],r+i[f][0]+i[f][1])),s=async(f,m)=>{let v=new an(await createImageBitmap(new Blob([a(f,Uint8Array)],{type:"image/webp"})));return Ta(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=ln),v.needsUpdate=!0,v},[o,l,c]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new mt;h.setAttribute("position",new it(a("pos",Float32Array),3)),h.setAttribute("normal",new it(a("nor",Float32Array),3)),h.setAttribute("uv",new it(a("uv",Float32Array),2)),h.setIndex(new it(a("idx",Uint16Array),1));let u=vu&&[Ce.geometry,Ce.material];vu=n,Ce.geometry=h,Ce.material=Fv(new bt({map:o,normalMap:l,roughnessMap:c,normalScale:n==="v200w"?new ye(1.5,-1.5):new ye(1,-1),roughness:1,envMapIntensity:1}));let d=new mt;d.setAttribute("position",new it(a("gp",Float32Array),3)),d.setAttribute("color",new it(a("gc",Float32Array),3)),d.setIndex(new it(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let f of bu)f.geometry=d,f.material.map=null,f.material.color.set("#fff"),f.material.vertexColors=!0,f.material.roughness=.6,f.material.needsUpdate=!0;if(u){u[0].dispose();for(let f of["map","normalMap","roughnessMap"])u[1][f]?.dispose();u[1].dispose()}}Ce.castShadow=!0;Dt.add(Ce);var Sr={v:0,dir:nt(0,0,1)},dv=new Ie,ef=new Ie,pv=new ct;Ce.matrixAutoUpdate=!1;function zv(){if(Ce.updateMatrix(),Sr.v>.004){pv.setFromUnitVectors(nt(0,0,1),Sr.dir);let n=Sr.v;ef.makeRotationFromQuaternion(pv),dv.makeScale(1+n*.45,1+n*.45,1-n).premultiply(ef).multiply(ef.clone().invert());let e=Ce.position.clone();Ce.matrix.setPosition(0,0,0).premultiply(dv).setPosition(e.x,e.y,e.z)}}var a_=new Ui(It,22,14),bu=Array.from({length:16},(n,e)=>{let t=new Qe(a_,Ce.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,Dt.add(t),t}),yu=nt();function s_(n){let e=ir&&n>9.5&&Le==="play"&&Et<=0&&di<=0;bu.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/bu.length;t.position.copy(Ce.position).addScaledVector(yu,-r*Math.min(.046-.016*Kr,tt)),t.quaternion.copy(Ce.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*Kr)*Math.min(1,(n-9.5)/3)})}var nc=new Qe(new Qt(.5,.5),new fi({map:sc(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));nc.rotation.x=-Math.PI/2;Dt.add(nc);var xs=new bn;xs.position.set(0,0,-qn);Dt.add(xs);var Mt=null,pt=null,_s=new bn;_s.rotation.y=Math.PI;Dt.add(_s);async function o_(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new Za,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=35").then(gc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=ln,l.anisotropy=8;Mt=new Il(xs,t,Ql),xs.updateMatrixWorld(!0),pt=new Il(_s,t,Ql,{lu:ys,lf:Su,half:.18}),_s.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new bt({map:r,roughness:.62}),"skin"),s(new bt({map:a,roughness:.82,side:zt}),"cloth"),s(new bt({map:a,roughness:.76,side:zt}),"cloth"),new bt({color:"#ecebe6",roughness:.5}),new bt({color:"#131c3c",roughness:.9})];o.forEach(Fv),t.groups.forEach((l,c)=>{let h=new mt,u=l.count,d=(E,w)=>new it(new Float32Array(i,l[E],u*w),w);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new it(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new it(new Uint32Array(i,l.idx,l.ni),1));let f=new Or(h,o[c]);f.bind(Mt.skeleton,new Ie),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,Mt.root.add(f);let m=new Uint8Array(i,l.si,u*4),v=l.ni?new Uint32Array(i,l.idx,l.ni):null,p=v?l.ni:u,g=[],y=E=>{let w=m[E*4];return w>=3&&w<=13};for(let E=0;E<p;E+=3){let w=v?v[E]:E,A=v?v[E+1]:E+1,b=v?v[E+2]:E+2;!y(w)&&!y(A)&&!y(b)&&g.push(w,A,b)}let x=h.clone();x.setIndex(g);let M=new Or(x,o[c]);M.bind(pt.skeleton,new Ie),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,pt.root.add(M),M.material=o[c].clone(),M.material.colorWrite=M.material.depthWrite=!1})}var Cu=new bn;Dt.add(Cu);var fv=nt(0,1,0),l_=nt(1,0,0),ys=.296,Su=.258,du=new ct,Io=[];function c_(n){let i=.636-(ys+Su),r=s=>s>=.636?s-i:s>=.334?ys+(s-.334)*Su/(.636-.334):s*ys/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function h_(){let n=c_(await vg(new URL("./arm/",location.href).href)),e=sc(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=Zr()*i,o=r*(.25+Zr()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+Zr()*.7})`,t.lineWidth=1+Zr()*3.2;let c=l*2.1-26,h=50+Zr()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${Zr()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(Zr()*i,Zr()*r,1,3)},!0);for(let t of[-1,1]){let i=new Fn,r=new Fn,a=new Fn;i.add(r),r.position.y=ys,r.add(a),a.position.y=Su;let s={vmA:{value:new ye},vmP:{value:new D(1,.5,1)},vmR:{value:new Xe},vmE:{value:nt()},vmS:{value:nt()},vmC:{value:.72}},o=Ge.viewmodel(_g(n),s),l=new Or(xg(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,Cu.add(l),l.add(i);let c=yg(a),h=Mg(n,t,i,r,a,l,c),u=u_(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,y])=>new ye(y,g)),f=new ja(d,48),m=f.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),M=m.getZ(g),E=Math.atan2(M,y),w=1+.03*Math.sin(5*E+x*38)*Tt(x,-.03,.12)+.018*Math.sin(9*E-x*60)*Tt(x,-.02,.1);m.setXYZ(g,y*w,x,M*w*.96)}f.computeVertexNormals();let v=Ge.viewmodel(new bt({map:e,roughness:.82,side:zt}),s,!0),p=new Qe(f,v);p.layers.enable(1),p.frustumCulled=!1,p.castShadow=!0,i.add(p),Io.push({sign:t,meshes:[l,p],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,v],shoulder:nt(),elbow:nt(),wrist:nt(),tip:nt()})}Ge.rig=Io}function Tt(n,e,t){return Xt.smoothstep(n,e,t)}function u_(n,e,t){let i=n.skeleton,r=i.bones.length,a=new Fn,s=[0,1,2].map(()=>new Fn);a.position.y=ys,e.add(a);for(let p of s)t.add(p);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(p=>p.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,f=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let p=0;p<u.count;p++){let g=u.getY(p);if(g>=m[3]){for(let b=0;b<4;b++)d.getComponent(p,b)===1&&d.setComponent(p,b,r+3);continue}let y=(g-ys)/.085,x=Tt(-y,0,1),M=Tt(y,0,1),E=0;for(;E<2&&g>m[E+1];)E++;let w=Tt(g,m[E],m[E+1]),A=[[0,x],[r,1-x-M],[v[E],M*(1-w)],[v[E+1],M*w]];d.setXYZW(p,...A.map(b=>b[0])),f.setXYZW(p,...A.map(b=>b[1]))}return n.bind(new ur(l,c),new Ie),{mid:a,tw:s}}var lc=new Qe(new Ui(.115,20,14),new fi({colorWrite:!1,depthWrite:!1}));lc.castShadow=!0;lc.scale.set(.85,1.15,1);Dt.add(lc);var Yl=0,Ki=nt(),ni=n=>n.set(-n.x,n.y,-n.z);function d_(n,e){let t=new En().setFromQuaternion(n.W[2],"YXZ");return ni(e.set(0,(.094-.034*Yl)*Ql,(.07+.034*Yl)*Ql).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var fs=nt(),bo=nt(),So=nt(),pu=nt(),mv=nt(),Vl=nt(),La=nt(),Yr=nt(),Gl=new ct,gv=new ct,vv=new Ie,tf=new ct,fu=new ct,p_=nt();function f_(){let n=pt.side.L.arm,e=pt.side.R.arm;for(let t of Io){let i=t.sign<0?n:e;So.copy(i.shoulder),fs.copy(i.elbow),bo.copy(i.wrist),i.jolt&&(fs.y+=i.jolt*.55,bo.y+=i.jolt),ni(So),ni(fs),ni(bo),So.y+=ti,fs.y+=ti,bo.y+=ti,t.shoulder.copy(So),t.elbow.copy(fs),t.wrist.copy(bo),t.tip.copy(i.wrist).addScaledVector(i.g,.15),ni(t.tip),t.tip.y+=ti,La.copy(i.g),Yr.copy(i.n).negate(),ni(La),ni(Yr),Yr.addScaledVector(La,-Yr.dot(La)).normalize(),Vl.crossVectors(La,Yr),Gl.setFromRotationMatrix(vv.makeBasis(Vl,La,Yr)),pu.subVectors(bo,fs).normalize(),mv.subVectors(fs,So).normalize(),La.copy(fv).applyQuaternion(Gl),gv.setFromUnitVectors(La,pu).multiply(Gl),t.arc.update(pu,Gl),Yr.copy(i.h),ni(Yr);let r=(s,o)=>(Vl.crossVectors(Yr,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(vv.makeBasis(Vl,s,p_.crossVectors(Vl,s))));r(mv,tf),r(pu,fu),t.clavicle.position.copy(So),t.clavicle.quaternion.copy(tf),t.hinge.quaternion.copy(tf).invert().multiply(fu),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),du.copy(fu).invert().multiply(gv);let a=2*Math.atan2(du.y,du.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(fv,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(fu).invert().multiply(Gl);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(du.setFromAxisAngle(l_,-o*(c?1:.55))))}}}var Cf=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],m_=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"me",act:"set",label:"ALZATI LA PALLA",T:1.42,min:1.22}],je=Cf,ge=null,Do=n=>{let e=je[n].who;do n=(n+1)%6;while(je[n].who!==e);return n},mf=1,gf=0,$l=.07,Le="menu",He=0,tt=0,Fe=1.5,gn=nt(),jt=nt(),xt=nt(),mn=!1,za=0,Rf=0;var ic=0,gs=0,ri=0,g_=0,nf=0,rf=0,Et=0,yn=0,vn=0,In=0,Pn=0,di=0,jl=0,vf=0,Ci=0,Lf=0,Zl=0,yf=0,ms=9,Pf=nt(),If=nt(),er=null,ii=null,xf=0,Zt={act:"set",t:9,id:"h0"},yt={act:"dig",t:9,id:"m0"},Co=()=>pt.mover,$e=Kg();$e.tre??=!0;var Ye=hu($e.sel),Fi="drive",ar="drive",cc=1,Uo=1,Kr=0,_f=0,vs=null,br=null,wr=!1,Wt=nt(0,-or,0),Df=()=>Hg(Ye.cat),v_=()=>Xt.lerp(1.3,.72,Df()),Mf=()=>Math.min(1,Ye.rally/45),y_=(n,e)=>e?(n==="set"?.2:.13)*Xt.lerp(1,.78,Math.max(Df(),Mf()*.7))*(1-.38*Math.min(1,Ye.rally/80)):(n==="set"?.078:.058)*v_()*(1-.28*Mf()),Ei=.415,No=.5*or*Ei*Ei,yv=n=>Math.abs(n)<Ei?No*(1-(n/Ei)**2):0,Bv=0,ti=0,Jr=0,nn=null,Ri=null,Pt=0,xv=(n,e,t)=>Pt?Math.max(n.act==="spike"?yv(n.t):0,e==="spike"&&t<Ei?yv(t):0):0,_v=(n,e,t,i)=>{if(!Pt)return n;let r=t==="spike"?Tt(i,Ei+.42,Ei+.16)*Tt(i,Ei-.1,Ei+.1):0,a=e.act==="spike"?Tt(e.t,Ei-.04,Ei+.07)*Tt(e.t,Ei+.42,Ei+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},Ov=()=>{if(Pt<2||Ce.position.z>Ea)return!1;let n=en.position,e=(Ea-n.z)/(Ce.position.z-n.z);return n.y+(Ce.position.y-n.y)*e<cs},Ru=()=>{let n=(Ea-gn.z)/xt.z;return n>0&&n<Fe?{k:n,h:gn.y+xt.y*n+.5*Wt.y*n*n-cs-It}:null},Ro=(n,e)=>y_(n,e)*(Pt>1&&n==="dig"?1.35:1)*(ge?n==="dig"?ge.hard?.62:1:ge.q:1);function wu(n,e){let t=Ru();if(!t||!e&&t.h>=n)return;let i=n-t.h;Wt.y-=2*i/(t.k*(Fe-t.k)),xt.copy(jt).sub(gn).divideScalar(Fe).addScaledVector(Wt,-.5*Fe)}function hc(n,e){n.act=e,n.t=0,n.id="c"+ ++xf,(!ge||n===yt)&&__(n===yt?"me":"him")}var tr=(n,e)=>n+Math.random()*(e-n),xn=Xt.clamp,x_={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},Uf=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],Lu=Uf[0],Bn={me:[0,0],him:[0,0]},ai=[0,0],xu=9;function __(n){let[e,t,i]=Lu[n],r=Bn[n];if(!(n==="me"&&xu<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=tr(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var Fa=()=>{let n=Math.max(3,qn-vn-Pn);Mt.faceT=Math.atan2(-In-yn,n),pt.faceT=Math.atan2(-yn-In,n)};function M_(n){xu+=n;let e=Le==="play"&&je[He].who==="me",t=Le==="play"&&je[He].who==="him",i=1-Math.exp(-n*4.5);if(ai[0]||ai[1]){xu=0;let[r,a,s]=Lu.me,o=Bn.me;o[0]=xn(o[0]-ai[0]*2.1*n,-r,r),o[1]=xn(o[1]+ai[1]*2.1*n,a,s)}!e&&(yt.t>(Pt&&yt.act==="spike"?.46:.28)||xu<.1)&&(In+=(Bn.me[0]-In)*i,Pn+=(Bn.me[1]-Pn)*i),!t&&Zt.t>(Pt&&Zt.act==="spike"?.46:.28)&&Le==="play"&&(yn+=(Bn.him[0]-yn)*i,vn+=(Bn.him[1]-vn)*i),Fa()}function mu(n,e,t,i){let[r,a,s]=x_[n];return[e+tr(-r,r)*i,t+tr(a,s)*i]}function kv(n,e,t=1){He=n,tt=0,mn=!1,_n=null,nn=null;let i=je[n],r=Math.min(1,za/18),a=.7+.3*r;Fe=Xt.lerp(i.T,i.min,r)*t,gn.copy(e);let s=ge?.free;ge&&(ge.free=!1),s&&i.act==="dig"&&(Fe=1.45);let o=i.act==="dig"&&!s?i.who==="him"?Fi:ar:null,l=o&&yi[o],c=o==="cut"?i.who==="him"?cc:Uo:0;if(i.who==="me"?(l&&(Pn=xn(Pn+l.near,-1.6,1.7),In=xn(In+c*.62,-2.2,2.2)),[In,Pn]=i.act==="dig"?mu("dig",In,Pn,a):mu(i.act,...Bn.me,a),Pt&&(i.act==="spike"?(Pn=tr(1.95,2.2),In*=.75):i.act==="set"&&(Pn+=.45)),Fa(),ii={act:i.act,p:pt.predict(i.act,In,Pn,It),r:It},jt.copy(ni(ii.p.clone())),Pt&&i.act==="spike"&&(jt.y+=No)):([yn,vn]=i.act==="dig"?mu("dig",yn,vn,a):mu(i.act,...Bn.him,a),l&&(yn=xn(yn+(c?c*.95:ic*.55),-2.4,2.4),vn=xn(vn+l.near,-1.8,1.8),ic=0),Pt&&(i.act==="spike"?(vn=tr(1.8,2.1),yn*=.75):i.act==="set"&&(vn+=.45)),Fa(),jt.copy(Mt.predict(i.act,yn,vn,It)),er={act:i.act,p:jt.clone(),r:It},jt.z-=qn,Pt&&i.act==="spike"&&(jt.y+=No),Ri&&jt.set(xn(yn+Ri.s*tr(1,1.5),-4.2,4.2),It,Math.min(-8.2,-qn+vn-tr(.1,.9)))),o&&(Fe*=xn(Math.hypot(jt.x-gn.x,jt.z-gn.z)/6.4,.85,1.3)*(i.who==="me"?Xt.lerp(1.12,.84,Df())*(1-.1*Mf()):1)/(l.speed||1)),o&&i.who==="him"&&gf&&(Fe=Math.hypot(jt.x-gn.x,jt.z-gn.z)/(gf*(l.speed||1))),l?.time&&(Fe=l.time*tr(.96,1.06)),ge&&o&&(Fe=Math.max(.4,Fe)),Wt.set(0,-or,0),l?(Wt.y*=1+l.dip,Wt.x=c*l.side,Ua=l.spin,Qr.set(-Math.sign(gn.z-jt.z||1),0,0),c&&Qr.set(Qr.x*.55,-c*Math.sign(gn.z-jt.z||1),0).normalize()):Qr.set(1,.2,0).normalize(),xt.copy(jt).sub(gn).divideScalar(Fe).addScaledVector(Wt,-.5*Fe),Pt&&i.act==="dig"&&i.who==="me"&&(wu(.05),Ye.cat>1&&Math.random()<.05)){wu(-.02,!0);let h=Ru();h&&(nn={k:h.k,kind:"tape",his:!0})}Lf=Ci,Ci=Math.round(xt.length()*3.6),i.who==="me"&&o&&!l.time&&Gt.rush(Fe),!ge&&i.who==="him"&&i.act==="spike"&&(ar=Wg(on[Ye.cat].pool),Uo=Math.random()<.5?-1:1),Pe.cue(i.who==="me"?i.label:"",i.who==="me"&&l&&ar!=="drive"&&Ye.cat<4&&Pt<2?yi[ar].name:"")}function Mv(n){let e=Fe-tt+(Et>0?Et:0),t=He;for(;je[t].who!==n;)t=(t+1)%6,e+=Xt.lerp(je[t].T,je[t].min,Math.min(1,za/18));return[je[t].act,e]}function Nf(n,e,t){if(n!=="set"){kv((He+1)%6,Ce.position.clone(),t),Sr.v=n==="spike"?.24:.13,Sr.dir.copy(xt).normalize();return}Et=$l,mf=t,Pf.copy(Ce.position),If.copy(Ce.position).add(nt(0,.085,e==="me"?-.045:.045))}function Vv(n,e){return e.copy(gn).addScaledVector(xt,n).addScaledVector(Wt,.5*n*n)}function b_(){Pt=$e.mode,si.mode=Pt,Lu=Uf[Pt?1:0],pt.run=Mt.run=Pt>0,Ri=nn=null,za=0,Ye=hu($e.sel,Pt,Mr),Pe.play(Ye),Bn.me=[0,Pt?-.4:0],Bn.him=[0,Pt?-.4:0],In=Pn=0,Le="dead",ri=.45,Gv()}var nr=nt();function Gv(){if(ge){P_();return}He=5,tt=0,Fe=1,Et=0,mn=!1,[yn,vn]=Bn.him,Fa(),er={act:"set",p:Mt.predict("set",yn,vn,It),r:It},nr.copy(er.p),nr.z-=qn,Mt.mover.cut(Zt.act,Zt.t,"set",1),Pe.cue("")}var S_=.8,_n=null,rc=!1,Da=0,Ia=0,Ff=()=>{if(Le==="play"&&je[He].who==="me"&&je[He].act!=="spike"){Bf(.5);return}rc=!0,Da=0},na=()=>{rc=!1,Da=0};function zf(){if(!rc)return;let n=Da;if(na(),je[He].act==="spike"){let e=Y_();Bf(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function Bf(n=.65,e="drive",t=1){if(Le!=="play"||mn||_n||Et>0)return;let i=je[He];if(i.who!=="me")return;let r=tt-Fe;if(r<-.45)return;let a=Math.abs(r)<=Ro(i.act,1);if(Fi=e,cc=t,!a){mn=!0,Pe.miss(r<0?"Troppo presto":"Troppo tardi"),Gt.swing(),xt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),gn.copy(Ce.position),Of();return}if(r<-.01){_n={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}Hv(n,r)}function Hv(n,e){let t=je[He],i=Math.abs(e),r=Ro(t.act,0),a=i<=r,s=a?"#":i<=r+(Ro(t.act,1)-r)*.6?"+":"-",o=H_(),l=yi[Fi];mn=!0,_n=null,g_=a?1:0,ge?(Vf(),ge.q={"#":1,"+":.88,"-":.74}[s]):za++,ii={act:t.act,p:ni(Ce.position.clone()),r:It},ii.p.y-=ti,hc(yt,t.act),Co().cut(yt.act,0,je[Do(He)].act,2),Co().off.fill(0,19),t.act!=="spike"&&Co().off.fill(0,9),Jl=1,pt.snap=!0,vs=t.act==="spike"?Fi:null,Gt.hit(vs==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?xn(Ci/60,.3,1):vs==="tip"?.3:vs==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let c=i<=r*.42;if(Ri=Pt&&t.act==="spike"&&a&&(["drive","topspin"].includes(Fi)&&n>=.9&&c||Fi==="cut"&&n>=.6&&c||l.time&&Ye.fast&&["drive","topspin"].includes(Ye.last.at(-2)))?{s:Fi==="cut"?G_():Math.random()<.5?-1:1}:null,ge&&(ge.kill=!!Ri,Ri=null),Nf(t.act,"me",t.act==="spike"?(gf=Xt.lerp(8.2,18.2,n)*(a?1:.93),1):Xt.lerp(.84,1.26,n)),Pt&&t.act==="spike"){let d=Ru();if(d){let f=Bv=d.h+(a?.12:-.04-.24*xn((i-r)/(Ro(t.act,1)-r),0,1));f<-.13&&!Ri?nn={k:d.k,kind:"net"}:f<0&&!Ri?(wu(-.02,!0),nn={k:d.k,kind:"tape"}):wu(.03)}}if(t.act==="spike"){let d=l.time?0:n;Sv(l.time?.16:Xt.lerp(.32,1.15,d)*(a?1:.8),"spike",Tt(d,.22,1)*(a?1:.85))}else t.act==="dig"?Sv((a?1:.78)*Xt.lerp(.6,1.05,n)*xn(o/42,.8,1.15),"dig",.8*Tt(o,38,64)):(cn.y.v+=.22,cn.pitch.v+=.35);if(ge&&(t.act==="set"?Ms({k:"c"}):jv(t.act)),nn?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(ge){Ye.tot[h][s]++,t.act==="spike"&&(Ye.top=Math.max(Ye.top,Ci)),a?Gt.note(Math.min(5,Ye.hash++)):Ye.hash=0,Pe.tap(Ye,{skill:h,grade:s,clean:c,shot:Fi,kmh:t.act==="spike"?Ci:t.act==="dig"?o:0,early:e<0});return}let u=Xg(Ye,{skill:h,grade:s,clean:c,shot:Fi,p:n,kmh:Ci,caught:o,his:ar});Rf=Ye.pts,a&&Gt.note(Ye.hash-1),u.zoneOn&&(Rt.zone=!0,_f=0),u.zoneOff&&(Rt.zone=!1),Pe.touch(Ye,u,{skill:h,grade:s,clean:c,shot:Fi,kmh:t.act==="spike"?Ci:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var _u=[{x:0,v:0},{x:0,v:0}],$r=new ye,bv=nt(),bf=nt(),af=nt(),Wv=nt(),qv=0,Pa=0,Xv=!1,Sf=9;function Sv(n,e,t=0){let i=e==="spike";di=(i?.085:.075)*n,Zl=(i?.2:.17)*n,vf=(i?1.75:1.35)*n,jl=(i?1.9:1.1)*n,yf=(i?1:.8)*n,ms=0,bf.copy(Ce.position),Wv.copy(xt),Sf=0,Xv=i,Pa=t,qv=i?t**2.4:.45*t**2,Sr.v=(i?.4:.34)*n,i?(cn.pitch.v-=6.4*n,cn.roll.v+=3.2*n,cn.yaw.v+=2.9*n,cn.y.v-=1.3*n,cn.z.v-=1.8*n,_u[1].v+=5*n):(cn.y.v-=2.9*n,cn.pitch.v-=4.2*n,cn.roll.v+=tr(-1.6,1.6),cn.z.v+=2.1*n,_u[0].v-=6.5*n,_u[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function Of(n){if(ge){L_(n||{spike:"A",set:"E",dig:"D"}[je[He].act]);return}Ri=nn=null,Le="dead",ri=-.75,Et=0,za=0,Wt.set(0,-or,0),Rt.zone=!1;let e=Yg(Ye,n||{spike:"A",set:"E",dig:"D"}[je[He].act]);Pe.cue(""),Pe.ground(Ye),e||(kf=!0)}function w_(){Ri=null,Le="dead",ri=-.95,Et=0,xt.addScaledVector(Wt,tt),xt.y=-xt.y*.55,xt.x*=.7,xt.z*=.7,Wt.set(0,-or,0),Gt.bounce(1),Gt.crowd(1);let n=jg(Ye);Rf=Ye.pts,Pe.cue(""),Pe.point(Ye,n)}function T_(){let n=nn;if(nn=null,Vv(n.k,Ce.position),ge&&n.kind==="net"&&je[(He+5)%6].who==="him"){xt.set(xt.x*.1,-.4,-.55),Ce.position.z=Ea-It*1.1,Ce.position.y=Math.min(Ce.position.y,cs-.12),si.hit(Ce.position,.34),Gt.net(1),Le="dead",ri=-99,Wt.set(0,-or,0);return}if(n.kind==="net"){xt.set(xt.x*.1,-.4,(Ce.position.z>Ea,1*.55)),Ce.position.z=Ea+It*1.1,Ce.position.y=Math.min(Ce.position.y,cs-.12),si.hit(Ce.position,.34),Gt.net(1),Pe.miss("In rete"),Of("A");return}si.hit(Ce.position,.13),Gt.net(.45),Pe.tape(),gn.copy(Ce.position),gn.y=Math.max(gn.y,cs+It),tt=0,Fe=n.d||tr(.72,.86),ge&&je[He].who==="him"&&Gf(Fe+ge.w.rtt),Wt.set(0,-or,0),xt.copy(jt).sub(gn).divideScalar(Fe).addScaledVector(Wt,-.5*Fe),Ua*=.3,Ci=Math.round(xt.length()*3.6)}var kf=!1,Bi=()=>performance.now()/1e3,_r=n=>Math.round(n*1e3)/1e3,Dn=null,Tr=null,ac=!1,Fo=!1,Hl=null,sf=!1,Ms=n=>Dn?.tx({n:ge?.n,...n}),wv=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),xi=()=>{let n=Tr?.seat||0;return[wv(Tr?.names[n])||"Tu",wv(Tr?.names[1-n])||"Avversario"]},gu=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),A_=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&gu(n.a,2,3)&&gu(n.c,3,900)&&gu(n.e,4,60)&&gu(n.w,2,3)&&(!n.shot||Object.hasOwn(yi,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),Vf=()=>{Ye.rally++,Ye.bestRally=Math.max(Ye.bestRally,Ye.rally),za=Ye.rally/2};function jv(n){let e=je[He],t=e.who==="me",i=t?[In,Pn]:[yn,vn],r=Math.max(0,Zl),a=t?Math.max(0,di)*.97+.68*(r>.17?r-.085:r*r/.34):0;nn?.kind==="tape"&&(nn.d=tr(.72,.86)),Ms({k:"h",act:n,i:(He+3)%6,d:_r(Fe),l:_r(a),a:i.map(_r),c:[-Wt.x,Wt.y,-Wt.z].map(_r),e:[_r(Ua),-_r(Qr.x),_r(Qr.y),-_r(Qr.z)],shot:n==="spike"?Fi:0,cut:-cc,w:Bn.me.map(_r),net:nn?{k:_r(nn.k),kind:nn.kind,d:nn.d}:0,hard:n==="spike"&&ge.kill?1:0}),t||Gf(Fe+ge.w.rtt)}function E_(n,e){let t=Fe-tt;ge.rx.length&&!ge.visto&&(ge.visto=!0,ge.media+=(xn(Bi()-ge.nom,-.04,.16)-ge.media)*.3,ge.due=Math.min(ge.due,Bi()+Math.max(.03,t/1.5)));let i=ge.due-Bi();return di>0?tt+e:i<=n?Math.min(Fe,tt+n*1.7):Math.min(Fe,tt+xn(t*n/i,e*.4,n*1.7))}function Gf(n){ge.nom=Bi()+n,ge.due=ge.nom+xn(ge.media+.02,0,.13),ge.visto=!1,ge.asked=0}function Tv(n,e){Le="play",Vf(),hc(Zt,n),Mt.mover.cut(n,0,je[Do(He)].act,2),br=n==="spike"?e:null,Gt.hit(br==="tip"?"set":n,br==="roll"?.45:br==="cut"?.75:.92,!1)}function C_(n){He=n.i,tt=0,mn=!1,_n=null,Et=0,ge.hard=!!n.hard,je[He].act==="dig"&&(ge.q=1);let e=je[He];Fe=n.d,gn.copy(Ce.position),[Bn.him[0],Bn.him[1]]=n.w,n.shot&&(ar=n.shot,Uo=n.cut),e.who==="me"?([In,Pn]=n.a,Fa(),ii={act:e.act,p:pt.predict(e.act,In,Pn,It),r:It},jt.copy(ni(ii.p.clone()))):([yn,vn]=n.a,Fa(),jt.copy(Mt.predict(e.act,yn,vn,It)),er={act:e.act,p:jt.clone(),r:It},jt.z-=qn,Gf(n.d+n.l)),Pt&&e.act==="spike"&&(jt.y+=No),Wt.set(...n.c),Ua=n.e[0],Qr.set(n.e[1],n.e[2],n.e[3]),xt.copy(jt).sub(gn).divideScalar(Fe).addScaledVector(Wt,-.5*Fe),nn=n.net||null,Lf=Ci,Ci=Math.round(xt.length()*3.6);let t=e.act==="dig"&&n.shot&&yi[n.shot];e.who==="me"&&t&&!t.time&&Gt.rush(Fe),n.act!=="set"&&(Sr.v=n.act==="spike"?.24:.13,Sr.dir.copy(xt).normalize()),Pe.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&Pt<2?t.name:"")}function R_(){for(;;){let n=ge.rx[0];if(!n)return;if(n.n!==ge.n){ge.rx.shift();continue}let e=Le==="play"?je[He].who==="him"&&Et<=0&&tt>=Fe-1e-4:Le==="dead"&&ri>=.45&&ge.serve!==ge.seat&&tt>=Fe-.02;if(n.k==="c"){if(!e)return;ge.rx.shift(),Tv("set"),Et=$l,Pf.copy(Ce.position),If.copy(Ce.position).add(nt(0,.085,.045))}else{if(n.act==="set"){if(!(Le==="play"&&Et>0&&Et<=.001))return}else{if(!e)return;Tv(n.act,n.shot)}ge.rx.shift(),C_(n)}}}function L_(n){Le="dead",ri=-99,Et=0,nn=null,_n=null,Wt.set(0,-or,0),Ye.tot[n]["="]++,Ye.hash=0,na(),Ms({k:"f",why:n}),Pe.cue("")}function P_(){let n=ge.serve===ge.seat;He=ge.tre?n?0:3:n?2:5,tt=0,Fe=1,Et=0,mn=!0,nn=_n=null,ge.free=!0,ge.asked=0,ge.hard=!1,ge.q=1,Ye.rally=0,za=0,n?([In,Pn]=Bn.me,Fa(),ii={act:"set",p:pt.predict("set",In,Pn,It),r:It},nr.copy(ni(ii.p.clone())),Co().cut(yt.act,yt.t,"set",1)):([yn,vn]=Bn.him,Fa(),er={act:"set",p:Mt.predict("set",yn,vn,It),r:It},nr.copy(er.p),nr.z-=qn,Mt.mover.cut(Zt.act,Zt.t,"set",1)),Pe.cue("")}function I_(){Le="play",Ce.position.copy(nr),Ua=2,Vf(),ii.p=ni(Ce.position.clone()),hc(yt,"set"),Co().cut("set",0,je[Do(He)].act,2),vs=null,Jl=1,Gt.hit("set",.5,!0),Ms({k:"c"}),Nf("set","me",1)}function wf(n){Pe.contro(null),Le="dead",ri=-1e9,Et=0,nn=_n=null,ge.rx.length=0,na(),Pe.cue(""),Pe.clear(),Pe.hold(n)}function Yv(n){ge.n=n.n,ge.serve=n.serve,ge.score=n.score,ge.rx.length=0,ge.over=!1,Le="dead",ri=-1.25,xt.set(0,0,0),Wt.set(0,-or,0),Et=0,nn=_n=Ri=null,na(),Pe.hold(""),Pe.score(ge),Pe.say("+",n.serve===ge.seat?"Batti tu":`Batte ${xi()[1]}`,n.score[0]+n.score[1]?"":"Si va a 7, con due di scarto",1.9)}function D_(n){let e=Tr.cfg;Pt=e.mode,si.mode=Pt,Lu=Uf[Pt?1:0],pt.run=Mt.run=Pt>0,je=e.tre?m_:Cf,ge={w:Dn,tre:e.tre,seat:Tr.seat,rx:[],q:1,hard:!1,free:!1,due:0,nom:0,media:.02,visto:!1,cfg:e,his:null},Dn.active=!0,Ye=hu(3,Pt,Mr),Ye.vs=!0,xo(),Rt.live=!0,Rt.vol=$e.vol/100,Rt.zone=!1,wr=!1,pt.onStep=qf,Mt.onStep=(t,i)=>Gt.step(i,!1),document.activeElement?.blur(),Bn.me=[0,Pt?-.4:0],Bn.him=[0,Pt?-.4:0],In=Pn=yn=vn=0,Ce.position.set(0,It,-qn/2-.4),Pe.duel(null),Pe.titolo(""),(document.hidden||!document.hasFocus())&&Pe.notifica(`${xi()[1]} ha accettato`,"La partita sta per cominciare."),Pe.play(Ye),Yv(n),ri=-2.95,Pe.clear(),Pe.contro(xi(),e,t=>{Gt.note(t?4:9,t?.11:.14),t||Pe.say("+",n.serve===ge?.seat?"Batti tu":`Batte ${xi()[1]}`,"Si va a 7, con due di scarto",1.6)})}function U_(n){let e=n.to===ge.seat;ge.n=n.n,ge.serve=n.serve,ge.score=n.score,ge.rx.length=0,Le==="play"&&(xt.addScaledVector(Wt,tt),Wt.set(0,-or,0)),Le="dead",ri=n.win?-1.9:-1.35,Et=0,nn=_n=null,na(),ge.over=n.win,n.win&&Ms({k:"s",tot:Ye.tot,top:Ye.top,best:Ye.bestRally}),Pe.cue(""),Pe.score(ge);let t={A:"in attacco",E:"in alzata",D:"in difesa"}[n.why]||"";Pe.say(e?"#":"=",e?"Punto tuo!":"Punto suo",`${e?`${xi()[1]} sbaglia`:"Errore"} ${t}`,1.7)}function $v(){Le="over",Rt.zone=!1,Rt.live=!1,Dn.active=!1,Pe.endVs({score:ge.score,seat:ge.seat,names:xi(),mine:{tot:Ye.tot,top:Ye.top},his:ge.his,best:Ye.bestRally,cfg:ge.cfg,resa:ge.resa,fluido:i1(),solo:$e.fluido}),Pe.hold(""),!ge.resa&&ge.score[ge.seat]>ge.score[1-ge.seat]&&Gt.fanfare()}async function Zv(n){if(n.place!==Mr&&await Po(n.place),await tc(n.ball),Pt=n.mode,si.mode=n.mode,Le==="menu"||Le==="over"){let e=si.mode;Na(1/60),Yf(),rr(1/60),si.mode=e}}async function Hf(){if(sf=!0,!Hl){for(;sf;){sf=!1,Hl=Zv(Tr.cfg);try{await Hl}catch(n){console.error(n),Pe.duelNote("La sala non si carica, riprova"),Hl=null;return}Hl=null}Dn&&Fo&&!document.hidden&&Dn.tx({k:"ok"})}}function N_(n){if(n.k==="room"){let e=1-n.seat,t=Tr,i=n.on[e],r=i&&n.ready[e];Tr=n,!ge&&!ac&&n.phase==="lobby"&&(r&&!t?.ready[e]?Av(1):i&&!t?.on[e]?Av(0):!i&&t?.on[e]&&Pe.titolo("")),Pe.duelRoom(n,xi(),ac),ge&&Le==="over"&&Pe.rematch(n,xi()),Fo&&!n.ready[n.seat]&&(n.phase!=="end"||ge?.bis)&&Hf();return}if(n.k==="go"){if(!Tr)return;!ge||ge.over||Le==="over"?D_(n):Yv(n);return}if(n.k==="no"){let e={vuota:"Questo invito \xE8 scaduto: chiedine uno nuovo",piena:"La sfida \xE8 gi\xE0 iniziata con un altro giocatore",doppia:"La sfida \xE8 aperta in un'altra scheda"}[n.why];Dn=null,ge&&Wf(),Pe.duel({guest:!0,dead:e});return}if(n.k==="bye"){ge&&Le==="over"&&Pe.rematch(null,xi());return}if(!ge){n.k==="giu"&&Pe.duelNote("Non riesco a collegarmi, riprovo\u2026");return}n.k==="giu"?Le!=="over"&&wf("Linea caduta, mi ricollego"):n.k==="wait"?Le!=="over"&&wf(n.who===ge.seat?"Riprendo la partita":n.off?`${xi()[1]} si \xE8 scollegato, aspetto che torni`:`${xi()[1]} ha messo in pausa`):n.k==="c"||n.k==="h"?A_(n)&&ge.rx.length<12?ge.rx.push(n):window.SCARTO=n:n.k==="p"?U_(n):n.k==="via"?(Le!=="over"&&(ge.resa=!0,$v()),Pe.rematch(null,xi())):n.k==="s"&&(ge.his=n,Le==="over"&&Pe.hisStats(n))}function Av(n){let e=xi()[1]==="Avversario"?"Il tuo avversario":xi()[1],t=n?`${e} ha accettato`:`${e} \xE8 arrivato`;(n?[5,7,9]:[3,5]).forEach((i,r)=>setTimeout(()=>Gt.note(i,.13),r*130));try{navigator.vibrate?.(n?[60,60,60,60,140]:[60])}catch{}Pe.titolo(t),(document.hidden||!document.hasFocus())&&Pe.notifica(t,n?"Torna sul gioco: si comincia appena rientri.":"Sta per accettare la sfida.")}function F_(){document.hidden?(Dn.tx({k:"away"}),ge&&Le!=="over"&&wf("")):(Dn.nudge(),ge&&(Rt.live=Le!=="over"),Fo&&(Le!=="over"||ge?.bis)&&Hf())}function z_({code:n,guest:e,name:t,tre:i}){ac=!!e,Fo=!e;let r=n||ov();return Dn?.close(),Dn=hv(r,()=>({n:$e.nome||"",host:!ac,cfg:{mode:$e.mode,tre:$e.tre,place:$e.place,ball:$e.ball}}),N_),cv(r)}function B_(){xo(),Fo=!0,Dn?.tx({k:"nome",n:$e.nome||""}),Hf()}function O_(){jr($e),Dn&&!ac&&!ge&&Dn.tx({k:"cfg",cfg:{mode:$e.mode,tre:$e.tre,place:$e.place,ball:$e.ball}})}function k_(){ge&&(ge.bis=!0,Dn?.tx({k:"ok"}))}async function Wf(){let n=ge;Dn?.bye(),Dn=Tr=null,Fo=!1,ge=null,Pe.contro(null),Pe.titolo(""),je=Cf,location.hash.startsWith("#sfida")&&history.replaceState(null,"",location.pathname+location.search),Pe.hold(""),Pe.duel(null),(n||Mr!==$e.place||vu!==$e.ball||si.mode!==$e.mode)&&(Le="menu",Rt.live=!1,na(),Xf(),uc(),Pe.menu(!1),ti=Jr=0,await Zv($e).catch(()=>{}))}function V_(){kf=!1,Le="over",Rt.zone=!1,Rt.live=!1;let n=Qg($e,Ye);Pe.end(Ye,n),n.promo&&Gt.fanfare()}var G_=()=>cc,H_=()=>je[He].act==="dig"?Ci:Lf;function Ev(){let n=je[He];hc(Zt,n.act),Mt.mover.cut(n.act,0,je[Do(He)].act,2),br=n.act==="spike"?ar:null,Gt.hit(br==="tip"?"set":n.act,br==="roll"?.45:br==="cut"?.75:.92,!1),Nf(n.act,"him")}var Wl=nt();function W_(n){let e=je[He],t=Le==="play"&&e.who==="me"&&!mn&&!_n&&Et<=0&&Fe-tt<.8&&!Ov();t&&(Ge.toScreen(jt,Wl),Pe.at(Wl.x,Wl.y)),Pe.marker(t?{x:Wl.x,y:Wl.y,left:Fe-tt,win:Ro(e.act,0)}:null,n)}var q_=()=>Le!=="play",ql=nt(0,-9,0),Cv=nt(),Rv=nt(),of=0,lf=nt(),Qr=nt(1,.2,0).normalize(),Xl=nt(),Ua=3,cf=0,Jl=0,hf=0,wo=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),cn={y:wo(4.2,.72),pitch:wo(4.6,.7),roll:wo(4,.72),yaw:wo(4.4,.72),x:wo(3.6,.8),z:wo(3.4,.75)},Ai=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function qf(n,e){cn.y.v-=.14*e,cn.pitch.v-=.05*e,cn.roll.v+=n*.06*e,Gt.step(e,!0)}var To=(n,e,t,i)=>Math.sin(gs*n*.09+i)*.6+Math.sin(gs*e*.09+i*2.1)*.4;function X_(n,e,t,i){let r=Le==="play"&&je[He].who==="me"&&t==="spike"&&!mn&&Et<=0;rc&&r&&!_n&&(Da=Math.min(1,Da+e/S_));let a=r&&(rc||_n)?Tt(_n?_n.p:Da,0,1):0;Ia+=(a-Ia)*(1-Math.exp(-e*(a>Ia?14:9)));let s=Ia*(1-Tt(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function Lv(n,e,t,i){let r=Tt(e,.4,.85)*Tt(t,.35,.95),a=i?1:.4,s=Math.sin(gs*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(gs*1.9+i),n[1]+=r*(3+.7*a*Math.sin(gs*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(gs*1.9+i+.5),n}function Pv(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=Tt(t.t,0,.07)*(1-Tt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function j_(n,e,t){if(e!=="spike"||!yi[ar].time||t>.6)return n;let i=Tt(.6-t,0,.28)*(ar==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var Iv=(n,e,t)=>n+Xt.clamp(e-n,-9*t,14*t);function Na(n){let e=n;di>0?(di-=n,e=n*.03):Zl>0&&(Zl-=n,e=n*Xt.lerp(1,.32,xn(Zl/.17,0,1)));let t=(b,U)=>b&&U<.34?b==="tip"?.45:b==="roll"?.72:1:1;ge&&R_(),gs+=e,Zt.t+=e*t(br,Zt.t),yt.t+=e*t(vs,yt.t);{let b=Ye.zone&&Le==="play"?1:0;Kr+=(b-Kr)*(1-Math.exp(-n*(b?2.2:5))),Kr<.002&&(Kr=0),ec.zone=ta.zone=Ge.zone=Kr,b&&(_f-=n)<=0&&(_f=1.05,Gt.heart())}if(Le==="play"&&Et>0){Et-=e;let b=1-Math.max(0,Et)/$l;Ce.position.lerpVectors(Pf,If,b*b),Ce.position.y-=Math.sin(Math.min(1,b*2)*Math.PI)*.018,Et<=0&&ge&&je[He].who==="him"?Et=5e-4:Et<=0&&(Ua=.8,kv((He+1)%6,Ce.position.clone(),mf),mf=1,ge&&jv("set"))}else if(Le==="play"){let b=je[He],U=ge&&b.who==="him";U?tt=E_(n,e):tt+=e*(_n?_n.rate:1);let z=(b.act==="dig"?.045:.12)/Math.hypot(xt.x+Wt.x*Fe,xt.y+Wt.y*Fe,xt.z);Vv(U&&tt>=Fe?Fe+z*(1-Math.exp(-Math.max(0,Bi()-ge.due)/z)):tt<=Fe?tt:b.who==="me"?Fe+z*(1-Math.exp((Fe-tt)/z)):Fe,lf),Ce.position.copy(lf),nn&&tt>=nn.k?T_():(b.who==="me"&&!mn&&tt>Fe&&(ii.p.copy(ni(lf.clone())),ii.p.y-=ti),_n&&tt>=Fe?(tt=Fe,Ce.position.copy(jt),Hv(_n.p,_n.err)):U?Bi()-Math.max(ge.due,ge.asked||0)>3.5&&(ge.asked=Bi(),Ms({k:"x"})):b.who==="him"&&tt>=Fe?(Ce.position.copy(jt),Ri?w_():Ev()):b.who==="me"&&!mn&&tt>Fe+Ro(b.act,1)&&(mn=!0,hc(yt,b.act),yt.t=tt-Fe,Pe.miss("Non l'hai toccata"),Gt.swing(),gn.copy(Ce.position),xt.addScaledVector(Wt,tt),tt=0,Of()))}else if(Le==="dead")if(ri+=e,ri<.45&&ri-e<=.45)xt.y-=or*e,Ce.position.addScaledVector(xt,e),Ce.position.y<It&&(Ce.position.y=It,xt.y<-.6&&Gt.bounce(Math.min(1,-xt.y/6)),xt.y*=-.62,xt.x*=.8,xt.z*=.8);else{if(ge?.over){$v();return}if(kf){V_();return}ri-e<.45&&(Pe.clear(),Gv()),tt+=e;let b=Math.min(1,tt/Fe),U=b<.35?0:(b-.35)/.65;Ce.position.set(nr.x,nr.y,nr.z);let z=1.08;b<.35?Ce.position.y=z:Ce.position.y=z+(nr.y-z)*U+4*.55*U*(1-U);let H=ge&&ge.serve===ge.seat;Ce.position.z+=(H?-.1:.1)*(1-U),ge?b>=1&&H?I_():tt>Fe+4&&Bi()-(ge.asked||0)>4&&(ge.asked=Bi(),Ms({k:"x"})):b>=1&&(Le="play",Ce.position.copy(nr),Ua=2,Ev())}else Le==="menu"&&Ce.position.set(0,1.05,-qn+.32);Ce.rotateOnWorldAxis(Qr,e*Ua),Sr.v*=Math.exp(-e*26),zv(),yu.copy(xt),Le==="play"&&yu.addScaledVector(Wt,tt),s_(yu.length()),nc.position.set(Ce.position.x,.006,Ce.position.z),nc.material.opacity=ir?0:Xt.clamp(1-Ce.position.y/4,.15,1),si.update(e),M_(e);let i="set",r=9,a="spike",s=9;if(Le==="play"){if([i,r]=Mv("him"),[a,s]=Mv("me"),je[He].who==="me"&&mn&&Et>0)s=9;else if(je[He].who==="me"&&!mn){let b=a==="spike"?.035:.012;s<b&&(s=b*Math.exp((s-b)/b*.5))}}else Le==="dead"&&ri>=.45&&(ge&&ge.serve===ge.seat?(a="set",s=Math.max(.001,Fe-tt)):r=Math.max(.001,Fe-tt));if(Le==="play"&&Et>0)if(je[He].who==="him"){let b=Do(He);i=je[b].act,r=9}else a=je[Do(He)].act,s=9;Mt.feet(e,Zt.act,Zt.t,Zt.id,i,r,"n"+xf+i+(Le==="dead"),yn,vn);{let b=xv(Zt,i,r),U=xv(yt,a,s);ti>.05&&U<=.05&&qf(1,1.5),Jr>.05&&b<=.05&&Gt.step(1,!1),Jr=b,ti=U,xs.position.y=Jr,_s.position.y=ti,Mt.air=Tt(Jr,.02,No*.75),pt.air=Tt(ti,.02,No*.75)}Xl.copy(Ce.position),Xl.z+=qn,Xl.y-=Jr;let o=Math.max(er&&i===er.act&&r<9?zp(i,0,r):0,Zt.act&&Zt.t<.2?1-Tt(Zt.t,Zt.act==="set"?$l:0,Zt.act==="set"?.18:.11):0);cf=Iv(cf,o,e);let l=er?{...er,p:Zt.t<.2&&Et>0&&je[He].who==="him"?Xl:er.p}:null;Mt.pose(_v(Pv(j_(Lv(Mt.mover.update(e,Zt.act,Zt.t,i,r),Zt.t,r,1.3),i,r),br,Zt,Uo),Zt,i,r),e,Xl,l,cf);let c=Math.max(ii&&a===ii.act&&(!mn||Le==="dead"&&ge&&ri>=.45)&&s<9?zp(a,0,s):0,yt.t<.2?1-Tt(yt.t,yt.act==="set"?$l:0,yt.act==="set"?.2:.11):0);Jl=Iv(Jl,c,e),pt.feet(e,yt.act,yt.t,yt.id,a,s,"m"+xf+a+(Le==="dead"),In,Pn);let h=Lv(Co().update(e,yt.act,yt.t,a,s),yt.t,s,0),u=ni(Ce.position.clone());u.y-=ti,X_(h,e,a,s),Pv(h,vs,yt,cc),_v(h,yt,a,s),pt.pose(h,e,u,ii?{...ii,p:Et>0&&je[He].who==="me"?u:ii.p}:null,Jl);for(let[b,U]of[[0,"L"],[1,"R"]]){let z=_u[b],H=n/4;for(let Y=0;Y<4;Y++)z.v+=(-7100*z.x-58*z.v)*H*(di>0?.12:1),z.x+=z.v*H*(di>0?.12:1);pt.side[U].arm.jolt=z.x}f_(),d_(pt,Ki),Ki.y+=ti,lc.position.set(Ki.x,Ki.y+.02,Ki.z+.17);for(let b in cn){let U=cn[b],z=4,H=e/z;for(let Y=0;Y<z;Y++)U.v+=(-U.k*U.x-U.c*U.v)*H,U.x+=U.v*H}let d=Ce.position.x-Ki.x,f=Ce.position.y-Ki.y,m=Math.max(.8,Ki.z-Ce.position.z),v=Le==="play"&&je[He].who==="me",p=v&&je[He].act==="dig"&&!mn?Tt(-(Fe-tt),-.45,-.12):yt.act==="dig"&&yt.t<.5?1-Tt(yt.t,.25,.5):0,g=Le==="menu"?-.03:xn(Math.atan2(f,m)*.34-.05,-.26,.36);g+=(-.2-g)*p;let y=v&&yt.act==="set"&&Et>0||v&&je[He].act==="set"&&!mn?Tt(-(Fe-tt),-.65,-.15):yt.act==="set"&&yt.t<.3?1-Tt(yt.t,.1,.3):0;g+=(.16-g)*y;{let b=ge?.tre&&v&&!mn&&je[(He+5)%6].who==="me"&&Et<=0?Tt(Fe-tt,.1,.34):0;hf+=(b-hf)*(1-Math.exp(-e*9)),g+=(xn(Math.atan2(f,m)*.62,-.1,.62)-g)*hf}Yl+=(p-Yl)*(1-Math.exp(-e*9)),Ge.back=.4-.33*Yl-.12*y,nf+=(g-nf)*(1-Math.exp(-e*8)),rf+=(xn((-Math.atan2(d,m)-pt.face)*(v&&je[He].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-rf)*(1-Math.exp(-e*8));let x=Tt(pt.hip.distanceTo(Cv)/Math.max(e,.001),.6,2.2);Cv.copy(pt.hip),of+=(x-of)*(1-Math.exp(-e*7));let M=Ai*(9e-4+.0016*of),E=new En().setFromQuaternion(pt.W[2],"YXZ");{let b=Math.max(1-Tt(yt.t,.2,.45),v&&!mn?Tt(-(Fe-tt),-.4,-.15):0),U=ql.distanceTo(Ki)>.6;ql.lerp(Ki,U?1:1-Math.exp(-e*Xt.lerp(11,60,b)))}en.position.set(ql.x+cn.x.x*Ai+To(17,29,43,1)*M*.8,ql.y+cn.y.x*Ai+To(19,31,47,2)*M*.9,ql.z+cn.z.x*Ai+To(15,27,41,3)*M*.6),en.rotation.set(nf+cn.pitch.x*Ai+To(21,33,52,4)*M,pt.face+rf+cn.yaw.x*Ai+To(18,31,49,5)*M,-E.z*.45*Ai+cn.roll.x*Ai+To(16,28,45,6)*M*1.2),di<=0&&(vf*=Math.exp(-n*6.2),jl*=Math.exp(-n*Xt.lerp(9,4.6,Pa)),jl<.06&&(jl=0)),yf*=Math.exp(-n*(di>0?1:9)),ms+=n,Ge.kick=1-xn(.115*vf*Ai,0,.205)+.075*Ia*Ai,Ge.hit=yf*Ai,Ge.freeze=di>0;{let b=qv*Ai,U=ms/.6;Ge.toScreen(bf,bv,$r),Ge.rings[0].set($r.x,$r.y,.19+(.45+.85*b)*(1-Math.exp(-ms*4.2)),U<1?b*Tt(ms,0,.07)*(1-U)**1.4:0),di<=0&&(Sf+=e),[.035,.08,.14].forEach((z,H)=>{let Y=Sf-z,te=Ge.rings[H+1];if(!Xv||b<=0||Y<=0||Y>.46){te.w=0;return}af.copy(bf).addScaledVector(Wv,z);let ee=af.distanceTo(en.position);Ge.toScreen(af,bv,$r),te.set($r.x,$r.y,(It*1.35+.5*(1-Math.exp(-Y*6)))/Math.max(.5,ee),b*.95*Tt(Y,0,.08)*(1-Y/.46)**1.4)}),Ge.flutter.value.set(.0075*b*Math.exp(-ms*5.5),ms)}Ge.rush=(ir?1:.6)*Ai*(.045+.06*Pa)*jl,Ge.toScreen(xs.position.clone().setY(1.3),Rv,Ge.focus);let w=yt.act!=="set"&&!q_()?(.45+1.05*Pa)*(1-Tt(yt.t,.1+.08*Pa,.34+.16*Pa)):0,A=v&&!mn&&je[He].act==="spike"?Tt(-(Fe-tt),-.15,-.03)*(.35+.95*Ia):0;{let b=Ce.position.distanceTo(en.position);Ge.toScreen(Ce.position,Rv,$r),Ge.keep.set($r.x,$r.y,It/Math.max(.3,b)*1.25,di>0?1:0),Ge.him.copy(ei.him)}Ge.shutter=.04*Math.max(w,A),Ge.cap=di>0?.05+.09*Pa:A>w?.08+.12*Ia:.07+.33*Pa,Ge.ball.set(Ce.position.x,Ce.position.y,Ce.position.z,It*(1-Sr.v*.3)),[[Mt,1],[pt,-1]].forEach(([b,U],z)=>["L","R"].forEach((H,Y)=>{let te=b.side[H].foot.p;ei.feet[z*2+Y].set(te.x*U,te.y+(b.side[H].foot.lift||0)+(z?Jr:ti)*1,te.z*U-(z?0:qn),.17)})),Ge.cull.length||Ge.cull.push({o:Mt.root,s:new Nn(nt(),1.5)},{o:pt.root,s:new Nn(nt(),.86)}),Ge.cull[0].s.center.set(Mt.hip.x,1.1+Jr,Mt.hip.z-qn),Ge.cull[1].s.center.set(-pt.hip.x,.72+ti,-pt.hip.z),ei.him.set(Mt.hip.x,0,Mt.hip.z-qn,Ql),ei.ball.set(Ce.position.x,Ce.position.y,Ce.position.z,It),W_(n)}var sr=null,Tf=0,Pu=null,ea=[],zo=new Set;function Y_(){for(let o of["Down","Up","Left","Right"])if(zo.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=ea.findIndex(o=>n-o[0]<140),t=ea.at(-1),i=ea[Math.max(0,e-1)];if(ea=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var Xf=()=>{sr=null,ai=[0,0]},hn=null,Dv=(n,e)=>{let t=n/(hn?44:70),i=-e/(hn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},uc=()=>{hn=null,ai=[0,0],Pe.stick(null)};addEventListener("pointerdown",n=>{if(Le==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!hn&&n.clientX<innerWidth*.42){hn={id:n.pointerId,o:[n.clientX,n.clientY]},Pe.stick(hn.o,hn.o);return}zi={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(Le==="menu"||Le==="over"||wr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!hn&&n.clientX<innerWidth*.42){hn={id:n.pointerId,o:[n.clientX,n.clientY]},Pe.stick(hn.o,hn.o);return}sr===null&&(Pu=n.pointerId,sr=n.clientX,Tf=n.clientY,ea=[[performance.now(),sr,Tf]],Ff())}});addEventListener("pointermove",n=>{if(hn&&n.pointerId===hn.id){ai=Dv(n.clientX-hn.o[0],n.clientY-hn.o[1]),Pe.stick(hn.o,[n.clientX,n.clientY]);return}if(zi&&n.pointerId===zi.id){let e=2.6/Math.min(innerWidth,innerHeight);tn.yaw+=(n.clientX-zi.x)*e,tn.pitch=xn(tn.pitch+(n.clientY-zi.y)*e,-1.2,1.25),zi.x=n.clientX,zi.y=n.clientY;return}sr===null||n.pointerId!==Pu||(ea.push([performance.now(),n.clientX,n.clientY]),ea.length>40&&ea.shift(),n.pointerType!=="touch"&&(ai=Dv(n.clientX-sr,n.clientY-Tf)),Math.abs(n.clientX-sr)>42&&(ic=Math.sign(n.clientX-sr)))});addEventListener("pointerup",n=>{if(zi?.id===n.pointerId){zi=null;return}if(hn&&n.pointerId===hn.id){uc();return}n.pointerId===Pu&&sr!==null&&(ea.push([performance.now(),n.clientX,n.clientY]),sr=null,hn||(ai=[0,0]),zf())});addEventListener("pointercancel",n=>{zi?.id===n.pointerId&&(zi=null),hn&&n.pointerId===hn.id?uc():n.pointerId===Pu&&(sr=null,hn||(ai=[0,0]),na())});var Bo=new Set,Af={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},Jv=()=>{let n=0,e=0;for(let i of Bo)n+=Af[i][0],e+=Af[i][1];let t=Math.hypot(n,e)||1;ai=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{Kv=e.shiftKey});addEventListener("keydown",n=>{Af[n.code]&&(Bo.add(n.code),Jv())});addEventListener("keyup",n=>{Bo.delete(n.code)&&Jv()});addEventListener("blur",()=>{Bo.clear(),zo.clear(),Xf(),na()});addEventListener("keydown",n=>{if(n.code==="Space"&&Le==="visit"){n.preventDefault();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((Le==="menu"||Le==="over")&&dc&&!wr&&!ge&&!Pe.panel()&&n.target.tagName!=="INPUT"?Iu():wr||Ff())),n.code.startsWith("Arrow")&&(zo.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(ic=-1),n.code==="ArrowRight"&&(ic=1),n.code==="Escape"&&!Pe.panel()&&(wr?n1():pc())});addEventListener("keyup",n=>{n.code==="Space"&&zf(),zo.delete(n.code)});var dc=!1;function Iu(){dc&&(xo(),Rt.live=!0,Rt.vol=$e.vol/100,Rt.zone=!1,wr=!1,pt.onStep=qf,Mt.onStep=(n,e)=>Gt.step(e,!1),document.activeElement?.blur(),b_())}function $_(n){ir=n,_i.castShadow=ir,ec.fine=ir,Lo(),i_("q").textContent="Qualit\xE0: "+(ir?"alta":"veloce")}var Kv=!1,zi=null,uf=0,Qv=1,e1=n=>{for(let e of[xs,_s,Cu,Ce,lc,nc])e.visible=!n;if(n)for(let e of bu)e.visible=!1};async function jf(){await tu().catch(()=>{}),gi.relief.value=ir?1:0,gi.ampio.value=matchMedia("(pointer:coarse)").matches&&($e.place==="panini"||$e.place==="mandela")?0:1,ec.vicino=!0,Mr==="palestra"?tn.gym():(await tn.load(Mr,On),tn.place(ta.cfg),Mr==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{tn.spots[t]&&(tn.spots[t].name=e)})),xo(),Rt.live=!0,Rt.vol=$e.vol/100,Rt.zone=!1,Le="visit",wr=!1,e1(!0);let n=Mr!=="palestra";tn.group.visible=n,ta.walls=!n,si.mode=1,Kr=0,ec.zone=ta.zone=Ge.zone=0,Qv=Ge.dof,Ge.dof=0;for(let e of ei.feet)e.set(0,-9,-900,.16);ei.him.set(0,0,-900,1.78),ei.ball.set(0,-9,-900,.1),Ge.him.copy(ei.him),Ge.rig=null,Object.assign(Ge,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of Ge.rings)e.w=0;Ge.keep.w=0,tn.go(0),Pe.visit(tn.spots.map(e=>e.name),e=>tn.go(e)),document.activeElement?.blur()}function t1(){Le="menu",ec.vicino=!1,gi.relief.value=0,Ge.kick=1,e1(!1),tn.group.visible=!1,ta.walls=!0,si.mode=$e.mode,Ge.dof=Qv,Ge.rig=Io,Rt.live=!1,zi=null,ai=[0,0],Bo.clear(),uc(),Pe.menu(!1),Na(1/60)}function Tu(n){si.update(n);let e=zo,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);tn.yaw+=t*1.7*n,tn.pitch=xn(tn.pitch+i*1.2*n,-1.2,1.25);let r=tn.update(n,ai[0],ai[1],Kv);uf+=r,uf>.78&&(uf=0,Gt.step(.7,!0)),tn.eye(en.position),en.rotation.set(tn.pitch,tn.yaw,0)}function pc(){if(Le==="visit"){t1();return}if(ge){Bi()-(ge.esc||-9)<3?Wf():(ge.esc=Bi(),Pe.note("Tocca di nuovo per abbandonare la sfida"));return}Le!=="play"&&Le!=="dead"||(wr=!0,na(),Xf(),uc(),Rt.zone=!1,Rt.live=!1,Pe.menu(!0))}function n1(){wr=!1,Rt.live=!0,document.activeElement?.blur(),document.body.className="play"+(Ye.zone?" zone":""),Rt.zone=!!Ye.zone}var Pe=rv({save:$e,go:Iu,resume:n1,pause:pc,onCat:()=>jr($e),onVisit:()=>jf(),duel:{can:Qp,open:z_,accept:B_,change:O_,leave:()=>Wf(),again:k_},onPick:async(n,e)=>{n==="mode"?($e.mode=e,jr($e),si.mode=e):n==="place"?(await Po(e),$e.place=e,jr($e)):(await tc(e),$e.ball=e,jr($e)),dc&&(Na(1/60),n!=="mode"&&Yf(),rr(1/60))},audio:n=>{$e.vol=n,jr($e),Rt.vol=n/100},toggles:{q:()=>(Ge.scale=1,Eo=0,$_(!ir),"Qualit\xE0: "+(ir?"alta":"veloce")),lens:()=>(Ge.wide=!Ge.wide,Lo(),"Ottica: "+(Ge.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if(Dn){F_(),document.hidden&&ge&&Rt.sleep();return}document.hidden?(Le==="visit"?(Bo.clear(),zo.clear(),ai=[0,0]):pc(),Rt.sleep()):Le==="visit"&&(Rt.live=!0)});function Yf(){let n=[];Dt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),Ge.warm=!0,rr(1/60),rr(1/60),Ge.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var df=performance.now(),Kl=!1,Eo=0,Uv=0,Ao=[],Qi={n:0,s:0,k:0,di:null},i1=()=>Qi.n>300?{fps:Math.round(Qi.n/Qi.s),salti:Math.round(Qi.k/Qi.s*60)}:null;function Z_(n){let e=ge||"solo";if(Qi.di!==e){let t=Qi.di==="solo"&&i1();t&&($e.fluido=t),Object.assign(Qi,{n:0,s:0,k:0,di:e})}Qi.n++,Qi.s+=n,n>.025&&Qi.k++}function Ef(n){let e=(n-df)/1e3,t=Math.min(.05,e);if(df=n,(Le==="menu"||Le==="over")&&e<.08&&!Kl){df=n-e*1e3,requestAnimationFrame(Ef);return}if(Le==="visit"&&!Kl)Tu(t),rr(t);else if(!Kl&&!wr&&!Pe.busy&&Io.length&&(Le==="play"&&e<.5&&Z_(e),Na(t),rr(t),Le==="play"&&e<.25&&Eo<3&&(Ao.push(e),Ao.length>=150&&je[He].who==="him"&&je[He].act!=="dig"))){Ao.sort((r,a)=>r-a);let i=Ao[Ao.length>>1];Ao.length=0,Eo&&Math.abs(i-Uv)<.0012?(Eo=9,Ge.scale=1,Lo()):i>.025&&Eo<2&&(Eo++,Uv=i,Ge.scale*=.86,Lo())}requestAnimationFrame(Ef)}var J_=async()=>{await tc($e.ball).catch(()=>($e.ball="v200w",tc())),$e.place!=="palestra"&&await Po($e.place).catch(()=>($e.place="palestra",Po("palestra"))),si.mode=$e.mode},pf=0,ff=n=>n.then(e=>(pf++,window.avvio?.(.42+pf*.15,["","Gonfio il pallone","Monto la rete","Accendo le luci"][pf]),e));window.avvio?.(.42);Promise.all([ff(h_()),ff(o_()),ff(J_())]).then(async()=>{window.avvio?.(1,"Accendo le luci"),await new Promise(n=>setTimeout(n,60)),dc=!0,Na(1/60),Yf();{let n=Qp&&lv();n&&Pe.duel({guest:!0,code:n})}if(Pe.ready(),requestAnimationFrame(Ef),location.hash.startsWith("#misura")){let n=$e.place;Kl=!0,av({gl:On.getContext(),relief:e=>{gi.relief.value=e},async play(e){await tu(),await Po(e),$e.place=e,Iu();for(let t=0;t<30;t++)Na(1/60);for(let t=0;t<4;t++)rr(1/60)},playStep(){Na(1/900),rr(1/60)},stop(){Le!=="menu"&&pc()},async visit(e){await jf(),tn.go(2);for(let t=0;t<4;t++)Tu(1/60),rr(1/60)},visitStep(){tn.yaw+=.012,Tu(1/60),rr(1/60)},leave(){t1(),$e.place=n}},ps.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Pe.fail("Errore di caricamento")});On.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#misura"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(jr($e),location.reload()):(pc(),Pe.fail("Memoria del telefono esaurita: chiudi qualche app e riapri"))});location.hash==="#test"&&(window.vp={vs:()=>ge,filo:()=>Dn,judged:()=>mn,due:()=>ge&&ge.due-Bi(),steps:()=>je[He],setCharge:n=>{Da=n},visit:tn,micU:gi,loadMicro:tu,gl:()=>On.getContext(),enter:jf,stroll:(n,e=0,t=0)=>{ai=[e,t],Tu(n)},audio:Rt,pickBall:tc,lastNet:()=>Bv,place:Po,mode:n=>{$e.mode=n},dbg:()=>({off:[+(-pt.hip.x+In).toFixed(2),+(pt.hip.z-Pn).toFixed(2)],hoff:[+(Mt.hip.x-yn).toFixed(2),+(Mt.hip.z-vn).toFixed(2)],jm:ti,jh:Jr,netAct:nn,killAt:Ri,kills:Ye.kills,balls:Ye.balls,cov:Ov(),from:gn.toArray(),to:jt.toArray(),on:Ru()}),room:()=>[Rt.room,Rt.state],run:()=>Ye,ui:()=>Pe,save:()=>$e,shots:()=>[Fi,ar,Uo],setHis:(n,e=1)=>{ar=n,Uo=e},ball:()=>Ce.position.toArray(),zone:()=>Kr,over:()=>Le==="over",look:(n,e,t)=>{let i=Mt;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of wa[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),f=d*d*(3-2*d);c.p.lerpVectors(u,nt(h.x,0,h.z),f),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*f}}let r=i.predict(n,0,0,It),a=r.clone().add(nt(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Ce.position.copy(a),Ce.position.z-=qn,zv(),i.pose(Pl(n,e,new Float64Array(29)),1,a,null,0);let s=en.position.clone(),o=en.fov;Ge.wide=!1,en.fov=34,en.aspect=innerWidth/innerHeight,en.updateProjectionMatrix(),t?en.position.set(4.2,1.15,-qn+.2):en.position.set(0,1.25,-qn+4.4),en.lookAt(0,1.1,-qn+.15),Cu.visible=_s.visible=!1,On.render(Dt,en)},start:()=>Iu(),hit:Bf,press:Ff,letGo:zf,charge:()=>[Da,Ia],step:n=>Na(n),cam:()=>[en,Ge],gap:()=>{let n=Ll(yt.act,pt.side.L.arm,pt.side.R.arm,It),e=ni(Ce.position.clone());return n.distanceTo(e)*100},pend:()=>_n,my:()=>yt,arms:()=>(en.updateMatrixWorld(),Ge.arms(1/60),Io),draw:n=>rr(n),manual:n=>Kl=n,rig:()=>Mt,self:()=>pt,CLIPS:wa,probe:()=>{let n=(e,t)=>new D(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[Mt,pt])e.root.updateWorldMatrix(!0,!0);return{st:Le,step:He,kL:Mt.side.L.foot.k,kR:Mt.side.R.foot.k,sL:pt.side.L.foot.k,sR:pt.side.R.foot.k,fk:["L","R"].map(e=>n(Mt,e)),sk:["L","R"].map(e=>n(pt,e)),w:Mt.side.R.arm.wrist.toArray(),hip:Mt.P[0].toArray(),mhip:pt.P[0].toArray(),mw:pt.side.R.arm.wrist.toArray(),eye:Ki.toArray(),cam:en.position.toArray().concat(en.rotation.toArray().slice(0,3)),b:Ce.position.toArray(),kmh:Ci,hs:di}},info:()=>({hold:Et,state:Le,step:He,left:Fe-tt,streak:za,score:Rf,ready:dc,kmh:Ci,tris:On.info.render.triangles,calls:On.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
