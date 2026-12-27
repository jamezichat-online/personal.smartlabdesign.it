var yn=Uint8Array,xa=Uint16Array,lg=Int32Array,mp=new yn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),gp=new yn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cg=new yn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),vp=function(n,e){for(var t=new xa(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new lg(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},yp=vp(mp,2),xp=yp.b,hg=yp.r;xp[28]=258,hg[258]=28;var _p=vp(gp,0),ug=_p.b,Ay=_p.r,fh=new xa(32768);for(at=0;at<32768;++at)Ei=(at&43690)>>1|(at&21845)<<1,Ei=(Ei&52428)>>2|(Ei&13107)<<2,Ei=(Ei&61680)>>4|(Ei&3855)<<4,fh[at]=((Ei&65280)>>8|(Ei&255)<<8)>>1;var Ei,at,ys=(function(n,e,t){for(var i=n.length,r=0,a=new xa(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new xa(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new xa(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[fh[u]>>l]=c}else for(o=new xa(i),r=0;r<i;++r)n[r]&&(o[r]=fh[s[n[r]-1]++]>>15-n[r]);return o}),xs=new yn(288);for(at=0;at<144;++at)xs[at]=8;var at;for(at=144;at<256;++at)xs[at]=9;var at;for(at=256;at<280;++at)xs[at]=7;var at;for(at=280;at<288;++at)xs[at]=8;var at,Mp=new yn(32);for(at=0;at<32;++at)Mp[at]=5;var at;var dg=ys(xs,9,1);var pg=ys(Mp,5,1),dh=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Xn=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ph=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},fg=function(n){return(n+7)/8|0},mg=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new yn(n.subarray(e,t))};var gg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],jn=function(n,e,t){var i=new Error(e||gg[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,jn),!t)throw i;return i},vg=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,y=e.m,f=e.n;if(!r||h&&!p)return o?new yn(0):t.subarray(0,e.b||0);o&&(t=new yn(r*3));var g=function(L){var S=t.length;if(L>S){var R=new yn(Math.max(S*2,L));R.set(t),t=R}};do{if(!p){h=Xn(n,u,1);var v=Xn(n,u+1,3);if(u+=3,v)if(v==1)p=dg,m=pg,y=9,f=5;else if(v==2){var w=Xn(n,u,31)+257,N=Xn(n,u+10,15)+4,E=w+Xn(n,u+5,31)+1;u+=14;for(var F=new yn(E),z=new yn(19),G=0;G<N;++G)z[cg[G]]=Xn(n,u+G*3,7);u+=N*3;for(var V=dh(z),ee=(1<<V)-1,W=ys(z,V,1),G=0;G<E;){var J=W[Xn(n,u,ee)];u+=J&15;var x=J>>4;if(x<16)F[G++]=x;else{var Y=0,Q=0;for(x==16?(Q=3+Xn(n,u,3),u+=2,Y=F[G-1]):x==17?(Q=3+Xn(n,u,7),u+=3):x==18&&(Q=11+Xn(n,u,127),u+=7);Q--;)F[G++]=Y}}var ae=F.subarray(0,w),ge=F.subarray(w);y=dh(ae),f=dh(ge),p=ys(ae,y,1),m=ys(ge,f,1)}else jn(1);else{var x=fg(u)+4,M=n[x-4]|n[x-3]<<8,A=x+M;if(A>r){l&&jn(0);break}c&&g(d+M),t.set(n.subarray(x,Math.min(A,x+t.length-d)),d),e.b=d+=M,e.p=u=A*8,e.f=h;continue}if(u>s){l&&jn(0);break}}c&&g(d+131072);for(var se=(1<<y)-1,q=(1<<f)-1,$=u;;$=u){var Y=p[ph(n,u)&se],ce=Y>>4;if(u+=Y&15,u>s){l&&jn(0);break}if(Y||jn(2),ce<256)t[d++]=ce;else if(ce==256){$=u,p=null;break}else{var me=ce-254;if(ce>264){var G=ce-257,he=mp[G];me=Xn(n,u,(1<<he)-1)+xp[G],u+=he}var C=m[ph(n,u)&q],T=C>>4;C||jn(3),u+=C&15;var ge=ug[T];if(T>3){var he=gp[T];ge+=ph(n,u)&(1<<he)-1,u+=he}if(u>s){l&&jn(0);break}c&&g(d+131072);var O=d+me;if(d<ge){var _=a-ge,b=Math.min(ge,O);for(_+d<0&&jn(3);d<b;++d)t[d]=i[_+d]}for(;d<O;++d)t[d]=t[d-ge]}}e.l=p,e.p=$,e.b=d,e.f=h,p&&(h=1,e.m=y,e.d=m,e.n=f)}while(!h&&(c||d<t.length));return d!=t.length&&o?mg(t,0,d):t.subarray(0,d)};var yg=new yn(0);var xg=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&jn(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},_g=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Sp(n,e){var t=xg(n),i=n.length-t-8,r=_g(n);return(i<0||r>i*1032)&&jn(6,"invalid gzip data"),vg(n.subarray(t,-8),{i:2},e&&e.out||new yn(r),e&&e.dictionary)}var Mg=typeof TextDecoder<"u"&&new TextDecoder,Sg=0;try{Mg.decode(yg,{stream:!0}),Sg=1}catch{}var Go=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Sp(e):e).slice().buffer};var rf=0,tu=1,af=2;var nu=1,Zl=2,mi=3,Za=0,An=1,Zt=2,pr=0,no=1,iu=2,ru=3,au=4,sf=5,$a=100,of=101,lf=102,cf=103,hf=104,uf=200,df=201,pf=202,ff=203,mf=204,gf=205,vf=206,yf=207,xf=208,_f=209,Mf=210,Sf=211,bf=212,Tf=213,wf=214,$l=0,Jl=1,Kl=2,io=3,Ql=4,ec=5,tc=6,nc=7,Ef=0,Af=1,Cf=2,zi=0,Rf=1,Lf=2,Pf=3,ic=4,If=5,Df=6,Uf=7,Hh="attached",Nf="detached",su=300,jr=301,Yr=302,rc=303,ac=304,ro=306,or=1e3,Fa=1001,gl=1002,Fn=1003,Ff=1004;var ao=1005;var Mn=1006,sc=1007;var Zr=1008;var Jn=1009,ou=1010,lu=1011,Ja=1012,oc=1013,fr=1014,On=1015,fn=1016,lc=1017,cc=1018,Ka=1020,cu=35902,Of=1021,Bf=1022,mn=1023,zf=1024,kf=1025,Oa=1026,Nr=1027,Qa=1028,hc=1029,Vf=1030,hu=1031;var uu=1033,uc=33776,dc=33777,pc=33778,fc=33779,du=35840,pu=35841,fu=35842,mu=35843,gu=36196,vu=37492,yu=37496,xu=37808,_u=37809,Mu=37810,Su=37811,bu=37812,Tu=37813,wu=37814,Eu=37815,Au=37816,Cu=37817,Ru=37818,Lu=37819,Pu=37820,Iu=37821,mc=36492,Du=36494,Uu=36495,Gf=36283,Nu=36284,Fu=36285,Ou=36286;var Rs=2300,vl=2301,ml=2302,Wh=2400,qh=2401,Xh=2402;var Hf=3201;var Wf=0,qf=1,ki="",Nt="srgb",Fr="srgb-linear",Ls="linear",dt="srgb";var Ur=7680;var Xf=512,jf=513,Yf=514,Bu=515,Zf=516,$f=517,Jf=518,Kf=519,jh=35044;var zu="300 es",Or=2e3,Ps=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bp=1234567,Ua=Math.PI/180,Ba=180/Math.PI;function mr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(an[255&n]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[255&e]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[63&t|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[255&i]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function He(n,e,t){return Math.max(e,Math.min(t,n))}function Yh(n,e){return(n%e+e)%e}function Es(n,e,t){return(1-t)*n+t*e}function Ia(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var xt={DEG2RAD:Ua,RAD2DEG:Ba,generateUUID:mr,clamp:He,euclideanModulo:Yh,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Es,damp:function(n,e,t,i){return Es(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Yh(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(bp=n);let e=bp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Ua},radToDeg:function(n){return n*Ba},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:un,denormalize:Ia},de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],y=r[0],f=r[3],g=r[6],v=r[1],x=r[4],M=r[7],A=r[2],w=r[5],N=r[8];return a[0]=s*y+o*v+l*A,a[3]=s*f+o*x+l*w,a[6]=s*g+o*M+l*N,a[1]=c*y+h*v+u*A,a[4]=c*f+h*x+u*w,a[7]=c*g+h*M+u*N,a[2]=d*y+p*v+m*A,a[5]=d*f+p*x+m*w,a[8]=d*g+p*M+m*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(r*c-h*i)*y,e[2]=(o*i-r*s)*y,e[3]=d*y,e[4]=(h*t-r*l)*y,e[5]=(r*a-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(s*t-i*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mh.makeScale(e,t)),this}rotate(e){return this.premultiply(mh.makeRotation(-e)),this}translate(e,t){return this.premultiply(mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mh=new Pe;function ku(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qf(){let n=za("canvas");return n.style.display="block",n}var Tp={};function $r(n){n in Tp||(Tp[n]=!0,console.warn(n))}function em(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function tm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function nm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var wp=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bg(){let n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===dt&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===dt&&(r.r=Na(r.r),r.g=Na(r.g),r.b=Na(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Ls:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:e,whitePoint:i,transfer:Ls,toXYZ:wp,fromXYZ:Ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:wp,fromXYZ:Ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var nt=bg();function Ui(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Na(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var _a,yl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_a===void 0&&(_a=za("canvas")),_a.width=e.width,_a.height=e.height;let i=_a.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_a}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Ui(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ui(t[i]/255)):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tg=0,Is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(gh(r[s].image)):a.push(gh(r[s]))}else a=gh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wg=0,Xt=class n extends Fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=mr(),this.name="",this.source=new Is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case Fa:e.x=e.x<0?0:1;break;case gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case Fa:e.y=e.y<0?0:1;break;case gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=su,Xt.DEFAULT_ANISOTROPY=1;var Xe=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],y=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(p+1)/2,A=(g+1)/2,w=(h+d)/4,N=(u+y)/4,E=(m+f)/4;return x>M&&x>A?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=w/i,a=N/i):M>A?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=w/r,a=E/r):A<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),i=N/a,r=E/a),this.set(i,r,a,t),this}let v=Math.sqrt((f-m)*(f-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Xt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Is(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ds=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],y=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=y);if(u!==y||l!==d||c!==p||h!==m){let f=1-o,g=l*d+c*p+h*m+u*y,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let A=Math.sqrt(x),w=Math.atan2(A,g*v);f=Math.sin(f*w)/A,o=Math.sin(o*w)/A}let M=o*v;if(l=l*f+d*M,c=c*f+p*M,h=h*f+m*M,u=u*f+y*M,f===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vh.copy(this).projectOnVector(e),this.sub(vh)}reflect(e){return this.sub(vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new I,Ap=new ke,Sn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Yn):Yn.fromBufferAttribute(a,s),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ho.copy(i.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),Wo.subVectors(this.max,_s),Ma.subVectors(e.a,_s),Sa.subVectors(e.b,_s),ba.subVectors(e.c,_s),Qi.subVectors(Sa,Ma),er.subVectors(ba,Sa),Lr.subVectors(Ma,ba);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-Lr.z,Lr.y,Qi.z,0,-Qi.x,er.z,0,-er.x,Lr.z,0,-Lr.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-Lr.y,Lr.x,0];return!!yh(t,Ma,Sa,ba,Wo)&&(t=[1,0,0,0,1,0,0,0,1],!!yh(t,Ma,Sa,ba,Wo)&&(qo.crossVectors(Qi,er),t=[qo.x,qo.y,qo.z],yh(t,Ma,Sa,ba,Wo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Yn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new I,new I,new I,new I,new I,new I,new I,new I],Yn=new I,Ho=new Sn,Ma=new I,Sa=new I,ba=new I,Qi=new I,er=new I,Lr=new I,_s=new I,Wo=new I,qo=new I,Pr=new I;function yh(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Pr.fromArray(n,a);let o=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),l=e.dot(Pr),c=t.dot(Pr),h=i.dot(Pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Eg=new Sn,Ms=new I,xh=new I,bn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Eg.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);let t=Ms.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ms,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(xh)),this.expandByPoint(Ms.copy(e.center).sub(xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new I,_h=new I,Xo=new I,tr=new I,Mh=new I,jo=new I,Sh=new I,Br=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_h.copy(e).add(t).multiplyScalar(.5),Xo.copy(t).sub(e).normalize(),tr.copy(this.origin).sub(_h);let a=.5*e.distanceTo(t),s=-this.direction.dot(Xo),o=tr.dot(this.direction),l=-tr.dot(Xo),c=tr.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_h).addScaledVector(Xo,d),p}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,r,a){Mh.subVectors(t,e),jo.subVectors(i,e),Sh.crossVectors(Mh,jo);let s,o=this.direction.dot(Sh);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}tr.subVectors(this.origin,e);let l=s*this.direction.dot(jo.crossVectors(tr,jo));if(l<0)return null;let c=s*this.direction.dot(Mh.cross(tr));if(c<0||l+c>o)return null;let h=-s*tr.dot(Sh);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,p,m,y,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,y,f)}set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,y,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ta.setFromMatrixColumn(e,0).length(),a=1/Ta.setFromMatrixColumn(e,1).length(),s=1/Ta.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,y=c*u;t[0]=d+y*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=y+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,y=c*u;t[0]=d-y*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=y-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,y=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=s*l,p=s*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Cg)}lookAt(e,t,i){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),nr.crossVectors(i,xn),nr.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),nr.crossVectors(i,xn)),nr.normalize(),Yo.crossVectors(xn,nr),r[0]=nr.x,r[4]=Yo.x,r[8]=xn.x,r[1]=nr.y,r[5]=Yo.y,r[9]=xn.y,r[2]=nr.z,r[6]=Yo.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],y=i[6],f=i[10],g=i[14],v=i[3],x=i[7],M=i[11],A=i[15],w=r[0],N=r[4],E=r[8],F=r[12],z=r[1],G=r[5],V=r[9],ee=r[13],W=r[2],J=r[6],Y=r[10],Q=r[14],ae=r[3],ge=r[7],se=r[11],q=r[15];return a[0]=s*w+o*z+l*W+c*ae,a[4]=s*N+o*G+l*J+c*ge,a[8]=s*E+o*V+l*Y+c*se,a[12]=s*F+o*ee+l*Q+c*q,a[1]=h*w+u*z+d*W+p*ae,a[5]=h*N+u*G+d*J+p*ge,a[9]=h*E+u*V+d*Y+p*se,a[13]=h*F+u*ee+d*Q+p*q,a[2]=m*w+y*z+f*W+g*ae,a[6]=m*N+y*G+f*J+g*ge,a[10]=m*E+y*V+f*Y+g*se,a[14]=m*F+y*ee+f*Q+g*q,a[3]=v*w+x*z+M*W+A*ae,a[7]=v*N+x*G+M*J+A*ge,a[11]=v*E+x*V+M*Y+A*se,a[15]=v*F+x*ee+M*Q+A*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],y=e[13],f=e[14],g=e[15],v=u*f*c-y*d*c+y*l*p-o*f*p-u*l*g+o*d*g,x=m*d*c-h*f*c-m*l*p+s*f*p+h*l*g-s*d*g,M=h*y*c-m*u*c+m*o*p-s*y*p-h*o*g+s*u*g,A=m*u*l-h*y*l-m*o*d+s*y*d+h*o*f-s*u*f,w=t*v+i*x+r*M+a*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/w;return e[0]=v*N,e[1]=(y*d*a-u*f*a-y*r*p+i*f*p+u*r*g-i*d*g)*N,e[2]=(o*f*a-y*l*a+y*r*c-i*f*c-o*r*g+i*l*g)*N,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*p-i*l*p)*N,e[4]=x*N,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*N,e[6]=(m*l*a-s*f*a-m*r*c+t*f*c+s*r*g-t*l*g)*N,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*p+t*l*p)*N,e[8]=M*N,e[9]=(m*u*a-h*y*a-m*i*p+t*y*p+h*i*g-t*u*g)*N,e[10]=(s*y*a-m*o*a+m*i*c-t*y*c-s*i*g+t*o*g)*N,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*N,e[12]=A*N,e[13]=(h*y*r-m*u*r+m*i*d-t*y*d-h*i*f+t*u*f)*N,e[14]=(m*o*r-s*y*r-m*i*l+t*y*l+s*i*f-t*o*f)*N,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*N,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,m=a*u,y=s*h,f=s*u,g=o*u,v=l*c,x=l*h,M=l*u,A=i.x,w=i.y,N=i.z;return r[0]=(1-(y+g))*A,r[1]=(p+M)*A,r[2]=(m-x)*A,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(d+g))*w,r[6]=(f+v)*w,r[7]=0,r[8]=(m+x)*N,r[9]=(f-v)*N,r[10]=(1-(d+y))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ta.set(r[0],r[1],r[2]).length(),s=Ta.set(r[4],r[5],r[6]).length(),o=Ta.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Zn.copy(this);let l=1/a,c=1/s,h=1/o;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=c,Zn.elements[5]*=c,Zn.elements[6]*=c,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===Or)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Ps)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,p=(i+r)*h,m,y;if(o===Or)m=(s+a)*u,y=-2*u;else{if(o!==Ps)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,y=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ta=new I,Zn=new Te,Ag=new I(0,0,0),Cg=new I(1,1,1),nr=new I,Yo=new I,xn=new I,Cp=new Te,Rp=new ke,Bt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rp.setFromEuler(this),this.setFromQuaternion(Rp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bt.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Rg=0,Lp=new I,wa=new ke,Ri=new Te,Zo=new I,Ss=new I,Lg=new I,Pg=new ke,Pp=new I(1,0,0),Ip=new I(0,1,0),Dp=new I(0,0,1),Up={type:"added"},Ig={type:"removed"},Ea={type:"childadded",child:null},bh={type:"childremoved",child:null},en=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Bt,i=new ke,r=new I(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Te},normalMatrix:{value:new Pe}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(Pp,e)}rotateY(e){return this.rotateOnAxis(Ip,e)}rotateZ(e){return this.rotateOnAxis(Dp,e)}translateOnAxis(e,t){return Lp.copy(e).applyQuaternion(this.quaternion),this.position.add(Lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pp,e)}translateY(e){return this.translateOnAxis(Ip,e)}translateZ(e){return this.translateOnAxis(Dp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zo.copy(e):Zo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ss,Zo,this.up):Ri.lookAt(Zo,Ss,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),wa.setFromRotationMatrix(Ri),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Up),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ig),bh.child=e,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Up),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,Lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};en.DEFAULT_UP=new I(0,1,0),en.DEFAULT_MATRIX_AUTO_UPDATE=!0,en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new I,Li=new I,Th=new I,Pi=new I,Aa=new I,Ca=new I,Np=new I,wh=new I,Eh=new I,Ah=new I,Ch=new Xe,Rh=new Xe,Lh=new Xe,Ii=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),$n.subVectors(e,t),r.cross($n);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){$n.subVectors(r,t),Li.subVectors(i,t),Th.subVectors(e,t);let s=$n.dot($n),o=$n.dot(Li),l=$n.dot(Th),c=Li.dot(Li),h=Li.dot(Th),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pi)!==null&&Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Pi.x),l.addScaledVector(s,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Ch.setScalar(0),Rh.setScalar(0),Lh.setScalar(0),Ch.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,i),Lh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ch,a.x),s.addScaledVector(Rh,a.y),s.addScaledVector(Lh,a.z),s}static isFrontFacing(e,t,i,r){return $n.subVectors(i,t),Li.subVectors(e,t),$n.cross(Li).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),.5*$n.cross(Li).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Aa.subVectors(r,i),Ca.subVectors(a,i),wh.subVectors(e,i);let l=Aa.dot(wh),c=Ca.dot(wh);if(l<=0&&c<=0)return t.copy(i);Eh.subVectors(e,r);let h=Aa.dot(Eh),u=Ca.dot(Eh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Aa,s);Ah.subVectors(e,a);let p=Aa.dot(Ah),m=Ca.dot(Ah);if(m>=0&&p<=m)return t.copy(a);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ca,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Np.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(Np,o);let g=1/(f+y+d);return s=y*g,o=d*g,t.copy(i).addScaledVector(Aa,s).addScaledVector(Ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Ph(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=Yh(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ph(s,a,e+1/3),this.g=Ph(s,a,e),this.b=Ph(s,a,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=Nt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=im[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return nt.fromWorkingColorSpace(sn.copy(this),e),65536*Math.round(He(255*sn.r,0,255))+256*Math.round(He(255*sn.g,0,255))+Math.round(He(255*sn.b,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(sn.copy(this),t);let i=sn.r,r=sn.g,a=sn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Nt){nt.fromWorkingColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,r=sn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL($o);let i=Es(ir.h,$o.h,t),r=Es(ir.s,$o.s,t),a=Es(ir.l,$o.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ie;Ie.NAMES=im;var Dg=0,lr=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tn=class extends lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Di=Ug();function Ug(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function Ng(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=He(n,-65504,65504),Di.floatView[0]=n;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((8388607&e)>>Di.shiftTable[t])}function Fg(n){let e=n>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(1023&n)]+Di.exponentTable[e],Di.floatView[0]}var gc={toHalfFloat:Ng,fromHalfFloat:Fg},Ut=new I,Jo=new de,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ia(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ia(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ia(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ia(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ia(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),r=un(r,this.array),a=un(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jh&&(e.usage=this.usage),e}};var Ns=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fs=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ue=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},Og=0,Un=new Te,Ih=new en,Ra=new I,_n=new Sn,bs=new Sn,qt=new I,ct=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ku(e)?Fs:Ns)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Pe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];_n.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(e){let i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(_n.min,bs.min),_n.expandByPoint(qt),qt.addVectors(_n.max,bs.max),_n.expandByPoint(qt)):(_n.expandByPoint(bs.min),_n.expandByPoint(bs.max))}_n.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)qt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(qt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(Ra.fromBufferAttribute(e,c),qt.add(Ra)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new I,l[E]=new I;let c=new I,h=new I,u=new I,d=new de,p=new de,m=new de,y=new I,f=new I;function g(E,F,z){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,z),d.fromBufferAttribute(a,E),p.fromBufferAttribute(a,F),m.fromBufferAttribute(a,z),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let G=1/(p.x*m.y-m.x*p.y);isFinite(G)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(G),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(G),o[E].add(y),o[F].add(y),o[z].add(y),l[E].add(f),l[F].add(f),l[z].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,F=v.length;E<F;++E){let z=v[E],G=z.start;for(let V=G,ee=G+z.count;V<ee;V+=3)g(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let x=new I,M=new I,A=new I,w=new I;function N(E){A.fromBufferAttribute(r,E),w.copy(A);let F=o[E];x.copy(F),x.sub(A.multiplyScalar(A.dot(F))).normalize(),M.crossVectors(w,F);let z=M.dot(l[E])<0?-1:1;s.setXYZW(E,x.x,x.y,x.z,z)}for(let E=0,F=v.length;E<F;++E){let z=v[E],G=z.start;for(let V=G,ee=G+z.count;V<ee;V+=3)N(e.getX(V+0)),N(e.getX(V+1)),N(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new I,a=new I,s=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,y),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let y=0,f=l.length;y<f;y++){p=o.isInterleavedBufferAttribute?l[y]*o.data.stride+o.offset:l[y]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new it(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fp=new Te,Ir=new Br,Ko=new bn,Op=new I,Qo=new I,el=new I,tl=new I,Dh=new I,nl=new I,Bp=new I,il=new I,st=class extends en{constructor(e=new ct,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){nl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Dh.fromBufferAttribute(u,e),s?nl.addScaledVector(Dh,h):nl.addScaledVector(Dh.sub(t),h))}t.add(nl)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(a),Ir.copy(e.ray).recast(e.near),Ko.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Ko,Op)===null||Ir.origin.distanceToSquared(Op)>(e.far-e.near)**2))return;Fp.copy(a).invert(),Ir.copy(e.ray).applyMatrix4(Fp),i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ir)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,y=d.length;m<y;m++){let f=d[m],g=s[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=rl(this,g,e,i,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);m<y;m+=3)r=rl(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,y=d.length;m<y;m++){let f=d[m],g=s[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=rl(this,g,e,i,c,h,u,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);m<y;m+=3)r=rl(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function rl(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Qo),n.getVertexPosition(l,el),n.getVertexPosition(c,tl);let h=(function(u,d,p,m,y,f,g,v){let x;if(x=d.side===1?m.intersectTriangle(g,f,y,!0,v):m.intersectTriangle(y,f,g,d.side===0,v),x===null)return null;il.copy(v),il.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(il);return M<p.near||M>p.far?null:{distance:M,point:il.clone(),object:u}})(n,e,t,i,Qo,el,tl,Bp);if(h){let u=new I;Ii.getBarycoord(Bp,Qo,el,tl,u),r&&(h.uv=Ii.getInterpolatedAttribute(r,o,l,c,u,new de)),a&&(h.uv1=Ii.getInterpolatedAttribute(a,o,l,c,u,new de)),s&&(h.normal=Ii.getInterpolatedAttribute(s,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Ii.getNormal(Qo,el,tl,d.normal),h.face=d,h.barycoord=u}return h}var Oi=class n extends ct{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function m(y,f,g,v,x,M,A,w,N,E,F){let z=M/N,G=A/E,V=M/2,ee=A/2,W=w/2,J=N+1,Y=E+1,Q=0,ae=0,ge=new I;for(let se=0;se<Y;se++){let q=se*G-ee;for(let $=0;$<J;$++){let ce=$*z-V;ge[y]=ce*v,ge[f]=q*x,ge[g]=W,c.push(ge.x,ge.y,ge.z),ge[y]=0,ge[f]=0,ge[g]=w>0?1:-1,h.push(ge.x,ge.y,ge.z),u.push($/N),u.push(1-se/E),Q+=1}}for(let se=0;se<E;se++)for(let q=0;q<N;q++){let $=d+q+J*se,ce=d+q+J*(se+1),me=d+(q+1)+J*(se+1),he=d+(q+1)+J*se;l.push($,ce,he),l.push(ce,me,he),ae+=6}o.addGroup(p,ae,F),p+=ae,d+=Q}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Jr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=Jr(n[t]);for(let r in i)e[r]=i[r]}return e}function Vu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var rm={clone:Jr,merge:ln},on=class extends lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},cr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Or}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new I,zp=new de,kp=new de,Ot=class extends cr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ba*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ua*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ba*Math.atan(Math.tan(.5*Ua*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,zp,kp),t.subVectors(kp,zp)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ua*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},La=-90,Va=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(La,1,e,t);r.layers=this.layers,this.add(r);let a=new Ot(La,1,e,t);a.layers=this.layers,this.add(a);let s=new Ot(La,1,e,t);s.layers=this.layers,this.add(s);let o=new Ot(La,1,e,t);o.layers=this.layers,this.add(o);let l=new Ot(La,1,e,t);l.layers=this.layers,this.add(l);let c=new Ot(La,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Or)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ps)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Os=class extends Xt{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:jr,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ga=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Os(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oi(5,5,5),a=new on({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new st(r,a),o=t.minFilter;return t.minFilter===Zr&&(t.minFilter=Mn),new Va(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var Bs=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bt,this.environmentIntensity=1,this.environmentRotation=new Bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Py=new I;var Iy=new I,Dy=new I,Uy=new I,Ny=new de,Fy=new de,Oy=new Te,By=new I,zy=new I,ky=new I,Vy=new de,Gy=new de,Hy=new de;var Wy=new I,qy=new I;var Vp=new I,Gp=new Xe,Hp=new Xe,Bg=new I,Wp=new Te,al=new I,Uh=new bn,qp=new Te,Nh=new Br,Bi=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new Te,this.bindMatrixInverse=new Te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,al),this.boundingSphere.expandByPoint(al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uh.copy(this.boundingSphere),Uh.applyMatrix4(r),e.ray.intersectsSphere(Uh)!==!1&&(qp.copy(r).invert(),Nh.copy(e.ray).applyMatrix4(qp),this.boundingBox!==null&&Nh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Nh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Gp.fromBufferAttribute(r.attributes.skinIndex,e),Hp.fromBufferAttribute(r.attributes.skinWeight,e),Vp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=Hp.getComponent(a);if(s!==0){let o=Gp.getComponent(a);Wp.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Bg.copy(Vp).applyMatrix4(Wp),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},jt=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},zr=class extends Xt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xp=new Te,zg=new Te,pi=class n{constructor(e=[],t=[]){this.uuid=mr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Te)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Te;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:zg;Xp.multiplyMatrices(o,t[a]),Xp.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new zr(t,e,e,mn,On);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new jt),this.bones.push(s),this.boneInverses.push(new Te().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},zs=class extends it{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pa=new Te,jp=new Te,sl=[],Yp=new Sn,kg=new Te,Ts=new st,ws=new bn,kr=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pa),Yp.copy(e.boundingBox).applyMatrix4(Pa),this.boundingBox.union(Yp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pa),ws.copy(e.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(i),e.ray.intersectsSphere(ws)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Pa),jp.multiplyMatrices(i,Pa),Ts.matrixWorld=jp,Ts.raycast(e,sl);for(let s=0,o=sl.length;s<o;s++){let l=sl[s];l.instanceId=a,l.object=this,t.push(l)}sl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(r*this.count),r,this.count,Qa,On));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Fh=new I,Vg=new I,Gg=new Pe,di=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Fh.subVectors(i,t).cross(Vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gg.getNormalMatrix(e),r=this.coplanarPoint(Fh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dr=new bn,ol=new I,Vr=class{constructor(e=new di,t=new di,i=new di,r=new di,a=new di,s=new di){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],y=r[10],f=r[11],g=r[12],v=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-a,d-c,f-p,M-g).normalize(),i[1].setComponents(l+a,d+c,f+p,M+g).normalize(),i[2].setComponents(l+s,d+h,f+m,M+v).normalize(),i[3].setComponents(l-s,d-h,f-m,M-v).normalize(),i[4].setComponents(l-o,d-u,f-y,M-x).normalize(),t===Or)i[5].setComponents(l+o,d+u,f+y,M+x).normalize();else{if(t!==Ps)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,y,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){return Dr.center.set(0,0,0),Dr.radius=.7071067811865476,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ol.x=r.normal.x>0?e.max.x:e.min.x,ol.y=r.normal.y>0?e.max.y:e.min.y,ol.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},Xy=new Te,jy=new Ie(1,1,1),Yy=new Vr,Zy=new Sn,$y=new bn,Jy=new I,Ky=new I,Qy=new I,ex=new Zh,tx=new st;var nx=new I,ix=new I,rx=new Te,ax=new Br,sx=new bn,ox=new I,lx=new I;var cx=new I,hx=new I;var ux=new Te,dx=new Br,px=new bn,fx=new I;var wn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ks=class extends Xt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vs=class extends Xt{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==Oa&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Oa&&(i=fr),i===void 0&&h===Nr&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new de:new I);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,r=[],a=[],s=[],o=new I,l=new Te;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new I)}a[0]=new I,s[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(He(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(He(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ha=class extends En{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_l=class extends Ha{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var ll=new I,Oh=new Gu,Bh=new Gu,zh=new Gu,Wa=class extends En{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(ll.subVectors(r[0],r[1]).add(r[0]),o=ll);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(ll.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=ll),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),Oh.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,y,f),Bh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,y,f),zh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,y,f)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Bh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),zh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(Oh.calc(h),Bh.calc(h),zh.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zp(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function As(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Cs(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Gs=class extends En{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Cs(e,r.x,a.x,s.x,o.x),Cs(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends En{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Cs(e,r.x,a.x,s.x,o.x),Cs(e,r.y,a.y,s.y,o.y),Cs(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hs=class extends En{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends En{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends En{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(As(e,r.x,a.x,s.x),As(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends En{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(As(e,r.x,a.x,s.x),As(e,r.y,a.y,s.y),As(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Zp(o,l.x,c.x,h.x,u.x),Zp(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new de().fromArray(r))}return this}},bl=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:Wa,CubicBezierCurve:Gs,CubicBezierCurve3:Ml,EllipseCurve:Ha,LineCurve:Hs,LineCurve3:Sl,QuadraticBezierCurve:Ws,QuadraticBezierCurve3:qs,SplineCurve:Xs}),Tl=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new bl[r.type]().fromJSON(r))}return this}},qa=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Hs(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ws(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Gs(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Ha(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gr=class n extends ct{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=He(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new I,d=new de,p=new I,m=new I,y=new I,f=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let v=0;v<=t;v++){let x=i+v*h*r,M=Math.sin(x),A=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*A,s.push(u.x,u.y,u.z),d.x=v/t,d.y=w/(e.length-1),o.push(d.x,d.y);let N=l[3*w+0]*M,E=l[3*w+1],F=l[3*w+0]*A;c.push(N,E,F)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let M=x+v*e.length,A=M,w=M+e.length,N=M+e.length+1,E=M+1;a.push(A,w,E),a.push(N,E,w)}this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},wl=class n extends Gr{constructor(e=1,t=1,i=4,r=8){let a=new qa;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Xa=class n extends ct{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new I,h=new de;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},js=class n extends ct{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,y=[],f=i/2,g=0;function v(x){let M=m,A=new de,w=new I,N=0,E=x===!0?e:t,F=x===!0?1:-1;for(let G=1;G<=r;G++)u.push(0,f*F,0),d.push(0,F,0),p.push(.5,.5),m++;let z=m;for(let G=0;G<=r;G++){let V=G/r*l+o,ee=Math.cos(V),W=Math.sin(V);w.x=E*W,w.y=f*F,w.z=E*ee,u.push(w.x,w.y,w.z),d.push(0,F,0),A.x=.5*ee+.5,A.y=.5*W*F+.5,p.push(A.x,A.y),m++}for(let G=0;G<r;G++){let V=M+G,ee=z+G;x===!0?h.push(ee,ee+1,V):h.push(ee+1,ee,V),N+=3}c.addGroup(g,N,x===!0?1:2),g+=N}(function(){let x=new I,M=new I,A=0,w=(t-e)/i;for(let N=0;N<=a;N++){let E=[],F=N/a,z=F*(t-e)+e;for(let G=0;G<=r;G++){let V=G/r,ee=V*l+o,W=Math.sin(ee),J=Math.cos(ee);M.x=z*W,M.y=-F*i+f,M.z=z*J,u.push(M.x,M.y,M.z),x.set(W,w,J).normalize(),d.push(x.x,x.y,x.z),p.push(V,1-F),E.push(m++)}y.push(E)}for(let N=0;N<r;N++)for(let E=0;E<a;E++){let F=y[E][N],z=y[E+1][N],G=y[E+1][N+1],V=y[E][N+1];(e>0||E!==0)&&(h.push(F,z,V),A+=3),(t>0||E!==a-1)&&(h.push(z,G,V),A+=3)}c.addGroup(g,A,0),g+=A})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},El=class n extends js{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class n extends ct{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,y){let f=y+1,g=[];for(let v=0;v<=f;v++){g[v]=[];let x=d.clone().lerp(m,v/f),M=p.clone().lerp(m,v/f),A=f-v;for(let w=0;w<=A;w++)g[v][w]=w===0&&v===f?x:x.clone().lerp(M,w/A)}for(let v=0;v<f;v++)for(let x=0;x<2*(f-v)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[v][M+1]),l(g[v+1][M]),l(g[v][M])):(l(g[v][M+1]),l(g[v+1][M+1]),l(g[v+1][M]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,y){y<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=y/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new I,m=new I,y=new I;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],y),o(p,m,y,d)})(r),(function(d){let p=new I;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new I;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let y=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(y,1-f)}var p;(function(){let m=new I,y=new I,f=new I,g=new I,v=new de,x=new de,M=new de;for(let A=0,w=0;A<a.length;A+=9,w+=6){m.set(a[A+0],a[A+1],a[A+2]),y.set(a[A+3],a[A+4],a[A+5]),f.set(a[A+6],a[A+7],a[A+8]),v.set(s[w+0],s[w+1]),x.set(s[w+2],s[w+3]),M.set(s[w+4],s[w+5]),g.copy(m).add(y).add(f).divideScalar(3);let N=u(g);h(v,w+0,m,N),h(x,w+2,y,N),h(M,w+4,f,N)}})(),(function(){for(let m=0;m<s.length;m+=6){let y=s[m+0],f=s[m+2],g=s[m+4],v=Math.max(y,f,g),x=Math.min(y,f,g);v>.9&&x<.1&&(y<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(a.slice(),3)),this.setAttribute("uv",new Ue(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Al=class n extends ur{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},cl=new I,hl=new I,kh=new I,ul=new Ii,Cl=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Ua*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:y,b:f,c:g}=ul;if(y.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ul.getNormal(kh),u[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let x=(v+1)%3,M=u[v],A=u[x],w=ul[h[v]],N=ul[h[x]],E=`${M}_${A}`,F=`${A}_${M}`;F in d&&d[F]?(kh.dot(d[F].normal)<=a&&(p.push(w.x,w.y,w.z),p.push(N.x,N.y,N.z)),d[F]=null):E in d||(d[E]={index0:c[v],index1:c[x],normal:kh.clone()})}}for(let m in d)if(d[m]){let{index0:y,index1:f}=d[m];cl.fromBufferAttribute(o,y),hl.fromBufferAttribute(o,f),p.push(cl.x,cl.y,cl.z),p.push(hl.x,hl.y,hl.z)}this.setAttribute("position",new Ue(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ys=class extends qa{constructor(e){super(e),this.uuid=mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new qa().fromJSON(r))}return this}},Hg=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=$p(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=(function(m,y,f,g){let v=[],x,M,A,w,N;for(x=0,M=y.length;x<M;x++)A=y[x]*g,w=x<M-1?y[x+1]*g:m.length,N=$p(m,A,w,g,!1),N===N.next&&(N.steiner=!0),v.push(Jg(N));for(v.sort(Yg),x=0;x<v.length;x++)f=Zg(v[x],f);return f})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Zs(a,s,t,o,l,p,0),s};function $p(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=Jp(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Jp(a,n[a],n[a+1],s);return s&&vc(s,s.next)&&(Js(s),s=s.next),s}function Hr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!vc(i,i.next)&&Tt(i.prev,i,i.next)!==0)i=i.next;else{if(Js(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Zs(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=$h(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(y){let f,g,v,x,M,A,w,N,E=1;do{for(g=y,y=null,M=null,A=0;g;){for(A++,v=g,w=0,f=0;f<E&&(w++,v=v.nextZ,v);f++);for(N=E;w>0||N>0&&v;)w!==0&&(N===0||!v||g.z<=v.z)?(x=g,g=g.nextZ,w--):(x=v,v=v.nextZ,N--),M?M.nextZ=x:y=x,x.prevZ=M,M=x;g=v}M.nextZ=null,E*=2}while(A>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?qg(n,i,r,a):Wg(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Js(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Zs(n=Xg(Hr(n),e,t),e,t,i,r,a,2):s===2&&jg(n,e,t,i,r,a):Zs(Hr(n),e,t,i,r,a,1);break}}function Wg(n){let e=n.prev,t=n,i=n.next;if(Tt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Da(r,o,a,l,s,c,m.x,m.y)&&Tt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qg(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Tt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,y=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,g=$h(p,m,e,t,i),v=$h(y,f,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=g&&M&&M.z<=v;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Da(o,h,l,u,c,d,x.x,x.y)&&Tt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=y&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&Da(o,h,l,u,c,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Da(o,h,l,u,c,d,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=y&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&Da(o,h,l,u,c,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Xg(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!vc(r,a)&&am(r,i,i.next,a)&&$s(r,a)&&$s(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Js(i),Js(i.next),i=n=a),i=i.next}while(i!==n);return Hr(i)}function jg(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Kg(s,o)){let l=sm(s,o);return s=Hr(s,s.next),l=Hr(l,l.next),Zs(s,e,t,i,r,a,0),void Zs(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Yg(n,e){return n.x-e.x}function Zg(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,y=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Da(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),$s(o,r)&&(m<y||m===y&&(o.x>s.x||o.x===s.x&&$g(s,o)))&&(s=o,y=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=sm(t,n);return Hr(i,i.next),Hr(t,t.next)}function $g(n,e){return Tt(n.prev,n,e.prev)<0&&Tt(e.next,n,n.next)<0}function $h(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Jg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Da(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Kg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&am(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&($s(n,e)&&$s(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Tt(n.prev,n,e.prev)||Tt(n,e.prev,e))||vc(n,e)&&Tt(n.prev,n,n.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function vc(n,e){return n.x===e.x&&n.y===e.y}function am(n,e,t,i){let r=pl(Tt(n,e,t)),a=pl(Tt(n,e,i)),s=pl(Tt(t,i,n)),o=pl(Tt(t,i,e));return r!==a&&s!==o||!(r!==0||!dl(n,t,e))||!(a!==0||!dl(n,i,e))||!(s!==0||!dl(t,n,i))||!(o!==0||!dl(t,e,i))}function dl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function pl(n){return n>0?1:n<0?-1:0}function $s(n,e){return Tt(n.prev,n,n.next)<0?Tt(n,e,n.next)>=0&&Tt(n,n.prev,e)>=0:Tt(n,e,n.prev)<0||Tt(n,n.next,e)<0}function sm(n,e){let t=new Jh(n.i,n.x,n.y),i=new Jh(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Jp(n,e,t,i){let r=new Jh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Js(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ni=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Kp(e),Qp(i,e);let s=e.length;t.forEach(Kp);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Qp(i,t[l]);let o=Hg(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Kp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Qp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Rl=class n extends ct{constructor(e=new Ys([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Qg,x,M,A,w,N,E=!1;g&&(x=g.getSpacedPoints(h),E=!0,d=!1,M=g.computeFrenetFrames(h,!1),A=new I,w=new I,N=new I),d||(f=0,p=0,m=0,y=0);let F=o.extractPoints(c),z=F.shape,G=F.holes;if(!Ni.isClockWise(z)){z=z.reverse();for(let _=0,b=G.length;_<b;_++){let L=G[_];Ni.isClockWise(L)&&(G[_]=L.reverse())}}let V=Ni.triangulateShape(z,G),ee=z;for(let _=0,b=G.length;_<b;_++){let L=G[_];z=z.concat(L)}function W(_,b,L){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),_.clone().addScaledVector(b,L)}let J=z.length,Y=V.length;function Q(_,b,L){let S,R,D,j=_.x-b.x,U=_.y-b.y,X=L.x-_.x,H=L.y-_.y,te=j*j+U*U,pe=j*H-U*X;if(Math.abs(pe)>Number.EPSILON){let ye=Math.sqrt(te),k=Math.sqrt(X*X+H*H),K=b.x-U/ye,ne=b.y+j/ye,re=((L.x-H/k-K)*H-(L.y+X/k-ne)*X)/(j*H-U*X);S=K+j*re-_.x,R=ne+U*re-_.y;let le=S*S+R*R;if(le<=2)return new de(S,R);D=Math.sqrt(le/2)}else{let ye=!1;j>Number.EPSILON?X>Number.EPSILON&&(ye=!0):j<-Number.EPSILON?X<-Number.EPSILON&&(ye=!0):Math.sign(U)===Math.sign(H)&&(ye=!0),ye?(S=-U,R=j,D=Math.sqrt(te)):(S=j,R=U,D=Math.sqrt(te/2))}return new de(S/D,R/D)}let ae=[];for(let _=0,b=ee.length,L=b-1,S=_+1;_<b;_++,L++,S++)L===b&&(L=0),S===b&&(S=0),ae[_]=Q(ee[_],ee[L],ee[S]);let ge=[],se,q=ae.concat();for(let _=0,b=G.length;_<b;_++){let L=G[_];se=[];for(let S=0,R=L.length,D=R-1,j=S+1;S<R;S++,D++,j++)D===R&&(D=0),j===R&&(j=0),se[S]=Q(L[S],L[D],L[j]);ge.push(se),q=q.concat(se)}for(let _=0;_<f;_++){let b=_/f,L=p*Math.cos(b*Math.PI/2),S=m*Math.sin(b*Math.PI/2)+y;for(let R=0,D=ee.length;R<D;R++){let j=W(ee[R],ae[R],S);me(j.x,j.y,-L)}for(let R=0,D=G.length;R<D;R++){let j=G[R];se=ge[R];for(let U=0,X=j.length;U<X;U++){let H=W(j[U],se[U],S);me(H.x,H.y,-L)}}}let $=m+y;for(let _=0;_<J;_++){let b=d?W(z[_],q[_],$):z[_];E?(w.copy(M.normals[0]).multiplyScalar(b.x),A.copy(M.binormals[0]).multiplyScalar(b.y),N.copy(x[0]).add(w).add(A),me(N.x,N.y,N.z)):me(b.x,b.y,0)}for(let _=1;_<=h;_++)for(let b=0;b<J;b++){let L=d?W(z[b],q[b],$):z[b];E?(w.copy(M.normals[_]).multiplyScalar(L.x),A.copy(M.binormals[_]).multiplyScalar(L.y),N.copy(x[_]).add(w).add(A),me(N.x,N.y,N.z)):me(L.x,L.y,u/h*_)}for(let _=f-1;_>=0;_--){let b=_/f,L=p*Math.cos(b*Math.PI/2),S=m*Math.sin(b*Math.PI/2)+y;for(let R=0,D=ee.length;R<D;R++){let j=W(ee[R],ae[R],S);me(j.x,j.y,u+L)}for(let R=0,D=G.length;R<D;R++){let j=G[R];se=ge[R];for(let U=0,X=j.length;U<X;U++){let H=W(j[U],se[U],S);E?me(H.x,H.y+x[h-1].y,x[h-1].x+L):me(H.x,H.y,u+L)}}}function ce(_,b){let L=_.length;for(;--L>=0;){let S=L,R=L-1;R<0&&(R=_.length-1);for(let D=0,j=h+2*f;D<j;D++){let U=J*D,X=J*(D+1);C(b+S+U,b+R+U,b+R+X,b+S+X)}}}function me(_,b,L){l.push(_),l.push(b),l.push(L)}function he(_,b,L){T(_),T(b),T(L);let S=r.length/3,R=v.generateTopUV(i,r,S-3,S-2,S-1);O(R[0]),O(R[1]),O(R[2])}function C(_,b,L,S){T(_),T(b),T(S),T(b),T(L),T(S);let R=r.length/3,D=v.generateSideWallUV(i,r,R-6,R-3,R-2,R-1);O(D[0]),O(D[1]),O(D[3]),O(D[1]),O(D[2]),O(D[3])}function T(_){r.push(l[3*_+0]),r.push(l[3*_+1]),r.push(l[3*_+2])}function O(_){a.push(_.x),a.push(_.y)}(function(){let _=r.length/3;if(d){let b=0,L=J*b;for(let S=0;S<Y;S++){let R=V[S];he(R[2]+L,R[1]+L,R[0]+L)}b=h+2*f,L=J*b;for(let S=0;S<Y;S++){let R=V[S];he(R[0]+L,R[1]+L,R[2]+L)}}else{for(let b=0;b<Y;b++){let L=V[b];he(L[2],L[1],L[0])}for(let b=0;b<Y;b++){let L=V[b];he(L[0]+J*h,L[1]+J*h,L[2]+J*h)}}i.addGroup(_,r.length/3-_,0)})(),(function(){let _=r.length/3,b=0;ce(ee,b),b+=ee.length;for(let L=0,S=G.length;L<S;L++){let R=G[L];ce(R,b),b+=R.length}i.addGroup(_,r.length/3-_,1)})()}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new bl[r.type]().fromJSON(r)),new n(i,e.options)}},Qg={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new de(a,s),new de(o,l),new de(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],y=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new de(s,1-l),new de(c,1-u),new de(d,1-m),new de(y,1-g)]:[new de(o,1-l),new de(h,1-u),new de(p,1-m),new de(f,1-g)]}},Ll=class n extends ur{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Pl=class n extends ur{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yt=class n extends ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],y=[],f=[];for(let g=0;g<h;g++){let v=g*d-s;for(let x=0;x<c;x++){let M=x*u-a;m.push(M,-v,0),y.push(0,0,1),f.push(x/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let x=v+c*g,M=v+c*(g+1),A=v+1+c*(g+1),w=v+1+c*g;p.push(x,M,w),p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},dr=class n extends ct{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new I,m=new de;for(let y=0;y<=r;y++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<r;y++){let f=y*(i+1);for(let g=0;g<i;g++){let v=g+f,x=v,M=v+i+1,A=v+i+2,w=v+1;o.push(x,M,w),o.push(M,A,w)}}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Il=class n extends ct{constructor(e=new Ys([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Ni.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let v=m[f];Ni.isClockWise(v)===!0&&(m[f]=v.reverse())}let y=Ni.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let v=m[f];p=p.concat(v)}for(let f=0,g=p.length;f<g;f++){let v=p[f];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let f=0,g=y.length;f<g;f++){let v=y[f],x=v[0]+u,M=v[1]+u,A=v[2]+u;i.push(x,M,A),l+=3}}this.setIndex(i),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},fi=class n extends ct{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new I,d=new I,p=[],m=[],y=[],f=[];for(let g=0;g<=i;g++){let v=[],x=g/i,M=0;g===0&&s===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(r+w*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+w*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),f.push(w+M,1-x),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let x=h[g][v+1],M=h[g][v],A=h[g+1][v],w=h[g+1][v+1];(g!==0||s>0)&&p.push(x,M,w),(g!==i-1||l<Math.PI)&&p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Dl=class n extends ur{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ja=class n extends ct{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let y=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(y),u.y=(e+t*Math.cos(f))*Math.sin(y),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let y=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,v=(r+1)*p+m;s.push(y,f,v),s.push(f,g,v)}this.setIndex(s),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ul=class n extends ct{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new I,d=new I,p=new I,m=new I,y=new I,f=new I,g=new I;for(let x=0;x<=i;++x){let M=x/i*a*Math.PI*2;v(M,a,s,e,p),v(M+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),y.crossVectors(f,g),g.crossVectors(y,f),y.normalize(),g.normalize();for(let A=0;A<=r;++A){let w=A/r*Math.PI*2,N=-t*Math.cos(w),E=t*Math.sin(w);u.x=p.x+(N*g.x+E*y.x),u.y=p.y+(N*g.y+E*y.y),u.z=p.z+(N*g.z+E*y.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(A/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){let A=(r+1)*(x-1)+(M-1),w=(r+1)*x+(M-1),N=(r+1)*x+M,E=(r+1)*(x-1)+M;o.push(A,w,E),o.push(w,N,E)}function v(x,M,A,w,N){let E=Math.cos(x),F=Math.sin(x),z=A/M*x,G=Math.cos(z);N.x=w*(2+G)*.5*E,N.y=w*(2+G)*F*.5,N.z=w*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Nl=class n extends ct{constructor(e=new qs(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new I,l=new I,c=new de,h=new I,u=[],d=[],p=[],m=[];function y(f){h=e.getPointAt(f/t,h);let g=s.normals[f],v=s.binormals[f];for(let x=0;x<=r;x++){let M=x/r*Math.PI*2,A=Math.sin(M),w=-Math.cos(M);l.x=w*g.x+A*v.x,l.y=w*g.y+A*v.y,l.z=w*g.z+A*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)y(f);y(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)c.x=f/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let v=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),M=(r+1)*f+g,A=(r+1)*(f-1)+g;m.push(v,x,A),m.push(x,M,A)}})()})(),this.setIndex(m),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new bl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Fl=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new I,a=new I;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let y=0;y<3;y++){let f=o.getX(p+y),g=o.getX(p+(y+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),ef(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),ef(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ef(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var mx=Object.freeze({__proto__:null,BoxGeometry:Oi,CapsuleGeometry:wl,CircleGeometry:Xa,ConeGeometry:El,CylinderGeometry:js,DodecahedronGeometry:Al,EdgesGeometry:Cl,ExtrudeGeometry:Rl,IcosahedronGeometry:Ll,LatheGeometry:Gr,OctahedronGeometry:Pl,PlaneGeometry:Yt,PolyhedronGeometry:ur,RingGeometry:dr,ShapeGeometry:Il,SphereGeometry:fi,TetrahedronGeometry:Dl,TorusGeometry:ja,TorusKnotGeometry:Ul,TubeGeometry:Nl,WireframeGeometry:Fl});var wt=class extends lr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ol=class extends lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ev(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Wr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends Wr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case qh:a=e,o=2*t-i;break;case Xh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:s=e,l=2*i-t;break;case Xh:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),y=m*m,f=y*m,g=-d*f+2*d*y-d*m,v=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*y+.5*m,M=p*f-p*y;for(let A=0;A!==o;++A)a[A]=g*s[h+A]+v*s[c+A]+x*s[l+A]+M*s[u+A];return a}},kl=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Vl=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fl(t,this.TimeBufferType),this.values=fl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fl(e.times,Array),values:fl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case vl:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&ev(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ml,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Nn.prototype.TimeBufferType=Float32Array,Nn.prototype.ValueBufferType=Float32Array,Nn.prototype.DefaultInterpolation=vl;var ar=class extends Nn{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="bool",ar.prototype.ValueBufferType=Array,ar.prototype.DefaultInterpolation=Rs,ar.prototype.InterpolantFactoryMethodLinear=void 0,ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Nn{};Gl.prototype.ValueTypeName="color";var Hl=class extends Nn{};Hl.prototype.ValueTypeName="number";var Wl=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)ke.slerpFlat(a,0,s,c-o,s,c,l);return a}},Ks=class extends Nn{InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion",Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends Nn{constructor(e,t,i){super(e,t,i)}};sr.prototype.ValueTypeName="string",sr.prototype.ValueBufferType=Array,sr.prototype.DefaultInterpolation=Rs,sr.prototype.InterpolantFactoryMethodLinear=void 0,sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Nn{};ql.prototype.ValueTypeName="vector";var Kh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Xl=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},om=new Xl,Ya=class{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var jl=class extends Ya{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Kh.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=za("img");function l(){h(),Kh.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var qr=class extends Ya{constructor(e){super(e)}load(e,t,i,r){let a=new Xt,s=new jl(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},Qs=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},eo=class extends Qs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vh=new Te,tf=new I,nf=new I,Qh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(tf),nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nf),t.updateMatrixWorld(),Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var gx=new Te,vx=new I,yx=new I;var to=class extends cr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=class extends Qh{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new eu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xx=new Te,_x=new Te,Mx=new Te;var Yl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Sx=new I,bx=new ke,Tx=new I,wx=new I;var Ex=new I,Ax=new ke,Cx=new I,Rx=new I;var Hu="\\[\\]\\.:\\/",tv=new RegExp("["+Hu+"]","g"),Gh="[^"+Hu+"]",nv="[^"+Hu.replace("\\.","")+"]",iv=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Gh)+/(WCOD+)?/.source.replace("WCOD",nv)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh)+"$"),rv=["material","materials","bones","map"],Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tv,"")}static parseTrackName(e){let t=iv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);rv.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=class{constructor(n,e,t){let i=t||Mt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray],Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var Px=new Te;var Ix=new de;var Dx=new I,Ux=new I;var Nx=new I;var Fx=new I,Ox=new Te,Bx=new Te;var zx=new I,kx=new Ie,Vx=new Ie;var Gx=new I,Hx=new I,Wx=new I;var qx=new I,Xx=new cr;var jx=new Sn;var Yx=new I;function Wu(n,e,t,i){let r=(function(a){switch(a){case Jn:case ou:return{byteLength:1,components:1};case Ja:case lu:case fn:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case fr:case oc:case On:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case Qa:case hc:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case mn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Pm(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function sv(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var We={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Se={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},gi={basic:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:ln([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:ln([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:ln([Se.points,Se.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:ln([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:ln([Se.common,Se.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:ln([Se.sprite,Se.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:ln([Se.common,Se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:ln([Se.lights,Se.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};gi.physical={uniforms:ln([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var yc={r:0,b:0,g:0},Kr=new Bt,ov=new Te;function lv(n,e,t,i,r,a,s){let o=new Ie(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function y(f,g){f.getRGB(yc,Vu(n)),i.buffers.color.setClear(yc.r,yc.g,yc.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,y(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,y(o,h)},render:function(f){let g=!1,v=m(f);v===null?y(o,h):v&&v.isColor&&(y(v,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let v=m(g);v&&(v.isCubeTexture||v.mapping===ro)?(c===void 0&&(c=new st(new Oi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Jr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Kr.copy(g.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(Kr)),c.material.toneMapped=nt.getTransfer(v.colorSpace)!==dt,u===v&&d===v.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new st(new Yt(2,2),new on({name:"BackgroundMaterial",uniforms:Jr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Za,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=nt.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function cv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let v=[],x=[],M=[];for(let A=0;A<t;A++)v[A]=0,x[A]=0,M[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:x,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let v=0,x=g.length;v<x;v++)g[v]=0}function u(g){d(g,0)}function d(g,v){let x=a.newAttributes,M=a.enabledAttributes,A=a.attributeDivisors;x[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),A[g]!==v&&(n.vertexAttribDivisor(g,v),A[g]=v)}function p(){let g=a.newAttributes,v=a.enabledAttributes;for(let x=0,M=v.length;x<M;x++)v[x]!==g[x]&&(n.disableVertexAttribArray(x),v[x]=0)}function m(g,v,x,M,A,w,N){N===!0?n.vertexAttribIPointer(g,v,x,A,w):n.vertexAttribPointer(g,v,x,M,A,w)}function y(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,v,x,M,A){let w=!1,N=(function(E,F,z){let G=z.wireframe===!0,V=i[E.id];V===void 0&&(V={},i[E.id]=V);let ee=V[F.id];ee===void 0&&(ee={},V[F.id]=ee);let W=ee[G];return W===void 0&&(W=c(n.createVertexArray()),ee[G]=W),W})(M,x,v);a!==N&&(a=N,o(a.object)),w=(function(E,F,z,G){let V=a.attributes,ee=F.attributes,W=0,J=z.getAttributes();for(let Y in J)if(J[Y].location>=0){let Q=V[Y],ae=ee[Y];if(ae===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor)),Q===void 0||Q.attribute!==ae||ae&&Q.data!==ae.data)return!0;W++}return a.attributesNum!==W||a.index!==G})(g,M,x,A),w&&(function(E,F,z,G){let V={},ee=F.attributes,W=0,J=z.getAttributes();for(let Y in J)if(J[Y].location>=0){let Q=ee[Y];Q===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor));let ae={};ae.attribute=Q,Q&&Q.data&&(ae.data=Q.data),V[Y]=ae,W++}a.attributes=V,a.attributesNum=W,a.index=G})(g,M,x,A),A!==null&&e.update(A,n.ELEMENT_ARRAY_BUFFER),(w||s)&&(s=!1,(function(E,F,z,G){h();let V=G.attributes,ee=z.getAttributes(),W=F.defaultAttributeValues;for(let J in ee){let Y=ee[J];if(Y.location>=0){let Q=V[J];if(Q===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),Q!==void 0){let ae=Q.normalized,ge=Q.itemSize,se=e.get(Q);if(se===void 0)continue;let q=se.buffer,$=se.type,ce=se.bytesPerElement,me=$===n.INT||$===n.UNSIGNED_INT||Q.gpuType===oc;if(Q.isInterleavedBufferAttribute){let he=Q.data,C=he.stride,T=Q.offset;if(he.isInstancedInterleavedBuffer){for(let O=0;O<Y.locationSize;O++)d(Y.location+O,he.meshPerAttribute);E.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let O=0;O<Y.locationSize;O++)u(Y.location+O);n.bindBuffer(n.ARRAY_BUFFER,q);for(let O=0;O<Y.locationSize;O++)m(Y.location+O,ge/Y.locationSize,$,ae,C*ce,(T+ge/Y.locationSize*O)*ce,me)}else{if(Q.isInstancedBufferAttribute){for(let he=0;he<Y.locationSize;he++)d(Y.location+he,Q.meshPerAttribute);E.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let he=0;he<Y.locationSize;he++)u(Y.location+he);n.bindBuffer(n.ARRAY_BUFFER,q);for(let he=0;he<Y.locationSize;he++)m(Y.location+he,ge/Y.locationSize,$,ae,ge*ce,ge/Y.locationSize*he*ce,me)}}else if(W!==void 0){let ae=W[J];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(Y.location,ae);break;case 3:n.vertexAttrib3fv(Y.location,ae);break;case 4:n.vertexAttrib4fv(Y.location,ae);break;default:n.vertexAttrib1fv(Y.location,ae)}}}}p()})(g,v,x,M),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:y,resetDefaultState:f,dispose:function(){y();for(let g in i){let v=i[g];for(let x in v){let M=v[x];for(let A in M)l(M[A].object),delete M[A];delete v[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let v=i[g.id];for(let x in v){let M=v[x];for(let A in M)l(M[A].object),delete M[A];delete v[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let v in i){let x=i[v];if(x[g.id]===void 0)continue;let M=x[g.id];for(let A in M)l(M[A].object),delete M[A];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function hv(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function uv(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===mn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Jn&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==On&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function dv(n){let e=this,t=null,i=0,r=!1,a=!1,s=new di,o=new Pe,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,y=null;if(m!==0){if(y=l.value,p!==!0||y===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(y===null||y.length<f)&&(y=new Float32Array(f));for(let v=0,x=d;v!==m;++v,x+=4)s.copy(h[v]).applyMatrix4(g,o),s.normal.toArray(y,x),y[x+3]=s.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,y}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,y=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!y)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,v=4*g,x=f.clippingState||null;l.value=x,x=c(p,u,v,d);for(let M=0;M!==v;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function pv(n){let e=new WeakMap;function t(r,a){return a===rc?r.mapping=jr:a===ac&&(r.mapping=Yr),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===rc||a===ac){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new Ga(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var lm=[.125,.215,.35,.446,.526,.582],so=20,qu=new to,cm=new Ie,Xu=null,ju=0,Yu=0,Zu=!1,ea=(1+Math.sqrt(5))/2,es=1/ea,hm=[new I(-ea,es,0),new I(ea,es,0),new I(-es,0,ea),new I(es,0,ea),new I(0,ea,-es),new I(0,ea,es),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ta=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Xu=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xu,ju,Yu),this._renderer.xr.enabled=Zu,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xu=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:fn,format:mn,colorSpace:Fr,depthBuffer:!1},r=um(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=um(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+lm.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>s-4?m=lm[d-s+4-1]:d===0&&(m=0),c.push(m);let y=1/(p-2),f=-y,g=1+y,v=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,M=6,A=3,w=2,N=1,E=new Float32Array(A*M*x),F=new Float32Array(w*M*x),z=new Float32Array(N*M*x);for(let V=0;V<x;V++){let ee=V%3*2/3-1,W=V>2?0:-1,J=[ee,W,0,ee+2/3,W,0,ee+2/3,W+1,0,ee,W,0,ee+2/3,W+1,0,ee,W+1,0];E.set(J,A*M*V),F.set(v,w*M*V);let Y=[V,V,V,V,V,V];z.set(Y,N*M*V)}let G=new ct;G.setAttribute("position",new it(E,A)),G.setAttribute("uv",new it(F,w)),G.setAttribute("faceIndex",new it(z,N)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(so),h=new I(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:ad(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,qu)}_sceneToCubeUV(e,t,i,r){let a=new Ot(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(cm),l.toneMapping=zi,l.autoClear=!1;let u=new Tn({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),d=new st(new Oi,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(cm),p=!0);for(let y=0;y<6;y++){let f=y%3;f===0?(a.up.set(0,s[y],0),a.lookAt(o[y],0,0)):f===1?(a.up.set(0,0,s[y]),a.lookAt(0,o[y],0)):(a.up.set(0,s[y],0),a.lookAt(0,0,o[y]));let g=this._cubeSize;xc(r,f*g,y>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===jr||e.mapping===Yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=pm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dm());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new st(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;xc(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,qu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=hm[(r-a-1)%hm.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new st(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,y=isFinite(a)?1+Math.floor(3*m):so;y>so&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let f=[],g=0;for(let M=0;M<so;++M){let A=M/m,w=Math.exp(-A*A/2);f.push(w),M===0?g+=w:M<y&&(g+=2*w)}for(let M=0;M<f.length;M++)f[M]=f[M]/g;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let x=this._sizeLods[r];xc(t,3*x*(r>v-4?r-v+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,qu)}};function um(n,e,t){let i=new dn(n,e,t);return i.texture.mapping=ro,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function dm(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ad(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})}function pm(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pr,depthTest:!1,depthWrite:!1})}function ad(){return`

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
	`}function fv(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===rc||a===ac,o=a===jr||a===Yr;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new ta(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new ta(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&$r("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function gv(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let y=h.array;d=h.version;for(let f=0,g=y.length;f<g;f+=3){let v=y[f+0],x=y[f+1],M=y[f+2];c.push(v,x,x,M,M,v)}}else{if(u===void 0)return;{let y=u.array;d=u.version;for(let f=0,g=y.length/3-1;f<g;f+=3){let v=f+0,x=f+1,M=f+2;c.push(v,x,x,M,M,v)}}}let p=new(ku(c)?Fs:Ns)(c,1);p.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function vv(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function yv(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function xv(n,e,t){let i=new WeakMap,r=new Xe;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let E=function(){w.dispose(),i.delete(s),s.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,y=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let x=s.attributes.position.count*v,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*M*4*h),w=new Ds(A,x,M,h);w.type=On,w.needsUpdate=!0;let N=4*v;for(let F=0;F<h;F++){let z=y[F],G=f[F],V=g[F],ee=x*M*4*F;for(let W=0;W<z.count;W++){let J=W*N;d===!0&&(r.fromBufferAttribute(z,W),A[ee+J+0]=r.x,A[ee+J+1]=r.y,A[ee+J+2]=r.z,A[ee+J+3]=0),p===!0&&(r.fromBufferAttribute(G,W),A[ee+J+4]=r.x,A[ee+J+5]=r.y,A[ee+J+6]=r.z,A[ee+J+7]=0),m===!0&&(r.fromBufferAttribute(V,W),A[ee+J+8]=r.x,A[ee+J+9]=r.y,A[ee+J+10]=r.z,A[ee+J+11]=V.itemSize===4?r.w:1)}}u={count:h,texture:w,size:new de(x,M)},i.set(s,u),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function _v(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Im=new Xt,fm=new Vs(1,1),Dm=new Ds,Um=new ka,Nm=new Os,mm=[],gm=[],vm=new Float32Array(16),ym=new Float32Array(9),xm=new Float32Array(4);function ns(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=mm[r];if(a===void 0&&(a=new Float32Array(r),mm[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sc(n,e){let t=gm[e];t===void 0&&(t=new Int32Array(e),gm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;xm.set(i),n.uniformMatrix2fv(this.addr,!1,xm),kt(t,i)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;ym.set(i),n.uniformMatrix3fv(this.addr,!1,ym),kt(t,i)}}function Av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;vm.set(i),n.uniformMatrix4fv(this.addr,!1,vm),kt(t,i)}}function Cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Fv(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(fm.compareFunction=Bu,a=fm):a=Im,t.setTexture2D(e||a,r)}function Ov(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Um,r)}function Bv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Nm,r)}function zv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Dm,r)}function kv(n,e){n.uniform1fv(this.addr,e)}function Vv(n,e){let t=ns(e,this.size,2);n.uniform2fv(this.addr,t)}function Gv(n,e){let t=ns(e,this.size,3);n.uniform3fv(this.addr,t)}function Hv(n,e){let t=ns(e,this.size,4);n.uniform4fv(this.addr,t)}function Wv(n,e){let t=ns(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qv(n,e){let t=ns(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xv(n,e){let t=ns(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jv(n,e){n.uniform1iv(this.addr,e)}function Yv(n,e){n.uniform2iv(this.addr,e)}function Zv(n,e){n.uniform3iv(this.addr,e)}function $v(n,e){n.uniform4iv(this.addr,e)}function Jv(n,e){n.uniform1uiv(this.addr,e)}function Kv(n,e){n.uniform2uiv(this.addr,e)}function Qv(n,e){n.uniform3uiv(this.addr,e)}function e1(n,e){n.uniform4uiv(this.addr,e)}function t1(n,e,t){let i=this.cache,r=e.length,a=Sc(t,r);zt(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Im,a[s])}function n1(n,e,t){let i=this.cache,r=e.length,a=Sc(t,r);zt(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Um,a[s])}function i1(n,e,t){let i=this.cache,r=e.length,a=Sc(t,r);zt(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Nm,a[s])}function r1(n,e,t){let i=this.cache,r=e.length,a=Sc(t,r);zt(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Dm,a[s])}var Ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Mv;case 35664:return Sv;case 35665:return bv;case 35666:return Tv;case 35674:return wv;case 35675:return Ev;case 35676:return Av;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Lv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Dv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}})(t.type)}},Ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return kv;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return qv;case 35676:return Xv;case 5124:case 35670:return jv;case 35667:case 35671:return Yv;case 35668:case 35672:return Zv;case 35669:case 35673:return $v;case 5125:return Jv;case 36294:return Kv;case 36295:return Qv;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return r1}})(t.type)}},Qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},$u=/(\w+)(\])?(\[|\.)?/g;function _m(n,e){n.seq.push(e),n.map[e.id]=e}function a1(n,e,t){let i=n.name,r=i.length;for($u.lastIndex=0;;){let a=$u.exec(i),s=$u.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){_m(t,c===void 0?new Ju(o,n,e):new Ku(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Qu(o),_m(t,h)),t=h}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);a1(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Mm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var s1=0,Sm=new Pe;function bm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function o1(n,e){let t=(function(i){nt._getMatrix(Sm,nt.workingColorSpace,i);let r=`mat3( ${Sm.elements.map((a=>a.toFixed(4)))} )`;switch(nt.getTransfer(i)){case Ls:return[r,"LinearTransferOETF"];case dt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l1(n,e){let t;switch(e){case Rf:t="Linear";break;case Lf:t="Reinhard";break;case Pf:t="Cineon";break;case ic:t="ACESFilmic";break;case Df:t="AgX";break;case Uf:t="Neutral";break;case If:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new I;function c1(){return nt.getLuminanceCoefficients(_c),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${_c.x.toFixed(4)}, ${_c.y.toFixed(4)}, ${_c.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oo(n){return n!==""}function Tm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(n){return n.replace(h1,d1)}var u1=new Map;function d1(n,e){let t=We[e];if(t===void 0){let i=u1.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return ed(t)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(n){return n.replace(p1,f1)}function f1(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Am(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function m1(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(G){let V="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===nu?V="SHADOWMAP_TYPE_PCF":G.shadowMapType===Zl?V="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===mi&&(V="SHADOWMAP_TYPE_VSM"),V})(t),c=(function(G){let V="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case jr:case Yr:V="ENVMAP_TYPE_CUBE";break;case ro:V="ENVMAP_TYPE_CUBE_UV"}return V})(t),h=(function(G){let V="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===Yr&&(V="ENVMAP_MODE_REFRACTION"),V})(t),u=(function(G){let V="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case Ef:V="ENVMAP_BLENDING_MULTIPLY";break;case Af:V="ENVMAP_BLENDING_MIX";break;case Cf:V="ENVMAP_BLENDING_ADD"}return V})(t),d=(function(G){let V=G.envMapCubeUVHeight;if(V===null)return null;let ee=Math.log2(V)-2,W=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,ee),112)),texelHeight:W,maxMip:ee}})(t),p=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)})(t),m=(function(G){let V=[];for(let ee in G){let W=G[ee];W!==!1&&V.push("#define "+ee+" "+W)}return V.join(`
`)})(a),y=r.createProgram(),f,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oo).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oo).join(`
`),g.length>0&&(g+=`
`)):(f=[Am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),g=[Am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?We.tonemapping_pars_fragment:"",t.toneMapping!==zi?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),c1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),s=ed(s),s=Tm(s,t),s=wm(s,t),o=ed(o),o=Tm(o,t),o=wm(o,t),s=Em(s),o=Em(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+f+s,M=v+g+o,A=Mm(r,r.VERTEX_SHADER,x),w=Mm(r,r.FRAGMENT_SHADER,M);function N(G){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(y).trim(),ee=r.getShaderInfoLog(A).trim(),W=r.getShaderInfoLog(w).trim(),J=!0,Y=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,A,w);else{let Q=bm(r,A,"vertex"),ae=bm(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+V+`
`+Q+`
`+ae)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):ee!==""&&W!==""||(Y=!1);Y&&(G.diagnostics={runnable:J,programLog:V,vertexShader:{log:ee,prefix:f},fragmentShader:{log:W,prefix:g}})}r.deleteShader(A),r.deleteShader(w),E=new ts(r,y),F=(function(V,ee){let W={},J=V.getProgramParameter(ee,V.ACTIVE_ATTRIBUTES);for(let Y=0;Y<J;Y++){let Q=V.getActiveAttrib(ee,Y),ae=Q.name,ge=1;Q.type===V.FLOAT_MAT2&&(ge=2),Q.type===V.FLOAT_MAT3&&(ge=3),Q.type===V.FLOAT_MAT4&&(ge=4),W[ae]={type:Q.type,location:V.getAttribLocation(ee,ae),locationSize:ge}}return W})(r,y)}let E,F;r.attachShader(y,A),r.attachShader(y,w),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y),this.getUniforms=function(){return E===void 0&&N(this),E},this.getAttributes=function(){return F===void 0&&N(this),F};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(y,37297)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=w,this}var g1=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nd(e),t.set(e,i)),i}},nd=class{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}};function v1(n,e,t,i,r,a,s){let o=new Us,l=new td,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,v,x,M){let A=x.fog,w=M.geometry,N=f.isMeshStandardMaterial?x.environment:null,E=(f.isMeshStandardMaterial?t:e).get(f.envMap||N),F=E&&E.mapping===ro?E.image.height:null,z=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let G=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,V=G!==void 0?G.length:0,ee,W,J,Y,Q=0;if(w.morphAttributes.position!==void 0&&(Q=1),w.morphAttributes.normal!==void 0&&(Q=2),w.morphAttributes.color!==void 0&&(Q=3),z){let li=gi[z];ee=li.vertexShader,W=li.fragmentShader}else ee=f.vertexShader,W=f.fragmentShader,l.update(f),J=l.getVertexShaderID(f),Y=l.getFragmentShaderID(f);let ae=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),se=M.isInstancedMesh===!0,q=M.isBatchedMesh===!0,$=!!f.map,ce=!!f.matcap,me=!!E,he=!!f.aoMap,C=!!f.lightMap,T=!!f.bumpMap,O=!!f.normalMap,_=!!f.displacementMap,b=!!f.emissiveMap,L=!!f.metalnessMap,S=!!f.roughnessMap,R=f.anisotropy>0,D=f.clearcoat>0,j=f.dispersion>0,U=f.iridescence>0,X=f.sheen>0,H=f.transmission>0,te=R&&!!f.anisotropyMap,pe=D&&!!f.clearcoatMap,ye=D&&!!f.clearcoatNormalMap,k=D&&!!f.clearcoatRoughnessMap,K=U&&!!f.iridescenceMap,ne=U&&!!f.iridescenceThicknessMap,re=X&&!!f.sheenColorMap,le=X&&!!f.sheenRoughnessMap,fe=!!f.specularMap,xe=!!f.specularColorMap,Ae=!!f.specularIntensityMap,_e=H&&!!f.transmissionMap,we=H&&!!f.thicknessMap,De=!!f.gradientMap,ut=!!f.alphaMap,lt=f.alphaTest>0,Ke=!!f.alphaHash,Rt=!!f.extensions,Qt=zi;f.toneMapped&&(ae!==null&&ae.isXRRenderTarget!==!0||(Qt=n.toneMapping));let B={shaderID:z,shaderType:f.type,shaderName:f.name,vertexShader:ee,fragmentShader:W,defines:f.defines,customVertexShaderID:J,customFragmentShaderID:Y,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:q,batchingColor:q&&M._colorsTexture!==null,instancing:se,instancingColor:se&&M.instanceColor!==null,instancingMorph:se&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Fr,alphaToCoverage:!!f.alphaToCoverage,map:$,matcap:ce,envMap:me,envMapMode:me&&E.mapping,envMapCubeUVHeight:F,aoMap:he,lightMap:C,bumpMap:T,normalMap:O,displacementMap:d&&_,emissiveMap:b,normalMapObjectSpace:O&&f.normalMapType===qf,normalMapTangentSpace:O&&f.normalMapType===Wf,metalnessMap:L,roughnessMap:S,anisotropy:R,anisotropyMap:te,clearcoat:D,clearcoatMap:pe,clearcoatNormalMap:ye,clearcoatRoughnessMap:k,dispersion:j,iridescence:U,iridescenceMap:K,iridescenceThicknessMap:ne,sheen:X,sheenColorMap:re,sheenRoughnessMap:le,specularMap:fe,specularColorMap:xe,specularIntensityMap:Ae,transmission:H,transmissionMap:_e,thicknessMap:we,gradientMap:De,opaque:f.transparent===!1&&f.blending===no&&f.alphaToCoverage===!1,alphaMap:ut,alphaTest:lt,alphaHash:Ke,combine:f.combine,mapUv:$&&y(f.map.channel),aoMapUv:he&&y(f.aoMap.channel),lightMapUv:C&&y(f.lightMap.channel),bumpMapUv:T&&y(f.bumpMap.channel),normalMapUv:O&&y(f.normalMap.channel),displacementMapUv:_&&y(f.displacementMap.channel),emissiveMapUv:b&&y(f.emissiveMap.channel),metalnessMapUv:L&&y(f.metalnessMap.channel),roughnessMapUv:S&&y(f.roughnessMap.channel),anisotropyMapUv:te&&y(f.anisotropyMap.channel),clearcoatMapUv:pe&&y(f.clearcoatMap.channel),clearcoatNormalMapUv:ye&&y(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&y(f.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&y(f.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&y(f.iridescenceThicknessMap.channel),sheenColorMapUv:re&&y(f.sheenColorMap.channel),sheenRoughnessMapUv:le&&y(f.sheenRoughnessMap.channel),specularMapUv:fe&&y(f.specularMap.channel),specularColorMapUv:xe&&y(f.specularColorMap.channel),specularIntensityMapUv:Ae&&y(f.specularIntensityMap.channel),transmissionMapUv:_e&&y(f.transmissionMap.channel),thicknessMapUv:we&&y(f.thicknessMap.channel),alphaMapUv:ut&&y(f.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(O||R),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!w.attributes.uv&&($||ut),fog:!!A,useFog:f.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:M.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:$&&f.map.isVideoTexture===!0&&nt.getTransfer(f.map.colorSpace)===dt,decodeVideoTextureEmissive:b&&f.emissiveMap.isVideoTexture===!0&&nt.getTransfer(f.emissiveMap.colorSpace)===dt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Zt,flipSided:f.side===An,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Rt&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&f.extensions.multiDraw===!0||q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)g.push(v),g.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)})(g,f),(function(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],v;if(g){let x=gi[g];v=rm.clone(x.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,g){let v;for(let x=0,M=h.length;x<M;x++){let A=h[x];if(A.cacheKey===g){v=A,++v.usedTimes;break}}return v===void 0&&(v=new m1(n,g,f,a),h.push(v)),v},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function y1(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function x1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Cm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rm(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||x1),i.length>1&&i.sort(o||Cm),r.length>1&&r.sort(o||Cm)}}}function _1(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Rm,n.set(e,[r])):t>=i.length?(r=new Rm,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function M1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ie};break;case"SpotLight":t={position:new I,direction:new I,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new I,halfWidth:new I,halfHeight:new I}}return n[e.id]=t,t}}}var S1=0;function b1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function T1(n){let e=new M1,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new I);let r=new I,a=new Te,s=new Te;return{setup:function(o){let l=0,c=0,h=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let u=0,d=0,p=0,m=0,y=0,f=0,g=0,v=0,x=0,M=0,A=0;o.sort(b1);for(let N=0,E=o.length;N<E;N++){let F=o[N],z=F.color,G=F.intensity,V=F.distance,ee=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)l+=z.r*G,c+=z.g*G,h+=z.b*G;else if(F.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(F.sh.coefficients[W],G);A++}else if(F.isDirectionalLight){let W=e.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let J=F.shadow,Y=t.get(F);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.directionalShadow[u]=Y,i.directionalShadowMap[u]=ee,i.directionalShadowMatrix[u]=F.shadow.matrix,f++}i.directional[u]=W,u++}else if(F.isSpotLight){let W=e.get(F);W.position.setFromMatrixPosition(F.matrixWorld),W.color.copy(z).multiplyScalar(G),W.distance=V,W.coneCos=Math.cos(F.angle),W.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),W.decay=F.decay,i.spot[p]=W;let J=F.shadow;if(F.map&&(i.spotLightMap[x]=F.map,x++,J.updateMatrices(F),F.castShadow&&M++),i.spotLightMatrix[p]=J.matrix,F.castShadow){let Y=t.get(F);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=ee,v++}p++}else if(F.isRectAreaLight){let W=e.get(F);W.color.copy(z).multiplyScalar(G),W.halfWidth.set(.5*F.width,0,0),W.halfHeight.set(0,.5*F.height,0),i.rectArea[m]=W,m++}else if(F.isPointLight){let W=e.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),W.distance=F.distance,W.decay=F.decay,F.castShadow){let J=F.shadow,Y=t.get(F);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,Y.shadowCameraNear=J.camera.near,Y.shadowCameraFar=J.camera.far,i.pointShadow[d]=Y,i.pointShadowMap[d]=ee,i.pointShadowMatrix[d]=F.shadow.matrix,g++}i.point[d]=W,d++}else if(F.isHemisphereLight){let W=e.get(F);W.skyColor.copy(F.color).multiplyScalar(G),W.groundColor.copy(F.groundColor).multiplyScalar(G),i.hemi[y]=W,y++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let w=i.hash;w.directionalLength===u&&w.pointLength===d&&w.spotLength===p&&w.rectAreaLength===m&&w.hemiLength===y&&w.numDirectionalShadows===f&&w.numPointShadows===g&&w.numSpotShadows===v&&w.numSpotMaps===x&&w.numLightProbes===A||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=y,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=v+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,w.directionalLength=u,w.pointLength=d,w.spotLength=p,w.rectAreaLength=m,w.hemiLength=y,w.numDirectionalShadows=f,w.numPointShadows=g,w.numSpotShadows=v,w.numSpotMaps=x,w.numLightProbes=A,i.version=S1++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let y=0,f=o.length;y<f;y++){let g=o[y];if(g.isDirectionalLight){let v=i.directional[c];v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),c++}else if(g.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let v=i.rectArea[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(m),p++}}},state:i}}function Lm(n){let e=new T1(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function w1(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Lm(n),e.set(t,[a])):i>=r.length?(a=new Lm(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function E1(n,e,t){let i=new Vr,r=new de,a=new de,s=new Xe,o=new Ol({depthPacking:Hf}),l=new Bl,c={},h=t.maxTextureSize,u={[Za]:An,[An]:Za,[Zt]:Zt},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new st(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu;let g=this.type;function v(w,N){let E=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new dn(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(N,null,E,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(N,null,E,p,y,null)}function x(w,N,E,F){let z=null,G=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(G!==void 0)z=G;else if(z=E.isPointLight===!0?l:o,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let V=z.uuid,ee=N.uuid,W=c[V];W===void 0&&(W={},c[V]=W);let J=W[ee];J===void 0&&(J=z.clone(),W[ee]=J,N.addEventListener("dispose",A)),z=J}return z.visible=N.visible,z.wireframe=N.wireframe,z.side=F===mi?N.shadowSide!==null?N.shadowSide:N.side:N.shadowSide!==null?N.shadowSide:u[N.side],z.alphaMap=N.alphaMap,z.alphaTest=N.alphaTest,z.map=N.map,z.clipShadows=N.clipShadows,z.clippingPlanes=N.clippingPlanes,z.clipIntersection=N.clipIntersection,z.displacementMap=N.displacementMap,z.displacementScale=N.displacementScale,z.displacementBias=N.displacementBias,z.wireframeLinewidth=N.wireframeLinewidth,z.linewidth=N.linewidth,E.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(n.properties.get(z).light=E),z}function M(w,N,E,F,z){if(w.visible===!1)return;if(w.layers.test(N.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===mi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let V=e.update(w),ee=w.material;if(Array.isArray(ee)){let W=V.groups;for(let J=0,Y=W.length;J<Y;J++){let Q=W[J],ae=ee[Q.materialIndex];if(ae&&ae.visible){let ge=x(w,ae,F,z);w.onBeforeShadow(n,w,N,E,V,ge,Q),n.renderBufferDirect(E,null,V,ge,w,Q),w.onAfterShadow(n,w,N,E,V,ge,Q)}}}else if(ee.visible){let W=x(w,ee,F,z);w.onBeforeShadow(n,w,N,E,V,W,null),n.renderBufferDirect(E,null,V,W,w,null),w.onAfterShadow(n,w,N,E,V,W,null)}}let G=w.children;for(let V=0,ee=G.length;V<ee;V++)M(G[V],N,E,F,z)}function A(w){w.target.removeEventListener("dispose",A);for(let N in c){let E=c[N],F=w.target.uuid;F in E&&(E[F].dispose(),delete E[F])}}this.render=function(w,N,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let F=n.getRenderTarget(),z=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),V=n.state;V.setBlending(pr),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let ee=g!==mi&&this.type===mi,W=g===mi&&this.type!==mi;for(let J=0,Y=w.length;J<Y;J++){let Q=w[J],ae=Q.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;r.copy(ae.mapSize);let ge=ae.getFrameExtents();if(r.multiply(ge),a.copy(ae.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/ge.x),r.x=a.x*ge.x,ae.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/ge.y),r.y=a.y*ge.y,ae.mapSize.y=a.y)),ae.map===null||ee===!0||W===!0){let q=this.type!==mi?{minFilter:Fn,magFilter:Fn}:{};ae.map!==null&&ae.map.dispose(),ae.map=new dn(r.x,r.y,q),ae.map.texture.name=Q.name+".shadowMap",ae.camera.updateProjectionMatrix()}n.setRenderTarget(ae.map),n.clear();let se=ae.getViewportCount();for(let q=0;q<se;q++){let $=ae.getViewport(q);s.set(a.x*$.x,a.y*$.y,a.x*$.z,a.y*$.w),V.viewport(s),ae.updateMatrices(Q,q),i=ae.getFrustum(),M(N,E,ae.camera,Q,this.type)}ae.isPointLightShadow!==!0&&this.type===mi&&v(ae,E),ae.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(F,z,G)}}var A1={[$l]:Jl,[Kl]:tc,[Ql]:nc,[io]:ec,[Jl]:$l,[tc]:Kl,[nc]:Ql,[ec]:io};function C1(n,e){let t=new function(){let S=!1,R=new Xe,D=null,j=new Xe(0,0,0,0);return{setMask:function(U){D===U||S||(n.colorMask(U,U,U,U),D=U)},setLocked:function(U){S=U},setClear:function(U,X,H,te,pe){pe===!0&&(U*=te,X*=te,H*=te),R.set(U,X,H,te),j.equals(R)===!1&&(n.clearColor(U,X,H,te),j.copy(R))},reset:function(){S=!1,D=null,j.set(-1,0,0,0)}}},i=new function(){let S=!1,R=!1,D=null,j=null,U=null;return{setReversed:function(X){if(R!==X){let H=e.get("EXT_clip_control");R?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT);let te=U;U=null,this.setClear(te)}R=X},getReversed:function(){return R},setTest:function(X){X?me(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(X){D===X||S||(n.depthMask(X),D=X)},setFunc:function(X){if(R&&(X=A1[X]),j!==X){switch(X){case $l:n.depthFunc(n.NEVER);break;case Jl:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case io:n.depthFunc(n.LEQUAL);break;case Ql:n.depthFunc(n.EQUAL);break;case ec:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=X}},setLocked:function(X){S=X},setClear:function(X){U!==X&&(R&&(X=1-X),n.clearDepth(X),U=X)},reset:function(){S=!1,D=null,j=null,U=null,R=!1}}},r=new function(){let S=!1,R=null,D=null,j=null,U=null,X=null,H=null,te=null,pe=null;return{setTest:function(ye){S||(ye?me(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(ye){R===ye||S||(n.stencilMask(ye),R=ye)},setFunc:function(ye,k,K){D===ye&&j===k&&U===K||(n.stencilFunc(ye,k,K),D=ye,j=k,U=K)},setOp:function(ye,k,K){X===ye&&H===k&&te===K||(n.stencilOp(ye,k,K),X=ye,H=k,te=K)},setLocked:function(ye){S=ye},setClear:function(ye){pe!==ye&&(n.clearStencil(ye),pe=ye)},reset:function(){S=!1,R=null,D=null,j=null,U=null,X=null,H=null,te=null,pe=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,y=null,f=null,g=null,v=null,x=null,M=new Ie(0,0,0),A=0,w=!1,N=null,E=null,F=null,z=null,G=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,W=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(J)[1]),ee=W>=1):J.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),ee=W>=2);let Y=null,Q={},ae=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),se=new Xe().fromArray(ae),q=new Xe().fromArray(ge);function $(S,R,D,j){let U=new Uint8Array(4),X=n.createTexture();n.bindTexture(S,X),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<D;H++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(R,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,U):n.texImage2D(R+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,U);return X}let ce={};function me(S){o[S]!==!0&&(n.enable(S),o[S]=!0)}function he(S){o[S]!==!1&&(n.disable(S),o[S]=!1)}ce[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),me(n.DEPTH_TEST),i.setFunc(io),_(!1),b(tu),me(n.CULL_FACE),O(pr);let C={[$a]:n.FUNC_ADD,[of]:n.FUNC_SUBTRACT,[lf]:n.FUNC_REVERSE_SUBTRACT};C[cf]=n.MIN,C[hf]=n.MAX;let T={[uf]:n.ZERO,[df]:n.ONE,[pf]:n.SRC_COLOR,[mf]:n.SRC_ALPHA,[Mf]:n.SRC_ALPHA_SATURATE,[xf]:n.DST_COLOR,[vf]:n.DST_ALPHA,[ff]:n.ONE_MINUS_SRC_COLOR,[gf]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[yf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[bf]:n.ONE_MINUS_CONSTANT_COLOR,[Tf]:n.CONSTANT_ALPHA,[wf]:n.ONE_MINUS_CONSTANT_ALPHA};function O(S,R,D,j,U,X,H,te,pe,ye){if(S!==pr){if(d===!1&&(me(n.BLEND),d=!0),S===sf)U=U||R,X=X||D,H=H||j,R===m&&U===g||(n.blendEquationSeparate(C[R],C[U]),m=R,g=U),D===y&&j===f&&X===v&&H===x||(n.blendFuncSeparate(T[D],T[j],T[X],T[H]),y=D,f=j,v=X,x=H),te.equals(M)!==!1&&pe===A||(n.blendColor(te.r,te.g,te.b,pe),M.copy(te),A=pe),p=S,w=!1;else if(S!==p||ye!==w){if(m===$a&&g===$a||(n.blendEquation(n.FUNC_ADD),m=$a,g=$a),ye)switch(S){case no:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case iu:n.blendFunc(n.ONE,n.ONE);break;case ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case no:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case iu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}y=null,f=null,v=null,x=null,M.set(0,0,0),A=0,p=S,w=ye}}else d===!0&&(he(n.BLEND),d=!1)}function _(S){N!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),N=S)}function b(S){S!==rf?(me(n.CULL_FACE),S!==E&&(S===tu?n.cullFace(n.BACK):S===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),E=S}function L(S,R,D){S?(me(n.POLYGON_OFFSET_FILL),z===R&&G===D||(n.polygonOffset(R,D),z=R,G=D)):he(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:me,disable:he,bindFramebuffer:function(S,R){return l[S]!==R&&(n.bindFramebuffer(S,R),l[S]=R,S===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=R),S===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(S,R){let D=h,j=!1;if(S){D=c.get(R),D===void 0&&(D=[],c.set(R,D));let U=S.textures;if(D.length!==U.length||D[0]!==n.COLOR_ATTACHMENT0){for(let X=0,H=U.length;X<H;X++)D[X]=n.COLOR_ATTACHMENT0+X;D.length=U.length,j=!0}}else D[0]!==n.BACK&&(D[0]=n.BACK,j=!0);j&&n.drawBuffers(D)},useProgram:function(S){return u!==S&&(n.useProgram(S),u=S,!0)},setBlending:O,setMaterial:function(S,R){S.side===Zt?he(n.CULL_FACE):me(n.CULL_FACE);let D=S.side===An;R&&(D=!D),_(D),S.blending===no&&S.transparent===!1?O(pr):O(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let j=S.stencilWrite;r.setTest(j),j&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),L(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:_,setCullFace:b,setLineWidth:function(S){S!==F&&(ee&&n.lineWidth(S),F=S)},setPolygonOffset:L,setScissorTest:function(S){S?me(n.SCISSOR_TEST):he(n.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=n.TEXTURE0+V-1),Y!==S&&(n.activeTexture(S),Y=S)},bindTexture:function(S,R,D){D===void 0&&(D=Y===null?n.TEXTURE0+V-1:Y);let j=Q[D];j===void 0&&(j={type:void 0,texture:void 0},Q[D]=j),j.type===S&&j.texture===R||(Y!==D&&(n.activeTexture(D),Y=D),n.bindTexture(S,R||ce[S]),j.type=S,j.texture=R)},unbindTexture:function(){let S=Q[Y];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,R){let D=s.get(R);D===void 0&&(D=new WeakMap,s.set(R,D));let j=D.get(S);j===void 0&&(j=n.getUniformBlockIndex(R,S.name),D.set(S,j))},uniformBlockBinding:function(S,R){let D=s.get(R).get(S);a.get(R)!==D&&(n.uniformBlockBinding(R,D,S.__bindingPointIndex),a.set(R,D))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){se.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),se.copy(S))},viewport:function(S){q.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),q.copy(S))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},Y=null,Q={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,y=null,f=null,g=null,v=null,x=null,M=new Ie(0,0,0),A=0,w=!1,N=null,E=null,F=null,z=null,G=null,se.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function R1(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return p?new OffscreenCanvas(C,T):za("canvas")}function y(C,T,O){let _=1,b=he(C);if((b.width>O||b.height>O)&&(_=O/Math.max(b.width,b.height)),_<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let L=Math.floor(_*b.width),S=Math.floor(_*b.height);u===void 0&&(u=m(L,S));let R=T?m(L,S):u;return R.width=L,R.height=S,R.getContext("2d").drawImage(C,0,0,L,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+L+"x"+S+")."),R}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),C}return C}function f(C){return C.generateMipmaps}function g(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(C,T,O,_,b=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let L=T;if(T===n.RED&&(O===n.FLOAT&&(L=n.R32F),O===n.HALF_FLOAT&&(L=n.R16F),O===n.UNSIGNED_BYTE&&(L=n.R8)),T===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(L=n.R8UI),O===n.UNSIGNED_SHORT&&(L=n.R16UI),O===n.UNSIGNED_INT&&(L=n.R32UI),O===n.BYTE&&(L=n.R8I),O===n.SHORT&&(L=n.R16I),O===n.INT&&(L=n.R32I)),T===n.RG&&(O===n.FLOAT&&(L=n.RG32F),O===n.HALF_FLOAT&&(L=n.RG16F),O===n.UNSIGNED_BYTE&&(L=n.RG8)),T===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(L=n.RG8UI),O===n.UNSIGNED_SHORT&&(L=n.RG16UI),O===n.UNSIGNED_INT&&(L=n.RG32UI),O===n.BYTE&&(L=n.RG8I),O===n.SHORT&&(L=n.RG16I),O===n.INT&&(L=n.RG32I)),T===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(L=n.RGB8UI),O===n.UNSIGNED_SHORT&&(L=n.RGB16UI),O===n.UNSIGNED_INT&&(L=n.RGB32UI),O===n.BYTE&&(L=n.RGB8I),O===n.SHORT&&(L=n.RGB16I),O===n.INT&&(L=n.RGB32I)),T===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(L=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(L=n.RGBA16UI),O===n.UNSIGNED_INT&&(L=n.RGBA32UI),O===n.BYTE&&(L=n.RGBA8I),O===n.SHORT&&(L=n.RGBA16I),O===n.INT&&(L=n.RGBA32I)),T===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(L=n.RGB9_E5),T===n.RGBA){let S=b?Ls:nt.getTransfer(_);O===n.FLOAT&&(L=n.RGBA32F),O===n.HALF_FLOAT&&(L=n.RGBA16F),O===n.UNSIGNED_BYTE&&(L=S===dt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(L=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(L=n.RGB5_A1)}return L!==n.R16F&&L!==n.R32F&&L!==n.RG16F&&L!==n.RG32F&&L!==n.RGBA16F&&L!==n.RGBA32F||e.get("EXT_color_buffer_float"),L}function M(C,T){let O;return C?T===null||T===fr||T===Ka?O=n.DEPTH24_STENCIL8:T===On?O=n.DEPTH32F_STENCIL8:T===Ja&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fr||T===Ka?O=n.DEPTH_COMPONENT24:T===On?O=n.DEPTH_COMPONENT32F:T===Ja&&(O=n.DEPTH_COMPONENT16),O}function A(C,T){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fn&&C.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function w(C){let T=C.target;T.removeEventListener("dispose",w),(function(O){let _=i.get(O);if(_.__webglInit===void 0)return;let b=O.source,L=d.get(b);if(L){let S=L[_.__cacheKey];S.usedTimes--,S.usedTimes===0&&E(O),Object.keys(L).length===0&&d.delete(b)}i.remove(O)})(T),T.isVideoTexture&&h.delete(T)}function N(C){let T=C.target;T.removeEventListener("dispose",N),(function(O){let _=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(_.__webglFramebuffer[L]))for(let S=0;S<_.__webglFramebuffer[L].length;S++)n.deleteFramebuffer(_.__webglFramebuffer[L][S]);else n.deleteFramebuffer(_.__webglFramebuffer[L]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[L])}else{if(Array.isArray(_.__webglFramebuffer))for(let L=0;L<_.__webglFramebuffer.length;L++)n.deleteFramebuffer(_.__webglFramebuffer[L]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let L=0;L<_.__webglColorRenderbuffer.length;L++)_.__webglColorRenderbuffer[L]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[L]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let b=O.textures;for(let L=0,S=b.length;L<S;L++){let R=i.get(b[L]);R.__webglTexture&&(n.deleteTexture(R.__webglTexture),s.memory.textures--),i.remove(b[L])}i.remove(O)})(T)}function E(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let O=C.source;delete d.get(O)[T.__cacheKey],s.memory.textures--}let F=0;function z(C,T){let O=i.get(C);if(C.isVideoTexture&&(function(_){let b=s.render.frame;h.get(_)!==b&&(h.set(_,b),_.update())})(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){let _=C.image;if(_===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(_.complete!==!1)return void Y(O,C,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+T)}let G={[or]:n.REPEAT,[Fa]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},V={[Fn]:n.NEAREST,[Ff]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},ee={[Xf]:n.NEVER,[Kf]:n.ALWAYS,[jf]:n.LESS,[Bu]:n.LEQUAL,[Yf]:n.EQUAL,[Jf]:n.GEQUAL,[Zf]:n.GREATER,[$f]:n.NOTEQUAL};function W(C,T){if(T.type!==On||e.has("OES_texture_float_linear")!==!1||T.magFilter!==Mn&&T.magFilter!==sc&&T.magFilter!==ao&&T.magFilter!==Zr&&T.minFilter!==Mn&&T.minFilter!==sc&&T.minFilter!==ao&&T.minFilter!==Zr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,G[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,G[T.wrapT]),C!==n.TEXTURE_3D&&C!==n.TEXTURE_2D_ARRAY||n.texParameteri(C,n.TEXTURE_WRAP_R,G[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,V[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fn||T.minFilter!==ao&&T.minFilter!==Zr||T.type===On&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function J(C,T){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",w));let _=T.source,b=d.get(_);b===void 0&&(b={},d.set(_,b));let L=(function(S){let R=[];return R.push(S.wrapS),R.push(S.wrapT),R.push(S.wrapR||0),R.push(S.magFilter),R.push(S.minFilter),R.push(S.anisotropy),R.push(S.internalFormat),R.push(S.format),R.push(S.type),R.push(S.generateMipmaps),R.push(S.premultiplyAlpha),R.push(S.flipY),R.push(S.unpackAlignment),R.push(S.colorSpace),R.join()})(T);if(L!==C.__cacheKey){b[L]===void 0&&(b[L]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,O=!0),b[L].usedTimes++;let S=b[C.__cacheKey];S!==void 0&&(b[C.__cacheKey].usedTimes--,S.usedTimes===0&&E(T)),C.__cacheKey=L,C.__webglTexture=b[L].texture}return O}function Y(C,T,O){let _=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_=n.TEXTURE_3D);let b=J(C,T),L=T.source;t.bindTexture(_,C.__webglTexture,n.TEXTURE0+O);let S=i.get(L);if(L.version!==S.__version||b===!0){t.activeTexture(n.TEXTURE0+O);let R=nt.getPrimaries(nt.workingColorSpace),D=T.colorSpace===ki?null:nt.getPrimaries(T.colorSpace),j=T.colorSpace===ki||R===D?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let U=y(T.image,!1,r.maxTextureSize);U=me(T,U);let X=a.convert(T.format,T.colorSpace),H=a.convert(T.type),te,pe=x(T.internalFormat,X,H,T.colorSpace,T.isVideoTexture);W(_,T);let ye=T.mipmaps,k=T.isVideoTexture!==!0,K=S.__version===void 0||b===!0,ne=L.dataReady,re=A(T,U);if(T.isDepthTexture)pe=M(T.format===Nr,T.type),K&&(k?t.texStorage2D(n.TEXTURE_2D,1,pe,U.width,U.height):t.texImage2D(n.TEXTURE_2D,0,pe,U.width,U.height,0,X,H,null));else if(T.isDataTexture)if(ye.length>0){k&&K&&t.texStorage2D(n.TEXTURE_2D,re,pe,ye[0].width,ye[0].height);for(let le=0,fe=ye.length;le<fe;le++)te=ye[le],k?ne&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,te.width,te.height,X,H,te.data):t.texImage2D(n.TEXTURE_2D,le,pe,te.width,te.height,0,X,H,te.data);T.generateMipmaps=!1}else k?(K&&t.texStorage2D(n.TEXTURE_2D,re,pe,U.width,U.height),ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,X,H,U.data)):t.texImage2D(n.TEXTURE_2D,0,pe,U.width,U.height,0,X,H,U.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&K&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,pe,ye[0].width,ye[0].height,U.depth);for(let le=0,fe=ye.length;le<fe;le++)if(te=ye[le],T.format!==mn)if(X!==null)if(k){if(ne)if(T.layerUpdates.size>0){let xe=Wu(te.width,te.height,T.format,T.type);for(let Ae of T.layerUpdates){let _e=te.data.subarray(Ae*xe/te.data.BYTES_PER_ELEMENT,(Ae+1)*xe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ae,te.width,te.height,1,X,_e)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,U.depth,X,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,pe,te.width,te.height,U.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,U.depth,X,H,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,pe,te.width,te.height,U.depth,0,X,H,te.data)}else{k&&K&&t.texStorage2D(n.TEXTURE_2D,re,pe,ye[0].width,ye[0].height);for(let le=0,fe=ye.length;le<fe;le++)te=ye[le],T.format!==mn?X!==null?k?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,te.width,te.height,X,te.data):t.compressedTexImage2D(n.TEXTURE_2D,le,pe,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ne&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,te.width,te.height,X,H,te.data):t.texImage2D(n.TEXTURE_2D,le,pe,te.width,te.height,0,X,H,te.data)}else if(T.isDataArrayTexture)if(k){if(K&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,pe,U.width,U.height,U.depth),ne)if(T.layerUpdates.size>0){let le=Wu(U.width,U.height,T.format,T.type);for(let fe of T.layerUpdates){let xe=U.data.subarray(fe*le/U.data.BYTES_PER_ELEMENT,(fe+1)*le/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,U.width,U.height,1,X,H,xe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,X,H,U.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,U.width,U.height,U.depth,0,X,H,U.data);else if(T.isData3DTexture)k?(K&&t.texStorage3D(n.TEXTURE_3D,re,pe,U.width,U.height,U.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,X,H,U.data)):t.texImage3D(n.TEXTURE_3D,0,pe,U.width,U.height,U.depth,0,X,H,U.data);else if(T.isFramebufferTexture){if(K)if(k)t.texStorage2D(n.TEXTURE_2D,re,pe,U.width,U.height);else{let le=U.width,fe=U.height;for(let xe=0;xe<re;xe++)t.texImage2D(n.TEXTURE_2D,xe,pe,le,fe,0,X,H,null),le>>=1,fe>>=1}}else if(ye.length>0){if(k&&K){let le=he(ye[0]);t.texStorage2D(n.TEXTURE_2D,re,pe,le.width,le.height)}for(let le=0,fe=ye.length;le<fe;le++)te=ye[le],k?ne&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,X,H,te):t.texImage2D(n.TEXTURE_2D,le,pe,X,H,te);T.generateMipmaps=!1}else if(k){if(K){let le=he(U);t.texStorage2D(n.TEXTURE_2D,re,pe,le.width,le.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,X,H,U)}else t.texImage2D(n.TEXTURE_2D,0,pe,X,H,U);f(T)&&g(_),S.__version=L.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Q(C,T,O,_,b,L){let S=a.convert(O.format,O.colorSpace),R=a.convert(O.type),D=x(O.internalFormat,S,R,O.colorSpace),j=i.get(T),U=i.get(O);if(U.__renderTarget=T,!j.__hasExternalTextures){let X=Math.max(1,T.width>>L),H=Math.max(1,T.height>>L);b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?t.texImage3D(b,L,D,X,H,T.depth,0,S,R,null):t.texImage2D(b,L,D,X,H,0,S,R,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ce(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_,b,U.__webglTexture,0,$(T)):(b===n.TEXTURE_2D||b>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_,b,U.__webglTexture,L),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(C,T,O){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let _=T.depthTexture,b=_&&_.isDepthTexture?_.type:null,L=M(T.stencilBuffer,b),S=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=$(T);ce(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,R,L,T.width,T.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,R,L,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,L,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,C)}else{let _=T.textures;for(let b=0;b<_.length;b++){let L=_[b],S=a.convert(L.format,L.colorSpace),R=a.convert(L.type),D=x(L.internalFormat,S,R,L.colorSpace),j=$(T);O&&ce(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,j,D,T.width,T.height):ce(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,D,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,D,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(C){let T=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let _=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_){let b=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_.removeEventListener("dispose",b)};_.addEventListener("dispose",b),T.__depthDisposeCallback=b}T.__boundDepthTexture=_}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(_,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,_),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=i.get(b.depthTexture);L.__renderTarget=b,L.__webglTexture&&b.depthTexture.image.width===b.width&&b.depthTexture.image.height===b.height||(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);let S=L.__webglTexture,R=$(b);if(b.depthTexture.format===Oa)ce(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,S,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,S,0);else{if(b.depthTexture.format!==Nr)throw new Error("Unknown depthTexture format");ce(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,S,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,S,0)}})(T.__webglFramebuffer,C)}else if(O){T.__webglDepthbuffer=[];for(let _=0;_<6;_++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[_]),T.__webglDepthbuffer[_]===void 0)T.__webglDepthbuffer[_]=n.createRenderbuffer(),ae(T.__webglDepthbuffer[_],C,!1);else{let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=T.__webglDepthbuffer[_];n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,L)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ae(T.__webglDepthbuffer,C,!1);else{let _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,b=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,b),n.framebufferRenderbuffer(n.FRAMEBUFFER,_,n.RENDERBUFFER,b)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let se=[],q=[];function $(C){return Math.min(r.maxSamples,C.samples)}function ce(C){let T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function me(C,T){let O=C.colorSpace,_=C.format,b=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Fr&&O!==ki&&(nt.getTransfer(O)===dt?_===mn&&b===Jn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function he(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=function(){let C=F;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),F+=1,C},this.resetTextureUnits=function(){F=0},this.setTexture2D=z,this.setTexture2DArray=function(C,T){let O=i.get(C);C.version>0&&O.__version!==C.version?Y(O,C,T):t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(C,T){let O=i.get(C);C.version>0&&O.__version!==C.version?Y(O,C,T):t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(C,T){let O=i.get(C);C.version>0&&O.__version!==C.version?(function(_,b,L){if(b.image.length!==6)return;let S=J(_,b),R=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture,n.TEXTURE0+L);let D=i.get(R);if(R.version!==D.__version||S===!0){t.activeTexture(n.TEXTURE0+L);let j=nt.getPrimaries(nt.workingColorSpace),U=b.colorSpace===ki?null:nt.getPrimaries(b.colorSpace),X=b.colorSpace===ki||j===U?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let H=b.isCompressedTexture||b.image[0].isCompressedTexture,te=b.image[0]&&b.image[0].isDataTexture,pe=[];for(let _e=0;_e<6;_e++)pe[_e]=H||te?te?b.image[_e].image:b.image[_e]:y(b.image[_e],!0,r.maxCubemapSize),pe[_e]=me(b,pe[_e]);let ye=pe[0],k=a.convert(b.format,b.colorSpace),K=a.convert(b.type),ne=x(b.internalFormat,k,K,b.colorSpace),re=b.isVideoTexture!==!0,le=D.__version===void 0||S===!0,fe=R.dataReady,xe,Ae=A(b,ye);if(W(n.TEXTURE_CUBE_MAP,b),H){re&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ne,ye.width,ye.height);for(let _e=0;_e<6;_e++){xe=pe[_e].mipmaps;for(let we=0;we<xe.length;we++){let De=xe[we];b.format!==mn?k!==null?re?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we,0,0,De.width,De.height,k,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we,ne,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we,0,0,De.width,De.height,k,K,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we,ne,De.width,De.height,0,k,K,De.data)}}}else{if(xe=b.mipmaps,re&&le){xe.length>0&&Ae++;let _e=he(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ne,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(te){re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,pe[_e].width,pe[_e].height,k,K,pe[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ne,pe[_e].width,pe[_e].height,0,k,K,pe[_e].data);for(let we=0;we<xe.length;we++){let De=xe[we].image[_e].image;re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we+1,0,0,De.width,De.height,k,K,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we+1,ne,De.width,De.height,0,k,K,De.data)}}else{re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,k,K,pe[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ne,k,K,pe[_e]);for(let we=0;we<xe.length;we++){let De=xe[we];re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we+1,0,0,k,K,De.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we+1,ne,k,K,De.image[_e])}}}f(b)&&g(n.TEXTURE_CUBE_MAP),D.__version=R.version,b.onUpdate&&b.onUpdate(b)}_.__version=b.version})(O,C,T):t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(C,T,O){let _=i.get(C);T!==void 0&&Q(_.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&ge(C)},this.setupRenderTarget=function(C){let T=C.texture,O=i.get(C),_=i.get(T);C.addEventListener("dispose",N);let b=C.textures,L=C.isWebGLCubeRenderTarget===!0,S=b.length>1;if(S||(_.__webglTexture===void 0&&(_.__webglTexture=n.createTexture()),_.__version=T.version,s.memory.textures++),L){O.__webglFramebuffer=[];for(let R=0;R<6;R++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[R]=[];for(let D=0;D<T.mipmaps.length;D++)O.__webglFramebuffer[R][D]=n.createFramebuffer()}else O.__webglFramebuffer[R]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let R=0;R<T.mipmaps.length;R++)O.__webglFramebuffer[R]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(S)for(let R=0,D=b.length;R<D;R++){let j=i.get(b[R]);j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture(),s.memory.textures++)}if(C.samples>0&&ce(C)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let R=0;R<b.length;R++){let D=b[R];O.__webglColorRenderbuffer[R]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[R]);let j=a.convert(D.format,D.colorSpace),U=a.convert(D.type),X=x(D.internalFormat,j,U,D.colorSpace,C.isXRRenderTarget===!0),H=$(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,X,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,O.__webglColorRenderbuffer[R])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(L){t.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture),W(n.TEXTURE_CUBE_MAP,T);for(let R=0;R<6;R++)if(T.mipmaps&&T.mipmaps.length>0)for(let D=0;D<T.mipmaps.length;D++)Q(O.__webglFramebuffer[R][D],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+R,D);else Q(O.__webglFramebuffer[R],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);f(T)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let R=0,D=b.length;R<D;R++){let j=b[R],U=i.get(j);t.bindTexture(n.TEXTURE_2D,U.__webglTexture),W(n.TEXTURE_2D,j),Q(O.__webglFramebuffer,C,j,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,0),f(j)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let R=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(R=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,_.__webglTexture),W(R,T),T.mipmaps&&T.mipmaps.length>0)for(let D=0;D<T.mipmaps.length;D++)Q(O.__webglFramebuffer[D],C,T,n.COLOR_ATTACHMENT0,R,D);else Q(O.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,R,0);f(T)&&g(R),t.unbindTexture()}C.depthBuffer&&ge(C)},this.updateRenderTargetMipmap=function(C){let T=C.textures;for(let O=0,_=T.length;O<_;O++){let b=T[O];if(f(b)){let L=v(C),S=i.get(b).__webglTexture;t.bindTexture(L,S),g(L),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(ce(C)===!1){let T=C.textures,O=C.width,_=C.height,b=n.COLOR_BUFFER_BIT,L=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S=i.get(C),R=T.length>1;if(R)for(let D=0;D<T.length;D++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let D=0;D<T.length;D++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(b|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(b|=n.STENCIL_BUFFER_BIT)),R){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,S.__webglColorRenderbuffer[D]);let j=i.get(T[D]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,O,_,0,0,O,_,b,n.NEAREST),l===!0&&(se.length=0,q.length=0,se.push(n.COLOR_ATTACHMENT0+D),C.depthBuffer&&C.resolveDepthBuffer===!1&&(se.push(L),q.push(L),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),R)for(let D=0;D<T.length;D++){t.bindFramebuffer(n.FRAMEBUFFER,S.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,S.__webglColorRenderbuffer[D]);let j=i.get(T[D]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.TEXTURE_2D,j,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ce}function L1(n,e){return{convert:function(t,i=ki){let r,a=nt.getTransfer(i);if(t===Jn)return n.UNSIGNED_BYTE;if(t===lc)return n.UNSIGNED_SHORT_4_4_4_4;if(t===cc)return n.UNSIGNED_SHORT_5_5_5_1;if(t===cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===ou)return n.BYTE;if(t===lu)return n.SHORT;if(t===Ja)return n.UNSIGNED_SHORT;if(t===oc)return n.INT;if(t===fr)return n.UNSIGNED_INT;if(t===On)return n.FLOAT;if(t===fn)return n.HALF_FLOAT;if(t===Of)return n.ALPHA;if(t===Bf)return n.RGB;if(t===mn)return n.RGBA;if(t===zf)return n.LUMINANCE;if(t===kf)return n.LUMINANCE_ALPHA;if(t===Oa)return n.DEPTH_COMPONENT;if(t===Nr)return n.DEPTH_STENCIL;if(t===Qa)return n.RED;if(t===hc)return n.RED_INTEGER;if(t===Vf)return n.RG;if(t===hu)return n.RG_INTEGER;if(t===uu)return n.RGBA_INTEGER;if(t===uc||t===dc||t===pc||t===fc)if(a===dt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===dc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===pc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===du||t===pu||t===fu||t===mu){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===du)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===pu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===gu||t===vu||t===yu){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===gu||t===vu)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===yu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===xu||t===_u||t===Mu||t===Su||t===bu||t===Tu||t===wu||t===Eu||t===Au||t===Cu||t===Ru||t===Lu||t===Pu||t===Iu){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===xu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===_u)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Mu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Su)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===bu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Tu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===wu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Eu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Au)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Cu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ru)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Lu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Pu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Iu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===mc||t===Du||t===Uu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===mc)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Gf||t===Nu||t===Fu||t===Ou){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Fu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ka?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var P1={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),g=this._getHandJoint(c,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(P1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Xt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new on({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends Fi{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,y=new id,f=t.getContextAttributes(),g=null,v=null,x=[],M=[],A=new de,w=null,N=new Ot;N.viewport=new Xe;let E=new Ot;E.viewport=new Xe;let F=[N,E],z=new Yl,G=null,V=null;function ee(q){let $=M.indexOf(q.inputSource);if($===-1)return;let ce=x[$];ce!==void 0&&(ce.update(q.inputSource,q.frame,c||s),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",J);for(let q=0;q<x.length;q++){let $=M[q];$!==null&&(M[q]=null,x[q].disconnect($))}G=null,V=null,y.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,v=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}function J(q){for(let $=0;$<q.removed.length;$++){let ce=q.removed[$],me=M.indexOf(ce);me>=0&&(M[me]=null,x[me].disconnect(ce))}for(let $=0;$<q.added.length;$++){let ce=q.added[$],me=M.indexOf(ce);if(me===-1){for(let C=0;C<x.length;C++){if(C>=M.length){M.push(ce),me=C;break}if(M[C]===null){M[C]=ce,me=C;break}}if(me===-1)break}let he=x[me];he&&he.connect(ce)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=x[q];return $===void 0&&($=new lo,x[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=x[q];return $===void 0&&($=new lo,x[q]=$),$.getGripSpace()},this.getHand=function(q){let $=x[q];return $===void 0&&($=new lo,x[q]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",W),r.addEventListener("inputsourceschange",J),f.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let $=null,ce=null,me=null;f.depth&&(me=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=f.stencil?Nr:Oa,ce=f.stencil?Ka:fr);let he={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(he),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new dn(d.textureWidth,d.textureHeight,{format:mn,type:Jn,depthTexture:new Vs(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new dn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};let Y=new I,Q=new I;function ae(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let $=q.near,ce=q.far;y.texture!==null&&(y.depthNear>0&&($=y.depthNear),y.depthFar>0&&(ce=y.depthFar)),z.near=E.near=N.near=$,z.far=E.far=N.far=ce,G===z.near&&V===z.far||(r.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,V=z.far),N.layers.mask=2|q.layers.mask,E.layers.mask=4|q.layers.mask,z.layers.mask=N.layers.mask|E.layers.mask;let me=q.parent,he=z.cameras;ae(z,me);for(let C=0;C<he.length;C++)ae(he[C],me);he.length===2?(function(C,T,O){Y.setFromMatrixPosition(T.matrixWorld),Q.setFromMatrixPosition(O.matrixWorld);let _=Y.distanceTo(Q),b=T.projectionMatrix.elements,L=O.projectionMatrix.elements,S=b[14]/(b[10]-1),R=b[14]/(b[10]+1),D=(b[9]+1)/b[5],j=(b[9]-1)/b[5],U=(b[8]-1)/b[0],X=(L[8]+1)/L[0],H=S*U,te=S*X,pe=_/(-U+X),ye=pe*-U;if(T.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(ye),C.translateZ(pe),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),b[10]===-1)C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let k=S+pe,K=R+pe,ne=H-ye,re=te+(_-ye),le=D*R/K*k,fe=j*R/K*k;C.projectionMatrix.makePerspective(ne,re,le,fe,k,K),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}})(z,N,E):z.projectionMatrix.copy(N.projectionMatrix),(function(C,T,O){O===null?C.matrix.copy(T.matrixWorld):(C.matrix.copy(O.matrixWorld),C.matrix.invert(),C.matrix.multiply(T.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*Ba*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(q,z,me)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)};let ge=null,se=new Pm;se.setAnimationLoop((function(q,$){if(h=$.getViewerPose(c||s),m=$,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let me=!1;ce.length!==z.cameras.length&&(z.cameras.length=0,me=!0);for(let C=0;C<ce.length;C++){let T=ce[C],O=null;if(p!==null)O=p.getViewport(T);else{let b=u.getViewSubImage(d,T);O=b.viewport,C===0&&(e.setRenderTargetTextures(v,b.colorTexture,d.ignoreDepthValues?void 0:b.depthStencilTexture),e.setRenderTarget(v))}let _=F[C];_===void 0&&(_=new Ot,_.layers.enable(C),_.viewport=new Xe,F[C]=_),_.matrix.fromArray(T.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.projectionMatrix.fromArray(T.projectionMatrix),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),_.viewport.set(O.x,O.y,O.width,O.height),C===0&&(z.matrix.copy(_.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),me===!0&&z.cameras.push(_)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")){let C=u.getDepthInformation(ce[0]);C&&C.isValid&&C.texture&&y.init(e,C,r.renderState)}}for(let ce=0;ce<x.length;ce++){let me=M[ce],he=x[ce];me!==null&&he!==void 0&&he.update(me,$,c||s)}ge&&ge(q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),m=null})),this.setAnimationLoop=function(q){ge=q},this.dispose=function(){}}},Qr=new Bt,I1=new Te;function D1(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===An&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===An&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,Qr.copy(l),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),r.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(Qr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Vu(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===An&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function U1(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let y=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let g=m[f];if(typeof y=="number"||typeof y=="boolean"){if(g!==y)return m[f]=y,!0}else if(g.equals(y)===!1)return g.copy(y),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,v=0,x=16;for(let A=0,w=g.length;A<w;A++){let N=Array.isArray(g[A])?g[A]:[g[A]];for(let E=0,F=N.length;E<F;E++){let z=N[E],G=Array.isArray(z.value)?z.value:[z.value];for(let V=0,ee=G.length;V<ee;V++){let W=c(G[V]),J=v%x,Y=J%W.boundary,Q=J+Y;v+=Y,Q!==0&&x-Q<W.storage&&(v+=x-Q),z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=W.storage}}}let M=v%x;M>0&&(v+=x-M),f.__size=v,f.__cache={}})(u),p=(function(f){let g=(function(){for(let A=0;A<o;A++)if(s.indexOf(A)===-1)return s.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let v=n.createBuffer(),x=f.__size,M=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,v),v})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let y=e.render.frame;a[u.id]!==y&&((function(f){let g=r[f.id],v=f.uniforms,x=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,A=v.length;M<A;M++){let w=Array.isArray(v[M])?v[M]:[v[M]];for(let N=0,E=w.length;N<E;N++){let F=w[N];if(l(F,M,N,x)===!0){let z=F.__offset,G=Array.isArray(F.value)?F.value:[F.value],V=0;for(let ee=0;ee<G.length;ee++){let W=G[ee],J=c(W);typeof W=="number"||typeof W=="boolean"?(F.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,z+V,F.__data)):W.isMatrix3?(F.__data[0]=W.elements[0],F.__data[1]=W.elements[1],F.__data[2]=W.elements[2],F.__data[3]=0,F.__data[4]=W.elements[3],F.__data[5]=W.elements[4],F.__data[6]=W.elements[5],F.__data[7]=0,F.__data[8]=W.elements[6],F.__data[9]=W.elements[7],F.__data[10]=W.elements[8],F.__data[11]=0):(W.toArray(F.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=y)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var Mc=class{constructor(e={}){let{canvas:t=Qf(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),y=new Int32Array(4),f=null,g=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=zi,this.toneMappingExposure=1;let M=this,A=!1,w=0,N=0,E=null,F=-1,z=null,G=new Xe,V=new Xe,ee=null,W=new Ie(0),J=0,Y=t.width,Q=t.height,ae=1,ge=null,se=null,q=new Xe(0,0,Y,Q),$=new Xe(0,0,Y,Q),ce=!1,me=new Vr,he=!1,C=!1;this.transmissionResolutionScale=1;let T=new Te,O=new Te,_=new I,b=new Xe,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function R(){return E===null?ae:1}let D,j,U,X,H,te,pe,ye,k,K,ne,re,le,fe,xe,Ae,_e,we,De,ut,lt,Ke,Rt,Qt,B=i;function li(P,Z){return t.getContext(P,Z)}try{let P={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Ti,!1),t.addEventListener("webglcontextrestored",ms,!1),t.addEventListener("webglcontextcreationerror",gs,!1),B===null){let Z="webgl2";if(B=li(Z,P),B===null)throw li(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}function Ar(){D=new mv(B),D.init(),Ke=new L1(B,D),j=new uv(B,D,e,Ke),U=new C1(B,D),j.reverseDepthBuffer&&d&&U.buffers.depth.setReversed(!0),X=new yv(B),H=new y1,te=new R1(B,D,U,H,j,Ke,X),pe=new pv(M),ye=new fv(M),k=new sv(B),Rt=new cv(B,k),K=new gv(B,k,X,Rt),ne=new _v(B,K,k,X),De=new xv(B,j,te),Ae=new dv(H),re=new v1(M,pe,ye,D,j,Rt,Ae),le=new D1(M,H),fe=new _1,xe=new w1(D),we=new lv(M,pe,ye,U,ne,p,l),_e=new E1(M,ne,j),Qt=new U1(B,X,j,U),ut=new hv(B,D,X),lt=new vv(B,D,X),X.programs=re.programs,M.capabilities=j,M.extensions=D,M.properties=H,M.renderLists=fe,M.shadowMap=_e,M.state=U,M.info=X}Ar();let bt=new rd(M,B);function Ti(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ms(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=X.autoReset,Z=_e.enabled,oe=_e.autoUpdate,ue=_e.needsUpdate,ie=_e.type;Ar(),X.autoReset=P,_e.enabled=Z,_e.autoUpdate=oe,_e.needsUpdate=ue,_e.type=ie}function gs(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pa(P){let Z=P.target;Z.removeEventListener("dispose",pa),(function(oe){(function(ue){let ie=H.get(ue).programs;ie!==void 0&&(ie.forEach((function(ve){re.releaseProgram(ve)})),ue.isShaderMaterial&&re.releaseShaderCache(ue))})(oe),H.remove(oe)})(Z)}function fa(P,Z,oe){P.transparent===!0&&P.side===Zt&&P.forceSinglePass===!1?(P.side=An,P.needsUpdate=!0,ko(P,Z,oe),P.side=Za,P.needsUpdate=!0,ko(P,Z,oe),P.side=Zt):ko(P,Z,oe)}this.xr=bt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=D.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=D.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(P){P!==void 0&&(ae=P,this.setSize(Y,Q,!1))},this.getSize=function(P){return P.set(Y,Q)},this.setSize=function(P,Z,oe=!0){bt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=P,Q=Z,t.width=Math.floor(P*ae),t.height=Math.floor(Z*ae),oe===!0&&(t.style.width=P+"px",t.style.height=Z+"px"),this.setViewport(0,0,P,Z))},this.getDrawingBufferSize=function(P){return P.set(Y*ae,Q*ae).floor()},this.setDrawingBufferSize=function(P,Z,oe){Y=P,Q=Z,ae=oe,t.width=Math.floor(P*oe),t.height=Math.floor(Z*oe),this.setViewport(0,0,P,Z)},this.getCurrentViewport=function(P){return P.copy(G)},this.getViewport=function(P){return P.copy(q)},this.setViewport=function(P,Z,oe,ue){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,Z,oe,ue),U.viewport(G.copy(q).multiplyScalar(ae).round())},this.getScissor=function(P){return P.copy($)},this.setScissor=function(P,Z,oe,ue){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,Z,oe,ue),U.scissor(V.copy($).multiplyScalar(ae).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(P){U.setScissorTest(ce=P)},this.setOpaqueSort=function(P){ge=P},this.setTransparentSort=function(P){se=P},this.getClearColor=function(P){return P.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(P=!0,Z=!0,oe=!0){let ue=0;if(P){let ie=!1;if(E!==null){let ve=E.texture.format;ie=ve===uu||ve===hu||ve===hc}if(ie){let ve=E.texture.type,be=ve===Jn||ve===fr||ve===Ja||ve===Ka||ve===lc||ve===cc,Ee=we.getClearColor(),Le=we.getClearAlpha(),Be=Ee.r,Fe=Ee.g,ze=Ee.b;be?(m[0]=Be,m[1]=Fe,m[2]=ze,m[3]=Le,B.clearBufferuiv(B.COLOR,0,m)):(y[0]=Be,y[1]=Fe,y[2]=ze,y[3]=Le,B.clearBufferiv(B.COLOR,0,y))}else ue|=B.COLOR_BUFFER_BIT}Z&&(ue|=B.DEPTH_BUFFER_BIT),oe&&(ue|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ti,!1),t.removeEventListener("webglcontextrestored",ms,!1),t.removeEventListener("webglcontextcreationerror",gs,!1),we.dispose(),fe.dispose(),xe.dispose(),H.dispose(),pe.dispose(),ye.dispose(),ne.dispose(),Rt.dispose(),Qt.dispose(),re.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",ma),bt.removeEventListener("sessionend",ga),ci.stop()},this.renderBufferDirect=function(P,Z,oe,ue,ie,ve){Z===null&&(Z=L);let be=ie.isMesh&&ie.matrixWorld.determinant()<0,Ee=(function(ft,Pt,hn,qe,Oe){Pt.isScene!==!0&&(Pt=L),te.resetTextureUnits();let Hn=Pt.fog,oh=qe.isMeshStandardMaterial?Pt.environment:null,Vo=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Fr,Ji=(qe.isMeshStandardMaterial?ye:pe).get(qe.envMap||oh),hi=qe.vertexColors===!0&&!!hn.attributes.color&&hn.attributes.color.itemSize===4,va=!!hn.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),wi=!!hn.morphAttributes.position,lh=!!hn.morphAttributes.normal,ya=!!hn.morphAttributes.color,up=zi;qe.toneMapped&&(E!==null&&E.isXRRenderTarget!==!0||(up=M.toneMapping));let dp=hn.morphAttributes.position||hn.morphAttributes.normal||hn.morphAttributes.color,ag=dp!==void 0?dp.length:0,Ze=H.get(qe),sg=g.state.lights;if(he===!0&&(C===!0||ft!==z)){let Dn=ft===z&&qe.id===F;Ae.setState(qe,ft,Dn)}let Wn=!1;qe.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==sg.state.version||Ze.outputColorSpace!==Vo||Oe.isBatchedMesh&&Ze.batching===!1?Wn=!0:Oe.isBatchedMesh||Ze.batching!==!0?Oe.isBatchedMesh&&Ze.batchingColor===!0&&Oe.colorTexture===null||Oe.isBatchedMesh&&Ze.batchingColor===!1&&Oe.colorTexture!==null||Oe.isInstancedMesh&&Ze.instancing===!1?Wn=!0:Oe.isInstancedMesh||Ze.instancing!==!0?Oe.isSkinnedMesh&&Ze.skinning===!1?Wn=!0:Oe.isSkinnedMesh||Ze.skinning!==!0?Oe.isInstancedMesh&&Ze.instancingColor===!0&&Oe.instanceColor===null||Oe.isInstancedMesh&&Ze.instancingColor===!1&&Oe.instanceColor!==null||Oe.isInstancedMesh&&Ze.instancingMorph===!0&&Oe.morphTexture===null||Oe.isInstancedMesh&&Ze.instancingMorph===!1&&Oe.morphTexture!==null||Ze.envMap!==Ji||qe.fog===!0&&Ze.fog!==Hn?Wn=!0:Ze.numClippingPlanes===void 0||Ze.numClippingPlanes===Ae.numPlanes&&Ze.numIntersection===Ae.numIntersection?(Ze.vertexAlphas!==hi||Ze.vertexTangents!==va||Ze.morphTargets!==wi||Ze.morphNormals!==lh||Ze.morphColors!==ya||Ze.toneMapping!==up||Ze.morphTargetsCount!==ag)&&(Wn=!0):Wn=!0:Wn=!0:Wn=!0:Wn=!0:(Wn=!0,Ze.__version=qe.version);let Rr=Ze.currentProgram;Wn===!0&&(Rr=ko(qe,Pt,Oe));let pp=!1,vs=!1,ch=!1,It=Rr.getUniforms(),Ki=Ze.uniforms;if(U.useProgram(Rr.program)&&(pp=!0,vs=!0,ch=!0),qe.id!==F&&(F=qe.id,vs=!0),pp||z!==ft){U.buffers.depth.getReversed()?(T.copy(ft.projectionMatrix),tm(T),nm(T),It.setValue(B,"projectionMatrix",T)):It.setValue(B,"projectionMatrix",ft.projectionMatrix),It.setValue(B,"viewMatrix",ft.matrixWorldInverse);let Dn=It.map.cameraPosition;Dn!==void 0&&Dn.setValue(B,_.setFromMatrixPosition(ft.matrixWorld)),j.logarithmicDepthBuffer&&It.setValue(B,"logDepthBufFC",2/(Math.log(ft.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&It.setValue(B,"isOrthographic",ft.isOrthographicCamera===!0),z!==ft&&(z=ft,vs=!0,ch=!0)}if(Oe.isSkinnedMesh){It.setOptional(B,Oe,"bindMatrix"),It.setOptional(B,Oe,"bindMatrixInverse");let Dn=Oe.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),It.setValue(B,"boneTexture",Dn.boneTexture,te))}Oe.isBatchedMesh&&(It.setOptional(B,Oe,"batchingTexture"),It.setValue(B,"batchingTexture",Oe._matricesTexture,te),It.setOptional(B,Oe,"batchingIdTexture"),It.setValue(B,"batchingIdTexture",Oe._indirectTexture,te),It.setOptional(B,Oe,"batchingColorTexture"),Oe._colorsTexture!==null&&It.setValue(B,"batchingColorTexture",Oe._colorsTexture,te));let hh=hn.morphAttributes;hh.position===void 0&&hh.normal===void 0&&hh.color===void 0||De.update(Oe,hn,Rr),(vs||Ze.receiveShadow!==Oe.receiveShadow)&&(Ze.receiveShadow=Oe.receiveShadow,It.setValue(B,"receiveShadow",Oe.receiveShadow)),qe.isMeshGouraudMaterial&&qe.envMap!==null&&(Ki.envMap.value=Ji,Ki.flipEnvMap.value=Ji.isCubeTexture&&Ji.isRenderTargetTexture===!1?-1:1),qe.isMeshStandardMaterial&&qe.envMap===null&&Pt.environment!==null&&(Ki.envMapIntensity.value=Pt.environmentIntensity),vs&&(It.setValue(B,"toneMappingExposure",M.toneMappingExposure),Ze.needsLights&&(qn=ch,(ui=Ki).ambientLightColor.needsUpdate=qn,ui.lightProbe.needsUpdate=qn,ui.directionalLights.needsUpdate=qn,ui.directionalLightShadows.needsUpdate=qn,ui.pointLights.needsUpdate=qn,ui.pointLightShadows.needsUpdate=qn,ui.spotLights.needsUpdate=qn,ui.spotLightShadows.needsUpdate=qn,ui.rectAreaLights.needsUpdate=qn,ui.hemisphereLights.needsUpdate=qn),Hn&&qe.fog===!0&&le.refreshFogUniforms(Ki,Hn),le.refreshMaterialUniforms(Ki,qe,ae,Q,g.state.transmissionRenderTarget[ft.id]),ts.upload(B,cp(Ze),Ki,te));var ui,qn;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(ts.upload(B,cp(Ze),Ki,te),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&It.setValue(B,"center",Oe.center),It.setValue(B,"modelViewMatrix",Oe.modelViewMatrix),It.setValue(B,"normalMatrix",Oe.normalMatrix),It.setValue(B,"modelMatrix",Oe.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let Dn=qe.uniformsGroups;for(let uh=0,og=Dn.length;uh<og;uh++){let fp=Dn[uh];Qt.update(fp,Rr),Qt.bind(fp,Rr)}}return Rr})(P,Z,oe,ue,ie);U.setMaterial(ue,be);let Le=oe.index,Be=1;if(ue.wireframe===!0){if(Le=K.getWireframeAttribute(oe),Le===void 0)return;Be=2}let Fe=oe.drawRange,ze=oe.attributes.position,Ye=Fe.start*Be,yt=(Fe.start+Fe.count)*Be;ve!==null&&(Ye=Math.max(Ye,ve.start*Be),yt=Math.min(yt,(ve.start+ve.count)*Be)),Le!==null?(Ye=Math.max(Ye,0),yt=Math.min(yt,Le.count)):ze!=null&&(Ye=Math.max(Ye,0),yt=Math.min(yt,ze.count));let rn=yt-Ye;if(rn<0||rn===1/0)return;let _t;Rt.setup(ie,ue,Ee,oe,Le);let St=ut;if(Le!==null&&(_t=k.get(Le),St=lt,St.setIndex(_t)),ie.isMesh)ue.wireframe===!0?(U.setLineWidth(ue.wireframeLinewidth*R()),St.setMode(B.LINES)):St.setMode(B.TRIANGLES);else if(ie.isLine){let ft=ue.linewidth;ft===void 0&&(ft=1),U.setLineWidth(ft*R()),ie.isLineSegments?St.setMode(B.LINES):ie.isLineLoop?St.setMode(B.LINE_LOOP):St.setMode(B.LINE_STRIP)}else ie.isPoints?St.setMode(B.POINTS):ie.isSprite&&St.setMode(B.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)St.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))St.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let ft=ie._multiDrawStarts,Pt=ie._multiDrawCounts,hn=ie._multiDrawCount,qe=Le?k.get(Le).bytesPerElement:1,Oe=H.get(ue).currentProgram.getUniforms();for(let Hn=0;Hn<hn;Hn++)Oe.setValue(B,"_gl_DrawID",Hn),St.render(ft[Hn]/qe,Pt[Hn])}else if(ie.isInstancedMesh)St.renderInstances(Ye,rn,ie.count);else if(oe.isInstancedBufferGeometry){let ft=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Pt=Math.min(oe.instanceCount,ft);St.renderInstances(Ye,rn,Pt)}else St.render(Ye,rn)},this.compile=function(P,Z,oe=null){oe===null&&(oe=P),g=xe.get(oe),g.init(Z),x.push(g),oe.traverseVisible((function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(g.pushLight(ie),ie.castShadow&&g.pushShadow(ie))})),P!==oe&&P.traverseVisible((function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(g.pushLight(ie),ie.castShadow&&g.pushShadow(ie))})),g.setupLights();let ue=new Set;return P.traverse((function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let ve=ie.material;if(ve)if(Array.isArray(ve))for(let be=0;be<ve.length;be++){let Ee=ve[be];fa(Ee,oe,ie),ue.add(Ee)}else fa(ve,oe,ie),ue.add(ve)})),x.pop(),g=null,ue},this.compileAsync=function(P,Z,oe=null){let ue=this.compile(P,Z,oe);return new Promise((ie=>{function ve(){ue.forEach((function(be){H.get(be).currentProgram.isReady()&&ue.delete(be)})),ue.size!==0?setTimeout(ve,10):ie(P)}D.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)}))};let Cr=null;function ma(){ci.stop()}function ga(){ci.start()}let ci=new Pm;function sh(P,Z,oe,ue){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)oe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||me.intersectsSprite(P)){ue&&b.setFromMatrixPosition(P.matrixWorld).applyMatrix4(O);let ve=ne.update(P),be=P.material;be.visible&&f.push(P,ve,be,oe,b.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||me.intersectsObject(P))){let ve=ne.update(P),be=P.material;if(ue&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),b.copy(P.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),b.copy(ve.boundingSphere.center)),b.applyMatrix4(P.matrixWorld).applyMatrix4(O)),Array.isArray(be)){let Ee=ve.groups;for(let Le=0,Be=Ee.length;Le<Be;Le++){let Fe=Ee[Le],ze=be[Fe.materialIndex];ze&&ze.visible&&f.push(P,ve,ze,oe,b.z,Fe)}}else be.visible&&f.push(P,ve,be,oe,b.z,null)}}let ie=P.children;for(let ve=0,be=ie.length;ve<be;ve++)sh(ie[ve],Z,oe,ue)}function sp(P,Z,oe,ue){let ie=P.opaque,ve=P.transmissive,be=P.transparent;g.setupLightsView(oe),he===!0&&Ae.setGlobalState(M.clippingPlanes,oe),ue&&U.viewport(G.copy(ue)),ie.length>0&&zo(ie,Z,oe),ve.length>0&&zo(ve,Z,oe),be.length>0&&zo(be,Z,oe),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function op(P,Z,oe,ue){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ue.id]===void 0&&(g.state.transmissionRenderTarget[ue.id]=new dn(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?fn:Jn,minFilter:Zr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ie=g.state.transmissionRenderTarget[ue.id],ve=ue.viewport||G;ie.setSize(ve.z*M.transmissionResolutionScale,ve.w*M.transmissionResolutionScale);let be=M.getRenderTarget();M.setRenderTarget(ie),M.getClearColor(W),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear(),S&&we.render(oe);let Ee=M.toneMapping;M.toneMapping=zi;let Le=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),g.setupLightsView(ue),he===!0&&Ae.setGlobalState(M.clippingPlanes,ue),zo(P,oe,ue),te.updateMultisampleRenderTarget(ie),te.updateRenderTargetMipmap(ie),D.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Fe=0,ze=Z.length;Fe<ze;Fe++){let Ye=Z[Fe],yt=Ye.object,rn=Ye.geometry,_t=Ye.material,St=Ye.group;if(_t.side===Zt&&yt.layers.test(ue.layers)){let ft=_t.side;_t.side=An,_t.needsUpdate=!0,lp(yt,oe,ue,rn,_t,St),_t.side=ft,_t.needsUpdate=!0,Be=!0}}Be===!0&&(te.updateMultisampleRenderTarget(ie),te.updateRenderTargetMipmap(ie))}M.setRenderTarget(be),M.setClearColor(W,J),Le!==void 0&&(ue.viewport=Le),M.toneMapping=Ee}function zo(P,Z,oe){let ue=Z.isScene===!0?Z.overrideMaterial:null;for(let ie=0,ve=P.length;ie<ve;ie++){let be=P[ie],Ee=be.object,Le=be.geometry,Be=ue===null?be.material:ue,Fe=be.group;Ee.layers.test(oe.layers)&&lp(Ee,Z,oe,Le,Be,Fe)}}function lp(P,Z,oe,ue,ie,ve){P.onBeforeRender(M,Z,oe,ue,ie,ve),P.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(M,Z,oe,ue,P,ve),ie.transparent===!0&&ie.side===Zt&&ie.forceSinglePass===!1?(ie.side=An,ie.needsUpdate=!0,M.renderBufferDirect(oe,Z,ue,ie,P,ve),ie.side=Za,ie.needsUpdate=!0,M.renderBufferDirect(oe,Z,ue,ie,P,ve),ie.side=Zt):M.renderBufferDirect(oe,Z,ue,ie,P,ve),P.onAfterRender(M,Z,oe,ue,ie,ve)}function ko(P,Z,oe){Z.isScene!==!0&&(Z=L);let ue=H.get(P),ie=g.state.lights,ve=g.state.shadowsArray,be=ie.state.version,Ee=re.getParameters(P,ie.state,ve,Z,oe),Le=re.getProgramCacheKey(Ee),Be=ue.programs;ue.environment=P.isMeshStandardMaterial?Z.environment:null,ue.fog=Z.fog,ue.envMap=(P.isMeshStandardMaterial?ye:pe).get(P.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,Be===void 0&&(P.addEventListener("dispose",pa),Be=new Map,ue.programs=Be);let Fe=Be.get(Le);if(Fe!==void 0){if(ue.currentProgram===Fe&&ue.lightsStateVersion===be)return hp(P,Ee),Fe}else Ee.uniforms=re.getUniforms(P),P.onBeforeCompile(Ee,M),Fe=re.acquireProgram(Ee,Le),Be.set(Le,Fe),ue.uniforms=Ee.uniforms;let ze=ue.uniforms;return(P.isShaderMaterial||P.isRawShaderMaterial)&&P.clipping!==!0||(ze.clippingPlanes=Ae.uniform),hp(P,Ee),ue.needsLights=(function(Ye){return Ye.isMeshLambertMaterial||Ye.isMeshToonMaterial||Ye.isMeshPhongMaterial||Ye.isMeshStandardMaterial||Ye.isShadowMaterial||Ye.isShaderMaterial&&Ye.lights===!0})(P),ue.lightsStateVersion=be,ue.needsLights&&(ze.ambientLightColor.value=ie.state.ambient,ze.lightProbe.value=ie.state.probe,ze.directionalLights.value=ie.state.directional,ze.directionalLightShadows.value=ie.state.directionalShadow,ze.spotLights.value=ie.state.spot,ze.spotLightShadows.value=ie.state.spotShadow,ze.rectAreaLights.value=ie.state.rectArea,ze.ltc_1.value=ie.state.rectAreaLTC1,ze.ltc_2.value=ie.state.rectAreaLTC2,ze.pointLights.value=ie.state.point,ze.pointLightShadows.value=ie.state.pointShadow,ze.hemisphereLights.value=ie.state.hemi,ze.directionalShadowMap.value=ie.state.directionalShadowMap,ze.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,ze.spotShadowMap.value=ie.state.spotShadowMap,ze.spotLightMatrix.value=ie.state.spotLightMatrix,ze.spotLightMap.value=ie.state.spotLightMap,ze.pointShadowMap.value=ie.state.pointShadowMap,ze.pointShadowMatrix.value=ie.state.pointShadowMatrix),ue.currentProgram=Fe,ue.uniformsList=null,Fe}function cp(P){if(P.uniformsList===null){let Z=P.currentProgram.getUniforms();P.uniformsList=ts.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function hp(P,Z){let oe=H.get(P);oe.outputColorSpace=Z.outputColorSpace,oe.batching=Z.batching,oe.batchingColor=Z.batchingColor,oe.instancing=Z.instancing,oe.instancingColor=Z.instancingColor,oe.instancingMorph=Z.instancingMorph,oe.skinning=Z.skinning,oe.morphTargets=Z.morphTargets,oe.morphNormals=Z.morphNormals,oe.morphColors=Z.morphColors,oe.morphTargetsCount=Z.morphTargetsCount,oe.numClippingPlanes=Z.numClippingPlanes,oe.numIntersection=Z.numClipIntersection,oe.vertexAlphas=Z.vertexAlphas,oe.vertexTangents=Z.vertexTangents,oe.toneMapping=Z.toneMapping}ci.setAnimationLoop((function(P){Cr&&Cr(P)})),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(P){Cr=P,bt.setAnimationLoop(P),P===null?ci.stop():ci.start()},bt.addEventListener("sessionstart",ma),bt.addEventListener("sessionend",ga),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(Z),Z=bt.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,Z,E),g=xe.get(P,x.length),g.init(Z),x.push(g),O.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),me.setFromProjectionMatrix(O),C=this.localClippingEnabled,he=Ae.init(this.clippingPlanes,C),f=fe.get(P,v.length),f.init(),v.push(f),bt.enabled===!0&&bt.isPresenting===!0){let ve=M.xr.getDepthSensingMesh();ve!==null&&sh(ve,Z,-1/0,M.sortObjects)}sh(P,Z,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(ge,se),S=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,S&&we.addToRenderList(f,P),this.info.render.frame++,he===!0&&Ae.beginShadows();let oe=g.state.shadowsArray;_e.render(oe,P,Z),he===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=f.opaque,ie=f.transmissive;if(g.setupLights(),Z.isArrayCamera){let ve=Z.cameras;if(ie.length>0)for(let be=0,Ee=ve.length;be<Ee;be++)op(ue,ie,P,ve[be]);S&&we.render(P);for(let be=0,Ee=ve.length;be<Ee;be++){let Le=ve[be];sp(f,P,Le,Le.viewport)}}else ie.length>0&&op(ue,ie,P,Z),S&&we.render(P),sp(f,P,Z);E!==null&&N===0&&(te.updateMultisampleRenderTarget(E),te.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(M,P,Z),Rt.resetDefaultState(),F=-1,z=null,x.pop(),x.length>0?(g=x[x.length-1],he===!0&&Ae.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,v.pop(),f=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,Z,oe){H.get(P.texture).__webglTexture=Z,H.get(P.depthTexture).__webglTexture=oe;let ue=H.get(P);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=oe===void 0,ue.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Z){let oe=H.get(P);oe.__webglFramebuffer=Z,oe.__useDefaultFramebuffer=Z===void 0};let ng=B.createFramebuffer();this.setRenderTarget=function(P,Z=0,oe=0){E=P,w=Z,N=oe;let ue=!0,ie=null,ve=!1,be=!1;if(P){let Ee=H.get(P);if(Ee.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(B.FRAMEBUFFER,null),ue=!1;else if(Ee.__webglFramebuffer===void 0)te.setupRenderTarget(P);else if(Ee.__hasExternalTextures)te.rebindTextures(P,H.get(P.texture).__webglTexture,H.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Fe=P.depthTexture;if(Ee.__boundDepthTexture!==Fe){if(Fe!==null&&H.has(Fe)&&(P.width!==Fe.image.width||P.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(P)}}let Le=P.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(be=!0);let Be=H.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(ie=Array.isArray(Be[Z])?Be[Z][oe]:Be[Z],ve=!0):ie=P.samples>0&&te.useMultisampledRTT(P)===!1?H.get(P).__webglMultisampledFramebuffer:Array.isArray(Be)?Be[oe]:Be,G.copy(P.viewport),V.copy(P.scissor),ee=P.scissorTest}else G.copy(q).multiplyScalar(ae).floor(),V.copy($).multiplyScalar(ae).floor(),ee=ce;if(oe!==0&&(ie=ng),U.bindFramebuffer(B.FRAMEBUFFER,ie)&&ue&&U.drawBuffers(P,ie),U.viewport(G),U.scissor(V),U.setScissorTest(ee),ve){let Ee=H.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ee.__webglTexture,oe)}else if(be){let Ee=H.get(P.texture),Le=Z;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.__webglTexture,oe,Le)}else if(P!==null&&oe!==0){let Ee=H.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,oe)}F=-1},this.readRenderTargetPixels=function(P,Z,oe,ue,ie,ve,be){if(!P||!P.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=H.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){U.bindFramebuffer(B.FRAMEBUFFER,Ee);try{let Le=P.texture,Be=Le.format,Fe=Le.type;if(!j.textureFormatReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=P.width-ue&&oe>=0&&oe<=P.height-ie&&B.readPixels(Z,oe,ue,ie,Ke.convert(Be),Ke.convert(Fe),ve)}finally{let Le=E!==null?H.get(E).__webglFramebuffer:null;U.bindFramebuffer(B.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(P,Z,oe,ue,ie,ve,be){if(!P||!P.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=H.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){let Le=P.texture,Be=Le.format,Fe=Le.type;if(!j.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=P.width-ue&&oe>=0&&oe<=P.height-ie){U.bindFramebuffer(B.FRAMEBUFFER,Ee);let ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(Z,oe,ue,ie,Ke.convert(Be),Ke.convert(Fe),0);let Ye=E!==null?H.get(E).__webglFramebuffer:null;U.bindFramebuffer(B.FRAMEBUFFER,Ye);let yt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await em(B,yt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.deleteBuffer(ze),B.deleteSync(yt),ve}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Z=null,oe=0){P.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,P=arguments[1]);let ue=Math.pow(2,-oe),ie=Math.floor(P.image.width*ue),ve=Math.floor(P.image.height*ue),be=Z!==null?Z.x:0,Ee=Z!==null?Z.y:0;te.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,oe,0,0,be,Ee,ie,ve),U.unbindTexture()};let ig=B.createFramebuffer(),rg=B.createFramebuffer();this.copyTextureToTexture=function(P,Z,oe=null,ue=null,ie=0,ve=null){let be,Ee,Le,Be,Fe,ze,Ye,yt,rn;P.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,P=arguments[1],Z=arguments[2],ve=arguments[3]||0,oe=null),ve===null&&(ie!==0?($r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=ie,ie=0):ve=0);let _t=P.isCompressedTexture?P.mipmaps[ve]:P.image;if(oe!==null)be=oe.max.x-oe.min.x,Ee=oe.max.y-oe.min.y,Le=oe.isBox3?oe.max.z-oe.min.z:1,Be=oe.min.x,Fe=oe.min.y,ze=oe.isBox3?oe.min.z:0;else{let hi=Math.pow(2,-ie);be=Math.floor(_t.width*hi),Ee=Math.floor(_t.height*hi),Le=P.isDataArrayTexture?_t.depth:P.isData3DTexture?Math.floor(_t.depth*hi):1,Be=0,Fe=0,ze=0}ue!==null?(Ye=ue.x,yt=ue.y,rn=ue.z):(Ye=0,yt=0,rn=0);let St=Ke.convert(Z.format),ft=Ke.convert(Z.type),Pt;Z.isData3DTexture?(te.setTexture3D(Z,0),Pt=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(te.setTexture2DArray(Z,0),Pt=B.TEXTURE_2D_ARRAY):(te.setTexture2D(Z,0),Pt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);let hn=B.getParameter(B.UNPACK_ROW_LENGTH),qe=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Oe=B.getParameter(B.UNPACK_SKIP_PIXELS),Hn=B.getParameter(B.UNPACK_SKIP_ROWS),oh=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,_t.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Be),B.pixelStorei(B.UNPACK_SKIP_ROWS,Fe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ze);let Vo=P.isDataArrayTexture||P.isData3DTexture,Ji=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){let hi=H.get(P),va=H.get(Z),wi=H.get(hi.__renderTarget),lh=H.get(va.__renderTarget);U.bindFramebuffer(B.READ_FRAMEBUFFER,wi.__webglFramebuffer),U.bindFramebuffer(B.DRAW_FRAMEBUFFER,lh.__webglFramebuffer);for(let ya=0;ya<Le;ya++)Vo&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(P).__webglTexture,ie,ze+ya),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(Z).__webglTexture,ve,rn+ya)),B.blitFramebuffer(Be,Fe,be,Ee,Ye,yt,be,Ee,B.DEPTH_BUFFER_BIT,B.NEAREST);U.bindFramebuffer(B.READ_FRAMEBUFFER,null),U.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||H.has(P)){let hi=H.get(P),va=H.get(Z);U.bindFramebuffer(B.READ_FRAMEBUFFER,ig),U.bindFramebuffer(B.DRAW_FRAMEBUFFER,rg);for(let wi=0;wi<Le;wi++)Vo?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,hi.__webglTexture,ie,ze+wi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,hi.__webglTexture,ie),Ji?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,va.__webglTexture,ve,rn+wi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,va.__webglTexture,ve),ie!==0?B.blitFramebuffer(Be,Fe,be,Ee,Ye,yt,be,Ee,B.COLOR_BUFFER_BIT,B.NEAREST):Ji?B.copyTexSubImage3D(Pt,ve,Ye,yt,rn+wi,Be,Fe,be,Ee):B.copyTexSubImage2D(Pt,ve,Ye,yt,Be,Fe,be,Ee);U.bindFramebuffer(B.READ_FRAMEBUFFER,null),U.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ji?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Pt,ve,Ye,yt,rn,be,Ee,Le,St,ft,_t.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,ve,Ye,yt,rn,be,Ee,Le,St,_t.data):B.texSubImage3D(Pt,ve,Ye,yt,rn,be,Ee,Le,St,ft,_t):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,Ye,yt,be,Ee,St,ft,_t.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,Ye,yt,_t.width,_t.height,St,_t.data):B.texSubImage2D(B.TEXTURE_2D,ve,Ye,yt,be,Ee,St,ft,_t);B.pixelStorei(B.UNPACK_ROW_LENGTH,hn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qe),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Oe),B.pixelStorei(B.UNPACK_SKIP_ROWS,Hn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,oh),ve===0&&Z.generateMipmaps&&B.generateMipmap(Pt),U.unbindTexture()},this.copyTextureToTexture3D=function(P,Z,oe=null,ue=null,ie=0){return P.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ue=arguments[1]||null,P=arguments[2],Z=arguments[3],ie=arguments[4]||0),$r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Z,oe,ue,ie)},this.initRenderTarget=function(P){H.get(P).__webglFramebuffer===void 0&&te.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?te.setTextureCube(P,0):P.isData3DTexture?te.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?te.setTexture2DArray(P,0):te.setTexture2D(P,0),U.unbindTexture()},this.resetState=function(){w=0,N=0,E=null,U.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var N1=[.0091,.0097,.009,.0073];async function Om(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=2").then(Go)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new qr,o=(u,d)=>new Promise((p,m)=>s.load(n+u,y=>{y.colorSpace=d?Nt:ki,y.anisotropy=8,(y.image.decode?y.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(y))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var sd=8,od=.043;function Bm(n){let e=[],t=[],i=new I,r=new I,a=new I(0,1,0),s=new ke,o=new I;for(let c=0;c<sd;c++)if(t.push(new Te),c){let h=new jt;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<sd;u++){let d=u/sd;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-od*(1-d)*(1-d)).addScaledVector(a,od*d*d).addScaledVector(r,od*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function zm(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new ct;return l.setAttribute("position",new it(i,3)),l.setAttribute("normal",new it(r,3)),l.setAttribute("uv",new it(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new it(a,4)),l.setAttribute("skinWeight",new it(s,4)),l.setIndex(new it(o,1)),l}function km(n,e={}){let t=new wt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new de(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new Xe(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function Fm(n,e,t,i){let r=n.meta.rig,a=new I(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new I(e*m[0],m[1]-r.wrist[1],m[2])),u=new ke,d=[];for(let m=0;m<h.length-1;m++){let y=h[m+1].clone().sub(h[m]),f=y.length(),g=new ke().setFromUnitVectors(a,y.clone().normalize()),v=new jt;v.quaternion.copy(u.clone().invert().multiply(g)),v.position.copy(m===0?h[0]:new I(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(v),d.push({bone:v,len:f}),i.push(v),u=g}let p=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][c],wide:(p?.0139:N1[c])*.77,anchor:h[0].clone()})}),s}function Vm(n,e,t,i,r,a,s){let o=new jt,l=new jt,c=new jt;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new Bi(new ct);u.add(o),Fm(n,e,c,h),u.bind(new pi(h));let d=[t,i,r],p=Fm(n,e,r,d),m=u.skeleton.boneInverses.map(y=>y.clone());for(let y of s.nodes)d.push(y),m.push(m[2].clone());return a.bind(new pi(d,m),new Te),p}var Ne=(n=0,e=0,t=0)=>new I(n,e,t),Bn=Math.PI/180,os=xt.clamp,ls=(n,e,t)=>xt.smoothstep(t,n,e),ld=Ne(1,0,0),Vi=Ne(0,1,0),PS=Ne(0,0,1);function je(n,e,t=20,i=0,r=.4,a=null){let s=Ne(...n).normalize(),o=Ne(...e).normalize(),l=s.angleTo(o)/Bn,c=a?Ne(...a):l>20?s.clone().cross(o):Ne(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var Qe=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),is=[.035,7,0,0,0,.5,0,0,0],rs=je([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),cn=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),as=[-1,0,0],gr={dig:{keys:[Qe(-1,is,rs),Qe(-.72,[.1,16,0,0,0,.5,0,0,0],je([.2,-.86,.46],[0,-.42,.91],28,4,.45)),Qe(-.44,[.25,32,0,0,0,.5,0,.02,.12],je([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,as)),Qe(-.25,[.27,34,0,0,0,.5,0,.03,.82],je([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,as)),Qe(-.11,[.245,28,0,0,0,.5,0,.04,1],je([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,as)),Qe(0,[.185,20,0,0,0,.5,0,.06,1],je([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,as)),Qe(.13,[.09,17,0,0,0,.5,0,.09,1],je([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,as)),Qe(.3,[.05,12,0,0,0,.5,0,.07,.8],je([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,as)),Qe(.52,[.04,9,0,0,0,.5,0,.02,.1],je([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),Qe(.95,is,rs)],steps:[cn("L",-.74,-.52,.31,.1,8),cn("R",-.66,-.44,-.31,-.02,-8),cn("L",.34,.58,.17,.04),cn("R",.55,.78,-.17,0)]},set:{keys:[Qe(-1,is,rs),Qe(-.78,[.045,5,0,0,0,.5,0,0,0],je([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),Qe(-.56,[.07,-1,0,0,0,.5,0,0,0],je([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),Qe(-.34,[.13,-4,0,0,0,.5,0,.01,0],je([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),Qe(-.1,[.165,-5,0,0,0,.5,0,.02,0],je([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),Qe(0,[.13,-3,0,0,0,.5,0,.03,0],je([.11,.08,.99],[-.29,.91,.3],36,40,.26)),Qe(.07,[.06,0,0,0,0,.5,0,.05,0],je([.08,.32,.94],[-.23,.91,.35],42,24,.22)),Qe(.17,[-.02,2,0,0,0,.5,0,.07,0],je([.05,.44,.9],[-.22,.9,.37],46,6,.24)),Qe(.34,[0,4,0,0,0,.5,0,.07,0],je([.06,.12,.99],[-.26,.82,.5],46,2,.34)),Qe(.56,[.03,6,0,0,0,.5,0,.03,0],je([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),Qe(.95,is,rs)],steps:[cn("L",-1.16,-1,.19,.02,0,.035),cn("R",-1.02,-.86,-.19,.03,0,.035),cn("L",-.8,-.58,.25,-.03,6),cn("R",-.6,-.38,-.25,.08,-4),cn("L",.42,.64,.17,.02),cn("R",.62,.82,-.17,0)]},spike:{keys:[Qe(-1.45,is,rs),Qe(-1.18,[.05,6,0,0,0,.5,0,0,0],je([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),Qe(-.88,[.05,0,0,-4,-6,.58,0,0,0],je([.16,.2,.97],[-.1,.9,.42],65,8,.3),je([.26,.04,.96],[-.26,.94,.22],60,8,.3)),Qe(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],je([.08,.52,.85],[.02,.8,.6],72,4,.2),je([.8,.12,.35],[-.42,.7,.58],28,12,.3)),Qe(-.34,[.09,-10,0,-24,-30,.62,0,0,0],je([.05,.6,.8],[.03,.76,.65],75,0,.18),je([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),Qe(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],je([.1,.3,.95],[-.02,.55,.84],70,0,.25),je([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),Qe(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],je([.18,-.2,.96],[-.12,.3,.95],60,0,.4),je([.66,.72,.22],[.02,.66,-.75],6,34,.15)),Qe(0,[.03,8,-9,4,12,.2,0,.12,0],je([.22,-.62,.75],[-.24,.2,.95],45,0,.6),je([.44,.76,.47],[.05,.93,.36],4,8,.12)),Qe(.07,[.035,15,-8,9,22,.16,0,.14,0],je([.24,-.8,.55],[-.3,.12,.95],40,0,.7),je([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),Qe(.17,[.05,21,-5,12,30,.14,0,.15,0],je([.25,-.88,.4],[-.3,0,.95],40,0,.7),je([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),Qe(.32,[.06,20,-2,10,28,.22,0,.13,0],je([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),je([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),Qe(.62,[.045,11,0,4,8,.45,0,.04,0],je([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),je([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),Qe(1.05,is,rs)],steps:[cn("R",-1.12,-.86,-.17,-.16,-14),cn("L",-.62,-.26,.13,.4,2,.07),cn("R",.13,.44,-.17,.3,0,.075),cn("L",.52,.76,.17,.1),cn("R",.78,1,-.17,0),cn("L",.98,1.18,.17,0)]}},Kn=29,Tc=9,Wm=10;for(let n of Object.values(gr)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(Kn));for(let i=0;i<Kn;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function po(n,e,t){let i=gr[n],r=i.keys;e=os(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,p=c-l;for(let m=0;m<Kn;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var cd=class{constructor(){this.out=new Float64Array(Kn),this.off=new Float64Array(Kn),this.a=new Float64Array(Kn),this.b=new Float64Array(Kn),this.fresh=!0}raw(e,t,i,r){po(e,t,this.a),po(i,-r,this.b);let a=gr[i],s=ls(a.start,a.start+.3,-r);for(let o=0;o<Kn;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<Kn;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<Kn;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},Vt=Ne(),na=Ne(),$t=Ne(),ho=new ke,F1=new Te,O1=()=>({u:Ne(),h:Ne(),f:Ne(),g:Ne(),n:Ne(),shoulder:Ne(),elbow:Ne(),wrist:Ne(),curl:.4,pron:0,ext:0});function B1(n,e,t,i,r,a,s){let o=e>0?Tc:Tc+Wm;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Vi,a),s.h.applyAxisAngle(Vi,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*Bn),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),qm(s,e),s}function qm(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*Bn),Vt.crossVectors(n.f,na.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(Vt,n.ext*Bn),n.n.applyAxisAngle(Vt,n.ext*Bn)}function hd(n,e,t,i,r){Vt.copy(t).sub(n.shoulder);let a=os(Vt.length(),Math.abs(i-r)+.02,(i+r)*.9985);Vt.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));$t.copy(n.h).addScaledVector(Vt,-n.h.dot(Vt)).normalize(),na.crossVectors(Vt,$t).normalize(),n.elbow.copy(n.shoulder).addScaledVector(Vt,s).addScaledVector(na,o),n.wrist.copy(n.shoulder).addScaledVector(Vt,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),$t.crossVectors(n.u,n.f),$t.lengthSq()>.004?($t.normalize(),$t.dot(n.h)<0&&$t.negate(),n.h.copy($t)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),qm(n,e)}function Gm(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=Ne(1,0,0).applyAxisAngle(Vi,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),p=os(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),y=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));hd(c,h,u.lerp(y,t).setLength(d).add(c.shoulder),i,r)}}function uo(n,e,t,i,r=Ne()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Vi.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(Vt.set(0,i*.5,i*.42))}var ud=(n,e,t)=>Math.max(n==="set"?ls(-.48,-.04,-t):ls(-.17,-.01,-t),0),ss=(n,e,t)=>(Vt.copy(e).addScaledVector(n,-e.dot(n)).normalize(),na.crossVectors(n,Vt),t.setFromRotationMatrix(F1.makeBasis(n,Vt,na))),bc=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],Hm=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],fo=class{constructor(e,t,i,r=null){this.H=i,this.corrL=Ne(),this.corrR=Ne(),this.onStep=null;let a=t.joints,s=h=>Ne(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[Ne(0,.52,-.012),Ne(0,.585,-.012),Ne(0,.69,-.018),Ne(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new wn,this.root.scale.setScalar(i),e.add(this.root),this.bones=bc.map(h=>{let u=new jt;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=Hm[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new pi(this.bones,l.map(h=>new Te().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=bc.map(()=>new ke),this.P=bc.map(()=>Ne()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>ss(h,u,new ke).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),y=s(d.wrist),f=s(d.hand),g=s(d.hip),v=s(d.knee),x=s(d.ankle),M={u:m.clone().sub(p).normalize(),f:y.clone().sub(m).normalize(),g:f.clone().sub(y).normalize(),t:v.clone().sub(g).normalize(),s:x.clone().sub(v).normalize()},A=Ne(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(y)*i,lt:g.distanceTo(v)*i,ls:v.distanceTo(x)*i,iu:c(M.u,A),iff:c(M.f,A),ig:c(M.g,Ne(-u,0,0)),it:c(M.t,ld),is:c(M.s,ld),du:M.u,arm:O1(),foot:{p:Ne(u*.17,0,0),a:Ne(u*.17,0,0),b:Ne(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new cd,this.hip=Ne(0,0,0),this.anchor=Ne(),this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(Vi,this.face).add(na.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[f,g,v,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[M,A]of gr[f].steps.entries()){if(x!==A.t0<0||g<A.t0||g>A.t1)continue;let w=this.side[A.f].foot,N=v+":"+M;if(w.id===N)continue;w.id=N,w.goal={x:A.x,z:A.z,yaw:A.yaw*Bn};let E=h(w.goal,Ne()),F=w.p.distanceTo(E);this.begin(w,E,w.goal.yaw+this.face,Math.max(A.t1-g,.13+F*.22),Math.max(.022,Math.min(A.h,.03+F*.16)))}let{L:d,R:p}=this.side,m=d.foot,y=p.foot;if(m.k>=1&&y.k>=1){let f=[m,y].map(v=>{let x=h(v.goal,Ne()).sub(v.p);return x.y=0,x}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let v=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,x=[m,y][v],M=f[v].clampLength(0,.6),A=M.length();this.begin(x,M.add(x.p),x.goal.yaw+this.face,(.14+A*.25)*u,.02+A*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=os(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,$t),1-Math.exp(-e*14));let v=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,v),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*v,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(bc.map((se,q)=>[se,q])),p=h.L.foot,m=h.R.foot,y=e[0],f=e[1]*Bn,g=e[2]*Bn,v=e[3]*Bn+this.face,x=e[4]*Bn,M=e[5],A=Ne(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,y-.035)*.42).applyAxisAngle(Vi,this.face),w=p.p.x+(m.p.x-p.p.x)*M+A.x,N=p.p.z+(m.p.z-p.p.z)*M+A.z,E=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(w-this.hip.x)*E,this.hip.z+=(N-this.hip.z)*E;let F=this.rest[0].y*c-y,z=new Bt(0,0,0,"YXZ");o[0].setFromEuler(z.set(f*.35,v,g*.4)),o[1].setFromEuler(z.set(f*.7,v+x*.5,g*.7)),o[2].setFromEuler(z.set(f,v+x,g)),l[0].set(this.hip.x,F,this.hip.z);let G=(se,q)=>l[se].copy(u[se]).multiplyScalar(c).applyQuaternion(o[q]).add(l[q]);G(1,0),G(2,1),G(3,2),$t.copy(i).sub(l[3]);let V=this.face+os(Math.atan2($t.x,Math.max(.15,$t.z))-this.face,-1,1),ee=os(-Math.atan2($t.y-.1,Math.hypot($t.x,$t.z)),-.85,.55),W=t>=1?1:1-Math.exp(-t*11);this.headY+=(V-this.headY)*W,this.headP+=(ee-this.headP)*W,o[3].setFromEuler(z.set(this.headP*.9,this.headY*.85,g*.3));let J=v+x;for(let se of["L","R"]){let q=h[se],$=d["up"+se],ce=q.s>0?Tc:Tc+Wm,me=ls(-.3,.8,e[ce+1]),he=ls(.3,1,e[ce+2]);s[$].position.copy(u[$]).add($t.set(-q.s*(this.med*me+.022*e[8]),.026*me,.016*he+.02*e[8])),l[$].copy(s[$].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),B1(e,q.s,l[$],q.lu,q.lf,J,q.arm)}let Y=h.L.arm,Q=h.R.arm,ae=h.L.lu,ge=h.L.lf;Gm(Y,Q,e[8],ae,ge,J);{let se=Ne();r&&a>0&&se.copy(r.p).sub(uo(r.act,Y,Q,r.r,Ne())).clampLength(0,.4).multiplyScalar(a);let q=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let $=se.clone(),ce=se;if(r?.act==="spike"&&$.set(0,0,0),r?.act==="set"&&a>0)for(let[me,he,C]of[[Y,1,$],[Q,-1,ce]])C.set(he*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(me.wrist).addScaledVector(me.g,-.09).addScaledVector(me.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(ce,q),this.corrL.lerp($,q);for(let[me,he,C]of[[Y,1,this.corrL],[Q,-1,this.corrR]])if(C.lengthSq()>1e-7){let T=me.wrist.clone().sub(me.shoulder),O=T.length(),_=T.clone().add(C),b=_.length();hd(me,he,_.setLength(b+(O-b)*Math.min(1,e[8])).add(me.shoulder),ae,ge)}if(r&&a>.6&&r.act!=="set")for(let me=0;me<4;me++){let he=r.p.clone().sub(uo(r.act,Y,Q,r.r,Ne())).clampLength(0,.25).multiplyScalar(ls(.6,1,a));if(r.act==="dig"){let C=Y.wrist.clone().add(Q.wrist).sub(Y.shoulder).sub(Q.shoulder).normalize();he.addScaledVector(C,-he.dot(C))}if(he.lengthSq()<1e-6)break;for(let[C,T]of r.act==="spike"?[[Q,-1]]:[[Y,1],[Q,-1]]){let O=C.wrist.clone().sub(C.shoulder),_=O.length(),b=O.add(he),L=b.length();hd(C,T,b.setLength(L+(_-L)*Math.min(1,e[8])).add(C.shoulder),ae,ge)}}e[8]>.01&&Gm(Y,Q,Math.min(1,e[8]),ae,ge,J,!0)}for(let se of["L","R"]){let q=h[se],$=q.arm,ce=d["up"+se],me=ss($.u,$.h,new ke).multiply(q.iu),he=Ne(q.s,0,0),C=new ke().setFromUnitVectors(he,$.u).multiply(ho.setFromUnitVectors(q.du,he));o[ce].copy(C).slerp(me,.55),$t.copy(q.du).applyQuaternion(o[ce]),o[ce].premultiply(ho.setFromUnitVectors($t,$.u)),o[ce+1].copy(me);let T=ss($.f,$.h,new ke).multiply(q.iff);o[ce+2].copy(T),o[ce+3].copy(ho.setFromAxisAngle($.f,q.s*$.pron*Bn*.6)).multiply(T),o[ce+4].copy(ss($.g,$.n,new ke).multiply(q.ig))}for(let se of["L","R"]){let q=h[se],$=q.foot,ce=d["thigh"+se],me=new ke().setFromAxisAngle(Vi,$.yaw),he=.066*c,C=.047*c;l[ce].copy(u[ce]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let T=$.lift,O=(q.lt+q.ls)*.993,_=Ne();for(let H=0;H<56&&(_.set(0,C*Math.cos(T)+he*Math.sin(T),he+C*Math.sin(T)-he*Math.cos(T)).applyQuaternion(me).add($.p),_.z+=q.rz*.4,!(_.distanceTo(l[ce])<=O));H++)T+=.02;let b=$.smooth??T;$.smooth=b+(T-b)*(t>=1?1:1-Math.exp(-t*26)),T=$.smooth,_.set(0,C*Math.cos(T)+he*Math.sin(T),he+C*Math.sin(T)-he*Math.cos(T)).applyQuaternion(me).add($.p),_.z+=q.rz*.4,Vt.copy(_).sub(l[ce]);let L=Math.min(Vt.length(),O);Vt.normalize();let S=Vt.clone(),R=(q.lt**2-q.ls**2+L*L)/(2*L),D=Math.sqrt(Math.max(0,q.lt**2-R*R)),j=Ne(q.s*.16,0,1).applyAxisAngle(Vi,($.yaw+v)*.5);j.addScaledVector(S,-j.dot(S)).normalize();let U=l[ce].clone().addScaledVector(S,R).addScaledVector(j,D),X=j.clone().cross(S).normalize();o[ce].copy(ss(U.clone().sub(l[ce]).normalize(),X,new ke).multiply(q.it)),o[ce+1].copy(ss(_.clone().sub(U).normalize(),X,new ke).multiply(q.is)),o[ce+2].copy(me).multiply(ho.setFromAxisAngle(ld,T))}s[0].position.copy(l[0]).divideScalar(c);for(let se=0;se<s.length;se++){let q=Hm[se];q<0?s[se].quaternion.copy(o[se]):s[se].quaternion.copy(ho.copy(o[q]).invert()).multiply(o[se])}}predict(e,t,i,r){let a=this.corrL.clone(),s=this.corrR.clone(),o=this.face;this.face=this.faceT;let l={},c=this.hip.clone(),h=this.headY,u=this.headP;for(let m of["L","R"]){let y=this.side[m].foot;l[m]=[y.p.clone(),y.yaw,y.lift,y.smooth];let f=gr[e].steps.filter(g=>g.f===m&&g.t0<0).pop();y.p.set(f.x,0,f.z).applyAxisAngle(Vi,this.face).add(na.set(t,0,i)),y.yaw=f.yaw*Bn+this.face,y.lift=0}let d=po(e,0,new Float64Array(Kn));this.pose(d,1,Ne(0,2,3),null,0);let p=uo(e,this.side.L.arm,this.side.R.arm,r);for(let m of["L","R"]){let y=this.side[m].foot;[y.yaw,y.lift]=[l[m][1],l[m][2]],y.p.copy(l[m][0]),y.smooth=l[m][3]}return this.hip.copy(c),this.headY=h,this.headP=u,this.corrL.copy(a),this.corrR.copy(s),this.face=o,p}};var ia=21,dd=6;function Xm(n,e,t){let i={type:fn,samples:4},r=Array.from({length:6},()=>({rt:new dn(16,16,i),cam:new Ot,q:new ke,b:[0,0,0,0],on:!1})),a=new dn(16,16,i),s={...Object.fromEntries(r.map((Y,Q)=>["v"+Q,{value:Y.rt.texture}])),vR:{value:r.map(()=>new Pe)},vB:{value:r.map(()=>new Xe)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},zone:{value:0},keep:{value:new Xe},him:{value:new Xe(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new de(1,1)},kick:{value:1},rush:{value:0},focus:{value:new de},px:{value:new de},hit:{value:0},rings:{value:Array.from({length:4},()=>new Xe)},eye:{value:new I},eye0:{value:new I},rot:{value:new Pe},rot0:{value:new Pe},shut:{value:0},pt:{value:Array.from({length:dd},()=>new Xe)}},o=new on({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${dd}];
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
   vec3 lo=vec3(-11.,0.,-22.),hi=vec3(11.,9.3,11.),t3=(mix(lo,hi,step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);
   vec3 q=normalize((eye+d*min(t3.x,min(t3.y,t3.z))-eye0)*rot0);return 2.*q.xy/(1.02-q.z);
  }
  // fuoco agganciato al compagno: lo sfondo si ammorbidisce oltre di lui, il primo piano resta nitido
  vec3 toWorld(vec2 p){vec3 d=ray(p);return rot*vec3(d.xy,-d.z);}
  float circle(vec2 p){vec3 d=toWorld(p),lo=vec3(-11.,0.,-22.),hi=vec3(11.,9.4,11.),t3=(mix(lo,hi,step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);
   float F=length(eye.xz-him.xz),t=min(t3.x,min(t3.y,t3.z));return .0088*smoothstep(F+1.,F+12.,t);}
  void main(){
   vec2 n=vUv*2.-1.,p=n*half_/kick;
   #ifdef HAZE
   { // Luci volumetriche: si percorre l'aria lungo lo sguardo e si somma ci\xF2 che faretti e sole illuminano
    vec3 d=ray(p);d=rot*vec3(d.xy,-d.z);vec3 lo=vec3(-11.,0.,-22.),hi=vec3(11.,9.4,11.),t3=(mix(lo,hi,step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);
    float L=min(t3.x,min(t3.y,t3.z)),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),lamp=0.,sun=0.;
    for(int i=0;i<28;i++){float u=(float(i)+j)/28.,t=L*u;vec3 q=eye+d*t;
     vec2 a=vec2(q.x-6.*clamp(floor(q.x/6.+.5),-1.,1.),q.z+18.3-3.4*clamp(floor((q.z+18.3)/3.4+.5),0.,8.));float h=7.5-q.y;
     if(h>0.){vec2 w=vec2(.42,.20)+h*vec2(.30,.25);a/=w;lamp+=exp(-dot(a,a)*1.5)/(1.+h*h*.20);}
     float k=(q.x+11.)/.575;vec2 g=vec2(q.y+k*.780,q.z-k*.247+20.);g.y-=3.*clamp(floor(g.y/3.+.5),0.,10.);float s=.03+.026*k;
     sun+=smoothstep(.95+s,.95-s,abs(g.x-6.))*smoothstep(1.15+s,1.15-s,abs(g.y))*smoothstep(.02,.05+s,abs(g.y)+s*.6);}
    float ph=.75+1.1*pow(max(0.,dot(d,-vec3(.575,-.780,.247))),3.);
    gl_FragColor=vec4((vec3(1.,.93,.80)*lamp*.055+vec3(1.,.86,.64)*sun*.098*ph)*L/28.,1.);return;}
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
    for(int i=0;i<${ia};i++){vec2 q=p-v*((float(i)+j)/${ia}.-.35);float w=float(i)/${ia-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${ia}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${dd};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${ia+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${ia+4}.-.42)),vec4(12.));s/=${ia+4}.;}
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
  }`}),l=[0,1].map(()=>new dn(16,16,{type:fn,depthBuffer:!1})),c={src:{value:null},step:{value:new de}},h=new dn(16,16,{type:fn,depthBuffer:!1}),u=h.clone(),d=new on({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),p=new on({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new on({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),y=new hr,f=new st(new Yt(2,2),o);f.frustumCulled=!1,y.add(f);for(let Y of r)Y.cam.matrixAutoUpdate=!1,Y.cam.matrixWorldAutoUpdate=!1;let g=new Te,v=new cr,x=new Ot(60,1,.05,6);x.layers.set(1);let M={vmF:{value:new de},vmOn:{value:0},vmPx:{value:new de},vmRes:{value:new de},vmHalf:{value:new de},vmEye:{value:new I},vmRot:{value:new Pe},vmBall:{value:new Xe(0,-9,0,.1)}},A=200,w=1,N=1,E=!0,F=!0,z=new I,G=new de,V=new I,ee=new Pe,W=[],J={set zone(Y){s.zone.value=Y},get wide(){return E},set wide(Y){E=Y,F=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:M.vmF,focus:new de,rig:null,ball:M.vmBall.value,viewmodel(Y,Q,ae=!1){let ge=Y.onBeforeCompile;return Y.onBeforeCompile=(se,q)=>{ge?.call(Y,se,q),Object.assign(se.uniforms,M,Q),se.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+se.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(ae?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),ae&&(se.fragmentShader=se.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),se.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+se.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},Y.customProgramCacheKey=()=>"vm"+Y.type+ae,Y},resize(Y){w=innerWidth,N=innerHeight;let Q=w/N,ae=Math.min(devicePixelRatio||1,Y?1.5:1);n.setPixelRatio(ae),n.setSize(w,N),t.aspect=Q,t.fov=Q<.8?86:70,t.updateProjectionMatrix(),x.aspect=Q,x.updateProjectionMatrix(),A=N*xt.lerp(.285,.36,xt.smoothstep(Q,.7,1.35));let ge=Q<1;s.half_.value.set(w/2/A,N/2/A),s.px.value.set(1/(A*ae),1/(A*ae));let se=w/2/A*1.27,q=N/2/A*1.27,$=ge?9:Math.min(.9,se*.4),ce=A*ae*(Y?1.12:.85)*J.scale;s.split.value=$;let me=[],he=new I(1,0,0),C=new I(0,1,0),T=new I,O=new ke,_=(S,R)=>{let D=S*S+R*R;return T.set(4*S,4*R,D-4).multiplyScalar(1/(4+D))};r.forEach((S,R)=>{let D=R>>1,j=R%2?-1:1;if(S.on=!ge||D===1,!S.on)return;let U=D===0?-se:D===1?-Math.min($,se):$,X=D===0?-$:D===1?Math.min($,se):se,H=10,te=10,pe=null;for(let k=0;k<(D===1?1:6);k++)for(let K=0;K<7;K++){let ne=D===1?0:(D===0?1:-1)*(.6+k*.12),re=j*(.22+K*.12),le=new ke().setFromAxisAngle(C,ne).multiply(new ke().setFromAxisAngle(he,re));O.copy(le).invert();let fe=9,xe=-9,Ae=9,_e=-9,we=9,De=!0,ut=(Rt,Qt)=>(_(Rt,Qt).applyQuaternion(O),T.z>-.12&&(De=!1),[T.x/-T.z,T.y/-T.z]);for(let Rt=0;Rt<=H&&De;Rt++)for(let Qt=0;Qt<=te&&De;Qt++){let B=U+(X-U)*Rt/H,li=j*q*Qt/te,[Ar,bt]=ut(B,li);if(fe=Math.min(fe,Ar),xe=Math.max(xe,Ar),Ae=Math.min(Ae,bt),_e=Math.max(_e,bt),Math.abs(B)>w/2/A*1.02||Math.abs(li)>N/2/A*1.02)continue;let Ti=.004,ms=ut(B+Ti,li),gs=ut(B,li+Ti),pa=(ms[0]-Ar)/Ti,fa=(gs[0]-Ar)/Ti,Cr=(ms[1]-bt)/Ti,ma=(gs[1]-bt)/Ti,ga=pa*pa+fa*fa+Cr*Cr+ma*ma,ci=pa*ma-fa*Cr;we=Math.min(we,Math.sqrt(Math.max(0,(ga-Math.sqrt(Math.max(0,ga*ga-4*ci*ci)))/2)))}if(!De)continue;let lt=(xe-fe+.06)/we,Ke=(_e-Ae+.06)/we;(!pe||lt*Ke<pe.a)&&(pe={a:lt*Ke,w:lt,t:Ke,q:le,b:[fe-.03,xe+.03,Ae-.03,_e+.03],sv:we})}S.q.copy(pe.q),S.b=pe.b;let ye=ce*(ge||D===1?1:.8);S.w=Math.min(4096,Math.max(16,Math.round(pe.w*ye))),S.h=Math.min(4096,Math.max(16,Math.round(pe.t*ye))),S.rt.setSize(S.w,S.h),s.vR.value[R].setFromMatrix4(new Te().makeRotationFromQuaternion(O.copy(pe.q).invert())),s.vB.value[R].set(pe.b[0],pe.b[2],1/(pe.b[1]-pe.b[0]),1/(pe.b[3]-pe.b[2]))});let b=S=>Math.min(4096,Math.max(16,Math.round(S)));for(let S of l)S.setSize(Math.max(16,Math.round(w/5)),Math.max(16,Math.round(N/5)));for(let S of[h,u])S.setSize(Math.max(16,Math.round(w/3)),Math.max(16,Math.round(N/3)));let L=ae*Math.max(.7,J.scale);a.setSize(b(w*L),b(N*L)),M.vmRes.value.set(a.width,a.height),F=!0},arms(Y){let Q=t.matrixWorldInverse.copy(t.matrixWorld).invert(),ae=J.back,ge=new I(0,0,-1),se=new ke,q=new Te,$=0;x.position.copy(t.position),x.quaternion.copy(t.quaternion),x.updateMatrixWorld(),M.vmPx.value.set(2/w,2/N);for(let ce of J.rig){let me=ce.wrist.clone().applyMatrix4(Q),he=me.length(),C=me.clone().divideScalar(he),T=Math.min(1.15,Math.acos(xt.clamp(-C.z,-1,1)));se.setFromUnitVectors(C,ge);let O=A*J.kick*(1+Math.tan(T/2)**2)/Math.max(.4,he),_=J.toScreen(ce.wrist,new I),b=_.x/w*2-1,L=1-_.y/N*2;ce.u.vmR.value.setFromMatrix4(q.makeRotationFromQuaternion(se)),ce.u.vmP.value.set(O,ae,he),ce.u.vmA.value.set(b,L),ce.u.vmE.value.copy(ce.elbow).applyMatrix4(Q).applyQuaternion(se),ce.u.vmS.value.copy(ce.shoulder).applyMatrix4(Q).applyQuaternion(se);{let S=ce.u.vmE.value,R=ce.u.vmS.value,D=Math.max(.12,ae-S.z),j=O*(he+ae)*2/w,U=O*(he+ae)*2/N,X=.13*j/D,H=.13*U/D,te=.72,pe=()=>{let ye=1/(D*(1-te)),k=b+R.x*ye*j,K=L+R.y*ye*U;return ce.end=[k,K],Math.abs(k)>1.02+X||Math.abs(K)>1.02+H};for(;!pe()&&te<.985;)te+=.008;ce.u.vmC.value=te,ce.out=pe()}for(let S of["tip","wrist","elbow"]){z.copy(ce[S]).applyMatrix4(Q).applyQuaternion(se);let R=O*(he+ae)/Math.max(.2,ae-z.z),D=(b*w/2+z.x*R)/A,j=(L*N/2+z.y*R)/A,U=W[$]??={x:D,y:j,vx:0,vy:0};J.freeze?U.vx=U.vy=0:Y>0&&(U.vx=F?0:(D-U.x)/Y,U.vy=F?0:(j-U.y)/Y),U.x=D,U.y=j,s.pt.value[$++].set(D,j,U.vx*J.shutterArms,U.vy*J.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(Y=1/60){let Q=J.rig?J.rig.flatMap(se=>se.mats):[];if(!E){M.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let ae=t.near,ge=t.far;for(let se of Q)se.colorWrite=!1,se.depthWrite=!1;M.vmOn.value=0;for(let se of r){if(!se.on)continue;let q=se.cam,$=se.b;q.matrixWorld.copy(t.matrixWorld).multiply(g.makeRotationFromQuaternion(se.q)),q.matrixWorldInverse.copy(q.matrixWorld).invert(),q.projectionMatrix.makePerspective($[0]*ae,$[1]*ae,$[3]*ae,$[2]*ae,ae,ge),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.near=ae,q.far=ge,n.setRenderTarget(se.rt),n.render(e,q),n.shadowMap.needsUpdate=!1}for(let se of Q)se.colorWrite=!0,se.depthWrite=!0;if(s.hasArms.value=J.rig?1:0,J.rig){J.arms(Y),M.vmOn.value=1,M.vmHalf.value.copy(s.half_.value).divideScalar(J.kick),M.vmEye.value.copy(t.position),M.vmRot.value.setFromMatrix4(t.matrixWorld);let se=e.background,q=n.getClearAlpha(),$=n.getClearColor(new Ie);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,x),e.background=se,n.setClearColor($,q)}s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!J.freeze||F)&&(s.eye0.value.copy(F?t.position:V),s.rot0.value.copy(F?s.rot.value:ee),s.shut.value=Y>0?J.shutter/Math.max(Y,1/240):0),V.copy(t.position),ee.copy(s.rot.value),F=!1,s.kick.value=J.kick,s.rush.value=J.rush,s.hit.value=J.hit,s.cap.value=J.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(J.focus);{f.material=d,n.setRenderTarget(h),n.render(y,v),f.material=m;for(let[se,q,$,ce]of[[h,u,.55,0],[u,h,0,.55]])c.src.value=se.texture,c.step.value.set($/h.width,ce/h.height),n.setRenderTarget(q),n.render(y,v);s.haze.value=h.texture,f.material=p,n.setRenderTarget(l[0]),n.render(y,v),f.material=m;for(let se of[1,2.6])for(let[q,$,ce,me]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[q].texture,c.step.value.set(ce*se/l[0].width,me*se/l[0].height),n.setRenderTarget(l[$]),n.render(y,v);f.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(y,v)},toScreen(Y,Q,ae){if(t.updateMatrixWorld(),!E)return Q.copy(Y).project(t),Q.set((Q.x+1)/2*w,(1-Q.y)/2*N,0);Q.copy(Y).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let ge=Q.length(),se=Math.acos(xt.clamp(-Q.z/ge,-1,1)),q=2*Math.tan(Math.min(se,2.5)/2),$=Math.hypot(Q.x,Q.y)+1e-9,ce=Q.x/$*q,me=Q.y/$*q;return ae?.set(ce,me),Q.set(w/2+ce*A*J.kick,N/2-me*A*J.kick,0)}};return J}var et=-22,yi=11,Ce=11,vi=(et+yi)/2,gn=yi-et,mo=9.6,vr={feet:Array.from({length:4},()=>new Xe(0,-9,0,.16)),him:new Xe(0,0,-7.5,1.78),ball:new Xe(0,-9,0,.105)};function z1(){let t=new Uint16Array(49152),i=[];for(let o=et+3.7;o<yi;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=et+2;l<yi;l+=3)i.push([o*Ce,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,et,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let p=[0,0,0];for(let m of i){let y=m[0]-o,f=m[1]-l,g=m[2]-c,v=y*y+f*f+g*g+.5,x=Math.sqrt(v),M=Math.max(0,(y*h+f*u+g*d)/x),A=Math.max(0,-(y*m[3]+f*m[4]+g*m[5])/x),w=M*A/v*m[9];p[0]+=w*m[6],p[1]+=w*m[7],p[2]+=w*m[8]}return p},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let p=0;p<3;p++)t[d+p]=gc.toHalfFloat(h[p]+u[p]);t[d+3]=gc.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-Ce+2*Ce*c,d=et+gn*h,p=et+gn*c,m=mo*h,y=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,mo-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-Ce+.05,m,p,1,0,0),[y*1.05,y*.98,y*.92]),a(3,l,o,r(u,m,et+.05,0,0,1),[y*1.05,y*.98,y*.92])}let s=new zr(t,256,48,mn,fn);return s.minFilter=s.magFilter=Mn,s.needsUpdate=!0,s}var Gi=.125,pd=-11.25,fd=-.25,md=-22.25,wc=180,Ec=84,gd=268;function k1(n){let e=new Uint8Array(wc*Ec*gd).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;l.push(m/2),o.push(p.map(y=>y/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-pd)/Gi)),Math.max(0,Math.ceil((s[1]-c[1]-fd)/Gi)),Math.max(0,Math.ceil((s[2]-c[2]-md)/Gi))],u=[Math.min(wc-1,Math.floor((s[0]+c[0]-pd)/Gi)),Math.min(Ec-1,Math.floor((s[1]+c[1]-fd)/Gi)),Math.min(gd-1,Math.floor((s[2]+c[2]-md)/Gi))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=md+d*Gi-s[2],y=fd+p*Gi-s[1],f=(d*Ec+p)*wc+h[0];for(let g=h[0];g<=u[0];g++,f++){let v=pd+g*Gi-s[0],x=0,M=-9;for(let N=0;N<3;N++){let E=Math.abs(v*o[N][0]+y*o[N][1]+m*o[N][2])-l[N];E>0&&(x+=E*E),E>M&&(M=E)}let A=M>0?Math.sqrt(x):M,w=(A+.2)*255;w<e[f]&&(e[f]=w<0?0:w)}}}let i=new ka(e,wc,Ec,gd);return i.format=Qa,i.type=Jn,i.minFilter=i.magFilter=Mn,i.unpackAlignment=1,i.needsUpdate=!0,i}var V1=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,G1=`
 uniform highp sampler3D field;uniform float fine;
 float sd(vec3 p){return texture(field,(p-vec3(${(-11.25).toFixed(2)},${(-.25).toFixed(2)},${(-22.25).toFixed(2)})+.0625)/vec3(22.5,10.5,33.5)).r-.2;}
 // occlusione: lungo la normale lo spazio dovrebbe aprirsi; dove non succede c'\xE8 un altro elemento vicino
 float contact(vec3 p,vec3 n,float far){float o=0.,w=1.;
  for(int i=0;i<5;i++){if(far>9.&&(i==0||i==2))continue;float h=.05+.035*float(i)+.032*float(i*i);o+=w*max(0.,h-sd(p+n*h)-.012)/h;w*=.80;}
  return clamp(1.-.56*o,.10,1.);}
 // ombra morbida dalla lampada pi\xF9 vicina, tracciata nel campo di distanza
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(et+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-et-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${Ce}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-et-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${Ce}.)/${2*Ce}.,z=(p.z+${-et}.)/${gn}.,y=p.y/${mo};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${Ce}.-abs(p.x),.50,n.x)*corner(p.z+${-et}.,.50,n.z)*corner(${yi}.-p.z,.5,n.z)*corner(${mo}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${Ce}.:-${Ce}.)-o.x)/r.x,tz=((r.z>0.?${yi}.:${et}.)-o.z)/r.z,ty=(${mo}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-et-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85),bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-et-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`;function jm(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:z1()},feet:{value:vr.feet},him:{value:vr.him},balls:{value:vr.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null}},r=(_,b=0,L=null)=>(_.onBeforeCompile=S=>{Object.assign(S.uniforms,i),L&&(S.uniforms.tint={value:new Ie(L)}),S.vertexShader=`varying vec3 vW;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),S.fragmentShader=`uniform float zone;
`+G1+(b===1?"uniform sampler2D planks,boards,wear;"+(L?"uniform vec3 tint;":""):"")+`
`+S.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+V1).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${L?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${Ce}.)/${2*Ce}.,(vW.z+${-et}.)/${gn}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${Ce-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][b]).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${b===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},_.customProgramCacheKey=()=>"gym"+b+!!L,_),a=(_,b,L={},S=0)=>r(new wt({color:_,roughness:b,...L}),S),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55),h=a("#2a2e38",.8,{metalness:.3}),u=a("#dfe3e8",.5,{metalness:0}),d=a("#b9bcc0",.9),p=a("#c3c8cf",.45,{metalness:0}),m=a("#46329c",.42,{side:Zt}),y=a("#8c97a8",.5),f=a("#eceef0",.45),g=a("#d8541c",.45),v=new Tn({color:new Ie("#cfe0ff").multiplyScalar(1.7)}),x=new Tn({color:new Ie("#fff6e0").multiplyScalar(5)}),M=new Map,A=new Te,w=new ke,N=new Bt,E=(_,b,L,S,R,D,j,U=0,X=0,H=!1)=>{let te=_.uuid+H;M.has(te)||M.set(te,{mat:_,cast:H,list:[]}),M.get(te).list.push(A.compose(new I(R,D,j),w.setFromEuler(N.set(X,0,U)).clone(),new I(b,L,S)).clone())},F,z=e(512,1024,(_,b,L)=>{F=_,_.fillStyle="rgb(128,128,90)",_.fillRect(0,0,b,L)},!1),G=e(1024,2048,(_,b,L)=>{for(let S=0;S<b;S+=64)for(let R=-600;R<L;){let D=320+t()*620,j=57+t()*11;_.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${j}%)`,_.fillRect(S,R,64,D),F.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,F.fillRect(S/2,R/2,32,D/2),F.fillStyle="rgb(128,128,255)",F.fillRect(S/2,R/2,32,1),F.fillRect(S/2,R/2,1,D/2),_.fillStyle="rgba(70,38,14,.42)",_.fillRect(S,R,64,2.5),_.fillRect(S,R,2,D);for(let U=0;U<26;U++)_.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,_.fillRect(S+t()*62,R+t()*D*.7,1+t(),D*(.15+t()*.5));R+=D}});G.wrapS=G.wrapT=or,G.anisotropy=16,z.wrapS=z.wrapT=or,z.anisotropy=16,i.planks.value=G,i.boards.value=z,i.wear.value=e(1408,2112,(_,b,L)=>{_.fillStyle="#000",_.fillRect(0,0,b,L),_.globalCompositeOperation="lighter";let S=b/(2*Ce),R=j=>(j+Ce)*S,D=j=>(j-et)*S;_.lineCap="round";for(let j=0;j<520;j++){let U=t()<.7,X=U?(t()+t()-1)*3.2:(t()-.5)*10,H=U?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,te=t()*6.28,pe=.05+t()*.32,ye=(t()-.5)*.25;_.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,_.lineWidth=1+t()*2.6,_.beginPath(),_.moveTo(R(X),D(H)),_.quadraticCurveTo(R(X+Math.cos(te)*pe/2-Math.sin(te)*ye),D(H+Math.sin(te)*pe/2+Math.cos(te)*ye),R(X+Math.cos(te)*pe),D(H+Math.sin(te)*pe)),_.stroke()}for(let j=0;j<46;j++){let U=R((t()-.5)*9),X=D(-16+t()*22),H=_.createRadialGradient(U,X,0,U,X,9);H.addColorStop(0,"rgba(255,0,0,.13)"),H.addColorStop(1,"rgba(255,0,0,0)"),_.fillStyle=H,_.fillRect(U-9,X-9,18,18)}_.fillStyle="#0f0";for(let[j,U,X]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])_.save(),_.translate(R(j),D(U)),_.rotate(X),_.fillRect(-.16*S,-.024*S,.32*S,.048*S),_.restore()},!1);let V=(_,b,L,S,R)=>{let D=new st(_,b);return D.rotation.x=-Math.PI/2,D.position.set(L,S,R),D.receiveShadow=!0,n.add(D),D};V(new Yt(2*Ce,gn),r(new wt({roughness:1}),1),0,0,vi);let ee=r(new wt({roughness:1}),1,"#235089"),W=r(new wt({roughness:1}),1,"#e9e6de");for(let _ of[-1,1])V(new Yt(Ce-5.2,gn),ee,_*(5.2+(Ce-5.2)/2),.0015,vi);let J=(_,b,L,S)=>V(new Yt(L,S),W,_,.004,b);for(let _ of[-4.5,4.5])J(_,-4.5,.055,18);for(let _ of[4.5,-1.5,-4.5,-7.5,-13.5])J(0,_,9.05,.055);for(let _ of[-1,1])J(_*5.2,vi,.05,gn);V(new Xa(1.8,72),ee,0,.0025,-7.5),V(new dr(1.78,1.835,90),W,0,.0045,-7.5),V(new dr(1.78,1.835,90),W,0,.0045,1.2),V(new dr(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),W,0,.0045,-1.6),E(s,2*Ce,9.5,.2,0,4.75,et-.1),E(s,2*Ce,9.5,.2,0,4.75,yi+.1);for(let _ of[-1,1]){E(s,.2,9.5,gn,_*(Ce+.1),4.75,vi),E(o,.05,1.5,gn,_*(Ce-.01),2.55,vi);for(let b=et+2;b<yi;b+=3)E(v,.06,1.9,2.3,_*(Ce-.02),6,b),E(h,.1,2,.07,_*(Ce-.05),6,b),E(h,.1,.07,2.4,_*(Ce-.05),6.95,b),E(h,.1,.07,2.4,_*(Ce-.05),5.05,b),E(d,.28,9.5,.34,_*(Ce-.12),4.75,b+1.5)}E(o,2*Ce,1.5,.05,0,2.55,et+.02);for(let _=-Ce+.8;_<Ce;_+=1.6)E(l,1.54,1.8,.16,_,.9,et+.1);for(let _=et+1;_<yi;_+=2)E(l,.14,1.8,1.93,-Ce+.08,.9,_);for(let _=-8;_<=8;_+=4)E(v,2.6,1.3,.06,_,6.2,et+.03),E(h,.07,1.3,.1,_,6.2,et+.06);for(let _ of[-7,-5.5,5.5,7]){for(let b of[-.45,.45])E(c,.07,3,.07,_+b,1.5,et+.26);for(let b=.3;b<3;b+=.2)E(c,.9,.045,.045,_,b,et+.29)}let Y=null,Q=[],ae=(()=>{let _=new Wa([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(U=>new I(U[0],U[1],0))),b=16,L=8,S=[],R=[];for(let U of[0,1])for(let X=0;X<=b;X++){let H=_.getPoint(X/b),te=_.getTangent(X/b),pe=-te.y,ye=te.x;for(let k=0;k<=L;k++){let K=k/L*2-1,ne=X/b,re=.215*(1-.16*Math.pow(Math.abs(ne*2-1),6)),le=.028*K*K,fe=(U?-.013:.013)*(1-Math.pow(Math.abs(K),8))+le;S.push(H.x+pe*fe,H.y+ye*fe,K*re)}}let D=(U,X,H)=>U*(b+1)*(L+1)+X*(L+1)+H;for(let U=0;U<b;U++)for(let X=0;X<L;X++)R.push(D(0,U,X),D(0,U,X+1),D(0,U+1,X),D(0,U,X+1),D(0,U+1,X+1),D(0,U+1,X),D(1,U,X),D(1,U+1,X),D(1,U,X+1),D(1,U,X+1),D(1,U+1,X),D(1,U+1,X+1));let j=new ct;return j.setAttribute("position",new Ue(S,3)),j.setIndex(R),j.computeVertexNormals(),j})();for(let _=0;_<4;_++){E(d,.9,.42*(_+1),24,Ce-.55-(3-_)*.9,.21*(_+1),-8);for(let b=-19.4;b<3.6;b+=.56)t()>.05&&Q.push(A.makeTranslation(Ce-.62-(3-_)*.9,.42*(_+1),b).clone())}{let _=new kr(ae,m,Q.length);Q.forEach((b,L)=>_.setMatrixAt(L,b)),_.receiveShadow=!0,_.frustumCulled=!1,n.add(_);for(let b of Q){let L=new I().setFromMatrixPosition(b);E(h,.05,.24,.05,L.x,L.y+.12,L.z)}}for(let _=0;_<4;_++)E(h,.012,.05,24,Ce-1.006-(3-_)*.9,.42*(_+1)-.03,-8);for(let _=-19.6;_<4;_+=2.4)E(u,.045,1,.045,7.36,.5,_);for(let _ of[.55,1])E(u,.045,.045,23.9,7.36,_,-8);let ge=(_,b,L,S,R,D,j,U=0)=>{let X=e(1024,Math.round(1024*b/_),j),H=U?new Tn({map:X,color:new Ie(U,U,U)}):r(new wt({map:X,roughness:.7})),te=new st(new Yt(_,b),H);return te.position.set(L,S,R),te.rotation.y=D,n.add(te),te};E(h,3.3,1.5,.14,0,4.35,et+.12),ge(3.1,1.32,0,4.35,et+.2,0,(_,b,L)=>{_.fillStyle="#07090d",_.fillRect(0,0,b,L),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#c9d2e2",_.font="700 58px system-ui,sans-serif",_.fillText("CASA",190,62),_.fillText("OSPITI",b-190,62),_.fillText("SET",b/2,62),_.fillStyle="#ff4a2e",_.font="800 210px ui-monospace,monospace",_.fillText("21",190,235),_.fillText("18",b-190,235),_.fillStyle="#ffc23a",_.font="800 120px ui-monospace,monospace",_.fillText("2",b/2,190),_.font="800 84px ui-monospace,monospace",_.fillText("12:47",b/2,330)},1.5);{let L=Ce-.33,S=4.05,R=-8.5,D;D=e(4096,369,(H,te,pe)=>{let ye=H.createLinearGradient(0,0,0,pe);ye.addColorStop(0,"#14305f"),ye.addColorStop(1,"#0e2349"),H.fillStyle=ye,H.fillRect(0,0,te,pe),H.lineCap="round";for(let K=0;K<70;K++){let ne=K<35,re=ne?t()*430:te-430+t()*330,le=t()*pe,fe=60+t()*170;H.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,H.lineWidth=2+t()*9,H.beginPath(),H.moveTo(re,le),H.quadraticCurveTo(re+fe*.5,le-30-t()*30,re+fe,le-40-t()*60),H.stroke()}H.fillStyle="#f4f3ee",H.fillRect(0,14,te,8),H.fillRect(0,pe-22,te,8),H.textAlign="center",H.textBaseline="middle",H.font='900 214px "Arial Black",Impact,system-ui,sans-serif',H.fillText("PAPIRO VOLLEY",te/2,pe/2-34),H.font="800 78px system-ui,sans-serif",H.fillText("F I U M E F R E D D O",te/2,pe-66);let k=new Image;k.onload=()=>{let ne=322*k.width/k.height;for(let re of[te/2-1215,te/2+1215])H.save(),H.shadowColor="rgba(0,0,0,.45)",H.shadowBlur=14,H.shadowOffsetY=5,H.drawImage(k,re-ne/2,(pe-322)/2,ne,322),H.restore();D.needsUpdate=!0},k.src="./logo.webp"});let j=new Yt(15,1.35,180,8),U=j.attributes.position;for(let H=0;H<U.count;H++){let te=U.getX(H),pe=U.getY(H),ye=.5-pe/1.35,k=Math.cos((te+R*0)/3*6.283);U.setZ(H,.022*Math.sin(te*5.3+ye*1.2)*(.35+ye)+.03*ye*Math.sin(te*1.7)),U.setY(H,pe-.035*(1+k)*.5*(1-ye*.4))}j.computeVertexNormals(),D.anisotropy=16;let X=new st(j,r(new wt({map:D,roughness:.72,side:Zt})));X.position.set(L,S,R),X.rotation.y=-Math.PI/2,n.add(X),E(u,.03,.03,15+.2,L-.005,S+1.35/2-.01,R),Y=[.05,1.35,15,L+.01,S,R]}for(let _ of[-9.4,9.4]){E(h,1.9,2.25,.1,_,1.12,et+.22);for(let b of[-.44,.44])E(y,.84,2.08,.06,_+b,1.06,et+.27),E(u,.62,.05,.06,_+b,1.02,et+.33);ge(.62,.26,_,2.44,et+.24,0,(b,L,S)=>{b.fillStyle="#0c8f4c",b.fillRect(0,0,L,S),b.fillStyle="#fff",b.textAlign="center",b.textBaseline="middle",b.font="800 230px system-ui,sans-serif",b.fillText("USCITA",L/2,S/2+12)},1.35)}for(let _ of[-16,-3]){E(f,.05,1.05,1.8,-Ce+.62,3.35,_),E(h,.055,.05,1.84,-Ce+.62,3.86,_),E(h,.055,.05,1.84,-Ce+.62,2.84,_);for(let L of[-.6,.6])E(u,.6,.06,.06,-Ce+.32,3.35,_+L);let b=new st(new ja(.225,.012,8,28),g);b.rotation.x=Math.PI/2,b.position.set(-Ce+.9,3.05,_),n.add(b)}{for(let R of[-.42,.42])for(let D of[-.3,.3])E(u,.03,.95,.03,-8.6+D,.55,-7.2+R),E(h,.05,.07,.05,-8.6+D,.05,-7.2+R);for(let R of[.42,1.02])for(let D of[-.42,.42])E(u,.62,.025,.025,-8.6,R,-7.2+D);for(let R of[.42,1.02])for(let D of[-.3,.3])E(u,.025,.025,.86,-8.6+D,R,-7.2);let L=[];for(let R=0;R<2;R++)for(let D=0;D<3;D++)for(let j=0;j<4;j++)L.push([-8.6-.2+D*.2+R*.03,.52+R*.19,-7.2-.31+j*.207]);let S=new kr(new fi(.103,20,14),r(new wt({map:e(256,128,(R,D,j)=>{R.fillStyle="#e8a623",R.fillRect(0,0,D,j),R.strokeStyle="#17206b",R.lineWidth=26;for(let U=0;U<4;U++)R.beginPath(),R.moveTo(U*D/4,-10),R.bezierCurveTo(U*D/4+60,j*.35,U*D/4-20,j*.65,U*D/4+40,j+10),R.stroke()}),roughness:.5})),L.length);L.forEach((R,D)=>S.setMatrixAt(D,A.compose(new I(...R),w.setFromEuler(N.set(D*1.7,D*2.3,D)).clone(),new I(1,1,1)))),S.frustumCulled=!1,n.add(S)}let se=e(256,256,(_,b)=>{for(let L=0;L<b;L+=16){let S=_.createLinearGradient(L,0,L+16,0);S.addColorStop(0,"#868c96"),S.addColorStop(.35,"#b2b8c0"),S.addColorStop(.6,"#a2a8b0"),S.addColorStop(1,"#848a94"),_.fillStyle=S,_.fillRect(L,0,16,b)}_.fillStyle="rgba(30,34,40,.45)",_.fillRect(0,0,b,3)});se.wrapS=se.wrapT=or,se.repeat.set(11,9);let q=r(new wt({map:se,color:"#aeb6c2",roughness:.8}));for(let _ of[-1,1]){let b=new st(new Yt(Ce+.4,gn),q);b.rotation.set(Math.PI/2,_*.13,0,"XYZ"),b.position.set(_*Ce/2,9.35,vi),n.add(b)}let $=_=>9.95-Math.abs(_)*.13,ce=(_,b,L,S,R,D)=>E(u,Math.hypot(L-_,S-b),D,D,(_+L)/2,(b+S)/2,R,Math.atan2(S-b,L-_));for(let _=et+2;_<=yi;_+=3.4){ce(-Ce,$(Ce),0,$(0),_,.13),ce(0,$(0),Ce,$(Ce),_,.13),ce(-Ce,7.9,Ce,7.9,_,.12);for(let b=-Ce,L=0;b<Ce-.1;b+=1.57,L++)ce(b,L%2?$(b):7.9,Math.min(Ce,b+1.57),L%2?7.9:$(Math.min(Ce,b+1.57)),_,.055);for(let b of[-6,0,6])E(h,1.1,.08,.5,b,7.55,_+1.7),E(x,.95,.02,.38,b,7.5,_+1.7)}for(let _ of[-7,-3,3,7])E(u,.09,.09,gn,_,8.6,vi);E(p,.75,.6,gn,-4.6,8.35,vi);for(let _ of[-1,1])E(h,.07,.44,.3,-8.4+_,.22,-12,0,0,!0);E(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let me=new Oi(1,1,1);for(let{mat:_,cast:b,list:L}of M.values()){let S=new kr(me,_,L.length);L.forEach((R,D)=>S.setMatrixAt(D,R)),S.receiveShadow=!0,S.castShadow=b,S.frustumCulled=!1,n.add(S)}let he=[];for(let{list:_}of M.values())he.push(..._);let C=(_,b,L,S,R,D,j=0)=>he.push(new Te().compose(new I(S,R,D),new ke().setFromEuler(new Bt(0,0,j)),new I(_,b,L)));for(let _ of Q){let b=new I().setFromMatrixPosition(_);C(.4,.05,.42,b.x-.03,b.y+.245,b.z),C(.05,.32,.42,b.x+.215,b.y+.43,b.z)}C(.6,.42,.82,-8.6,.7,-7.2),C(...Y),C(2*Ce+1,.4,gn+1,0,-.2,vi);for(let _ of[-1,1])C(Ce+.6,.3,gn+1,_*Ce/2,9.53,vi,-_*.13);i.field.value=k1(he);let T=x.color.clone(),O=v.color.clone();return{set fine(_){i.fine.value=_?1:0},set zone(_){i.zone.value=_,x.color.copy(T).multiplyScalar(1-.93*_),v.color.copy(O).multiplyScalar(1-.93*_)}}}var $m=["spike","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","room"],H1=Object.fromEntries($m.map(n=>[n,fetch(`./snd/${n}.wav?v=2`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Ge=null,Qn,Lc,Cc,Jm={},yo=!0,vd=.8,vo=null,Rc=null,xo=!1;var Ym=(n,e=.1)=>Cc?.gain.setTargetAtTime(n,Ge.currentTime,e),xi={get on(){return yo},set on(n){yo=n,Ym(n&&!xo?.1:0)},get vol(){return vd},set vol(n){vd=n,vo?.gain.setTargetAtTime(n/.8,Ge.currentTime,.03)},set zone(n){xo!==n&&(xo=n,!(!Ge||!Qn)&&(Ym(yo&&!n?.1:0,n?.5:.25),Rc.gain.setTargetAtTime(n?.55:0,Ge.currentTime,.2)))}};function Km(){try{Ge=Ge||new AudioContext,Ge.resume()}catch{return}if(Qn)return;let n=Ge.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.003,n.release.value=.14,vo=Ge.createGain(),vo.gain.value=vd/.8,n.connect(vo).connect(Ge.destination),Qn=Ge.createGain(),Qn.connect(n),Lc=Ge.createBuffer(1,Ge.sampleRate,Ge.sampleRate);let e=Lc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;{let t=Math.round(Ge.sampleRate*2.2),i=Ge.createBuffer(2,t,Ge.sampleRate);for(let a=0;a<2;a++){let s=i.getChannelData(a),o=0;for(let l=0;l<t;l++){let c=l/t;o+=(Math.random()*2-1-o)*(.55-.45*c),s[l]=o*(1-c)**3.2}}let r=Ge.createConvolver();r.buffer=i,Rc=Ge.createGain(),Rc.gain.value=xo?.55:0,Qn.connect(Rc).connect(r).connect(n)}for(let t of $m)H1[t].then(i=>i&&Ge.decodeAudioData(i.slice(0))).then(i=>{if(i&&(Jm[t]=i,t==="room")){let r=Ge.createBufferSource();Cc=Ge.createGain(),Cc.gain.value=yo&&!xo?.1:0,r.buffer=i,r.loop=!0,r.connect(Cc).connect(vo),r.start()}}).catch(()=>{})}var yr=()=>Ge&&Qn&&yo;function Ac(n,e,{rate:t=1,pan:i=0,cut:r=0}={}){let a=Jm[n];if(!a)return!1;let s=Ge.createBufferSource(),o=Ge.createGain(),l=Ge.createStereoPanner();s.buffer=a,s.playbackRate.value=t*(.96+Math.random()*.08),o.gain.value=e*(.92+Math.random()*.16),l.pan.value=i;let c=s.connect(o);if(r){let h=Ge.createBiquadFilter();h.type="lowpass",h.frequency.value=r,c=c.connect(h)}return c.connect(l).connect(Qn),s.start(),!0}function go(n,e,t,i){let r=Ge.currentTime,a=Ge.createOscillator(),s=Ge.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(Qn),a.start(r),a.stop(r+i+.05)}function Zm(n,e,t,i){let r=Ge.currentTime,a=Ge.createBufferSource(),s=Ge.createBiquadFilter(),o=Ge.createGain();a.buffer=Lc,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(Qn),a.start(r),a.stop(r+i+.1)}function W1(n){let e=Ge.currentTime,t=Ge.createBufferSource(),i=Ge.createBiquadFilter(),r=Ge.createGain();t.buffer=Lc,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(Qn),t.start(e),t.stop(e+.5)}var zn={hit(n,e,t){if(yr()){if(!t){Ac(n+"_far",n==="spike"?.62:.4);return}Ac(n,n==="spike"?.95+.35*e:n==="dig"?.85+.35*e:.7,{rate:n==="spike"?.97+.05*e:1}),n==="spike"?go(120,38,.55*e,.26):n==="dig"&&go(100,40,.45*e,.22),n!=="set"&&e>.55&&W1((e-.55)*(n==="spike"?.6:.34))}},bounce(n){yr()&&Ac("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e){yr()&&(go(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&Ac("squeak"+(1+Math.floor(Math.random()*3)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5}))},note(n,e=.07){if(!yr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Ge.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=Ge.createOscillator(),h=Ge.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(Qn),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){yr()&&(go(62,40,.3,.16),setTimeout(()=>yr()&&go(54,38,.2,.16),190))},swing(){yr()&&Zm(500,1200,.12,.12)},rush(n){yr()&&Zm(260,1500,.17,n)}};var ei={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},q1={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},Qm={A:"Attacco",E:"Alzata",D:"Difesa"},xd=6,gt={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${Qm[n]} positiva al ${e}% (min. ${t})`,v:i=>xr(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/xr(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>xr(t,"A")>=e?n0(t,"A"):0,n})},Et=[{name:"Under 17",goals:[gt.rally(6),gt.att(3),gt.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[gt.rally(12),gt.shot("roll",2,"roll shot"),gt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[gt.rally(15),gt.shot("topspin",3,"topspin"),gt.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[gt.shot("cut",3,"diagonali strette"),gt.combo("Cambio di ritmo",2),gt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[gt.zone(1),gt.combo("Repertorio completo",1),gt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[gt.hard(5,48),gt.combo("Giro perfetto",3),gt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[gt.zone(12),gt.eff(60,10),gt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[gt.combo("Contrattacco",5),gt.rally(50),gt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[gt.zone(24),gt.hard(10,56),gt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],e0=n=>n/(Et.length-1);function t0(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var xr=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),n0=(n,e)=>{let t=xr(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},yd=()=>({"#":0,"+":0,"-":0,"=":0}),_d=n=>({cat:n,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:yd(),E:yd(),D:yd()},prev:null}),Pc=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function i0(n,e){let t=Pc(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=q1[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=ei[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:ei[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=xd&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=Pc(n),i}function r0(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function a0(n){let e=["A","E","D"].reduce((c,h)=>c+xr(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:Qm[c],n:xr(n,c),h:n.tot[c]["#"],pos:xr(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/xr(n,c)):0,err:n.tot[c]["="],eff:n0(n,c)}))}}var Md=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",Ic=n=>n>=100?3:n>=30?2:n>=8?1:0,s0=[8,30,100],o0="vp-carriera",X1=()=>({cat:0,sel:0,goals:Et.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0});function l0(){let n=X1();try{let e=JSON.parse(localStorage.getItem(o0)||"null");e?n={...n,...e,goals:Et.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function Dc(n){try{localStorage.setItem(o0,JSON.stringify(n))}catch{}}function c0(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};Et[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Ic(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Ic(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<Et.length-1&&(n.cat++,n.sel=n.cat,t.promo=Et[n.cat].name),Dc(n),t}var Cn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var j1="MIA!";var h0="sites.smartlabdesign.it/mia",Me=n=>document.getElementById(n),Hi=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),ra=(n,e,t)=>Math.max(e,Math.min(t,n)),cs={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},u0={"#":"g","+":"p","-":"m","=":"e"},Sd=matchMedia("(pointer:coarse)").matches,d0='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',Y1={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},Z1=[{name:"Palestra",sub:"Pepper, senza rete",img:"palestra.webp",on:1},{name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{name:"Palaverde",sub:"Villorba, Treviso, 1983"},{name:"PalaBarton",sub:"Perugia"},{name:"PalaTrento",sub:"Trento"},{name:"Eurosuole Forum",sub:"Civitanova"},{name:"PalaDozza",sub:"Bologna, 1957"},{name:"Mandela Forum",sub:"Firenze, 1985"},{name:"Arena di Verona",sub:"Sotto le stelle",tag:"USA-URSS 1988, Europei 2023"},{name:"Beach volley",sub:"Sabbia, vento, due contro due",beach:1}],$1=[{name:"Mikasa V200W",sub:"In gioco dal 2019",img:"v200w.webp",on:1},{name:"Mikasa MVA200",sub:"Fino al 2019"},{name:"Mikasa MVL200",sub:"Anni Novanta"},{name:"Molten",sub:"Serie A 1997/98"},{name:"Bianco in cuoio",sub:"Prima del colore"}],J1=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function p0({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s}){let o=Me("aim"),l=o.getContext("2d"),c=Math.min(2,devicePixelRatio||1),h=null,u=0,d=0,p=0,m=null,y=0,f="",g=()=>{p=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),o.width=o.height=p*4*c,o.style.width=o.style.height=p*4+"px"};g(),addEventListener("resize",g);function v(k,K,ne,re,le=0){l.strokeStyle=ne;for(let[fe,xe]of le?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])l.globalAlpha=re*(fe===1?1:xe*le),l.lineWidth=K*fe,l.beginPath(),l.arc(0,0,k,0,6.2832),l.stroke();l.globalAlpha=1}let x=0;function M(k,K){l.setTransform(c,0,0,c,0,0),l.clearRect(0,0,p*4,p*4);let ne=!1,re=p*.5;if(k){ne=!0,o.style.transform=`translate(${k.x-p*2}px,${k.y-p*2}px)`,l.translate(p*2,p*2);let le=k.left,fe=Math.abs(le)<=k.win,xe=fe?1:le>0?ra(1-(le-k.win)/.34,0,1)**1.6*.75:0,Ae=!fe&&le<0,_e=(lt,Ke,Rt)=>Math.round(lt+(Ke-lt)*Rt),we=Ae?cs["-"]:`rgb(${_e(255,61,xe)},255,${_e(255,160,xe)})`,De=1+Math.max(0,le)*2.2-(le<0?Math.min(.12,-le):0);if(fe){let lt=1-Math.abs(le)/k.win*.45,Ke=l.createRadialGradient(0,0,0,0,0,re*1.7);Ke.addColorStop(0,"rgba(61,255,160,0)"),Ke.addColorStop(.4,`rgba(61,255,160,${.05*lt})`),Ke.addColorStop(.6,`rgba(61,255,160,${.38*lt})`),Ke.addColorStop(1,"rgba(61,255,160,0)"),l.fillStyle=Ke,l.beginPath(),l.arc(0,0,re*1.7,0,6.2832),l.fill()}v(re,fe?5:2,fe?cs["#"]:"#fff",fe?1:.62,fe?1:.35),l.strokeStyle=fe?cs["#"]:"#fff",l.lineWidth=fe?6:3,l.lineCap="round";let ut=fe?re*1.17:re*1.3-re*.1*xe;l.globalAlpha=fe?1:.35+.5*xe;for(let lt=0;lt<4;lt++){let Ke=lt*1.5708+.7854;l.beginPath(),l.arc(0,0,ut,Ke-.2,Ke+.2),l.stroke()}l.globalAlpha=1,(De>1.01||Ae)&&v(re*De,2.5+4*xe,we,ra((.8-le)*5,0,1),.5+.5*xe),fe&&(ne="go")}if(m){m.t+=K;let le=m.t/.42;le>=1?m=null:k||(o.style.transform=`translate(${m.x-p*2}px,${m.y-p*2}px)`,l.translate(p*2,p*2),ne=!0,v(re*(1+.75*(1-(1-le)**3)),7*(1-le)+1,m.c,(1-le)**1.5,m.g))}o.style.opacity=ne?1:0,x+=((ne==="go"?1:0)-x)*(1-Math.exp(-K*(ne==="go"?40:7))),Me("edge").style.opacity=x*.85,document.body.classList.toggle("now",ne==="go"),u!==d&&(u+=(d-u)*(1-Math.exp(-K*11)),Math.abs(d-u)<3&&(u=d),Me("pts").textContent=Hi(u)),y>0&&(y-=K)<=0&&Me("judge").classList.remove("on")}let A=(k,K)=>{k.classList.remove(K),k.offsetWidth,k.classList.add(K)};function w(){let k=Pc(h);Me("mult").textContent="\xD7"+k,Me("mult").className=k>1?"up":"",Me("rally").textContent=h.rally,Me("left").innerHTML=[0,1,2].map(le=>`<i class="${le<h.balls?"":"off"}">${d0}</i>`).join(""),Me("left").setAttribute("aria-label",`Palloni rimasti: ${h.balls}`),Me("flow").style.setProperty("--k",h.zone?1:Math.min(1,h.hash/xd));let K=Et[h.cat].goals,ne=K.findIndex((le,fe)=>!n.goals[h.cat][fe]&&le.v(h)<le.n),re=K[ne];Me("goal").hidden=!re,re&&(Me("gname").textContent=re.t,Me("gbar").style.transform=`scaleX(${ra(re.v(h)/re.n,0,1)})`)}function N(k){let K=Me("strip"),ne=document.createElement("b");for(ne.className=u0[k[1]]+" in",ne.textContent=k,K.append(ne);K.children.length>(innerWidth<600?8:14);)K.firstChild.remove()}let E=[],F={play(k){pe(),h=k,u=d=0,Me("pts").textContent="0",Me("strip").innerHTML="",Me("rcat").textContent=Et[k.cat].name,E=Et[k.cat].goals.map((K,ne)=>!!n.goals[k.cat][ne]),document.body.className="play"+(Sd&&n.runs<3?" guide":""),F.clear(),w()},cue(k,K=""){f!==k+K&&(f=k+K,Me("act").innerHTML=k?`${k}${K?` <span>${K}</span>`:""}`:"")},clear(){Me("judge").classList.remove("on"),y=0},say(k,K,ne,re=1.15){let le=Me("judge");le.style.setProperty("--c",cs[k]||"#fff"),le.innerHTML=`<strong>${K}</strong><small>${ne}</small>`,A(le,"on"),y=re},touch(k,K,ne){ne.skill==="A"&&document.body.classList.remove("guide"),w(),N(ne.skill+ne.grade),d=k.pts,A(Me("pts"),"hit");let re=ne.skill==="A"?ei[ne.shot].name:{E:"Alzata",D:"Difesa"}[ne.skill],le=ne.clean?"pulita":ne.grade==="#"?"perfetta":ne.grade==="+"?ne.early?"in anticipo":"in ritardo":ne.early?"troppo presto":"troppo tardi",fe=K.zoneOn?"In trance":K.tags.at(-1);F.say(ne.grade,fe&&!K.zoneOn?fe:`${re} ${ne.grade}`,`+${Hi(K.pts)}${ne.kmh?` \xB7 ${ne.kmh} km/h`:""}${K.same&&!fe?" \xB7 colpo gi\xE0 letto":ne.grade==="#"?ne.clean?" \xB7 palla pulita":"":` \xB7 ${le}`}`,fe?1.6:1.1),m={t:0,x:parseFloat(F.x||innerWidth/2),y:parseFloat(F.y||innerHeight/2),c:cs[ne.grade],g:ne.grade==="#"?1:.4},K.zoneOn&&(Me("zt").textContent="In trance",A(Me("zt"),"on")),document.body.classList.toggle("zone",!!k.zone),Et[k.cat].goals.forEach((xe,Ae)=>{!E[Ae]&&xe.v(k)>=xe.n&&!xe.t.includes("%")&&(E[Ae]=!0,Me("toast").innerHTML=`<b>Obiettivo centrato</b> ${xe.t}`,A(Me("toast"),"on"))})},miss(k){F.say("=",k,"")},ground(k){w(),document.body.classList.remove("zone");let K=k.code.at(-1);N(K),F.say("=",Me("judge").querySelector("strong")?.textContent||"Palla a terra",k.balls?`Palla a terra \xB7 ${k.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},at(k,K){F.x=k,F.y=K},marker:M,stick(k,K){let ne=Me("stick");if(ne.style.opacity=k?1:0,!k)return;ne.style.transform=`translate(${k[0]}px,${k[1]}px)`;let re=K[0]-k[0],le=K[1]-k[1],fe=Math.max(1,Math.hypot(re,le)/44);ne.firstElementChild.style.transform=`translate(${re/fe}px,${le/fe}px)`},end(k,K){G(k,K)},ready(){Me("go").disabled=!1,Me("go").textContent="Scendi in campo",F.intro()},fail(k){pe(),Me("go").textContent=k},menu(k){document.body.className="menu",Me("resume").hidden=!k,Me("go").classList.toggle("ghost",k),Me("go").textContent=k?"Ricomincia":"Scendi in campo",Y(),k||R()}},z=null;function G(k,K){let ne=a0(k);z={r:k,R:ne},document.body.className="end";let re=n.bestRally-k.bestRally,le=Et[k.cat].goals.map((xe,Ae)=>({g:xe,i:Ae,ok:n.goals[k.cat][Ae],v:xe.v(k)})),fe=le.filter(xe=>!xe.ok).sort((xe,Ae)=>Ae.v/Ae.g.n-xe.v/xe.g.n)[0];Me("ehead").innerHTML=K.promo?`Promosso in ${K.promo}`:Md(ne.vote),Me("ehead").className=K.promo?"promo":"",Me("evote").textContent=String(ne.vote).replace(".",","),Me("ecat").textContent=Et[k.cat].name,Me("epts").innerHTML=`<b>${Hi(k.pts)}</b> punti${K.record?" <em>record</em>":""}`,Me("erally").innerHTML=`<b>${k.bestRally}</b> tocchi di fila${K.rallyRecord?" <em>record</em>":""}`,Me("etop").innerHTML=`<b>${k.top}</b> km/h`,Me("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+ne.rows.map(xe=>`<tr><th>${xe.name}</th><td>${xe.n}</td><td class="g">${xe.h}</td><td>${xe.err}</td><td>${xe.pos}</td><td>${xe.eff}</td></tr>`).join(""),Me("ecode").innerHTML=k.code.slice(-36).map(xe=>`<b class="${u0[xe[1]]}">${xe}</b>`).join(""),Me("egoals").innerHTML=le.map(xe=>`<li class="${xe.ok?"ok":""}"><span>${xe.g.t}</span><i>${xe.ok?"fatto":`${Hi(Math.min(xe.v,xe.g.n))} su ${Hi(xe.g.n)}`}</i></li>`).join(""),Me("enext").textContent=K.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":K.stars.length?`${ei[K.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:re>0&&re<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${re===1?"un tocco":re+" tocchi"}.`:fe?`Per salire di categoria manca: ${fe.g.t}.`:"",Me("ecard").hidden=!0,Me("share").textContent="Condividi il tabellino"}let V=()=>{let{r:k,R:K}=z;return`${j1} ${Et[k.cat].name}, voto ${String(K.vote).replace(".",",")}
${Hi(k.pts)} punti, scambio di ${k.bestRally} tocchi
${k.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${h0}/`};function ee(){let{r:k,R:K}=z,ne=document.createElement("canvas");ne.width=1080,ne.height=1350;let re=ne.getContext("2d"),le="italic 900 ",fe='"Sofia Extra",sans-serif',xe='"Sofia Text",sans-serif',Ae=re.createLinearGradient(0,0,500,1350);Ae.addColorStop(0,"#23184f"),Ae.addColorStop(.45,"#0d0c18"),Ae.addColorStop(1,"#07080c"),re.fillStyle=Ae,re.fillRect(0,0,1080,1350);let _e=re.createRadialGradient(860,240,0,860,240,560);_e.addColorStop(0,"#6d4cff88"),_e.addColorStop(1,"#6d4cff00"),re.fillStyle=_e,re.fillRect(0,0,1080,900);let we=(ut,lt,Ke,Rt,Qt="#fff",B="left")=>{re.font=Rt,re.fillStyle=Qt,re.textAlign=B,re.fillText(ut,lt,Ke)};re.save(),re.translate(66,62),re.scale(.352,.352),re.translate(-Cn.box[0],-Cn.box[1]),re.fillStyle="#fff",re.fill(new Path2D(Cn.word),"evenodd"),re.fillStyle="#3dffa0",re.fill(new Path2D(Cn.mark+Cn.ball)),re.restore(),we(Et[k.cat].name,1008,398,"700 42px "+xe,"#b9a8ff","right"),we(String(K.vote).replace(".",","),1008,250,le+"270px "+fe,"#3dffa0","right"),we(Md(K.vote),1008,340,"700 42px "+xe,"#fff","right"),we(Hi(k.pts),72,520,le+"190px "+fe),we(`punti \xB7 scambio di ${k.bestRally} tocchi \xB7 ${k.top} km/h`,76,578,"700 42px "+xe,"#d9d6ea");let De=690;["Tot","#","Err","Pos%","Eff%"].forEach((ut,lt)=>we(ut,482+lt*127,De,"700 36px "+xe,"#a9a4c4","right"));for(let ut of K.rows)De+=86,re.fillStyle="#ffffff14",re.fillRect(72,De-62,936,74),we(ut.name,92,De-10,"700 46px "+xe),[ut.n,ut.h,ut.err,ut.pos,ut.eff].forEach((lt,Ke)=>we(String(lt),482+Ke*127,De-8,le+"60px "+fe,Ke===1?"#3dffa0":"#fff","right"));return De=1040,k.code.slice(-24).forEach((ut,lt)=>we(ut,72+lt%12*79,De+Math.floor(lt/12)*78,le+"58px "+fe,cs[ut[1]])),we("La prossima \xE8 tua?",72,1242,le+"84px "+fe),we(h0,76,1300,"700 38px "+xe,"#b9a8ff"),ne}Me("share").onclick=async()=>{let k=ee(),K=await new Promise(le=>k.toBlob(le,"image/png")),ne=new File([K],"tabellino.png",{type:"image/png"});if(Sd&&navigator.canShare?.({files:[ne]}))try{await navigator.share({files:[ne],text:V()});return}catch(le){if(le.name==="AbortError")return}let re=!1;try{await navigator.clipboard.writeText(V()),re=!0}catch{}Me("ecard").src=k.toDataURL("image/png"),Me("ecard").hidden=!1,Me("share").textContent=re?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",Me("ecard").scrollIntoView({block:"center",behavior:"smooth"})},Me("again").onclick=e,Me("tomenu").onclick=()=>F.menu(!1);let W=n.sel;function J(){let k=Et[W],K=W<=n.cat;Me("cgoals").innerHTML=k.goals.map((ne,re)=>`<li class="${n.goals[W][re]?"ok":""}">${ne.t}</li>`).join(""),Me("cnote").textContent=K?W===n.cat?W<Et.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${Et[W+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${Et[W-1].name}.`}function Y(){W=n.sel,Me("cats").innerHTML=Et.map((ne,re)=>`<button data-c="${re}" aria-pressed="${re===W}" class="${re>n.cat?"lk":re<n.cat?"dn":""}">${ne.name}</button>`).join(""),J(),Me("cats").querySelectorAll("button").forEach(ne=>ne.onclick=()=>{W=+ne.dataset.c,W<=n.cat&&(n.sel=W,s()),Me("cats").querySelectorAll("button").forEach(re=>re.setAttribute("aria-pressed",re===ne)),J()});let k=Me("cats").querySelector("[aria-pressed=true]");k&&(Me("cats").scrollLeft=k.offsetLeft-Me("cats").clientWidth/2+k.offsetWidth/2);let K=(ne,re)=>`<div class="card ${re}${ne.on?" on":""}">${ne.img?`<img src="${ne.img}" alt="">`:re==="sc"?J1(ne.beach):`<span class="ph">${d0}</span>`}<div><b>${ne.name}</b><small>${ne.sub}${ne.tag?`<br>${ne.tag}`:""}</small></div>${ne.on?"":"<em>In arrivo</em>"}</div>`;Me("scenes").innerHTML=Z1.map(ne=>K(ne,"sc")).join(""),Me("balls").innerHTML=$1.map(ne=>K(ne,"bl")).join(""),Me("shots").innerHTML=Object.entries(ei).map(([ne,re])=>{let le=n.shots[ne]||0,fe=Ic(le),xe=s0[Math.min(2,fe)],Ae=fe>=3?1:le/xe;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Y1[ne]}"/></svg><div><b>${re.name}</b><small>${Sd?re.how:re.key}</small><span class="st" style="--p:${Ae}">${fe>=3?`${le} #, padronanza completa`:`${le} su ${xe} #`}<i>${"\u2605".repeat(fe)}${"\u2606".repeat(3-fe)}</i></span></div></div>`}).join(""),Me("tot").innerHTML=n.runs?`Record <b>${Hi(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${Hi(n.total)}</b>`:""}Me("go").onclick=e,Me("resume").onclick=t,Me("esc").onclick=i,Me("vol").value=n.vol,Me("vol").oninput=k=>r(+k.target.value);for(let[k,K]of Object.entries(a))Me(k).onclick=ne=>{ne.currentTarget.textContent=K()};let[Q,ae]=Cn.c;Me("logo").innerHTML=`<svg viewBox="${Cn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${Cn.word}"/><g clip-path="url(#lc)"><path d="${Cn.cut}"/></g><path d="${Cn.leg}"/></g><path class="x" d="${Cn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${Cn.ball}"/></svg>`;let ge=Me("logo"),se=ge.querySelector(".w"),q=ge.querySelector("rect"),$=se.children[1],ce=se.children[2],me=ge.querySelector(".x"),he=ge.querySelector("circle"),C=ge.querySelector(".b"),T=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[Q,ae]],O=.72,_=k=>{let K=ra(k,0,.99999)*(T.length-1),ne=Math.floor(K),re=K-ne,le=fe=>T[ra(fe,0,T.length-1)];return[0,1].map(fe=>{let xe=le(ne-1)[fe],Ae=le(ne)[fe],_e=le(ne+1)[fe],we=le(ne+2)[fe];return .5*(2*Ae+(_e-xe)*re+(2*xe-5*Ae+4*_e-we)*re*re+(3*Ae-xe-3*_e+we)*re*re*re)})};function b(k){let K=k<O,ne=ra(k/O,0,1),re=1/(1+11*(1-ne)),le=((re-1/12)/(11/12))**.62,[fe,xe]=K?_(le):[Q,ae],Ae=k-O,_e=(Rt,Qt)=>K?0:Math.exp(-Ae*Qt)*Math.sin(Ae*Rt),we=58*_e(19,5.6),De=K?0:.15*Math.exp(-Ae*7)*Math.cos(Ae*19),ut=_e(23,6.5);C.setAttribute("transform",`translate(${fe+.31*we} ${xe+.95*we}) rotate(70) scale(${re*(1-De)} ${re*(1+De*.7)}) rotate(${-70+(K?-560*(1-le):0)}) translate(${-Q} ${-ae})`),he.setAttribute("transform",`translate(${fe} ${xe}) scale(${re})`),he.style.display=K?"":"none",ce.style.display=K?"":"none",q.setAttribute("x",K?fe:1600),$.style.display=K?"":"none",se.setAttribute("transform",`translate(${22*ut} ${15*ut})`);let lt=ra(Ae/.13,0,1),Ke=(1-lt)**2;return me.style.opacity=K?0:Math.min(1,lt*4),me.setAttribute("transform",`translate(${70*Ke+.31*we*.35} ${-250*Ke+.95*we*.35})`),k<O+1.15}let L=matchMedia("(prefers-reduced-motion: reduce)").matches,S=0;function R(k=.26){let K=++S;return new Promise(ne=>{if(L){b(9),ne();return}let re=-k,le=0;b(0);let fe=xe=>{if(K!==S){ne();return}re+=le?Math.min(1/30,(xe-le)/1e3):0,le=xe,b(Math.max(0,re))?requestAnimationFrame(fe):(b(9),ne())};requestAnimationFrame(fe)})}let D=Me("intro"),j=D.firstElementChild,U=ge.firstElementChild,X=!0;j.append(U),b(0),F.busy=!1;let H=()=>new Promise(requestAnimationFrame),te=k=>new Promise(K=>setTimeout(K,k));function pe(){X&&(X=!1,F.busy=!1,S++,b(9),ge.append(U),D.remove())}F.intro=async()=>{let k=0,K=performance.now(),ne=K;for(;k<4&&K-ne<4e3;){let fe=await H();k=fe-K<70?k+1:0,K=fe}if(!X||(D.classList.add("on"),F.busy=!0,await R(.35),!X)||(await te(L?500:380),!X))return;let re=j.getBoundingClientRect(),le=ge.getBoundingClientRect();D.classList.add("up"),L||await j.animate([{transform:"none"},{transform:`translate(${le.left-re.left}px,${le.top-re.top}px) scale(${le.width/re.width})`}],{duration:620,easing:"cubic-bezier(.7,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),pe()};for(let k of["pointerdown","keydown"])addEventListener(k,K=>{X&&D.classList.contains("on")&&(K.stopImmediatePropagation(),K.preventDefault(),pe())},!0);let ye=0;Me("logo").addEventListener("pointerdown",()=>{ye=setTimeout(()=>{n.cat=Et.length-1,s(),Y()},3e3)});for(let k of["pointerup","pointerleave","pointercancel"])Me("logo").addEventListener(k,()=>clearTimeout(ye));return F.logoAt=b,Y(),F}var K1=n=>document.getElementById(n),Ve=(n=0,e=0,t=0)=>new I(n,e,t),Jc=9.81,Ro=1.78,Q1=1.66,Gn=7.5,In=new Mc({antialias:!0,powerPreference:"high-performance"});In.outputColorSpace=Nt;In.toneMapping=ic;In.toneMappingExposure=1.05;In.shadowMap.enabled=!0;In.shadowMap.type=Zl;document.body.prepend(In.domElement);var Ct=new hr;Ct.background=new Ie("#3a4048");Ct.fog=new Bs("#a9a59c",20,90);var Dt=new Ot(70,1,.03,70);Dt.position.set(0,Q1,0);Dt.rotation.order="YXZ";Ct.add(Dt);var ri=!0,Je=Xm(In,Ct,Dt),Bo=()=>Je.resize(ri),I0=n=>Je.render(n);addEventListener("resize",Bo);Bo();var Kc=n=>(n.layers.enable(1),Ct.add(n),n);function jd(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new ks(r);return i&&(a.colorSpace=Nt),a.anisotropy=8,a}var f0=7,Xi=()=>(f0=f0*16807%2147483647)/2147483647;{let n=new hr;n.background=new Ie("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new st(new Yt(a,s),new Tn({color:new Ie(l).multiplyScalar(o),side:Zt}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),Ct.environment=new ta(In).fromScene(n,.03).texture,Ct.environmentIntensity=.62}Kc(new eo("#dfe8ff","#6b4a30",.75));var oi=new Xr("#fff3e2",2.3);oi.position.set(-3.5,9,-1);oi.target.position.set(0,0,-3.6);oi.castShadow=!0;oi.shadow.mapSize.set(2048,2048);oi.shadow.bias=-4e-4;oi.shadow.normalBias=.02;Object.assign(oi.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});oi.shadow.radius=4;Kc(oi);Ct.add(oi.target);var D0=new Xr("#ffdcae",1.5);D0.position.set(-9,8,-10);Kc(D0);var Qc=new Xr("#fff4e6",1.25);Qc.position.set(2,4,6);Qc.target.position.set(0,1,-6);Kc(Qc);Ct.add(Qc.target);var U0=jm(Ct,jd,Xi);{let n=new Ga(256,{type:fn}),e=new Va(.1,60,n);e.position.set(0,1.7,-3.5),Ct.add(e),e.update(In,Ct),Ct.remove(e),Ct.environment=new ta(In).fromCubemap(n.texture).texture,Ct.environmentIntensity=1.25,n.dispose()}var N0=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},nn=.105,Re=new st(new fi(nn,24,16),new wt({color:"#e8a623",roughness:.46}));async function ey(){let n=await fetch("./ball.bin").then(u=>{if(!u.ok)throw new Error("pallone");return u.arrayBuffer()}),e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,r=(u,d)=>new d(n.slice(i+t[u][0],i+t[u][0]+t[u][1])),a=async(u,d)=>{let p=new Xt(await createImageBitmap(new Blob([r(u,Uint8Array)],{type:"image/webp"})));return p.flipY=!1,p.anisotropy=8,d&&(p.colorSpace=Nt),p.needsUpdate=!0,p},[s,o,l]=await Promise.all([a("map",!0),a("nrm"),a("rgh")]),c=new ct;c.setAttribute("position",new it(r("pos",Float32Array),3)),c.setAttribute("normal",new it(r("nor",Float32Array),3)),c.setAttribute("uv",new it(r("uv",Float32Array),2)),c.setIndex(new it(r("idx",Uint16Array),1)),Re.geometry=c,Re.material=N0(new wt({map:s,normalMap:o,roughnessMap:l,normalScale:new de(1.5,-1.5),roughness:1,envMapIntensity:1}));let h=new ct;h.setAttribute("position",new it(r("gp",Float32Array),3)),h.setAttribute("color",new it(r("gc",Float32Array),3)),h.setIndex(new it(r("gi",Uint16Array),1)),h.computeVertexNormals();for(let u of Nd)u.geometry=h,u.material.map=null,u.material.color.set("#fff"),u.material.vertexColors=!0,u.material.roughness=.6,u.material.needsUpdate=!0}Re.castShadow=!0;Ct.add(Re);var wr={v:0,dir:Ve(0,0,1)},m0=new Te,bd=new Te,g0=new ke;Re.matrixAutoUpdate=!1;function F0(){if(Re.updateMatrix(),wr.v>.004){g0.setFromUnitVectors(Ve(0,0,1),wr.dir);let n=wr.v;bd.makeRotationFromQuaternion(g0),m0.makeScale(1+n*.45,1+n*.45,1-n).premultiply(bd).multiply(bd.clone().invert());let e=Re.position.clone();Re.matrix.setPosition(0,0,0).premultiply(m0).setPosition(e.x,e.y,e.z)}}var ty=new fi(nn,22,14),Nd=Array.from({length:16},(n,e)=>{let t=new st(ty,Re.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,Ct.add(t),t}),zc=Ve();function ny(n){let e=ri&&n>9.5&&$e==="play"&&Ht<=0&&Ln<=0;Nd.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/Nd.length;t.position.copy(Re.position).addScaledVector(zc,-r*Math.min(.046-.016*br,mt)),t.quaternion.copy(Re.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*br)*Math.min(1,(n-9.5)/3)})}var jc=new st(new Yt(.5,.5),new Tn({map:jd(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));jc.rotation.x=-Math.PI/2;Ct.add(jc);var Lo=new wn;Lo.position.set(0,0,-Gn);Ct.add(Lo);var At=null,pt=null,Po=new wn;Po.rotation.y=Math.PI;Ct.add(Po);async function iy(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new qr,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=2").then(Go),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=Nt,l.anisotropy=8;At=new fo(Lo,t,Ro),Lo.updateMatrixWorld(!0),pt=new fo(Po,t,Ro,{lu:ha,lf:Yc,half:.18}),Po.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new wt({map:r,roughness:.62}),"skin"),s(new wt({map:a,roughness:.82,side:Zt}),"cloth"),s(new wt({map:a,roughness:.76,side:Zt}),"cloth"),new wt({color:"#ecebe6",roughness:.5}),new wt({color:"#131c3c",roughness:.9})];o.forEach(N0),t.groups.forEach((l,c)=>{let h=new ct,u=l.count,d=(A,w)=>new it(new Float32Array(i,l[A],u*w),w);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new it(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new it(new Uint32Array(i,l.idx,l.ni),1));let p=new Bi(h,o[c]);p.bind(At.skeleton,new Te),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,At.root.add(p);let m=new Uint8Array(i,l.si,u*4),y=l.ni?new Uint32Array(i,l.idx,l.ni):null,f=y?l.ni:u,g=[],v=A=>{let w=m[A*4];return w>=3&&w<=13};for(let A=0;A<f;A+=3){let w=y?y[A]:A,N=y?y[A+1]:A+1,E=y?y[A+2]:A+2;!v(w)&&!v(N)&&!v(E)&&g.push(w,N,E)}let x=h.clone();x.setIndex(g);let M=new Bi(x,o[c]);M.bind(pt.skeleton,new Te),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,pt.root.add(M),M.material=o[c].clone(),M.material.colorWrite=M.material.depthWrite=!1})}var Yd=new wn;Ct.add(Yd);var v0=Ve(0,1,0),ry=Ve(1,0,0),ha=.296,Yc=.258,Uc=new ke,Io=[];function ay(n){let i=.636-(ha+Yc),r=s=>s>=.636?s-i:s>=.334?ha+(s-.334)*Yc/(.636-.334):s*ha/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function sy(){let n=ay(await Om(new URL("./arm/",location.href).href)),e=jd(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=Xi()*i,o=r*(.25+Xi()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+Xi()*.7})`,t.lineWidth=1+Xi()*3.2;let c=l*2.1-26,h=50+Xi()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${Xi()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(Xi()*i,Xi()*r,1,3)},!0);for(let t of[-1,1]){let i=new jt,r=new jt,a=new jt;i.add(r),r.position.y=ha,r.add(a),a.position.y=Yc;let s={vmA:{value:new de},vmP:{value:new I(1,.5,1)},vmR:{value:new Pe},vmE:{value:Ve()},vmS:{value:Ve()},vmC:{value:.72}},o=Je.viewmodel(km(n),s),l=new Bi(zm(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,Yd.add(l),l.add(i);let c=Bm(a),h=Vm(n,t,i,r,a,l,c),u=oy(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,v])=>new de(v,g)),p=new Gr(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let v=m.getX(g),x=m.getY(g),M=m.getZ(g),A=Math.atan2(M,v),w=1+.03*Math.sin(5*A+x*38)*vt(x,-.03,.12)+.018*Math.sin(9*A-x*60)*vt(x,-.02,.1);m.setXYZ(g,v*w,x,M*w*.96)}p.computeVertexNormals();let y=Je.viewmodel(new wt({map:e,roughness:.82,side:Zt}),s,!0),f=new st(p,y);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),Io.push({sign:t,clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,y],shoulder:Ve(),elbow:Ve(),wrist:Ve(),tip:Ve()})}Je.rig=Io}function vt(n,e,t){return xt.smoothstep(n,e,t)}function oy(n,e,t){let i=n.skeleton,r=i.bones.length,a=new jt,s=[0,1,2].map(()=>new jt);a.position.y=ha,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],y=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let E=0;E<4;E++)d.getComponent(f,E)===1&&d.setComponent(f,E,r+3);continue}let v=(g-ha)/.085,x=vt(-v,0,1),M=vt(v,0,1),A=0;for(;A<2&&g>m[A+1];)A++;let w=vt(g,m[A],m[A+1]),N=[[0,x],[r,1-x-M],[y[A],M*(1-w)],[y[A+1],M*w]];d.setXYZW(f,...N.map(E=>E[0])),p.setXYZW(f,...N.map(E=>E[1]))}return n.bind(new pi(l,c),new Te),{mid:a,tw:s}}var eh=new st(new fi(.115,20,14),new Tn({colorWrite:!1,depthWrite:!1}));eh.castShadow=!0;eh.scale.set(.85,1.15,1);Ct.add(eh);var Co=0,_i=Ve(),Pn=n=>n.set(-n.x,n.y,-n.z);function ly(n,e){let t=new Bt().setFromQuaternion(n.W[2],"YXZ");return Pn(e.set(0,(.094-.034*Co)*Ro,(.07+.034*Co)*Ro).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var hs=Ve(),_o=Ve(),Mo=Ve(),Nc=Ve(),y0=Ve(),So=Ve(),_r=Ve(),Wi=Ve(),bo=new ke,x0=new ke,_0=new Te,Td=new ke,Fc=new ke,cy=Ve();function hy(){let n=pt.side.L.arm,e=pt.side.R.arm;for(let t of Io){let i=t.sign<0?n:e;Mo.copy(i.shoulder),hs.copy(i.elbow),_o.copy(i.wrist),i.jolt&&(hs.y+=i.jolt*.55,_o.y+=i.jolt),Pn(Mo),Pn(hs),Pn(_o),t.shoulder.copy(Mo),t.elbow.copy(hs),t.wrist.copy(_o),t.tip.copy(i.wrist).addScaledVector(i.g,.15),Pn(t.tip),_r.copy(i.g),Wi.copy(i.n).negate(),Pn(_r),Pn(Wi),Wi.addScaledVector(_r,-Wi.dot(_r)).normalize(),So.crossVectors(_r,Wi),bo.setFromRotationMatrix(_0.makeBasis(So,_r,Wi)),Nc.subVectors(_o,hs).normalize(),y0.subVectors(hs,Mo).normalize(),_r.copy(v0).applyQuaternion(bo),x0.setFromUnitVectors(_r,Nc).multiply(bo),t.arc.update(Nc,bo),Wi.copy(i.h),Pn(Wi);let r=(s,o)=>(So.crossVectors(Wi,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(_0.makeBasis(So,s,cy.crossVectors(So,s))));r(y0,Td),r(Nc,Fc),t.clavicle.position.copy(Mo),t.clavicle.quaternion.copy(Td),t.hinge.quaternion.copy(Td).invert().multiply(Fc),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),Uc.copy(Fc).invert().multiply(x0);let a=2*Math.atan2(Uc.y,Uc.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(v0,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Fc).invert().multiply(bo);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(Uc.setFromAxisAngle(ry,-o*(c?1:.55))))}}}var rt=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],Fd=1,Od=0,kc=.07,$e="menu",tt=0,mt=0,ot=1.5,ti=Ve(),vn=Ve(),Jt=Ve(),tn=!1,fs=0,O0=0;var Do=0,la=0,sa=0,uy=0,wd=0,Ed=0,Ht=0,kn=0,ni=0,ii=0,Mi=0,Ln=0,Eo=0,Bd=0,da=0,B0=0,Vc=0,zd=0,aa=9,z0=Ve(),k0=Ve(),Sr=null,ji=null,kd=0,Gt={act:"set",t:9,id:"h0"},ht={act:"dig",t:9,id:"m0"},Gc=()=>pt.mover,Zi=l0(),Wt=_d(Zi.sel),ca="drive",Si="drive",Zd=1,Uo=1,br=0,Vd=0,ps=null,Zc=null,Er=!1,bi=Ve(0,-Jc,0),$d=()=>e0(Wt.cat),dy=()=>xt.lerp(1.3,.72,$d()),Gd=()=>Math.min(1,Wt.rally/45),No=(n,e)=>e?(n==="set"?.2:.13)*xt.lerp(1,.78,Math.max($d(),Gd()*.7))*(1-.38*Math.min(1,Wt.rally/80)):(n==="set"?.078:.058)*dy()*(1-.28*Gd());function Jd(n,e){n.act=e,n.t=0,n.id="c"+ ++kd,fy(n===ht?"me":"him")}var Fo=(n,e)=>n+Math.random()*(e-n),Vn=xt.clamp,py={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},V0={me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},Yi={me:[0,0],him:[0,0]},ai=[0,0],Hc=9;function fy(n){let[e,t,i]=V0[n],r=Yi[n];if(!(n==="me"&&Hc<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=Fo(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var $c=()=>{let n=Math.max(3,Gn-ni-Mi);At.faceT=Math.atan2(-ii-kn,n),pt.faceT=Math.atan2(-kn-ii,n)};function my(n){Hc+=n;let e=$e==="play"&&rt[tt].who==="me",t=$e==="play"&&rt[tt].who==="him",i=1-Math.exp(-n*4.5);if(ai[0]||ai[1]){Hc=0;let[r,a,s]=V0.me,o=Yi.me;o[0]=Vn(o[0]-ai[0]*2.1*n,-r,r),o[1]=Vn(o[1]+ai[1]*2.1*n,a,s)}!e&&(ht.t>.28||Hc<.1)&&(ii+=(Yi.me[0]-ii)*i,Mi+=(Yi.me[1]-Mi)*i),!t&&Gt.t>.28&&$e==="play"&&(kn+=(Yi.him[0]-kn)*i,ni+=(Yi.him[1]-ni)*i),$c()}function Oc(n,e,t,i){let[r,a,s]=py[n];return[e+Fo(-r,r)*i,t+Fo(a,s)*i]}function G0(n,e,t=1){tt=n,mt=0,tn=!1,pn=null;let i=rt[n],r=Math.min(1,fs/18),a=.7+.3*r;ot=xt.lerp(i.T,i.min,r)*t,ti.copy(e);let s=i.act==="dig"?i.who==="him"?ca:Si:null,o=s&&ei[s],l=s==="cut"?i.who==="him"?Zd:Uo:0;i.who==="me"?(o&&(Mi=Vn(Mi+o.near,-1.6,1.7),ii=Vn(ii+l*.62,-2.2,2.2)),[ii,Mi]=i.act==="dig"?Oc("dig",ii,Mi,a):Oc(i.act,...Yi.me,a),$c(),ji={act:i.act,p:pt.predict(i.act,ii,Mi,nn),r:nn},vn.copy(Pn(ji.p.clone()))):([kn,ni]=i.act==="dig"?Oc("dig",kn,ni,a):Oc(i.act,...Yi.him,a),o&&(kn=Vn(kn+(l?l*.95:Do*.55),-2.4,2.4),ni=Vn(ni+o.near,-1.8,1.8),Do=0),$c(),vn.copy(At.predict(i.act,kn,ni,nn)),Sr={act:i.act,p:vn.clone(),r:nn},vn.z-=Gn),i.act==="dig"&&(ot*=Vn(Math.hypot(vn.x-ti.x,vn.z-ti.z)/6.4,.85,1.3)*(i.who==="me"?xt.lerp(1.12,.84,$d())*(1-.1*Gd()):1)/(o.speed||1)),i.act==="dig"&&i.who==="him"&&Od&&(ot=Math.hypot(vn.x-ti.x,vn.z-ti.z)/(Od*(o.speed||1))),o?.time&&(ot=o.time*Fo(.96,1.06)),bi.set(0,-Jc,0),o?(bi.y*=1+o.dip,bi.x=l*o.side,qc=o.spin,Ao.set(-Math.sign(ti.z-vn.z||1),0,0),l&&Ao.set(Ao.x*.55,-l*Math.sign(ti.z-vn.z||1),0).normalize()):Ao.set(1,.2,0).normalize(),Jt.copy(vn).sub(ti).divideScalar(ot).addScaledVector(bi,-.5*ot),B0=da,da=Math.round(Jt.length()*3.6),i.who==="me"&&i.act==="dig"&&!o.time&&zn.rush(ot),i.who==="him"&&i.act==="spike"&&(Si=t0(Et[Wt.cat].pool),Uo=Math.random()<.5?-1:1),Ft.cue(i.who==="me"?i.label:"",i.who==="me"&&o&&Si!=="drive"&&Wt.cat<4?ei[Si].name:"")}function M0(n){let e=ot-mt+(Ht>0?Ht:0),t=tt;for(;rt[t].who!==n;)t=(t+1)%6,e+=xt.lerp(rt[t].T,rt[t].min,Math.min(1,fs/18));return[rt[t].act,e]}function H0(n,e,t){if(n!=="set"){G0((tt+1)%6,Re.position.clone(),t),wr.v=n==="spike"?.24:.13,wr.dir.copy(Jt).normalize();return}Ht=kc,Fd=t,z0.copy(Re.position),k0.copy(Re.position).add(Ve(0,.085,e==="me"?-.045:.045))}function gy(n,e){return e.copy(ti).addScaledVector(Jt,n).addScaledVector(bi,.5*n*n)}function vy(){fs=0,Wt=_d(Zi.sel),Ft.play(Wt),ii=Mi=0,$e="dead",sa=.45,W0()}var oa=Ve();function W0(){tt=5,mt=0,ot=1,Ht=0,tn=!1,[kn,ni]=Yi.him,$c(),Sr={act:"set",p:At.predict("set",kn,ni,nn),r:nn},oa.copy(Sr.p),oa.z-=Gn,At.mover.cut(Gt.act,Gt.t,"set",1),Ft.cue("")}var yy=.8,pn=null,Oo=!1,ua=0,Tr=0,Kd=()=>{if($e==="play"&&rt[tt].who==="me"&&rt[tt].act!=="spike"){ep(.5);return}Oo=!0,ua=0},th=()=>{Oo=!1,ua=0};function Qd(){if(!Oo)return;let n=ua;if(th(),rt[tt].act==="spike"){let e=Ey();ep(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function ep(n=.65,e="drive",t=1){if($e!=="play"||tn||pn||Ht>0)return;let i=rt[tt];if(i.who!=="me")return;let r=mt-ot;if(r<-.45)return;let a=Math.abs(r)<=No(i.act,1);if(ca=e,Zd=t,!a){tn=!0,Ft.miss(r<0?"Troppo presto":"Troppo tardi"),zn.swing(),Jt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),ti.copy(Re.position),Z0();return}if(r<-.01){pn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}q0(n,r)}function q0(n,e){let t=rt[tt],i=Math.abs(e),r=No(t.act,0),a=i<=r,s=a?"#":i<=r+(No(t.act,1)-r)*.6?"+":"-",o=_y(),l=ei[ca];if(tn=!0,pn=null,uy=a?1:0,fs++,ji={act:t.act,p:Pn(Re.position.clone()),r:nn},Jd(ht,t.act),Gc().cut(ht.act,0,rt[(tt+2)%6].act,2),Gc().off.fill(0,19),t.act!=="spike"&&Gc().off.fill(0,9),Xc=1,pt.snap=!0,ps=t.act==="spike"?ca:null,zn.hit(ps==="tip"?"set":t.act,t.act==="set"?.35+.4*n:ps==="tip"?.3:ps==="roll"?.42:(.25+.85*n)*(a?1:.85),!0),H0(t.act,"me",t.act==="spike"?(Od=xt.lerp(8.2,18.2,n)*(a?1:.93),1):xt.lerp(.84,1.26,n)),t.act==="spike"){let u=l.time?0:n;b0(l.time?.16:xt.lerp(.32,1.15,u)*(a?1:.8),"spike",vt(u,.22,1)*(a?1:.85))}else t.act==="dig"?b0((a?1:.78)*xt.lerp(.6,1.05,n)*Vn(o/42,.8,1.15),"dig",.8*vt(o,38,64)):(Lt.y.v+=.22,Lt.pitch.v+=.35);let c={spike:"A",set:"E",dig:"D"}[t.act],h=i0(Wt,{skill:c,grade:s,clean:i<=r*.42,shot:ca,p:n,kmh:da,caught:o,his:Si});O0=Wt.pts,a&&zn.note(Wt.hash-1),h.zoneOn&&(xi.zone=!0,Vd=0),h.zoneOff&&(xi.zone=!1),Ft.touch(Wt,h,{skill:c,grade:s,clean:i<=r*.42,shot:ca,kmh:t.act==="spike"?da:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var Wc=[{x:0,v:0},{x:0,v:0}],qi=new de,S0=Ve(),Hd=Ve(),Ad=Ve(),X0=Ve(),j0=0,Mr=0,Y0=!1,Wd=9;function b0(n,e,t=0){let i=e==="spike";Ln=(i?.085:.075)*n,Vc=(i?.2:.17)*n,Bd=(i?1.75:1.35)*n,Eo=(i?1.9:1.1)*n,zd=(i?1:.8)*n,aa=0,Hd.copy(Re.position),X0.copy(Jt),Wd=0,Y0=i,Mr=t,j0=i?t**2.4:.45*t**2,wr.v=(i?.4:.34)*n,i?(Lt.pitch.v-=6.4*n,Lt.roll.v+=3.2*n,Lt.yaw.v+=2.9*n,Lt.y.v-=1.3*n,Lt.z.v-=1.8*n,Wc[1].v+=5*n):(Lt.y.v-=2.9*n,Lt.pitch.v-=4.2*n,Lt.roll.v+=Fo(-1.6,1.6),Lt.z.v+=2.1*n,Wc[0].v-=6.5*n,Wc[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function Z0(){$e="dead",sa=-.75,Ht=0,fs=0,bi.set(0,-Jc,0),xi.zone=!1;let n=r0(Wt,{spike:"A",set:"E",dig:"D"}[rt[tt].act]);Ft.cue(""),Ft.ground(Wt),n||(tp=!0)}var tp=!1;function xy(){tp=!1,$e="over",xi.zone=!1;let n=c0(Zi,Wt);Ft.end(Wt,n),n.promo&&zn.fanfare()}var _y=()=>rt[tt].act==="dig"?da:B0;function T0(){let n=rt[tt];Jd(Gt,n.act),At.mover.cut(n.act,0,rt[(tt+2)%6].act,2),Zc=n.act==="spike"?Si:null,zn.hit(Zc==="tip"?"set":n.act,.9,!1),H0(n.act,"him")}var To=Ve();function My(n){let e=rt[tt],t=$e==="play"&&e.who==="me"&&!tn&&!pn&&Ht<=0&&ot-mt<.8;t&&(Je.toScreen(vn,To),Ft.at(To.x,To.y)),Ft.marker(t?{x:To.x,y:To.y,left:ot-mt,win:No(e.act,0)}:null,n)}var Sy=()=>$e!=="play",wo=Ve(0,-9,0),w0=Ve(),E0=Ve(),Cd=0,Rd=Ve(),Ao=Ve(1,.2,0).normalize(),Bc=Ve(),qc=3,Ld=0,Xc=0,us=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),Lt={y:us(4.2,.72),pitch:us(4.6,.7),roll:us(4,.72),yaw:us(4.4,.72),x:us(3.6,.8),z:us(3.4,.75)},Rn=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function by(n,e){Lt.y.v-=.14*e,Lt.pitch.v-=.05*e,Lt.roll.v+=n*.06*e,zn.step(e,!0)}var ds=(n,e,t,i)=>Math.sin(la*n*.09+i)*.6+Math.sin(la*e*.09+i*2.1)*.4;function Ty(n,e,t,i){let r=$e==="play"&&rt[tt].who==="me"&&t==="spike"&&!tn&&Ht<=0;Oo&&r&&!pn&&(ua=Math.min(1,ua+e/yy));let a=r&&(Oo||pn)?vt(pn?pn.p:ua,0,1):0;Tr+=(a-Tr)*(1-Math.exp(-e*(a>Tr?14:9)));let s=Tr*(1-vt(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function A0(n,e,t,i){let r=vt(e,.4,.85)*vt(t,.35,.95),a=i?1:.4,s=Math.sin(la*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(la*1.9+i),n[1]+=r*(3+.7*a*Math.sin(la*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(la*1.9+i+.5),n}function C0(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=vt(t.t,0,.07)*(1-vt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function wy(n,e,t){if(e!=="spike"||!ei[Si].time||t>.6)return n;let i=vt(.6-t,0,.28)*(Si==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var R0=(n,e,t)=>n+xt.clamp(e-n,-9*t,14*t);function np(n){let e=n;Ln>0?(Ln-=n,e=n*.03):Vc>0&&(Vc-=n,e=n*xt.lerp(1,.32,Vn(Vc/.17,0,1)));let t=(E,F)=>E&&F<.34?E==="tip"?.45:E==="roll"?.72:1:1;la+=e,Gt.t+=e*t(Zc,Gt.t),ht.t+=e*t(ps,ht.t);{let E=Wt.zone&&$e==="play"?1:0;br+=(E-br)*(1-Math.exp(-n*(E?2.2:5))),br<.002&&(br=0),U0.zone=Je.zone=br,E&&(Vd-=n)<=0&&(Vd=1.05,zn.heart())}if($e==="play"&&Ht>0){Ht-=e;let E=1-Math.max(0,Ht)/kc;Re.position.lerpVectors(z0,k0,E*E),Re.position.y-=Math.sin(Math.min(1,E*2)*Math.PI)*.018,Ht<=0&&(qc=.8,G0((tt+1)%6,Re.position.clone(),Fd),Fd=1)}else if($e==="play"){mt+=e*(pn?pn.rate:1);let E=rt[tt],F=(E.act==="dig"?.045:.12)/Math.hypot(Jt.x+bi.x*ot,Jt.y+bi.y*ot,Jt.z);gy(mt<=ot?mt:E.who==="me"?ot+F*(1-Math.exp((ot-mt)/F)):ot,Rd),Re.position.copy(Rd),E.who==="me"&&!tn&&mt>ot&&ji.p.copy(Pn(Rd.clone())),pn&&mt>=ot?(mt=ot,Re.position.copy(vn),q0(pn.p,pn.err)):E.who==="him"&&mt>=ot?(Re.position.copy(vn),T0()):E.who==="me"&&!tn&&mt>ot+No(E.act,1)&&(tn=!0,Jd(ht,E.act),ht.t=mt-ot,Ft.miss("Non l'hai toccata"),zn.swing(),ti.copy(Re.position),Jt.addScaledVector(bi,mt),mt=0,Z0())}else if($e==="dead")if(sa+=e,sa<.45&&sa-e<=.45)Jt.y-=Jc*e,Re.position.addScaledVector(Jt,e),Re.position.y<nn&&(Re.position.y=nn,Jt.y<-.6&&zn.bounce(Math.min(1,-Jt.y/6)),Jt.y*=-.62,Jt.x*=.8,Jt.z*=.8);else{if(tp){xy();return}sa-e<.45&&(Ft.clear(),W0()),mt+=e;let E=Math.min(1,mt/ot),F=E<.35?0:(E-.35)/.65;Re.position.set(oa.x,oa.y,oa.z);let z=1.08;E<.35?Re.position.y=z:Re.position.y=z+(oa.y-z)*F+4*.55*F*(1-F),Re.position.z+=.1*(1-F),E>=1&&($e="play",Re.position.copy(oa),qc=2,T0())}else $e==="menu"&&Re.position.set(0,1.05,-Gn+.32);Re.rotateOnWorldAxis(Ao,e*qc),wr.v*=Math.exp(-e*26),F0(),zc.copy(Jt),$e==="play"&&zc.addScaledVector(bi,mt),ny(zc.length()),jc.position.set(Re.position.x,.006,Re.position.z),jc.material.opacity=ri?0:xt.clamp(1-Re.position.y/4,.15,1),my(e);let i="set",r=9,a="spike",s=9;if($e==="play"){if([i,r]=M0("him"),[a,s]=M0("me"),rt[tt].who==="me"&&tn&&Ht>0)s=9;else if(rt[tt].who==="me"&&!tn){let E=a==="spike"?.035:.012;s<E&&(s=E*Math.exp((s-E)/E*.5))}}else $e==="dead"&&sa>=.45&&(r=ot-mt);if($e==="play"&&Ht>0)if(rt[tt].who==="him"){let E=(tt+2)%6;i=rt[E].act,r=9}else a=rt[(tt+2)%6].act,s=9;At.feet(e,Gt.act,Gt.t,Gt.id,i,r,"n"+kd+i+($e==="dead"),kn,ni),Bc.copy(Re.position),Bc.z+=Gn;let o=Math.max(Sr&&i===Sr.act?ud(i,0,r):0,Gt.act&&Gt.t<.2?1-vt(Gt.t,Gt.act==="set"?kc:0,Gt.act==="set"?.18:.11):0);Ld=R0(Ld,o,e);let l=Sr?{...Sr,p:Gt.t<.2&&Ht>0&&rt[tt].who==="him"?Bc:Sr.p}:null;At.pose(C0(wy(A0(At.mover.update(e,Gt.act,Gt.t,i,r),Gt.t,r,1.3),i,r),Zc,Gt,Uo),e,Bc,l,Ld);let c=Math.max(ji&&a===ji.act&&!tn?ud(a,0,s):0,ht.t<.2?1-vt(ht.t,ht.act==="set"?kc:0,ht.act==="set"?.2:.11):0);Xc=R0(Xc,c,e),pt.feet(e,ht.act,ht.t,ht.id,a,s,"m"+kd+a+($e==="dead"),ii,Mi);let h=A0(Gc().update(e,ht.act,ht.t,a,s),ht.t,s,0),u=Pn(Re.position.clone());Ty(h,e,a,s),C0(h,ps,ht,Zd),pt.pose(h,e,u,ji?{...ji,p:Ht>0&&rt[tt].who==="me"?u:ji.p}:null,Xc);for(let[E,F]of[[0,"L"],[1,"R"]]){let z=Wc[E],G=n/4;for(let V=0;V<4;V++)z.v+=(-7100*z.x-58*z.v)*G*(Ln>0?.12:1),z.x+=z.v*G*(Ln>0?.12:1);pt.side[F].arm.jolt=z.x}hy(),ly(pt,_i),eh.position.set(_i.x,_i.y+.02,_i.z+.17);for(let E in Lt){let F=Lt[E],z=4,G=e/z;for(let V=0;V<z;V++)F.v+=(-F.k*F.x-F.c*F.v)*G,F.x+=F.v*G}let d=Re.position.x-_i.x,p=Re.position.y-_i.y,m=Math.max(.8,_i.z-Re.position.z),y=$e==="play"&&rt[tt].who==="me",f=y&&rt[tt].act==="dig"&&!tn?vt(-(ot-mt),-.45,-.12):ht.act==="dig"&&ht.t<.5?1-vt(ht.t,.25,.5):0,g=$e==="menu"?-.03:Vn(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let v=y&&rt[tt].act==="set"&&(Ht>0||!tn)?vt(-(ot-mt),-.65,-.15):ht.act==="set"&&ht.t<.3?1-vt(ht.t,.1,.3):0;g+=(.16-g)*v,Co+=(f-Co)*(1-Math.exp(-e*9)),Je.back=.4-.33*Co-.12*v,wd+=(g-wd)*(1-Math.exp(-e*8)),Ed+=(Vn((-Math.atan2(d,m)-pt.face)*(y&&rt[tt].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-Ed)*(1-Math.exp(-e*8));let x=vt(pt.hip.distanceTo(w0)/Math.max(e,.001),.6,2.2);w0.copy(pt.hip),Cd+=(x-Cd)*(1-Math.exp(-e*7));let M=Rn*(9e-4+.0016*Cd),A=new Bt().setFromQuaternion(pt.W[2],"YXZ");{let E=Math.max(1-vt(ht.t,.2,.45),y&&!tn?vt(-(ot-mt),-.4,-.15):0),F=wo.distanceTo(_i)>.6;wo.lerp(_i,F?1:1-Math.exp(-e*xt.lerp(11,60,E)))}Dt.position.set(wo.x+Lt.x.x*Rn+ds(17,29,43,1)*M*.8,wo.y+Lt.y.x*Rn+ds(19,31,47,2)*M*.9,wo.z+Lt.z.x*Rn+ds(15,27,41,3)*M*.6),Dt.rotation.set(wd+Lt.pitch.x*Rn+ds(21,33,52,4)*M,pt.face+Ed+Lt.yaw.x*Rn+ds(18,31,49,5)*M,-A.z*.45*Rn+Lt.roll.x*Rn+ds(16,28,45,6)*M*1.2),Ln<=0&&(Bd*=Math.exp(-n*6.2),Eo*=Math.exp(-n*xt.lerp(9,4.6,Mr)),Eo<.06&&(Eo=0)),zd*=Math.exp(-n*(Ln>0?1:9)),aa+=n,Je.kick=1-Vn(.115*Bd*Rn,0,.205)+.075*Tr*Rn,Je.hit=zd*Rn,Je.freeze=Ln>0;{let E=j0*Rn,F=aa/.6;Je.toScreen(Hd,S0,qi),Je.rings[0].set(qi.x,qi.y,.19+(.45+.85*E)*(1-Math.exp(-aa*4.2)),F<1?E*vt(aa,0,.07)*(1-F)**1.4:0),Ln<=0&&(Wd+=e),[.035,.08,.14].forEach((z,G)=>{let V=Wd-z,ee=Je.rings[G+1];if(!Y0||E<=0||V<=0||V>.46){ee.w=0;return}Ad.copy(Hd).addScaledVector(X0,z);let W=Ad.distanceTo(Dt.position);Je.toScreen(Ad,S0,qi),ee.set(qi.x,qi.y,(nn*1.35+.5*(1-Math.exp(-V*6)))/Math.max(.5,W),E*.95*vt(V,0,.08)*(1-V/.46)**1.4)}),Je.flutter.value.set(.0075*E*Math.exp(-aa*5.5),aa)}Je.rush=(ri?1:.6)*Rn*(.045+.06*Mr)*Eo,Je.toScreen(Lo.position.clone().setY(1.3),E0,Je.focus);let w=ht.act!=="set"&&!Sy()?(.45+1.05*Mr)*(1-vt(ht.t,.1+.08*Mr,.34+.16*Mr)):0,N=y&&!tn&&rt[tt].act==="spike"?vt(-(ot-mt),-.15,-.03)*(.35+.95*Tr):0;{let E=Re.position.distanceTo(Dt.position);Je.toScreen(Re.position,E0,qi),Je.keep.set(qi.x,qi.y,nn/Math.max(.3,E)*1.25,Ln>0?1:0),Je.him.copy(vr.him)}Je.shutter=.04*Math.max(w,N),Je.cap=Ln>0?.05+.09*Mr:N>w?.08+.12*Tr:.07+.33*Mr,Je.ball.set(Re.position.x,Re.position.y,Re.position.z,nn*(1-wr.v*.3)),[[At,1],[pt,-1]].forEach(([E,F],z)=>["L","R"].forEach((G,V)=>{let ee=E.side[G].foot.p;vr.feet[z*2+V].set(ee.x*F,ee.y+(E.side[G].foot.lift||0),ee.z*F-(z?0:Gn),.17)})),vr.him.set(At.hip.x,0,At.hip.z-Gn,Ro),vr.ball.set(Re.position.x,Re.position.y,Re.position.z,nn),My(n)}var si=null,qd=0,nh=null,$i=[],ih=new Set;function Ey(){for(let o of["Down","Up","Left","Right"])if(ih.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=$i.findIndex(o=>n-o[0]<140),t=$i.at(-1),i=$i[Math.max(0,e-1)];if($i=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var $0=()=>{si=null,ai=[0,0]},Kt=null,L0=(n,e)=>{let t=n/(Kt?44:70),i=-e/(Kt?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},ip=()=>{Kt=null,ai=[0,0],Ft.stick(null)};addEventListener("pointerdown",n=>{if(!($e==="menu"||$e==="over"||Er||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!Kt&&n.clientX<innerWidth*.42){Kt={id:n.pointerId,o:[n.clientX,n.clientY]},Ft.stick(Kt.o,Kt.o);return}si===null&&(nh=n.pointerId,si=n.clientX,qd=n.clientY,$i=[[performance.now(),si,qd]],Kd())}});addEventListener("pointermove",n=>{if(Kt&&n.pointerId===Kt.id){ai=L0(n.clientX-Kt.o[0],n.clientY-Kt.o[1]),Ft.stick(Kt.o,[n.clientX,n.clientY]);return}si===null||n.pointerId!==nh||($i.push([performance.now(),n.clientX,n.clientY]),$i.length>40&&$i.shift(),n.pointerType!=="touch"&&(ai=L0(n.clientX-si,n.clientY-qd)),Math.abs(n.clientX-si)>42&&(Do=Math.sign(n.clientX-si)))});addEventListener("pointerup",n=>{if(Kt&&n.pointerId===Kt.id){ip();return}n.pointerId===nh&&si!==null&&($i.push([performance.now(),n.clientX,n.clientY]),si=null,Kt||(ai=[0,0]),Qd())});addEventListener("pointercancel",n=>{Kt&&n.pointerId===Kt.id?ip():n.pointerId===nh&&(si=null,Kt||(ai=[0,0]),th())});var rh=new Set,Xd={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},J0=()=>{let n=0,e=0;for(let i of rh)n+=Xd[i][0],e+=Xd[i][1];let t=Math.hypot(n,e)||1;ai=[n/t,e/t]};addEventListener("keydown",n=>{Xd[n.code]&&(rh.add(n.code),J0())});addEventListener("keyup",n=>{rh.delete(n.code)&&J0()});addEventListener("blur",()=>{rh.clear(),ih.clear(),$0(),th()});addEventListener("keydown",n=>{n.code==="Space"&&(n.preventDefault(),n.repeat||(($e==="menu"||$e==="over")&&ah&&!Er?rp():Er||Kd())),n.code.startsWith("Arrow")&&(ih.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(Do=-1),n.code==="ArrowRight"&&(Do=1),n.code==="Escape"&&(Er?Q0():ap())});addEventListener("keyup",n=>{n.code==="Space"&&Qd(),ih.delete(n.code)});var ah=!1;function rp(){ah&&(Km(),xi.vol=Zi.vol/100,xi.zone=!1,Er=!1,pt.onStep=by,At.onStep=(n,e)=>zn.step(e,!1),document.activeElement?.blur(),vy())}function K0(n){ri=n,oi.castShadow=ri,U0.fine=ri,Bo(),K1("q").textContent="Qualit\xE0: "+(ri?"alta":"veloce")}function ap(){$e!=="play"&&$e!=="dead"||(Er=!0,th(),$0(),ip(),xi.zone=!1,Ft.menu(!0))}function Q0(){Er=!1,document.activeElement?.blur(),document.body.className="play"+(Wt.zone?" zone":""),xi.zone=!!Wt.zone}var Ft=p0({save:Zi,go:rp,resume:Q0,pause:ap,onCat:()=>Dc(Zi),audio:n=>{Zi.vol=n,Dc(Zi),xi.vol=n/100},toggles:{q:()=>(Je.scale=1,K0(!ri),"Qualit\xE0: "+(ri?"alta":"veloce")),lens:()=>(Je.wide=!Je.wide,Bo(),"Ottica: "+(Je.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{document.hidden&&ap()});var P0=performance.now(),eg=!1,Pd=0,Id=0,Dd=0,Ud=0;function tg(n){let e=(n-P0)/1e3,t=Math.min(.05,e);if(P0=n,!eg&&!Er&&!Ft.busy&&Io.length&&(np(t),I0(t),e<.25&&(Pd+=e,++Id===40))){let i=Pd/Id;Pd=Id=0,Ud=Dd&&i>Dd*.94?Ud+1:0,i>.0195&&Ud<2&&(Dd=i,Je.scale>.5?(Je.scale=Math.max(.5,Je.scale*(i>.034?.66:.82)),Bo()):ri&&$e!=="menu"&&K0(!1))}requestAnimationFrame(tg)}Promise.all([sy(),iy(),ey()]).then(()=>{ah=!0,np(1/60),Ft.ready(),requestAnimationFrame(tg)}).catch(n=>{console.error(n),Ft.fail("Errore di caricamento")});location.hash==="#test"&&(window.vp={run:()=>Wt,ui:()=>Ft,save:()=>Zi,shots:()=>[ca,Si,Uo],setHis:(n,e=1)=>{Si=n,Uo=e},ball:()=>Re.position.toArray(),zone:()=>br,over:()=>$e==="over",look:(n,e,t)=>{let i=At;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of gr[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),p=d*d*(3-2*d);c.p.lerpVectors(u,Ve(h.x,0,h.z),p),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*p}}let r=i.predict(n,0,0,nn),a=r.clone().add(Ve(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Re.position.copy(a),Re.position.z-=Gn,F0(),i.pose(po(n,e,new Float64Array(29)),1,a,null,0);let s=Dt.position.clone(),o=Dt.fov;Je.wide=!1,Dt.fov=34,Dt.aspect=innerWidth/innerHeight,Dt.updateProjectionMatrix(),t?Dt.position.set(4.2,1.15,-Gn+.2):Dt.position.set(0,1.25,-Gn+4.4),Dt.lookAt(0,1.1,-Gn+.15),Yd.visible=Po.visible=!1,In.render(Ct,Dt)},start:()=>rp(),hit:ep,press:Kd,letGo:Qd,charge:()=>[ua,Tr],step:n=>np(n),cam:()=>[Dt,Je],gap:()=>{let n=uo(ht.act,pt.side.L.arm,pt.side.R.arm,nn),e=Pn(Re.position.clone());return n.distanceTo(e)*100},pend:()=>pn,my:()=>ht,arms:()=>(Dt.updateMatrixWorld(),Je.arms(1/60),Io),draw:n=>I0(n),manual:n=>eg=n,rig:()=>At,self:()=>pt,CLIPS:gr,probe:()=>{let n=(e,t)=>new I(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[At,pt])e.root.updateWorldMatrix(!0,!0);return{st:$e,step:tt,kL:At.side.L.foot.k,kR:At.side.R.foot.k,sL:pt.side.L.foot.k,sR:pt.side.R.foot.k,fk:["L","R"].map(e=>n(At,e)),sk:["L","R"].map(e=>n(pt,e)),w:At.side.R.arm.wrist.toArray(),hip:At.P[0].toArray(),mhip:pt.P[0].toArray(),mw:pt.side.R.arm.wrist.toArray(),eye:_i.toArray(),cam:Dt.position.toArray().concat(Dt.rotation.toArray().slice(0,3)),b:Re.position.toArray(),kmh:da,hs:Ln}},info:()=>({hold:Ht,state:$e,step:tt,left:ot-mt,streak:fs,score:O0,ready:ah,kmh:da,tris:In.info.render.triangles,calls:In.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
