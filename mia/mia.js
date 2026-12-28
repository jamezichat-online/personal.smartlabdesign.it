var Ei=Uint8Array,Bs=Uint16Array,Wv=Int32Array,Ef=new Ei([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Cf=new Ei([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),qv=new Ei([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Rf=function(n,e){for(var t=new Bs(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Wv(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Lf=Rf(Ef,2),Pf=Lf.b,Xv=Lf.r;Pf[28]=258,Xv[258]=28;var If=Rf(Cf,0),jv=If.b,W_=If.r,cd=new Bs(32768);for(Ft=0;Ft<32768;++Ft)Hr=(Ft&43690)>>1|(Ft&21845)<<1,Hr=(Hr&52428)>>2|(Hr&13107)<<2,Hr=(Hr&61680)>>4|(Hr&3855)<<4,cd[Ft]=((Hr&65280)>>8|(Hr&255)<<8)>>1;var Hr,Ft,ol=(function(n,e,t){for(var i=n.length,r=0,a=new Bs(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Bs(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Bs(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[cd[u]>>l]=c}else for(o=new Bs(i),r=0;r<i;++r)n[r]&&(o[r]=cd[s[n[r]-1]++]>>15-n[r]);return o}),ll=new Ei(288);for(Ft=0;Ft<144;++Ft)ll[Ft]=8;var Ft;for(Ft=144;Ft<256;++Ft)ll[Ft]=9;var Ft;for(Ft=256;Ft<280;++Ft)ll[Ft]=7;var Ft;for(Ft=280;Ft<288;++Ft)ll[Ft]=8;var Ft,Df=new Ei(32);for(Ft=0;Ft<32;++Ft)Df[Ft]=5;var Ft;var $v=ol(ll,9,1);var Yv=ol(Df,5,1),od=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},nr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ld=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Zv=function(n){return(n+7)/8|0},Jv=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ei(n.subarray(e,t))};var Kv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ir=function(n,e,t){var i=new Error(e||Kv[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ir),!t)throw i;return i},Qv=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,f=e.n;if(!r||h&&!p)return o?new Ei(0):t.subarray(0,e.b||0);o&&(t=new Ei(r*3));var g=function(O){var E=t.length;if(O>E){var I=new Ei(Math.max(E*2,O));I.set(t),t=I}};do{if(!p){h=nr(n,u,1);var y=nr(n,u+1,3);if(u+=3,y)if(y==1)p=$v,m=Yv,v=9,f=5;else if(y==2){var S=nr(n,u,31)+257,F=nr(n,u+10,15)+4,_=S+nr(n,u+5,31)+1;u+=14;for(var L=new Ei(_),k=new Ei(19),N=0;N<F;++N)k[qv[N]]=nr(n,u+N*3,7);u+=F*3;for(var H=od(k),X=(1<<H)-1,j=ol(k,H,1),N=0;N<_;){var le=j[nr(n,u,X)];u+=le&15;var x=le>>4;if(x<16)L[N++]=x;else{var Z=0,he=0;for(x==16?(he=3+nr(n,u,3),u+=2,Z=L[N-1]):x==17?(he=3+nr(n,u,7),u+=3):x==18&&(he=11+nr(n,u,127),u+=7);he--;)L[N++]=Z}}var ce=L.subarray(0,S),fe=L.subarray(S);v=od(ce),f=od(fe),p=ol(ce,v,1),m=ol(fe,f,1)}else ir(1);else{var x=Zv(u)+4,b=n[x-4]|n[x-3]<<8,C=x+b;if(C>r){l&&ir(0);break}c&&g(d+b),t.set(n.subarray(x,Math.min(C,x+t.length-d)),d),e.b=d+=b,e.p=u=C*8,e.f=h;continue}if(u>s){l&&ir(0);break}}c&&g(d+131072);for(var de=(1<<v)-1,q=(1<<f)-1,ae=u;;ae=u){var Z=p[ld(n,u)&de],Y=Z>>4;if(u+=Z&15,u>s){l&&ir(0);break}if(Z||ir(2),Y<256)t[d++]=Y;else if(Y==256){ae=u,p=null;break}else{var re=Y-254;if(Y>264){var N=Y-257,ge=Ef[N];re=nr(n,u,(1<<ge)-1)+Pf[N],u+=ge}var T=m[ld(n,u)&q],M=T>>4;T||ir(3),u+=T&15;var fe=jv[M];if(M>3){var ge=Cf[M];fe+=ld(n,u)&(1<<ge)-1,u+=ge}if(u>s){l&&ir(0);break}c&&g(d+131072);var A=d+re;if(d<fe){var z=a-fe,R=Math.min(fe,A);for(z+d<0&&ir(3);d<R;++d)t[d]=i[z+d]}for(;d<A;++d)t[d]=t[d-fe]}}e.l=p,e.p=ae,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=f)}while(!h&&(c||d<t.length));return d!=t.length&&o?Jv(t,0,d):t.subarray(0,d)};var ey=new Ei(0);var ty=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ir(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},ny=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Uf(n,e){var t=ty(n),i=n.length-t-8,r=ny(n);return(i<0||r>i*1032)&&ir(6,"invalid gzip data"),Qv(n.subarray(t,-8),{i:2},e&&e.out||new Ei(r),e&&e.dictionary)}var iy=typeof TextDecoder<"u"&&new TextDecoder,ry=0;try{iy.decode(ey,{stream:!0}),ry=1}catch{}var Nc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Uf(e):e).slice().buffer};var mm=0,Zd=1,gm=2;var Jd=1,Wh=2,Er=3,mo=0,yi=1,kt=2,Da=0,Hl=1,Kd=2,Qd=3,ep=4,go=5,vo=100,vm=101,ym=102,xm=103,_m=104,hs=200,qh=201,Xh=202,Mm=203,jh=204,Wl=205,bm=206,Sm=207,wm=208,Tm=209,Am=210,Em=211,Cm=212,Rm=213,Lm=214,$h=0,Yh=1,Zh=2,ql=3,Jh=4,Kh=5,Qh=6,eu=7,Pm=0,Im=1,Dm=2,ia=0,Um=1,Fm=2,zm=3,tu=4,Nm=5,Bm=6,Om=7,Bd="attached",km="detached",tp=300,us=301,ds=302,nu=303,iu=304,Xl=306,In=1e3,to=1001,uh=1002,ki=1003,Vm=1004;var jl=1005;var Dn=1006,ru=1007;var Si=1008;var cr=1009,np=1010,ip=1011,yo=1012,au=1013,Ua=1014,ii=1015,ri=1016,su=1017,ou=1018,xo=1020,rp=35902,Gm=1021,Hm=1022,_n=1023,Wm=1024,qm=1025,no=1026,is=1027,_o=1028,lu=1029,Xm=1030,ap=1031;var sp=1033,cu=33776,hu=33777,uu=33778,du=33779,op=35840,lp=35841,cp=35842,hp=35843,up=36196,dp=37492,pp=37496,fp=37808,mp=37809,gp=37810,vp=37811,yp=37812,xp=37813,_p=37814,Mp=37815,bp=37816,Sp=37817,wp=37818,Tp=37819,Ap=37820,Ep=37821,pu=36492,Cp=36494,Rp=36495,jm=36283,Lp=36284,Pp=36285,Ip=36286;var yl=2300,dh=2301,hh=2302,Od=2400,kd=2401,Vd=2402;var $m=3201;var Ym=0,Zm=1,ra="",fn="srgb",Kr="srgb-linear",xl="linear",Vt="srgb";var ns=7680;var Jm=512,Km=513,Qm=514,Dp=515,e1=516,t1=517,n1=518,i1=519,Gd=35044;var Up="300 es",rs=2e3,_l=2001,Qr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,Qs=Math.PI/180,io=180/Math.PI;function Fa(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ti[255&n]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]+"-"+ti[255&e]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[63&t|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[255&i]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Hd(n,e){return(n%e+e)%e}function ml(n,e,t){return(1-t)*n+t*e}function Js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Qt={DEG2RAD:Qs,RAD2DEG:io,generateUUID:Fa,clamp:ft,euclideanModulo:Hd,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:ml,damp:function(n,e,t,i){return ml(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Hd(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Ff=n);let e=Ff+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Qs},radToDeg:function(n){return n*io},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:fi,denormalize:Js},be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=r[0],f=r[3],g=r[6],y=r[1],x=r[4],b=r[7],C=r[2],S=r[5],F=r[8];return a[0]=s*v+o*y+l*C,a[3]=s*f+o*x+l*S,a[6]=s*g+o*b+l*F,a[1]=c*v+h*y+u*C,a[4]=c*f+h*x+u*S,a[7]=c*g+h*b+u*F,a[2]=d*v+p*y+m*C,a[5]=d*f+p*x+m*S,a[8]=d*g+p*b+m*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hd.makeScale(e,t)),this}rotate(e){return this.premultiply(hd.makeRotation(-e)),this}translate(e,t){return this.premultiply(hd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hd=new Je;function Fp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function r1(){let n=ro("canvas");return n.style.display="block",n}var zf={};function ps(n){n in zf||(zf[n]=!0,console.warn(n))}function a1(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function s1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function o1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var Nf=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ay(){let n={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Vt&&(r.r=Zr(r.r),r.g=Zr(r.g),r.b=Zr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Vt&&(r.r=eo(r.r),r.g=eo(r.g),r.b=eo(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?xl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kr]:{primaries:e,whitePoint:i,transfer:xl,toXYZ:Nf,fromXYZ:Bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:Nf,fromXYZ:Bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var Pt=ay();function Zr(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function eo(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Os,ph=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Os===void 0&&(Os=ro("canvas")),Os.width=e.width,Os.height=e.height;let i=Os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Zr(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Zr(t[i]/255)):t[i]=Zr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sy=0,Ml=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Fa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(ud(r[s].image)):a.push(ud(r[s]))}else a=ud(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ud(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ph.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var oy=0,Xt=class n extends Qr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=Fa(),this.name="",this.source=new Ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case to:e.x=e.x<0?0:1;break;case uh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case to:e.y=e.y<0?0:1;break;case uh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=tp,Xt.DEFAULT_ANISOTROPY=1;var je=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,b=(p+1)/2,C=(g+1)/2,S=(h+d)/4,F=(u+v)/4,_=(m+f)/4;return x>b&&x>C?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=S/i,a=F/i):b>C?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=S/r,a=_/r):C<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(C),i=F/a,r=_/a),this.set(i,r,a,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends Qr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Xt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Ml(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends fh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ea=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ki,this.minFilter=ki,this.wrapR=to,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ki,this.minFilter=ki,this.wrapR=to,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var it=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==m){let f=1-o,g=l*d+c*p+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let C=Math.sqrt(x),S=Math.atan2(C,g*y);f=Math.sin(f*S)/C,o=Math.sin(o*S)/C}let b=o*y;if(l=l*f+d*b,c=c*f+p*b,h=h*f+m*b,u=u*f+v*b,f===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dd=new U,Of=new it,gi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,rr):rr.fromBufferAttribute(a,s),rr.applyMatrix4(e.matrixWorld),this.expandByPoint(rr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bc.copy(i.boundingBox)),Bc.applyMatrix4(e.matrixWorld),this.union(Bc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rr),rr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cl),Oc.subVectors(this.max,cl),ks.subVectors(e.a,cl),Vs.subVectors(e.b,cl),Gs.subVectors(e.c,cl),xa.subVectors(Vs,ks),_a.subVectors(Gs,Vs),Ka.subVectors(ks,Gs);let t=[0,-xa.z,xa.y,0,-_a.z,_a.y,0,-Ka.z,Ka.y,xa.z,0,-xa.x,_a.z,0,-_a.x,Ka.z,0,-Ka.x,-xa.y,xa.x,0,-_a.y,_a.x,0,-Ka.y,Ka.x,0];return!!pd(t,ks,Vs,Gs,Oc)&&(t=[1,0,0,0,1,0,0,0,1],!!pd(t,ks,Vs,Gs,Oc)&&(kc.crossVectors(xa,_a),t=[kc.x,kc.y,kc.z],pd(t,ks,Vs,Gs,Oc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(rr).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wr=[new U,new U,new U,new U,new U,new U,new U,new U],rr=new U,Bc=new gi,ks=new U,Vs=new U,Gs=new U,xa=new U,_a=new U,Ka=new U,cl=new U,Oc=new U,kc=new U,Qa=new U;function pd(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Qa.fromArray(n,a);let o=r.x*Math.abs(Qa.x)+r.y*Math.abs(Qa.y)+r.z*Math.abs(Qa.z),l=e.dot(Qa),c=t.dot(Qa),h=i.dot(Qa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ly=new gi,hl=new U,fd=new U,Hn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ly.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);let t=hl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(hl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(fd)),this.expandByPoint(hl.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qr=new U,md=new U,Vc=new U,Ma=new U,gd=new U,Gc=new U,vd=new U,ea=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qr.copy(this.origin).addScaledVector(this.direction,t),qr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){md.copy(e).add(t).multiplyScalar(.5),Vc.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(md);let a=.5*e.distanceTo(t),s=-this.direction.dot(Vc),o=Ma.dot(this.direction),l=-Ma.dot(Vc),c=Ma.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(md).addScaledVector(Vc,d),p}intersectSphere(e,t){qr.subVectors(e.center,this.origin);let i=qr.dot(this.direction),r=qr.dot(qr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,qr)!==null}intersectTriangle(e,t,i,r,a){gd.subVectors(t,e),Gc.subVectors(i,e),vd.crossVectors(gd,Gc);let s,o=this.direction.dot(vd);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Ma.subVectors(this.origin,e);let l=s*this.direction.dot(Gc.crossVectors(Ma,Gc));if(l<0)return null;let c=s*this.direction.dot(gd.cross(Ma));if(c<0||l+c>o)return null;let h=-s*Ma.dot(vd);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f)}set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Hs.setFromMatrixColumn(e,0).length(),a=1/Hs.setFromMatrixColumn(e,1).length(),s=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cy,e,hy)}lookAt(e,t,i){let r=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),ba.crossVectors(i,Ci),ba.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),ba.crossVectors(i,Ci)),ba.normalize(),Hc.crossVectors(Ci,ba),r[0]=ba.x,r[4]=Hc.x,r[8]=Ci.x,r[1]=ba.y,r[5]=Hc.y,r[9]=Ci.y,r[2]=ba.z,r[6]=Hc.z,r[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],y=i[3],x=i[7],b=i[11],C=i[15],S=r[0],F=r[4],_=r[8],L=r[12],k=r[1],N=r[5],H=r[9],X=r[13],j=r[2],le=r[6],Z=r[10],he=r[14],ce=r[3],fe=r[7],de=r[11],q=r[15];return a[0]=s*S+o*k+l*j+c*ce,a[4]=s*F+o*N+l*le+c*fe,a[8]=s*_+o*H+l*Z+c*de,a[12]=s*L+o*X+l*he+c*q,a[1]=h*S+u*k+d*j+p*ce,a[5]=h*F+u*N+d*le+p*fe,a[9]=h*_+u*H+d*Z+p*de,a[13]=h*L+u*X+d*he+p*q,a[2]=m*S+v*k+f*j+g*ce,a[6]=m*F+v*N+f*le+g*fe,a[10]=m*_+v*H+f*Z+g*de,a[14]=m*L+v*X+f*he+g*q,a[3]=y*S+x*k+b*j+C*ce,a[7]=y*F+x*N+b*le+C*fe,a[11]=y*_+x*H+b*Z+C*de,a[15]=y*L+x*X+b*he+C*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],y=u*f*c-v*d*c+v*l*p-o*f*p-u*l*g+o*d*g,x=m*d*c-h*f*c-m*l*p+s*f*p+h*l*g-s*d*g,b=h*v*c-m*u*c+m*o*p-s*v*p-h*o*g+s*u*g,C=m*u*l-h*v*l-m*o*d+s*v*d+h*o*f-s*u*f,S=t*y+i*x+r*b+a*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/S;return e[0]=y*F,e[1]=(v*d*a-u*f*a-v*r*p+i*f*p+u*r*g-i*d*g)*F,e[2]=(o*f*a-v*l*a+v*r*c-i*f*c-o*r*g+i*l*g)*F,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*p-i*l*p)*F,e[4]=x*F,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*F,e[6]=(m*l*a-s*f*a-m*r*c+t*f*c+s*r*g-t*l*g)*F,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*p+t*l*p)*F,e[8]=b*F,e[9]=(m*u*a-h*v*a-m*i*p+t*v*p+h*i*g-t*u*g)*F,e[10]=(s*v*a-m*o*a+m*i*c-t*v*c-s*i*g+t*o*g)*F,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*F,e[12]=C*F,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*f+t*u*f)*F,e[14]=(m*o*r-s*v*r-m*i*l+t*v*l+s*i*f-t*o*f)*F,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*F,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,m=a*u,v=s*h,f=s*u,g=o*u,y=l*c,x=l*h,b=l*u,C=i.x,S=i.y,F=i.z;return r[0]=(1-(v+g))*C,r[1]=(p+b)*C,r[2]=(m-x)*C,r[3]=0,r[4]=(p-b)*S,r[5]=(1-(d+g))*S,r[6]=(f+y)*S,r[7]=0,r[8]=(m+x)*F,r[9]=(f-y)*F,r[10]=(1-(d+v))*F,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Hs.set(r[0],r[1],r[2]).length(),s=Hs.set(r[4],r[5],r[6]).length(),o=Hs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ar.copy(this);let l=1/a,c=1/s,h=1/o;return ar.elements[0]*=l,ar.elements[1]*=l,ar.elements[2]*=l,ar.elements[4]*=c,ar.elements[5]*=c,ar.elements[6]*=c,ar.elements[8]*=h,ar.elements[9]*=h,ar.elements[10]*=h,t.setFromRotationMatrix(ar),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===rs)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==_l)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,p=(i+r)*h,m,v;if(o===rs)m=(s+a)*u,v=-2*u;else{if(o!==_l)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hs=new U,ar=new Ne,cy=new U(0,0,0),hy=new U(1,1,1),ba=new U,Hc=new U,Ci=new U,kf=new Ne,Vf=new it,Un=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var bl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},uy=0,Gf=new U,Ws=new it,Xr=new Ne,Wc=new U,ul=new U,dy=new U,py=new it,Hf=new U(1,0,0),Wf=new U(0,1,0),qf=new U(0,0,1),Xf={type:"added"},fy={type:"removed"},qs={type:"childadded",child:null},yd={type:"childremoved",child:null},Zn=class n extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=Fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Un,i=new it,r=new U(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Je}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Hf,e)}rotateY(e){return this.rotateOnAxis(Wf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hf,e)}translateY(e){return this.translateOnAxis(Wf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wc.copy(e):Wc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xr.lookAt(ul,Wc,this.up):Xr.lookAt(Wc,ul,this.up),this.quaternion.setFromRotationMatrix(Xr),r&&(Xr.extractRotation(r.matrixWorld),Ws.setFromRotationMatrix(Xr),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fy),yd.child=e,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,e,dy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,py,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Zn.DEFAULT_UP=new U(0,1,0),Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sr=new U,jr=new U,xd=new U,$r=new U,Xs=new U,js=new U,jf=new U,_d=new U,Md=new U,bd=new U,Sd=new je,wd=new je,Td=new je,or=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),sr.subVectors(e,t),r.cross(sr);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){sr.subVectors(r,t),jr.subVectors(i,t),xd.subVectors(e,t);let s=sr.dot(sr),o=sr.dot(jr),l=sr.dot(xd),c=jr.dot(jr),h=jr.dot(xd),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$r)!==null&&$r.x>=0&&$r.y>=0&&$r.x+$r.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,$r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,$r.x),l.addScaledVector(s,$r.y),l.addScaledVector(o,$r.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Sd.setScalar(0),wd.setScalar(0),Td.setScalar(0),Sd.fromBufferAttribute(e,t),wd.fromBufferAttribute(e,i),Td.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Sd,a.x),s.addScaledVector(wd,a.y),s.addScaledVector(Td,a.z),s}static isFrontFacing(e,t,i,r){return sr.subVectors(i,t),jr.subVectors(e,t),sr.cross(jr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sr.subVectors(this.c,this.b),jr.subVectors(this.a,this.b),.5*sr.cross(jr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Xs.subVectors(r,i),js.subVectors(a,i),_d.subVectors(e,i);let l=Xs.dot(_d),c=js.dot(_d);if(l<=0&&c<=0)return t.copy(i);Md.subVectors(e,r);let h=Xs.dot(Md),u=js.dot(Md);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Xs,s);bd.subVectors(e,a);let p=Xs.dot(bd),m=js.dot(bd);if(m>=0&&p<=m)return t.copy(a);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(js,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return jf.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(jf,o);let g=1/(f+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(Xs,s).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},l1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sa={h:0,s:0,l:0},qc={h:0,s:0,l:0};function Ad(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Pt.workingColorSpace){if(e=Hd(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ad(s,a,e+1/3),this.g=Ad(s,a,e),this.b=Ad(s,a,e-1/3)}return Pt.toWorkingColorSpace(this,r),this}setStyle(e,t=fn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=l1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Pt.fromWorkingColorSpace(ni.copy(this),e),65536*Math.round(ft(255*ni.r,0,255))+256*Math.round(ft(255*ni.g,0,255))+Math.round(ft(255*ni.b,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(ni.copy(this),t);let i=ni.r,r=ni.g,a=ni.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=fn){Pt.fromWorkingColorSpace(ni.copy(this),e);let t=ni.r,i=ni.g,r=ni.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+t,Sa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sa),e.getHSL(qc);let i=ml(Sa.h,qc.h,t),r=ml(Sa.s,qc.s,t),a=ml(Sa.l,qc.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Xe;Xe.NAMES=l1;var my=0,Ca=class extends Qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=Fa(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vi=class extends Ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yr=gy();function gy(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function vy(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ft(n,-65504,65504),Yr.floatView[0]=n;let e=Yr.uint32View[0],t=e>>23&511;return Yr.baseTable[t]+((8388607&e)>>Yr.shiftTable[t])}function yy(n){let e=n>>10;return Yr.uint32View[0]=Yr.mantissaTable[Yr.offsetTable[e]+(1023&n)]+Yr.exponentTable[e],Yr.floatView[0]}var Mo={toHalfFloat:vy,fromHalfFloat:yy},Rn=new U,Xc=new be,tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gd,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xc.fromBufferAttribute(this,t),Xc.applyMatrix3(e),this.setXY(t,Xc.x,Xc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fi(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=fi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=fi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=fi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fi(t,this.array),i=fi(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=fi(t,this.array),i=fi(i,this.array),r=fi(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=fi(t,this.array),i=fi(i,this.array),r=fi(r,this.array),a=fi(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gd&&(e.usage=this.usage),e}};var Sl=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wl=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ve=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},xy=0,Bi=new Ne,Ed=new Zn,$s=new U,Ri=new gi,dl=new gi,Gn=new U,ot=class n extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?wl:Sl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,i){return Bi.makeTranslation(e,t,i),this.applyMatrix4(Bi),this}scale(e,t,i){return Bi.makeScale(e,t,i),this.applyMatrix4(Bi),this}lookAt(e){return Ed.lookAt(e),Ed.updateMatrix(),this.applyMatrix4(Ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Ri.setFromBufferAttribute(a),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new U,1/0);if(e){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];dl.setFromBufferAttribute(o),this.morphTargetsRelative?(Gn.addVectors(Ri.min,dl.min),Ri.expandByPoint(Gn),Gn.addVectors(Ri.max,dl.max),Ri.expandByPoint(Gn)):(Ri.expandByPoint(dl.min),Ri.expandByPoint(dl.max))}Ri.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Gn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Gn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(e,c),Gn.add($s)),r=Math.max(r,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new U,l[_]=new U;let c=new U,h=new U,u=new U,d=new be,p=new be,m=new be,v=new U,f=new U;function g(_,L,k){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,k),d.fromBufferAttribute(a,_),p.fromBufferAttribute(a,L),m.fromBufferAttribute(a,k),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(N),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(N),o[_].add(v),o[L].add(v),o[k].add(v),l[_].add(f),l[L].add(f),l[k].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,L=y.length;_<L;++_){let k=y[_],N=k.start;for(let H=N,X=N+k.count;H<X;H+=3)g(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let x=new U,b=new U,C=new U,S=new U;function F(_){C.fromBufferAttribute(r,_),S.copy(C);let L=o[_];x.copy(L),x.sub(C.multiplyScalar(C.dot(L))).normalize(),b.crossVectors(S,L);let k=b.dot(l[_])<0?-1:1;s.setXYZW(_,x.x,x.y,x.z,k)}for(let _=0,L=y.length;_<L;++_){let k=y[_],N=k.start;for(let H=N,X=N+k.count;H<X;H+=3)F(e.getX(H+0)),F(e.getX(H+1)),F(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new U,a=new U,s=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let v=0,f=l.length;v<f;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=new Ne,es=new ea,jc=new Hn,Yf=new U,$c=new U,Yc=new U,Zc=new U,Cd=new U,Jc=new U,Zf=new U,Kc=new U,$e=class extends Zn{constructor(e=new ot,t=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Jc.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Cd.fromBufferAttribute(u,e),s?Jc.addScaledVector(Cd,h):Jc.addScaledVector(Cd.sub(t),h))}t.add(Jc)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),jc.copy(i.boundingSphere),jc.applyMatrix4(a),es.copy(e.ray).recast(e.near),jc.containsPoint(es.origin)===!1&&(es.intersectSphere(jc,Yf)===null||es.origin.distanceToSquared(Yf)>(e.far-e.near)**2))return;$f.copy(a).invert(),es.copy(e.ray).applyMatrix4($f),i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,es)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=Qc(this,g,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)r=Qc(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=Qc(this,g,e,i,c,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);m<v;m+=3)r=Qc(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Qc(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,$c),n.getVertexPosition(l,Yc),n.getVertexPosition(c,Zc);let h=(function(u,d,p,m,v,f,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,f,v,!0,y):m.intersectTriangle(v,f,g,d.side===0,y),x===null)return null;Kc.copy(y),Kc.applyMatrix4(u.matrixWorld);let b=p.ray.origin.distanceTo(Kc);return b<p.near||b>p.far?null:{distance:b,point:Kc.clone(),object:u}})(n,e,t,i,$c,Yc,Zc,Zf);if(h){let u=new U;or.getBarycoord(Zf,$c,Yc,Zc,u),r&&(h.uv=or.getInterpolatedAttribute(r,o,l,c,u,new be)),a&&(h.uv1=or.getInterpolatedAttribute(a,o,l,c,u,new be)),s&&(h.normal=or.getInterpolatedAttribute(s,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};or.getNormal($c,Yc,Zc,d.normal),h.face=d,h.barycoord=u}return h}var Vi=class n extends ot{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function m(v,f,g,y,x,b,C,S,F,_,L){let k=b/F,N=C/_,H=b/2,X=C/2,j=S/2,le=F+1,Z=_+1,he=0,ce=0,fe=new U;for(let de=0;de<Z;de++){let q=de*N-X;for(let ae=0;ae<le;ae++){let Y=ae*k-H;fe[v]=Y*y,fe[f]=q*x,fe[g]=j,c.push(fe.x,fe.y,fe.z),fe[v]=0,fe[f]=0,fe[g]=S>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(ae/F),u.push(1-de/_),he+=1}}for(let de=0;de<_;de++)for(let q=0;q<F;q++){let ae=d+q+le*de,Y=d+q+le*(de+1),re=d+(q+1)+le*(de+1),ge=d+(q+1)+le*de;l.push(ae,Y,ge),l.push(Y,re,ge),ce+=6}o.addGroup(p,ce,L),p+=ce,d+=he}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ai(n){let e={};for(let t=0;t<n.length;t++){let i=fs(n[t]);for(let r in i)e[r]=i[r]}return e}function zp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var c1={clone:fs,merge:ai},jt=class extends Ca{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ra=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=rs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wa=new U,Jf=new be,Kf=new be,Pn=class extends Ra{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*io*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Qs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*io*Math.atan(Math.tan(.5*Qs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wa.x,wa.y).multiplyScalar(-e/wa.z),wa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wa.x,wa.y).multiplyScalar(-e/wa.z)}getViewSize(e,t){return this.getViewBounds(e,Jf,Kf),t.subVectors(Kf,Jf)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Qs*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,so=class extends Zn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pn(Ys,1,e,t);r.layers=this.layers,this.add(r);let a=new Pn(Ys,1,e,t);a.layers=this.layers,this.add(a);let s=new Pn(Ys,1,e,t);s.layers=this.layers,this.add(s);let o=new Pn(Ys,1,e,t);o.layers=this.layers,this.add(o);let l=new Pn(Ys,1,e,t);l.layers=this.layers,this.add(l);let c=new Pn(Ys,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===rs)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==_l)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Tl=class extends Xt{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:us,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oo=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Tl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vi(5,5,5),a=new jt({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new $e(r,a),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=Dn),new so(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var Al=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},La=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $_=new U;var Y_=new U,Z_=new U,J_=new U,K_=new be,Q_=new be,eM=new Ne,tM=new U,nM=new U,iM=new U,rM=new be,aM=new be,sM=new be;var oM=new U,lM=new U;var Qf=new U,em=new je,tm=new je,_y=new U,nm=new Ne,eh=new U,Rd=new Hn,im=new Ne,Ld=new ea,ta=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bd,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,eh),this.boundingBox.expandByPoint(eh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,eh),this.boundingSphere.expandByPoint(eh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rd.copy(this.boundingSphere),Rd.applyMatrix4(r),e.ray.intersectsSphere(Rd)!==!1&&(im.copy(r).invert(),Ld.copy(e.ray).applyMatrix4(im),this.boundingBox!==null&&Ld.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Ld)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===km?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;em.fromBufferAttribute(r.attributes.skinIndex,e),tm.fromBufferAttribute(r.attributes.skinWeight,e),Qf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=tm.getComponent(a);if(s!==0){let o=em.getComponent(a);nm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(_y.copy(Qf).applyMatrix4(nm),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Wn=class extends Zn{constructor(){super(),this.isBone=!0,this.type="Bone"}},qn=class extends Xt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rm=new Ne,My=new Ne,Ar=class n{constructor(e=[],t=[]){this.uuid=Fa(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:My;rm.multiplyMatrices(o,t[a]),rm.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new qn(t,e,e,_n,ii);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new Wn),this.bones.push(s),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Gi=class extends tt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Ne,am=new Ne,th=[],sm=new gi,by=new Ne,pl=new $e,fl=new Hn,Hi=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,by)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),sm.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),fl.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(fl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(i),e.ray.intersectsSphere(fl)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Zs),am.multiplyMatrices(i,Zs),pl.matrixWorld=am,pl.raycast(e,th);for(let s=0,o=th.length;s<o;s++){let l=th[s];l.instanceId=a,l.object=this,t.push(l)}th.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qn(new Float32Array(r*this.count),r,this.count,_o,ii));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Pd=new U,Sy=new U,wy=new Je,Tr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Pd.subVectors(i,t).cross(Sy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wy.getNormalMatrix(e),r=this.coplanarPoint(Pd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Hn,nh=new U,na=class{constructor(e=new Tr,t=new Tr,i=new Tr,r=new Tr,a=new Tr,s=new Tr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],v=r[10],f=r[11],g=r[12],y=r[13],x=r[14],b=r[15];if(i[0].setComponents(l-a,d-c,f-p,b-g).normalize(),i[1].setComponents(l+a,d+c,f+p,b+g).normalize(),i[2].setComponents(l+s,d+h,f+m,b+y).normalize(),i[3].setComponents(l-s,d-h,f-m,b-y).normalize(),i[4].setComponents(l-o,d-u,f-v,b-x).normalize(),t===rs)i[5].setComponents(l+o,d+u,f+v,b+x).normalize();else{if(t!==_l)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(nh.x=r.normal.x>0?e.max.x:e.min.x,nh.y=r.normal.y>0?e.max.y:e.min.y,nh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},cM=new Ne,hM=new Xe(1,1,1),uM=new na,dM=new gi,pM=new Hn,fM=new U,mM=new U,gM=new U,vM=new Wd,yM=new $e;var xM=new U,_M=new U,MM=new Ne,bM=new ea,SM=new Hn,wM=new U,TM=new U;var AM=new U,EM=new U;var CM=new Ne,RM=new ea,LM=new Hn,PM=new U;var xn=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var El=class extends Xt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cl=class extends Xt{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==no&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===no&&(i=Ua),i===void 0&&h===is&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ki,this.minFilter=l!==void 0?l:ki,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new be:new U);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,r=[],a=[],s=[],o=new U,l=new Ne;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new U)}a[0]=new U,s[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ft(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(ft(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},lo=class extends Li{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mh=class extends lo{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Np(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var ih=new U,Id=new Np,Dd=new Np,Ud=new Np,co=class extends Li{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(ih.subVectors(r[0],r[1]).add(r[0]),o=ih);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(ih.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=ih),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Id.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,v,f),Dd.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,v,f),Ud.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,v,f)}else this.curveType==="catmullrom"&&(Id.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Dd.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Ud.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(Id.calc(h),Dd.calc(h),Ud.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function om(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function gl(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function vl(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Rl=class extends Li{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(vl(e,r.x,a.x,s.x,o.x),vl(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gh=class extends Li{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(vl(e,r.x,a.x,s.x,o.x),vl(e,r.y,a.y,s.y,o.y),vl(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends Li{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends Li{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends Li{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(gl(e,r.x,a.x,s.x),gl(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends Li{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(gl(e,r.x,a.x,s.x),gl(e,r.y,a.y,s.y),gl(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends Li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(om(o,l.x,c.x,h.x,u.x),om(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},yh=Object.freeze({__proto__:null,ArcCurve:mh,CatmullRomCurve3:co,CubicBezierCurve:Rl,CubicBezierCurve3:gh,EllipseCurve:lo,LineCurve:Ll,LineCurve3:vh,QuadraticBezierCurve:Pl,QuadraticBezierCurve3:Il,SplineCurve:Dl}),xh=class extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new yh[r.type]().fromJSON(r))}return this}},ho=class extends xh{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ll(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Pl(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Rl(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Dl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new lo(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},as=class n extends ot{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ft(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new U,d=new be,p=new U,m=new U,v=new U,f=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,b=Math.sin(x),C=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*b,u.y=e[S].y,u.z=e[S].x*C,s.push(u.x,u.y,u.z),d.x=y/t,d.y=S/(e.length-1),o.push(d.x,d.y);let F=l[3*S+0]*b,_=l[3*S+1],L=l[3*S+0]*C;c.push(F,_,L)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,C=b,S=b+e.length,F=b+e.length+1,_=b+1;a.push(C,S,_),a.push(F,_,S)}this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},_h=class n extends as{constructor(e=1,t=1,i=4,r=8){let a=new ho;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},uo=class n extends ot{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new U,h=new be;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lr=class n extends ot{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;function y(x){let b=m,C=new be,S=new U,F=0,_=x===!0?e:t,L=x===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,f*L,0),d.push(0,L,0),p.push(.5,.5),m++;let k=m;for(let N=0;N<=r;N++){let H=N/r*l+o,X=Math.cos(H),j=Math.sin(H);S.x=_*j,S.y=f*L,S.z=_*X,u.push(S.x,S.y,S.z),d.push(0,L,0),C.x=.5*X+.5,C.y=.5*j*L+.5,p.push(C.x,C.y),m++}for(let N=0;N<r;N++){let H=b+N,X=k+N;x===!0?h.push(X,X+1,H):h.push(X+1,X,H),F+=3}c.addGroup(g,F,x===!0?1:2),g+=F}(function(){let x=new U,b=new U,C=0,S=(t-e)/i;for(let F=0;F<=a;F++){let _=[],L=F/a,k=L*(t-e)+e;for(let N=0;N<=r;N++){let H=N/r,X=H*l+o,j=Math.sin(X),le=Math.cos(X);b.x=k*j,b.y=-L*i+f,b.z=k*le,u.push(b.x,b.y,b.z),x.set(j,S,le).normalize(),d.push(x.x,x.y,x.z),p.push(H,1-L),_.push(m++)}v.push(_)}for(let F=0;F<r;F++)for(let _=0;_<a;_++){let L=v[_][F],k=v[_+1][F],N=v[_+1][F+1],H=v[_][F+1];(e>0||_!==0)&&(h.push(L,k,H),C+=3),(t>0||_!==a-1)&&(h.push(k,N,H),C+=3)}c.addGroup(g,C,0),g+=C})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mh=class n extends lr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pa=class n extends ot{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,v){let f=v+1,g=[];for(let y=0;y<=f;y++){g[y]=[];let x=d.clone().lerp(m,y/f),b=p.clone().lerp(m,y/f),C=f-y;for(let S=0;S<=C;S++)g[y][S]=S===0&&y===f?x:x.clone().lerp(b,S/C)}for(let y=0;y<f;y++)for(let x=0;x<2*(f-y)-1;x++){let b=Math.floor(x/2);x%2==0?(l(g[y][b+1]),l(g[y+1][b]),l(g[y][b])):(l(g[y][b+1]),l(g[y+1][b+1]),l(g[y+1][b]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,v){v<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new U,m=new U,v=new U;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],v),o(p,m,v,d)})(r),(function(d){let p=new U;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new U;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-f)}var p;(function(){let m=new U,v=new U,f=new U,g=new U,y=new be,x=new be,b=new be;for(let C=0,S=0;C<a.length;C+=9,S+=6){m.set(a[C+0],a[C+1],a[C+2]),v.set(a[C+3],a[C+4],a[C+5]),f.set(a[C+6],a[C+7],a[C+8]),y.set(s[S+0],s[S+1]),x.set(s[S+2],s[S+3]),b.set(s[S+4],s[S+5]),g.copy(m).add(v).add(f).divideScalar(3);let F=u(g);h(y,S+0,m,F),h(x,S+2,v,F),h(b,S+4,f,F)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],f=s[m+2],g=s[m+4],y=Math.max(v,f,g),x=Math.min(v,f,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(a.slice(),3)),this.setAttribute("uv",new Ve(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},bh=class n extends Pa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},rh=new U,ah=new U,Fd=new U,sh=new or,Sh=class extends ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Qs*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:f,c:g}=sh;if(v.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),sh.getNormal(Fd),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,b=u[y],C=u[x],S=sh[h[y]],F=sh[h[x]],_=`${b}_${C}`,L=`${C}_${b}`;L in d&&d[L]?(Fd.dot(d[L].normal)<=a&&(p.push(S.x,S.y,S.z),p.push(F.x,F.y,F.z)),d[L]=null):_ in d||(d[_]={index0:c[y],index1:c[x],normal:Fd.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];rh.fromBufferAttribute(o,v),ah.fromBufferAttribute(o,f),p.push(rh.x,rh.y,rh.z),p.push(ah.x,ah.y,ah.z)}this.setAttribute("position",new Ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ul=class extends ho{constructor(e){super(e),this.uuid=Fa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ho().fromJSON(r))}return this}},Ty=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=lm(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=(function(m,v,f,g){let y=[],x,b,C,S,F;for(x=0,b=v.length;x<b;x++)C=v[x]*g,S=x<b-1?v[x+1]*g:m.length,F=lm(m,C,S,g,!1),F===F.next&&(F.steiner=!0),y.push(Dy(F));for(y.sort(Ly),x=0;x<y.length;x++)f=Py(y[x],f);return f})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Fl(a,s,t,o,l,p,0),s};function lm(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=cm(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=cm(a,n[a],n[a+1],s);return s&&fu(s,s.next)&&(Nl(s),s=s.next),s}function ss(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!fu(i,i.next)&&hn(i.prev,i,i.next)!==0)i=i.next;else{if(Nl(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Fl(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=qd(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,y,x,b,C,S,F,_=1;do{for(g=v,v=null,b=null,C=0;g;){for(C++,y=g,S=0,f=0;f<_&&(S++,y=y.nextZ,y);f++);for(F=_;S>0||F>0&&y;)S!==0&&(F===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,S--):(x=y,y=y.nextZ,F--),b?b.nextZ=x:v=x,x.prevZ=b,b=x;g=y}b.nextZ=null,_*=2}while(C>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?Ey(n,i,r,a):Ay(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Nl(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Fl(n=Cy(ss(n),e,t),e,t,i,r,a,2):s===2&&Ry(n,e,t,i,r,a):Fl(ss(n),e,t,i,r,a,1);break}}function Ay(n){let e=n.prev,t=n,i=n.next;if(hn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Ks(r,o,a,l,s,c,m.x,m.y)&&hn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ey(n,e,t,i){let r=n.prev,a=n,s=n.next;if(hn(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,g=qd(p,m,e,t,i),y=qd(v,f,e,t,i),x=n.prevZ,b=n.nextZ;for(;x&&x.z>=g&&b&&b.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Ks(o,h,l,u,c,d,x.x,x.y)&&hn(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==r&&b!==s&&Ks(o,h,l,u,c,d,b.x,b.y)&&hn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Ks(o,h,l,u,c,d,x.x,x.y)&&hn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==r&&b!==s&&Ks(o,h,l,u,c,d,b.x,b.y)&&hn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cy(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!fu(r,a)&&h1(r,i,i.next,a)&&zl(r,a)&&zl(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Nl(i),Nl(i.next),i=n=a),i=i.next}while(i!==n);return ss(i)}function Ry(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Uy(s,o)){let l=u1(s,o);return s=ss(s,s.next),l=ss(l,l.next),Fl(s,e,t,i,r,a,0),void Fl(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Ly(n,e){return n.x-e.x}function Py(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Ks(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),zl(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&Iy(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=u1(t,n);return ss(i,i.next),ss(t,t.next)}function Iy(n,e){return hn(n.prev,n,e.prev)<0&&hn(e.next,n,n.next)<0}function qd(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Dy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ks(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Uy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&h1(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(zl(n,e)&&zl(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(hn(n.prev,n,e.prev)||hn(n,e.prev,e))||fu(n,e)&&hn(n.prev,n,n.next)>0&&hn(e.prev,e,e.next)>0)}function hn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function fu(n,e){return n.x===e.x&&n.y===e.y}function h1(n,e,t,i){let r=lh(hn(n,e,t)),a=lh(hn(n,e,i)),s=lh(hn(t,i,n)),o=lh(hn(t,i,e));return r!==a&&s!==o||!(r!==0||!oh(n,t,e))||!(a!==0||!oh(n,i,e))||!(s!==0||!oh(t,n,i))||!(o!==0||!oh(t,e,i))}function oh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function lh(n){return n>0?1:n<0?-1:0}function zl(n,e){return hn(n.prev,n,n.next)<0?hn(n,e,n.next)>=0&&hn(n,n.prev,e)>=0:hn(n,e,n.prev)<0||hn(n,n.next,e)<0}function u1(n,e){let t=new Xd(n.i,n.x,n.y),i=new Xd(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function cm(n,e,t,i){let r=new Xd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Jr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];hm(e),um(i,e);let s=e.length;t.forEach(hm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,um(i,t[l]);let o=Ty(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function hm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function um(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var wh=class n extends ot{constructor(e=new Ul([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Fy,x,b,C,S,F,_=!1;g&&(x=g.getSpacedPoints(h),_=!0,d=!1,b=g.computeFrenetFrames(h,!1),C=new U,S=new U,F=new U),d||(f=0,p=0,m=0,v=0);let L=o.extractPoints(c),k=L.shape,N=L.holes;if(!Jr.isClockWise(k)){k=k.reverse();for(let z=0,R=N.length;z<R;z++){let O=N[z];Jr.isClockWise(O)&&(N[z]=O.reverse())}}let H=Jr.triangulateShape(k,N),X=k;for(let z=0,R=N.length;z<R;z++){let O=N[z];k=k.concat(O)}function j(z,R,O){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(R,O)}let le=k.length,Z=H.length;function he(z,R,O){let E,I,W,ee=z.x-R.x,B=z.y-R.y,w=O.x-z.x,P=O.y-z.y,G=ee*ee+B*B,K=ee*P-B*w;if(Math.abs(K)>Number.EPSILON){let Q=Math.sqrt(G),se=Math.sqrt(w*w+P*P),J=R.x-B/Q,ue=R.y+ee/Q,xe=((O.x-P/se-J)*P-(O.y+w/se-ue)*w)/(ee*P-B*w);E=J+ee*xe-z.x,I=ue+B*xe-z.y;let ie=E*E+I*I;if(ie<=2)return new be(E,I);W=Math.sqrt(ie/2)}else{let Q=!1;ee>Number.EPSILON?w>Number.EPSILON&&(Q=!0):ee<-Number.EPSILON?w<-Number.EPSILON&&(Q=!0):Math.sign(B)===Math.sign(P)&&(Q=!0),Q?(E=-B,I=ee,W=Math.sqrt(G)):(E=ee,I=B,W=Math.sqrt(G/2))}return new be(E/W,I/W)}let ce=[];for(let z=0,R=X.length,O=R-1,E=z+1;z<R;z++,O++,E++)O===R&&(O=0),E===R&&(E=0),ce[z]=he(X[z],X[O],X[E]);let fe=[],de,q=ce.concat();for(let z=0,R=N.length;z<R;z++){let O=N[z];de=[];for(let E=0,I=O.length,W=I-1,ee=E+1;E<I;E++,W++,ee++)W===I&&(W=0),ee===I&&(ee=0),de[E]=he(O[E],O[W],O[ee]);fe.push(de),q=q.concat(de)}for(let z=0;z<f;z++){let R=z/f,O=p*Math.cos(R*Math.PI/2),E=m*Math.sin(R*Math.PI/2)+v;for(let I=0,W=X.length;I<W;I++){let ee=j(X[I],ce[I],E);re(ee.x,ee.y,-O)}for(let I=0,W=N.length;I<W;I++){let ee=N[I];de=fe[I];for(let B=0,w=ee.length;B<w;B++){let P=j(ee[B],de[B],E);re(P.x,P.y,-O)}}}let ae=m+v;for(let z=0;z<le;z++){let R=d?j(k[z],q[z],ae):k[z];_?(S.copy(b.normals[0]).multiplyScalar(R.x),C.copy(b.binormals[0]).multiplyScalar(R.y),F.copy(x[0]).add(S).add(C),re(F.x,F.y,F.z)):re(R.x,R.y,0)}for(let z=1;z<=h;z++)for(let R=0;R<le;R++){let O=d?j(k[R],q[R],ae):k[R];_?(S.copy(b.normals[z]).multiplyScalar(O.x),C.copy(b.binormals[z]).multiplyScalar(O.y),F.copy(x[z]).add(S).add(C),re(F.x,F.y,F.z)):re(O.x,O.y,u/h*z)}for(let z=f-1;z>=0;z--){let R=z/f,O=p*Math.cos(R*Math.PI/2),E=m*Math.sin(R*Math.PI/2)+v;for(let I=0,W=X.length;I<W;I++){let ee=j(X[I],ce[I],E);re(ee.x,ee.y,u+O)}for(let I=0,W=N.length;I<W;I++){let ee=N[I];de=fe[I];for(let B=0,w=ee.length;B<w;B++){let P=j(ee[B],de[B],E);_?re(P.x,P.y+x[h-1].y,x[h-1].x+O):re(P.x,P.y,u+O)}}}function Y(z,R){let O=z.length;for(;--O>=0;){let E=O,I=O-1;I<0&&(I=z.length-1);for(let W=0,ee=h+2*f;W<ee;W++){let B=le*W,w=le*(W+1);T(R+E+B,R+I+B,R+I+w,R+E+w)}}}function re(z,R,O){l.push(z),l.push(R),l.push(O)}function ge(z,R,O){M(z),M(R),M(O);let E=r.length/3,I=y.generateTopUV(i,r,E-3,E-2,E-1);A(I[0]),A(I[1]),A(I[2])}function T(z,R,O,E){M(z),M(R),M(E),M(R),M(O),M(E);let I=r.length/3,W=y.generateSideWallUV(i,r,I-6,I-3,I-2,I-1);A(W[0]),A(W[1]),A(W[3]),A(W[1]),A(W[2]),A(W[3])}function M(z){r.push(l[3*z+0]),r.push(l[3*z+1]),r.push(l[3*z+2])}function A(z){a.push(z.x),a.push(z.y)}(function(){let z=r.length/3;if(d){let R=0,O=le*R;for(let E=0;E<Z;E++){let I=H[E];ge(I[2]+O,I[1]+O,I[0]+O)}R=h+2*f,O=le*R;for(let E=0;E<Z;E++){let I=H[E];ge(I[0]+O,I[1]+O,I[2]+O)}}else{for(let R=0;R<Z;R++){let O=H[R];ge(O[2],O[1],O[0])}for(let R=0;R<Z;R++){let O=H[R];ge(O[0]+le*h,O[1]+le*h,O[2]+le*h)}}i.addGroup(z,r.length/3-z,0)})(),(function(){let z=r.length/3,R=0;Y(X,R),R+=X.length;for(let O=0,E=N.length;O<E;O++){let I=N[O];Y(I,R),R+=I.length}i.addGroup(z,r.length/3-z,1)})()}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new yh[r.type]().fromJSON(r)),new n(i,e.options)}},Fy={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new be(a,s),new be(o,l),new be(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],v=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new be(s,1-l),new be(c,1-u),new be(d,1-m),new be(v,1-g)]:[new be(o,1-l),new be(h,1-u),new be(p,1-m),new be(f,1-g)]}},Th=class n extends Pa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ah=class n extends Pa{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$t=class n extends ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<c;x++){let b=x*u-a;m.push(b,-y,0),v.push(0,0,1),f.push(x/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,b=y+c*(g+1),C=y+1+c*(g+1),S=y+1+c*g;p.push(x,b,S),p.push(b,C,S)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ia=class n extends ot{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new U,m=new be;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let f=v*(i+1);for(let g=0;g<i;g++){let y=g+f,x=y,b=y+i+1,C=y+i+2,S=y+1;o.push(x,b,S),o.push(b,C,S)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Eh=class n extends ot{constructor(e=new Ul([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Jr.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let y=m[f];Jr.isClockWise(y)===!0&&(m[f]=y.reverse())}let v=Jr.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let y=m[f];p=p.concat(y)}for(let f=0,g=p.length;f<g;f++){let y=p[f];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let f=0,g=v.length;f<g;f++){let y=v[f],x=y[0]+u,b=y[1]+u,C=y[2]+u;i.push(x,b,C),l+=3}}this.setIndex(i),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Wi=class n extends ot{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new U,d=new U,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let y=[],x=g/i,b=0;g===0&&s===0?b=.5/t:g===i&&l===Math.PI&&(b=-.5/t);for(let C=0;C<=t;C++){let S=C/t;u.x=-e*Math.cos(r+S*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+S*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(S+b,1-x),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],b=h[g][y],C=h[g+1][y],S=h[g+1][y+1];(g!==0||s>0)&&p.push(x,b,S),(g!==i-1||l<Math.PI)&&p.push(b,C,S)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ch=class n extends Pa{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},po=class n extends ot{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let v=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let v=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,y=(r+1)*p+m;s.push(v,f,y),s.push(f,g,y)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Rh=class n extends ot{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new U,d=new U,p=new U,m=new U,v=new U,f=new U,g=new U;for(let x=0;x<=i;++x){let b=x/i*a*Math.PI*2;y(b,a,s,e,p),y(b+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let C=0;C<=r;++C){let S=C/r*Math.PI*2,F=-t*Math.cos(S),_=t*Math.sin(S);u.x=p.x+(F*g.x+_*v.x),u.y=p.y+(F*g.y+_*v.y),u.z=p.z+(F*g.z+_*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(C/r)}}for(let x=1;x<=i;x++)for(let b=1;b<=r;b++){let C=(r+1)*(x-1)+(b-1),S=(r+1)*x+(b-1),F=(r+1)*x+b,_=(r+1)*(x-1)+b;o.push(C,S,_),o.push(S,F,_)}function y(x,b,C,S,F){let _=Math.cos(x),L=Math.sin(x),k=C/b*x,N=Math.cos(k);F.x=S*(2+N)*.5*_,F.y=S*(2+N)*L*.5,F.z=S*Math.sin(k)*.5}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Lh=class n extends ot{constructor(e=new Il(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new U,l=new U,c=new be,h=new U,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=s.normals[f],y=s.binormals[f];for(let x=0;x<=r;x++){let b=x/r*Math.PI*2,C=Math.sin(b),S=-Math.cos(b);l.x=S*g.x+C*y.x,l.y=S*g.y+C*y.y,l.z=S*g.z+C*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)c.x=f/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let y=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),b=(r+1)*f+g,C=(r+1)*(f-1)+g;m.push(y,x,C),m.push(x,b,C)}})()})(),this.setIndex(m),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new yh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ph=class extends ot{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new U,a=new U;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),dm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),dm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function dm(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var IM=Object.freeze({__proto__:null,BoxGeometry:Vi,CapsuleGeometry:_h,CircleGeometry:uo,ConeGeometry:Mh,CylinderGeometry:lr,DodecahedronGeometry:bh,EdgesGeometry:Sh,ExtrudeGeometry:wh,IcosahedronGeometry:Th,LatheGeometry:as,OctahedronGeometry:Ah,PlaneGeometry:$t,PolyhedronGeometry:Pa,RingGeometry:Ia,ShapeGeometry:Eh,SphereGeometry:Wi,TetrahedronGeometry:Ch,TorusGeometry:po,TorusKnotGeometry:Rh,TubeGeometry:Lh,WireframeGeometry:Ph});var At=class extends Ca{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ih=class extends Ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dh=class extends Ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ch(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var os=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uh=class extends os{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Od,endingEnd:Od}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case kd:a=e,o=2*t-i;break;case Vd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kd:s=e,l=2*i-t;break;case Vd:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,y=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*v+.5*m,b=p*f-p*v;for(let C=0;C!==o;++C)a[C]=g*s[h+C]+y*s[c+C]+x*s[l+C]+b*s[u+C];return a}},Fh=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},zh=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ch(t,this.TimeBufferType),this.values=ch(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ch(e.times,Array),values:ch(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yl:t=this.InterpolantFactoryMethodDiscrete;break;case dh:t=this.InterpolantFactoryMethodLinear;break;case hh:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yl;case this.InterpolantFactoryMethodLinear:return dh;case this.InterpolantFactoryMethodSmooth:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&zy(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===hh,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Oi.prototype.TimeBufferType=Float32Array,Oi.prototype.ValueBufferType=Float32Array,Oi.prototype.DefaultInterpolation=dh;var Ta=class extends Oi{constructor(e,t,i){super(e,t,i)}};Ta.prototype.ValueTypeName="bool",Ta.prototype.ValueBufferType=Array,Ta.prototype.DefaultInterpolation=yl,Ta.prototype.InterpolantFactoryMethodLinear=void 0,Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Nh=class extends Oi{};Nh.prototype.ValueTypeName="color";var Bh=class extends Oi{};Bh.prototype.ValueTypeName="number";var Oh=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)it.slerpFlat(a,0,s,c-o,s,c,l);return a}},Bl=class extends Oi{InterpolantFactoryMethodLinear(e){return new Oh(this.times,this.values,this.getValueSize(),e)}};Bl.prototype.ValueTypeName="quaternion",Bl.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Oi{constructor(e,t,i){super(e,t,i)}};Aa.prototype.ValueTypeName="string",Aa.prototype.ValueBufferType=Array,Aa.prototype.DefaultInterpolation=yl,Aa.prototype.InterpolantFactoryMethodLinear=void 0,Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Oi{};kh.prototype.ValueTypeName="vector";var jd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Vh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},d1=new Vh,fo=class{constructor(e){this.manager=e!==void 0?e:d1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gh=class extends fo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=jd.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=ro("img");function l(){h(),jd.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var ls=class extends fo{constructor(e){super(e)}load(e,t,i,r){let a=new Xt,s=new Gh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},Ol=class extends Zn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},kl=class extends Ol{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zd=new Ne,pm=new U,fm=new U,$d=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;pm.setFromMatrixPosition(e.matrixWorld),t.position.copy(pm),fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fm),t.updateMatrixWorld(),zd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var DM=new Ne,UM=new U,FM=new U;var Vl=class extends Ra{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yd=class extends $d{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends Ol{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.target=new Zn,this.shadow=new Yd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gl=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var zM=new Ne,NM=new Ne,BM=new Ne;var Hh=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var OM=new U,kM=new it,VM=new U,GM=new U;var HM=new U,WM=new it,qM=new U,XM=new U;var Bp="\\[\\]\\.:\\/",Ny=new RegExp("["+Bp+"]","g"),Nd="[^"+Bp+"]",By="[^"+Bp.replace("\\.","")+"]",Oy=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Nd)+/(WCOD+)?/.source.replace("WCOD",By)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd)+"$"),ky=["material","materials","bones","map"],nn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(e){let t=Oy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);ky.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=class{constructor(n,e,t){let i=t||nn.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray],nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jM=new Float32Array(1);var $M=new Ne;var YM=new be;var ZM=new U,JM=new U;var KM=new U;var QM=new U,eb=new Ne,tb=new Ne;var nb=new U,ib=new Xe,rb=new Xe;var ab=new U,sb=new U,ob=new U;var lb=new U,cb=new Ra;var hb=new gi;var ub=new U;function Op(n,e,t,i){let r=(function(a){switch(a){case cr:case np:return{byteLength:1,components:1};case yo:case ip:case ri:return{byteLength:2,components:1};case su:case ou:return{byteLength:2,components:4};case Ua:case au:case ii:return{byteLength:4,components:1};case rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case _o:case lu:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case _n:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function z1(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Gy(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var mt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ue={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Cr={basic:{uniforms:ai([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:ai([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:ai([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:ai([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:ai([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:ai([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:ai([Ue.points,Ue.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:ai([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:ai([Ue.common,Ue.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:ai([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:ai([Ue.sprite,Ue.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:ai([Ue.common,Ue.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:ai([Ue.lights,Ue.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Cr.physical={uniforms:ai([Cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var mu={r:0,b:0,g:0},ms=new Un,Hy=new Ne;function Wy(n,e,t,i,r,a,s){let o=new Xe(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(mu,zp(n)),i.buffers.color.setClear(mu.r,mu.g,mu.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,y=m(f);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===Xl)?(c===void 0&&(c=new $e(new Vi(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:fs(Cr.backgroundCube.uniforms),vertexShader:Cr.backgroundCube.vertexShader,fragmentShader:Cr.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ms.copy(g.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(ms)),c.material.toneMapped=Pt.getTransfer(y.colorSpace)!==Vt,u===y&&d===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $e(new $t(2,2),new jt({name:"BackgroundMaterial",uniforms:fs(Cr.background.uniforms),vertexShader:Cr.background.vertexShader,fragmentShader:Cr.background.fragmentShader,side:mo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(y.colorSpace)!==Vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function qy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let y=[],x=[],b=[];for(let C=0;C<t;C++)y[C]=0,x[C]=0,b[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:b,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,b=a.enabledAttributes,C=a.attributeDivisors;x[g]=1,b[g]===0&&(n.enableVertexAttribArray(g),b[g]=1),C[g]!==y&&(n.vertexAttribDivisor(g,y),C[g]=y)}function p(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,b=y.length;x<b;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,b,C,S,F){F===!0?n.vertexAttribIPointer(g,y,x,C,S):n.vertexAttribPointer(g,y,x,b,C,S)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,b,C){let S=!1,F=(function(_,L,k){let N=k.wireframe===!0,H=i[_.id];H===void 0&&(H={},i[_.id]=H);let X=H[L.id];X===void 0&&(X={},H[L.id]=X);let j=X[N];return j===void 0&&(j=c(n.createVertexArray()),X[N]=j),j})(b,x,y);a!==F&&(a=F,o(a.object)),S=(function(_,L,k,N){let H=a.attributes,X=L.attributes,j=0,le=k.getAttributes();for(let Z in le)if(le[Z].location>=0){let he=H[Z],ce=X[Z];if(ce===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),he===void 0||he.attribute!==ce||ce&&he.data!==ce.data)return!0;j++}return a.attributesNum!==j||a.index!==N})(g,b,x,C),S&&(function(_,L,k,N){let H={},X=L.attributes,j=0,le=k.getAttributes();for(let Z in le)if(le[Z].location>=0){let he=X[Z];he===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(he=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(he=_.instanceColor));let ce={};ce.attribute=he,he&&he.data&&(ce.data=he.data),H[Z]=ce,j++}a.attributes=H,a.attributesNum=j,a.index=N})(g,b,x,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(S||s)&&(s=!1,(function(_,L,k,N){h();let H=N.attributes,X=k.getAttributes(),j=L.defaultAttributeValues;for(let le in X){let Z=X[le];if(Z.location>=0){let he=H[le];if(he===void 0&&(le==="instanceMatrix"&&_.instanceMatrix&&(he=_.instanceMatrix),le==="instanceColor"&&_.instanceColor&&(he=_.instanceColor)),he!==void 0){let ce=he.normalized,fe=he.itemSize,de=e.get(he);if(de===void 0)continue;let q=de.buffer,ae=de.type,Y=de.bytesPerElement,re=ae===n.INT||ae===n.UNSIGNED_INT||he.gpuType===au;if(he.isInterleavedBufferAttribute){let ge=he.data,T=ge.stride,M=he.offset;if(ge.isInstancedInterleavedBuffer){for(let A=0;A<Z.locationSize;A++)d(Z.location+A,ge.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let A=0;A<Z.locationSize;A++)u(Z.location+A);n.bindBuffer(n.ARRAY_BUFFER,q);for(let A=0;A<Z.locationSize;A++)m(Z.location+A,fe/Z.locationSize,ae,ce,T*Y,(M+fe/Z.locationSize*A)*Y,re)}else{if(he.isInstancedBufferAttribute){for(let ge=0;ge<Z.locationSize;ge++)d(Z.location+ge,he.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ge=0;ge<Z.locationSize;ge++)u(Z.location+ge);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ge=0;ge<Z.locationSize;ge++)m(Z.location+ge,fe/Z.locationSize,ae,ce,fe*Y,fe/Z.locationSize*ge*Y,re)}}else if(j!==void 0){let ce=j[le];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(Z.location,ce);break;case 3:n.vertexAttrib3fv(Z.location,ce);break;case 4:n.vertexAttrib4fv(Z.location,ce);break;default:n.vertexAttrib1fv(Z.location,ce)}}}}p()})(g,y,x,b),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let b=y[x];for(let C in b)l(b[C].object),delete b[C];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let b=y[x];for(let C in b)l(b[C].object),delete b[C];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let b=x[g.id];for(let C in b)l(b[C].object),delete b[C];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Xy(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function jy(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===_n||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==cr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==ii&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function $y(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Tr,o=new Je,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=f.clippingState||null;l.value=x,x=c(p,u,y,d);for(let b=0;b!==y;++b)x[b]=t[b];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function Yy(n){let e=new WeakMap;function t(r,a){return a===nu?r.mapping=us:a===iu&&(r.mapping=ds),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===nu||a===iu){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new oo(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var p1=[.125,.215,.35,.446,.526,.582],$l=20,kp=new Vl,f1=new Xe,Vp=null,Gp=0,Hp=0,Wp=!1,vs=(1+Math.sqrt(5))/2,bo=1/vs,m1=[new U(-vs,bo,0),new U(vs,bo,0),new U(-bo,0,vs),new U(bo,0,vs),new U(0,vs,-bo),new U(0,vs,bo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ys=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Vp=this._renderer.getRenderTarget(),Gp=this._renderer.getActiveCubeFace(),Hp=this._renderer.getActiveMipmapLevel(),Wp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vp,Gp,Hp),this._renderer.xr.enabled=Wp,e.scissorTest=!1,gu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vp=this._renderer.getRenderTarget(),Gp=this._renderer.getActiveCubeFace(),Hp=this._renderer.getActiveMipmapLevel(),Wp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:ri,format:_n,colorSpace:Kr,depthBuffer:!1},r=g1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=g1(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+p1.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>s-4?m=p1[d-s+4-1]:d===0&&(m=0),c.push(m);let v=1/(p-2),f=-v,g=1+v,y=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,b=6,C=3,S=2,F=1,_=new Float32Array(C*b*x),L=new Float32Array(S*b*x),k=new Float32Array(F*b*x);for(let H=0;H<x;H++){let X=H%3*2/3-1,j=H>2?0:-1,le=[X,j,0,X+2/3,j,0,X+2/3,j+1,0,X,j,0,X+2/3,j+1,0,X,j+1,0];_.set(le,C*b*H),L.set(y,S*b*H);let Z=[H,H,H,H,H,H];k.set(Z,F*b*H)}let N=new ot;N.setAttribute("position",new tt(_,C)),N.setAttribute("uv",new tt(L,S)),N.setAttribute("faceIndex",new tt(k,F)),o.push(N),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array($l),h=new U(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:$l,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:e0(),fragmentShader:`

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
		`,blending:Da,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,kp)}_sceneToCubeUV(e,t,i,r){let a=new Pn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(f1),l.toneMapping=ia,l.autoClear=!1;let u=new vi({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1}),d=new $e(new Vi,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(f1),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):f===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;gu(r,f*g,v>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===us||e.mapping===ds;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=y1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=v1());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new $e(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;gu(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,kp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=m1[(r-a-1)%m1.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new $e(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,v=isFinite(a)?1+Math.floor(3*m):$l;v>$l&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let b=0;b<$l;++b){let C=b/m,S=Math.exp(-C*C/2);f.push(S),b===0?g+=S:b<v&&(g+=2*S)}for(let b=0;b<f.length;b++)f[b]=f[b]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[r];gu(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,kp)}};function g1(n,e,t){let i=new mi(n,e,t);return i.texture.mapping=Xl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function v1(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:e0(),fragmentShader:`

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
		`,blending:Da,depthTest:!1,depthWrite:!1})}function y1(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:e0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Da,depthTest:!1,depthWrite:!1})}function e0(){return`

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
	`}function Zy(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===nu||a===iu,o=a===us||a===ds;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new ys(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new ys(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Jy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ps("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ky(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let y=v[f+0],x=v[f+1],b=v[f+2];c.push(y,x,x,b,b,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let y=f+0,x=f+1,b=f+2;c.push(y,x,x,b,b,y)}}}let p=new(Fp(c)?wl:Sl)(c,1);p.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Qy(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function ex(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function tx(n,e,t){let i=new WeakMap,r=new je;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let _=function(){S.dispose(),i.delete(s),s.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*b*4*h),S=new Ea(C,x,b,h);S.type=ii,S.needsUpdate=!0;let F=4*y;for(let L=0;L<h;L++){let k=v[L],N=f[L],H=g[L],X=x*b*4*L;for(let j=0;j<k.count;j++){let le=j*F;d===!0&&(r.fromBufferAttribute(k,j),C[X+le+0]=r.x,C[X+le+1]=r.y,C[X+le+2]=r.z,C[X+le+3]=0),p===!0&&(r.fromBufferAttribute(N,j),C[X+le+4]=r.x,C[X+le+5]=r.y,C[X+le+6]=r.z,C[X+le+7]=0),m===!0&&(r.fromBufferAttribute(H,j),C[X+le+8]=r.x,C[X+le+9]=r.y,C[X+le+10]=r.z,C[X+le+11]=H.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new be(x,b)},i.set(s,u),s.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function nx(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var N1=new Xt,x1=new Cl(1,1),B1=new Ea,O1=new ao,k1=new Tl,_1=[],M1=[],b1=new Float32Array(16),S1=new Float32Array(9),w1=new Float32Array(4);function wo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=_1[r];if(a===void 0&&(a=new Float32Array(r),_1[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xu(n,e){let t=M1[e];t===void 0&&(t=new Int32Array(e),M1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2fv(this.addr,e),zn(t,e)}}function ax(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;n.uniform3fv(this.addr,e),zn(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4fv(this.addr,e),zn(t,e)}}function ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(Fn(t,i))return;w1.set(i),n.uniformMatrix2fv(this.addr,!1,w1),zn(t,i)}}function lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(Fn(t,i))return;S1.set(i),n.uniformMatrix3fv(this.addr,!1,S1),zn(t,i)}}function cx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(Fn(t,i))return;b1.set(i),n.uniformMatrix4fv(this.addr,!1,b1),zn(t,i)}}function hx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ux(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2iv(this.addr,e),zn(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3iv(this.addr,e),zn(t,e)}}function px(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4iv(this.addr,e),zn(t,e)}}function fx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2uiv(this.addr,e),zn(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3uiv(this.addr,e),zn(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4uiv(this.addr,e),zn(t,e)}}function yx(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(x1.compareFunction=Dp,a=x1):a=N1,t.setTexture2D(e||a,r)}function xx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||O1,r)}function _x(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||k1,r)}function Mx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||B1,r)}function bx(n,e){n.uniform1fv(this.addr,e)}function Sx(n,e){let t=wo(e,this.size,2);n.uniform2fv(this.addr,t)}function wx(n,e){let t=wo(e,this.size,3);n.uniform3fv(this.addr,t)}function Tx(n,e){let t=wo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ax(n,e){let t=wo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ex(n,e){let t=wo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cx(n,e){let t=wo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rx(n,e){n.uniform1iv(this.addr,e)}function Lx(n,e){n.uniform2iv(this.addr,e)}function Px(n,e){n.uniform3iv(this.addr,e)}function Ix(n,e){n.uniform4iv(this.addr,e)}function Dx(n,e){n.uniform1uiv(this.addr,e)}function Ux(n,e){n.uniform2uiv(this.addr,e)}function Fx(n,e){n.uniform3uiv(this.addr,e)}function zx(n,e){n.uniform4uiv(this.addr,e)}function Nx(n,e,t){let i=this.cache,r=e.length,a=xu(t,r);Fn(i,a)||(n.uniform1iv(this.addr,a),zn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||N1,a[s])}function Bx(n,e,t){let i=this.cache,r=e.length,a=xu(t,r);Fn(i,a)||(n.uniform1iv(this.addr,a),zn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||O1,a[s])}function Ox(n,e,t){let i=this.cache,r=e.length,a=xu(t,r);Fn(i,a)||(n.uniform1iv(this.addr,a),zn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||k1,a[s])}function kx(n,e,t){let i=this.cache,r=e.length,a=xu(t,r);Fn(i,a)||(n.uniform1iv(this.addr,a),zn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||B1,a[s])}var Xp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return ix;case 35664:return rx;case 35665:return ax;case 35666:return sx;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return fx;case 36294:return mx;case 36295:return gx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return Mx}})(t.type)}},jp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return bx;case 35664:return Sx;case 35665:return wx;case 35666:return Tx;case 35674:return Ax;case 35675:return Ex;case 35676:return Cx;case 5124:case 35670:return Rx;case 35667:case 35671:return Lx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Dx;case 36294:return Ux;case 36295:return Fx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return kx}})(t.type)}},$p=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},qp=/(\w+)(\])?(\[|\.)?/g;function T1(n,e){n.seq.push(e),n.map[e.id]=e}function Vx(n,e,t){let i=n.name,r=i.length;for(qp.lastIndex=0;;){let a=qp.exec(i),s=qp.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){T1(t,c===void 0?new Xp(o,n,e):new jp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new $p(o),T1(t,h)),t=h}}}var So=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Vx(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function A1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gx=0,E1=new Je;function C1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Hx(n,e){let t=(function(i){Pt._getMatrix(E1,Pt.workingColorSpace,i);let r=`mat3( ${E1.elements.map((a=>a.toFixed(4)))} )`;switch(Pt.getTransfer(i)){case xl:return[r,"LinearTransferOETF"];case Vt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wx(n,e){let t;switch(e){case Um:t="Linear";break;case Fm:t="Reinhard";break;case zm:t="Cineon";break;case tu:t="ACESFilmic";break;case Bm:t="AgX";break;case Om:t="Neutral";break;case Nm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vu=new U;function qx(){return Pt.getLuminanceCoefficients(vu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${vu.x.toFixed(4)}, ${vu.y.toFixed(4)}, ${vu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yl(n){return n!==""}function R1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function L1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yp(n){return n.replace(Xx,$x)}var jx=new Map;function $x(n,e){let t=mt[e];if(t===void 0){let i=jx.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Yp(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P1(n){return n.replace(Yx,Zx)}function Zx(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function I1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Jx(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(N){let H="SHADOWMAP_TYPE_BASIC";return N.shadowMapType===Jd?H="SHADOWMAP_TYPE_PCF":N.shadowMapType===Wh?H="SHADOWMAP_TYPE_PCF_SOFT":N.shadowMapType===Er&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(N){let H="ENVMAP_TYPE_CUBE";if(N.envMap)switch(N.envMapMode){case us:case ds:H="ENVMAP_TYPE_CUBE";break;case Xl:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(N){let H="ENVMAP_MODE_REFLECTION";return N.envMap&&N.envMapMode===ds&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(N){let H="ENVMAP_BLENDING_NONE";if(N.envMap)switch(N.combine){case Pm:H="ENVMAP_BLENDING_MULTIPLY";break;case Im:H="ENVMAP_BLENDING_MIX";break;case Dm:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(N){let H=N.envMapCubeUVHeight;if(H===null)return null;let X=Math.log2(H)-2,j=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:j,maxMip:X}})(t),p=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yl).join(`
`)})(t),m=(function(N){let H=[];for(let X in N){let j=N[X];j!==!1&&H.push("#define "+X+" "+j)}return H.join(`
`)})(a),v=r.createProgram(),f,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yl).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yl).join(`
`),g.length>0&&(g+=`
`)):(f=[I1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yl).join(`
`),g=[I1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ia?"#define TONE_MAPPING":"",t.toneMapping!==ia?mt.tonemapping_pars_fragment:"",t.toneMapping!==ia?Wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Hx("linearToOutputTexel",t.outputColorSpace),qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yl).join(`
`)),s=Yp(s),s=R1(s,t),s=L1(s,t),o=Yp(o),o=R1(o,t),o=L1(o,t),s=P1(s),o=P1(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Up?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+f+s,b=y+g+o,C=A1(r,r.VERTEX_SHADER,x),S=A1(r,r.FRAGMENT_SHADER,b);function F(N){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(v).trim(),X=r.getShaderInfoLog(C).trim(),j=r.getShaderInfoLog(S).trim(),le=!0,Z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(le=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,C,S);else{let he=C1(r,C,"vertex"),ce=C1(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+he+`
`+ce)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):X!==""&&j!==""||(Z=!1);Z&&(N.diagnostics={runnable:le,programLog:H,vertexShader:{log:X,prefix:f},fragmentShader:{log:j,prefix:g}})}r.deleteShader(C),r.deleteShader(S),_=new So(r,v),L=(function(H,X){let j={},le=H.getProgramParameter(X,H.ACTIVE_ATTRIBUTES);for(let Z=0;Z<le;Z++){let he=H.getActiveAttrib(X,Z),ce=he.name,fe=1;he.type===H.FLOAT_MAT2&&(fe=2),he.type===H.FLOAT_MAT3&&(fe=3),he.type===H.FLOAT_MAT4&&(fe=4),j[ce]={type:he.type,location:H.getAttribLocation(X,ce),locationSize:fe}}return j})(r,v)}let _,L;r.attachShader(v,C),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return _===void 0&&F(this),_},this.getAttributes=function(){return L===void 0&&F(this),L};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(v,37297)),k},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=S,this}var Kx=0,Zp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jp(e),t.set(e,i)),i}},Jp=class{constructor(e){this.id=Kx++,this.code=e,this.usedTimes=0}};function Qx(n,e,t,i,r,a,s){let o=new bl,l=new Zp,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,y,x,b){let C=x.fog,S=b.geometry,F=f.isMeshStandardMaterial?x.environment:null,_=(f.isMeshStandardMaterial?t:e).get(f.envMap||F),L=_&&_.mapping===Xl?_.image.height:null,k=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let N=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,H=N!==void 0?N.length:0,X,j,le,Z,he=0;if(S.morphAttributes.position!==void 0&&(he=1),S.morphAttributes.normal!==void 0&&(he=2),S.morphAttributes.color!==void 0&&(he=3),k){let Ot=Cr[k];X=Ot.vertexShader,j=Ot.fragmentShader}else X=f.vertexShader,j=f.fragmentShader,l.update(f),le=l.getVertexShaderID(f),Z=l.getFragmentShaderID(f);let ce=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),de=b.isInstancedMesh===!0,q=b.isBatchedMesh===!0,ae=!!f.map,Y=!!f.matcap,re=!!_,ge=!!f.aoMap,T=!!f.lightMap,M=!!f.bumpMap,A=!!f.normalMap,z=!!f.displacementMap,R=!!f.emissiveMap,O=!!f.metalnessMap,E=!!f.roughnessMap,I=f.anisotropy>0,W=f.clearcoat>0,ee=f.dispersion>0,B=f.iridescence>0,w=f.sheen>0,P=f.transmission>0,G=I&&!!f.anisotropyMap,K=W&&!!f.clearcoatMap,Q=W&&!!f.clearcoatNormalMap,se=W&&!!f.clearcoatRoughnessMap,J=B&&!!f.iridescenceMap,ue=B&&!!f.iridescenceThicknessMap,xe=w&&!!f.sheenColorMap,ie=w&&!!f.sheenRoughnessMap,Me=!!f.specularMap,Ie=!!f.specularColorMap,Fe=!!f.specularIntensityMap,Ee=P&&!!f.transmissionMap,Le=P&&!!f.thicknessMap,Be=!!f.gradientMap,_t=!!f.alphaMap,Mt=f.alphaTest>0,lt=!!f.alphaHash,nt=!!f.extensions,pt=ia;f.toneMapped&&(ce!==null&&ce.isXRRenderTarget!==!0||(pt=n.toneMapping));let $={shaderID:k,shaderType:f.type,shaderName:f.name,vertexShader:X,fragmentShader:j,defines:f.defines,customVertexShaderID:le,customFragmentShaderID:Z,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:q,batchingColor:q&&b._colorsTexture!==null,instancing:de,instancingColor:de&&b.instanceColor!==null,instancingMorph:de&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Kr,alphaToCoverage:!!f.alphaToCoverage,map:ae,matcap:Y,envMap:re,envMapMode:re&&_.mapping,envMapCubeUVHeight:L,aoMap:ge,lightMap:T,bumpMap:M,normalMap:A,displacementMap:d&&z,emissiveMap:R,normalMapObjectSpace:A&&f.normalMapType===Zm,normalMapTangentSpace:A&&f.normalMapType===Ym,metalnessMap:O,roughnessMap:E,anisotropy:I,anisotropyMap:G,clearcoat:W,clearcoatMap:K,clearcoatNormalMap:Q,clearcoatRoughnessMap:se,dispersion:ee,iridescence:B,iridescenceMap:J,iridescenceThicknessMap:ue,sheen:w,sheenColorMap:xe,sheenRoughnessMap:ie,specularMap:Me,specularColorMap:Ie,specularIntensityMap:Fe,transmission:P,transmissionMap:Ee,thicknessMap:Le,gradientMap:Be,opaque:f.transparent===!1&&f.blending===Hl&&f.alphaToCoverage===!1,alphaMap:_t,alphaTest:Mt,alphaHash:lt,combine:f.combine,mapUv:ae&&v(f.map.channel),aoMapUv:ge&&v(f.aoMap.channel),lightMapUv:T&&v(f.lightMap.channel),bumpMapUv:M&&v(f.bumpMap.channel),normalMapUv:A&&v(f.normalMap.channel),displacementMapUv:z&&v(f.displacementMap.channel),emissiveMapUv:R&&v(f.emissiveMap.channel),metalnessMapUv:O&&v(f.metalnessMap.channel),roughnessMapUv:E&&v(f.roughnessMap.channel),anisotropyMapUv:G&&v(f.anisotropyMap.channel),clearcoatMapUv:K&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:Q&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:ie&&v(f.sheenRoughnessMap.channel),specularMapUv:Me&&v(f.specularMap.channel),specularColorMapUv:Ie&&v(f.specularColorMap.channel),specularIntensityMapUv:Fe&&v(f.specularIntensityMap.channel),transmissionMapUv:Ee&&v(f.transmissionMap.channel),thicknessMapUv:Le&&v(f.thicknessMap.channel),alphaMapUv:_t&&v(f.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(A||I),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!S.attributes.uv&&(ae||_t),fog:!!C,useFog:f.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:fe,skinning:b.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:he,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:ae&&f.map.isVideoTexture===!0&&Pt.getTransfer(f.map.colorSpace)===Vt,decodeVideoTextureEmissive:R&&f.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(f.emissiveMap.colorSpace)===Vt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===kt,flipSided:f.side===yi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:nt&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&f.extensions.multiDraw===!0||q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return $.vertexUv1s=c.has(1),$.vertexUv2s=c.has(2),$.vertexUv3s=c.has(3),c.clear(),$},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)g.push(y),g.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,f),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],y;if(g){let x=Cr[g];y=c1.clone(x.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,g){let y;for(let x=0,b=h.length;x<b;x++){let C=h[x];if(C.cacheKey===g){y=C,++y.usedTimes;break}}return y===void 0&&(y=new Jx(n,g,f,a),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function e2(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function t2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function D1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function U1(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||t2),i.length>1&&i.sort(o||D1),r.length>1&&r.sort(o||D1)}}}function n2(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new U1,n.set(e,[r])):t>=i.length?(r=new U1,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function i2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Xe};break;case"SpotLight":t={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U}}return n[e.id]=t,t}}}var r2=0;function a2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function s2(n){let e=new i2,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new U);let r=new U,a=new Ne,s=new Ne;return{setup:function(o){let l=0,c=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,y=0,x=0,b=0,C=0;o.sort(a2);for(let F=0,_=o.length;F<_;F++){let L=o[F],k=L.color,N=L.intensity,H=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)l+=k.r*N,c+=k.g*N,h+=k.b*N;else if(L.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(L.sh.coefficients[j],N);C++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let le=L.shadow,Z=t.get(L);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,i.directionalShadow[u]=Z,i.directionalShadowMap[u]=X,i.directionalShadowMatrix[u]=L.shadow.matrix,f++}i.directional[u]=j,u++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(k).multiplyScalar(N),j.distance=H,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[p]=j;let le=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,le.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[p]=le.matrix,L.castShadow){let Z=t.get(L);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,i.spotShadow[p]=Z,i.spotShadowMap[p]=X,y++}p++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(k).multiplyScalar(N),j.halfWidth.set(.5*L.width,0,0),j.halfHeight.set(0,.5*L.height,0),i.rectArea[m]=j,m++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let le=L.shadow,Z=t.get(L);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,Z.shadowCameraNear=le.camera.near,Z.shadowCameraFar=le.camera.far,i.pointShadow[d]=Z,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=L.shadow.matrix,g++}i.point[d]=j,d++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(N),j.groundColor.copy(L.groundColor).multiplyScalar(N),i.hemi[v]=j,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let S=i.hash;S.directionalLength===u&&S.pointLength===d&&S.spotLength===p&&S.rectAreaLength===m&&S.hemiLength===v&&S.numDirectionalShadows===f&&S.numPointShadows===g&&S.numSpotShadows===y&&S.numSpotMaps===x&&S.numLightProbes===C||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=C,S.directionalLength=u,S.pointLength=d,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=v,S.numDirectionalShadows=f,S.numPointShadows=g,S.numSpotShadows=y,S.numSpotMaps=x,S.numLightProbes=C,i.version=r2++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),p++}}},state:i}}function F1(n){let e=new s2(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function o2(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new F1(n),e.set(t,[a])):i>=r.length?(a=new F1(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function l2(n,e,t){let i=new na,r=new be,a=new be,s=new je,o=new Ih({depthPacking:$m}),l=new Dh,c={},h=t.maxTextureSize,u={[mo]:yi,[yi]:mo,[kt]:kt},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ot;m.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jd;let g=this.type;function y(S,F){let _=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new mi(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(F,null,_,d,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(F,null,_,p,v,null)}function x(S,F,_,L){let k=null,N=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)k=N;else if(k=_.isPointLight===!0?l:o,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let H=k.uuid,X=F.uuid,j=c[H];j===void 0&&(j={},c[H]=j);let le=j[X];le===void 0&&(le=k.clone(),j[X]=le,F.addEventListener("dispose",C)),k=le}return k.visible=F.visible,k.wireframe=F.wireframe,k.side=L===Er?F.shadowSide!==null?F.shadowSide:F.side:F.shadowSide!==null?F.shadowSide:u[F.side],k.alphaMap=F.alphaMap,k.alphaTest=F.alphaTest,k.map=F.map,k.clipShadows=F.clipShadows,k.clippingPlanes=F.clippingPlanes,k.clipIntersection=F.clipIntersection,k.displacementMap=F.displacementMap,k.displacementScale=F.displacementScale,k.displacementBias=F.displacementBias,k.wireframeLinewidth=F.wireframeLinewidth,k.linewidth=F.linewidth,_.isPointLight===!0&&k.isMeshDistanceMaterial===!0&&(n.properties.get(k).light=_),k}function b(S,F,_,L,k){if(S.visible===!1)return;if(S.layers.test(F.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&k===Er)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let H=e.update(S),X=S.material;if(Array.isArray(X)){let j=H.groups;for(let le=0,Z=j.length;le<Z;le++){let he=j[le],ce=X[he.materialIndex];if(ce&&ce.visible){let fe=x(S,ce,L,k);S.onBeforeShadow(n,S,F,_,H,fe,he),n.renderBufferDirect(_,null,H,fe,S,he),S.onAfterShadow(n,S,F,_,H,fe,he)}}}else if(X.visible){let j=x(S,X,L,k);S.onBeforeShadow(n,S,F,_,H,j,null),n.renderBufferDirect(_,null,H,j,S,null),S.onAfterShadow(n,S,F,_,H,j,null)}}let N=S.children;for(let H=0,X=N.length;H<X;H++)b(N[H],F,_,L,k)}function C(S){S.target.removeEventListener("dispose",C);for(let F in c){let _=c[F],L=S.target.uuid;L in _&&(_[L].dispose(),delete _[L])}}this.render=function(S,F,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let L=n.getRenderTarget(),k=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Da),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let X=g!==Er&&this.type===Er,j=g===Er&&this.type!==Er;for(let le=0,Z=S.length;le<Z;le++){let he=S[le],ce=he.shadow;if(ce===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(ce.autoUpdate===!1&&ce.needsUpdate===!1)continue;r.copy(ce.mapSize);let fe=ce.getFrameExtents();if(r.multiply(fe),a.copy(ce.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/fe.x),r.x=a.x*fe.x,ce.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/fe.y),r.y=a.y*fe.y,ce.mapSize.y=a.y)),ce.map===null||X===!0||j===!0){let q=this.type!==Er?{minFilter:ki,magFilter:ki}:{};ce.map!==null&&ce.map.dispose(),ce.map=new mi(r.x,r.y,q),ce.map.texture.name=he.name+".shadowMap",ce.camera.updateProjectionMatrix()}n.setRenderTarget(ce.map),n.clear();let de=ce.getViewportCount();for(let q=0;q<de;q++){let ae=ce.getViewport(q);s.set(a.x*ae.x,a.y*ae.y,a.x*ae.z,a.y*ae.w),H.viewport(s),ce.updateMatrices(he,q),i=ce.getFrustum(),b(F,_,ce.camera,he,this.type)}ce.isPointLightShadow!==!0&&this.type===Er&&y(ce,_),ce.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(L,k,N)}}var c2={[$h]:Yh,[Zh]:Qh,[Jh]:eu,[ql]:Kh,[Yh]:$h,[Qh]:Zh,[eu]:Jh,[Kh]:ql};function h2(n,e){let t=new function(){let E=!1,I=new je,W=null,ee=new je(0,0,0,0);return{setMask:function(B){W===B||E||(n.colorMask(B,B,B,B),W=B)},setLocked:function(B){E=B},setClear:function(B,w,P,G,K){K===!0&&(B*=G,w*=G,P*=G),I.set(B,w,P,G),ee.equals(I)===!1&&(n.clearColor(B,w,P,G),ee.copy(I))},reset:function(){E=!1,W=null,ee.set(-1,0,0,0)}}},i=new function(){let E=!1,I=!1,W=null,ee=null,B=null;return{setReversed:function(w){if(I!==w){let P=e.get("EXT_clip_control");I?P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT):P.clipControlEXT(P.LOWER_LEFT_EXT,P.NEGATIVE_ONE_TO_ONE_EXT);let G=B;B=null,this.setClear(G)}I=w},getReversed:function(){return I},setTest:function(w){w?re(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(w){W===w||E||(n.depthMask(w),W=w)},setFunc:function(w){if(I&&(w=c2[w]),ee!==w){switch(w){case $h:n.depthFunc(n.NEVER);break;case Yh:n.depthFunc(n.ALWAYS);break;case Zh:n.depthFunc(n.LESS);break;case ql:n.depthFunc(n.LEQUAL);break;case Jh:n.depthFunc(n.EQUAL);break;case Kh:n.depthFunc(n.GEQUAL);break;case Qh:n.depthFunc(n.GREATER);break;case eu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=w}},setLocked:function(w){E=w},setClear:function(w){B!==w&&(I&&(w=1-w),n.clearDepth(w),B=w)},reset:function(){E=!1,W=null,ee=null,B=null,I=!1}}},r=new function(){let E=!1,I=null,W=null,ee=null,B=null,w=null,P=null,G=null,K=null;return{setTest:function(Q){E||(Q?re(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(Q){I===Q||E||(n.stencilMask(Q),I=Q)},setFunc:function(Q,se,J){W===Q&&ee===se&&B===J||(n.stencilFunc(Q,se,J),W=Q,ee=se,B=J)},setOp:function(Q,se,J){w===Q&&P===se&&G===J||(n.stencilOp(Q,se,J),w=Q,P=se,G=J)},setLocked:function(Q){E=Q},setClear:function(Q){K!==Q&&(n.clearStencil(Q),K=Q)},reset:function(){E=!1,I=null,W=null,ee=null,B=null,w=null,P=null,G=null,K=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,b=new Xe(0,0,0),C=0,S=!1,F=null,_=null,L=null,k=null,N=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,j=0,le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(le)[1]),X=j>=1):le.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),X=j>=2);let Z=null,he={},ce=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),de=new je().fromArray(ce),q=new je().fromArray(fe);function ae(E,I,W,ee){let B=new Uint8Array(4),w=n.createTexture();n.bindTexture(E,w),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let P=0;P<W;P++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(I,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,B):n.texImage2D(I+P,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,B);return w}let Y={};function re(E){o[E]!==!0&&(n.enable(E),o[E]=!0)}function ge(E){o[E]!==!1&&(n.disable(E),o[E]=!1)}Y[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),re(n.DEPTH_TEST),i.setFunc(ql),z(!1),R(Zd),re(n.CULL_FACE),A(Da);let T={[vo]:n.FUNC_ADD,[vm]:n.FUNC_SUBTRACT,[ym]:n.FUNC_REVERSE_SUBTRACT};T[xm]=n.MIN,T[_m]=n.MAX;let M={[hs]:n.ZERO,[qh]:n.ONE,[Xh]:n.SRC_COLOR,[jh]:n.SRC_ALPHA,[Am]:n.SRC_ALPHA_SATURATE,[wm]:n.DST_COLOR,[bm]:n.DST_ALPHA,[Mm]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[Tm]:n.ONE_MINUS_DST_COLOR,[Sm]:n.ONE_MINUS_DST_ALPHA,[Em]:n.CONSTANT_COLOR,[Cm]:n.ONE_MINUS_CONSTANT_COLOR,[Rm]:n.CONSTANT_ALPHA,[Lm]:n.ONE_MINUS_CONSTANT_ALPHA};function A(E,I,W,ee,B,w,P,G,K,Q){if(E!==Da){if(d===!1&&(re(n.BLEND),d=!0),E===go)B=B||I,w=w||W,P=P||ee,I===m&&B===g||(n.blendEquationSeparate(T[I],T[B]),m=I,g=B),W===v&&ee===f&&w===y&&P===x||(n.blendFuncSeparate(M[W],M[ee],M[w],M[P]),v=W,f=ee,y=w,x=P),G.equals(b)!==!1&&K===C||(n.blendColor(G.r,G.g,G.b,K),b.copy(G),C=K),p=E,S=!1;else if(E!==p||Q!==S){if(m===vo&&g===vo||(n.blendEquation(n.FUNC_ADD),m=vo,g=vo),Q)switch(E){case Hl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kd:n.blendFunc(n.ONE,n.ONE);break;case Qd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ep:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case Hl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Qd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ep:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}v=null,f=null,y=null,x=null,b.set(0,0,0),C=0,p=E,S=Q}}else d===!0&&(ge(n.BLEND),d=!1)}function z(E){F!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),F=E)}function R(E){E!==mm?(re(n.CULL_FACE),E!==_&&(E===Zd?n.cullFace(n.BACK):E===gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),_=E}function O(E,I,W){E?(re(n.POLYGON_OFFSET_FILL),k===I&&N===W||(n.polygonOffset(I,W),k=I,N=W)):ge(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:re,disable:ge,bindFramebuffer:function(E,I){return l[E]!==I&&(n.bindFramebuffer(E,I),l[E]=I,E===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=I),E===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(E,I){let W=h,ee=!1;if(E){W=c.get(I),W===void 0&&(W=[],c.set(I,W));let B=E.textures;if(W.length!==B.length||W[0]!==n.COLOR_ATTACHMENT0){for(let w=0,P=B.length;w<P;w++)W[w]=n.COLOR_ATTACHMENT0+w;W.length=B.length,ee=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,ee=!0);ee&&n.drawBuffers(W)},useProgram:function(E){return u!==E&&(n.useProgram(E),u=E,!0)},setBlending:A,setMaterial:function(E,I){E.side===kt?ge(n.CULL_FACE):re(n.CULL_FACE);let W=E.side===yi;I&&(W=!W),z(W),E.blending===Hl&&E.transparent===!1?A(Da):A(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),i.setFunc(E.depthFunc),i.setTest(E.depthTest),i.setMask(E.depthWrite),t.setMask(E.colorWrite);let ee=E.stencilWrite;r.setTest(ee),ee&&(r.setMask(E.stencilWriteMask),r.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),r.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),O(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:z,setCullFace:R,setLineWidth:function(E){E!==L&&(X&&n.lineWidth(E),L=E)},setPolygonOffset:O,setScissorTest:function(E){E?re(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=n.TEXTURE0+H-1),Z!==E&&(n.activeTexture(E),Z=E)},bindTexture:function(E,I,W){W===void 0&&(W=Z===null?n.TEXTURE0+H-1:Z);let ee=he[W];ee===void 0&&(ee={type:void 0,texture:void 0},he[W]=ee),ee.type===E&&ee.texture===I||(Z!==W&&(n.activeTexture(W),Z=W),n.bindTexture(E,I||Y[E]),ee.type=E,ee.texture=I)},unbindTexture:function(){let E=he[Z];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,I){let W=s.get(I);W===void 0&&(W=new WeakMap,s.set(I,W));let ee=W.get(E);ee===void 0&&(ee=n.getUniformBlockIndex(I,E.name),W.set(E,ee))},uniformBlockBinding:function(E,I){let W=s.get(I).get(E);a.get(I)!==W&&(n.uniformBlockBinding(I,W,E.__bindingPointIndex),a.set(I,W))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){de.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),de.copy(E))},viewport:function(E){q.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),q.copy(E))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},Z=null,he={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,b=new Xe(0,0,0),C=0,S=!1,F=null,_=null,L=null,k=null,N=null,de.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function u2(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,M){return p?new OffscreenCanvas(T,M):ro("canvas")}function v(T,M,A){let z=1,R=ge(T);if((R.width>A||R.height>A)&&(z=A/Math.max(R.width,R.height)),z<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let O=Math.floor(z*R.width),E=Math.floor(z*R.height);u===void 0&&(u=m(O,E));let I=M?m(O,E):u;return I.width=O,I.height=E,I.getContext("2d").drawImage(T,0,0,O,E),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+O+"x"+E+")."),I}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),T}return T}function f(T){return T.generateMipmaps}function g(T){n.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(T,M,A,z,R=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let O=M;if(M===n.RED&&(A===n.FLOAT&&(O=n.R32F),A===n.HALF_FLOAT&&(O=n.R16F),A===n.UNSIGNED_BYTE&&(O=n.R8)),M===n.RED_INTEGER&&(A===n.UNSIGNED_BYTE&&(O=n.R8UI),A===n.UNSIGNED_SHORT&&(O=n.R16UI),A===n.UNSIGNED_INT&&(O=n.R32UI),A===n.BYTE&&(O=n.R8I),A===n.SHORT&&(O=n.R16I),A===n.INT&&(O=n.R32I)),M===n.RG&&(A===n.FLOAT&&(O=n.RG32F),A===n.HALF_FLOAT&&(O=n.RG16F),A===n.UNSIGNED_BYTE&&(O=n.RG8)),M===n.RG_INTEGER&&(A===n.UNSIGNED_BYTE&&(O=n.RG8UI),A===n.UNSIGNED_SHORT&&(O=n.RG16UI),A===n.UNSIGNED_INT&&(O=n.RG32UI),A===n.BYTE&&(O=n.RG8I),A===n.SHORT&&(O=n.RG16I),A===n.INT&&(O=n.RG32I)),M===n.RGB_INTEGER&&(A===n.UNSIGNED_BYTE&&(O=n.RGB8UI),A===n.UNSIGNED_SHORT&&(O=n.RGB16UI),A===n.UNSIGNED_INT&&(O=n.RGB32UI),A===n.BYTE&&(O=n.RGB8I),A===n.SHORT&&(O=n.RGB16I),A===n.INT&&(O=n.RGB32I)),M===n.RGBA_INTEGER&&(A===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),A===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),A===n.UNSIGNED_INT&&(O=n.RGBA32UI),A===n.BYTE&&(O=n.RGBA8I),A===n.SHORT&&(O=n.RGBA16I),A===n.INT&&(O=n.RGBA32I)),M===n.RGB&&A===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),M===n.RGBA){let E=R?xl:Pt.getTransfer(z);A===n.FLOAT&&(O=n.RGBA32F),A===n.HALF_FLOAT&&(O=n.RGBA16F),A===n.UNSIGNED_BYTE&&(O=E===Vt?n.SRGB8_ALPHA8:n.RGBA8),A===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),A===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return O!==n.R16F&&O!==n.R32F&&O!==n.RG16F&&O!==n.RG32F&&O!==n.RGBA16F&&O!==n.RGBA32F||e.get("EXT_color_buffer_float"),O}function b(T,M){let A;return T?M===null||M===Ua||M===xo?A=n.DEPTH24_STENCIL8:M===ii?A=n.DEPTH32F_STENCIL8:M===yo&&(A=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ua||M===xo?A=n.DEPTH_COMPONENT24:M===ii?A=n.DEPTH_COMPONENT32F:M===yo&&(A=n.DEPTH_COMPONENT16),A}function C(T,M){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==ki&&T.minFilter!==Dn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function S(T){let M=T.target;M.removeEventListener("dispose",S),(function(A){let z=i.get(A);if(z.__webglInit===void 0)return;let R=A.source,O=d.get(R);if(O){let E=O[z.__cacheKey];E.usedTimes--,E.usedTimes===0&&_(A),Object.keys(O).length===0&&d.delete(R)}i.remove(A)})(M),M.isVideoTexture&&h.delete(M)}function F(T){let M=T.target;M.removeEventListener("dispose",F),(function(A){let z=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(z.__webglFramebuffer[O]))for(let E=0;E<z.__webglFramebuffer[O].length;E++)n.deleteFramebuffer(z.__webglFramebuffer[O][E]);else n.deleteFramebuffer(z.__webglFramebuffer[O]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[O])}else{if(Array.isArray(z.__webglFramebuffer))for(let O=0;O<z.__webglFramebuffer.length;O++)n.deleteFramebuffer(z.__webglFramebuffer[O]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let O=0;O<z.__webglColorRenderbuffer.length;O++)z.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[O]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let R=A.textures;for(let O=0,E=R.length;O<E;O++){let I=i.get(R[O]);I.__webglTexture&&(n.deleteTexture(I.__webglTexture),s.memory.textures--),i.remove(R[O])}i.remove(A)})(M)}function _(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let A=T.source;delete d.get(A)[M.__cacheKey],s.memory.textures--}let L=0;function k(T,M){let A=i.get(T);if(T.isVideoTexture&&(function(z){let R=s.render.frame;h.get(z)!==R&&(h.set(z,R),z.update())})(T),T.isRenderTargetTexture===!1&&T.version>0&&A.__version!==T.version){let z=T.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void Z(A,T,M);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,A.__webglTexture,n.TEXTURE0+M)}let N={[In]:n.REPEAT,[to]:n.CLAMP_TO_EDGE,[uh]:n.MIRRORED_REPEAT},H={[ki]:n.NEAREST,[Vm]:n.NEAREST_MIPMAP_NEAREST,[jl]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[ru]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},X={[Jm]:n.NEVER,[i1]:n.ALWAYS,[Km]:n.LESS,[Dp]:n.LEQUAL,[Qm]:n.EQUAL,[n1]:n.GEQUAL,[e1]:n.GREATER,[t1]:n.NOTEQUAL};function j(T,M){if(M.type!==ii||e.has("OES_texture_float_linear")!==!1||M.magFilter!==Dn&&M.magFilter!==ru&&M.magFilter!==jl&&M.magFilter!==Si&&M.minFilter!==Dn&&M.minFilter!==ru&&M.minFilter!==jl&&M.minFilter!==Si||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,N[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,N[M.wrapT]),T!==n.TEXTURE_3D&&T!==n.TEXTURE_2D_ARRAY||n.texParameteri(T,n.TEXTURE_WRAP_R,N[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,H[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,H[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,X[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ki||M.minFilter!==jl&&M.minFilter!==Si||M.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let A=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function le(T,M){let A=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",S));let z=M.source,R=d.get(z);R===void 0&&(R={},d.set(z,R));let O=(function(E){let I=[];return I.push(E.wrapS),I.push(E.wrapT),I.push(E.wrapR||0),I.push(E.magFilter),I.push(E.minFilter),I.push(E.anisotropy),I.push(E.internalFormat),I.push(E.format),I.push(E.type),I.push(E.generateMipmaps),I.push(E.premultiplyAlpha),I.push(E.flipY),I.push(E.unpackAlignment),I.push(E.colorSpace),I.join()})(M);if(O!==T.__cacheKey){R[O]===void 0&&(R[O]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,A=!0),R[O].usedTimes++;let E=R[T.__cacheKey];E!==void 0&&(R[T.__cacheKey].usedTimes--,E.usedTimes===0&&_(M)),T.__cacheKey=O,T.__webglTexture=R[O].texture}return A}function Z(T,M,A){let z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(z=n.TEXTURE_3D);let R=le(T,M),O=M.source;t.bindTexture(z,T.__webglTexture,n.TEXTURE0+A);let E=i.get(O);if(O.version!==E.__version||R===!0){t.activeTexture(n.TEXTURE0+A);let I=Pt.getPrimaries(Pt.workingColorSpace),W=M.colorSpace===ra?null:Pt.getPrimaries(M.colorSpace),ee=M.colorSpace===ra||I===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let B=v(M.image,!1,r.maxTextureSize);B=re(M,B);let w=a.convert(M.format,M.colorSpace),P=a.convert(M.type),G,K=x(M.internalFormat,w,P,M.colorSpace,M.isVideoTexture);j(z,M);let Q=M.mipmaps,se=M.isVideoTexture!==!0,J=E.__version===void 0||R===!0,ue=O.dataReady,xe=C(M,B);if(M.isDepthTexture)K=b(M.format===is,M.type),J&&(se?t.texStorage2D(n.TEXTURE_2D,1,K,B.width,B.height):t.texImage2D(n.TEXTURE_2D,0,K,B.width,B.height,0,w,P,null));else if(M.isDataTexture)if(Q.length>0){se&&J&&t.texStorage2D(n.TEXTURE_2D,xe,K,Q[0].width,Q[0].height);for(let ie=0,Me=Q.length;ie<Me;ie++)G=Q[ie],se?ue&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,G.width,G.height,w,P,G.data):t.texImage2D(n.TEXTURE_2D,ie,K,G.width,G.height,0,w,P,G.data);M.generateMipmaps=!1}else se?(J&&t.texStorage2D(n.TEXTURE_2D,xe,K,B.width,B.height),ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,B.width,B.height,w,P,B.data)):t.texImage2D(n.TEXTURE_2D,0,K,B.width,B.height,0,w,P,B.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){se&&J&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,K,Q[0].width,Q[0].height,B.depth);for(let ie=0,Me=Q.length;ie<Me;ie++)if(G=Q[ie],M.format!==_n)if(w!==null)if(se){if(ue)if(M.layerUpdates.size>0){let Ie=Op(G.width,G.height,M.format,M.type);for(let Fe of M.layerUpdates){let Ee=G.data.subarray(Fe*Ie/G.data.BYTES_PER_ELEMENT,(Fe+1)*Ie/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Fe,G.width,G.height,1,w,Ee)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,G.width,G.height,B.depth,w,G.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,K,G.width,G.height,B.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,G.width,G.height,B.depth,w,P,G.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,K,G.width,G.height,B.depth,0,w,P,G.data)}else{se&&J&&t.texStorage2D(n.TEXTURE_2D,xe,K,Q[0].width,Q[0].height);for(let ie=0,Me=Q.length;ie<Me;ie++)G=Q[ie],M.format!==_n?w!==null?se?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,G.width,G.height,w,G.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,K,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ue&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,G.width,G.height,w,P,G.data):t.texImage2D(n.TEXTURE_2D,ie,K,G.width,G.height,0,w,P,G.data)}else if(M.isDataArrayTexture)if(se){if(J&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,K,B.width,B.height,B.depth),ue)if(M.layerUpdates.size>0){let ie=Op(B.width,B.height,M.format,M.type);for(let Me of M.layerUpdates){let Ie=B.data.subarray(Me*ie/B.data.BYTES_PER_ELEMENT,(Me+1)*ie/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,B.width,B.height,1,w,P,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,w,P,B.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,B.width,B.height,B.depth,0,w,P,B.data);else if(M.isData3DTexture)se?(J&&t.texStorage3D(n.TEXTURE_3D,xe,K,B.width,B.height,B.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,w,P,B.data)):t.texImage3D(n.TEXTURE_3D,0,K,B.width,B.height,B.depth,0,w,P,B.data);else if(M.isFramebufferTexture){if(J)if(se)t.texStorage2D(n.TEXTURE_2D,xe,K,B.width,B.height);else{let ie=B.width,Me=B.height;for(let Ie=0;Ie<xe;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,K,ie,Me,0,w,P,null),ie>>=1,Me>>=1}}else if(Q.length>0){if(se&&J){let ie=ge(Q[0]);t.texStorage2D(n.TEXTURE_2D,xe,K,ie.width,ie.height)}for(let ie=0,Me=Q.length;ie<Me;ie++)G=Q[ie],se?ue&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,w,P,G):t.texImage2D(n.TEXTURE_2D,ie,K,w,P,G);M.generateMipmaps=!1}else if(se){if(J){let ie=ge(B);t.texStorage2D(n.TEXTURE_2D,xe,K,ie.width,ie.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,w,P,B)}else t.texImage2D(n.TEXTURE_2D,0,K,w,P,B);f(M)&&g(z),E.__version=O.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function he(T,M,A,z,R,O){let E=a.convert(A.format,A.colorSpace),I=a.convert(A.type),W=x(A.internalFormat,E,I,A.colorSpace),ee=i.get(M),B=i.get(A);if(B.__renderTarget=M,!ee.__hasExternalTextures){let w=Math.max(1,M.width>>O),P=Math.max(1,M.height>>O);R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?t.texImage3D(R,O,W,w,P,M.depth,0,E,I,null):t.texImage2D(R,O,W,w,P,0,E,I,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Y(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,R,B.__webglTexture,0,ae(M)):(R===n.TEXTURE_2D||R>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,R,B.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(T,M,A){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){let z=M.depthTexture,R=z&&z.isDepthTexture?z.type:null,O=b(M.stencilBuffer,R),E=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=ae(M);Y(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I,O,M.width,M.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,I,O,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,O,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,E,n.RENDERBUFFER,T)}else{let z=M.textures;for(let R=0;R<z.length;R++){let O=z[R],E=a.convert(O.format,O.colorSpace),I=a.convert(O.type),W=x(O.internalFormat,E,I,O.colorSpace),ee=ae(M);A&&Y(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,W,M.width,M.height):Y(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,W,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,W,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(T){let M=i.get(T),A=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let z=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),z){let R=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,z.removeEventListener("dispose",R)};z.addEventListener("dispose",R),M.__depthDisposeCallback=R}M.__boundDepthTexture=z}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(A)throw new Error("target.depthTexture not supported in Cube render targets");(function(z,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,z),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(R.depthTexture);O.__renderTarget=R,O.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);let E=O.__webglTexture,I=ae(R);if(R.depthTexture.format===no)Y(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,E,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,E,0);else{if(R.depthTexture.format!==is)throw new Error("Unknown depthTexture format");Y(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,E,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,E,0)}})(M.__webglFramebuffer,T)}else if(A){M.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[z]),M.__webglDepthbuffer[z]===void 0)M.__webglDepthbuffer[z]=n.createRenderbuffer(),ce(M.__webglDepthbuffer[z],T,!1);else{let R=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=M.__webglDepthbuffer[z];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,O)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ce(M.__webglDepthbuffer,T,!1);else{let z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,R)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let de=[],q=[];function ae(T){return Math.min(r.maxSamples,T.samples)}function Y(T){let M=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function re(T,M){let A=T.colorSpace,z=T.format,R=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||A!==Kr&&A!==ra&&(Pt.getTransfer(A)===Vt?z===_n&&R===cr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",A)),M}function ge(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=L;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),L+=1,T},this.resetTextureUnits=function(){L=0},this.setTexture2D=k,this.setTexture2DArray=function(T,M){let A=i.get(T);T.version>0&&A.__version!==T.version?Z(A,T,M):t.bindTexture(n.TEXTURE_2D_ARRAY,A.__webglTexture,n.TEXTURE0+M)},this.setTexture3D=function(T,M){let A=i.get(T);T.version>0&&A.__version!==T.version?Z(A,T,M):t.bindTexture(n.TEXTURE_3D,A.__webglTexture,n.TEXTURE0+M)},this.setTextureCube=function(T,M){let A=i.get(T);T.version>0&&A.__version!==T.version?(function(z,R,O){if(R.image.length!==6)return;let E=le(z,R),I=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+O);let W=i.get(I);if(I.version!==W.__version||E===!0){t.activeTexture(n.TEXTURE0+O);let ee=Pt.getPrimaries(Pt.workingColorSpace),B=R.colorSpace===ra?null:Pt.getPrimaries(R.colorSpace),w=R.colorSpace===ra||ee===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let P=R.isCompressedTexture||R.image[0].isCompressedTexture,G=R.image[0]&&R.image[0].isDataTexture,K=[];for(let Ee=0;Ee<6;Ee++)K[Ee]=P||G?G?R.image[Ee].image:R.image[Ee]:v(R.image[Ee],!0,r.maxCubemapSize),K[Ee]=re(R,K[Ee]);let Q=K[0],se=a.convert(R.format,R.colorSpace),J=a.convert(R.type),ue=x(R.internalFormat,se,J,R.colorSpace),xe=R.isVideoTexture!==!0,ie=W.__version===void 0||E===!0,Me=I.dataReady,Ie,Fe=C(R,Q);if(j(n.TEXTURE_CUBE_MAP,R),P){xe&&ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,ue,Q.width,Q.height);for(let Ee=0;Ee<6;Ee++){Ie=K[Ee].mipmaps;for(let Le=0;Le<Ie.length;Le++){let Be=Ie[Le];R.format!==_n?se!==null?xe?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le,0,0,Be.width,Be.height,se,Be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le,ue,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le,0,0,Be.width,Be.height,se,J,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le,ue,Be.width,Be.height,0,se,J,Be.data)}}}else{if(Ie=R.mipmaps,xe&&ie){Ie.length>0&&Fe++;let Ee=ge(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,ue,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(G){xe?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,K[Ee].width,K[Ee].height,se,J,K[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,K[Ee].width,K[Ee].height,0,se,J,K[Ee].data);for(let Le=0;Le<Ie.length;Le++){let Be=Ie[Le].image[Ee].image;xe?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le+1,0,0,Be.width,Be.height,se,J,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le+1,ue,Be.width,Be.height,0,se,J,Be.data)}}else{xe?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,se,J,K[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,se,J,K[Ee]);for(let Le=0;Le<Ie.length;Le++){let Be=Ie[Le];xe?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le+1,0,0,se,J,Be.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le+1,ue,se,J,Be.image[Ee])}}}f(R)&&g(n.TEXTURE_CUBE_MAP),W.__version=I.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version})(A,T,M):t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+M)},this.rebindTextures=function(T,M,A){let z=i.get(T);M!==void 0&&he(z.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),A!==void 0&&fe(T)},this.setupRenderTarget=function(T){let M=T.texture,A=i.get(T),z=i.get(M);T.addEventListener("dispose",F);let R=T.textures,O=T.isWebGLCubeRenderTarget===!0,E=R.length>1;if(E||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=M.version,s.memory.textures++),O){A.__webglFramebuffer=[];for(let I=0;I<6;I++)if(M.mipmaps&&M.mipmaps.length>0){A.__webglFramebuffer[I]=[];for(let W=0;W<M.mipmaps.length;W++)A.__webglFramebuffer[I][W]=n.createFramebuffer()}else A.__webglFramebuffer[I]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){A.__webglFramebuffer=[];for(let I=0;I<M.mipmaps.length;I++)A.__webglFramebuffer[I]=n.createFramebuffer()}else A.__webglFramebuffer=n.createFramebuffer();if(E)for(let I=0,W=R.length;I<W;I++){let ee=i.get(R[I]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&Y(T)===!1){A.__webglMultisampledFramebuffer=n.createFramebuffer(),A.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let I=0;I<R.length;I++){let W=R[I];A.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,A.__webglColorRenderbuffer[I]);let ee=a.convert(W.format,W.colorSpace),B=a.convert(W.type),w=x(W.internalFormat,ee,B,W.colorSpace,T.isXRRenderTarget===!0),P=ae(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,P,w,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,A.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(A.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(A.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),j(n.TEXTURE_CUBE_MAP,M);for(let I=0;I<6;I++)if(M.mipmaps&&M.mipmaps.length>0)for(let W=0;W<M.mipmaps.length;W++)he(A.__webglFramebuffer[I][W],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,W);else he(A.__webglFramebuffer[I],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);f(M)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(E){for(let I=0,W=R.length;I<W;I++){let ee=R[I],B=i.get(ee);t.bindTexture(n.TEXTURE_2D,B.__webglTexture),j(n.TEXTURE_2D,ee),he(A.__webglFramebuffer,T,ee,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,0),f(ee)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let I=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,z.__webglTexture),j(I,M),M.mipmaps&&M.mipmaps.length>0)for(let W=0;W<M.mipmaps.length;W++)he(A.__webglFramebuffer[W],T,M,n.COLOR_ATTACHMENT0,I,W);else he(A.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,I,0);f(M)&&g(I),t.unbindTexture()}T.depthBuffer&&fe(T)},this.updateRenderTargetMipmap=function(T){let M=T.textures;for(let A=0,z=M.length;A<z;A++){let R=M[A];if(f(R)){let O=y(T),E=i.get(R).__webglTexture;t.bindTexture(O,E),g(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(Y(T)===!1){let M=T.textures,A=T.width,z=T.height,R=n.COLOR_BUFFER_BIT,O=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,E=i.get(T),I=M.length>1;if(I)for(let W=0;W<M.length;W++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,E.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let W=0;W<M.length;W++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(R|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(R|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,E.__webglColorRenderbuffer[W]);let ee=i.get(M[W]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,A,z,0,0,A,z,R,n.NEAREST),l===!0&&(de.length=0,q.length=0,de.push(n.COLOR_ATTACHMENT0+W),T.depthBuffer&&T.resolveDepthBuffer===!1&&(de.push(O),q.push(O),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let W=0;W<M.length;W++){t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,E.__webglColorRenderbuffer[W]);let ee=i.get(M[W]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,E.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Y}function d2(n,e){return{convert:function(t,i=ra){let r,a=Pt.getTransfer(i);if(t===cr)return n.UNSIGNED_BYTE;if(t===su)return n.UNSIGNED_SHORT_4_4_4_4;if(t===ou)return n.UNSIGNED_SHORT_5_5_5_1;if(t===rp)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===np)return n.BYTE;if(t===ip)return n.SHORT;if(t===yo)return n.UNSIGNED_SHORT;if(t===au)return n.INT;if(t===Ua)return n.UNSIGNED_INT;if(t===ii)return n.FLOAT;if(t===ri)return n.HALF_FLOAT;if(t===Gm)return n.ALPHA;if(t===Hm)return n.RGB;if(t===_n)return n.RGBA;if(t===Wm)return n.LUMINANCE;if(t===qm)return n.LUMINANCE_ALPHA;if(t===no)return n.DEPTH_COMPONENT;if(t===is)return n.DEPTH_STENCIL;if(t===_o)return n.RED;if(t===lu)return n.RED_INTEGER;if(t===Xm)return n.RG;if(t===ap)return n.RG_INTEGER;if(t===sp)return n.RGBA_INTEGER;if(t===cu||t===hu||t===uu||t===du)if(a===Vt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===cu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===hu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===uu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===du)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===cu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===hu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===uu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===du)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===op||t===lp||t===cp||t===hp){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===op)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===lp)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===cp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===hp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===up||t===dp||t===pp){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===up||t===dp)return a===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===pp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===fp||t===mp||t===gp||t===vp||t===yp||t===xp||t===_p||t===Mp||t===bp||t===Sp||t===wp||t===Tp||t===Ap||t===Ep){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===fp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===mp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===gp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===vp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===yp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===xp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===_p)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Mp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===bp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Sp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===wp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Tp)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ap)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ep)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===pu||t===Cp||t===Rp){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===pu)return a===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Cp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Rp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===jm||t===Lp||t===Pp||t===Ip){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===pu)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Lp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Pp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ip)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===xo?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var p2={type:"move"},Zl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(c,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p2)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Xt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new $t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qp=class extends Qr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,v=new Kp,f=t.getContextAttributes(),g=null,y=null,x=[],b=[],C=new be,S=null,F=new Pn;F.viewport=new je;let _=new Pn;_.viewport=new je;let L=[F,_],k=new Hh,N=null,H=null;function X(q){let ae=b.indexOf(q.inputSource);if(ae===-1)return;let Y=x[ae];Y!==void 0&&(Y.update(q.inputSource,q.frame,c||s),Y.dispatchEvent({type:q.type,data:q.inputSource}))}function j(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",le);for(let q=0;q<x.length;q++){let ae=b[q];ae!==null&&(b[q]=null,x[q].disconnect(ae))}N=null,H=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,y=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function le(q){for(let ae=0;ae<q.removed.length;ae++){let Y=q.removed[ae],re=b.indexOf(Y);re>=0&&(b[re]=null,x[re].disconnect(Y))}for(let ae=0;ae<q.added.length;ae++){let Y=q.added[ae],re=b.indexOf(Y);if(re===-1){for(let T=0;T<x.length;T++){if(T>=b.length){b.push(Y),re=T;break}if(b[T]===null){b[T]=Y,re=T;break}}if(re===-1)break}let ge=x[re];ge&&ge.connect(Y)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ae=x[q];return ae===void 0&&(ae=new Zl,x[q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(q){let ae=x[q];return ae===void 0&&(ae=new Zl,x[q]=ae),ae.getGripSpace()},this.getHand=function(q){let ae=x[q];return ae===void 0&&(ae=new Zl,x[q]=ae),ae.getHandSpace()},this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",j),r.addEventListener("inputsourceschange",le),f.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(C),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let ae=null,Y=null,re=null;f.depth&&(re=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=f.stencil?is:no,Y=f.stencil?xo:Ua);let ge={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new mi(d.textureWidth,d.textureHeight,{format:_n,type:cr,depthTexture:new Cl(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new mi(p.framebufferWidth,p.framebufferHeight,{format:_n,type:cr,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let Z=new U,he=new U;function ce(q,ae){ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ae=q.near,Y=q.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(Y=v.depthFar)),k.near=_.near=F.near=ae,k.far=_.far=F.far=Y,N===k.near&&H===k.far||(r.updateRenderState({depthNear:k.near,depthFar:k.far}),N=k.near,H=k.far),F.layers.mask=2|q.layers.mask,_.layers.mask=4|q.layers.mask,k.layers.mask=F.layers.mask|_.layers.mask;let re=q.parent,ge=k.cameras;ce(k,re);for(let T=0;T<ge.length;T++)ce(ge[T],re);ge.length===2?(function(T,M,A){Z.setFromMatrixPosition(M.matrixWorld),he.setFromMatrixPosition(A.matrixWorld);let z=Z.distanceTo(he),R=M.projectionMatrix.elements,O=A.projectionMatrix.elements,E=R[14]/(R[10]-1),I=R[14]/(R[10]+1),W=(R[9]+1)/R[5],ee=(R[9]-1)/R[5],B=(R[8]-1)/R[0],w=(O[8]+1)/O[0],P=E*B,G=E*w,K=z/(-B+w),Q=K*-B;if(M.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Q),T.translateZ(K),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),R[10]===-1)T.projectionMatrix.copy(M.projectionMatrix),T.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{let se=E+K,J=I+K,ue=P-Q,xe=G+(z-Q),ie=W*I/J*se,Me=ee*I/J*se;T.projectionMatrix.makePerspective(ue,xe,ie,Me,se,J),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(k,F,_):k.projectionMatrix.copy(F.projectionMatrix),(function(T,M,A){A===null?T.matrix.copy(M.matrixWorld):(T.matrix.copy(A.matrixWorld),T.matrix.invert(),T.matrix.multiply(M.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(M.projectionMatrix),T.projectionMatrixInverse.copy(M.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*io*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(q,k,re)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(k)};let fe=null,de=new z1;de.setAnimationLoop((function(q,ae){if(h=ae.getViewerPose(c||s),m=ae,h!==null){let Y=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let re=!1;Y.length!==k.cameras.length&&(k.cameras.length=0,re=!0);for(let T=0;T<Y.length;T++){let M=Y[T],A=null;if(p!==null)A=p.getViewport(M);else{let R=u.getViewSubImage(d,M);A=R.viewport,T===0&&(e.setRenderTargetTextures(y,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(y))}let z=L[T];z===void 0&&(z=new Pn,z.layers.enable(T),z.viewport=new je,L[T]=z),z.matrix.fromArray(M.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(M.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(A.x,A.y,A.width,A.height),T===0&&(k.matrix.copy(z.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),re===!0&&k.cameras.push(z)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")){let T=u.getDepthInformation(Y[0]);T&&T.isValid&&T.texture&&v.init(e,T,r.renderState)}}for(let Y=0;Y<x.length;Y++){let re=b[Y],ge=x[Y];re!==null&&ge!==void 0&&ge.update(re,ae,c||s)}fe&&fe(q,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null})),this.setAnimationLoop=function(q){fe=q},this.dispose=function(){}}},gs=new Un,f2=new Ne;function m2(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===yi&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===yi&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,gs.copy(l),gs.x*=-1,gs.y*=-1,gs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),r.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(gs)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,zp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===yi&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function g2(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,y=0,x=16;for(let C=0,S=g.length;C<S;C++){let F=Array.isArray(g[C])?g[C]:[g[C]];for(let _=0,L=F.length;_<L;_++){let k=F[_],N=Array.isArray(k.value)?k.value:[k.value];for(let H=0,X=N.length;H<X;H++){let j=c(N[H]),le=y%x,Z=le%j.boundary,he=le+Z;y+=Z,he!==0&&x-he<j.storage&&(y+=x-he),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=j.storage}}}let b=y%x;b>0&&(y+=x-b),f.__size=y,f.__cache={}})(u),p=(function(f){let g=(function(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let y=n.createBuffer(),x=f.__size,b=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(f){let g=r[f.id],y=f.uniforms,x=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let b=0,C=y.length;b<C;b++){let S=Array.isArray(y[b])?y[b]:[y[b]];for(let F=0,_=S.length;F<_;F++){let L=S[F];if(l(L,b,F,x)===!0){let k=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],H=0;for(let X=0;X<N.length;X++){let j=N[X],le=c(j);typeof j=="number"||typeof j=="boolean"?(L.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,k+H,L.__data)):j.isMatrix3?(L.__data[0]=j.elements[0],L.__data[1]=j.elements[1],L.__data[2]=j.elements[2],L.__data[3]=0,L.__data[4]=j.elements[3],L.__data[5]=j.elements[4],L.__data[6]=j.elements[5],L.__data[7]=0,L.__data[8]=j.elements[6],L.__data[9]=j.elements[7],L.__data[10]=j.elements[8],L.__data[11]=0):(j.toArray(L.__data,H),H+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var yu=class{constructor(e={}){let{canvas:t=r1(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=ia,this.toneMappingExposure=1;let b=this,C=!1,S=0,F=0,_=null,L=-1,k=null,N=new je,H=new je,X=null,j=new Xe(0),le=0,Z=t.width,he=t.height,ce=1,fe=null,de=null,q=new je(0,0,Z,he),ae=new je(0,0,Z,he),Y=!1,re=new na,ge=!1,T=!1;this.transmissionResolutionScale=1;let M=new Ne,A=new Ne,z=new U,R=new je,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},E=!1;function I(){return _===null?ce:1}let W,ee,B,w,P,G,K,Q,se,J,ue,xe,ie,Me,Ie,Fe,Ee,Le,Be,_t,Mt,lt,nt,pt,$=i;function Ot(D,oe){return t.getContext(D,oe)}try{let D={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Ln,!1),t.addEventListener("webglcontextrestored",Jt,!1),t.addEventListener("webglcontextcreationerror",Gt,!1),$===null){let oe="webgl2";if($=Ot(oe,D),$===null)throw Ot(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}function dn(){W=new Jy($),W.init(),lt=new d2($,W),ee=new jy($,W,e,lt),B=new h2($,W),ee.reverseDepthBuffer&&d&&B.buffers.depth.setReversed(!0),w=new ex($),P=new e2,G=new u2($,W,B,P,ee,lt,w),K=new Yy(b),Q=new Zy(b),se=new Gy($),nt=new qy($,se),J=new Ky($,se,w,nt),ue=new nx($,J,se,w),Be=new tx($,ee,G),Fe=new $y(P),xe=new Qx(b,K,Q,W,ee,nt,Fe),ie=new m2(b,P),Me=new n2,Ie=new o2(W),Le=new Wy(b,K,Q,B,ue,p,l),Ee=new l2(b,ue,ee),pt=new g2($,w,ee,B),_t=new Xy($,W,w),Mt=new Qy($,W,w),w.programs=xe.programs,b.capabilities=ee,b.extensions=W,b.properties=P,b.renderLists=Me,b.shadowMap=Ee,b.state=B,b.info=w}dn();let wt=new Qp(b,$);function Ln(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Jt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let D=w.autoReset,oe=Ee.enabled,me=Ee.autoUpdate,Se=Ee.needsUpdate,ye=Ee.type;dn(),w.autoReset=D,Ee.enabled=oe,Ee.autoUpdate=me,Ee.needsUpdate=Se,Ee.type=ye}function Gt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Zi(D){let oe=D.target;oe.removeEventListener("dispose",Zi),(function(me){(function(Se){let ye=P.get(Se).programs;ye!==void 0&&(ye.forEach((function(Ce){xe.releaseProgram(Ce)})),Se.isShaderMaterial&&xe.releaseShaderCache(Se))})(me),P.remove(me)})(oe)}function Ji(D,oe,me){D.transparent===!0&&D.side===kt&&D.forceSinglePass===!1?(D.side=yi,D.needsUpdate=!0,Te(D,oe,me),D.side=mo,D.needsUpdate=!0,Te(D,oe,me),D.side=kt):Te(D,oe,me)}this.xr=wt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let D=W.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=W.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(D){D!==void 0&&(ce=D,this.setSize(Z,he,!1))},this.getSize=function(D){return D.set(Z,he)},this.setSize=function(D,oe,me=!0){wt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Z=D,he=oe,t.width=Math.floor(D*ce),t.height=Math.floor(oe*ce),me===!0&&(t.style.width=D+"px",t.style.height=oe+"px"),this.setViewport(0,0,D,oe))},this.getDrawingBufferSize=function(D){return D.set(Z*ce,he*ce).floor()},this.setDrawingBufferSize=function(D,oe,me){Z=D,he=oe,ce=me,t.width=Math.floor(D*me),t.height=Math.floor(oe*me),this.setViewport(0,0,D,oe)},this.getCurrentViewport=function(D){return D.copy(N)},this.getViewport=function(D){return D.copy(q)},this.setViewport=function(D,oe,me,Se){D.isVector4?q.set(D.x,D.y,D.z,D.w):q.set(D,oe,me,Se),B.viewport(N.copy(q).multiplyScalar(ce).round())},this.getScissor=function(D){return D.copy(ae)},this.setScissor=function(D,oe,me,Se){D.isVector4?ae.set(D.x,D.y,D.z,D.w):ae.set(D,oe,me,Se),B.scissor(H.copy(ae).multiplyScalar(ce).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(D){B.setScissorTest(Y=D)},this.setOpaqueSort=function(D){fe=D},this.setTransparentSort=function(D){de=D},this.getClearColor=function(D){return D.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(D=!0,oe=!0,me=!0){let Se=0;if(D){let ye=!1;if(_!==null){let Ce=_.texture.format;ye=Ce===sp||Ce===ap||Ce===lu}if(ye){let Ce=_.texture.type,Oe=Ce===cr||Ce===Ua||Ce===yo||Ce===xo||Ce===su||Ce===ou,ke=Le.getClearColor(),Ze=Le.getClearAlpha(),ut=ke.r,ct=ke.g,dt=ke.b;Oe?(m[0]=ut,m[1]=ct,m[2]=dt,m[3]=Ze,$.clearBufferuiv($.COLOR,0,m)):(v[0]=ut,v[1]=ct,v[2]=dt,v[3]=Ze,$.clearBufferiv($.COLOR,0,v))}else Se|=$.COLOR_BUFFER_BIT}oe&&(Se|=$.DEPTH_BUFFER_BIT),me&&(Se|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ln,!1),t.removeEventListener("webglcontextrestored",Jt,!1),t.removeEventListener("webglcontextcreationerror",Gt,!1),Le.dispose(),Me.dispose(),Ie.dispose(),P.dispose(),K.dispose(),Q.dispose(),ue.dispose(),nt.dispose(),pt.dispose(),xe.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Ki),wt.removeEventListener("sessionend",Vr),V.stop()},this.renderBufferDirect=function(D,oe,me,Se,ye,Ce){oe===null&&(oe=O);let Oe=ye.isMesh&&ye.matrixWorld.determinant()<0,ke=(function(Wt,vn,pi,yt,ht){vn.isScene!==!0&&(vn=O),G.resetTextureUnits();let Qi=vn.fog,nd=yt.isMeshStandardMaterial?vn.environment:null,zc=_===null?b.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Kr,va=(yt.isMeshStandardMaterial?Q:K).get(yt.envMap||nd),Sr=yt.vertexColors===!0&&!!pi.attributes.color&&pi.attributes.color.itemSize===4,zs=!!pi.attributes.tangent&&(!!yt.normalMap||yt.anisotropy>0),Gr=!!pi.morphAttributes.position,id=!!pi.morphAttributes.normal,Ns=!!pi.morphAttributes.color,Sf=ia;yt.toneMapped&&(_!==null&&_.isXRRenderTarget!==!0||(Sf=b.toneMapping));let wf=pi.morphAttributes.position||pi.morphAttributes.normal||pi.morphAttributes.color,Vv=wf!==void 0?wf.length:0,Tt=P.get(yt),Gv=g.state.lights;if(ge===!0&&(T===!0||Wt!==k)){let Ni=Wt===k&&yt.id===L;Fe.setState(yt,Wt,Ni)}let er=!1;yt.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Gv.state.version||Tt.outputColorSpace!==zc||ht.isBatchedMesh&&Tt.batching===!1?er=!0:ht.isBatchedMesh||Tt.batching!==!0?ht.isBatchedMesh&&Tt.batchingColor===!0&&ht.colorTexture===null||ht.isBatchedMesh&&Tt.batchingColor===!1&&ht.colorTexture!==null||ht.isInstancedMesh&&Tt.instancing===!1?er=!0:ht.isInstancedMesh||Tt.instancing!==!0?ht.isSkinnedMesh&&Tt.skinning===!1?er=!0:ht.isSkinnedMesh||Tt.skinning!==!0?ht.isInstancedMesh&&Tt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Tt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Tt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Tt.instancingMorph===!1&&ht.morphTexture!==null||Tt.envMap!==va||yt.fog===!0&&Tt.fog!==Qi?er=!0:Tt.numClippingPlanes===void 0||Tt.numClippingPlanes===Fe.numPlanes&&Tt.numIntersection===Fe.numIntersection?(Tt.vertexAlphas!==Sr||Tt.vertexTangents!==zs||Tt.morphTargets!==Gr||Tt.morphNormals!==id||Tt.morphColors!==Ns||Tt.toneMapping!==Sf||Tt.morphTargetsCount!==Vv)&&(er=!0):er=!0:er=!0:er=!0:er=!0:(er=!0,Tt.__version=yt.version);let Ja=Tt.currentProgram;er===!0&&(Ja=Te(yt,vn,ht));let Tf=!1,sl=!1,rd=!1,yn=Ja.getUniforms(),ya=Tt.uniforms;if(B.useProgram(Ja.program)&&(Tf=!0,sl=!0,rd=!0),yt.id!==L&&(L=yt.id,sl=!0),Tf||k!==Wt){B.buffers.depth.getReversed()?(M.copy(Wt.projectionMatrix),s1(M),o1(M),yn.setValue($,"projectionMatrix",M)):yn.setValue($,"projectionMatrix",Wt.projectionMatrix),yn.setValue($,"viewMatrix",Wt.matrixWorldInverse);let Ni=yn.map.cameraPosition;Ni!==void 0&&Ni.setValue($,z.setFromMatrixPosition(Wt.matrixWorld)),ee.logarithmicDepthBuffer&&yn.setValue($,"logDepthBufFC",2/(Math.log(Wt.far+1)/Math.LN2)),(yt.isMeshPhongMaterial||yt.isMeshToonMaterial||yt.isMeshLambertMaterial||yt.isMeshBasicMaterial||yt.isMeshStandardMaterial||yt.isShaderMaterial)&&yn.setValue($,"isOrthographic",Wt.isOrthographicCamera===!0),k!==Wt&&(k=Wt,sl=!0,rd=!0)}if(ht.isSkinnedMesh){yn.setOptional($,ht,"bindMatrix"),yn.setOptional($,ht,"bindMatrixInverse");let Ni=ht.skeleton;Ni&&(Ni.boneTexture===null&&Ni.computeBoneTexture(),yn.setValue($,"boneTexture",Ni.boneTexture,G))}ht.isBatchedMesh&&(yn.setOptional($,ht,"batchingTexture"),yn.setValue($,"batchingTexture",ht._matricesTexture,G),yn.setOptional($,ht,"batchingIdTexture"),yn.setValue($,"batchingIdTexture",ht._indirectTexture,G),yn.setOptional($,ht,"batchingColorTexture"),ht._colorsTexture!==null&&yn.setValue($,"batchingColorTexture",ht._colorsTexture,G));let ad=pi.morphAttributes;ad.position===void 0&&ad.normal===void 0&&ad.color===void 0||Be.update(ht,pi,Ja),(sl||Tt.receiveShadow!==ht.receiveShadow)&&(Tt.receiveShadow=ht.receiveShadow,yn.setValue($,"receiveShadow",ht.receiveShadow)),yt.isMeshGouraudMaterial&&yt.envMap!==null&&(ya.envMap.value=va,ya.flipEnvMap.value=va.isCubeTexture&&va.isRenderTargetTexture===!1?-1:1),yt.isMeshStandardMaterial&&yt.envMap===null&&vn.environment!==null&&(ya.envMapIntensity.value=vn.environmentIntensity),sl&&(yn.setValue($,"toneMappingExposure",b.toneMappingExposure),Tt.needsLights&&(tr=rd,(wr=ya).ambientLightColor.needsUpdate=tr,wr.lightProbe.needsUpdate=tr,wr.directionalLights.needsUpdate=tr,wr.directionalLightShadows.needsUpdate=tr,wr.pointLights.needsUpdate=tr,wr.pointLightShadows.needsUpdate=tr,wr.spotLights.needsUpdate=tr,wr.spotLightShadows.needsUpdate=tr,wr.rectAreaLights.needsUpdate=tr,wr.hemisphereLights.needsUpdate=tr),Qi&&yt.fog===!0&&ie.refreshFogUniforms(ya,Qi),ie.refreshMaterialUniforms(ya,yt,ce,he,g.state.transmissionRenderTarget[Wt.id]),So.upload($,qe(Tt),ya,G));var wr,tr;if(yt.isShaderMaterial&&yt.uniformsNeedUpdate===!0&&(So.upload($,qe(Tt),ya,G),yt.uniformsNeedUpdate=!1),yt.isSpriteMaterial&&yn.setValue($,"center",ht.center),yn.setValue($,"modelViewMatrix",ht.modelViewMatrix),yn.setValue($,"normalMatrix",ht.normalMatrix),yn.setValue($,"modelMatrix",ht.matrixWorld),yt.isShaderMaterial||yt.isRawShaderMaterial){let Ni=yt.uniformsGroups;for(let sd=0,Hv=Ni.length;sd<Hv;sd++){let Af=Ni[sd];pt.update(Af,Ja),pt.bind(Af,Ja)}}return Ja})(D,oe,me,Se,ye);B.setMaterial(Se,Oe);let Ze=me.index,ut=1;if(Se.wireframe===!0){if(Ze=J.getWireframeAttribute(me),Ze===void 0)return;ut=2}let ct=me.drawRange,dt=me.attributes.position,bt=ct.start*ut,Kt=(ct.start+ct.count)*ut;Ce!==null&&(bt=Math.max(bt,Ce.start*ut),Kt=Math.min(Kt,(Ce.start+Ce.count)*ut)),Ze!==null?(bt=Math.max(bt,0),Kt=Math.min(Kt,Ze.count)):dt!=null&&(bt=Math.max(bt,0),Kt=Math.min(Kt,dt.count));let ei=Kt-bt;if(ei<0||ei===1/0)return;let tn;nt.setup(ye,Se,ke,me,Ze);let sn=_t;if(Ze!==null&&(tn=se.get(Ze),sn=Mt,sn.setIndex(tn)),ye.isMesh)Se.wireframe===!0?(B.setLineWidth(Se.wireframeLinewidth*I()),sn.setMode($.LINES)):sn.setMode($.TRIANGLES);else if(ye.isLine){let Wt=Se.linewidth;Wt===void 0&&(Wt=1),B.setLineWidth(Wt*I()),ye.isLineSegments?sn.setMode($.LINES):ye.isLineLoop?sn.setMode($.LINE_LOOP):sn.setMode($.LINE_STRIP)}else ye.isPoints?sn.setMode($.POINTS):ye.isSprite&&sn.setMode($.TRIANGLES);if(ye.isBatchedMesh)if(ye._multiDrawInstances!==null)sn.renderMultiDrawInstances(ye._multiDrawStarts,ye._multiDrawCounts,ye._multiDrawCount,ye._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))sn.renderMultiDraw(ye._multiDrawStarts,ye._multiDrawCounts,ye._multiDrawCount);else{let Wt=ye._multiDrawStarts,vn=ye._multiDrawCounts,pi=ye._multiDrawCount,yt=Ze?se.get(Ze).bytesPerElement:1,ht=P.get(Se).currentProgram.getUniforms();for(let Qi=0;Qi<pi;Qi++)ht.setValue($,"_gl_DrawID",Qi),sn.render(Wt[Qi]/yt,vn[Qi])}else if(ye.isInstancedMesh)sn.renderInstances(bt,ei,ye.count);else if(me.isInstancedBufferGeometry){let Wt=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,vn=Math.min(me.instanceCount,Wt);sn.renderInstances(bt,ei,vn)}else sn.render(bt,ei)},this.compile=function(D,oe,me=null){me===null&&(me=D),g=Ie.get(me),g.init(oe),x.push(g),me.traverseVisible((function(ye){ye.isLight&&ye.layers.test(oe.layers)&&(g.pushLight(ye),ye.castShadow&&g.pushShadow(ye))})),D!==me&&D.traverseVisible((function(ye){ye.isLight&&ye.layers.test(oe.layers)&&(g.pushLight(ye),ye.castShadow&&g.pushShadow(ye))})),g.setupLights();let Se=new Set;return D.traverse((function(ye){if(!(ye.isMesh||ye.isPoints||ye.isLine||ye.isSprite))return;let Ce=ye.material;if(Ce)if(Array.isArray(Ce))for(let Oe=0;Oe<Ce.length;Oe++){let ke=Ce[Oe];Ji(ke,me,ye),Se.add(ke)}else Ji(Ce,me,ye),Se.add(Ce)})),x.pop(),g=null,Se},this.compileAsync=function(D,oe,me=null){let Se=this.compile(D,oe,me);return new Promise((ye=>{function Ce(){Se.forEach((function(Oe){P.get(Oe).currentProgram.isReady()&&Se.delete(Oe)})),Se.size!==0?setTimeout(Ce,10):ye(D)}W.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)}))};let br=null;function Ki(){V.stop()}function Vr(){V.start()}let V=new z1;function ne(D,oe,me,Se){if(D.visible===!1)return;if(D.layers.test(oe.layers)){if(D.isGroup)me=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(oe);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||re.intersectsSprite(D)){Se&&R.setFromMatrixPosition(D.matrixWorld).applyMatrix4(A);let Ce=ue.update(D),Oe=D.material;Oe.visible&&f.push(D,Ce,Oe,me,R.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||re.intersectsObject(D))){let Ce=ue.update(D),Oe=D.material;if(Se&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),R.copy(D.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),R.copy(Ce.boundingSphere.center)),R.applyMatrix4(D.matrixWorld).applyMatrix4(A)),Array.isArray(Oe)){let ke=Ce.groups;for(let Ze=0,ut=ke.length;Ze<ut;Ze++){let ct=ke[Ze],dt=Oe[ct.materialIndex];dt&&dt.visible&&f.push(D,Ce,dt,me,R.z,ct)}}else Oe.visible&&f.push(D,Ce,Oe,me,R.z,null)}}let ye=D.children;for(let Ce=0,Oe=ye.length;Ce<Oe;Ce++)ne(ye[Ce],oe,me,Se)}function ve(D,oe,me,Se){let ye=D.opaque,Ce=D.transmissive,Oe=D.transparent;g.setupLightsView(me),ge===!0&&Fe.setGlobalState(b.clippingPlanes,me),Se&&B.viewport(N.copy(Se)),ye.length>0&&we(ye,oe,me),Ce.length>0&&we(Ce,oe,me),Oe.length>0&&we(Oe,oe,me),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function pe(D,oe,me,Se){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Se.id]===void 0&&(g.state.transmissionRenderTarget[Se.id]=new mi(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?ri:cr,minFilter:Si,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let ye=g.state.transmissionRenderTarget[Se.id],Ce=Se.viewport||N;ye.setSize(Ce.z*b.transmissionResolutionScale,Ce.w*b.transmissionResolutionScale);let Oe=b.getRenderTarget();b.setRenderTarget(ye),b.getClearColor(j),le=b.getClearAlpha(),le<1&&b.setClearColor(16777215,.5),b.clear(),E&&Le.render(me);let ke=b.toneMapping;b.toneMapping=ia;let Ze=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),g.setupLightsView(Se),ge===!0&&Fe.setGlobalState(b.clippingPlanes,Se),we(D,me,Se),G.updateMultisampleRenderTarget(ye),G.updateRenderTargetMipmap(ye),W.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let ct=0,dt=oe.length;ct<dt;ct++){let bt=oe[ct],Kt=bt.object,ei=bt.geometry,tn=bt.material,sn=bt.group;if(tn.side===kt&&Kt.layers.test(Se.layers)){let Wt=tn.side;tn.side=yi,tn.needsUpdate=!0,Re(Kt,me,Se,ei,tn,sn),tn.side=Wt,tn.needsUpdate=!0,ut=!0}}ut===!0&&(G.updateMultisampleRenderTarget(ye),G.updateRenderTargetMipmap(ye))}b.setRenderTarget(Oe),b.setClearColor(j,le),Ze!==void 0&&(Se.viewport=Ze),b.toneMapping=ke}function we(D,oe,me){let Se=oe.isScene===!0?oe.overrideMaterial:null;for(let ye=0,Ce=D.length;ye<Ce;ye++){let Oe=D[ye],ke=Oe.object,Ze=Oe.geometry,ut=Se===null?Oe.material:Se,ct=Oe.group;ke.layers.test(me.layers)&&Re(ke,oe,me,Ze,ut,ct)}}function Re(D,oe,me,Se,ye,Ce){D.onBeforeRender(b,oe,me,Se,ye,Ce),D.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ye.onBeforeRender(b,oe,me,Se,D,Ce),ye.transparent===!0&&ye.side===kt&&ye.forceSinglePass===!1?(ye.side=yi,ye.needsUpdate=!0,b.renderBufferDirect(me,oe,Se,ye,D,Ce),ye.side=mo,ye.needsUpdate=!0,b.renderBufferDirect(me,oe,Se,ye,D,Ce),ye.side=kt):b.renderBufferDirect(me,oe,Se,ye,D,Ce),D.onAfterRender(b,oe,me,Se,ye,Ce)}function Te(D,oe,me){oe.isScene!==!0&&(oe=O);let Se=P.get(D),ye=g.state.lights,Ce=g.state.shadowsArray,Oe=ye.state.version,ke=xe.getParameters(D,ye.state,Ce,oe,me),Ze=xe.getProgramCacheKey(ke),ut=Se.programs;Se.environment=D.isMeshStandardMaterial?oe.environment:null,Se.fog=oe.fog,Se.envMap=(D.isMeshStandardMaterial?Q:K).get(D.envMap||Se.environment),Se.envMapRotation=Se.environment!==null&&D.envMap===null?oe.environmentRotation:D.envMapRotation,ut===void 0&&(D.addEventListener("dispose",Zi),ut=new Map,Se.programs=ut);let ct=ut.get(Ze);if(ct!==void 0){if(Se.currentProgram===ct&&Se.lightsStateVersion===Oe)return Ht(D,ke),ct}else ke.uniforms=xe.getUniforms(D),D.onBeforeCompile(ke,b),ct=xe.acquireProgram(ke,Ze),ut.set(Ze,ct),Se.uniforms=ke.uniforms;let dt=Se.uniforms;return(D.isShaderMaterial||D.isRawShaderMaterial)&&D.clipping!==!0||(dt.clippingPlanes=Fe.uniform),Ht(D,ke),Se.needsLights=(function(bt){return bt.isMeshLambertMaterial||bt.isMeshToonMaterial||bt.isMeshPhongMaterial||bt.isMeshStandardMaterial||bt.isShadowMaterial||bt.isShaderMaterial&&bt.lights===!0})(D),Se.lightsStateVersion=Oe,Se.needsLights&&(dt.ambientLightColor.value=ye.state.ambient,dt.lightProbe.value=ye.state.probe,dt.directionalLights.value=ye.state.directional,dt.directionalLightShadows.value=ye.state.directionalShadow,dt.spotLights.value=ye.state.spot,dt.spotLightShadows.value=ye.state.spotShadow,dt.rectAreaLights.value=ye.state.rectArea,dt.ltc_1.value=ye.state.rectAreaLTC1,dt.ltc_2.value=ye.state.rectAreaLTC2,dt.pointLights.value=ye.state.point,dt.pointLightShadows.value=ye.state.pointShadow,dt.hemisphereLights.value=ye.state.hemi,dt.directionalShadowMap.value=ye.state.directionalShadowMap,dt.directionalShadowMatrix.value=ye.state.directionalShadowMatrix,dt.spotShadowMap.value=ye.state.spotShadowMap,dt.spotLightMatrix.value=ye.state.spotLightMatrix,dt.spotLightMap.value=ye.state.spotLightMap,dt.pointShadowMap.value=ye.state.pointShadowMap,dt.pointShadowMatrix.value=ye.state.pointShadowMatrix),Se.currentProgram=ct,Se.uniformsList=null,ct}function qe(D){if(D.uniformsList===null){let oe=D.currentProgram.getUniforms();D.uniformsList=So.seqWithValue(oe.seq,D.uniforms)}return D.uniformsList}function Ht(D,oe){let me=P.get(D);me.outputColorSpace=oe.outputColorSpace,me.batching=oe.batching,me.batchingColor=oe.batchingColor,me.instancing=oe.instancing,me.instancingColor=oe.instancingColor,me.instancingMorph=oe.instancingMorph,me.skinning=oe.skinning,me.morphTargets=oe.morphTargets,me.morphNormals=oe.morphNormals,me.morphColors=oe.morphColors,me.morphTargetsCount=oe.morphTargetsCount,me.numClippingPlanes=oe.numClippingPlanes,me.numIntersection=oe.numClipIntersection,me.vertexAlphas=oe.vertexAlphas,me.vertexTangents=oe.vertexTangents,me.toneMapping=oe.toneMapping}V.setAnimationLoop((function(D){br&&br(D)})),typeof self<"u"&&V.setContext(self),this.setAnimationLoop=function(D){br=D,wt.setAnimationLoop(D),D===null?V.stop():V.start()},wt.addEventListener("sessionstart",Ki),wt.addEventListener("sessionend",Vr),this.render=function(D,oe){if(oe!==void 0&&oe.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(oe),oe=wt.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,oe,_),g=Ie.get(D,x.length),g.init(oe),x.push(g),A.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),re.setFromProjectionMatrix(A),T=this.localClippingEnabled,ge=Fe.init(this.clippingPlanes,T),f=Me.get(D,y.length),f.init(),y.push(f),wt.enabled===!0&&wt.isPresenting===!0){let Ce=b.xr.getDepthSensingMesh();Ce!==null&&ne(Ce,oe,-1/0,b.sortObjects)}ne(D,oe,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(fe,de),E=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,E&&Le.addToRenderList(f,D),this.info.render.frame++,ge===!0&&Fe.beginShadows();let me=g.state.shadowsArray;Ee.render(me,D,oe),ge===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Se=f.opaque,ye=f.transmissive;if(g.setupLights(),oe.isArrayCamera){let Ce=oe.cameras;if(ye.length>0)for(let Oe=0,ke=Ce.length;Oe<ke;Oe++)pe(Se,ye,D,Ce[Oe]);E&&Le.render(D);for(let Oe=0,ke=Ce.length;Oe<ke;Oe++){let Ze=Ce[Oe];ve(f,D,Ze,Ze.viewport)}}else ye.length>0&&pe(Se,ye,D,oe),E&&Le.render(D),ve(f,D,oe);_!==null&&F===0&&(G.updateMultisampleRenderTarget(_),G.updateRenderTargetMipmap(_)),D.isScene===!0&&D.onAfterRender(b,D,oe),nt.resetDefaultState(),L=-1,k=null,x.pop(),x.length>0?(g=x[x.length-1],ge===!0&&Fe.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(D,oe,me){P.get(D.texture).__webglTexture=oe,P.get(D.depthTexture).__webglTexture=me;let Se=P.get(D);Se.__hasExternalTextures=!0,Se.__autoAllocateDepthBuffer=me===void 0,Se.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,oe){let me=P.get(D);me.__webglFramebuffer=oe,me.__useDefaultFramebuffer=oe===void 0};let Ut=$.createFramebuffer();this.setRenderTarget=function(D,oe=0,me=0){_=D,S=oe,F=me;let Se=!0,ye=null,Ce=!1,Oe=!1;if(D){let ke=P.get(D);if(ke.__useDefaultFramebuffer!==void 0)B.bindFramebuffer($.FRAMEBUFFER,null),Se=!1;else if(ke.__webglFramebuffer===void 0)G.setupRenderTarget(D);else if(ke.__hasExternalTextures)G.rebindTextures(D,P.get(D.texture).__webglTexture,P.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ct=D.depthTexture;if(ke.__boundDepthTexture!==ct){if(ct!==null&&P.has(ct)&&(D.width!==ct.image.width||D.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(D)}}let Ze=D.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Oe=!0);let ut=P.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(ye=Array.isArray(ut[oe])?ut[oe][me]:ut[oe],Ce=!0):ye=D.samples>0&&G.useMultisampledRTT(D)===!1?P.get(D).__webglMultisampledFramebuffer:Array.isArray(ut)?ut[me]:ut,N.copy(D.viewport),H.copy(D.scissor),X=D.scissorTest}else N.copy(q).multiplyScalar(ce).floor(),H.copy(ae).multiplyScalar(ce).floor(),X=Y;if(me!==0&&(ye=Ut),B.bindFramebuffer($.FRAMEBUFFER,ye)&&Se&&B.drawBuffers(D,ye),B.viewport(N),B.scissor(H),B.setScissorTest(X),Ce){let ke=P.get(D.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke.__webglTexture,me)}else if(Oe){let ke=P.get(D.texture),Ze=oe;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,ke.__webglTexture,me,Ze)}else if(D!==null&&me!==0){let ke=P.get(D.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ke.__webglTexture,me)}L=-1},this.readRenderTargetPixels=function(D,oe,me,Se,ye,Ce,Oe){if(!D||!D.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=P.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke){B.bindFramebuffer($.FRAMEBUFFER,ke);try{let Ze=D.texture,ut=Ze.format,ct=Ze.type;if(!ee.textureFormatReadable(ut))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ct))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");oe>=0&&oe<=D.width-Se&&me>=0&&me<=D.height-ye&&$.readPixels(oe,me,Se,ye,lt.convert(ut),lt.convert(ct),Ce)}finally{let Ze=_!==null?P.get(_).__webglFramebuffer:null;B.bindFramebuffer($.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(D,oe,me,Se,ye,Ce,Oe){if(!D||!D.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=P.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke){let Ze=D.texture,ut=Ze.format,ct=Ze.type;if(!ee.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(oe>=0&&oe<=D.width-Se&&me>=0&&me<=D.height-ye){B.bindFramebuffer($.FRAMEBUFFER,ke);let dt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.bufferData($.PIXEL_PACK_BUFFER,Ce.byteLength,$.STREAM_READ),$.readPixels(oe,me,Se,ye,lt.convert(ut),lt.convert(ct),0);let bt=_!==null?P.get(_).__webglFramebuffer:null;B.bindFramebuffer($.FRAMEBUFFER,bt);let Kt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await a1($,Kt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ce),$.deleteBuffer(dt),$.deleteSync(Kt),Ce}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,oe=null,me=0){D.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),oe=arguments[0]||null,D=arguments[1]);let Se=Math.pow(2,-me),ye=Math.floor(D.image.width*Se),Ce=Math.floor(D.image.height*Se),Oe=oe!==null?oe.x:0,ke=oe!==null?oe.y:0;G.setTexture2D(D,0),$.copyTexSubImage2D($.TEXTURE_2D,me,0,0,Oe,ke,ye,Ce),B.unbindTexture()};let Vn=$.createFramebuffer(),pn=$.createFramebuffer();this.copyTextureToTexture=function(D,oe,me=null,Se=null,ye=0,Ce=null){let Oe,ke,Ze,ut,ct,dt,bt,Kt,ei;D.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),Se=arguments[0]||null,D=arguments[1],oe=arguments[2],Ce=arguments[3]||0,me=null),Ce===null&&(ye!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=ye,ye=0):Ce=0);let tn=D.isCompressedTexture?D.mipmaps[Ce]:D.image;if(me!==null)Oe=me.max.x-me.min.x,ke=me.max.y-me.min.y,Ze=me.isBox3?me.max.z-me.min.z:1,ut=me.min.x,ct=me.min.y,dt=me.isBox3?me.min.z:0;else{let Sr=Math.pow(2,-ye);Oe=Math.floor(tn.width*Sr),ke=Math.floor(tn.height*Sr),Ze=D.isDataArrayTexture?tn.depth:D.isData3DTexture?Math.floor(tn.depth*Sr):1,ut=0,ct=0,dt=0}Se!==null?(bt=Se.x,Kt=Se.y,ei=Se.z):(bt=0,Kt=0,ei=0);let sn=lt.convert(oe.format),Wt=lt.convert(oe.type),vn;oe.isData3DTexture?(G.setTexture3D(oe,0),vn=$.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(G.setTexture2DArray(oe,0),vn=$.TEXTURE_2D_ARRAY):(G.setTexture2D(oe,0),vn=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,oe.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,oe.unpackAlignment);let pi=$.getParameter($.UNPACK_ROW_LENGTH),yt=$.getParameter($.UNPACK_IMAGE_HEIGHT),ht=$.getParameter($.UNPACK_SKIP_PIXELS),Qi=$.getParameter($.UNPACK_SKIP_ROWS),nd=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,tn.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,tn.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,ut),$.pixelStorei($.UNPACK_SKIP_ROWS,ct),$.pixelStorei($.UNPACK_SKIP_IMAGES,dt);let zc=D.isDataArrayTexture||D.isData3DTexture,va=oe.isDataArrayTexture||oe.isData3DTexture;if(D.isDepthTexture){let Sr=P.get(D),zs=P.get(oe),Gr=P.get(Sr.__renderTarget),id=P.get(zs.__renderTarget);B.bindFramebuffer($.READ_FRAMEBUFFER,Gr.__webglFramebuffer),B.bindFramebuffer($.DRAW_FRAMEBUFFER,id.__webglFramebuffer);for(let Ns=0;Ns<Ze;Ns++)zc&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,P.get(D).__webglTexture,ye,dt+Ns),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,P.get(oe).__webglTexture,Ce,ei+Ns)),$.blitFramebuffer(ut,ct,Oe,ke,bt,Kt,Oe,ke,$.DEPTH_BUFFER_BIT,$.NEAREST);B.bindFramebuffer($.READ_FRAMEBUFFER,null),B.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ye!==0||D.isRenderTargetTexture||P.has(D)){let Sr=P.get(D),zs=P.get(oe);B.bindFramebuffer($.READ_FRAMEBUFFER,Vn),B.bindFramebuffer($.DRAW_FRAMEBUFFER,pn);for(let Gr=0;Gr<Ze;Gr++)zc?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Sr.__webglTexture,ye,dt+Gr):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Sr.__webglTexture,ye),va?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,zs.__webglTexture,Ce,ei+Gr):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,zs.__webglTexture,Ce),ye!==0?$.blitFramebuffer(ut,ct,Oe,ke,bt,Kt,Oe,ke,$.COLOR_BUFFER_BIT,$.NEAREST):va?$.copyTexSubImage3D(vn,Ce,bt,Kt,ei+Gr,ut,ct,Oe,ke):$.copyTexSubImage2D(vn,Ce,bt,Kt,ut,ct,Oe,ke);B.bindFramebuffer($.READ_FRAMEBUFFER,null),B.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else va?D.isDataTexture||D.isData3DTexture?$.texSubImage3D(vn,Ce,bt,Kt,ei,Oe,ke,Ze,sn,Wt,tn.data):oe.isCompressedArrayTexture?$.compressedTexSubImage3D(vn,Ce,bt,Kt,ei,Oe,ke,Ze,sn,tn.data):$.texSubImage3D(vn,Ce,bt,Kt,ei,Oe,ke,Ze,sn,Wt,tn):D.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ce,bt,Kt,Oe,ke,sn,Wt,tn.data):D.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ce,bt,Kt,tn.width,tn.height,sn,tn.data):$.texSubImage2D($.TEXTURE_2D,Ce,bt,Kt,Oe,ke,sn,Wt,tn);$.pixelStorei($.UNPACK_ROW_LENGTH,pi),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,yt),$.pixelStorei($.UNPACK_SKIP_PIXELS,ht),$.pixelStorei($.UNPACK_SKIP_ROWS,Qi),$.pixelStorei($.UNPACK_SKIP_IMAGES,nd),Ce===0&&oe.generateMipmaps&&$.generateMipmap(vn),B.unbindTexture()},this.copyTextureToTexture3D=function(D,oe,me=null,Se=null,ye=0){return D.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),me=arguments[0]||null,Se=arguments[1]||null,D=arguments[2],oe=arguments[3],ye=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,oe,me,Se,ye)},this.initRenderTarget=function(D){P.get(D).__webglFramebuffer===void 0&&G.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?G.setTextureCube(D,0):D.isData3DTexture?G.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?G.setTexture2DArray(D,0):G.setTexture2D(D,0),B.unbindTexture()},this.resetState=function(){S=0,F=0,_=null,B.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var v2=[.0091,.0097,.009,.0073];async function G1(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=54").then(Nc)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new ls,o=(u,d)=>new Promise((p,m)=>s.load(n+u,v=>{v.colorSpace=d?fn:ra,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(v))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var t0=8,n0=.043;function H1(n){let e=[],t=[],i=new U,r=new U,a=new U(0,1,0),s=new it,o=new U;for(let c=0;c<t0;c++)if(t.push(new Ne),c){let h=new Wn;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<t0;u++){let d=u/t0;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-n0*(1-d)*(1-d)).addScaledVector(a,n0*d*d).addScaledVector(r,n0*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function W1(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new ot;return l.setAttribute("position",new tt(i,3)),l.setAttribute("normal",new tt(r,3)),l.setAttribute("uv",new tt(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new tt(a,4)),l.setAttribute("skinWeight",new tt(s,4)),l.setIndex(new tt(o,1)),l}function q1(n,e={}){let t=new At({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new be(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new je(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function V1(n,e,t,i){let r=n.meta.rig,a=new U(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new U(e*m[0],m[1]-r.wrist[1],m[2])),u=new it,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),f=v.length(),g=new it().setFromUnitVectors(a,v.clone().normalize()),y=new Wn;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new U(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:f}),i.push(y),u=g}let p=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][c],wide:(p?.0139:v2[c])*.77,anchor:h[0].clone()})}),s}function X1(n,e,t,i,r,a,s){let o=new Wn,l=new Wn,c=new Wn;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new ta(new ot);u.add(o),V1(n,e,c,h),u.bind(new Ar(h));let d=[t,i,r],p=V1(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new Ar(d,m),new Ne),p}var rt=(n=0,e=0,t=0)=>new U(n,e,t),qi=Math.PI/180,Ro=Qt.clamp,Lo=(n,e,t)=>Qt.smoothstep(t,n,e),i0=rt(1,0,0),Lr=rt(0,1,0),jw=rt(0,0,1);function xt(n,e,t=20,i=0,r=.4,a=null){let s=rt(...n).normalize(),o=rt(...e).normalize(),l=s.angleTo(o)/qi,c=a?rt(...a):l>20?s.clone().cross(o):rt(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var Ct=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),To=[.035,7,0,0,0,.5,0,0,0],Ao=xt([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),si=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),Eo=[-1,0,0],Na={dig:{keys:[Ct(-1,To,Ao),Ct(-.72,[.1,16,0,0,0,.5,0,0,0],xt([.2,-.86,.46],[0,-.42,.91],28,4,.45)),Ct(-.44,[.25,32,0,0,0,.5,0,.02,.12],xt([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,Eo)),Ct(-.25,[.27,34,0,0,0,.5,0,.03,.82],xt([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,Eo)),Ct(-.11,[.245,28,0,0,0,.5,0,.04,1],xt([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,Eo)),Ct(0,[.185,20,0,0,0,.5,0,.06,1],xt([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,Eo)),Ct(.13,[.09,17,0,0,0,.5,0,.09,1],xt([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,Eo)),Ct(.3,[.05,12,0,0,0,.5,0,.07,.8],xt([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,Eo)),Ct(.52,[.04,9,0,0,0,.5,0,.02,.1],xt([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),Ct(.95,To,Ao)],steps:[si("L",-.74,-.52,.31,.1,8),si("R",-.66,-.44,-.31,-.02,-8),si("L",.34,.58,.17,.04),si("R",.55,.78,-.17,0)]},set:{keys:[Ct(-1,To,Ao),Ct(-.78,[.045,5,0,0,0,.5,0,0,0],xt([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),Ct(-.56,[.07,-1,0,0,0,.5,0,0,0],xt([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),Ct(-.34,[.13,-4,0,0,0,.5,0,.01,0],xt([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),Ct(-.1,[.165,-5,0,0,0,.5,0,.02,0],xt([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),Ct(0,[.13,-3,0,0,0,.5,0,.03,0],xt([.11,.08,.99],[-.29,.91,.3],36,40,.26)),Ct(.07,[.06,0,0,0,0,.5,0,.05,0],xt([.08,.32,.94],[-.23,.91,.35],42,24,.22)),Ct(.17,[-.02,2,0,0,0,.5,0,.07,0],xt([.05,.44,.9],[-.22,.9,.37],46,6,.24)),Ct(.34,[0,4,0,0,0,.5,0,.07,0],xt([.06,.12,.99],[-.26,.82,.5],46,2,.34)),Ct(.56,[.03,6,0,0,0,.5,0,.03,0],xt([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),Ct(.95,To,Ao)],steps:[si("L",-1.16,-1,.19,.02,0,.035),si("R",-1.02,-.86,-.19,.03,0,.035),si("L",-.8,-.58,.25,-.03,6),si("R",-.6,-.38,-.25,.08,-4),si("L",.42,.64,.17,.02),si("R",.62,.82,-.17,0)]},spike:{keys:[Ct(-1.45,To,Ao),Ct(-1.18,[.05,6,0,0,0,.5,0,0,0],xt([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),Ct(-.88,[.05,0,0,-4,-6,.58,0,0,0],xt([.16,.2,.97],[-.1,.9,.42],65,8,.3),xt([.26,.04,.96],[-.26,.94,.22],60,8,.3)),Ct(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],xt([.08,.52,.85],[.02,.8,.6],72,4,.2),xt([.8,.12,.35],[-.42,.7,.58],28,12,.3)),Ct(-.34,[.09,-10,0,-24,-30,.62,0,0,0],xt([.05,.6,.8],[.03,.76,.65],75,0,.18),xt([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),Ct(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],xt([.1,.3,.95],[-.02,.55,.84],70,0,.25),xt([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),Ct(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],xt([.18,-.2,.96],[-.12,.3,.95],60,0,.4),xt([.66,.72,.22],[.02,.66,-.75],6,34,.15)),Ct(0,[.03,8,-9,4,12,.2,0,.12,0],xt([.22,-.62,.75],[-.24,.2,.95],45,0,.6),xt([.44,.76,.47],[.05,.93,.36],4,8,.12)),Ct(.07,[.035,15,-8,9,22,.16,0,.14,0],xt([.24,-.8,.55],[-.3,.12,.95],40,0,.7),xt([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),Ct(.17,[.05,21,-5,12,30,.14,0,.15,0],xt([.25,-.88,.4],[-.3,0,.95],40,0,.7),xt([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),Ct(.32,[.06,20,-2,10,28,.22,0,.13,0],xt([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),xt([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),Ct(.62,[.045,11,0,4,8,.45,0,.04,0],xt([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),xt([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),Ct(1.05,To,Ao)],steps:[si("R",-1.12,-.86,-.17,-.16,-14),si("L",-.62,-.26,.13,.4,2,.07),si("R",.13,.44,-.17,.3,0,.075),si("L",.52,.76,.17,.1),si("R",.78,1,-.17,0),si("L",.98,1.18,.17,0)]}},hr=29,Mu=9,Y1=10;for(let n of Object.values(Na)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(hr));for(let i=0;i<hr;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function Ql(n,e,t){let i=Na[n],r=i.keys;e=Ro(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,p=c-l;for(let m=0;m<hr;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var r0=class{constructor(){this.out=new Float64Array(hr),this.off=new Float64Array(hr),this.a=new Float64Array(hr),this.b=new Float64Array(hr),this.fresh=!0}raw(e,t,i,r){Ql(e,t,this.a),Ql(i,-r,this.b);let a=Na[i],s=Lo(a.start,a.start+.3,-r);for(let o=0;o<hr;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<hr;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<hr;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},Nn=rt(),za=rt(),Xn=rt(),Jl=new it,y2=new Ne,x2=()=>({u:rt(),h:rt(),f:rt(),g:rt(),n:rt(),shoulder:rt(),elbow:rt(),wrist:rt(),curl:.4,pron:0,ext:0});function _2(n,e,t,i,r,a,s){let o=e>0?Mu:Mu+Y1;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Lr,a),s.h.applyAxisAngle(Lr,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*qi),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),Z1(s,e),s}function Z1(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*qi),Nn.crossVectors(n.f,za.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(Nn,n.ext*qi),n.n.applyAxisAngle(Nn,n.ext*qi)}function a0(n,e,t,i,r){Nn.copy(t).sub(n.shoulder);let a=Ro(Nn.length(),Math.abs(i-r)+.02,(i+r)*.9985);Nn.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));Xn.copy(n.h).addScaledVector(Nn,-n.h.dot(Nn)).normalize(),za.crossVectors(Nn,Xn).normalize(),n.elbow.copy(n.shoulder).addScaledVector(Nn,s).addScaledVector(za,o),n.wrist.copy(n.shoulder).addScaledVector(Nn,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),Xn.crossVectors(n.u,n.f),Xn.lengthSq()>.004?(Xn.normalize(),Xn.dot(n.h)<0&&Xn.negate(),n.h.copy(Xn)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),Z1(n,e)}function j1(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=rt(1,0,0).applyAxisAngle(Lr,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),p=Ro(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));a0(c,h,u.lerp(v,t).setLength(d).add(c.shoulder),i,r)}}function Kl(n,e,t,i,r=rt()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Lr.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(Nn.set(0,i*.5,i*.42))}var s0=(n,e,t)=>Math.max(n==="set"?Lo(-.48,-.04,-t):Lo(-.17,-.01,-t),0),Co=(n,e,t)=>(Nn.copy(e).addScaledVector(n,-e.dot(n)).normalize(),za.crossVectors(n,Nn),t.setFromRotationMatrix(y2.makeBasis(n,Nn,za))),_u=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],$1=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],ec=class{constructor(e,t,i,r=null){this.H=i,this.corrL=rt(),this.corrR=rt(),this.onStep=null;let a=t.joints,s=h=>rt(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[rt(0,.52,-.012),rt(0,.585,-.012),rt(0,.69,-.018),rt(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new xn,this.root.scale.setScalar(i),e.add(this.root),this.bones=_u.map(h=>{let u=new Wn;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=$1[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new Ar(this.bones,l.map(h=>new Ne().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=_u.map(()=>new it),this.P=_u.map(()=>rt()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>Co(h,u,new it).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),f=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),b={u:m.clone().sub(p).normalize(),f:v.clone().sub(m).normalize(),g:f.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},C=rt(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:c(b.u,C),iff:c(b.f,C),ig:c(b.g,rt(-u,0,0)),it:c(b.t,i0),is:c(b.s,i0),du:b.u,arm:x2(),foot:{p:rt(u*.17,0,0),a:rt(u*.17,0,0),b:rt(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new r0,this.hip=rt(0,0,0),this.anchor=rt(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(Lr,this.face).add(za.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[f,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[b,C]of Na[f].steps.entries()){if(x!==C.t0<0||g<C.t0||g>C.t1)continue;let S=this.side[C.f].foot,F=y+":"+b;if(S.id===F)continue;S.id=F,S.goal={x:C.x,z:C.z,yaw:C.yaw*qi};let _=h(S.goal,rt()),L=S.p.distanceTo(_);this.begin(S,_,S.goal.yaw+this.face,Math.max(C.t1-g,.13+L*.22),Math.max(.022,Math.min(C.h,.03+L*.16)))}let{L:d,R:p}=this.side,m=d.foot,v=p.foot;if(m.k>=1&&v.k>=1){let f=[m,v].map(y=>{let x=h(y.goal,rt()).sub(y.p);return x.y=0,x}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let y=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],b=f[y].clampLength(0,this.run?1.05:.6),C=b.length();this.begin(x,b.add(x.p),x.goal.yaw+this.face,this.run?.115+C*.105:(.14+C*.25)*u,.02+C*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=Ro(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,Xn),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(_u.map((de,q)=>[de,q])),p=h.L.foot,m=h.R.foot,v=e[0],f=e[1]*qi,g=e[2]*qi,y=e[3]*qi+this.face,x=e[4]*qi,b=e[5],C=rt(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(Lr,this.face),S=p.p.x+(m.p.x-p.p.x)*b+C.x,F=p.p.z+(m.p.z-p.p.z)*b+C.z,_=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(S-this.hip.x)*_,this.hip.z+=(F-this.hip.z)*_;let L=this.rest[0].y*c-v,k=new Un(0,0,0,"YXZ");o[0].setFromEuler(k.set(f*.35,y,g*.4)),o[1].setFromEuler(k.set(f*.7,y+x*.5,g*.7)),o[2].setFromEuler(k.set(f,y+x,g)),l[0].set(this.hip.x,L,this.hip.z);let N=(de,q)=>l[de].copy(u[de]).multiplyScalar(c).applyQuaternion(o[q]).add(l[q]);N(1,0),N(2,1),N(3,2),Xn.copy(i).sub(l[3]);let H=this.face+Ro(Math.atan2(Xn.x,Math.max(.15,Xn.z))-this.face,-1,1),X=Ro(-Math.atan2(Xn.y-.1,Math.hypot(Xn.x,Xn.z)),-.85,.55),j=t>=1?1:1-Math.exp(-t*11);this.headY+=(H-this.headY)*j,this.headP+=(X-this.headP)*j,o[3].setFromEuler(k.set(this.headP*.9,this.headY*.85,g*.3));let le=y+x;for(let de of["L","R"]){let q=h[de],ae=d["up"+de],Y=q.s>0?Mu:Mu+Y1,re=Lo(-.3,.8,e[Y+1]),ge=Lo(.3,1,e[Y+2]);s[ae].position.copy(u[ae]).add(Xn.set(-q.s*(this.med*re+.022*e[8]),.026*re,.016*ge+.02*e[8])),l[ae].copy(s[ae].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),_2(e,q.s,l[ae],q.lu,q.lf,le,q.arm)}let Z=h.L.arm,he=h.R.arm,ce=h.L.lu,fe=h.L.lf;j1(Z,he,e[8],ce,fe,le);{let de=rt();r&&a>0&&de.copy(r.p).sub(Kl(r.act,Z,he,r.r,rt())).clampLength(0,.4).multiplyScalar(a);let q=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let ae=de.clone(),Y=de;if(r?.act==="spike"&&ae.set(0,0,0),r?.act==="set"&&a>0)for(let[re,ge,T]of[[Z,1,ae],[he,-1,Y]])T.set(ge*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(re.wrist).addScaledVector(re.g,-.09).addScaledVector(re.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(Y,q),this.corrL.lerp(ae,q);for(let[re,ge,T]of[[Z,1,this.corrL],[he,-1,this.corrR]])if(T.lengthSq()>1e-7){let M=re.wrist.clone().sub(re.shoulder),A=M.length(),z=M.clone().add(T),R=z.length();a0(re,ge,z.setLength(R+(A-R)*Math.min(1,e[8])).add(re.shoulder),ce,fe)}if(r&&a>.6&&r.act!=="set")for(let re=0;re<4;re++){let ge=r.p.clone().sub(Kl(r.act,Z,he,r.r,rt())).clampLength(0,.25).multiplyScalar(Lo(.6,1,a));if(r.act==="dig"){let T=Z.wrist.clone().add(he.wrist).sub(Z.shoulder).sub(he.shoulder).normalize();ge.addScaledVector(T,-ge.dot(T))}if(ge.lengthSq()<1e-6)break;for(let[T,M]of r.act==="spike"?[[he,-1]]:[[Z,1],[he,-1]]){let A=T.wrist.clone().sub(T.shoulder),z=A.length(),R=A.add(ge),O=R.length();a0(T,M,R.setLength(O+(z-O)*Math.min(1,e[8])).add(T.shoulder),ce,fe)}}e[8]>.01&&j1(Z,he,Math.min(1,e[8]),ce,fe,le,!0)}for(let de of["L","R"]){let q=h[de],ae=q.arm,Y=d["up"+de],re=Co(ae.u,ae.h,new it).multiply(q.iu),ge=rt(q.s,0,0),T=new it().setFromUnitVectors(ge,ae.u).multiply(Jl.setFromUnitVectors(q.du,ge));o[Y].copy(T).slerp(re,.55),Xn.copy(q.du).applyQuaternion(o[Y]),o[Y].premultiply(Jl.setFromUnitVectors(Xn,ae.u)),o[Y+1].copy(re);let M=Co(ae.f,ae.h,new it).multiply(q.iff);o[Y+2].copy(M),o[Y+3].copy(Jl.setFromAxisAngle(ae.f,q.s*ae.pron*qi*.6)).multiply(M),o[Y+4].copy(Co(ae.g,ae.n,new it).multiply(q.ig))}for(let de of["L","R"]){let q=h[de],ae=q.foot,Y=d["thigh"+de],re=new it().setFromAxisAngle(Lr,ae.yaw),ge=.066*c,T=.047*c;l[Y].copy(u[Y]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let M=ae.p.clone();this.air>0&&M.add(za.set(0,this.air*(de==="R"?.24:.13),-this.air*(de==="R"?.36:.2)).applyAxisAngle(Lr,this.face));let A=ae.lift,z=(q.lt+q.ls)*.993,R=rt();for(let G=0;G<56&&(R.set(0,T*Math.cos(A)+ge*Math.sin(A),ge+T*Math.sin(A)-ge*Math.cos(A)).applyQuaternion(re).add(M),R.z+=q.rz*.4,!(R.distanceTo(l[Y])<=z));G++)A+=.02;let O=ae.smooth??A;ae.smooth=O+(A-O)*(t>=1?1:1-Math.exp(-t*26)),A=ae.smooth+this.air*(de==="R"?.85:.6),R.set(0,T*Math.cos(A)+ge*Math.sin(A),ge+T*Math.sin(A)-ge*Math.cos(A)).applyQuaternion(re).add(M),R.z+=q.rz*.4,Nn.copy(R).sub(l[Y]);let E=Math.min(Nn.length(),z);Nn.normalize();let I=Nn.clone(),W=(q.lt**2-q.ls**2+E*E)/(2*E),ee=Math.sqrt(Math.max(0,q.lt**2-W*W)),B=rt(q.s*.16,0,1).applyAxisAngle(Lr,(ae.yaw+y)*.5);B.addScaledVector(I,-B.dot(I)).normalize();let w=l[Y].clone().addScaledVector(I,W).addScaledVector(B,ee),P=B.clone().cross(I).normalize();o[Y].copy(Co(w.clone().sub(l[Y]).normalize(),P,new it).multiply(q.it)),o[Y+1].copy(Co(R.clone().sub(w).normalize(),P,new it).multiply(q.is)),o[Y+2].copy(re).multiply(Jl.setFromAxisAngle(i0,A))}s[0].position.copy(l[0]).divideScalar(c);for(let de=0;de<s.length;de++){let q=$1[de];q<0?s[de].quaternion.copy(o[de]):s[de].quaternion.copy(Jl.copy(o[q]).invert()).multiply(o[de])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),l=this.face;this.face=this.faceT;let c={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let f=this.side[v].foot;c[v]=[f.p.clone(),f.yaw,f.lift,f.smooth];let g=Na[e].steps.filter(y=>y.f===v&&y.t0<0).pop();f.p.set(g.x,0,g.z).applyAxisAngle(Lr,this.face).add(za.set(t,0,i)),f.yaw=g.yaw*qi+this.face,f.lift=0}let p=Ql(e,0,new Float64Array(hr));this.pose(p,1,rt(0,2,3),null,0);let m=Kl(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let f=this.side[v].foot;[f.yaw,f.lift]=[c[v][1],c[v][2]],f.p.copy(c[v][0]),f.smooth=c[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=l,this.air=a,m}};var tc=(...n)=>({value:new U(...n)}),Ir={orSole:tc(1,1,1),orVetri:tc(1,1,1),orScena:tc(1,1,1),orCielo:tc(1,1,1),orMare:tc(1,1,1)},Po={arena:"giorno",roma:"sera",cervia:"sera"},Pr=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),bu=Math.PI/180,Io=null;try{let n=new URLSearchParams(location.search).get("ora");n&&(Io=n)}catch{}function M2(){if(!Io)return new Date;if(/^\d+(\.\d+)?$/.test(Io)){let e=new Date,t=+Io;return e.setHours(Math.floor(t),Math.round(t%1*60),0,0),e}let n=new Date(Io);return isNaN(n)?new Date:n}function J1(n=M2()){let e=n.getFullYear(),t=(Date.UTC(e,n.getMonth(),n.getDate())-Date.UTC(e,0,1))/864e5,i=2*Math.PI*(t-81)/365,r=9.87*Math.sin(2*i)-7.53*Math.cos(i)-1.5*Math.sin(i),a=Math.max(new Date(e,0,1).getTimezoneOffset(),new Date(e,6,1).getTimezoneOffset()),s=(a-n.getTimezoneOffset())/60,o=n.getHours()+n.getMinutes()/60-s+r/60-.16,l=(o-12)*15*bu,c=-23.44*bu*Math.cos(2*Math.PI*(t+10)/365),h=42.5*bu;return Math.asin(Math.sin(h)*Math.sin(c)+Math.cos(h)*Math.cos(c)*Math.cos(l))/bu}var K1=n=>{Io=n==null?null:String(n)},aa=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t),b2=()=>J1()<1.5,o0=n=>Po[n]&&Po[n]==="sera"===b2()?"2":"",Su={el:40,sera:!1};function Q1(n,e=""){let t=J1(),i=Ir,r=(c,h)=>i[c].value.set(...h),a=!!Po[n]&&Po[n]==="sera"==(e==="2");Su.el=t,Su.sera=t<1.5;let s=Pr(-1,9,t),o=aa([1.05,.5,.2],[1,1,1],Pr(3,24,t));r("orSole",Po[n]?a?[0,0,0]:o:o.map(c=>c*s));let l=aa([.8,.45,.23],[1,1,1],Pr(4,19,t));if(l=aa([.16,.21,.4],l,Pr(-3,6,t)),l=aa([.006,.009,.02],l,Pr(-9,-3,t)),r("orVetri",l),!Po[n]){r("orScena",[1,1,1]),r("orCielo",[1,1,1]),r("orMare",[1,1,1]);return}if(a){let c=aa([.05,.075,.105],[1,1,1],Pr(-11,-3,t));r("orScena",[1,1,1]),r("orCielo",c),r("orVetri",c),r("orMare",aa([.05,.06,.08],[.16,.2,.3],Pr(-11,-3,t)))}else{let c=aa([.98,.66,.42],[1,1,1],Pr(2,20,t));r("orScena",c),r("orVetri",aa([.96,.74,.58],[1,1,1],Pr(2,20,t)).map((h,u)=>h/c[u])),r("orCielo",aa([.96,.74,.58],[1,1,1],Pr(2,20,t))),r("orMare",c)}}var xs=21,l0=6,S2=[-11,6,.95,-20,3,1.15,10,1,.575,-.78,.247],w2=[[50.13,0],[49.37,11.21],[47.11,22.09],[43.42,32.3],[38.42,41.53]],T2=w2.flatMap(([n,e])=>[[1,1],[1,-1],[-1,1],[-1,-1]].filter(([,t])=>e||t>0).map(([t,i])=>{let r=Math.hypot(n,25.75,.78*e);return[t*n,25.75,-3.75+i*e,-t*n/r,-25.75/r,-i*.78*e/r]})),A2={arena:{q:[1.21,.31,.175,1.1],l:T2},roma2:{q:[1.37,.76,.25,1.9],l:[[-37.6,26.92,-18.6,.781,-.563,.27],[-37.6,26.92,11.1,.781,-.563,-.27],[26.9,26.92,-19.5,-.661,-.669,.34],[26.9,26.92,12.05,-.661,-.669,-.34]]},cervia2:{q:[.7,.17,.36,.42],l:[[-9.45,8.65,-17.2,.603,-.523,.603],[-9.45,8.65,9.7,.603,-.523,-.603],[9.45,8.65,-17.2,-.603,-.523,.603],[9.45,8.65,9.7,-.603,-.523,-.603]]}},E2={panini:[[-7.975,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,-12.6,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,-12.6,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,-10.1,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,-10.1,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,2.6,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,2.6,-0,-1,-0,-1,0,0,.3,.23],[-7.975,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[-5.8,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23],[-3.625,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[-.725,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[1.45,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23],[3.625,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[6.525,12.335,5.1,-0,-1,-0,-1,0,0,1.025,.23],[8.7,12.335,5.1,-0,-1,-0,-1,0,0,.3,.23]],palaverde:[[-10.4,14.485,-18.75,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-16.45,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-14.15,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-11.85,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-9.55,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-7.25,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-4.95,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-2.65,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,-.35,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,1.95,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,4.25,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,6.55,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,8.85,-0,-1,-0,-1,0,0,1.16,.18],[-10.4,14.485,11.15,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-18.75,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-16.45,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-14.15,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-11.85,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-9.55,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-7.25,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-4.95,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-2.65,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,-.35,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,1.95,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,4.25,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,6.55,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,8.85,-0,-1,-0,-1,0,0,1.16,.18],[10.4,14.485,11.15,-0,-1,-0,-1,0,0,1.16,.18]],barton:[[-7.6,12.435,-22.45,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-19.05,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-15.65,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-12.25,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-8.85,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-5.45,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,-2.05,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,1.35,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,4.75,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,8.15,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,11.55,-0,-1,-0,-1,0,0,.69,.25],[-7.6,12.435,14.95,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-22.45,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-19.05,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-15.65,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-12.25,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-8.85,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-5.45,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,-2.05,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,1.35,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,4.75,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,8.15,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,11.55,-0,-1,-0,-1,0,0,.69,.25],[7.6,12.435,14.95,-0,-1,-0,-1,0,0,.69,.25]],trento:[[-11.15,13.175,-26.5,-0,-1,-0,-1,0,0,1.65,1.92],[-11.15,13.175,-19.75,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,-11.75,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,-6,-0,-1,-0,-1,0,0,1.65,1.42],[-11.15,13.175,.25,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,8.25,-0,-1,-0,-1,0,0,1.65,3.17],[-11.15,13.175,14.25,-0,-1,-0,-1,0,0,1.65,1.17],[-11.15,13.175,19,-0,-1,-0,-1,0,0,1.65,1.92],[-11.445,12.256,-21.25,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,-14.25,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,-7.55,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,.05,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,6.75,-.343,-.939,-0,-.939,.343,0,.17,.625],[-11.445,12.256,13.75,-.343,-.939,-0,-.939,.343,0,.17,.625],[11.15,13.175,-26.5,-0,-1,-0,-1,0,0,1.65,1.92],[11.15,13.175,-19.75,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,-11.75,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,-6,-0,-1,-0,-1,0,0,1.65,1.42],[11.15,13.175,.25,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,8.25,-0,-1,-0,-1,0,0,1.65,3.17],[11.15,13.175,14.25,-0,-1,-0,-1,0,0,1.65,1.17],[11.15,13.175,19,-0,-1,-0,-1,0,0,1.65,1.92],[11.445,12.256,-21.25,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,-14.25,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,-7.55,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,.05,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,6.75,.343,-.939,-0,-.939,-.343,0,.17,.625],[11.445,12.256,13.75,.343,-.939,-0,-.939,-.343,0,.17,.625],[-5.2,13.175,-28.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-28.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-21.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-21.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-14.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-14.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-7.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-7.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,-.25,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,-.25,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,6.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,6.75,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,13.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,13.75,-0,-1,-0,-1,0,0,.3,.17],[-5.2,13.175,20.75,-0,-1,-0,-1,0,0,.3,.17],[5.2,13.175,20.75,-0,-1,-0,-1,0,0,.3,.17]],civitanova:[[-7.2,10.585,-23.42,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-22.43,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-18.98,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-17.99,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-14.54,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-13.55,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-10.1,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-9.11,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-5.66,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,-4.67,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-1.55,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,-.56,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,3.22,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,4.21,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,7.66,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,8.65,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,12.1,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,13.09,-0,-1,-0,-1,0,0,.275,.225],[-7.2,10.585,16.54,-0,-1,-0,-1,0,0,.275,.555],[-7.2,10.585,17.53,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-23.42,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-22.43,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-18.98,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-17.99,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-14.54,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-13.55,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-10.1,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-9.11,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-5.66,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,-4.67,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-1.55,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,-.56,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,3.22,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,4.21,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,7.66,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,8.65,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,12.1,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,13.09,-0,-1,-0,-1,0,0,.275,.225],[7.2,10.585,16.54,-0,-1,-0,-1,0,0,.275,.555],[7.2,10.585,17.53,-0,-1,-0,-1,0,0,.275,.225]],dozza:[[13.26,21.575,-1.84,-0,-1,-0,-1,0,0,.39,.26],[12.86,21.575,.03,-0,-1,-0,-1,0,0,.39,.26],[12.19,21.575,1.82,-0,-1,-0,-1,0,0,.39,.26],[11.27,21.575,3.49,-0,-1,-0,-1,0,0,.39,.26],[10.13,21.575,5.03,-0,-1,-0,-1,0,0,.39,.26],[8.78,21.575,6.38,-0,-1,-0,-1,0,0,.39,.26],[7.24,21.575,7.52,-0,-1,-0,-1,0,0,.39,.26],[5.57,21.575,8.44,-0,-1,-0,-1,0,0,.39,.26],[3.78,21.575,9.11,-0,-1,-0,-1,0,0,.39,.26],[1.91,21.575,9.51,-0,-1,-0,-1,0,0,.39,.26],[-1.91,21.575,9.51,-0,-1,-0,-1,0,0,.39,.26],[-3.78,21.575,9.11,-0,-1,-0,-1,0,0,.39,.26],[-5.57,21.575,8.44,-0,-1,-0,-1,0,0,.39,.26],[-7.24,21.575,7.52,-0,-1,-0,-1,0,0,.39,.26],[-8.78,21.575,6.38,-0,-1,-0,-1,0,0,.39,.26],[-10.13,21.575,5.03,-0,-1,-0,-1,0,0,.39,.26],[-11.27,21.575,3.49,-0,-1,-0,-1,0,0,.39,.26],[-12.19,21.575,1.82,-0,-1,-0,-1,0,0,.39,.26],[-12.86,21.575,.03,-0,-1,-0,-1,0,0,.39,.26],[-13.26,21.575,-1.84,-0,-1,-0,-1,0,0,.39,.26],[-13.26,21.575,-5.66,-0,-1,-0,-1,0,0,.39,.26],[-12.86,21.575,-7.53,-0,-1,-0,-1,0,0,.39,.26],[-12.19,21.575,-9.32,-0,-1,-0,-1,0,0,.39,.26],[-11.27,21.575,-10.99,-0,-1,-0,-1,0,0,.39,.26],[-10.13,21.575,-12.53,-0,-1,-0,-1,0,0,.39,.26],[-8.78,21.575,-13.88,-0,-1,-0,-1,0,0,.39,.26],[-7.24,21.575,-15.02,-0,-1,-0,-1,0,0,.39,.26],[-5.57,21.575,-15.94,-0,-1,-0,-1,0,0,.39,.26],[-3.78,21.575,-16.61,-0,-1,-0,-1,0,0,.39,.26],[-1.91,21.575,-17.01,-0,-1,-0,-1,0,0,.39,.26],[1.91,21.575,-17.01,-0,-1,-0,-1,0,0,.39,.26],[3.78,21.575,-16.61,-0,-1,-0,-1,0,0,.39,.26],[5.57,21.575,-15.94,-0,-1,-0,-1,0,0,.39,.26],[7.24,21.575,-15.02,-0,-1,-0,-1,0,0,.39,.26],[8.78,21.575,-13.88,-0,-1,-0,-1,0,0,.39,.26],[10.13,21.575,-12.53,-0,-1,-0,-1,0,0,.39,.26],[11.27,21.575,-10.99,-0,-1,-0,-1,0,0,.39,.26],[12.19,21.575,-9.32,-0,-1,-0,-1,0,0,.39,.26],[12.86,21.575,-7.53,-0,-1,-0,-1,0,0,.39,.26],[13.26,21.575,-5.66,-0,-1,-0,-1,0,0,.39,.26]],mandela:[[-11.9,14.035,-18.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-12.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-6.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,-.75,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,5.25,-0,-1,-0,-1,0,0,.71,1.75],[-11.9,14.035,11.25,-0,-1,-0,-1,0,0,.71,1.75],[-6,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[0,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[6,14.035,-22.25,-0,-1,-0,-1,0,0,1.81,.25],[11.9,14.035,-18.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-12.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-6.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,-.75,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,5.25,-0,-1,-0,-1,0,0,.71,1.75],[11.9,14.035,11.25,-0,-1,-0,-1,0,0,.71,1.75],[-6,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[0,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[6,14.035,14.75,-0,-1,-0,-1,0,0,1.81,.25],[-22,14.185,-31.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-23.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-15.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,-7.75,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,8.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,16.25,-0,-1,-0,-1,0,0,.275,.225],[-22,14.185,24.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-31.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-23.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-15.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,-7.75,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,8.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,16.25,-0,-1,-0,-1,0,0,.275,.225],[-31,14.585,24.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-31.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-23.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-15.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,-7.75,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,8.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,16.25,-0,-1,-0,-1,0,0,.275,.225],[21,14.185,24.25,-0,-1,-0,-1,0,0,.275,.225]],fiume:[[8.186,7.416,-15.25,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-12.15,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-8.95,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-5.35,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,-1.85,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,1.45,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,4.75,-.732,-.682,-0,-.682,.732,0,.09,.135],[8.186,7.416,7.85,-.732,-.682,-0,-.682,.732,0,.09,.135],[-8.186,7.376,-15.25,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-11.85,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-8.55,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-5.35,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,-1.95,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,1.35,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,4.65,.732,-.682,0,-.682,-.732,0,.09,.135],[-8.186,7.376,7.85,.732,-.682,0,-.682,-.732,0,.09,.135]]},C2={fiume:.42,barton:.3,palaverde:.24,panini:.18,trento:.24,civitanova:.22,dozza:.3,mandela:.24},eg={palestra:[0,6,1],panini:[2.9,7.3,1.5],civitanova:[7.2,7.2,1.25,[-26.5,9.15,.55,-33.75,5.45,1.9,11,.22,.88,-.4,.26]],trento:[3.4,8.6,1.4,[-24.3,10.6,1.2,-28.25,7,.85,7,.24,.9,-.36,.244]],fiume:[8.2,8.2,1.2,[8.6,6.42,.67,-15.65,6.02,1.75,4,.55,-.66,-.7,.27,1.1]],palaverde:[10.4,10.4,1.1],barton:[11.5,11.5,1.5],dozza:[8,12,1.5,[-35,12,.9,-28.75,5,1.2,10,.24,.88,-.4,.26]],mandela:[11.5,12.3,1.5]},R2=new U;function tg(n,e,t){let i={type:ri,samples:4},r=Array.from({length:6},()=>({rt:new mi(16,16,i),cam:new Pn,q:new it,b:[0,0,0,0],on:!1})),a=new mi(16,16,i),s={...Object.fromEntries(r.map((de,q)=>["v"+q,{value:de.rt.texture}])),vR:{value:r.map(()=>new Je)},vB:{value:r.map(()=>new je)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},orSole:Ir.orSole,macchia:{value:0},shaft:{value:new je(-11,6,.95,-20)},shaftB:{value:new je(3,1.15,10,1)},sunD:{value:new U(.575,-.78,.247)},lampB:{value:new be(6,1)},nF:{value:0},fP:{value:Array.from({length:48},()=>new je)},fD:{value:Array.from({length:48},()=>new je)},fS:{value:Array.from({length:48},()=>new je)},esterno:{value:0},fQ:{value:new je(1,.3,.2,1)},zone:{value:0},lo:{value:new U(-11,0,-22)},hi:{value:new U(11,9.4,11)},lamps:{value:new je(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new be(1,1)},dofK:{value:1},keep:{value:new je},him:{value:new je(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new be(1,1)},kick:{value:1},rush:{value:0},focus:{value:new be},px:{value:new be},hit:{value:0},rings:{value:Array.from({length:4},()=>new je)},eye:{value:new U},eye0:{value:new U},rot:{value:new Je},rot0:{value:new Je},shut:{value:0},pt:{value:Array.from({length:l0},()=>new je)}},o=new jt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec3 lo,hi;uniform vec4 lamps,shaft,shaftB;uniform vec3 sunD,orSole;uniform vec2 lampB;uniform vec4 fP[48],fD[48],fS[48];uniform vec4 fQ;uniform float nF,esterno;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${l0}];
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
    for(int i=0;i<${xs};i++){vec2 q=p-v*((float(i)+j)/${xs}.-.35);float w=float(i)/${xs-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${xs}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${l0};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${xs+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${xs+4}.-.42)),vec4(12.));s/=${xs+4}.;}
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
  }`}),l=[0,1].map(()=>new mi(16,16,{type:ri,depthBuffer:!1})),c={src:{value:null},step:{value:new be}},h=new qn(new Uint8Array([0,0,0,255]),1,1);h.needsUpdate=!0;let u=new mi(16,16,{type:ri,depthBuffer:!1}),d=u.clone(),p=new jt({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new jt({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),v=new jt({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),f=new La,g=new $e(new $t(2,2),o);g.frustumCulled=!1,f.add(g);for(let de of r)de.cam.matrixAutoUpdate=!1,de.cam.matrixWorldAutoUpdate=!1;let y=new Ne,x=new Ra,b=new Pn(60,1,.05,6);b.layers.set(1);let C={vmF:{value:new be},vmOn:{value:0},vmPx:{value:new be},vmRes:{value:new be},vmHalf:{value:new be},vmEye:{value:new U},vmRot:{value:new Je},vmBall:{value:new je(0,-9,0,.1)}},S=[2,3,0,1,4,5].map(de=>r[de]),F=new na,_=new Ne,L=200,k=1,N=1,H=!0,X=!0,j=new U,le=new be,Z=new U,he=new Je,ce=[],fe={finestre:s,place(de,q,ae=""){let Y=A2[q+ae],re=E2[q],ge=Y?.l||re||[];s.nF.value=ge.length,s.esterno.value=Y?1:0,Y?s.fQ.value.set(...Y.q):re&&s.fQ.value.set(0,0,.27,C2[q]),ge.forEach((I,W)=>{let ee=R2.set(I[3],I[4],I[5]).normalize(),B=I.slice(9),w=I.slice(6,9);if(Y){let P=Math.hypot(ee.x,ee.z);w=[-ee.z/P,0,ee.x/P],B=Y.q}s.fP.value[W].set(I[0],I[1],I[2],B[0]),s.fD.value[W].set(ee.x,ee.y,ee.z,B[1]),s.fS.value[W].set(w[0],w[1],w[2],0)});let[T,M,A,z]=eg[q]||eg.palestra;s.lo.value.fromArray(de?de.box:[-11,0,-22]),s.hi.value.fromArray(de?de.box.slice(3):[11,9.4,11]);let R=de?.hz,O=!de||!!R?.[0];R&&R[0]?s.lamps.value.set(T,R[1],R[2],R[3]):s.lamps.value.set(T,3.4,7.5,-18.3),s.lampN.value=R&&R[0]?R[4]:8,s.lampB.value.set(M,A);let E=z||S2;s.shaft.value.set(...E.slice(0,4)),s.shaftB.value.set(...E.slice(4,8)),s.sunD.value.set(...E.slice(8,11)).normalize(),s.air_.value.set(O?A:0,!de||z?E[7]:0),s.macchia.value=z?.[11]||0,s.dofK.value=de?.62:1},set zone(de){s.zone.value=de},set dof(de){s.dofK.value=de},get dof(){return s.dofK.value},get wide(){return H},set wide(de){H=de,X=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:C.vmF,focus:new be,rig:null,cull:[],ball:C.vmBall.value,viewmodel(de,q,ae=!1){let Y=de.onBeforeCompile;return de.onBeforeCompile=(re,ge)=>{Y?.call(de,re,ge),Object.assign(re.uniforms,C,q),re.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+re.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(ae?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),ae&&(re.fragmentShader=re.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),re.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+re.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},de.customProgramCacheKey=()=>"vm"+de.type+ae,de},resize(de){k=innerWidth,N=innerHeight;let q=k/N,ae=Math.min(devicePixelRatio||1,de?1.5:1);n.setPixelRatio(ae),n.setSize(k,N),t.aspect=q,t.fov=q<.8?86:70,t.updateProjectionMatrix(),b.aspect=q,b.updateProjectionMatrix(),L=N*Qt.lerp(.285,.36,Qt.smoothstep(q,.7,1.35));let Y=q<1;s.half_.value.set(k/2/L,N/2/L),s.px.value.set(1/(L*ae),1/(L*ae));let re=k/2/L*1.27,ge=N/2/L*1.27,T=Y?9:Math.min(.9,re*.4),M=L*ae*(de?1.12:.85)*fe.scale;s.split.value=T;let A=[],z=new U(1,0,0),R=new U(0,1,0),O=new U,E=new it,I=(B,w)=>{let P=B*B+w*w;return O.set(4*B,4*w,P-4).multiplyScalar(1/(4+P))};r.forEach((B,w)=>{let P=w>>1,G=w%2?-1:1;if(B.on=!Y||P===1,!B.on)return;let K=P===0?-re:P===1?-Math.min(T,re):T,Q=P===0?-T:P===1?Math.min(T,re):re,se=10,J=10,ue=null;for(let ie=0;ie<(P===1?1:6);ie++)for(let Me=0;Me<7;Me++){let Ie=P===1?0:(P===0?1:-1)*(.6+ie*.12),Fe=G*(.22+Me*.12),Ee=new it().setFromAxisAngle(R,Ie).multiply(new it().setFromAxisAngle(z,Fe));E.copy(Ee).invert();let Le=9,Be=-9,_t=9,Mt=-9,lt=9,nt=!0,pt=(dn,wt)=>(I(dn,wt).applyQuaternion(E),O.z>-.12&&(nt=!1),[O.x/-O.z,O.y/-O.z]);for(let dn=0;dn<=se&&nt;dn++)for(let wt=0;wt<=J&&nt;wt++){let Ln=K+(Q-K)*dn/se,Jt=G*ge*wt/J,[Gt,Zi]=pt(Ln,Jt);if(Le=Math.min(Le,Gt),Be=Math.max(Be,Gt),_t=Math.min(_t,Zi),Mt=Math.max(Mt,Zi),Math.abs(Ln)>k/2/L*1.02||Math.abs(Jt)>N/2/L*1.02)continue;let Ji=.004,br=pt(Ln+Ji,Jt),Ki=pt(Ln,Jt+Ji),Vr=(br[0]-Gt)/Ji,V=(Ki[0]-Gt)/Ji,ne=(br[1]-Zi)/Ji,ve=(Ki[1]-Zi)/Ji,pe=Vr*Vr+V*V+ne*ne+ve*ve,we=Vr*ve-V*ne;lt=Math.min(lt,Math.sqrt(Math.max(0,(pe-Math.sqrt(Math.max(0,pe*pe-4*we*we)))/2)))}if(!nt)continue;let $=(Be-Le+.06)/lt,Ot=(Mt-_t+.06)/lt;(!ue||$*Ot<ue.a)&&(ue={a:$*Ot,w:$,t:Ot,q:Ee,b:[Le-.03,Be+.03,_t-.03,Mt+.03],sv:lt})}B.q.copy(ue.q),B.b=ue.b;let xe=M*(Y||P===1?1:.8);B.w=Math.min(4096,Math.max(16,Math.round(ue.w*xe))),B.h=Math.min(4096,Math.max(16,Math.round(ue.t*xe)));{let ie=de?4:2;B.rt.samples!==ie&&(B.rt.dispose(),B.rt.samples=ie)}B.rt.setSize(B.w,B.h);{E.copy(ue.q).invert();let ie=1.045,Me=Math.max(K,-k/2/L*ie),Ie=Math.min(Q,k/2/L*ie),Fe=N/2/L*ie,Ee=9,Le=-9,Be=9,_t=-9;for(let Ot=0;Ot<=24;Ot++)for(let dn=0;dn<=24;dn++){I(Me+(Ie-Me)*Ot/24,G*Fe*dn/24-G*.012).applyQuaternion(E);let wt=O.x/-O.z,Ln=O.y/-O.z;Ee=Math.min(Ee,wt),Le=Math.max(Le,wt),Be=Math.min(Be,Ln),_t=Math.max(_t,Ln)}let Mt=B.b,lt=B.w/(Mt[1]-Mt[0]),nt=B.h/(Mt[3]-Mt[2]),pt=Math.max(0,Math.floor((Ee-Mt[0])*lt)-3),$=Math.max(0,Math.floor((Be-Mt[2])*nt)-3);B.cut=[pt,$,Math.min(B.w,Math.ceil((Le-Mt[0])*lt)+3)-pt,Math.min(B.h,Math.ceil((_t-Mt[2])*nt)+3)-$]}s.vR.value[w].setFromMatrix4(new Ne().makeRotationFromQuaternion(E.copy(ue.q).invert())),s.vB.value[w].set(ue.b[0],ue.b[2],1/(ue.b[1]-ue.b[0]),1/(ue.b[3]-ue.b[2]))});let W=B=>Math.min(4096,Math.max(16,Math.round(B)));for(let B of l)B.setSize(Math.max(16,Math.round(k/5)),Math.max(16,Math.round(N/5)));for(let B of[u,d])B.setSize(Math.max(16,Math.round(k/3)),Math.max(16,Math.round(N/3)));let ee=ae*Math.max(.7,fe.scale);a.setSize(W(k*ee),W(N*ee)),C.vmRes.value.set(a.width,a.height),X=!0},arms(de){let q=t.matrixWorldInverse.copy(t.matrixWorld).invert(),ae=fe.back,Y=new U(0,0,-1),re=new it,ge=new Ne,T=0;b.position.copy(t.position),b.quaternion.copy(t.quaternion),b.updateMatrixWorld(),C.vmPx.value.set(2/k,2/N);for(let M of fe.rig){let A=M.wrist.clone().applyMatrix4(q),z=A.length(),R=A.clone().divideScalar(z),O=Math.min(1.15,Math.acos(Qt.clamp(-R.z,-1,1)));re.setFromUnitVectors(R,Y);let E=L*fe.kick*(1+Math.tan(O/2)**2)/Math.max(.4,z),I=fe.toScreen(M.wrist,new U),W=I.x/k*2-1,ee=1-I.y/N*2;M.u.vmR.value.setFromMatrix4(ge.makeRotationFromQuaternion(re)),M.u.vmP.value.set(E,ae,z),M.u.vmA.value.set(W,ee),M.u.vmE.value.copy(M.elbow).applyMatrix4(q).applyQuaternion(re),M.u.vmS.value.copy(M.shoulder).applyMatrix4(q).applyQuaternion(re);{let B=M.u.vmE.value,w=M.u.vmS.value,P=Math.max(.12,ae-B.z),G=E*(z+ae)*2/k,K=E*(z+ae)*2/N,Q=.13*G/P,se=.13*K/P,J=.72,ue=()=>{let xe=1/(P*(1-J)),ie=W+w.x*xe*G,Me=ee+w.y*xe*K;return M.end=[ie,Me],Math.abs(ie)>1.02+Q||Math.abs(Me)>1.02+se};for(;!ue()&&J<.985;)J+=.008;M.u.vmC.value=J,M.out=ue()}for(let B of["tip","wrist","elbow"]){j.copy(M[B]).applyMatrix4(q).applyQuaternion(re);let w=E*(z+ae)/Math.max(.2,ae-j.z),P=(W*k/2+j.x*w)/L,G=(ee*N/2+j.y*w)/L,K=ce[T]??={x:P,y:G,vx:0,vy:0};fe.freeze?K.vx=K.vy=0:de>0&&(K.vx=X?0:(P-K.x)/de,K.vy=X?0:(G-K.y)/de),K.x=P,K.y=G,s.pt.value[T++].set(P,G,K.vx*fe.shutterArms,K.vy*fe.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(de=1/60){let q=fe.rig?fe.rig.flatMap(M=>M.mats):[];if(!H){C.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let ae=t.near,Y=t.far;for(let M of q)M.colorWrite=!1,M.depthWrite=!1;C.vmOn.value=0;let re=fe.kick>.985&&fe.rush<=0&&fe.shutter<=0&&!fe.freeze&&!fe.rings.some(M=>M.w>0),ge=!0,T=fe.rig?fe.rig.flatMap(M=>M.meshes||[]):[];for(let M of S){if(!M.on)continue;let A=M.cam,z=M.b;if(A.matrixWorld.copy(t.matrixWorld).multiply(y.makeRotationFromQuaternion(M.q)),A.matrixWorldInverse.copy(A.matrixWorld).invert(),A.projectionMatrix.makePerspective(z[0]*ae,z[1]*ae,z[3]*ae,z[2]*ae,ae,Y),A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.near=ae,A.far=Y,!ge&&!fe.warm){F.setFromProjectionMatrix(_.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse));for(let R of fe.cull)R.o.visible=F.intersectsSphere(R.s);for(let R of T)R.visible=!1}ge=!1,re&&M.rt.scissor.set(...M.cut),M.rt.scissorTest=re,n.setRenderTarget(M.rt),n.render(e,A),n.shadowMap.needsUpdate=!1}for(let M of fe.cull)M.o.visible=!0;for(let M of T)M.visible=!0;for(let M of q)M.colorWrite=!0,M.depthWrite=!0;if(s.hasArms.value=fe.rig?1:0,fe.rig){fe.arms(de),C.vmOn.value=1,C.vmHalf.value.copy(s.half_.value).divideScalar(fe.kick),C.vmEye.value.copy(t.position),C.vmRot.value.setFromMatrix4(t.matrixWorld);let M=e.background,A=n.getClearAlpha(),z=n.getClearColor(new Xe);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,b),e.background=M,n.setClearColor(z,A)}if(s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!fe.freeze||X)&&(s.eye0.value.copy(X?t.position:Z),s.rot0.value.copy(X?s.rot.value:he),s.shut.value=de>0?fe.shutter/Math.max(de,1/240):0),Z.copy(t.position),he.copy(s.rot.value),X=!1,s.kick.value=fe.kick,s.rush.value=fe.rush,s.hit.value=fe.hit,s.cap.value=fe.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(fe.focus),s.nF.value||s.air_.value.x||s.air_.value.y){g.material=p,n.setRenderTarget(u),n.render(f,x),g.material=v;for(let[M,A,z,R]of[[u,d,.55,0],[d,u,0,.55]])c.src.value=M.texture,c.step.value.set(z/u.width,R/u.height),n.setRenderTarget(A),n.render(f,x);s.haze.value=u.texture}else s.haze.value=h;{g.material=m,n.setRenderTarget(l[0]),n.render(f,x),g.material=v;for(let M of[1,2.6])for(let[A,z,R,O]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[A].texture,c.step.value.set(R*M/l[0].width,O*M/l[0].height),n.setRenderTarget(l[z]),n.render(f,x);g.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(f,x)},toScreen(de,q,ae){if(t.updateMatrixWorld(),!H)return q.copy(de).project(t),q.set((q.x+1)/2*k,(1-q.y)/2*N,0);q.copy(de).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let Y=q.length(),re=Math.acos(Qt.clamp(-q.z/Y,-1,1)),ge=2*Math.tan(Math.min(re,2.5)/2),T=Math.hypot(q.x,q.y)+1e-9,M=q.x/T*ge,A=q.y/T*ge;return ae?.set(M,A),q.set(k/2+M*L*fe.kick,N/2-A*L*fe.kick,0)}};return fe}var _s=8,ur=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),ng=new Ea(new Uint8Array(4*_s).fill(128),1,1,_s);ng.needsUpdate=!0;var on={mic:{value:ng},relief:{value:0},ampio:{value:1},sole:{value:new je(0,1,0,0)},sab:{value:null},...Ir};on.sab.value=(()=>{let n=new qn(new Uint8Array([128,128,128,255]),1,1);return n.needsUpdate=!0,n})();var c0=null,ig=n=>c0||(c0=fetch("./sabbia.webp?v=54").then(e=>{if(!e.ok)throw new Error("sabbia "+e.status);return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(e=>{let t=ur(new Xt(e));t.flipY=!1,t.wrapS=t.wrapT=In,t.minFilter=Si,t.anisotropy=8,t.needsUpdate=!0,n.initTexture(t),on.sab.value=t}).catch(e=>{throw c0=null,e})),Ms=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform sampler2D sab;uniform vec4 sole;uniform float relief,ampio;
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
`,h0=null,wu=()=>h0||(h0=(async()=>{let n=await fetch("./micro.webp?v=54");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*_s;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*_s).data,s=new Uint8Array(t*t*_s*4),o=t-1;for(let c=0;c<_s;c++){let h=c*t*t;for(let u=0;u<t;u++){let d=h+u*t,p=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let f=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,y=(a[(m+v)*4]-a[(p+v)*4])*1.5,x=f*4;s[x]=Math.max(0,Math.min(255,128+g)),s[x+1]=Math.max(0,Math.min(255,128+y)),s[x+2]=a[f*4],s[x+3]=255}}}i.width=i.height=1;let l=new Ea(s,t,t,_s);l.format=_n,l.wrapS=l.wrapT=In,l.minFilter=Si,l.magFilter=Dn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,on.mic.value=l})().catch(n=>{throw h0=null,n}));var Ba=-3.75,bs=2.43,sa={netOn:{value:0},netCol:{value:new Xe(.05,.04,.12)},netX:{value:1}};function rg(n,e){let t=new xn;t.visible=!1,t.position.z=Ba,n.add(t);let i={hitAt:{value:new U(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(_,L)=>(_.onBeforeCompile=k=>{Object.assign(k.uniforms,i),k.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(L?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${L?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},_.customProgramCacheKey=()=>"rete"+L,_),a=_=>(Object.assign(_,{transparent:!0,depthWrite:!1,blending:go,blendSrc:jh,blendDst:Wl,blendSrcAlpha:hs,blendDstAlpha:Wl}),_),s=e(256,256,(_,L,k)=>{_.clearRect(0,0,L,k),_.fillStyle="#fff";for(let N=0;N<4;N++)_.fillRect(N*64,0,5,k),_.fillRect(0,N*64,L,5);_.fillStyle="rgba(255,255,255,1)";for(let N=0;N<4;N++)for(let H=0;H<4;H++)_.beginPath(),_.arc(N*64+2.5,H*64+2.5,5.5,0,7),_.fill()});s.wrapS=s.wrapT=In,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new At({map:s,color:"#0c0d11",roughness:.7,side:kt}),0)),l=e(128,128,(_,L,k)=>{_.fillStyle="#f3f2ec",_.fillRect(0,0,L,k);for(let N=0;N<L;N+=4)_.fillStyle=`rgba(60,60,70,${.05+.05*(N/4%2)})`,_.fillRect(N,0,2,k),_.fillRect(0,N,L,2)});l.wrapS=l.wrapT=In,l.repeat.set(120,1);let c=r(new At({map:l,roughness:.75,side:kt}),0),h=(_,L,k,N,H=0,X=120,j=2)=>{let le=new $e(new $t(L,k,X,j),_);return le.position.set(0,N,H),t.add(le),le},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let _ of[-.006,.006])h(c,9.5,.07,bs-.035,_);let d=h(c,9.5,.05,1.43),p=new At({color:"#c9ced6",metalness:.75,roughness:.32}),m=new At({color:"#2b1d78",roughness:.55}),v=new At({color:"#23262d",roughness:.5,metalness:.5}),f=(_,L,k,N,H)=>{let X=new $e(new lr(_,_,L,24),H);return X.position.set(k,N,0),X.castShadow=!0,t.add(X),X};for(let _ of[-1,1]){f(.045,2.55,_*5.15,1.275,p),f(.13,1.95,_*5.15,.98,m);for(let k of[2.4,1.43]){let N=new $e(new lr(.006,.006,.42,8),v);N.rotation.z=Math.PI/2,N.position.set(_*4.95,k,0),t.add(N)}for(let k=0;k<18;k++){let N=new $e(new lr(.005,.005,.1,8),new At({color:k%2?"#f4f4f0":"#d3202c",roughness:.4}));N.position.set(_*4.5,1.48+k*.1,.02),t.add(N)}let L=new $e(new $t(.05,1),c);L.position.set(_*4.5,1.93,.008),t.add(L)}let g=e(2048,512,(_,L,k)=>{let N=_.createLinearGradient(0,0,0,k);N.addColorStop(0,"#2a1d63"),N.addColorStop(1,"#150f36"),_.fillStyle=N,_.fillRect(0,0,L,k);for(let H=0;H<9e3;H++)_.fillStyle=`rgba(${H%2?"255,255,255":"0,0,0"},.028)`,_.fillRect(Math.random()*L,Math.random()*k,2,1);_.fillStyle="#cbbdff",_.globalAlpha=.9,_.fillRect(0,26,L,5),_.fillRect(0,k-34,L,5),_.globalAlpha=1,_.textAlign="center",_.textBaseline="middle",_.fillStyle="#fff",_.font='italic 900 300px "Sofia Extra",sans-serif',_.fillText("MIA!",L/2,k/2+16),_.fillStyle="#3dffa0",_.font='italic 900 74px "Sofia Extra",sans-serif';for(let H of[-1,1])_.fillText("PALLA NASCOSTA",L/2+H*640,k/2+8)});g.anisotropy=16;let y=new $t(9.5,2.4,240,40),x=y.attributes.position;for(let _=0;_<x.count;_++){let L=x.getX(_),k=.5-x.getY(_)/2.4,N=Math.abs(Math.sin(L*Math.PI/.95));x.setZ(_,.05*k*Math.sin(L*4.1)+.03*(.2+k)*Math.sin(L*11.3+k*1.5)+.016*Math.sin(L*23+2*k)),x.setY(_,x.getY(_)-.03*N*(1-k)**2)}y.computeVertexNormals();let b=r(new At({map:g,roughness:.86,side:kt}),1),C=new $e(y,b);C.position.set(0,1.215,.03),C.castShadow=!0,t.add(C);let S={group:t,veil:C,set beach(_){t.scale.x=sa.netX.value=_?.895:1,c.color.set(_?.tape||"#ffffff"),F.visible=!!_,_&&m.color.set(_.pad)},set black(_){m.color.set(_?"#12141b":"#2b1d78")},get mode(){return sa.netOn.value},set mode(_){sa.netOn.value=_,t.visible=_>0,C.visible=_>1,u.visible=d.visible=_<2},hit(_,L){i.hitAt.value.copy(_),i.amp.value=L,i.tm.value=0},update(_){i.tm.value+=_,i.clock.value+=_}},F=new xn;F.visible=!1,t.add(F);{let _=[],L=(ce,fe,de)=>{let q=new U(...ce),ae=new U(...fe).sub(q),Y=new Vi(de,ae.length(),de);Y.applyQuaternion(new it().setFromUnitVectors(new U(0,1,0),ae.clone().normalize())),Y.translate(q.x+ae.x/2,q.y+ae.y/2,q.z+ae.z/2),_.push(Y)};for(let ce of[-.42,.42]){for(let fe of[-.42,.42])L([ce*1.15,-.05,fe*1.15],[ce*.8,1.85,fe*.8],.05),L([ce*1.05,1.85,fe*1.05],[ce*1.05,2.75,fe*1.05],.04);L([ce*.92,1.1,-.39],[ce*.92,1.1,.39],.04)}for(let ce=0;ce<6;ce++)L([.62-.05*ce,.28*(ce+1),-.26],[.62-.05*ce,.28*(ce+1),.26],.035);L([.66,0,-.28],[.36,1.85,-.28],.04),L([.66,0,.28],[.36,1.85,.28],.04);for(let ce of[2.35,2.75]){for(let fe of[-.44,.44])L([-.44,ce,fe],[.44,ce,fe],.035);L([.44,ce,-.44],[.44,ce,.44],.035)}let k=0;for(let ce of _)k+=ce.attributes.position.count;let N=new Float32Array(k*3),H=new Float32Array(k*3),X=[],j=0;for(let ce of _){N.set(ce.attributes.position.array,j*3),H.set(ce.attributes.normal.array,j*3);for(let fe of ce.index.array)X.push(fe+j);j+=ce.attributes.position.count,ce.dispose()}let le=new ot;le.setAttribute("position",new tt(N,3)),le.setAttribute("normal",new tt(H,3)),le.setIndex(X);let Z=new $e(le,new At({color:"#ecebe6",roughness:.45})),he=new $e(new Vi(.95,.06,.95),m);he.position.y=1.85,Z.castShadow=he.castShadow=!0,F.add(Z,he),F.position.x=6.95}return S.mode=0,S}var Rt=-22,Ur=11,Ge=11,Dr=(Rt+Ur)/2,wi=Ur-Rt,nc=9.6,oi={feet:Array.from({length:4},()=>new je(0,-9,0,.16)),him:new je(0,0,-7.5,1.78),ball:new je(0,-9,0,.105)};function L2(){let t=new Uint16Array(49152),i=[];for(let o=Rt+3.7;o<Ur;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=Rt+2;l<Ur;l+=3)i.push([o*Ge,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,Rt,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let p=[0,0,0];for(let m of i){let v=m[0]-o,f=m[1]-l,g=m[2]-c,y=v*v+f*f+g*g+.5,x=Math.sqrt(y),b=Math.max(0,(v*h+f*u+g*d)/x),C=Math.max(0,-(v*m[3]+f*m[4]+g*m[5])/x),S=b*C/y*m[9];p[0]+=S*m[6],p[1]+=S*m[7],p[2]+=S*m[8]}return p},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let p=0;p<3;p++)t[d+p]=Mo.toHalfFloat(h[p]+u[p]);t[d+3]=Mo.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-Ge+2*Ge*c,d=Rt+wi*h,p=Rt+wi*c,m=nc*h,v=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,nc-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-Ge+.05,m,p,1,0,0),[v*1.05,v*.98,v*.92]),a(3,l,o,r(u,m,Rt+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new qn(t,256,48,_n,ri);return s.minFilter=s.magFilter=Dn,s.needsUpdate=!0,s}var oa=.125,u0=-11.25,d0=-.25,p0=-22.25,Tu=180,Au=84,f0=268;function P2(n){let e=new Uint8Array(Tu*Au*f0).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;l.push(m/2),o.push(p.map(v=>v/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-u0)/oa)),Math.max(0,Math.ceil((s[1]-c[1]-d0)/oa)),Math.max(0,Math.ceil((s[2]-c[2]-p0)/oa))],u=[Math.min(Tu-1,Math.floor((s[0]+c[0]-u0)/oa)),Math.min(Au-1,Math.floor((s[1]+c[1]-d0)/oa)),Math.min(f0-1,Math.floor((s[2]+c[2]-p0)/oa))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=p0+d*oa-s[2],v=d0+p*oa-s[1],f=(d*Au+p)*Tu+h[0];for(let g=h[0];g<=u[0];g++,f++){let y=u0+g*oa-s[0],x=0,b=-9;for(let F=0;F<3;F++){let _=Math.abs(y*o[F][0]+v*o[F][1]+m*o[F][2])-l[F];_>0&&(x+=_*_),_>b&&(b=_)}let C=b>0?Math.sqrt(x):b,S=(C+.2)*255;S<e[f]&&(e[f]=S<0?0:S)}}}let i=new ao(e,Tu,Au,f0);return i.format=_o,i.type=cr,i.minFilter=i.magFilter=Dn,i.unpackAlignment=1,i.needsUpdate=!0,i}var m0=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,I2=`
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
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(Rt+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-Rt-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${Ge}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-Rt-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${Ge}.)/${2*Ge}.,z=(p.z+${-Rt}.)/${wi}.,y=p.y/${nc};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${Ge}.-abs(p.x),.50,n.x)*corner(p.z+${-Rt}.,.50,n.z)*corner(${Ur}.-p.z,.5,n.z)*corner(${nc}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${Ge}.:-${Ge}.)-o.x)/r.x,tz=((r.z>0.?${Ur}.:${Rt}.)-o.z)/r.z,ty=(${nc}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-Rt-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85)*orVetri,bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-Rt-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`,Do={ora:null};function ag(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:L2()},feet:{value:oi.feet},him:{value:oi.him},balls:{value:oi.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...sa},r=(w,P=0,G=null,K=[6,3,1,6][P],Q=!1)=>(w.userData={kind:P,cls:K,surf:Q},w.onBeforeCompile=se=>{Object.assign(se.uniforms,i,on,{cls:{value:K}}),G&&(se.uniforms.tint={value:new Xe(G)}),se.vertexShader=(Q?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+se.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${Q?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),se.fragmentShader="uniform float zone;"+(Q?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+I2+Ms+(P===1?"uniform sampler2D planks,boards,wear;"+(G?"uniform vec3 tint;":""):"")+`
`+se.fragmentShader.replace("#include <roughnessmap_fragment>",Q?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",Q?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+m0).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${G?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${Ge}.)/${2*Ge}.,(vW.z+${-Rt}.)/${wi}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${Ge-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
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
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*orSole*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${P===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},w.customProgramCacheKey=()=>"gym"+P+!!G+Q,w),a=(w,P,G={},K=0,Q)=>r(new At({color:w,roughness:P,...G}),K,null,Q),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),p=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:kt},0,6),v=a("#8c97a8",.5,{},0,0),f=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),y=new vi({color:new Xe("#cfe0ff").multiplyScalar(1.7)}),x=new vi({color:new Xe("#fff6e0").multiplyScalar(5)}),b=new Map,C=new Ne,S=new it,F=new Un,_=(w,P,G,K,Q,se,J,ue=0,xe=0,ie=!1)=>{let Me=w.uuid+ie;b.has(Me)||b.set(Me,{mat:w,cast:ie,list:[]}),b.get(Me).list.push(C.compose(new U(Q,se,J),S.setFromEuler(F.set(xe,0,ue)).clone(),new U(P,G,K)).clone())},L,k=e(512,1024,(w,P,G)=>{L=w,w.fillStyle="rgb(128,128,90)",w.fillRect(0,0,P,G)},!1),N=e(1024,2048,(w,P,G)=>{for(let K=0;K<P;K+=64)for(let Q=-600;Q<G;){let se=320+t()*620,J=57+t()*11;w.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${J}%)`,w.fillRect(K,Q,64,se),L.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,L.fillRect(K/2,Q/2,32,se/2),L.fillStyle="rgb(128,128,255)",L.fillRect(K/2,Q/2,32,1),L.fillRect(K/2,Q/2,1,se/2),w.fillStyle="rgba(70,38,14,.42)",w.fillRect(K,Q,64,2.5),w.fillRect(K,Q,2,se);for(let ue=0;ue<26;ue++)w.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,w.fillRect(K+t()*62,Q+t()*se*.7,1+t(),se*(.15+t()*.5));Q+=se}});N.wrapS=N.wrapT=In,N.anisotropy=16,k.wrapS=k.wrapT=In,k.anisotropy=16,i.planks.value=N,i.boards.value=k,i.wear.value=e(1408,2112,(w,P,G)=>{w.fillStyle="#000",w.fillRect(0,0,P,G),w.globalCompositeOperation="lighter";let K=P/(2*Ge),Q=J=>(J+Ge)*K,se=J=>(J-Rt)*K;w.lineCap="round";for(let J=0;J<520;J++){let ue=t()<.7,xe=ue?(t()+t()-1)*3.2:(t()-.5)*10,ie=ue?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Me=t()*6.28,Ie=.05+t()*.32,Fe=(t()-.5)*.25;w.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,w.lineWidth=1+t()*2.6,w.beginPath(),w.moveTo(Q(xe),se(ie)),w.quadraticCurveTo(Q(xe+Math.cos(Me)*Ie/2-Math.sin(Me)*Fe),se(ie+Math.sin(Me)*Ie/2+Math.cos(Me)*Fe),Q(xe+Math.cos(Me)*Ie),se(ie+Math.sin(Me)*Ie)),w.stroke()}for(let J=0;J<46;J++){let ue=Q((t()-.5)*9),xe=se(-16+t()*22),ie=w.createRadialGradient(ue,xe,0,ue,xe,9);ie.addColorStop(0,"rgba(255,0,0,.13)"),ie.addColorStop(1,"rgba(255,0,0,0)"),w.fillStyle=ie,w.fillRect(ue-9,xe-9,18,18)}w.fillStyle="#0f0";for(let[J,ue,xe]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])w.save(),w.translate(Q(J),se(ue)),w.rotate(xe),w.fillRect(-.16*K,-.024*K,.32*K,.048*K),w.restore()},!1);let H=new Map,X=(w,P,G,K,Q)=>{w.rotateX(-Math.PI/2).translate(G,K,Q),H.has(P)||H.set(P,[]),H.get(P).push(w)},j=w=>{let P=new ot,G=[],K=0;for(let Q of w){for(let se of Q.index.array)G.push(se+K);K+=Q.attributes.position.count}for(let[Q,se]of[["position",3],["normal",3],["uv",2]]){let J=new Float32Array(K*se),ue=0;for(let xe of w)J.set(xe.attributes[Q].array,ue),ue+=xe.attributes[Q].array.length;P.setAttribute(Q,new tt(J,se))}return P.setIndex(G),P};X(new $t(2*Ge,wi),r(new At({roughness:1}),1),0,0,Dr);let le=r(new At({roughness:1}),1,"#235089"),Z=r(new At({roughness:1}),1,"#e9e6de");for(let w of[-1,1])X(new $t(Ge-5.2,wi),le,w*(5.2+(Ge-5.2)/2),.0015,Dr);let he=(w,P,G,K)=>X(new $t(G,K),Z,w,.004,P);for(let w of[-4.5,4.5])he(w,-4.5,.055,18);for(let w of[4.5,-1.5,-4.5,-7.5,-13.5])he(0,w,9.05,.055);for(let w of[-1,1])he(w*5.2,Dr,.05,wi);X(new uo(1.8,72),le,0,.0025,-7.5),X(new Ia(1.78,1.835,90),Z,0,.0045,-7.5),X(new Ia(1.78,1.835,90),Z,0,.0045,1.2),X(new Ia(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),Z,0,.0045,-1.6),_(s,2*Ge,9.5,.2,0,4.75,Rt-.1),_(s,2*Ge,9.5,.2,0,4.75,Ur+.1);for(let w of[-1,1]){_(s,.2,9.5,wi,w*(Ge+.1),4.75,Dr),_(o,.05,1.5,wi,w*(Ge-.01),2.55,Dr);for(let P=Rt+2;P<Ur;P+=3)_(y,.06,1.9,2.3,w*(Ge-.02),6,P),_(h,.1,2,.07,w*(Ge-.05),6,P),_(h,.1,.07,2.4,w*(Ge-.05),6.95,P),_(h,.1,.07,2.4,w*(Ge-.05),5.05,P),_(d,.28,9.5,.34,w*(Ge-.12),4.75,P+1.5)}_(o,2*Ge,1.5,.05,0,2.55,Rt+.02);for(let w=-Ge+.8;w<Ge;w+=1.6)_(l,1.54,1.8,.16,w,.9,Rt+.1);for(let w=Rt+1;w<Ur;w+=2)_(l,.14,1.8,1.93,-Ge+.08,.9,w);for(let w=-8;w<=8;w+=4)_(y,2.6,1.3,.06,w,6.2,Rt+.03),_(h,.07,1.3,.1,w,6.2,Rt+.06);for(let w of[-7,-5.5,5.5,7]){for(let P of[-.45,.45])_(c,.07,3,.07,w+P,1.5,Rt+.26);for(let P=.3;P<3;P+=.2)_(c,.9,.045,.045,w,P,Rt+.29)}let ce=null,fe=[],de=(w,P)=>{let G=new co([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(xe=>new U(xe[0],xe[1],0))),K=P.length-1,Q=[],se=[];for(let xe of[0,1])for(let ie=0;ie<=w;ie++){let Me=G.getPoint(ie/w),Ie=G.getTangent(ie/w),Fe=-Ie.y,Ee=Ie.x;for(let Le=0;Le<=K;Le++){let Be=P[Le],_t=ie/w,Mt=.215*(1-.16*Math.pow(Math.abs(_t*2-1),6)),lt=.028*Be*Be,nt=(xe?-.013:.013)*(1-Math.pow(Math.abs(Be),8))+lt;Q.push(Me.x+Fe*nt,Me.y+Ee*nt,Be*Mt)}}let J=(xe,ie,Me)=>xe*(w+1)*(K+1)+ie*(K+1)+Me;for(let xe=0;xe<w;xe++)for(let ie=0;ie<K;ie++)se.push(J(0,xe,ie),J(0,xe,ie+1),J(0,xe+1,ie),J(0,xe,ie+1),J(0,xe+1,ie+1),J(0,xe+1,ie),J(1,xe,ie),J(1,xe+1,ie),J(1,xe,ie+1),J(1,xe,ie+1),J(1,xe+1,ie),J(1,xe+1,ie+1));let ue=new ot;return ue.setAttribute("position",new Ve(Q,3)),ue.setIndex(se),ue.computeVertexNormals(),ue},q=de(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),ae=de(12,[-1,-.86,0,.86,1]),Y=null;for(let w=0;w<4;w++){_(d,.9,.42*(w+1),24,Ge-.55-(3-w)*.9,.21*(w+1),-8);for(let P=-19.4;P<3.6;P+=.56)t()>.05&&fe.push(C.makeTranslation(Ge-.62-(3-w)*.9,.42*(w+1),P).clone())}{let w=Y=new Hi(ae,m,fe.length);fe.forEach((P,G)=>w.setMatrixAt(G,P)),w.receiveShadow=!0,w.computeBoundingSphere(),n.add(w);for(let P of fe){let G=new U().setFromMatrixPosition(P);_(h,.05,.24,.05,G.x,G.y+.12,G.z)}}for(let w=0;w<4;w++)_(h,.012,.05,24,Ge-1.006-(3-w)*.9,.42*(w+1)-.03,-8);for(let w=-19.6;w<4;w+=2.4)_(u,.045,1,.045,7.36,.5,w);for(let w of[.55,1])_(u,.045,.045,23.9,7.36,w,-8);let re=(w,P,G,K,Q,se,J,ue=0)=>{let xe=e(1024,Math.round(1024*P/w),J),ie=ue?new vi({map:xe,color:new Xe(ue,ue,ue)}):r(new At({map:xe,roughness:.7})),Me=new $e(new $t(w,P),ie);return Me.position.set(G,K,Q),Me.rotation.y=se,n.add(Me),Me};_(h,3.3,1.5,.14,0,4.35,Rt+.12),re(3.1,1.32,0,4.35,Rt+.2,0,(w,P,G)=>{w.fillStyle="#07090d",w.fillRect(0,0,P,G),w.textAlign="center",w.textBaseline="middle",w.fillStyle="#c9d2e2",w.font="700 58px system-ui,sans-serif",w.fillText("CASA",190,62),w.fillText("OSPITI",P-190,62),w.fillText("SET",P/2,62),w.fillStyle="#ff4a2e",w.font="800 210px ui-monospace,monospace",w.fillText("21",190,235),w.fillText("18",P-190,235),w.fillStyle="#ffc23a",w.font="800 120px ui-monospace,monospace",w.fillText("2",P/2,190),w.font="800 84px ui-monospace,monospace",w.fillText("12:47",P/2,330)},1.5);{let G=Ge-.33,K=4.05,Q=-8.5,se;se=e(4096,369,(ie,Me,Ie)=>{let Fe=ie.createLinearGradient(0,0,0,Ie);Fe.addColorStop(0,"#14305f"),Fe.addColorStop(1,"#0e2349"),ie.fillStyle=Fe,ie.fillRect(0,0,Me,Ie),ie.lineCap="round";for(let Le=0;Le<70;Le++){let Be=Le<35,_t=Be?t()*430:Me-430+t()*330,Mt=t()*Ie,lt=60+t()*170;ie.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,ie.lineWidth=2+t()*9,ie.beginPath(),ie.moveTo(_t,Mt),ie.quadraticCurveTo(_t+lt*.5,Mt-30-t()*30,_t+lt,Mt-40-t()*60),ie.stroke()}ie.fillStyle="#f4f3ee",ie.fillRect(0,14,Me,8),ie.fillRect(0,Ie-22,Me,8),ie.textAlign="center",ie.textBaseline="middle",ie.font='900 214px "Arial Black",Impact,system-ui,sans-serif',ie.fillText("PAPIRO VOLLEY",Me/2,Ie/2-34),ie.font="800 78px system-ui,sans-serif",ie.fillText("F I U M E F R E D D O",Me/2,Ie-66);let Ee=new Image;Ee.onload=()=>{let Be=322*Ee.width/Ee.height;for(let _t of[Me/2-1215,Me/2+1215])ie.save(),ie.shadowColor="rgba(0,0,0,.45)",ie.shadowBlur=14,ie.shadowOffsetY=5,ie.drawImage(Ee,_t-Be/2,(Ie-322)/2,Be,322),ie.restore();se.needsUpdate=!0},Ee.src="./logo.webp"});let J=new $t(15,1.35,180,8),ue=J.attributes.position;for(let ie=0;ie<ue.count;ie++){let Me=ue.getX(ie),Ie=ue.getY(ie),Fe=.5-Ie/1.35,Ee=Math.cos((Me+Q*0)/3*6.283);ue.setZ(ie,.022*Math.sin(Me*5.3+Fe*1.2)*(.35+Fe)+.03*Fe*Math.sin(Me*1.7)),ue.setY(ie,Ie-.035*(1+Ee)*.5*(1-Fe*.4))}J.computeVertexNormals(),se.anisotropy=16;let xe=new $e(J,r(new At({map:se,roughness:.72,side:kt})));xe.position.set(G,K,Q),xe.rotation.y=-Math.PI/2,n.add(xe),_(u,.03,.03,15+.2,G-.005,K+1.35/2-.01,Q),ce=[.05,1.35,15,G+.01,K,Q]}for(let w of[-9.4,9.4]){_(h,1.9,2.25,.1,w,1.12,Rt+.22);for(let P of[-.44,.44])_(v,.84,2.08,.06,w+P,1.06,Rt+.27),_(u,.62,.05,.06,w+P,1.02,Rt+.33);re(.62,.26,w,2.44,Rt+.24,0,(P,G,K)=>{P.fillStyle="#0c8f4c",P.fillRect(0,0,G,K),P.fillStyle="#fff",P.textAlign="center",P.textBaseline="middle",P.font="800 230px system-ui,sans-serif",P.fillText("USCITA",G/2,K/2+12)},1.35)}let ge=r(new At({color:"#efeee8",roughness:.8}));for(let w of[-16,-3]){for(let se of[3.05,3.5])_(h,.012,.04,.63,-Ge+.655,se,w);for(let se of[-.295,.295])_(h,.012,.45,.04,-Ge+.655,3.275,w+se);_(g,.24,.1,.14,-Ge+.75,3.02,w),_(f,.05,1.05,1.8,-Ge+.62,3.35,w),_(h,.055,.05,1.84,-Ge+.62,3.86,w),_(h,.055,.05,1.84,-Ge+.62,2.84,w);for(let se of[-.6,.6])_(u,.6,.06,.06,-Ge+.32,3.35,w+se);let P=new $e(new po(.225,.012,8,28),g);P.rotation.x=Math.PI/2,P.position.set(-Ge+.9,3.05,w),n.add(P);let G=[],K=new U(0,1,0);for(let se=0;se<12;se++)for(let J of[-1,1]){let ue=se*Math.PI/6,xe=ue+J*.7,ie=new U(.222*Math.cos(ue),0,.222*Math.sin(ue)),Me=new U(.13*Math.cos(xe),-.42,.13*Math.sin(xe)),Ie=Me.clone().sub(ie);G.push(new Ne().compose(ie.clone().add(Me).multiplyScalar(.5),new it().setFromUnitVectors(K,Ie.clone().normalize()),new U(1,Ie.length(),1)))}let Q=new Hi(new lr(.0042,.0042,1,5),ge,24);G.forEach((se,J)=>Q.setMatrixAt(J,se)),Q.position.set(-Ge+.9,3.04,w),Q.computeBoundingSphere(),n.add(Q)}{for(let Q of[-.42,.42])for(let se of[-.3,.3])_(u,.03,.95,.03,-8.6+se,.55,-7.2+Q),_(h,.05,.07,.05,-8.6+se,.05,-7.2+Q);for(let Q of[.42,1.02])for(let se of[-.42,.42])_(u,.62,.025,.025,-8.6,Q,-7.2+se);for(let Q of[.42,1.02])for(let se of[-.3,.3])_(u,.025,.025,.86,-8.6+se,Q,-7.2);let G=[];for(let Q=0;Q<2;Q++)for(let se=0;se<3;se++)for(let J=0;J<4;J++)G.push([-8.6-.2+se*.2+Q*.03,.52+Q*.19,-7.2-.31+J*.207]);let K=new Hi(new Wi(.103,20,14),r(new At({map:e(256,128,(Q,se,J)=>{Q.fillStyle="#e8a623",Q.fillRect(0,0,se,J),Q.strokeStyle="#17206b",Q.lineWidth=26;for(let ue=0;ue<4;ue++)Q.beginPath(),Q.moveTo(ue*se/4,-10),Q.bezierCurveTo(ue*se/4+60,J*.35,ue*se/4-20,J*.65,ue*se/4+40,J+10),Q.stroke()}),roughness:.5})),G.length);G.forEach((Q,se)=>K.setMatrixAt(se,C.compose(new U(...Q),S.setFromEuler(F.set(se*1.7,se*2.3,se)).clone(),new U(1,1,1)))),K.computeBoundingSphere(),n.add(K)}let T=e(256,256,(w,P)=>{for(let G=0;G<P;G+=16){let K=w.createLinearGradient(G,0,G+16,0);K.addColorStop(0,"#868c96"),K.addColorStop(.35,"#b2b8c0"),K.addColorStop(.6,"#a2a8b0"),K.addColorStop(1,"#848a94"),w.fillStyle=K,w.fillRect(G,0,16,P)}w.fillStyle="rgba(30,34,40,.45)",w.fillRect(0,0,P,3)});T.wrapS=T.wrapT=In,T.repeat.set(11,9);let M=r(new At({map:T,color:"#aeb6c2",roughness:.8}),0,null,4);for(let w of[-1,1]){let P=new $e(new $t(Ge+.4,wi),M);P.rotation.set(Math.PI/2,w*.13,0,"XYZ"),P.position.set(w*Ge/2,9.35,Dr),n.add(P)}let A=w=>9.95-Math.abs(w)*.13,z=(w,P,G,K,Q,se)=>_(u,Math.hypot(G-w,K-P),se,se,(w+G)/2,(P+K)/2,Q,Math.atan2(K-P,G-w));for(let w=Rt+2;w<=Ur;w+=3.4){z(-Ge,A(Ge),0,A(0),w,.13),z(0,A(0),Ge,A(Ge),w,.13),z(-Ge,7.9,Ge,7.9,w,.12);for(let P=-Ge,G=0;P<Ge-.1;P+=1.57,G++)z(P,G%2?A(P):7.9,Math.min(Ge,P+1.57),G%2?7.9:A(Math.min(Ge,P+1.57)),w,.055);for(let P of[-6,0,6])_(h,1.1,.08,.5,P,7.55,w+1.7),_(x,.95,.02,.38,P,7.5,w+1.7)}for(let w of[-7,-3,3,7])_(u,.09,.09,wi,w,8.6,Dr);_(p,.75,.6,wi,-4.6,8.35,Dr);for(let w of[-1,1])_(h,.07,.44,.3,-8.4+w,.22,-12,0,0,!0);_(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let R=new Vi(1,1,1);for(let[w,P]of H){let G=new $e(j(P),w);G.receiveShadow=!0,n.add(G)}let O=new Map,E=new vi,I=new vi,W=0;Do.ora=w=>{w&&(Do.c=w);let P=Do.c||{x:1,y:1,z:1};I.color.setRGB(P.x,P.y,P.z,Kr).multiplyScalar(1-.93*W)};for(let w of b.values()){let P=w.mat.userData,G=w.mat===y?"vetri":w.mat.isMeshBasicMaterial?"luci":P.kind+"/"+w.cast;O.has(G)||O.set(G,{cast:w.cast,kind:P.kind,luci:G==="luci"||G==="vetri",vetri:G==="vetri",L:[]}),O.get(G).L.push(w)}for(let w of O.values()){let P=w.L.reduce((J,ue)=>J+ue.list.length,0),G=R.clone(),K=new Float32Array(P*3),Q=new Hi(G,w.vetri?I:w.luci?E:r(new At,w.kind,null,0,!0),P),se=0;for(let{mat:J,list:ue}of w.L)for(let xe of ue)Q.setMatrixAt(se,xe),Q.setColorAt(se,J.color),K.set([J.roughness||0,J.metalness||0,J.userData.cls||0],se*3),se++;w.luci||G.setAttribute("aS",new Gi(K,3)),Q.receiveShadow=!0,Q.castShadow=w.cast,Q.computeBoundingSphere(),n.add(Q)}let ee=[];for(let{list:w}of b.values())ee.push(...w);let B=(w,P,G,K,Q,se,J=0)=>ee.push(new Ne().compose(new U(K,Q,se),new it().setFromEuler(new Un(0,0,J)),new U(w,P,G)));for(let w of fe){let P=new U().setFromMatrixPosition(w);B(.4,.05,.42,P.x-.03,P.y+.245,P.z),B(.05,.32,.42,P.x+.215,P.y+.43,P.z)}B(.6,.42,.82,-8.6,.7,-7.2),B(...ce),B(2*Ge+1,.4,wi+1,0,-.2,Dr);for(let w of[-1,1])B(Ge+.6,.3,wi+1,w*Ge/2,9.53,Dr,-w*.13);return i.field.value=P2(ee),{set vicino(w){Y.geometry=w?q:ae},set fine(w){i.fine.value=w?1:0},set zone(w){i.zone.value=w,E.color.setScalar(1-.93*w),W=w,Do.ora()}}}var D2=new Set(["civitanova","barton","fiume","trento","dozza","arena","roma","cervia"]),lg={fiume:"Palestra di Fiumefreddo",panini:"PalaPanini",palaverde:"Palaverde",barton:"PalaBarton",trento:"PalaTrento",civitanova:"Eurosuole Forum",dozza:"PalaDozza",mandela:"Mandela Forum",arena:"Arena di Verona",roma:"Foro Italico, Roma",cervia:"Fantini Club, Cervia"},Eu=-3.75,g0=1.72,sg=12,og="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function U2(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=c=>(c+9.6)*a,o=c=>(c+15)*a,l=n(i,r,c=>{c.fillStyle="#000",c.fillRect(0,0,i,r),c.globalCompositeOperation="lighter",c.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),p=30+t()*190,m=c.createRadialGradient(u,d,0,u,d,p),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),c.fillStyle=m,c.fillRect(u-p,d-p,2*p,2*p)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,p=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,f=.05+t()*.38,g=(t()-.5)*.28;c.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,c.lineWidth=.8+t()*2.4,c.beginPath(),c.moveTo(s(m),o(p)),c.quadraticCurveTo(s(m+Math.cos(v)*f/2-Math.sin(v)*g),o(p+Math.sin(v)*f/2+Math.cos(v)*g),s(m+Math.cos(v)*f),o(p+Math.sin(v)*f)),c.stroke()}},!1);return l.flipY=!1,l}function cg(n,e){let t=new xn;t.visible=!1,n.add(t);let i=(S=[90,90,90,255])=>{let F=new qn(new Uint8Array(S),1,1);return F.needsUpdate=!0,F},r=(()=>{let S=new qn(new Float32Array(4).fill(1),1,1,_n,ii);return S.needsUpdate=!0,S})(),a={...Ir,vetri:{value:i()},macchia:{value:0},shaft:{value:new je},shaftB:{value:new je},sunD:{value:new U(1,0,0)},pano:{value:i()},zone:{value:0},half_:{value:new be(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:U2(e)},lo:{value:new U(-30,0,-40)},hi:{value:new U(30,14,32)},wood:{value:0},sand:{value:0},cieloq:{value:.3},mare:{value:0},ora:{value:0},feet:{value:oi.feet},him:{value:oi.him},balls:{value:oi.ball},...sa},s="mix(1.,.10,zone)",o=new jt({uniforms:a,side:kt,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano,vetri;uniform vec2 half_;uniform float zone,mare,ora;uniform vec3 orSole,orVetri,orScena,orCielo,orMare;${og}
   float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${Eu.toFixed(2)}))<half_.y)discard;
    vec3 c=hdr(texture2D(pano,vUv).rgb)*mix(vec3(1.),orVetri,texture2D(vetri,vUv).r)*orScena;
    // il mare si muove: increspature e luccichii corrono sull'acqua dove il raggio la incontra davvero
    if(mare>0.){vec3 q=vW-vec3(0.,${g0},0.);float R=length(q);vec3 d=q/R;if(d.y<-.0015&&d.x>0.){float t=2.02/-d.y;vec2 p=d.xz*t;if(p.x>mare+2.5&&(R>min(t,70.)*.88||R>31.)){float w=smoothstep(mare+2.5,mare+7.,p.x),l=max(1.,t*.018);vec2 u=vec2(p.x*.55+ora*.55,p.y*.20);float n=ns(u/l)*.6+ns(u*2.3/l+vec2(ora*.8,3.))*.4,g=ns(u*vec2(3.1,5.2)/l-vec2(ora*1.7,0.));c*=1.+w*(n-.5)*.75;c+=w*orMare*vec3(1.,.97,.88)*smoothstep(.86,.97,g)*.30;}}}
    gl_FragColor=vec4(c*${s},1.);}`}),l={map:{value:i()},ora:a.ora,sole:on.sole,cieloq:a.cieloq,luce:{value:1.3},zone:a.zone},c=new jt({uniforms:l,side:kt,vertexShader:`attribute vec4 posto;varying vec2 vUv;varying vec3 vN;varying float vS;uniform float ora;
   vec3 stoffa(vec2 u,float s){float x=u.x,t=ora*(2.1+.35*sin(s*7.))+s*5.7,raf=.72+.28*sin(ora*.53+posto.z*.21)*sin(ora*.31+1.),a=x*(.17+.06*sin(s*3.));
    float o=a*sin(x*6.4-t*2.6+u.y*1.1)+.35*a*sin(x*12.1-t*4.1+u.y*2.4+s);float giu=(1.-raf)*x*x*.75+.05*x*sin(t*.9);return vec3(o,-(1.-u.y)*.80-giu*.8+.03*x*sin(x*9.-t*3.),x*1.22*(.80+.20*raf));}
   void main(){vUv=vec2((mod(posto.w,5.)+.006+uv.x*.988)/5.,(floor(posto.w/5.)+1.-.006-uv.y*.988)/4.);float s=fract(posto.w*.618);vec3 p=stoffa(uv,s),e=vec3(.03,0.,0.);vN=normalize(cross(stoffa(uv+vec2(.03,0.),s)-p,stoffa(uv+vec2(0.,.03),s)-p));vS=uv.x;gl_Position=projectionMatrix*viewMatrix*vec4(posto.xyz+p,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vN;varying float vS;uniform sampler2D map;uniform vec4 sole;uniform float cieloq,luce,zone;void main(){vec3 c=texture2D(map,vUv).rgb,N=normalize(vN);c*=c*(.305*c+.682)+.0125;float d=dot(N,sole.xyz),D=abs(d);float l=(1.-cieloq)/max(.2,sole.y)*(D*.72+.10)+cieloq*(.75+.25*N.y);gl_FragColor=vec4(c*luce*l*(.86+.14*smoothstep(0.,.12,vS))*${s},1.);}`}),h=new Gl;{let S=new $t(1,1,18,5);h.setIndex(S.index),h.setAttribute("position",S.attributes.position),h.setAttribute("uv",S.attributes.uv),h.setAttribute("posto",new Gi(new Float32Array(80),4)),h.instanceCount=1}let u=new $e(h,c);u.frustumCulled=!1,u.visible=!1,t.add(u);let d=null,p=new At({roughness:1});p.onBeforeCompile=S=>{Object.assign(S.uniforms,a,on),S.vertexShader=`varying vec3 vW;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),S.fragmentShader=`varying vec3 vW;${Ms}uniform sampler2D pano,irr,paint,wear,vetri;uniform float macchia;uniform vec4 shaft,shaftB;uniform vec3 sunD;uniform vec2 half_;uniform float wood,sand,cieloq,zone,vmax,span,netOn,netX;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${og}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${g0},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),3.).r)*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${Eu.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
  `+S.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+m0).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${Eu.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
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
    reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=hall(vW,rr,mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g)*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;}}`)},p.customProgramCacheKey=()=>"campo";let m=new $e(new $t(1,1),p);m.rotation.x=-Math.PI/2,m.position.z=Eu,m.receiveShadow=!0,t.add(m);let v=Array.from({length:sg},()=>{let S=new $e(new ot,o);return S.geometry.setAttribute("position",new Ve([0,0,-5,.1,0,-5,0,.1,-5],3)),S.geometry.setAttribute("uv",new Ve([0,0,0,0,0,0],2)),t.add(S),S});function f(S){let F=Math.min(144,4096/(2*S.FZ)),_=Math.round(2*S.FX*F),L=Math.round(2*S.FZ*F),k=5,N=()=>(k=k*16807%2147483647)/2147483647,H=e(_,L,X=>{let j=.0715*F;for(let Y=0,re=0;Y<_;Y+=j,re++)for(let ge=-N()*.5*F;ge<L;){let T=(.38+N()*.16)*F,M=N();X.fillStyle=`hsl(${29+N()*5},${29+N()*8}%,${M<.1?56+N()*4:M>.88?72+N()*3:63+N()*6}%)`,X.fillRect(Y,ge,j+.6,T+.6);for(let A=0;A<4;A++)X.fillStyle=`rgba(${N()<.6?"120,78,40":"255,236,205"},${.04+N()*.08})`,X.fillRect(Y+N()*j,ge,1,T);X.fillStyle="rgba(74,44,20,.34)",X.fillRect(Y,ge,j,.8),X.fillStyle="rgba(74,44,20,.22)",X.fillRect(Y,ge,.7,T),ge+=T}let le=Y=>(Y+S.FX)*F,Z=Y=>(Y+S.FZ)*F,he=(Y,re,...ge)=>{X.strokeStyle=Y,X.lineWidth=re*F,X.beginPath(),ge.forEach(([T,M],A)=>A?X.lineTo(le(T),Z(M)):X.moveTo(le(T),Z(M))),X.stroke()},ce=(Y,re,ge,T,M,A,z)=>{X.strokeStyle=Y,X.lineWidth=re*F,X.beginPath(),X.arc(le(ge),Z(T),M*F,A,z),X.stroke()},fe="rgba(95,112,128,.38)",de="rgba(100,140,178,.55)",q="#eeece4",ae="#b02a33";for(let Y of[-1.9,1.9])he(fe,.035,[Y,-7.5],[Y,7.5]);he(de,.05,[-1,6.4],[-1,-3.2]),he(de,.05,[1.1,5.9],[1.1,-3.8]),he(fe,.035,[-4.5,5.4],[4.4,5.4]),he(fe,.035,[-4.5,-5.4],[4.4,-5.4]),he(q,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),he(q,.05,[-7.25,0],[7.25,0]),ce(q,.05,0,0,1.8,0,7);for(let Y of[-1,1]){let re=Y*12.65,ge=Y*(12.65-5.8);he(q,.05,[-2.45,re],[-2.45,ge],[2.45,ge],[2.45,re]),ce(q,.05,0,ge,1.8,Y>0?Math.PI:0,Y>0?2*Math.PI:Math.PI);let T=Y*(12.65-1.575),M=6.75,A=Math.acos(6.6/6.75);he(q,.05,[-6.6,re],[-6.6,T-Y*6.75*Math.sin(A)]),he(q,.05,[6.6,re],[6.6,T-Y*6.75*Math.sin(A)]),Y>0?ce(q,.05,0,T,M,Math.PI+A,2*Math.PI-A):ce(q,.05,0,T,M,A,Math.PI-A),ce(q,.05,0,T,1.25,Y>0?Math.PI:0,Y>0?2*Math.PI:Math.PI);for(let z of[-1,1]){for(let E of[1.75,2.95,3.8,4.65])he(q,.05,[z*2.45,Y*(12.65-E)],[z*2.6,Y*(12.65-E)]);X.fillStyle=q;let R=z>0?2.45:-2.61,O=Y>0?12.65-2.6:-12.65+2.2;X.fillRect(le(R),Z(O),.16*F,.4*F),he(q,.05,[z*7.25,Y*4.3],[z*7.4,Y*4.3])}}he(ae,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let Y of[-1,1]){he(ae,.055,[-4.5,Y*3],[4.5,Y*3]);for(let re of[-1,1])for(let ge=0;ge<5;ge++)he(ae,.055,[re*(4.7+ge*.35),Y*3],[re*(4.85+ge*.35),Y*3])}});return H.flipY=!1,H.anisotropy=16,H}function g(S){let F=Math.min(110,4096/(2*S.FZ)),_=Math.round(2*S.FX*F),L=Math.round(2*S.FZ*F),k=e(_,L,N=>{N.fillStyle=S.out,N.fillRect(0,0,_,L);let H=Z=>(Z+S.FX)*F,X=Z=>(Z+S.FZ)*F,j=.08;N.fillStyle=S.nastro||"#1f56b8";let le=(Z,he,ce,fe)=>{let de=Math.ceil(Math.hypot(ce-Z,fe-he)/.5);N.beginPath();for(let q of[-1,1])for(let ae=0;ae<=de;ae++){let Y=(q<0?ae:de-ae)/de,re=.012*Math.sin(Y*de*1.7+Z*3+he)+q*j/2,ge=fe===he?0:1,T=H(Z+(ce-Z)*Y+re*ge),M=X(he+(fe-he)*Y+re*(1-ge));N[q<0&&!ae?"moveTo":"lineTo"](T,M)}N.fill()};le(-4,-8,4,-8),le(-4,8,4,8),le(-4,-8,-4,8),le(4,-8,4,8)});return k.flipY=!1,k.anisotropy=16,k}function y(S){if(S.floor==="wood")return f(S);if(S.floor==="sand")return g(S);let F=Math.min(100,4096/(2*S.FZ)),_=Math.round(2*S.FX*F),L=Math.round(2*S.FZ*F),k=e(_,L,N=>{let H=(Z,he,ce,fe,de)=>{N.fillStyle=Z,N.fillRect((he+S.FX)*F,(ce+S.FZ)*F,fe*F,de*F)};H(S.out,-S.FX,-S.FZ,2*S.FX,2*S.FZ),S.tri?S.tri.forEach((Z,he)=>S.trasv?H(Z,-4.5,3-he*6,9,6.01):H(Z,-4.5+he*3,-9,3.01,18)):H(S.inn,-4.5,-9,9,18),S.zona&&H(S.zona,-4.5,-3,9,6);let X=.05,j="#f6f6f2";for(let Z of[-1,1]){H(j,Z*4.5-(Z>0?X:0),-9,X,18),H(j,-4.5,Z*9-(Z>0?X:0),9,X),H(j,-4.5,Z*3-(Z>0?0:X),9,X);for(let he=0;he<5;he++)for(let ce of[-1,1])H(j,ce>0?4.7+he*.35:-4.85-he*.35,Z*3-(Z>0?0:X),.15,X)}H(j,-4.5,-X/2,9,X),N.textAlign="center",N.textBaseline="middle";let le=(Z,he,ce,fe,de)=>{N.save(),N.translate((ce+S.FX)*F,(fe+S.FZ)*F),N.rotate(de),N.font=`italic 900 ${he*F}px "Sofia Extra",sans-serif`,N.fillStyle=S.ink,N.globalAlpha=.94,N.fillText(Z,0,0),N.restore()};le(S.name,1.35,0,-(9+S.FZ)/2-.2,0),le(S.name,1.35,0,(9+S.FZ)/2+.2,Math.PI);for(let Z of[-1,1])le("MIA!",1.5,Z*(4.5+S.FX)/2+Z*.35,-6.2,Z*Math.PI/2),le("MIA!",1.5,Z*(4.5+S.FX)/2+Z*.35,6.2,Z*Math.PI/2)});return k.flipY=!1,k.anisotropy=16,k}let x=null,b=matchMedia("(pointer:coarse)").matches,C={pano:a.pano,campo:{paint:a.paint,irr:a.irr,span:a.span,lo:a.lo,hi:a.hi,vetri:a.vetri},tick(S){(a.mare.value||u.visible)&&(a.ora.value=(a.ora.value+S)%3600)},get ora(){return a.ora},flags:u,set walls(S){for(let F of v)F.visible=S},group:t,parts:[m,...v],get name(){return x},get cfg(){return C.c},async load(S,F,_=""){let L=S+_;if(L===x)return C.c;["roma","cervia"].includes(S)&&await ig(F);let k=async A=>{let z=await fetch(A);if(!z.ok)throw new Error(A+" "+z.status);return z},[N,H,X]=await Promise.all([k(`./venues/${L}.bin?v=54`).then(A=>A.arrayBuffer()),k(`./venues/${L}.webp?v=54`).then(A=>A.blob()),D2.has(S)?k(`./venues/${L}_g.webp?v=54`).then(A=>A.blob()).then(A=>createImageBitmap(A,{colorSpaceConversion:"none",premultiplyAlpha:"none"})):null]),j=new DataView(N).getUint32(0,!0),le=JSON.parse(new TextDecoder().decode(new Uint8Array(N,4,j))),{gw:Z,gh:he}=le,ce=Z*(he+1),fe=new Uint16Array(N,4+j,ce),de=new Float32Array(N.slice(4+j+2*(ce+ce%2))),q=await createImageBitmap(H,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),ae=Math.min(F.capabilities.maxTextureSize,b?4096:8192);if(q.width>ae){let A=q;q=await createImageBitmap(A,{resizeWidth:ae,resizeHeight:Math.round(A.height*ae/A.width),resizeQuality:"high"}),A.close()}let Y=ur(new Xt(q));if(Y.flipY=!1,Y.wrapS=In,Y.minFilter=Si,Y.anisotropy=4,Y.generateMipmaps=!0,Y.needsUpdate=!0,F.initTexture(Y),a.pano.value.dispose(),a.pano.value=Y,a.vetri.value.dispose(),X){let A=ur(new Xt(X));A.flipY=!1,A.wrapS=In,A.minFilter=Si,A.anisotropy=4,A.needsUpdate=!0,a.vetri.value=A,F.initTexture(A)}else a.vetri.value=i();let re=new Float32Array(1024*4);for(let A=0;A<1024;A++)re[A*4]=de[A*3],re[A*4+1]=de[A*3+1],re[A*4+2]=de[A*3+2],re[A*4+3]=1;for(let A=0;A<16;A++)for(let z=0;z<128;z++){let R=A*128+z,O=(31-A)*128+z,E=re[R];re[R]=re[O],re[O]=E}let ge=new Uint16Array(re.length);for(let A=0;A<re.length;A++)ge[A]=Mo.toHalfFloat(Math.min(60,re[A]));let T=new qn(ge,32,32,_n,ri);if(T.minFilter=T.magFilter=Dn,T.needsUpdate=!0,a.irr.value.dispose(),a.irr.value=T,a.paint.value.dispose(),a.paint.value=ur(y(le)),F.initTexture(a.paint.value),a.mare.value=le.mare||0,u.visible=!!le.bandiere,le.bandiere){h.attributes.posto.array.set(le.bandiere.flat().slice(0,80)),h.attributes.posto.needsUpdate=!0,h.instanceCount=Math.min(20,le.bandiere.length);let A=0;for(let z=0;z<1024;z++)A+=de[z*3+1];l.luce.value=A/1024,d||(d=ur(new Xt(await k("./bandiere.webp?v=54").then(z=>z.blob()).then(z=>createImageBitmap(z,{colorSpaceConversion:"none"})))),d.flipY=!1,d.anisotropy=4,d.minFilter=Si,d.needsUpdate=!0,l.map.value=d,F.initTexture(d))}a.half_.value.set(le.FX,le.FZ),a.wood.value=le.floor==="wood"?1:0,a.sand.value=le.floor==="sand"?1:0,a.cieloq.value=le.cieloq??.3,le.sole?on.sole.value.set(...le.sole,1):on.sole.value.set(0,1,0,0),a.span.value=le.span,a.vmax.value=le.vmax,a.lo.value.fromArray(le.box),a.hi.value.fromArray(le.box,3),m.scale.set(2*le.FX,2*le.FZ,1);let M=Z/sg;return v.forEach((A,z)=>{let R=M+1,O=new Float32Array(R*(he+1)*3),E=new Float32Array(R*(he+1)*2),I=new Uint16Array(M*he*6),W=0,ee=0,B=0;for(let P=0;P<=he;P++)for(let G=0;G<R;G++){let K=(z*M+G)/Z,Q=P/he,se=(.5-Q*le.vmax)*Math.PI,J=(K-.5)*2*Math.PI,ue=fe[P*Z+(z*M+G)%Z]/900,xe=Math.cos(se);O[W++]=Math.sin(J)*xe*ue,O[W++]=g0+Math.sin(se)*ue,O[W++]=-Math.cos(J)*xe*ue,E[ee++]=K,E[ee++]=Q}for(let P=0;P<he;P++)for(let G=0;G<M;G++){let K=P*R+G;I[B++]=K,I[B++]=K+R,I[B++]=K+1,I[B++]=K+1,I[B++]=K+R,I[B++]=K+R+1}A.geometry.dispose();let w=new ot;w.setAttribute("position",new tt(O,3)),w.setAttribute("uv",new tt(E,2)),w.setIndex(new tt(I,1)),w.computeBoundingSphere(),A.geometry=w}),x=L,C.c=le,le},sole(S,F){for(let _ of["shaft","shaftB","sunD"])a[_].value.copy(S[_].value);a.macchia.value=F},set zone(S){a.zone.value=S}};return C}var F2=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},Mn=1/450,hg=null,ug=null,dg={value:32767/450},Xi=-3.75,Uo=1,ic=1.68,z2=.62,v0=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function pg(n,e,t){let i=new xn;i.visible=!1,n.add(i);let a={mats:{value:(()=>{let T=new qn(new Float32Array(768),64,3,_n,ii);return T.needsUpdate=!0,T})()},pano:e,...t,vmax:{value:.625},half_:{value:new be(9,15)},cieloq:{value:.3},...sa,...on,qs:dg},s={map:{value:new qn(new Uint8Array([200,200,200,255]),1,1)}};s.map.value.needsUpdate=!0;let o=new jt({uniforms:a,side:kt,vertexShader:`attribute vec3 la,lb;attribute float mi;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;uniform float qs;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vec4 w=vec4(position*qs,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano,paint,irr,vetri;uniform float span;uniform vec3 lo,hi;uniform vec2 half_;uniform float vmax,cieloq;${v0}${Ms}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z+3.75)<half_.y)discard;
    vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;
    vec3 E=hdr(gl_FrontFacing?vA:vB)*orScena;float d=length(cameraPosition-vW),k=vM.z;int cl=int(vK+.5);if(cl==8){vec3 q=sabbia(vW.xz);vec3 M=normalize(N+vec3(-q.x,0.,-q.y));float w=max(.15,sole.y);E*=mix(max(0.,dot(M,sole.xyz))/w*smoothstep(-.05,.14,dot(M,sole.xyz)),1.+.3*q.z,cieloq);N=M;}else if(cl==10){float f=exp(-d*.07),a=v3(vec3(vW.x*38.,0.,vW.z*38.)),b=v3(vec3(vW.x*95.,3.,vW.z*95.)),g=v3(vec3(vW.x*.9,5.,vW.z*.9));E*=mix(1.,.62+.76*mix(a,b,.5),f)*(.90+.20*g)*(1.+.05*sin(vW.z*3.7));}else if(cl==9){float f=exp(-d*.05),a=v3(vW*vec3(26.,19.,26.)),b=v3(vW*vec3(61.,47.,61.)+7.),g=v3(vW*3.1);float l=smoothstep(.22,.78,mix(.5,a*.6+b*.4,f));E*=mix(.28,1.5,l)*(.72+.56*g);}else if(relief>.0&&cl<11)E*=rilievo(vW,N,cl,d);
    float n=v3(vW*.7)*.5+v3(vW*2.3)*.3+v3(vW*9.)*.2*exp(-d*.08)+.1*(1.-exp(-d*.08));
    vec3 c=vC.rgb*(1.+(n-.5)*(1.3*k+.04));
    // segni del tempo: colature sui muri, aloni di passaggio sui piani
    if(relief>0.&&cl<5&&vM.w<.01){vec3 q=abs(N.y)<.5?vec3(vW.x*1.9,vW.y*.24,vW.z*1.9):vec3(vW.x*.75,vW.y,vW.z*.75);float u=smoothstep(.44,.74,v3(q)*.6+v3(q*3.7+5.)*.4)*(cl==2?.24:cl==1?.15:cl==3?.14:.10);c*=1.-u*vec3(.85,.97,1.12);}if(cl==11)c=vec3(.02);
    // riflesso della sala, tanto pi\xF9 sfocato quanto pi\xF9 ruvida \xE8 la superficie
    vec3 r=reflect(-V,N);
    // il raggio parte da dove si trova la superficie e incontra pareti e pavimento della sala, non un centro immaginario
    vec3 t3=(mix(lo,hi,step(0.,r))-vW)/(r+sign(r+1e-9)*1e-6);float tr=max(.05,min(abs(t3.x),min(abs(t3.y),abs(t3.z))));vec3 H=vW+r*tr,rd=normalize(H-vec3(0.,1.72,0.));vec2 uv=vec2(atan(rd.x,-rd.z)/6.28318+.5,(.5-asin(clamp(rd.y,-1.,1.))/3.14159)/vmax);float ro=vM.x,F=mix(.035+.75*pow(1.-max(0.,dot(N,V)),5.)*(1.-ro),1.,vM.y)*(1.-.75*ro*(1.-vM.y));
    vec3 S=min(hdr(textureLod(pano,vec2(uv.x,min(uv.y,.98)),3.+6.*ro).rgb),vec3(3.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,min(uv.y,.98)),3.).r)*orScena;
    if(vM.y>.3&&r.y<0.){vec2 h=vec2(H.x,H.z+3.75);float sf=.12+1.1*ro,d=smoothstep(sf,-sf,abs(h.x)-half_.x)*smoothstep(sf,-sf,abs(h.y)-half_.y)*smoothstep(1.2,.0,H.y);
     if(d>0.){vec3 p=textureLod(paint,clamp(h/(2.*half_)+.5,.01,.99),2.+3.*ro).rgb*1.2*texture2D(irr,clamp(vec2(h.x,-h.y)/span+.5,0.,1.)).rgb*orScena;S=mix(S,p,d);}}
    S*=mix(vec3(1.),vC.rgb,vM.y);
    vec3 De=c*E;float De1=dot(De,vec3(.2126,.7152,.0722));if(De1>.55)De*=(.55+(De1-.55)/(1.+(De1-.55)*1.7))/De1; // i bianchi vicini alle lampade non si bruciano
    vec3 K=De*(1.-vM.y*.7)+S*F*smoothstep(0.,.25,dot(E,vec3(.33)))+vE.rgb*vM.w*(cl==11?orVetri:vec3(1.));float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,1.);}`}),l=new jt({uniforms:s,side:kt,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),c=new jt({uniforms:on,side:kt,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vT,vW,vP;${Ms} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=lampada(vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   vec3 K=vT*orScena*.88*R*(.42+.62*up)*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),h={transparent:!0,depthWrite:!1,side:kt,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3,blending:go,blendSrc:hs,blendDst:Xh,blendSrcAlpha:hs,blendDstAlpha:qh},u=new jt({...h,vertexShader:"varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*(instanceMatrix*vec4(position,1.));}",fragmentShader:"varying vec2 q;void main(){vec2 d=smoothstep(vec2(.40,.44),vec2(.10,.06),abs(q-vec2(0.,.05)));float a=.74*d.x*d.y+.22*exp(-dot(q-vec2(0.,.05),q-vec2(0.,.05))/.004);gl_FragColor=vec4(vec3(1.-min(a,.8)),1.);}"}),d=new jt({...h,vertexShader:"attribute float s;varying float k;void main(){k=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float k;void main(){float a=clamp(k,0.,1.);gl_FragColor=vec4(vec3(1.-.50*a*a-.10*a),1.);}"}),p={map:{value:s.map.value},orCielo:on.orCielo},m=new jt({uniforms:p,side:yi,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;uniform vec3 orCielo;${v0} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.)*orCielo,1.);}`}),v={map:p.map,ora:{value:0},sole:on.sole,orCielo:on.orCielo,orMare:on.orMare,orSole:on.orSole},f=new jt({uniforms:v,transparent:!0,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D map;uniform float ora;uniform vec4 sole;uniform vec3 orCielo,orMare,orSole;${v0}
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
    c=mix(c,vec3(.86,.90,.91)*min(orMare*1.6+.02,vec3(1.)),sch*.88);float al=smoothstep(-1.9,.6,s+.9*sin(ora*.72+vW.z*.05));gl_FragColor=vec4(c,mix(al*.92,1.,smoothstep(.5,5.,s)));}`}),g=()=>{let T=[28.4,31,35,42,55,80,130,260,600,1500,4e3],M=[-4e3,-1500,-600,-300,-150,-90,-50,-25,0,25,50,90,150,300,600,1500,4e3],A=[],z=[];for(let E of T)for(let I of M)A.push(E,-.3,I);for(let E=0;E<T.length-1;E++)for(let I=0;I<M.length-1;I++){let W=E*M.length+I,ee=W+M.length;z.push(W,W+1,ee,ee,W+1,ee+1)}let R=new ot;R.setAttribute("position",new Ve(A,3)),R.setIndex(z);let O=new $e(R,f);return O.frustumCulled=!1,O.renderOrder=2,O},y=T=>{let M=new $e(new Wi(1,32,20),T);return M.frustumCulled=!1,M.renderOrder=-5,M},x=(T,M)=>{let A=new ot;A.setAttribute("position",new Ve([0,0,-5,.1,0,-5,0,.1,-5],3)),A.setAttribute("uv",new Ve([0,0,0,0,0,0],2));for(let z of["la","lb"])A.setAttribute(z,new Ve([0,0,0,0,0,0,0,0,0],3));return A.setAttribute("mi",new Ve([0,0,0],1)),M&&A.setAttribute("tint",new Gi(new Float32Array(3),3)),A.setAttribute("s",new Ve([0,0,0],1)),M?new Hi(A,T,1):new $e(A,T)},b=new $t(.88,.96).rotateX(-Math.PI/2).translate(0,.012,.04),C=[x(o),x(l),x(c,1),x(u,1),x(d),y(m),x(f)];i.add(...C);let S=null,F=null,_=null,L=9,k=15,N=null,H=null,X=(T,M)=>(Math.floor(T/Uo)+200)*1e3+Math.floor(M/Uo)+400,j=[new U,new U,new U],le=new or(...j),Z=new ea,he=new U,ce=T=>{for(let M=0;M<3;M++){let A=H[T*3+M]*3;j[M].set(N[A]*Mn,N[A+1]*Mn,N[A+2]*Mn)}},fe=!1,de=(T,M)=>{if(M<-20||M>4||T<6.95)return 0;for(let A=3;A>=0;A--)if(T>10.45-.45-(3-A)*.9)return .42*(A+1);return T>7.3?.42:0};function q(T,M,A,z=z2){if(fe)return de(T,M);let R=Math.abs(T)<L&&Math.abs(M-Xi)<k&&A+z>=0?0:-1e9,O=S.get(X(T,M));if(O)for(let E of O){ce(E);let[I,W,ee]=j,B=(W.z-ee.z)*(I.x-ee.x)+(ee.x-W.x)*(I.z-ee.z);if(Math.abs(B)<1e-6)continue;let w=((W.z-ee.z)*(T-ee.x)+(ee.x-W.x)*(M-ee.z))/B,P=((ee.z-I.z)*(T-ee.x)+(I.x-ee.x)*(M-ee.z))/B;if(w<-.002||P<-.002||w+P>1.002)continue;let G=w*I.y+P*W.y+(1-w-P)*ee.y;G<=A+z&&G>R&&(R=G)}return R}function ae(T,M,A,z,R){if(fe)return Math.abs(A)>10.55||z<-21.4||z>10.6?!0:z>-20.2&&z<4.2&&T<7.42!=A<7.42||T>7.42&&(z<-19.8||z>3.8);let O=Math.hypot(A-T,z-M);if(O<1e-6)return!1;let E=(A-T)/O,I=(z-M)/O,W=O+.28,ee=new Set;for(let B of[0,.5,1])for(let w of[-.2,.2]){let P=S.get(X(T+E*W*B-I*w,M+I*W*B+E*w));if(P)for(let G of P)ee.add(G)}for(let B of ee){ce(B);for(let w of[.7,1.15,1.6]){Z.origin.set(T,R+w,M),Z.direction.set(E,0,I);let P=Z.intersectTriangle(j[0],j[1],j[2],!1,he);if(P&&P.distanceTo(Z.origin)<W)return!0}}return!1}let Y=new U,re={group:i,get parts(){return C},pos:Y,yaw:0,pitch:0,spots:[],on:!1,bob:0,sotto(){if(fe)return Y.y<.1?"campo":"pietra";if(Math.abs(Y.x)<L&&Math.abs(Y.z-Xi)<k&&Math.abs(Y.y)<.05)return"campo";let T=-1e9,M=null;for(let R of S.get(X(Y.x,Y.z))||[]){ce(R);let[O,E,I]=j,W=(E.z-I.z)*(O.x-I.x)+(I.x-E.x)*(O.z-I.z);if(Math.abs(W)<1e-6)continue;let ee=((E.z-I.z)*(Y.x-I.x)+(I.x-E.x)*(Y.z-I.z))/W,B=((I.z-O.z)*(Y.x-I.x)+(O.x-I.x)*(Y.z-I.z))/W;if(ee<-.002||B<-.002||ee+B>1.002)continue;let w=ee*O.y+B*E.y+(1-ee-B)*I.y;w<=Y.y+.05&&w>T&&(T=w,M=ug[hg[H[R*3]]])}if(!M)return"pietra";let A=M.t||0,z=M.c;return A===8?"sabbia":A===9||A===10?"erba":A===6?"tappeto":A===3?"legno":A===4?"metallo":A<=2&&z[0]>.2&&z[0]>2.6*z[1]?"terra":"pietra"},gym(){fe=!0,i.visible=!1,re.spots=[{name:"Campo",p:[0,0,2]},{name:"Tribuna",p:[8.2,.84,-8]},{name:"In alto",p:[10.2,1.68,-14]},{name:"Fondo",p:[-7,0,-19]}]},free(T){if(!(!_||_===T)){for(let M of C)i.remove(M),M.geometry.dispose(),M.dispose?.();C=[],s.map.value.dispose(),p.map.value.dispose(),S=F=N=H=null,_=null,re.spots=[]}},async load(T,M,A=""){let z=T+A;if(fe=!1,_===z)return;let[R,O]=await Promise.all([fetch(`./venues/${z}_v.bin.gz?v=54`).then(F2),fetch(`./venues/${z}_c.webp?v=54`).then(J=>{if(!J.ok)throw new Error(z);return J.blob()}).then(J=>createImageBitmap(J))]),E=new DataView(R).getUint32(0,!0),I=JSON.parse(new TextDecoder().decode(new Uint8Array(R,4,E))),W=4+E,ee=(J,ue)=>{let xe=new J(R,W,ue);return W+=xe.byteLength,W+=(4-W%4)%4,xe};Mn=1/(I.q||450),dg.value=32767*Mn,H=ee(Uint32Array,I.nf*3),N=ee(Int16Array,I.nv*3);let B=ee(Uint8Array,I.nv*3),w=ee(Uint8Array,I.nv*3),P=ee(Uint8Array,I.nv);hg=P,ug=I.mats;let G=new Float32Array(768);I.mats.forEach((J,ue)=>{G.set([...J.c,J.a],ue*4),G.set([J.r,J.m,J.n,Math.min(14,J.e)],(64+ue)*4),G.set([...J.ec,J.t||0],(128+ue)*4)}),a.mats.value.image.data.set(G),a.mats.value.needsUpdate=!0;for(let J of C)i.remove(J),J.geometry.dispose(),J.dispose?.();C=[];let K=14,Q=new Map;for(let J=0;J<I.nf;J++){let ue=H[J*3]*3,xe=(Math.floor(N[ue]*Mn/K)+9)*100+Math.floor((N[ue+2]*Mn-Xi)/K)+9,ie=Q.get(xe);ie||Q.set(xe,ie=[]),ie.push(H[J*3],H[J*3+1],H[J*3+2])}let se={position:new tt(N,3,!0),la:new tt(B,3,!0),lb:new tt(w,3,!0),mi:new tt(P,1)};for(let J of Q.values()){let ue=new ot;for(let Me in se)ue.setAttribute(Me,se[Me]);ue.setIndex(new tt(new Uint32Array(J),1));let xe=new gi;for(let Me of J)xe.expandByPoint(j[0].set(N[Me*3]*Mn,N[Me*3+1]*Mn,N[Me*3+2]*Mn));ue.boundingSphere=xe.getBoundingSphere(new Hn);let ie=new $e(ue,o);C.push(ie)}if(I.cards.length){let J=[],ue=[],xe=[],ie=[];I.cards.forEach((Ee,Le)=>{J.push(...Ee.p);let[Be,_t,Mt,lt]=Ee.u,nt=8e-4;ue.push(Be+nt,_t+lt-nt,Be+Mt-nt,_t+lt-nt,Be+Mt-nt,_t+nt,Be+nt,_t+nt);for(let $=0;$<4;$++)xe.push(...Ee.l);let pt=Le*4;ie.push(pt,pt+1,pt+2,pt,pt+2,pt+3)});let Me=new ot;Me.setAttribute("position",new Ve(J,3)),Me.setAttribute("uv",new Ve(ue,2)),Me.setAttribute("la",new Ve(xe,3)),Me.setIndex(ie);let Ie=ur(new Xt(O));Ie.flipY=!1,Ie.colorSpace=fn,Ie.anisotropy=8,Ie.needsUpdate=!0,s.map.value.dispose(),s.map.value=Ie;let Fe=new $e(Me,l);Fe.frustumCulled=!1,C.push(Fe)}if(T==="cervia"&&C.push(g()),I.sky){let J=await fetch(`./venues/${z}_s.webp?v=54`).then(xe=>{if(!xe.ok)throw new Error(z);return xe.blob()}).then(xe=>createImageBitmap(xe,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),ue=ur(new Xt(J));ue.flipY=!1,ue.wrapS=In,ue.minFilter=ue.magFilter=Dn,ue.generateMipmaps=!1,ue.needsUpdate=!0,p.map.value.dispose(),p.map.value=ue,M.initTexture(ue),C.push(y(m))}if(F=null,I.ni){let J=ee(Int16Array,I.ni*3),ue=ee(Uint16Array,I.ni),xe=ee(Uint8Array,I.ni*3),ie=ee(Uint8Array,I.ni),Me=new Map,Ie=new Ne;if(I.ni>2e3&&!I.sky){F=new Map;for(let Fe=0;Fe<I.ni;Fe++){let Ee=X(J[Fe*3]*Mn,J[Fe*3+2]*Mn),Le=F.get(Ee);Le||F.set(Ee,Le=[]),Le.push(J[Fe*3+1]*Mn)}}for(let Fe=0;Fe<I.ni;Fe++){let Ee=ie[Fe]+":"+Math.floor(J[Fe*3]*Mn/K)+":"+Math.floor(J[Fe*3+2]*Mn/K),Le=Me.get(Ee);Le||Me.set(Ee,Le=[]),Le.push(Fe)}for(let Fe of Me.values()){let Ee=I.pro[ie[Fe[0]]],Le=new ot;Le.setAttribute("position",new Ve(Ee.v.flat(),3)),Le.setIndex(Ee.f.flat());let Be=new Hi(Le,c,Fe.length),_t=new Float32Array(Fe.length*3),Mt=nt=>{let pt=(nt/255)**2;return pt/Math.max(.0045,1-pt)};Fe.forEach((nt,pt)=>{Ie.makeRotationY(ue[nt]/1e4-Math.PI).setPosition(J[nt*3]*Mn,J[nt*3+1]*Mn,J[nt*3+2]*Mn),Be.setMatrixAt(pt,Ie);let $=.9+.14*(Math.sin(nt*12.9898)*43758.5453%1+1)%1;for(let Ot=0;Ot<3;Ot++)_t[pt*3+Ot]=$*Mt(xe[nt*3+Ot])*Ee.mat.c[Ot]}),Le.setAttribute("tint",new Gi(_t,3)),Be.computeBoundingSphere(),C.push(Be);let lt=new Hi(b,u,Fe.length);lt.instanceMatrix=Be.instanceMatrix,lt.boundingSphere=Be.boundingSphere,lt.renderOrder=1,C.push(lt)}}if(I.nc){let J=ee(Int16Array,I.nc*6),ue=ee(Int8Array,I.nc*3),xe=new Map;for(let ie=0;ie<I.nc;ie++){let Me=Math.floor(J[ie*6]*Mn/K)+":"+Math.floor(J[ie*6+2]*Mn/K),Ie=xe.get(Me);Ie||xe.set(Me,Ie=[]),Ie.push(ie)}for(let ie of xe.values()){let Me=[],Ie=[],Fe=[];for(let Be of ie){let[_t,Mt,lt,nt,pt,$]=[0,1,2,3,4,5].map(Zi=>J[Be*6+Zi]*Mn),Ot=ue[Be*3]/127,dn=ue[Be*3+1]/127,wt=Math.min(ue[Be*3+2]/127,.34),Ln=.18+.55*Math.min(ue[Be*3+2]/127,.6),Jt=.006,Gt=Me.length/3;Me.push(_t,Mt+Jt,lt,nt,pt+Jt,$,nt+Ot*Ln,pt+Jt,$+dn*Ln,_t+Ot*Ln,Mt+Jt,lt+dn*Ln,_t+Ot*Jt,Mt,lt+dn*Jt,nt+Ot*Jt,pt,$+dn*Jt,nt+Ot*Jt,pt+wt,$+dn*Jt,_t+Ot*Jt,Mt+wt,lt+dn*Jt),Ie.push(1,1,0,0,.8,.8,0,0),Fe.push(Gt,Gt+1,Gt+2,Gt,Gt+2,Gt+3,Gt+4,Gt+5,Gt+6,Gt+4,Gt+6,Gt+7)}let Ee=new ot;Ee.setAttribute("position",new Ve(Me,3)),Ee.setAttribute("s",new Ve(Ie,1)),Ee.setIndex(Fe);let Le=new $e(Ee,d);Le.renderOrder=1,C.push(Le)}}i.add(...C),S=new Map;for(let J=0;J<I.nf;J++){ce(J);let ue=Math.min(j[0].x,j[1].x,j[2].x),xe=Math.max(j[0].x,j[1].x,j[2].x),ie=Math.min(j[0].z,j[1].z,j[2].z),Me=Math.max(j[0].z,j[1].z,j[2].z);if(!(Math.min(j[0].y,j[1].y,j[2].y)>24))for(let Ie=Math.floor(ue/Uo);Ie<=Math.floor(xe/Uo);Ie++)for(let Fe=Math.floor(ie/Uo);Fe<=Math.floor(Me/Uo);Fe++){let Ee=(Ie+200)*1e3+Fe+400,Le=S.get(Ee);Le||S.set(Ee,Le=[]),Le.push(J)}}_=z},place(T){L=T.FX-.25,k=T.FZ-.25,a.half_.value.set(T.FX,T.FZ),a.vmax.value=T.vmax,a.cieloq.value=T.cieloq??.3;let M=(B,w,P)=>{let G=0;for(let[K,Q]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])q(B+K,w+Q,P)>P-.8&&G++;return G>=3},A=(B,w,P)=>{let G=1e9,K=S.get(X(B,w));if(K)for(let Q of K){ce(Q);let[se,J,ue]=j,xe=(J.z-ue.z)*(se.x-ue.x)+(ue.x-J.x)*(se.z-ue.z);if(Math.abs(xe)<1e-6)continue;let ie=((J.z-ue.z)*(B-ue.x)+(ue.x-J.x)*(w-ue.z))/xe,Me=((ue.z-se.z)*(B-ue.x)+(se.x-ue.x)*(w-ue.z))/xe;if(ie<0||Me<0||ie+Me>1)continue;let Ie=ie*se.y+Me*J.y+(1-ie-Me)*ue.y;Ie>P&&Ie<G&&(G=Ie)}return G},z=new U,R=new U,O=(B,w,P,G,K,Q)=>{z.set(B,w,P),R.set(G-B,K-w,Q-P);let se=R.length();R.divideScalar(se);let J=new Set;for(let ue=0;ue<se;ue+=.45){let xe=S.get(X(B+R.x*ue,P+R.z*ue));if(xe)for(let ie of xe){if(J.has(ie))continue;J.add(ie),ce(ie),Z.origin.copy(z),Z.direction.copy(R);let Me=Z.intersectTriangle(j[0],j[1],j[2],!1,he);if(Me&&Me.distanceTo(z)<se-.3)return!1}}return!0},E=[];for(let B=0;B<48;B++){let w=B/48*6.2832,P=Math.sin(w),G=Math.cos(w);for(let K=5;K<66;K+=.4){let Q=P*K,se=Xi+G*K;if(Math.abs(Q)<L+.8&&Math.abs(se-Xi)<k+.8)continue;let J=q(Q,se,30,0);for(let ue=0;ue<8&&J>-1;ue++){if(J<(T.vista?.[1]??20)&&(!T.vista||Math.abs(Q)<T.vista[0]&&Math.abs(se-Xi)<T.vista[2])&&(!F||[0,1,-1].some(xe=>[0,1,-1].some(ie=>F.get(X(Q+xe,se+ie))?.some(Me=>Math.abs(Me-J)<.75))))&&A(Q,se,J+.25)>J+2&&M(Q,se,J)&&O(Q,J+ic,se,0,1.2,Xi)&&O(Q,J+ic,se,2.5,1.2,Xi+5)&&O(Q,J+ic,se,-2.5,1.2,Xi-5)){E.push({p:[Q,J,se],w,r:K});break}J=q(Q,se,J-.9,0)}}}let I=B=>Math.abs(Math.sin(B.w)),W=(B,w)=>{let P=E.filter(G=>G.p[1]>.9&&!ee.some(K=>Math.hypot(K.p[0]-G.p[0],K.p[2]-G.p[2])<4)).sort((G,K)=>w(K)-w(G));P.length&&ee.push({name:B,p:P[0].p})},ee=[{name:"Campo",p:[0,0,Xi+6]}];W("Tribuna",B=>I(B)*8-Math.abs(B.p[1]-3.2)),W("In alto",B=>B.p[1]+I(B)*1.5-Math.abs(B.p[2]-Xi)*.12),W("Curva",B=>-I(B)*8+Math.min(B.p[1],6)*.4),W("Di fronte",B=>B.p[0]*-Math.sign(ee[1]?.p[0]||1)*.3-Math.abs(B.p[1]-4)),re.spots=ee,re.count=E.length},go(T){let M=re.spots[T];if(!M)return;Y.set(M.p[0],M.p[1],M.p[2]);let A=-Y.x,z=Xi-Y.z;re.yaw=T?Math.atan2(-A,-z):0,re.pitch=T?-Math.atan2(Y.y+ic-.5,Math.hypot(A,z))*.75:.06,ge=Y.y},update(T,M,A,z){v.ora.value=(v.ora.value+T)%3600;let R=Math.hypot(M,A),O=(z?5.2:2.7)*Math.min(1,R),E=0;if(R>.05){let I=Math.sin(re.yaw),W=Math.cos(re.yaw),ee=(M*W-A*I)/R,B=(-M*I-A*W)/R,w=O*T;for(let[P,G]of[[ee,B],[ee,0],[0,B]]){let K=Y.x+P*w,Q=Y.z+G*w;if(Math.hypot(P,G)<.05||ae(Y.x,Y.z,K,Q,Y.y))continue;let se=q(K,Q,Y.y);if(!(se<Y.y-.75)){Y.set(K,se,Q),E=w*Math.hypot(P,G);break}}}return ge+=(Y.y-ge)*(1-Math.exp(-T*11)),re.bob+=E,E},eye(T){return T.set(Y.x,ge+ic+Math.sin(re.bob*4.6)*.012,Y.z)}},ge=0;return re}var gg=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],N2=Object.fromEntries(gg.map(n=>[n,fetch(`./snd/${n}.wav?v=54`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Ae=null,Ti,oc,zo,vg={},rc=0,ac=null,Ru=null,yg=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function xg(n){let e=Ae.sampleRate,t=n?yg(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Ae.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let f=v/i;o+=(Math.random()*2-1-o)*(.55-.45*f),s[v]=o*(1-f)**3.2}continue}let[l,c,h,u,d]=n,p=2*(c-1.7)/343;for(let v=0;v<i;v++){let f=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-f*2.6/t)),!(f<(d?.09:p))&&(s[v]=o*Math.exp(-6.9*f/t)*(d?.1:.5)*Math.min(1,(f-(d?.09:p))*30+.15))}let m=(v,f,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=f*(1+(a?1:-1)*g*.35),b=Math.round(e*(.004+v*12e-5)),C=0;for(let S=0;S<b&&y+S<i;S++)C+=(Math.random()*2-1-C)*Math.max(.12,.6-v*.004),s[y+S]+=C*x*(1-S/b)};d||m(2*(c-1.7),1.5,0),m(l*.94,d?.9:1.1,-1),m(l*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(l*1.35,.5,.6):(m(2*l,.45,1),m(2*Math.hypot(l/2,c),.7,-.6))}return r}var xi=null,No=null,lc=!0,M0=.8,Oa=null,Bo=null,Oo=!1;var Lu=!1,sc=()=>lc&&Lu&&!Oo&&!xi?.1:0,Cu=(n,e=.1)=>{zo?.gain.setTargetAtTime(n,Ae.currentTime,e);let t=lc&&Lu&&!Oo&&xi;No?.brezza.gain.setTargetAtTime(t?xi==="mare"?.03:.045:0,Ae.currentTime,e),No?.mare.gain.setTargetAtTime(t&&xi==="mare"?.58:0,Ae.currentTime,e),No?.cicale.gain.setTargetAtTime(t&&xi==="brezza"?1:0,Ae.currentTime,e)};function _g(){let n=Ae.sampleRate*9,e=Ae.createBuffer(2,n,Ae.sampleRate);for(let l=0;l<2;l++){let c=e.getChannelData(l),h=0;for(let u=0;u<n;u++)h+=(Math.random()*2-1-h)*.18,c[u]=h*2;for(let u=0;u<4e3;u++){let d=u/4e3;c[u]=c[u]*d+c[n-4e3+u]*(1-d)}}let t=(l,c)=>{let h=Ae.createBufferSource();return h.buffer=e,h.loop=!0,h.loopEnd=(n-4e3)/Ae.sampleRate,h.playbackRate.value=l,h.start(0,Math.random()*6),h},i=(l,c,h)=>{let u=Ae.createOscillator(),d=Ae.createGain();u.frequency.value=c,d.gain.value=h,u.connect(d).connect(l),u.start()},r=Ae.createGain(),a=Ae.createBiquadFilter();r.gain.value=0,a.type="bandpass",a.frequency.value=420,a.Q.value=.5,i(a.frequency,.11,170),t(.7).connect(a).connect(r).connect(Oa);let s=Ae.createGain();s.gain.value=0,s.connect(Oa),[[7.3,.05,900,-.5],[9.1,.042,1300,.45],[11.7,.055,620,0]].forEach(([l,c,h,u])=>{let d=Ae.createGain(),p=Ae.createBiquadFilter(),m=Ae.createStereoPanner(),v=128,f=new Float32Array(v),g=new Float32Array(v);for(let F=0;F<v;F++){let _=F/(v-1),L=_<.38?(_/.38)**2.4:Math.exp(-(_-.38)*4.6)*(1-Math.max(0,_-.9)*10);f[F]=c*Math.max(0,L)+.004,g[F]=h*(.55+.9*L)}p.type="lowpass",m.pan.value=u,d.gain.value=0;let y=Math.ceil(l*Ae.sampleRate),x=Ae.createBuffer(1,y,Ae.sampleRate),b=x.getChannelData(0),C=0;for(let F=0;F<y;F++){let _=F/y*(v-1),L=Math.min(v-2,_|0),k=f[L]+(f[L+1]-f[L])*(_-L),N=Math.min(.6,g[L]/Ae.sampleRate*6.28);C+=(Math.random()*2-1-C)*N,b[F]=C*k*3.2}let S=Ae.createBufferSource();S.buffer=x,S.loop=!0,d.gain.value=1,p.frequency.value=5200,S.connect(p).connect(d).connect(m).connect(s),S.start(0,Math.random()*l)});{let c=Math.ceil(6.7*Ae.sampleRate),h=Ae.createBuffer(1,c,Ae.sampleRate),u=h.getChannelData(0),d=Ae.createStereoPanner(),p=0,m=0,v=0,f=0;for(let y=0;y<c;y++)f--<=0&&(f=Math.round(Ae.sampleRate*(.07+Math.random()*.17)),v=.25+Math.random()*Math.random()*1.2),v*=.99955,p+=(Math.random()*2-1-p)*.13,m+=(p-m)*.02,u[y]=(p-m)*v*.045*Math.min(1,y/3e3,(c-y)/3e3);let g=Ae.createBufferSource();g.buffer=h,g.loop=!0,d.pan.value=-.6,g.connect(d).connect(s),g.start()}let o=Ae.createGain();return o.gain.value=0,o.connect(Oa),[[8.3,5200,96,-.7],[11.9,4600,83,.65]].forEach(([l,c,h,u])=>{let d=Math.ceil(l*Ae.sampleRate),p=Ae.createBuffer(1,d,Ae.sampleRate),m=p.getChannelData(0),v=0;for(let b=0;b<d;b++){let C=b/Ae.sampleRate,S=b/d,F=Math.sin(Math.PI*Math.min(1,S*1.25))**.6*(S<.8?1:0);v+=h*(1+.03*Math.sin(C*2.1))/Ae.sampleRate;let _=v%1;m[b]=(Math.random()*2-1)*Math.exp(-_*4.2)*F*(.8+.2*Math.sin(C*5.3))}let f=Ae.createBufferSource(),g=Ae.createBiquadFilter(),y=Ae.createGain(),x=Ae.createStereoPanner();f.buffer=p,f.loop=!0,g.type="bandpass",g.frequency.value=c,g.Q.value=5,y.gain.value=.02,x.pan.value=u,f.connect(g).connect(y).connect(x).connect(o),f.start(0,Math.random()*l)}),{brezza:r,mare:s,cicale:o}}var It={get on(){return lc},set on(n){lc=n,Cu(sc())},set sand(n){xi=n||null,!(!Ae||!Ti)&&(xi&&!No&&(No=_g()),xi&&Pu(["sabbia"]),Cu(sc()))},get sand(){return xi},get room(){return zo?zo.gain.value:null},get state(){return Ae?.state},set live(n){Lu=n,Ae&&(n&&Ae.resume().catch(()=>{}),Cu(sc(),n?.4:.18))},sleep(){Ae?.suspend()},get vol(){return M0},set vol(n){M0=n,Oa?.gain.setTargetAtTime(n/.8,Ae.currentTime,.03)},set space(n){ac=n,rc=n?n[4]?n[5]??.7:.5:0,!(!Ae||!Bo)&&(Ru.buffer=xg(n),Oo||Bo.gain.setTargetAtTime(rc,Ae.currentTime,.1))},get space(){return ac&&{size:ac,rt:yg(ac)}},set zone(n){Oo!==n&&(Oo=n,!(!Ae||!Ti)&&(Cu(sc(),n?.5:.25),Bo.gain.setTargetAtTime(n?Math.max(.55,rc*1.35):rc,Ae.currentTime,.2)))}},B2=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{Ae?Lu&&Ae.state!=="running"&&Ae.resume().catch(()=>{}):ko()},{capture:!0,passive:!0});function ko(){B2();try{Ae=Ae||new AudioContext,Ae.resume().catch(()=>{})}catch{return}if(Ti)return;let n=Ae.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,Oa=Ae.createGain(),Oa.gain.value=M0/.8,n.connect(Oa).connect(Ae.destination),Ti=Ae.createGain(),Ti.connect(n),oc=Ae.createBuffer(1,Ae.sampleRate,Ae.sampleRate);let e=oc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Ru=Ae.createConvolver(),Ru.buffer=xg(ac),Bo=Ae.createGain(),Bo.gain.value=Oo?.55:rc,Ti.connect(Bo).connect(Ru).connect(n),xi&&(No=_g(),Pu(["sabbia"]));for(let t of gg)N2[t].then(i=>i&&Ae.decodeAudioData(i.slice(0))).then(i=>{if(i&&(vg[t]=i,t==="room")){let r=Ae.createBufferSource();zo=Ae.createGain(),zo.gain.value=sc(),r.buffer=i,r.loop=!0,r.connect(zo).connect(Oa),r.start()}}).catch(()=>{})}var Fr=()=>Ae&&Ti&&lc,Mg={sabbia:1,terra:.72,pietra:1.1,legno:.9,metallo:1.5,erba:1.15},bg={},y0=new Set,fg=null;function Pu(n){if(Ae){for(let e of n)if(!y0.has(e)){y0.add(e);for(let t=1;t<=4;t++)fetch(`./snd/passo_${e}${t}.wav?v=54`).then(i=>{if(!i.ok)throw new Error(e);return i.arrayBuffer()}).then(i=>Ae.decodeAudioData(i)).then(i=>(bg[e]??=[]).push(i)).catch(()=>y0.delete(e))}}}function O2(n,e){let t=n==="tappeto",i=t?"pietra":n,r=bg[i];if(!r?.length){Pu([i]);return}let a=r[Math.random()*r.length|0];a===fg&&(a=r[(r.indexOf(a)+1)%r.length]),fg=a;let s=Ae.createBufferSource(),o=Ae.createGain(),l=Ae.createStereoPanner();s.buffer=a,s.playbackRate.value=.94+Math.random()*.12,o.gain.value=.36*e*Mg[i]*(.85+Math.random()*.3)*(t?.7:1),l.pan.value=(Math.random()-.5)*.44;let c=s.connect(o);if(t){let h=Ae.createBiquadFilter();h.type="lowpass",h.frequency.value=900,c=c.connect(h)}c.connect(l).connect(Ti),s.start()}var x0={},k2=n=>{let e=vg[n];if(!e||!xi)return e;if(x0[n])return x0[n];let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.004),a=0,s=0;for(let c=0;c+r<Math.min(i.length,t*.3);c+=r){let h=0;for(let u=0;u<r;u++)h+=i[c+u]*i[c+u];h>s&&(s=h,a=c)}let o=Math.min(i.length,a+Math.round(t*.42)),l=Ae.createBuffer(e.numberOfChannels,o,t);for(let c=0;c<e.numberOfChannels;c++){let h=e.getChannelData(c),u=l.getChannelData(c),d=0;for(let p=0;p<o;p++){let m=(p-a)/t-.03,v=m<=0?1:Math.exp(-m/.04);d+=(h[p]-d)*(m<=0?1:Math.max(.1,.55*Math.exp(-m/.09))),u[p]=d*v*1.12}}return x0[n]=l};function V2(n,e,t,i){let r=Ae.currentTime,a=Ae.createBufferSource(),s=Ae.createBiquadFilter(),o=Ae.createBiquadFilter(),l=Ae.createGain(),c=Ae.createStereoPanner();a.buffer=oc,a.loop=!0,s.type="lowpass",s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(e*.35,r+t),o.type="highpass",o.frequency.value=180,c.pan.value=i,l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(n,r+t*.18);for(let h=1;h<6;h++)l.gain.linearRampToValueAtTime(n*(1-h/6)*(.45+Math.random()*.7)+1e-4,r+t*(.18+.8*h/6));a.connect(s).connect(o).connect(l).connect(c).connect(Ti),a.start(r,Math.random()*.8),a.stop(r+t+.05)}function Ss(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=k2(n);if(!s)return!1;let o=Ae.createBufferSource(),l=Ae.createGain(),c=Ae.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=Ae.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(Ti),o.start(),!0}function Fo(n,e,t,i){let r=Ae.currentTime,a=Ae.createOscillator(),s=Ae.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(Ti),a.start(r),a.stop(r+i+.05)}function _0(n,e,t,i){let r=Ae.currentTime,a=Ae.createBufferSource(),s=Ae.createBiquadFilter(),o=Ae.createGain();a.buffer=oc,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(Ti),a.start(r),a.stop(r+i+.1)}function mg(n){let e=Ae.currentTime,t=Ae.createBufferSource(),i=Ae.createBiquadFilter(),r=Ae.createGain();t.buffer=oc,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(Ti),t.start(e),t.stop(e+.5)}var qt={hit(n,e,t){if(!Fr())return;if(!t){Ss(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e)*(xi?.86:1),{cut:xi?e<.6?1900:4200:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)Ss("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&Ss(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&Ss(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?Fo(120,38,.42*h*h,.12+.16*h):n==="dig"&&Fo(100,40,.32*h*h,.22),n!=="set"&&e>.55&&mg((e-.55)*(n==="spike"?.6:.34))},bounce(n){if(Fr()&&xi){Fo(90,42,.34*n,.1),V2(.2*n,1500,.16,0);return}Fr()&&Ss("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e,t){if(Fr()){if(xi&&(!t||t==="campo")&&(t="sabbia"),t&&t!=="campo"){O2(t,n*(e?1:.34));return}Fo(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&Ss("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5})}},passi(){Pu(Object.keys(Mg))},note(n,e=.07){if(!Fr())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Ae.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=Ae.createOscillator(),h=Ae.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(Ti),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){Fr()&&(Fo(62,40,.3,.16),setTimeout(()=>Fr()&&Fo(54,38,.2,.16),190))},net(n){Fr()&&(_0(1400,380,.3*n,.05),mg(.26*n),Ss("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){Fr()&&_0(500,1200,.12,.12)},rush(n){Fr()&&_0(260,1500,.17,n)}};var _i={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},Va=[{name:"Pepper",k:1,sub:"A coppie senza rete: attacco, difesa, alzata"},{name:"Con la rete",k:1.5,sub:"Attacchi in salto. Tre punti diretti e recuperi un pallone"},{name:"Palla nascosta",k:2,sub:"Un telo copre la rete: il compagno lo senti, la palla spunta da sopra"}],G2={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},Sg={A:"Attacco",E:"Alzata",D:"Difesa"},S0=6,Yt={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${Sg[n]} positiva al ${e}% (min. ${t})`,v:i=>ka(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/ka(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>ka(t,"A")>=e?Ag(t,"A"):0,n})},un=[{name:"Under 17",goals:[Yt.rally(6),Yt.att(3),Yt.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[Yt.rally(12),Yt.shot("roll",2,"roll shot"),Yt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[Yt.rally(15),Yt.shot("topspin",3,"topspin"),Yt.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[Yt.shot("cut",3,"diagonali strette"),Yt.combo("Cambio di ritmo",2),Yt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[Yt.zone(1),Yt.combo("Repertorio completo",1),Yt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[Yt.hard(5,48),Yt.combo("Giro perfetto",3),Yt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[Yt.zone(12),Yt.eff(60,10),Yt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[Yt.combo("Contrattacco",5),Yt.rally(50),Yt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[Yt.zone(24),Yt.hard(10,56),Yt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],wg=n=>n/(un.length-1);function Tg(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var ka=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),Ag=(n,e)=>{let t=ka(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},b0=()=>({"#":0,"+":0,"-":0,"=":0}),Du=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:Va[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:b0(),E:b0(),D:b0()},prev:null}),cc=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function Eg(n,e){let t=cc(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=G2[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=_i[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:_i[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=S0&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=cc(n),i}function Cg(n){n.kills++;let e=cc(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Rg(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function Lg(n){let e=["A","E","D"].reduce((c,h)=>c+ka(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:Sg[c],n:ka(n,c),h:n.tot[c]["#"],pos:ka(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/ka(n,c)):0,err:n.tot[c]["="],eff:Ag(n,c)}))}}var w0=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",Iu=n=>n>=100?3:n>=30?2:n>=8?1:0,Pg=[8,30,100],Ig="vp-carriera",H2=()=>({cat:0,sel:0,goals:un.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"palestra",ball:"v200w"});function Dg(){let n=H2();try{let e=JSON.parse(localStorage.getItem(Ig)||"null");e?n={...n,...e,goals:un.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function la(n){try{localStorage.setItem(Ig,JSON.stringify(n))}catch{}}function Ug(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};un[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Iu(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Iu(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<un.length-1&&(n.cat++,n.sel=n.cat,t.promo=un[n.cat].name),la(n),t}var Jn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var W2="MIA!";var T0="sites.smartlabdesign.it/mia",te=n=>document.getElementById(n),Pi=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),ws=(n,e,t)=>Math.max(e,Math.min(t,n)),Ts={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},Fg={"#":"g","+":"p","-":"m","=":"e"},Mi=matchMedia("(pointer:coarse)").matches,zg='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',Ng={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},q2=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],Bg=["palestra","fiume","panini","palaverde","barton","trento","civitanova","dozza","mandela","arena","roma","cervia"],As=[{id:"palestra",name:"Palestra",sub:"Allenamento",img:"palestra.webp",on:1},{id:"fiume",name:"Fiumefreddo",sub:"La casa del Papiro Volley"},{id:"panini",name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{id:"palaverde",name:"Palaverde",sub:"Villorba, Treviso, 1983"},{id:"barton",name:"PalaBarton",sub:"Perugia"},{id:"trento",name:"PalaTrento",sub:"Trento"},{id:"civitanova",name:"Eurosuole Forum",sub:"Civitanova"},{id:"dozza",name:"PalaDozza",sub:"Bologna, 1956"},{id:"mandela",name:"Mandela Forum",sub:"Firenze, 1985"},{id:"arena",name:"Arena di Verona",sub:"All'ora blu",tag:"USA-URSS 1988, Europei 2023"},{id:"roma",name:"Foro Italico",sub:"Roma, Stadio Pietrangeli",tag:"Beach volley fra i marmi"},{id:"cervia",name:"Fantini Club",sub:"Cervia, sull'Adriatico",tag:"Beach volley, dal 1984"},{name:"Un altro campo da beach",sub:"In arrivo",beach:1}].map(n=>n.id!=="palestra"&&q2.includes(n.id)?{...n,img:`venues/${n.id}_m.webp`,on:1}:n),Og=[{id:"v200w",name:"Mikasa V200W",sub:"In gioco dal 2019"},{id:"mva200",name:"Mikasa MVA200",sub:"2008-2019"},{id:"mvl200",name:"Mikasa MVL200",sub:"Anni Novanta"},{id:"molten",name:"Molten tricolore",sub:"Serie A 1997/98"},{id:"cuoio",name:"Bianco in cuoio",sub:"Prima del colore"}].map(n=>({...n,img:n.id+".webp",on:1})),X2=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function kg({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:l,duel:c}){let h=te("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),p=null,m=0,v=0,f=0,g=null,y=0,x="",b=()=>{f=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=f*4*d,h.style.width=h.style.height=f*4+"px"};b(),addEventListener("resize",b);function C(V,ne,ve,pe,we=0){u.strokeStyle=ve;for(let[Re,Te]of we?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=pe*(Re===1?1:Te*we),u.lineWidth=ne*Re,u.beginPath(),u.arc(0,0,V,0,6.2832),u.stroke();u.globalAlpha=1}let S=0;function F(V,ne){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,f*4,f*4);let ve=!1,pe=f*.5;if(V){ve=!0,h.style.transform=`translate(${V.x-f*2}px,${V.y-f*2}px)`,u.translate(f*2,f*2);let we=V.left,Re=Math.abs(we)<=V.win,Te=Re?1:we>0?ws(1-(we-V.win)/.34,0,1)**1.6*.75:0,qe=!Re&&we<0,Ht=(D,oe,me)=>Math.round(D+(oe-D)*me),Ut=qe?Ts["-"]:`rgb(${Ht(255,61,Te)},255,${Ht(255,160,Te)})`,Vn=1+Math.max(0,we)*2.2-(we<0?Math.min(.12,-we):0);if(Re){let D=1-Math.abs(we)/V.win*.45,oe=u.createRadialGradient(0,0,0,0,0,pe*1.7);oe.addColorStop(0,"rgba(61,255,160,0)"),oe.addColorStop(.4,`rgba(61,255,160,${.05*D})`),oe.addColorStop(.6,`rgba(61,255,160,${.38*D})`),oe.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=oe,u.beginPath(),u.arc(0,0,pe*1.7,0,6.2832),u.fill()}C(pe,Re?5:2,Re?Ts["#"]:"#fff",Re?1:.62,Re?1:.35),u.strokeStyle=Re?Ts["#"]:"#fff",u.lineWidth=Re?6:3,u.lineCap="round";let pn=Re?pe*1.17:pe*1.3-pe*.1*Te;u.globalAlpha=Re?1:.35+.5*Te;for(let D=0;D<4;D++){let oe=D*1.5708+.7854;u.beginPath(),u.arc(0,0,pn,oe-.2,oe+.2),u.stroke()}u.globalAlpha=1,(Vn>1.01||qe)&&C(pe*Vn,2.5+4*Te,Ut,ws((.8-we)*5,0,1),.5+.5*Te),Re&&(ve="go")}if(g){g.t+=ne;let we=g.t/.42;we>=1?g=null:V||(h.style.transform=`translate(${g.x-f*2}px,${g.y-f*2}px)`,u.translate(f*2,f*2),ve=!0,C(pe*(1+.75*(1-(1-we)**3)),7*(1-we)+1,g.c,(1-we)**1.5,g.g))}h.style.opacity=ve?1:0,S+=((ve==="go"?1:0)-S)*(1-Math.exp(-ne*(ve==="go"?40:7))),te("edge").style.opacity=S*.85,document.body.classList.toggle("now",ve==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-ne*11)),Math.abs(v-m)<3&&(m=v),te("pts").textContent=Pi(m)),y>0&&!he&&(y-=ne)<=0&&te("judge").classList.remove("on")}let _=(V,ne)=>{V.classList.remove(ne),V.offsetWidth,V.classList.add(ne)};function L(){let V=cc(p);te("mult").textContent="\xD7"+V,te("mult").className=V>1?"up":"",te("rally").textContent=p.rally,te("left").innerHTML=[0,1,2].map(we=>`<i class="${we<p.balls?"":"off"}">${zg}</i>`).join(""),te("left").setAttribute("aria-label",`Palloni rimasti: ${p.balls}`),te("flow").style.setProperty("--k",p.zone?1:Math.min(1,p.hash/S0));let ne=un[p.cat].goals,ve=ne.findIndex((we,Re)=>!n.goals[p.cat][Re]&&we.v(p)<we.n),pe=ne[ve];te("goal").hidden=!pe,pe&&(te("gname").textContent=pe.t,te("gbar").style.transform=`scaleX(${ws(pe.v(p)/pe.n,0,1)})`)}function k(V){let ne=te("strip"),ve=document.createElement("b");for(ve.className=Fg[V[1]]+" in",ve.textContent=V,ne.append(ve);ne.children.length>(innerWidth<600?8:14);)ne.firstChild.remove()}let N=document.title,H=V=>V==="Avversario"?"Il tuo avversario":V,X=0;function j(V,ne){let ve=te("dpres");ve.hidden=!1,[V.seat,1-V.seat].forEach((pe,we)=>{let Re=ve.children[we],Te=V.on[pe],qe=Te&&V.ready[pe];Re.className=qe?"ok":Te?"on":"",Re.children[1].textContent=ne[we],Re.children[2].textContent=qe?pe?"Ha accettato":"Pronto":Te?we?pe?"Sta per accettare":"Fuori dalla pagina":pe?"Tocca a te":"Ti preparo il campo":pe?"Non ancora arrivato":"Fuori dalla pagina"})}let le=[],Z=["Tu","Avversario"],he="",ce=null,fe=V=>[As.find(ne=>ne.id===V.place)?.name,Va[V.mode].name.toLowerCase(),V.tre?"tre tocchi":"un tocco a testa"].join(", ");function de(){let{mine:V,his:ne,names:ve}=ce,pe=(Te,qe)=>{let Ht=Te?+qe(Te):NaN;return Number.isFinite(Ht)?Pi(Math.max(0,Math.min(999,Ht))):"\u2013"},we=[["Attacchi perfetti",Te=>Te.tot?.A?.["#"]],["Alzate perfette",Te=>Te.tot?.E?.["#"]],["Difese perfette",Te=>Te.tot?.D?.["#"]],["Errori",Te=>(Te.tot?.A?.["="]||0)+(Te.tot?.E?.["="]||0)+(Te.tot?.D?.["="]||0)],["Pi\xF9 forte, km/h",Te=>Te.top]];te("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+we.map(([Te,qe])=>`<tr><th>${Te}</th><td>${pe(V,qe)}</td><td>${pe(ne,qe)}</td></tr>`).join("");let Re=te("erows").querySelectorAll("tr:first-child th");Re[1].textContent=ve[0],Re[2].textContent=ve[1]}function q(){te("dmodi").innerHTML=Va.map((ne,ve)=>`<button data-v="${ve}" aria-pressed="${n.mode===ve}">${ne.name}</button>`).join(""),te("dtocchi").innerHTML=[["1","Tre per parte","Difesa, alzata e attacco sono tuoi"],["0","Uno a testa","Un tocco tu, uno l'altro"]].map(([ne,ve,pe])=>`<button data-v="${ne}" aria-pressed="${String(+!!n.tre)===ne}"><b>${ve}</b><small>${pe}</small></button>`).join(""),te("dv").textContent=`Si gioca in ${As.find(ne=>ne.id===n.place)?.name}, con ${Og.find(ne=>ne.id===n.ball)?.name}`;let V=(ne,ve)=>ne.parentNode.querySelectorAll("button").forEach(pe=>pe.setAttribute("aria-pressed",pe===ne));te("dmodi").querySelectorAll("button").forEach(ne=>ne.onclick=async()=>{V(ne),await o("mode",+ne.dataset.v),te("modes").querySelectorAll("button").forEach(ve=>ve.setAttribute("aria-pressed",+ve.dataset.id===n.mode)),c.change()}),te("dtocchi").querySelectorAll("button").forEach(ne=>ne.onclick=()=>{V(ne),n.tre=ne.dataset.v==="1",c.change()})}let ae="";async function Y(){if(Mi&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"Un amico"} ti sfida a MIA! Rispondi a questa palla:`,url:ae});return}catch(V){if(V.name==="AbortError")return}try{await navigator.clipboard.writeText(ae),te("dok").textContent="Link copiato"}catch{te("dlink").select()}}te("davv").onclick=async()=>{let V="";try{V=await Notification.requestPermission()}catch{}te("davv").hidden=!0,V==="granted"&&(te("dn").textContent="Fatto: puoi cambiare scheda, ti avviso io quando accetta.")},te("duel").onclick=()=>re.duel({}),te("dx").onclick=()=>c.leave(),te("dnome").oninput=V=>{n.nome=V.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},te("dok").onclick=()=>{let V=te("sfida"),ne=V.dataset.st;if(ne==="arriva")V.dataset.st="pronto",te("dok").disabled=!0,te("dok").textContent="Preparo il campo\u2026",c.accept();else if(ne==="scegli"){if(!c.can){te("dn").textContent="Le sfide funzionano dal sito: "+T0;return}V.dataset.st="attesa",ae=c.open({}),te("dlink").value=ae,te("dt").textContent="Invito pronto",te("dok").textContent=Mi&&navigator.share?"Manda l'invito":"Copia il link",te("dn").textContent="Preparo la stanza\u2026",te("davv").hidden=Mi||window.Notification?.permission!=="default"}else ne==="attesa"&&Y()};let re={play(V){Ki(),document.body.classList.remove("vs"),p=V,m=v=0,te("pts").textContent="0",te("strip").innerHTML="",te("rcat").textContent=un[V.cat].name,le=un[V.cat].goals.map((ne,ve)=>!!n.goals[V.cat][ve]),document.body.className="play"+(V.vs?" vs":"")+(Mi&&n.runs<3?" guide":""),re.clear(),L()},cue(V,ne=""){x!==V+ne&&(x=V+ne,te("act").innerHTML=V?`${V}${ne?` <span>${ne}</span>`:""}`:"")},clear(){te("judge").classList.remove("on"),y=0},say(V,ne,ve,pe=1.15){let we=te("judge");we.style.setProperty("--c",Ts[V]||"#fff"),we.innerHTML=`<strong>${ne}</strong><small>${ve}</small>`,_(we,"on"),y=pe},touch(V,ne,ve){ve.skill==="A"&&document.body.classList.remove("guide"),L(),k(ve.skill+ve.grade),v=V.pts,_(te("pts"),"hit");let pe=ve.skill==="A"?_i[ve.shot].name:{E:"Alzata",D:"Difesa"}[ve.skill],we=ve.clean?"pulita":ve.grade==="#"?"perfetta":ve.grade==="+"?ve.early?"in anticipo":"in ritardo":ve.early?"troppo presto":"troppo tardi",Re=ne.zoneOn?"In trance":ne.tags.at(-1);re.say(ve.grade,Re&&!ne.zoneOn?Re:`${pe} ${ve.grade}`,`+${Pi(ne.pts)}${ve.kmh?` \xB7 ${ve.kmh} km/h`:""}${ne.same&&!Re?" \xB7 colpo gi\xE0 letto":ve.grade==="#"?ve.clean?" \xB7 palla pulita":"":` \xB7 ${we}`}`,Re?1.6:1.1),g={t:0,x:parseFloat(re.x||innerWidth/2),y:parseFloat(re.y||innerHeight/2),c:Ts[ve.grade],g:ve.grade==="#"?1:.4},ne.zoneOn&&(te("zt").textContent="In trance",_(te("zt"),"on")),document.body.classList.toggle("zone",!!V.zone),un[V.cat].goals.forEach((Te,qe)=>{!le[qe]&&Te.v(V)>=Te.n&&!Te.t.includes("%")&&(le[qe]=!0,te("toast").innerHTML=`<b>Obiettivo centrato</b> ${Te.t}`,_(te("toast"),"on"))})},point(V,ne){L(),v=V.pts,_(te("pts"),"hit"),re.say("#","Punto!",ne.back?`+${Pi(ne.pts)} \xB7 pallone recuperato`:V.balls<3?`+${Pi(ne.pts)} \xB7 ${ne.left===1?"ancora uno":"ancora "+ne.left} e recuperi un pallone`:`+${Pi(ne.pts)}`,1.9)},tape(){re.say("-","Nastro!","la palla rallenta",.9)},miss(V){re.say("=",V,"")},ground(V){L(),document.body.classList.remove("zone");let ne=V.code.at(-1);k(ne),re.say("=",te("judge").querySelector("strong")?.textContent||"Palla a terra",V.balls?`Palla a terra \xB7 ${V.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},visit(V,ne){document.body.className="visit"+(Mi?" tch":""),te("spots").innerHTML=V.map((ve,pe)=>`<button data-i="${pe}">${ve}</button>`).join("")+'<button id="vout">Esci</button>',te("vout").onclick=i,te("spots").querySelectorAll("[data-i]").forEach(ve=>ve.onclick=()=>{ne(+ve.dataset.i),ve.blur()}),te("vhelp").textContent=Mi?"Pollice sinistro per camminare, destro per guardare":"WASD per camminare, trascina per guardare, Maiusc per correre, Esc per uscire",te("vname").textContent=As.find(ve=>ve.id===n.place)?.name||""},at(V,ne){re.x=V,re.y=ne},marker:F,stick(V,ne){let ve=te("stick");if(ve.style.opacity=V?1:0,!V)return;ve.style.transform=`translate(${V[0]}px,${V[1]}px)`;let pe=ne[0]-V[0],we=ne[1]-V[1],Re=Math.max(1,Math.hypot(pe,we)/44);ve.firstElementChild.style.transform=`translate(${pe/Re}px,${we/Re}px)`},end(V,ne){T(V,ne)},panel:()=>!te("sfida").hidden,titolo(V){document.title=V?`(1) ${V} \xB7 MIA!`:N},notifica(V,ne){try{if(window.Notification?.permission==="granted"){let ve=new Notification(V,{body:ne,icon:"favicon-64.png",tag:"mia-sfida"});ve.onclick=()=>{window.focus(),ve.close()}}}catch{}},contro(V,ne,ve){clearInterval(X);let pe=te("contro");if(!V){pe.hidden=!0;return}te("c1").textContent=V[0],te("c2").textContent=V[1],te("c3").textContent=fe(ne),pe.hidden=!1;let we=3,Re=()=>{we>0?(te("c4").textContent=we,_(te("c4"),"on"),ve(we),we--):(clearInterval(X),pe.hidden=!0,ve(0))};Re(),X=setInterval(Re,1e3)},hold(V){he=V,te("attesa").textContent=V,te("attesa").hidden=!V},note(V){te("toast").textContent=V,_(te("toast"),"on")},score(V){let ne=V.seat,ve=1-ne;[[ne,"sa"],[ve,"sb"]].forEach(([pe,we])=>{let Re=te(we),Te=Re.children[1];Re.classList.toggle("bt",V.serve===pe),Te.textContent!==String(V.score[pe])&&(Te.textContent=V.score[pe],_(Te,"hit"))}),te("sn").textContent=Z[0],te("so").textContent=Z[1],te("vsb").setAttribute("aria-label",`${Z[0]} ${V.score[ne]}, ${Z[1]} ${V.score[ve]}`)},tap(V,ne){document.body.classList.remove("guide"),te("rally").textContent=V.rally;let ve=ne.skill==="A"?_i[ne.shot].name:{E:"Alzata",D:"Difesa"}[ne.skill],pe=ne.grade==="#"?ne.clean?"pulita":"perfetta":ne.grade==="+"?ne.early?"in anticipo":"in ritardo":ne.early?"troppo presto":"troppo tardi";re.say(ne.grade,`${ve} ${ne.grade}`,(ne.kmh?`${ne.kmh} km/h \xB7 `:"")+pe,1),g={t:0,x:parseFloat(re.x||innerWidth/2),y:parseFloat(re.y||innerHeight/2),c:Ts[ne.grade],g:ne.grade==="#"?1:.4}},duel(V){let ne=te("sfida");if(!V){ne.hidden=!0;return}ne.hidden=!1,ne.dataset.st=V.dead?"no":V.guest?"arriva":"scegli",te("dt").textContent=V.dead?"Niente sfida":V.guest?"Sei stato sfidato":"Sfida un amico",te("dn").textContent=V.dead||(V.guest?"Cerco la sfida\u2026":""),te("dnome").value=n.nome||"",te("dpres").hidden=!0,te("davv").hidden=!0,te("dok").disabled=!1,te("dok").textContent=V.guest?"Accetta la sfida":"Crea l'invito",V.guest&&!V.dead&&(te("dok").disabled=!0,c.open(V)),q()},duelNote(V){te("dn").textContent=V},duelRoom(V,ne,ve){Z=ne;let pe=te("sfida");if(pe.hidden)return;j(V,ne);let we=V.on[1-V.seat],Re=pe.dataset.st,Te=V.cfg;ve?(we?te("dn").textContent=Re==="pronto"?V.ready[1-V.seat]?"Si comincia":`Hai accettato. ${ne[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${ne[1]} ti aspetta in campo: ${fe(Te)}`:te("dn").textContent=Re==="pronto"?`Hai accettato. ${ne[1]} non \xE8 sulla pagina: si comincia appena rientra`:`${ne[1]} ti ha sfidato: ${fe(Te)}`,Re==="arriva"?te("dok").disabled=!1:Re==="pronto"&&V.ready[V.seat]&&(te("dok").textContent="Accettata"),te("dv").textContent=""):Re==="attesa"&&(te("dn").textContent=we?V.ready[1-V.seat]?`${H(ne[1])} ha accettato, si comincia`:`${H(ne[1])} ha aperto l'invito, sta per accettare`:"Manda il link, poi torna qui: quando accetta senti un suono e si comincia da soli.")},endVs(V){document.body.className="end vsend",ce=V;let ne=V.score[V.seat]>V.score[1-V.seat];Z=V.names,te("ehead").textContent=V.resa?`${V.names[1]} ha lasciato il campo`:ne?"Hai vinto":`Ha vinto ${V.names[1]}`,te("ehead").className=ne?"promo":"",te("evote").textContent=`${V.score[V.seat]}-${V.score[1-V.seat]}`,te("ecat").textContent=fe(V.cfg),te("epts").innerHTML=`Scambio pi\xF9 lungo <b>${V.best}</b>`,te("erally").textContent=te("etop").textContent="";for(let ve of["ecode","egoals"])te(ve).innerHTML="";te("ecard").hidden=te("share").hidden=!0,te("again").textContent="Rivincita",te("again").disabled=!1,te("tomenu").textContent="Esci",te("enext").textContent="",de();{let ve=V.fluido,pe=V.solo;te("eflu").hidden=!ve,ve&&(te("eflu").textContent=`Fluidit\xE0: ${ve.fps} fotogrammi al secondo, ${ve.salti} saltati al minuto${pe?`. Da solo: ${pe.fps} e ${pe.salti}`:""}`)}},hisStats(V){ce&&(ce.his=V,de())},rematch(V,ne){let ve=!V||!V.on[1-V.seat];te("enext").textContent=ve?`${ne[1]} \xE8 uscito`:V.ready[1-V.seat]?`${ne[1]} vuole la rivincita`:V.ready[V.seat]?`Aspetto ${ne[1]}\u2026`:"",ve?te("again").disabled=!0:V.ready[V.seat]||(te("again").disabled=!1,te("again").textContent="Rivincita")},ready(){te("go").disabled=!1,te("go").textContent="Scendi in campo",re.intro()},fail(V){Ki(),te("go").textContent=V},menu(V){document.body.className="menu",te("resume").hidden=!V,te("go").classList.toggle("ghost",V),te("go").textContent=V?"Ricomincia":"Scendi in campo",W(),V||dn()}},ge=null;te("elogo").innerHTML=`<svg viewBox="${Jn.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${Jn.word}"/><path fill="#3dffa0" d="${Jn.mark+Jn.ball}"/></svg>`;function T(V,ne){let ve=Lg(V);ge={r:V,R:ve},ce=null,te("eflu").hidden=!0,te("share").hidden=!1,te("again").disabled=!1,te("again").textContent="Ancora",te("tomenu").textContent="Menu",document.body.className="end";let pe=n.bestRally-V.bestRally,we=un[V.cat].goals.map((Te,qe)=>({g:Te,i:qe,ok:n.goals[V.cat][qe],v:Te.v(V)})),Re=we.filter(Te=>!Te.ok).sort((Te,qe)=>qe.v/qe.g.n-Te.v/Te.g.n)[0];te("ehead").innerHTML=ne.promo?`Promosso in ${ne.promo}`:w0(ve.vote),te("ehead").className=ne.promo?"promo":"",te("evote").textContent=String(ve.vote).replace(".",","),te("ecat").textContent=[un[V.cat].name,M(V)].filter(Boolean).join(" \xB7 "),te("epts").innerHTML=`<b>${Pi(V.pts)}</b> punti${ne.record?" <em>record</em>":""}`,te("erally").innerHTML=`<b>${V.bestRally}</b> tocchi di fila${ne.rallyRecord?" <em>record</em>":""}`,te("etop").innerHTML=`<b>${V.top}</b> km/h`,te("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+ve.rows.map(Te=>`<tr><th>${Te.name}</th><td>${Te.n}</td><td class="g">${Te.h}</td><td>${Te.err}</td><td>${Te.pos}</td><td>${Te.eff}</td></tr>`).join(""),te("ecode").innerHTML=V.code.slice(-36).map(Te=>`<b class="${Fg[Te[1]]}">${Te}</b>`).join(""),te("egoals").innerHTML=we.map(Te=>`<li class="${Te.ok?"ok":""}"><span>${Te.g.t}</span><i>${Te.ok?"fatto":`${Pi(Math.min(Te.v,Te.g.n))} su ${Pi(Te.g.n)}`}</i></li>`).join(""),te("enext").textContent=ne.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":ne.stars.length?`${_i[ne.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:pe>0&&pe<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${pe===1?"un tocco":pe+" tocchi"}.`:Re?`Per salire di categoria manca: ${Re.g.t}.`:"",te("ecard").hidden=!0,te("share").textContent="Condividi il tabellino"}let M=V=>[V.mode?Va[V.mode].name:"",V.place!=="palestra"?As.find(ne=>ne.id===V.place)?.name:""].filter(Boolean).join(" \xB7 "),A=()=>{let{r:V,R:ne}=ge;return`${W2} ${un[V.cat].name}${M(V)?", "+M(V):""}, voto ${String(ne.vote).replace(".",",")}
${Pi(V.pts)} punti, scambio di ${V.bestRally} tocchi
${V.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${T0}/`};function z(){let{r:V,R:ne}=ge,ve=document.createElement("canvas");ve.width=1080,ve.height=1350;let pe=ve.getContext("2d"),we="italic 900 ",Re='"Sofia Extra",sans-serif',Te='"Sofia Text",sans-serif',qe=pe.createLinearGradient(0,0,500,1350);qe.addColorStop(0,"#23184f"),qe.addColorStop(.45,"#0d0c18"),qe.addColorStop(1,"#07080c"),pe.fillStyle=qe,pe.fillRect(0,0,1080,1350);let Ht=pe.createRadialGradient(860,240,0,860,240,560);Ht.addColorStop(0,"#6d4cff88"),Ht.addColorStop(1,"#6d4cff00"),pe.fillStyle=Ht,pe.fillRect(0,0,1080,900);let Ut=(pn,D,oe,me,Se="#fff",ye="left")=>{pe.font=me,pe.fillStyle=Se,pe.textAlign=ye,pe.fillText(pn,D,oe)};pe.save(),pe.translate(66,62),pe.scale(.352,.352),pe.translate(-Jn.box[0],-Jn.box[1]),pe.fillStyle="#fff",pe.fill(new Path2D(Jn.word),"evenodd"),pe.fillStyle="#3dffa0",pe.fill(new Path2D(Jn.mark+Jn.ball)),pe.restore(),Ut(un[V.cat].name,1008,398,"700 42px "+Te,"#b9a8ff","right"),Ut(String(ne.vote).replace(".",","),1008,250,we+"270px "+Re,"#3dffa0","right"),Ut(w0(ne.vote),1008,340,"700 42px "+Te,"#fff","right"),Ut(Pi(V.pts),72,520,we+"190px "+Re),Ut(`punti \xB7 scambio di ${V.bestRally} tocchi \xB7 ${V.top} km/h`,76,578,"700 42px "+Te,"#d9d6ea"),M(V)&&Ut(M(V),76,630,"700 36px "+Te,"#b9a8ff");let Vn=690;["Tot","#","Err","Pos%","Eff%"].forEach((pn,D)=>Ut(pn,482+D*127,Vn,"700 36px "+Te,"#a9a4c4","right"));for(let pn of ne.rows)Vn+=86,pe.fillStyle="#ffffff14",pe.fillRect(72,Vn-62,936,74),Ut(pn.name,92,Vn-10,"700 46px "+Te),[pn.n,pn.h,pn.err,pn.pos,pn.eff].forEach((D,oe)=>Ut(String(D),482+oe*127,Vn-8,we+"60px "+Re,oe===1?"#3dffa0":"#fff","right"));return Vn=1040,V.code.slice(-24).forEach((pn,D)=>Ut(pn,72+D%12*79,Vn+Math.floor(D/12)*78,we+"58px "+Re,Ts[pn[1]])),Ut("La prossima \xE8 tua?",72,1242,we+"84px "+Re),Ut(T0,76,1300,"700 38px "+Te,"#b9a8ff"),ve}te("share").onclick=async()=>{let V=z(),ne=await new Promise(we=>V.toBlob(we,"image/png")),ve=new File([ne],"tabellino.png",{type:"image/png"});if(Mi&&navigator.canShare?.({files:[ve]}))try{await navigator.share({files:[ve],text:A()});return}catch(we){if(we.name==="AbortError")return}let pe=!1;try{await navigator.clipboard.writeText(A()),pe=!0}catch{}te("ecard").src=V.toDataURL("image/png"),te("ecard").hidden=!1,te("share").textContent=pe?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",te("ecard").scrollIntoView({block:"center",behavior:"smooth"})},te("again").onclick=()=>{if(!ce){e();return}te("again").disabled=!0,te("again").textContent="Aspetto\u2026",c.again()},te("tomenu").onclick=()=>{ce?(ce=null,c.leave()):re.menu(!1)};let R=n.sel,O=!1,E=null;function I(){let V=un[R],ne=R<=n.cat;te("cgoals").innerHTML=V.goals.map((ve,pe)=>`<li class="${n.goals[R][pe]?"ok":""}">${ve.t}</li>`).join(""),te("cnote").textContent=ne?R===n.cat?R<un.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${un[R+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${un[R-1].name}.`}function W(){R=n.sel,te("cats").innerHTML=un.map((pe,we)=>`<button data-c="${we}" aria-pressed="${we===R}" class="${we>n.cat?"lk":we<n.cat?"dn":""}">${pe.name}</button>`).join(""),I(),te("cats").querySelectorAll("button").forEach(pe=>pe.onclick=()=>{R=+pe.dataset.c,R<=n.cat&&(n.sel=R,s()),te("cats").querySelectorAll("button").forEach(we=>we.setAttribute("aria-pressed",we===pe)),I()});let V=te("cats").querySelector("[aria-pressed=true]");V&&(te("cats").scrollLeft=V.offsetLeft-te("cats").clientWidth/2+V.offsetWidth/2),te("tour").hidden=!Bg.includes(n.place);let ne={sc:n.place,bl:n.ball},ve=(pe,we)=>`<button class="card ${we}${ne[we]===pe.id&&pe.on?" on":""}" ${pe.on?`data-id="${pe.id}" aria-pressed="${ne[we]===pe.id}"`:"disabled"}>${pe.img?`<img src="${pe.img}" alt="" decoding="sync">`:we==="sc"?X2(pe.beach):`<span class="ph">${zg}</span>`}<div><b>${pe.name}</b><small>${pe.sub}${pe.tag?`<br>${pe.tag}`:""}</small></div>${pe.on?"":"<em>In arrivo</em>"}</button>`;te("scenes").innerHTML=As.map(pe=>ve(pe,"sc")).join(""),te("balls").innerHTML=Og.map(pe=>ve(pe,"bl")).join(""),te("modes").innerHTML=Va.map((pe,we)=>`<button data-id="${we}" aria-pressed="${n.mode===we}"><b>${pe.name}${pe.k>1?` <i>punti \xD7${String(pe.k).replace(".",",")}</i>`:""}</b><small>${pe.sub}</small></button>`).join("");for(let[pe,we]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let Re=[...te(pe).querySelectorAll("[data-id]")],Te=qe=>Re.forEach(Ht=>{Ht.setAttribute("aria-pressed",Ht===qe),we!=="mode"&&Ht.classList.toggle("on",Ht===qe)});Re.forEach(qe=>qe.onclick=async()=>{if(O){E=qe;return}if(qe.getAttribute("aria-pressed")==="true")return;O=!0;let Ht=Re.find(me=>me.getAttribute("aria-pressed")==="true"),Ut=te("go"),Vn=te("veil");Te(qe),te("resume").hidden||(te("resume").hidden=!0,Ut.classList.remove("ghost"),Ut.textContent="Scendi in campo");let pn=Ut.textContent,D=setTimeout(()=>{Ut.disabled=!0,Ut.textContent=we==="ball"?"Gonfio il pallone\u2026":"Preparo la sala\u2026",qe.classList.add("ld")},350);we==="place"?(Vn.classList.add("on"),await new Promise(me=>setTimeout(me,170))):await new Promise(me=>setTimeout(me,0));let oe=!0;try{await o(we,we==="mode"?+qe.dataset.id:qe.dataset.id)}catch{oe=!1}if(clearTimeout(D),qe.classList.remove("ld"),Ut.disabled=!1,Ut.textContent=oe?pn:"Non si carica, riprova",oe||Te(Ht),te("tour").hidden=!Bg.includes(n.place),requestAnimationFrame(()=>Vn.classList.remove("on")),O=!1,E){let me=E;E=null,me.click()}})}te("shots").innerHTML=Object.entries(_i).map(([pe,we])=>{let Re=n.shots[pe]||0,Te=Iu(Re),qe=Pg[Math.min(2,Te)],Ht=Te>=3?1:Re/qe;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Ng[pe]}"/></svg><div><b>${we.name}</b><small>${Mi?we.how:we.key}</small><span class="st" style="--p:${Ht}">${Te>=3?`${Re} #, padronanza completa`:`${Re} su ${qe} #`}<i>${"\u2605".repeat(Te)}${"\u2606".repeat(3-Te)}</i></span></div></div>`}).join(""),te("tot").innerHTML=n.runs?`Record <b>${Pi(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${Pi(n.total)}</b>`:""}te("tour").onclick=async()=>{if(O)return;O=!0;let V=te("tour"),ne=V.textContent;V.disabled=!0,V.textContent="Apro le porte\u2026",await new Promise(ve=>setTimeout(ve,30));try{Ki(),await l()}catch(ve){console.error(ve),V.textContent="Non si carica, riprova",V.disabled=!1,O=!1;return}V.textContent=ne,V.disabled=!1,O=!1};let ee=te("tut"),B=Mi?"Tocca":"Clic o spazio",w={drive:"",topspin:"\u2193",cut:"\u2190 \u2192",roll:"\u2191",tip:"\u2022"},P={drive:"Tieni premuto e rilascia, senza frustate",topspin:Mi?"Frusta il dito in gi\xF9 al rilascio":"Frusta in gi\xF9 o tieni \u2193",cut:Mi?"Frusta di lato al rilascio":"Frusta di lato o tieni \u2190 \u2192",roll:Mi?"Frusta in su al rilascio":"Frusta in su o tieni \u2191",tip:Mi?"Tocco secco, senza caricare":"Clic secco, senza caricare"},G=[["Varia i colpi: il terzo uguale di fila viene letto e vale la met\xE0.","Sei voti <b>#</b> di fila: entri in trance, punti doppi finch\xE9 non sbagli il tempo."],["Si attacca in salto. Forte e in ritardo finisce in rete: il topspin perdona di pi\xF9.","Bordata a piena carica, diagonale stretta o tocco morbido dopo due colpi forti, se puliti, chiudono il punto. Ogni tre punti recuperi un pallone."],["Un telo copre la rete: il compagno non lo vedi.","Ascolta il suo colpo e cerca la palla quando spunta da sopra il telo. In difesa hai un po' di margine in pi\xF9."]],K=V=>`<svg class="rg${V?" hd":""}" viewBox="0 0 80 80" aria-hidden="true"><circle class="t" cx="40" cy="40" r="17"/>${V?'<circle class="ch" cx="40" cy="40" r="9"/>':""}<circle class="a" cx="40" cy="40" r="17"/><circle class="d" cx="40" cy="40" r="4"/></svg>`;function Q(){let V=Va[n.mode]||Va[0],ne=[["Schiacciata",n.mode?"in salto":"attacco","<b>Tieni premuto</b> per caricare, <b>rilascia</b> sul verde",1],["Palleggio","alzata",`<b>${B}</b> sul verde: alzi per il compagno`,0],["Bagher","difesa",`<b>${B}</b> sul verde quando attacca lui`,0]];ee.innerHTML=`<div class="pan"><p class="tk">Come si gioca</p><h2 id="th">${V.name}</h2><p class="ts">Il compagno ti alza la palla e cominci tu. Premi quando l'anello si chiude e diventa <em>verde</em>.</p>
   <ol class="tst">${ne.map(([ve,pe,we,Re],Te)=>`<li>${K(Re)}<div><b>${ve}</b><i>${pe}</i><p>${we}</p></div></li>`).join("")}</ol>
   <h3>Mosse aggiuntive <small>sulla schiacciata, al rilascio</small></h3>
   <ul class="tsh">${Object.entries(_i).map(([ve,pe])=>`<li><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Ng[ve]}"/></svg><b>${pe.name}${w[ve]?`<kbd>${w[ve]}</kbd>`:""}</b><small>${P[ve]}</small></li>`).join("")}</ul>
   <ul class="tip"><li>${Mi?"<b>Muoviti</b> con il pollice sinistro, <b>colpisci</b> con il destro, anche insieme.":"<b>Muoviti</b> con WASD o trascinando, <b>Esc</b> per la pausa."}</li>${G[n.mode].map(ve=>`<li>${ve}</li>`).join("")}<li>Hai <b>tre palloni</b>. Voti: <b class="g">#</b> perfetto, <b>+</b> positivo, <b>-</b> sporco, <b class="r">=</b> errore.</li></ul>
   <div class="act"><button id="tgo" class="main">Gioca</button><button id="tback">Menu</button></div></div>`,ee.hidden=!1,ee.scrollTop=0,te("tgo").onclick=()=>{se(),e()},te("tback").onclick=se,Mi||te("tgo").focus({preventScroll:!0})}let se=()=>{ee.hidden=!0,ee.innerHTML=""},J=()=>{if(!te("resume").hidden){e();return}ee.hidden&&Q()};addEventListener("keydown",V=>{ee.hidden||!["Space","Enter","Escape"].includes(V.code)||(V.stopImmediatePropagation(),V.preventDefault(),!V.repeat&&(V.code==="Escape"||document.activeElement?.id==="tback"&&V.code==="Enter"?se():(se(),e())))},!0),te("go").onclick=J,te("resume").onclick=t,te("esc").onclick=i,te("vol").value=n.vol,te("vol").oninput=V=>r(+V.target.value);for(let[V,ne]of Object.entries(a))te(V).onclick=ve=>{ve.currentTarget.textContent=ne()};let[ue,xe]=Jn.c;te("logo").innerHTML=`<svg viewBox="${Jn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${Jn.word}"/><g clip-path="url(#lc)"><path d="${Jn.cut}"/></g><path d="${Jn.leg}"/></g><path class="x" d="${Jn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${Jn.ball}"/></svg>`;let ie=te("logo"),Me=ie.querySelector(".w"),Ie=ie.querySelector("rect"),Fe=Me.children[1],Ee=Me.children[2],Le=ie.querySelector(".x"),Be=ie.querySelector("circle"),_t=ie.querySelector(".b"),Mt=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[ue,xe]],lt=.72,nt=V=>{let ne=ws(V,0,.99999)*(Mt.length-1),ve=Math.floor(ne),pe=ne-ve,we=Re=>Mt[ws(Re,0,Mt.length-1)];return[0,1].map(Re=>{let Te=we(ve-1)[Re],qe=we(ve)[Re],Ht=we(ve+1)[Re],Ut=we(ve+2)[Re];return .5*(2*qe+(Ht-Te)*pe+(2*Te-5*qe+4*Ht-Ut)*pe*pe+(3*qe-Te-3*Ht+Ut)*pe*pe*pe)})};function pt(V){let ne=V<lt,ve=ws(V/lt,0,1),pe=1/(1+11*(1-ve)),we=((pe-1/12)/(11/12))**.62,[Re,Te]=ne?nt(we):[ue,xe],qe=V-lt,Ht=(me,Se)=>ne?0:Math.exp(-qe*Se)*Math.sin(qe*me),Ut=58*Ht(19,5.6),Vn=ne?0:.15*Math.exp(-qe*7)*Math.cos(qe*19),pn=Ht(23,6.5);_t.setAttribute("transform",`translate(${Re+.31*Ut} ${Te+.95*Ut}) rotate(70) scale(${pe*(1-Vn)} ${pe*(1+Vn*.7)}) rotate(${-70+(ne?-560*(1-we):0)}) translate(${-ue} ${-xe})`),Be.setAttribute("transform",`translate(${Re} ${Te}) scale(${pe})`),Be.style.display=ne?"":"none",Ee.style.display=ne?"":"none",Ie.setAttribute("x",ne?Re:1600),Fe.style.display=ne?"":"none",Me.setAttribute("transform",`translate(${22*pn} ${15*pn})`);let D=ws(qe/.13,0,1),oe=(1-D)**2;return Le.style.opacity=ne?0:Math.min(1,D*4),Le.setAttribute("transform",`translate(${70*oe+.31*Ut*.35} ${-250*oe+.95*Ut*.35})`),V<lt+1.15}let $=matchMedia("(prefers-reduced-motion: reduce)").matches,Ot=0;function dn(V=.26){let ne=++Ot;return new Promise(ve=>{if($){pt(9),ve();return}let pe=-V,we=0;pt(0);let Re=Te=>{if(ne!==Ot){ve();return}pe+=we?Math.min(1/30,(Te-we)/1e3):0,we=Te,pt(Math.max(0,pe))?requestAnimationFrame(Re):(pt(9),ve())};requestAnimationFrame(Re)})}let wt=te("intro"),Ln=wt.firstElementChild,Jt=ie.firstElementChild,Gt=!0,Zi=te("av");pt(0),Jt.style.opacity=0,Ln.append(Jt),re.busy=!1;let Ji=()=>new Promise(requestAnimationFrame),br=V=>new Promise(ne=>setTimeout(ne,V));function Ki(){Gt&&(Gt=!1,re.busy=!1,Ot++,pt(9),Jt.style.opacity="",ie.append(Jt),wt.remove())}re.intro=async()=>{let V=0,ne=performance.now(),ve=ne;for(;V<4&&ne-ve<4e3;){let Te=await Ji();V=Te-ne<70?V+1:0,ne=Te}let pe=performance.now()-(window.avvioT||0);if(await br($?0:Math.max(620,1500-pe)),!Gt||(wt.classList.add("on","via"),await br($?0:430),!Gt)||(Jt.style.opacity="",Zi?.remove(),re.busy=!0,await dn(.05),!Gt)||(await br($?500:380),!Gt))return;let we=Ln.getBoundingClientRect(),Re=ie.getBoundingClientRect();wt.classList.add("up"),$||await Ln.animate([{transform:"none"},{transform:`translate(${Re.left-we.left}px,${Re.top-we.top}px) scale(${Re.width/we.width})`}],{duration:600,easing:"cubic-bezier(.45,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),Ki()};for(let V of["pointerdown","keydown"])addEventListener(V,ne=>{Gt&&wt.classList.contains("on")&&(ne.stopImmediatePropagation(),ne.preventDefault(),Ki())},!0);let Vr=0;te("logo").addEventListener("pointerdown",()=>{Vr=setTimeout(()=>{n.cat=un.length-1,s(),W()},3e3)});for(let V of["pointerup","pointerleave","pointercancel"])te("logo").addEventListener(V,()=>clearTimeout(Vr));return re.logoAt=pt,re.start=J,W(),re}async function Vg(n,e){let t=n.gl,i=new Uint8Array(4),r=g=>new Promise(y=>setTimeout(y,g)),a=g=>g.sort((y,x)=>y-x)[g.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),l=document.createElement("pre"),c=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",l.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",c.textContent="Copia i risultati",c.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",c.hidden=!0,c.onclick=()=>navigator.clipboard.writeText(l.textContent).then(()=>{c.textContent="Copiati"}),s.append(o,l,c),document.body.append(s),o.textContent="Preparo la prova. Tieni questa pagina in primo piano.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=g=>{let y=performance.now();for(let x=0;x<4;x++)g();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-y)/4},p=async g=>{let y=[],x=[],b=+location.hash.split("=")[1]||6;for(let C=0;C<(b<6?1:4);C++)for(let S of C&1?[1,0]:[0,1]){n.relief(S),d(g);for(let F=0;F<b;F++)(S?x:y).push(d(g));await r(0)}return[a(y),a(x)]},m=g=>g.toFixed(2).padStart(6),v=[],f=()=>`${u}
${innerWidth}x${innerHeight}, densit\xE0 ${devicePixelRatio}

ms per fotogramma   partita  +rilievo  visita  +rilievo
`;try{for(let[g,y]of e){o.textContent=y+"\u2026",await r(30),await n.play(g);let x=await p(n.playStep);n.stop(),await n.visit(g);let b=await p(n.visitStep);if(n.leave(),t.isContextLost())throw v.push(y.slice(0,18).padEnd(19)+"  grafica spenta dal telefono"),l.textContent=f()+v.join(`
`),new Error("memoria esaurita a "+y);v.push(y.slice(0,18).padEnd(19)+m(x[0])+m(x[1]).padStart(10)+m(b[0]).padStart(8)+m(b[1]).padStart(10)),l.textContent=f()+v.join(`
`)}o.textContent="Fatto. Sotto 16,7 ms il gioco va a 60 fotogrammi al secondo.",c.hidden=!1}catch(g){o.textContent="La prova si \xE8 fermata: "+g.message,c.hidden=!1}window.misura=l.textContent}var Gg=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),j2=Gg?"ws://127.0.0.1:8799":"wss://mia-sfide.smartlabdesign-tools.workers.dev",$2="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",A0=Gg||location.hostname==="sites.smartlabdesign.it",Hg=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>$2[n%32]).join(""),Wg=()=>location.hash.match(/^#sfida-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,qg=n=>location.href.split("#")[0]+"#sfida-"+n;function Xg(n,e,t){let i=null,r=!1,a=0,s=0,o=0,l=0,c;try{c=sessionStorage["mia-"+n]||(sessionStorage["mia-"+n]=crypto.randomUUID())}catch{c=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),p())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(p,Math.min(4e3,400*2**a++))};function p(){let m=i=new WebSocket(`${j2}/s/${n}`);m.onopen=()=>{a=0,l=performance.now(),m.send(JSON.stringify({k:"hi",id:c,...e()}))},m.onmessage=v=>{if(m!==i)return;let f;try{f=JSON.parse(v.data)}catch{return}if(l=performance.now(),f.k==="q")h.tx({k:"e",t:f.t});else if(f.k==="e"){let g=(performance.now()-f.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else f.k==="no"&&(r=!0),t(f)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-l>7e3){l=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),p(),h}var Y2=n=>document.getElementById(n),st=(n=0,e=0,t=0)=>new U(n,e,t),Mr=9.81,bc=1.78,Z2=1.66,Kn=7.5,$n=new yu({antialias:!0,powerPreference:"high-performance"});$n.outputColorSpace=fn;$n.toneMapping=tu;$n.toneMappingExposure=1.05;$n.shadowMap.enabled=!0;$n.shadowMap.type=Wh;document.body.prepend($n.domElement);var Bt=new La;Bt.background=new Xe("#3a4048");Bt.fog=new Al("#a9a59c",20,90);var ln=new Pn(70,1,.03,160);ln.position.set(0,Z2,0);ln.rotation.order="YXZ";Bt.add(ln);var vr=!0,We=tg($n,Bt,ln),Jo=()=>We.resize(vr),yr=n=>We.render(n);addEventListener("resize",Jo);Jo();var Yu=n=>(n.layers.enable(1),Bt.add(n),n);function Rc(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new El(r);return i&&(a.colorSpace=fn),a.anisotropy=8,a}var jg=7,ua=()=>(jg=jg*16807%2147483647)/2147483647;{let n=new La;n.background=new Xe("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new $e(new $t(a,s),new vi({color:new Xe(l).multiplyScalar(o),side:kt}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),Bt.environment=new ys($n).fromScene(n,.03).texture,Bt.environmentIntensity=.62}Yu(new kl("#dfe8ff","#6b4a30",.75));var An=new cs("#fff3e2",2.3);An.position.set(-3.5,9,-1);An.target.position.set(0,0,-3.6);An.castShadow=!0;An.shadow.mapSize.set(2048,2048);An.shadow.bias=-4e-4;An.shadow.normalBias=.02;Object.assign(An.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});An.shadow.radius=4;Yu(An);Bt.add(An.target);var $o=new cs("#ffdcae",1.5);$o.position.set(-9,8,-10);Yu($o);var Ko=new cs("#fff4e6",1.25);Ko.position.set(2,4,6);Ko.target.position.set(0,1,-6);Yu(Ko);Bt.add(Ko.target);var Zu=new xn;Bt.add(Zu);var Sc=ag(Zu,Rc,ua),zi=cg(Bt,Rc),Qn=rg(Bt,Rc),an=pg(Bt,zi.pano,zi.campo),Vo={},Uu={};function vv(n){for(let a in Vo)a!=="palestra"&&a!==n&&(Uu[a].dispose(),delete Vo[a],delete Uu[a]);if(Vo[n])return Vo[n];let e=[];Bt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==Bt;)s=s.parent;s!==Zu&&s!==zi.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new oo(256,{type:ri}),i=new so(.1,120,t);i.position.set(0,1.7,-3.5),Bt.add(i),i.update($n,Bt),Bt.remove(i);let r=new ys($n);Uu[n]=r.fromCubemap(t.texture),Vo[n]=Uu[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Vo[n]}var Yn="palestra",Wu=!1,Rs="",V0=null;function yv(){if(Q1(Yn,Rs),document.documentElement.classList.toggle("chiaro",Yn==="arena"?Rs==="2":Wu&&!Rs),Do.ora?.(Ir.orVetri.value),zi.sole(We.finestre,We.finestre.macchia.value),V0&&(An.color.set(V0.lsole),!Rs==(Yn!=="arena"))){let n=Ir.orScena.value;An.color.r*=n.x,An.color.g*=n.y,An.color.b*=n.z}}setInterval(()=>{De==="menu"&&o0(Yn)!==Rs?$a(Yn).catch(()=>{}):yv()},2e4);async function $a(n){let e=o0(n);an.free(n+e);let t=lg[n]?n:null,i=t?await zi.load(t,$n,e):null;Yn=t||"palestra",Rs=e,Zu.visible=!t,zi.group.visible=!!t,We.place(i,Yn,e),Qn.black=t==="fiume",An.position.set(...t==="arena"?[-5.5,9,-1]:t?[-1.6,10,-2.2]:[-3.5,9,-1]),An.color.set(t==="arena"?"#fff1dc":t?"#fff8ee":"#fff3e2"),An.intensity=t?1.75:2.3,$o.intensity=t?1.15:1.5,$o.color.set(t==="arena"?"#8ea8ff":t?"#fff0dc":"#ffdcae"),Ko.intensity=t?.95:1.25,i?.sole&&(An.position.set(i.sole[0]*10.5,i.sole[1]*10.5,i.sole[2]*10.5-3.6),An.color.set(i.lsole),An.intensity=i.isole,$o.color.set(i.lrim),$o.intensity=i.irim,Ko.intensity=i.ifill),V0=i?.sole?i:null,Wu=i?.floor==="sand",yv(),Qn.beach=i?.rete||null,It.sand=Wu?Yn==="cervia"?"mare":"brezza":null,Bt.environment=vv(Yn),Bt.environmentIntensity=t?1.1:1.25;{let r=i?.box;It.space=i?.eco===0?null:i?.eco||(r?[r[3]-r[0],r[4],r[5]-r[2],-r[2],t==="arena"]:null)}}Bt.environment=vv("palestra");Bt.environmentIntensity=1.25;var xv=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Nt=.105,Pe=new $e(new Wi(Nt,24,16),new At({color:"#e8a623",roughness:.46})),ku=null;async function wc(n="v200w"){if(n===ku)return;let e=await fetch(`./${n==="v200w"?"ball":n}.bin?v=54`).then(p=>{if(!p.ok)throw new Error("pallone");return p.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(p,m)=>new m(e.slice(r+i[p][0],r+i[p][0]+i[p][1])),s=async(p,m)=>{let v=new Xt(await createImageBitmap(new Blob([a(p,Uint8Array)],{type:"image/webp"})));return ur(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=fn),v.needsUpdate=!0,v},[o,l,c]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new ot;h.setAttribute("position",new tt(a("pos",Float32Array),3)),h.setAttribute("normal",new tt(a("nor",Float32Array),3)),h.setAttribute("uv",new tt(a("uv",Float32Array),2)),h.setIndex(new tt(a("idx",Uint16Array),1));let u=ku&&[Pe.geometry,Pe.material];ku=n,Pe.geometry=h,Pe.material=xv(new At({map:o,normalMap:l,roughnessMap:c,normalScale:n==="v200w"?new be(1.5,-1.5):new be(1,-1),roughness:1,envMapIntensity:1}));let d=new ot;d.setAttribute("position",new tt(a("gp",Float32Array),3)),d.setAttribute("color",new tt(a("gc",Float32Array),3)),d.setIndex(new tt(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let p of qu)p.geometry=d,p.material.map=null,p.material.color.set("#fff"),p.material.vertexColors=!0,p.material.roughness=.6,p.material.needsUpdate=!0;if(u){u[0].dispose();for(let p of["map","normalMap","roughnessMap"])u[1][p]?.dispose();u[1].dispose()}}Pe.castShadow=!0;Bt.add(Pe);var Br={v:0,dir:st(0,0,1)},$g=new Ne,E0=new Ne,Yg=new it;Pe.matrixAutoUpdate=!1;function _v(){if(Pe.updateMatrix(),Br.v>.004){Yg.setFromUnitVectors(st(0,0,1),Br.dir);let n=Br.v;E0.makeRotationFromQuaternion(Yg),$g.makeScale(1+n*.45,1+n*.45,1-n).premultiply(E0).multiply(E0.clone().invert());let e=Pe.position.clone();Pe.matrix.setPosition(0,0,0).premultiply($g).setPosition(e.x,e.y,e.z)}}var J2=new Wi(Nt,22,14),qu=Array.from({length:16},(n,e)=>{let t=new $e(J2,Pe.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,Bt.add(t),t}),Vu=st();function K2(n){let e=vr&&n>9.5&&De==="play"&&Dt<=0&&bi<=0;qu.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/qu.length;t.position.copy(Pe.position).addScaledVector(Vu,-r*Math.min(.046-.016*pa,at)),t.quaternion.copy(Pe.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*pa)*Math.min(1,(n-9.5)/3)})}var Tc=new $e(new $t(.5,.5),new vi({map:Rc(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));Tc.rotation.x=-Math.PI/2;Bt.add(Tc);var Ds=new xn;Ds.position.set(0,0,-Kn);Bt.add(Ds);var Et=null,vt=null,Us=new xn;Us.rotation.y=Math.PI;Bt.add(Us);async function Q2(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new ls,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=54").then(Nc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=fn,l.anisotropy=8;Et=new ec(Ds,t,bc),Ds.updateMatrixWorld(!0),vt=new ec(Us,t,bc,{lu:Is,lf:Xu,half:.18}),Us.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new At({map:r,roughness:.62}),"skin"),s(new At({map:a,roughness:.82,side:kt}),"cloth"),s(new At({map:a,roughness:.76,side:kt}),"cloth"),new At({color:"#ecebe6",roughness:.5}),new At({color:"#131c3c",roughness:.9})];o.forEach(xv),t.groups.forEach((l,c)=>{let h=new ot,u=l.count,d=(C,S)=>new tt(new Float32Array(i,l[C],u*S),S);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new tt(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new tt(new Uint32Array(i,l.idx,l.ni),1));let p=new ta(h,o[c]);p.bind(Et.skeleton,new Ne),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,Et.root.add(p);let m=new Uint8Array(i,l.si,u*4),v=l.ni?new Uint32Array(i,l.idx,l.ni):null,f=v?l.ni:u,g=[],y=C=>{let S=m[C*4];return S>=3&&S<=13};for(let C=0;C<f;C+=3){let S=v?v[C]:C,F=v?v[C+1]:C+1,_=v?v[C+2]:C+2;!y(S)&&!y(F)&&!y(_)&&g.push(S,F,_)}let x=h.clone();x.setIndex(g);let b=new ta(x,o[c]);b.bind(vt.skeleton,new Ne),b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,vt.root.add(b),b.material=o[c].clone(),b.material.colorWrite=b.material.depthWrite=!1})}var Ju=new xn;Bt.add(Ju);var Zg=st(0,1,0),e_=st(1,0,0),Is=.296,Xu=.258,Fu=new it,Qo=[];function t_(n){let i=.636-(Is+Xu),r=s=>s>=.636?s-i:s>=.334?Is+(s-.334)*Xu/(.636-.334):s*Is/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function n_(){let n=t_(await G1(new URL("./arm/",location.href).href)),e=Rc(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=ua()*i,o=r*(.25+ua()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+ua()*.7})`,t.lineWidth=1+ua()*3.2;let c=l*2.1-26,h=50+ua()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${ua()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(ua()*i,ua()*r,1,3)},!0);for(let t of[-1,1]){let i=new Wn,r=new Wn,a=new Wn;i.add(r),r.position.y=Is,r.add(a),a.position.y=Xu;let s={vmA:{value:new be},vmP:{value:new U(1,.5,1)},vmR:{value:new Je},vmE:{value:st()},vmS:{value:st()},vmC:{value:.72}},o=We.viewmodel(q1(n),s),l=new ta(W1(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,Ju.add(l),l.add(i);let c=H1(a),h=X1(n,t,i,r,a,l,c),u=i_(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,y])=>new be(y,g)),p=new as(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),b=m.getZ(g),C=Math.atan2(b,y),S=1+.03*Math.sin(5*C+x*38)*Lt(x,-.03,.12)+.018*Math.sin(9*C-x*60)*Lt(x,-.02,.1);m.setXYZ(g,y*S,x,b*S*.96)}p.computeVertexNormals();let v=We.viewmodel(new At({map:e,roughness:.82,side:kt}),s,!0),f=new $e(p,v);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),Qo.push({sign:t,meshes:[l,f],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,v],shoulder:st(),elbow:st(),wrist:st(),tip:st()})}We.rig=Qo}function Lt(n,e,t){return Qt.smoothstep(n,e,t)}function i_(n,e,t){let i=n.skeleton,r=i.bones.length,a=new Wn,s=[0,1,2].map(()=>new Wn);a.position.y=Is,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let _=0;_<4;_++)d.getComponent(f,_)===1&&d.setComponent(f,_,r+3);continue}let y=(g-Is)/.085,x=Lt(-y,0,1),b=Lt(y,0,1),C=0;for(;C<2&&g>m[C+1];)C++;let S=Lt(g,m[C],m[C+1]),F=[[0,x],[r,1-x-b],[v[C],b*(1-S)],[v[C+1],b*S]];d.setXYZW(f,...F.map(_=>_[0])),p.setXYZW(f,...F.map(_=>_[1]))}return n.bind(new Ar(l,c),new Ne),{mid:a,tw:s}}var Lc=new $e(new Wi(.115,20,14),new vi({colorWrite:!1,depthWrite:!1}));Lc.castShadow=!0;Lc.scale.set(.85,1.15,1);Bt.add(Lc);var vc=0,dr=st(),ci=n=>n.set(-n.x,n.y,-n.z);function r_(n,e){let t=new Un().setFromQuaternion(n.W[2],"YXZ");return ci(e.set(0,(.094-.034*vc)*bc,(.07+.034*vc)*bc).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var Es=st(),Go=st(),Ho=st(),zu=st(),Jg=st(),hc=st(),Ga=st(),ca=st(),uc=new it,Kg=new it,Qg=new Ne,C0=new it,Nu=new it,a_=st();function s_(){let n=vt.side.L.arm,e=vt.side.R.arm;for(let t of Qo){let i=t.sign<0?n:e;Ho.copy(i.shoulder),Es.copy(i.elbow),Go.copy(i.wrist),i.jolt&&(Es.y+=i.jolt*.55,Go.y+=i.jolt),ci(Ho),ci(Es),ci(Go),Ho.y+=li,Es.y+=li,Go.y+=li,t.shoulder.copy(Ho),t.elbow.copy(Es),t.wrist.copy(Go),t.tip.copy(i.wrist).addScaledVector(i.g,.15),ci(t.tip),t.tip.y+=li,Ga.copy(i.g),ca.copy(i.n).negate(),ci(Ga),ci(ca),ca.addScaledVector(Ga,-ca.dot(Ga)).normalize(),hc.crossVectors(Ga,ca),uc.setFromRotationMatrix(Qg.makeBasis(hc,Ga,ca)),zu.subVectors(Go,Es).normalize(),Jg.subVectors(Es,Ho).normalize(),Ga.copy(Zg).applyQuaternion(uc),Kg.setFromUnitVectors(Ga,zu).multiply(uc),t.arc.update(zu,uc),ca.copy(i.h),ci(ca);let r=(s,o)=>(hc.crossVectors(ca,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(Qg.makeBasis(hc,s,a_.crossVectors(hc,s))));r(Jg,C0),r(zu,Nu),t.clavicle.position.copy(Ho),t.clavicle.quaternion.copy(C0),t.hinge.quaternion.copy(C0).invert().multiply(Nu),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),Fu.copy(Nu).invert().multiply(Kg);let a=2*Math.atan2(Fu.y,Fu.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(Zg,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Nu).invert().multiply(uc);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(Fu.setFromAxisAngle(e_,-o*(c?1:.55))))}}}var tf=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],o_=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"me",act:"set",label:"ALZATI LA PALLA",T:1.42,min:1.22}],Ke=tf,_e=null,el=n=>{let e=Ke[n].who;do n=(n+1)%6;while(Ke[n].who!==e);return n},G0=1,H0=0,yc=.07,De="menu",Ye=0,at=0,He=1.5,Sn=st(),en=st(),gt=st(),bn=!1,Za=0,nf=0;var Ac=0,Ls=0,ui=0,l_=0,R0=0,L0=0,Dt=0,Tn=0,wn=0,On=0,Bn=0,bi=0,gc=0,W0=0,Ui=0,rf=0,xc=0,q0=0,Cs=9,af=st(),sf=st(),fr=null,hi=null,X0=0,rn={act:"set",t:9,id:"h0"},St={act:"dig",t:9,id:"m0"},Yo=()=>vt.mover,et=Dg();et.tre??=!0;var Qe=Du(et.sel),ji="drive",xr="drive",Pc=1,tl=1,pa=0,j0=0,Ps=null,Nr=null,Or=!1,Zt=st(0,-Mr,0),of=()=>wg(Qe.cat),c_=()=>Qt.lerp(1.3,.72,of()),$0=()=>Math.min(1,Qe.rally/45),h_=(n,e)=>e?(n==="set"?.2:.13)*Qt.lerp(1,.78,Math.max(of(),$0()*.7))*(1-.38*Math.min(1,Qe.rally/80)):(n==="set"?.078:.058)*c_()*(1-.28*$0()),Di=.415,nl=.5*Mr*Di*Di,ev=n=>Math.abs(n)<Di?nl*(1-(n/Di)**2):0,Mv=0,li=0,da=0,cn=null,Fi=null,zt=0,tv=(n,e,t)=>zt?Math.max(n.act==="spike"?ev(n.t):0,e==="spike"&&t<Di?ev(t):0):0,nv=(n,e,t,i)=>{if(!zt)return n;let r=t==="spike"?Lt(i,Di+.42,Di+.16)*Lt(i,Di-.1,Di+.1):0,a=e.act==="spike"?Lt(e.t,Di-.04,Di+.07)*Lt(e.t,Di+.42,Di+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},bv=()=>{if(zt<2||Pe.position.z>Ba)return!1;let n=ln.position,e=(Ba-n.z)/(Pe.position.z-n.z);return n.y+(Pe.position.y-n.y)*e<bs},Ku=()=>{let n=(Ba-Sn.z)/gt.z;return n>0&&n<He?{k:n,h:Sn.y+gt.y*n+.5*Zt.y*n*n-bs-Nt}:null},Zo=(n,e)=>h_(n,e)*(zt>1&&n==="dig"?1.35:1)*(_e?n==="dig"?_e.hard?.62:1:_e.q:1);function ju(n,e){let t=Ku();if(!t||!e&&t.h>=n)return;let i=n-t.h;Zt.y-=2*i/(t.k*(He-t.k)),gt.copy(en).sub(Sn).divideScalar(He).addScaledVector(Zt,-.5*He)}function Ic(n,e){n.act=e,n.t=0,n.id="c"+ ++X0,(!_e||n===St)&&d_(n===St?"me":"him")}var mr=(n,e)=>n+Math.random()*(e-n),En=Qt.clamp,u_={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},lf=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],Qu=lf[0],jn={me:[0,0],him:[0,0]},di=[0,0],Gu=9;function d_(n){let[e,t,i]=Qu[n],r=jn[n];if(!(n==="me"&&Gu<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=mr(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var Ya=()=>{let n=Math.max(3,Kn-wn-Bn);Et.faceT=Math.atan2(-On-Tn,n),vt.faceT=Math.atan2(-Tn-On,n)};function p_(n){Gu+=n;let e=De==="play"&&Ke[Ye].who==="me",t=De==="play"&&Ke[Ye].who==="him",i=1-Math.exp(-n*4.5);if(di[0]||di[1]){Gu=0;let[r,a,s]=Qu.me,o=jn.me;o[0]=En(o[0]-di[0]*2.1*n,-r,r),o[1]=En(o[1]+di[1]*2.1*n,a,s)}!e&&(St.t>(zt&&St.act==="spike"?.46:.28)||Gu<.1)&&(On+=(jn.me[0]-On)*i,Bn+=(jn.me[1]-Bn)*i),!t&&rn.t>(zt&&rn.act==="spike"?.46:.28)&&De==="play"&&(Tn+=(jn.him[0]-Tn)*i,wn+=(jn.him[1]-wn)*i),Ya()}function Bu(n,e,t,i){let[r,a,s]=u_[n];return[e+mr(-r,r)*i,t+mr(a,s)*i]}function Sv(n,e,t=1){Ye=n,at=0,bn=!1,Cn=null,cn=null;let i=Ke[n],r=Math.min(1,Za/18),a=.7+.3*r;He=Qt.lerp(i.T,i.min,r)*t,Sn.copy(e);let s=_e?.free;_e&&(_e.free=!1),s&&i.act==="dig"&&(He=1.45);let o=i.act==="dig"&&!s?i.who==="him"?ji:xr:null,l=o&&_i[o],c=o==="cut"?i.who==="him"?Pc:tl:0;if(i.who==="me"?(l&&(Bn=En(Bn+l.near,-1.6,1.7),On=En(On+c*.62,-2.2,2.2)),[On,Bn]=i.act==="dig"?Bu("dig",On,Bn,a):Bu(i.act,...jn.me,a),zt&&(i.act==="spike"?(Bn=mr(1.95,2.2),On*=.75):i.act==="set"&&(Bn+=.45)),Ya(),hi={act:i.act,p:vt.predict(i.act,On,Bn,Nt),r:Nt},en.copy(ci(hi.p.clone())),zt&&i.act==="spike"&&(en.y+=nl)):([Tn,wn]=i.act==="dig"?Bu("dig",Tn,wn,a):Bu(i.act,...jn.him,a),l&&(Tn=En(Tn+(c?c*.95:Ac*.55),-2.4,2.4),wn=En(wn+l.near,-1.8,1.8),Ac=0),zt&&(i.act==="spike"?(wn=mr(1.8,2.1),Tn*=.75):i.act==="set"&&(wn+=.45)),Ya(),en.copy(Et.predict(i.act,Tn,wn,Nt)),fr={act:i.act,p:en.clone(),r:Nt},en.z-=Kn,zt&&i.act==="spike"&&(en.y+=nl),Fi&&en.set(En(Tn+Fi.s*mr(1,1.5),-4.2,4.2),Nt,Math.min(-8.2,-Kn+wn-mr(.1,.9)))),o&&(He*=En(Math.hypot(en.x-Sn.x,en.z-Sn.z)/6.4,.85,1.3)*(i.who==="me"?Qt.lerp(1.12,.84,of())*(1-.1*$0()):1)/(l.speed||1)),o&&i.who==="him"&&H0&&(He=Math.hypot(en.x-Sn.x,en.z-Sn.z)/(H0*(l.speed||1))),l?.time&&(He=l.time*mr(.96,1.06)),_e&&o&&(He=Math.max(.4,He)),Zt.set(0,-Mr,0),l?(Zt.y*=1+l.dip,Zt.x=c*l.side,Xa=l.spin,fa.set(-Math.sign(Sn.z-en.z||1),0,0),c&&fa.set(fa.x*.55,-c*Math.sign(Sn.z-en.z||1),0).normalize()):fa.set(1,.2,0).normalize(),gt.copy(en).sub(Sn).divideScalar(He).addScaledVector(Zt,-.5*He),zt&&i.act==="dig"&&i.who==="me"&&(ju(.05),Qe.cat>1&&Math.random()<.05)){ju(-.02,!0);let h=Ku();h&&(cn={k:h.k,kind:"tape",his:!0})}rf=Ui,Ui=Math.round(gt.length()*3.6),i.who==="me"&&o&&!l.time&&qt.rush(He),!_e&&i.who==="him"&&i.act==="spike"&&(xr=Tg(un[Qe.cat].pool),tl=Math.random()<.5?-1:1),ze.cue(i.who==="me"?i.label:"",i.who==="me"&&l&&xr!=="drive"&&Qe.cat<4&&zt<2?_i[xr].name:"")}function iv(n){let e=He-at+(Dt>0?Dt:0),t=Ye;for(;Ke[t].who!==n;)t=(t+1)%6,e+=Qt.lerp(Ke[t].T,Ke[t].min,Math.min(1,Za/18));return[Ke[t].act,e]}function cf(n,e,t){if(n!=="set"){Sv((Ye+1)%6,Pe.position.clone(),t),Br.v=n==="spike"?.24:.13,Br.dir.copy(gt).normalize();return}Dt=yc,G0=t,af.copy(Pe.position),sf.copy(Pe.position).add(st(0,.085,e==="me"?-.045:.045))}function wv(n,e){return e.copy(Sn).addScaledVector(gt,n).addScaledVector(Zt,.5*n*n)}function f_(){zt=et.mode,Qn.mode=zt,Qu=lf[zt?1:0],vt.run=Et.run=zt>0,Fi=cn=null,Za=0,Qe=Du(et.sel,zt,Yn),ze.play(Qe),jn.me=[0,zt?-.4:0],jn.him=[0,zt?-.4:0],On=Bn=0,De="dead",ui=.45,Tv()}var gr=st();function Tv(){if(_e){S_();return}Ye=5,at=0,He=1,Dt=0,bn=!1,[Tn,wn]=jn.him,Ya(),fr={act:"set",p:Et.predict("set",Tn,wn,Nt),r:Nt},gr.copy(fr.p),gr.z-=Kn,Et.mover.cut(rn.act,rn.t,"set",1),ze.cue("")}var m_=.8,Cn=null,Ec=!1,qa=0,Wa=0,hf=()=>{if(De==="play"&&Ke[Ye].who==="me"&&Ke[Ye].act!=="spike"){df(.5);return}Ec=!0,qa=0},ga=()=>{Ec=!1,qa=0};function uf(){if(!Ec)return;let n=qa;if(ga(),Ke[Ye].act==="spike"){let e=k_();df(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function df(n=.65,e="drive",t=1){if(De!=="play"||bn||Cn||Dt>0)return;let i=Ke[Ye];if(i.who!=="me")return;let r=at-He;if(r<-.45)return;let a=Math.abs(r)<=Zo(i.act,1);if(ji=e,Pc=t,!a){bn=!0,ze.miss(r<0?"Troppo presto":"Troppo tardi"),qt.swing(),gt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),Sn.copy(Pe.position),pf();return}if(r<-.01){Cn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}Av(n,r)}function Av(n,e){let t=Ke[Ye],i=Math.abs(e),r=Zo(t.act,0),a=i<=r,s=a?"#":i<=r+(Zo(t.act,1)-r)*.6?"+":"-",o=F_(),l=_i[ji];bn=!0,Cn=null,l_=a?1:0,_e?(mf(),_e.q={"#":1,"+":.88,"-":.74}[s]):Za++,hi={act:t.act,p:ci(Pe.position.clone()),r:Nt},hi.p.y-=li,Ic(St,t.act),Yo().cut(St.act,0,Ke[el(Ye)].act,2),Yo().off.fill(0,19),t.act!=="spike"&&Yo().off.fill(0,9),_c=1,vt.snap=!0,Ps=t.act==="spike"?ji:null,qt.hit(Ps==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?En(Ui/60,.3,1):Ps==="tip"?.3:Ps==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let c=i<=r*.42;if(Fi=zt&&t.act==="spike"&&a&&(["drive","topspin"].includes(ji)&&n>=.9&&c||ji==="cut"&&n>=.6&&c||l.time&&Qe.fast&&["drive","topspin"].includes(Qe.last.at(-2)))?{s:ji==="cut"?U_():Math.random()<.5?-1:1}:null,_e&&(_e.kill=!!Fi,Fi=null),cf(t.act,"me",t.act==="spike"?(H0=Qt.lerp(8.2,18.2,n)*(a?1:.93),1):Qt.lerp(.84,1.26,n)),zt&&t.act==="spike"){let d=Ku();if(d){let p=Mv=d.h+(a?.12:-.04-.24*En((i-r)/(Zo(t.act,1)-r),0,1));p<-.13&&!Fi?cn={k:d.k,kind:"net"}:p<0&&!Fi?(ju(-.02,!0),cn={k:d.k,kind:"tape"}):ju(.03)}}if(t.act==="spike"){let d=l.time?0:n;av(l.time?.16:Qt.lerp(.32,1.15,d)*(a?1:.8),"spike",Lt(d,.22,1)*(a?1:.85))}else t.act==="dig"?av((a?1:.78)*Qt.lerp(.6,1.05,n)*En(o/42,.8,1.15),"dig",.8*Lt(o,38,64)):(mn.y.v+=.22,mn.pitch.v+=.35);if(_e&&(t.act==="set"?Fs({k:"c"}):Lv(t.act)),cn?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(_e){Qe.tot[h][s]++,t.act==="spike"&&(Qe.top=Math.max(Qe.top,Ui)),a?qt.note(Math.min(5,Qe.hash++)):Qe.hash=0,ze.tap(Qe,{skill:h,grade:s,clean:c,shot:ji,kmh:t.act==="spike"?Ui:t.act==="dig"?o:0,early:e<0});return}let u=Eg(Qe,{skill:h,grade:s,clean:c,shot:ji,p:n,kmh:Ui,caught:o,his:xr});nf=Qe.pts,a&&qt.note(Qe.hash-1),u.zoneOn&&(It.zone=!0,j0=0),u.zoneOff&&(It.zone=!1),ze.touch(Qe,u,{skill:h,grade:s,clean:c,shot:ji,kmh:t.act==="spike"?Ui:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var Hu=[{x:0,v:0},{x:0,v:0}],ha=new be,rv=st(),Y0=st(),P0=st(),Ev=st(),Cv=0,Ha=0,Rv=!1,Z0=9;function av(n,e,t=0){let i=e==="spike";bi=(i?.085:.075)*n,xc=(i?.2:.17)*n,W0=(i?1.75:1.35)*n,gc=(i?1.9:1.1)*n,q0=(i?1:.8)*n,Cs=0,Y0.copy(Pe.position),Ev.copy(gt),Z0=0,Rv=i,Ha=t,Cv=i?t**2.4:.45*t**2,Br.v=(i?.4:.34)*n,i?(mn.pitch.v-=6.4*n,mn.roll.v+=3.2*n,mn.yaw.v+=2.9*n,mn.y.v-=1.3*n,mn.z.v-=1.8*n,Hu[1].v+=5*n):(mn.y.v-=2.9*n,mn.pitch.v-=4.2*n,mn.roll.v+=mr(-1.6,1.6),mn.z.v+=2.1*n,Hu[0].v-=6.5*n,Hu[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function pf(n){if(_e){b_(n||{spike:"A",set:"E",dig:"D"}[Ke[Ye].act]);return}Fi=cn=null,De="dead",ui=-.75,Dt=0,Za=0,Zt.set(0,-Mr,0),It.zone=!1;let e=Rg(Qe,n||{spike:"A",set:"E",dig:"D"}[Ke[Ye].act]);ze.cue(""),ze.ground(Qe),e||(ff=!0)}function g_(){Fi=null,De="dead",ui=-.95,Dt=0,gt.addScaledVector(Zt,at),gt.y=-gt.y*.55,gt.x*=.7,gt.z*=.7,Zt.set(0,-Mr,0),qt.bounce(1),qt.crowd(1);let n=Cg(Qe);nf=Qe.pts,ze.cue(""),ze.point(Qe,n)}function v_(){let n=cn;if(cn=null,wv(n.k,Pe.position),_e&&n.kind==="net"&&Ke[(Ye+5)%6].who==="him"){gt.set(gt.x*.1,-.4,-.55),Pe.position.z=Ba-Nt*1.1,Pe.position.y=Math.min(Pe.position.y,bs-.12),Qn.hit(Pe.position,.34),qt.net(1),De="dead",ui=-99,Zt.set(0,-Mr,0);return}if(n.kind==="net"){gt.set(gt.x*.1,-.4,(Pe.position.z>Ba,1*.55)),Pe.position.z=Ba+Nt*1.1,Pe.position.y=Math.min(Pe.position.y,bs-.12),Qn.hit(Pe.position,.34),qt.net(1),ze.miss("In rete"),pf("A");return}Qn.hit(Pe.position,.13),qt.net(.45),ze.tape(),Sn.copy(Pe.position),Sn.y=Math.max(Sn.y,bs+Nt),at=0,He=n.d||mr(.72,.86),_e&&Ke[Ye].who==="him"&&gf(He+_e.w.rtt),Zt.set(0,-Mr,0),gt.copy(en).sub(Sn).divideScalar(He).addScaledVector(Zt,-.5*He),Xa*=.3,Ui=Math.round(gt.length()*3.6)}var ff=!1,Yi=()=>performance.now()/1e3,zr=n=>Math.round(n*1e3)/1e3,kn=null,kr=null,Cc=!1,il=!1,dc=null,I0=!1,Fs=n=>kn?.tx({n:_e?.n,...n}),sv=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),Ai=()=>{let n=kr?.seat||0;return[sv(kr?.names[n])||"Tu",sv(kr?.names[1-n])||"Avversario"]},Ou=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),y_=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&Ou(n.a,2,3)&&Ou(n.c,3,900)&&Ou(n.e,4,60)&&Ou(n.w,2,3)&&(!n.shot||Object.hasOwn(_i,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),mf=()=>{Qe.rally++,Qe.bestRally=Math.max(Qe.bestRally,Qe.rally),Za=Qe.rally/2};function Lv(n){let e=Ke[Ye],t=e.who==="me",i=t?[On,Bn]:[Tn,wn],r=Math.max(0,xc),a=t?Math.max(0,bi)*.97+.68*(r>.17?r-.085:r*r/.34):0;cn?.kind==="tape"&&(cn.d=mr(.72,.86)),Fs({k:"h",act:n,i:(Ye+3)%6,d:zr(He),l:zr(a),a:i.map(zr),c:[-Zt.x,Zt.y,-Zt.z].map(zr),e:[zr(Xa),-zr(fa.x),zr(fa.y),-zr(fa.z)],shot:n==="spike"?ji:0,cut:-Pc,w:jn.me.map(zr),net:cn?{k:zr(cn.k),kind:cn.kind,d:cn.d}:0,hard:n==="spike"&&_e.kill?1:0}),t||gf(He+_e.w.rtt)}function x_(n,e){let t=He-at;_e.rx.length&&!_e.visto&&(_e.visto=!0,_e.media+=(En(Yi()-_e.nom,-.04,.16)-_e.media)*.3,_e.due=Math.min(_e.due,Yi()+Math.max(.03,t/1.5)));let i=_e.due-Yi();return bi>0?at+e:i<=n?Math.min(He,at+n*1.7):Math.min(He,at+En(t*n/i,e*.4,n*1.7))}function gf(n){_e.nom=Yi()+n,_e.due=_e.nom+En(_e.media+.02,0,.13),_e.visto=!1,_e.asked=0}function ov(n,e){De="play",mf(),Ic(rn,n),Et.mover.cut(n,0,Ke[el(Ye)].act,2),Nr=n==="spike"?e:null,qt.hit(Nr==="tip"?"set":n,Nr==="roll"?.45:Nr==="cut"?.75:.92,!1)}function __(n){Ye=n.i,at=0,bn=!1,Cn=null,Dt=0,_e.hard=!!n.hard,Ke[Ye].act==="dig"&&(_e.q=1);let e=Ke[Ye];He=n.d,Sn.copy(Pe.position),[jn.him[0],jn.him[1]]=n.w,n.shot&&(xr=n.shot,tl=n.cut),e.who==="me"?([On,Bn]=n.a,Ya(),hi={act:e.act,p:vt.predict(e.act,On,Bn,Nt),r:Nt},en.copy(ci(hi.p.clone()))):([Tn,wn]=n.a,Ya(),en.copy(Et.predict(e.act,Tn,wn,Nt)),fr={act:e.act,p:en.clone(),r:Nt},en.z-=Kn,gf(n.d+n.l)),zt&&e.act==="spike"&&(en.y+=nl),Zt.set(...n.c),Xa=n.e[0],fa.set(n.e[1],n.e[2],n.e[3]),gt.copy(en).sub(Sn).divideScalar(He).addScaledVector(Zt,-.5*He),cn=n.net||null,rf=Ui,Ui=Math.round(gt.length()*3.6);let t=e.act==="dig"&&n.shot&&_i[n.shot];e.who==="me"&&t&&!t.time&&qt.rush(He),n.act!=="set"&&(Br.v=n.act==="spike"?.24:.13,Br.dir.copy(gt).normalize()),ze.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&zt<2?t.name:"")}function M_(){for(;;){let n=_e.rx[0];if(!n)return;if(n.n!==_e.n){_e.rx.shift();continue}let e=De==="play"?Ke[Ye].who==="him"&&Dt<=0&&at>=He-1e-4:De==="dead"&&ui>=.45&&_e.serve!==_e.seat&&at>=He-.02;if(n.k==="c"){if(!e)return;_e.rx.shift(),ov("set"),Dt=yc,af.copy(Pe.position),sf.copy(Pe.position).add(st(0,.085,.045))}else{if(n.act==="set"){if(!(De==="play"&&Dt>0&&Dt<=.001))return}else{if(!e)return;ov(n.act,n.shot)}_e.rx.shift(),__(n)}}}function b_(n){De="dead",ui=-99,Dt=0,cn=null,Cn=null,Zt.set(0,-Mr,0),Qe.tot[n]["="]++,Qe.hash=0,ga(),Fs({k:"f",why:n}),ze.cue("")}function S_(){let n=_e.serve===_e.seat;Ye=_e.tre?n?0:3:n?2:5,at=0,He=1,Dt=0,bn=!0,cn=Cn=null,_e.free=!0,_e.asked=0,_e.hard=!1,_e.q=1,Qe.rally=0,Za=0,n?([On,Bn]=jn.me,Ya(),hi={act:"set",p:vt.predict("set",On,Bn,Nt),r:Nt},gr.copy(ci(hi.p.clone())),Yo().cut(St.act,St.t,"set",1)):([Tn,wn]=jn.him,Ya(),fr={act:"set",p:Et.predict("set",Tn,wn,Nt),r:Nt},gr.copy(fr.p),gr.z-=Kn,Et.mover.cut(rn.act,rn.t,"set",1)),ze.cue("")}function w_(){De="play",Pe.position.copy(gr),Xa=2,mf(),hi.p=ci(Pe.position.clone()),Ic(St,"set"),Yo().cut("set",0,Ke[el(Ye)].act,2),Ps=null,_c=1,qt.hit("set",.5,!0),Fs({k:"c"}),cf("set","me",1)}function J0(n){ze.contro(null),De="dead",ui=-1e9,Dt=0,cn=Cn=null,_e.rx.length=0,ga(),ze.cue(""),ze.clear(),ze.hold(n)}function Pv(n){_e.n=n.n,_e.serve=n.serve,_e.score=n.score,_e.rx.length=0,_e.over=!1,De="dead",ui=-1.25,gt.set(0,0,0),Zt.set(0,-Mr,0),Dt=0,cn=Cn=Fi=null,ga(),ze.hold(""),ze.score(_e),ze.say("+",n.serve===_e.seat?"Batti tu":`Batte ${Ai()[1]}`,n.score[0]+n.score[1]?"":"Si va a 7, con due di scarto",1.9)}function T_(n){let e=kr.cfg;zt=e.mode,Qn.mode=zt,Qu=lf[zt?1:0],vt.run=Et.run=zt>0,Ke=e.tre?o_:tf,_e={w:kn,tre:e.tre,seat:kr.seat,rx:[],q:1,hard:!1,free:!1,due:0,nom:0,media:.02,visto:!1,cfg:e,his:null},kn.active=!0,Qe=Du(3,zt,Yn),Qe.vs=!0,ko(),It.live=!0,It.vol=et.vol/100,It.zone=!1,Or=!1,vt.onStep=xf,Et.onStep=(t,i)=>qt.step(i,!1),document.activeElement?.blur(),jn.me=[0,zt?-.4:0],jn.him=[0,zt?-.4:0],On=Bn=Tn=wn=0,Pe.position.set(0,Nt,-Kn/2-.4),ze.duel(null),ze.titolo(""),(document.hidden||!document.hasFocus())&&ze.notifica(`${Ai()[1]} ha accettato`,"La partita sta per cominciare."),ze.play(Qe),Pv(n),ui=-2.95,ze.clear(),ze.contro(Ai(),e,t=>{qt.note(t?4:9,t?.11:.14),t||ze.say("+",n.serve===_e?.seat?"Batti tu":`Batte ${Ai()[1]}`,"Si va a 7, con due di scarto",1.6)})}function A_(n){let e=n.to===_e.seat;_e.n=n.n,_e.serve=n.serve,_e.score=n.score,_e.rx.length=0,De==="play"&&(gt.addScaledVector(Zt,at),Zt.set(0,-Mr,0)),De="dead",ui=n.win?-1.9:-1.35,Dt=0,cn=Cn=null,ga(),_e.over=n.win,n.win&&Fs({k:"s",tot:Qe.tot,top:Qe.top,best:Qe.bestRally}),ze.cue(""),ze.score(_e);let t={A:"in attacco",E:"in alzata",D:"in difesa"}[n.why]||"";ze.say(e?"#":"=",e?"Punto tuo!":"Punto suo",`${e?`${Ai()[1]} sbaglia`:"Errore"} ${t}`,1.7)}function Iv(){De="over",It.zone=!1,It.live=!1,kn.active=!1,ze.endVs({score:_e.score,seat:_e.seat,names:Ai(),mine:{tot:Qe.tot,top:Qe.top},his:_e.his,best:Qe.bestRally,cfg:_e.cfg,resa:_e.resa,fluido:kv(),solo:et.fluido}),ze.hold(""),!_e.resa&&_e.score[_e.seat]>_e.score[1-_e.seat]&&qt.fanfare()}async function Dv(n){if(n.place!==Yn&&await $a(n.place),await wc(n.ball),zt=n.mode,Qn.mode=n.mode,De==="menu"||De==="over"){let e=Qn.mode;ja(1/60),bf(),yr(1/60),Qn.mode=e}}async function vf(){if(I0=!0,!dc){for(;I0;){I0=!1,dc=Dv(kr.cfg);try{await dc}catch(n){console.error(n),ze.duelNote("La sala non si carica, riprova"),dc=null;return}dc=null}kn&&il&&!document.hidden&&kn.tx({k:"ok"})}}function E_(n){if(n.k==="room"){let e=1-n.seat,t=kr,i=n.on[e],r=i&&n.ready[e];kr=n,!_e&&!Cc&&n.phase==="lobby"&&(r&&!t?.ready[e]?lv(1):i&&!t?.on[e]?lv(0):!i&&t?.on[e]&&ze.titolo("")),ze.duelRoom(n,Ai(),Cc),_e&&De==="over"&&ze.rematch(n,Ai()),il&&!n.ready[n.seat]&&(n.phase!=="end"||_e?.bis)&&vf();return}if(n.k==="go"){if(!kr)return;!_e||_e.over||De==="over"?T_(n):Pv(n);return}if(n.k==="no"){let e={vuota:"Questo invito \xE8 scaduto: chiedine uno nuovo",piena:"La sfida \xE8 gi\xE0 iniziata con un altro giocatore",doppia:"La sfida \xE8 aperta in un'altra scheda"}[n.why];kn=null,_e&&yf(),ze.duel({guest:!0,dead:e});return}if(n.k==="bye"){_e&&De==="over"&&ze.rematch(null,Ai());return}if(!_e){n.k==="giu"&&ze.duelNote("Non riesco a collegarmi, riprovo\u2026");return}n.k==="giu"?De!=="over"&&J0("Linea caduta, mi ricollego"):n.k==="wait"?De!=="over"&&J0(n.who===_e.seat?"Riprendo la partita":n.off?`${Ai()[1]} si \xE8 scollegato, aspetto che torni`:`${Ai()[1]} ha messo in pausa`):n.k==="c"||n.k==="h"?y_(n)&&_e.rx.length<12?_e.rx.push(n):window.SCARTO=n:n.k==="p"?A_(n):n.k==="via"?(De!=="over"&&(_e.resa=!0,Iv()),ze.rematch(null,Ai())):n.k==="s"&&(_e.his=n,De==="over"&&ze.hisStats(n))}function lv(n){let e=Ai()[1]==="Avversario"?"Il tuo avversario":Ai()[1],t=n?`${e} ha accettato`:`${e} \xE8 arrivato`;(n?[5,7,9]:[3,5]).forEach((i,r)=>setTimeout(()=>qt.note(i,.13),r*130));try{navigator.vibrate?.(n?[60,60,60,60,140]:[60])}catch{}ze.titolo(t),(document.hidden||!document.hasFocus())&&ze.notifica(t,n?"Torna sul gioco: si comincia appena rientri.":"Sta per accettare la sfida.")}function C_(){document.hidden?(kn.tx({k:"away"}),_e&&De!=="over"&&J0("")):(kn.nudge(),_e&&(It.live=De!=="over"),il&&(De!=="over"||_e?.bis)&&vf())}function R_({code:n,guest:e,name:t,tre:i}){Cc=!!e,il=!e;let r=n||Hg();return kn?.close(),kn=Xg(r,()=>({n:et.nome||"",host:!Cc,cfg:{mode:et.mode,tre:et.tre,place:et.place,ball:et.ball}}),E_),qg(r)}function L_(){ko(),il=!0,kn?.tx({k:"nome",n:et.nome||""}),vf()}function P_(){la(et),kn&&!Cc&&!_e&&kn.tx({k:"cfg",cfg:{mode:et.mode,tre:et.tre,place:et.place,ball:et.ball}})}function I_(){_e&&(_e.bis=!0,kn?.tx({k:"ok"}))}async function yf(){let n=_e;kn?.bye(),kn=kr=null,il=!1,_e=null,ze.contro(null),ze.titolo(""),Ke=tf,location.hash.startsWith("#sfida")&&history.replaceState(null,"",location.pathname+location.search),ze.hold(""),ze.duel(null),(n||Yn!==et.place||ku!==et.ball||Qn.mode!==et.mode)&&(De="menu",It.live=!1,ga(),_f(),Dc(),ze.menu(!1),li=da=0,await Dv(et).catch(()=>{}))}function D_(){ff=!1,De="over",It.zone=!1,It.live=!1;let n=Ug(et,Qe);ze.end(Qe,n),n.promo&&qt.fanfare()}var U_=()=>Pc,F_=()=>Ke[Ye].act==="dig"?Ui:rf;function cv(){let n=Ke[Ye];Ic(rn,n.act),Et.mover.cut(n.act,0,Ke[el(Ye)].act,2),Nr=n.act==="spike"?xr:null,qt.hit(Nr==="tip"?"set":n.act,Nr==="roll"?.45:Nr==="cut"?.75:.92,!1),cf(n.act,"him")}var pc=st();function z_(n){let e=Ke[Ye],t=De==="play"&&e.who==="me"&&!bn&&!Cn&&Dt<=0&&He-at<.8&&!bv();t&&(We.toScreen(en,pc),ze.at(pc.x,pc.y)),ze.marker(t?{x:pc.x,y:pc.y,left:He-at,win:Zo(e.act,0)}:null,n)}var N_=()=>De!=="play",fc=st(0,-9,0),hv=st(),uv=st(),D0=0,U0=st(),fa=st(1,.2,0).normalize(),mc=st(),Xa=3,F0=0,_c=0,z0=0,Wo=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),mn={y:Wo(4.2,.72),pitch:Wo(4.6,.7),roll:Wo(4,.72),yaw:Wo(4.4,.72),x:Wo(3.6,.8),z:Wo(3.4,.75)},Ii=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function xf(n,e){mn.y.v-=.14*e,mn.pitch.v-=.05*e,mn.roll.v+=n*.06*e,qt.step(e,!0)}var qo=(n,e,t,i)=>Math.sin(Ls*n*.09+i)*.6+Math.sin(Ls*e*.09+i*2.1)*.4;function B_(n,e,t,i){let r=De==="play"&&Ke[Ye].who==="me"&&t==="spike"&&!bn&&Dt<=0;Ec&&r&&!Cn&&(qa=Math.min(1,qa+e/m_));let a=r&&(Ec||Cn)?Lt(Cn?Cn.p:qa,0,1):0;Wa+=(a-Wa)*(1-Math.exp(-e*(a>Wa?14:9)));let s=Wa*(1-Lt(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function dv(n,e,t,i){let r=Lt(e,.4,.85)*Lt(t,.35,.95),a=i?1:.4,s=Math.sin(Ls*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(Ls*1.9+i),n[1]+=r*(3+.7*a*Math.sin(Ls*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(Ls*1.9+i+.5),n}function pv(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=Lt(t.t,0,.07)*(1-Lt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function O_(n,e,t){if(e!=="spike"||!_i[xr].time||t>.6)return n;let i=Lt(.6-t,0,.28)*(xr==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var fv=(n,e,t)=>n+Qt.clamp(e-n,-9*t,14*t);function ja(n){let e=n;bi>0?(bi-=n,e=n*.03):xc>0&&(xc-=n,e=n*Qt.lerp(1,.32,En(xc/.17,0,1)));let t=(_,L)=>_&&L<.34?_==="tip"?.45:_==="roll"?.72:1:1;_e&&M_(),Ls+=e,rn.t+=e*t(Nr,rn.t),St.t+=e*t(Ps,St.t);{let _=Qe.zone&&De==="play"?1:0;pa+=(_-pa)*(1-Math.exp(-n*(_?2.2:5))),pa<.002&&(pa=0),Sc.zone=zi.zone=We.zone=pa,_&&(j0-=n)<=0&&(j0=1.05,qt.heart())}if(De==="play"&&Dt>0){Dt-=e;let _=1-Math.max(0,Dt)/yc;Pe.position.lerpVectors(af,sf,_*_),Pe.position.y-=Math.sin(Math.min(1,_*2)*Math.PI)*.018,Dt<=0&&_e&&Ke[Ye].who==="him"?Dt=5e-4:Dt<=0&&(Xa=.8,Sv((Ye+1)%6,Pe.position.clone(),G0),G0=1,_e&&Lv("set"))}else if(De==="play"){let _=Ke[Ye],L=_e&&_.who==="him";L?at=x_(n,e):at+=e*(Cn?Cn.rate:1);let k=(_.act==="dig"?.045:.12)/Math.hypot(gt.x+Zt.x*He,gt.y+Zt.y*He,gt.z);wv(L&&at>=He?He+k*(1-Math.exp(-Math.max(0,Yi()-_e.due)/k)):at<=He?at:_.who==="me"?He+k*(1-Math.exp((He-at)/k)):He,U0),Pe.position.copy(U0),cn&&at>=cn.k?v_():(_.who==="me"&&!bn&&at>He&&(hi.p.copy(ci(U0.clone())),hi.p.y-=li),Cn&&at>=He?(at=He,Pe.position.copy(en),Av(Cn.p,Cn.err)):L?Yi()-Math.max(_e.due,_e.asked||0)>3.5&&(_e.asked=Yi(),Fs({k:"x"})):_.who==="him"&&at>=He?(Pe.position.copy(en),Fi?g_():cv()):_.who==="me"&&!bn&&at>He+Zo(_.act,1)&&(bn=!0,Ic(St,_.act),St.t=at-He,ze.miss("Non l'hai toccata"),qt.swing(),Sn.copy(Pe.position),gt.addScaledVector(Zt,at),at=0,pf()))}else if(De==="dead")if(ui+=e,ui<.45&&ui-e<=.45)gt.y-=Mr*e,Pe.position.addScaledVector(gt,e),Pe.position.y<Nt&&(Pe.position.y=Nt,gt.y<-.6&&qt.bounce(Math.min(1,-gt.y/6)),Wu?(gt.y*=-.16,gt.x*=.35,gt.z*=.35):(gt.y*=-.62,gt.x*=.8,gt.z*=.8));else{if(_e?.over){Iv();return}if(ff){D_();return}ui-e<.45&&(ze.clear(),Tv()),at+=e;let _=Math.min(1,at/He),L=_<.35?0:(_-.35)/.65;Pe.position.set(gr.x,gr.y,gr.z);let k=1.08;_<.35?Pe.position.y=k:Pe.position.y=k+(gr.y-k)*L+4*.55*L*(1-L);let N=_e&&_e.serve===_e.seat;Pe.position.z+=(N?-.1:.1)*(1-L),_e?_>=1&&N?w_():at>He+4&&Yi()-(_e.asked||0)>4&&(_e.asked=Yi(),Fs({k:"x"})):_>=1&&(De="play",Pe.position.copy(gr),Xa=2,cv())}else De==="menu"&&Pe.position.set(0,1.05,-Kn+.32);Pe.rotateOnWorldAxis(fa,e*Xa),Br.v*=Math.exp(-e*26),_v(),Vu.copy(gt),De==="play"&&Vu.addScaledVector(Zt,at),K2(Vu.length()),Tc.position.set(Pe.position.x,.006,Pe.position.z),Tc.material.opacity=vr?0:Qt.clamp(1-Pe.position.y/4,.15,1),Qn.update(e),zi.tick(e),p_(e);let i="set",r=9,a="spike",s=9;if(De==="play"){if([i,r]=iv("him"),[a,s]=iv("me"),Ke[Ye].who==="me"&&bn&&Dt>0)s=9;else if(Ke[Ye].who==="me"&&!bn){let _=a==="spike"?.035:.012;s<_&&(s=_*Math.exp((s-_)/_*.5))}}else De==="dead"&&ui>=.45&&(_e&&_e.serve===_e.seat?(a="set",s=Math.max(.001,He-at)):r=Math.max(.001,He-at));if(De==="play"&&Dt>0)if(Ke[Ye].who==="him"){let _=el(Ye);i=Ke[_].act,r=9}else a=Ke[el(Ye)].act,s=9;Et.feet(e,rn.act,rn.t,rn.id,i,r,"n"+X0+i+(De==="dead"),Tn,wn);{let _=tv(rn,i,r),L=tv(St,a,s);li>.05&&L<=.05&&xf(1,1.5),da>.05&&_<=.05&&qt.step(1,!1),da=_,li=L,Ds.position.y=da,Us.position.y=li,Et.air=Lt(da,.02,nl*.75),vt.air=Lt(li,.02,nl*.75)}mc.copy(Pe.position),mc.z+=Kn,mc.y-=da;let o=Math.max(fr&&i===fr.act&&r<9?s0(i,0,r):0,rn.act&&rn.t<.2?1-Lt(rn.t,rn.act==="set"?yc:0,rn.act==="set"?.18:.11):0);F0=fv(F0,o,e);let l=fr?{...fr,p:rn.t<.2&&Dt>0&&Ke[Ye].who==="him"?mc:fr.p}:null;Et.pose(nv(pv(O_(dv(Et.mover.update(e,rn.act,rn.t,i,r),rn.t,r,1.3),i,r),Nr,rn,tl),rn,i,r),e,mc,l,F0);let c=Math.max(hi&&a===hi.act&&(!bn||De==="dead"&&_e&&ui>=.45)&&s<9?s0(a,0,s):0,St.t<.2?1-Lt(St.t,St.act==="set"?yc:0,St.act==="set"?.2:.11):0);_c=fv(_c,c,e),vt.feet(e,St.act,St.t,St.id,a,s,"m"+X0+a+(De==="dead"),On,Bn);let h=dv(Yo().update(e,St.act,St.t,a,s),St.t,s,0),u=ci(Pe.position.clone());u.y-=li,B_(h,e,a,s),pv(h,Ps,St,Pc),nv(h,St,a,s),vt.pose(h,e,u,hi?{...hi,p:Dt>0&&Ke[Ye].who==="me"?u:hi.p}:null,_c);for(let[_,L]of[[0,"L"],[1,"R"]]){let k=Hu[_],N=n/4;for(let H=0;H<4;H++)k.v+=(-7100*k.x-58*k.v)*N*(bi>0?.12:1),k.x+=k.v*N*(bi>0?.12:1);vt.side[L].arm.jolt=k.x}s_(),r_(vt,dr),dr.y+=li,Lc.position.set(dr.x,dr.y+.02,dr.z+.17);for(let _ in mn){let L=mn[_],k=4,N=e/k;for(let H=0;H<k;H++)L.v+=(-L.k*L.x-L.c*L.v)*N,L.x+=L.v*N}let d=Pe.position.x-dr.x,p=Pe.position.y-dr.y,m=Math.max(.8,dr.z-Pe.position.z),v=De==="play"&&Ke[Ye].who==="me",f=v&&Ke[Ye].act==="dig"&&!bn?Lt(-(He-at),-.45,-.12):St.act==="dig"&&St.t<.5?1-Lt(St.t,.25,.5):0,g=De==="menu"?-.03:En(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let y=v&&St.act==="set"&&Dt>0||v&&Ke[Ye].act==="set"&&!bn?Lt(-(He-at),-.65,-.15):St.act==="set"&&St.t<.3?1-Lt(St.t,.1,.3):0;g+=(.16-g)*y;{let _=_e?.tre&&v&&!bn&&Ke[(Ye+5)%6].who==="me"&&Dt<=0?Lt(He-at,.1,.34):0;z0+=(_-z0)*(1-Math.exp(-e*9)),g+=(En(Math.atan2(p,m)*.62,-.1,.62)-g)*z0}vc+=(f-vc)*(1-Math.exp(-e*9)),We.back=.4-.33*vc-.12*y,R0+=(g-R0)*(1-Math.exp(-e*8)),L0+=(En((-Math.atan2(d,m)-vt.face)*(v&&Ke[Ye].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-L0)*(1-Math.exp(-e*8));let x=Lt(vt.hip.distanceTo(hv)/Math.max(e,.001),.6,2.2);hv.copy(vt.hip),D0+=(x-D0)*(1-Math.exp(-e*7));let b=Ii*(9e-4+.0016*D0),C=new Un().setFromQuaternion(vt.W[2],"YXZ");{let _=Math.max(1-Lt(St.t,.2,.45),v&&!bn?Lt(-(He-at),-.4,-.15):0),L=fc.distanceTo(dr)>.6;fc.lerp(dr,L?1:1-Math.exp(-e*Qt.lerp(11,60,_)))}ln.position.set(fc.x+mn.x.x*Ii+qo(17,29,43,1)*b*.8,fc.y+mn.y.x*Ii+qo(19,31,47,2)*b*.9,fc.z+mn.z.x*Ii+qo(15,27,41,3)*b*.6),ln.rotation.set(R0+mn.pitch.x*Ii+qo(21,33,52,4)*b,vt.face+L0+mn.yaw.x*Ii+qo(18,31,49,5)*b,-C.z*.45*Ii+mn.roll.x*Ii+qo(16,28,45,6)*b*1.2),bi<=0&&(W0*=Math.exp(-n*6.2),gc*=Math.exp(-n*Qt.lerp(9,4.6,Ha)),gc<.06&&(gc=0)),q0*=Math.exp(-n*(bi>0?1:9)),Cs+=n,We.kick=1-En(.115*W0*Ii,0,.205)+.075*Wa*Ii,We.hit=q0*Ii,We.freeze=bi>0;{let _=Cv*Ii,L=Cs/.6;We.toScreen(Y0,rv,ha),We.rings[0].set(ha.x,ha.y,.19+(.45+.85*_)*(1-Math.exp(-Cs*4.2)),L<1?_*Lt(Cs,0,.07)*(1-L)**1.4:0),bi<=0&&(Z0+=e),[.035,.08,.14].forEach((k,N)=>{let H=Z0-k,X=We.rings[N+1];if(!Rv||_<=0||H<=0||H>.46){X.w=0;return}P0.copy(Y0).addScaledVector(Ev,k);let j=P0.distanceTo(ln.position);We.toScreen(P0,rv,ha),X.set(ha.x,ha.y,(Nt*1.35+.5*(1-Math.exp(-H*6)))/Math.max(.5,j),_*.95*Lt(H,0,.08)*(1-H/.46)**1.4)}),We.flutter.value.set(.0075*_*Math.exp(-Cs*5.5),Cs)}We.rush=(vr?1:.6)*Ii*(.045+.06*Ha)*gc,We.toScreen(Ds.position.clone().setY(1.3),uv,We.focus);let S=St.act!=="set"&&!N_()?(.45+1.05*Ha)*(1-Lt(St.t,.1+.08*Ha,.34+.16*Ha)):0,F=v&&!bn&&Ke[Ye].act==="spike"?Lt(-(He-at),-.15,-.03)*(.35+.95*Wa):0;{let _=Pe.position.distanceTo(ln.position);We.toScreen(Pe.position,uv,ha),We.keep.set(ha.x,ha.y,Nt/Math.max(.3,_)*1.25,bi>0?1:0),We.him.copy(oi.him)}We.shutter=.04*Math.max(S,F),We.cap=bi>0?.05+.09*Ha:F>S?.08+.12*Wa:.07+.33*Ha,We.ball.set(Pe.position.x,Pe.position.y,Pe.position.z,Nt*(1-Br.v*.3)),[[Et,1],[vt,-1]].forEach(([_,L],k)=>["L","R"].forEach((N,H)=>{let X=_.side[N].foot.p;oi.feet[k*2+H].set(X.x*L,X.y+(_.side[N].foot.lift||0)+(k?da:li)*1,X.z*L-(k?0:Kn),.17)})),We.cull.length||We.cull.push({o:Et.root,s:new Hn(st(),1.5)},{o:vt.root,s:new Hn(st(),.86)}),We.cull[0].s.center.set(Et.hip.x,1.1+da,Et.hip.z-Kn),We.cull[1].s.center.set(-vt.hip.x,.72+li,-vt.hip.z),oi.him.set(Et.hip.x,0,Et.hip.z-Kn,bc),oi.ball.set(Pe.position.x,Pe.position.y,Pe.position.z,Nt),z_(n)}var _r=null,K0=0,ed=null,ma=[],rl=new Set;function k_(){for(let o of["Down","Up","Left","Right"])if(rl.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=ma.findIndex(o=>n-o[0]<140),t=ma.at(-1),i=ma[Math.max(0,e-1)];if(ma=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var _f=()=>{_r=null,di=[0,0]},gn=null,mv=(n,e)=>{let t=n/(gn?44:70),i=-e/(gn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},Dc=()=>{gn=null,di=[0,0],ze.stick(null)};addEventListener("pointerdown",n=>{if(De==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!gn&&n.clientX<innerWidth*.42){gn={id:n.pointerId,o:[n.clientX,n.clientY]},ze.stick(gn.o,gn.o);return}$i={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(De==="menu"||De==="over"||Or||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!gn&&n.clientX<innerWidth*.42){gn={id:n.pointerId,o:[n.clientX,n.clientY]},ze.stick(gn.o,gn.o);return}_r===null&&(ed=n.pointerId,_r=n.clientX,K0=n.clientY,ma=[[performance.now(),_r,K0]],hf())}});addEventListener("pointermove",n=>{if(gn&&n.pointerId===gn.id){di=mv(n.clientX-gn.o[0],n.clientY-gn.o[1]),ze.stick(gn.o,[n.clientX,n.clientY]);return}if($i&&n.pointerId===$i.id){let e=2.6/Math.min(innerWidth,innerHeight);an.yaw-=(n.clientX-$i.x)*e,an.pitch=En(an.pitch-(n.clientY-$i.y)*e,-1.2,1.25),$i.x=n.clientX,$i.y=n.clientY;return}_r===null||n.pointerId!==ed||(ma.push([performance.now(),n.clientX,n.clientY]),ma.length>40&&ma.shift(),n.pointerType!=="touch"&&(di=mv(n.clientX-_r,n.clientY-K0)),Math.abs(n.clientX-_r)>42&&(Ac=Math.sign(n.clientX-_r)))});addEventListener("pointerup",n=>{if($i?.id===n.pointerId){$i=null;return}if(gn&&n.pointerId===gn.id){Dc();return}n.pointerId===ed&&_r!==null&&(ma.push([performance.now(),n.clientX,n.clientY]),_r=null,gn||(di=[0,0]),uf())});addEventListener("pointercancel",n=>{$i?.id===n.pointerId&&($i=null),gn&&n.pointerId===gn.id?Dc():n.pointerId===ed&&(_r=null,gn||(di=[0,0]),ga())});var al=new Set,Q0={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},Uv=()=>{let n=0,e=0;for(let i of al)n+=Q0[i][0],e+=Q0[i][1];let t=Math.hypot(n,e)||1;di=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{Fv=e.shiftKey});addEventListener("keydown",n=>{Q0[n.code]&&(al.add(n.code),Uv())});addEventListener("keyup",n=>{al.delete(n.code)&&Uv()});addEventListener("blur",()=>{al.clear(),rl.clear(),_f(),ga()});addEventListener("keydown",n=>{if(n.code==="Space"&&De==="visit"){n.preventDefault();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((De==="menu"||De==="over")&&Uc&&!Or&&!_e&&!ze.panel()&&n.target.tagName!=="INPUT"?De==="menu"?ze.start():td():Or||hf())),n.code.startsWith("Arrow")&&(rl.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(Ac=-1),n.code==="ArrowRight"&&(Ac=1),n.code==="Escape"&&!ze.panel()&&(Or?Ov():Fc())});addEventListener("keyup",n=>{n.code==="Space"&&uf(),rl.delete(n.code)});var Uc=!1;function td(){Uc&&(ko(),It.live=!0,It.vol=et.vol/100,It.zone=!1,Or=!1,vt.onStep=xf,Et.onStep=(n,e)=>qt.step(e,!1),document.activeElement?.blur(),f_())}function V_(n){vr=n,An.castShadow=vr,Sc.fine=vr,Jo(),Y2("q").textContent="Qualit\xE0: "+(vr?"alta":"veloce")}var Fv=!1,$i=null,N0=0,zv=1,Nv=n=>{for(let e of[Ds,Us,Ju,Pe,Lc,Tc])e.visible=!n;if(n)for(let e of qu)e.visible=!1};async function Mf(){await wu().catch(()=>{}),on.relief.value=vr?1:0,on.ampio.value=matchMedia("(pointer:coarse)").matches&&(et.place==="panini"||et.place==="mandela")?0:1,Sc.vicino=!0,Yn==="palestra"?an.gym():(await an.load(Yn,$n,Rs),an.place(zi.cfg),Yn==="fiume"&&["Campo","Portico","Tribuna","Tribuna, centro","Tribuna opposta"].forEach((e,t)=>{an.spots[t]&&(an.spots[t].name=e)})),ko(),qt.passi(),It.live=!0,It.vol=et.vol/100,It.zone=!1,De="visit",Or=!1,Nv(!0);let n=Yn!=="palestra";an.group.visible=n,zi.walls=!n,Qn.mode=1,pa=0,Sc.zone=zi.zone=We.zone=0,zv=We.dof,We.dof=0;for(let e of oi.feet)e.set(0,-9,-900,.16);oi.him.set(0,0,-900,1.78),oi.ball.set(0,-9,-900,.1),We.him.copy(oi.him),We.rig=null,Object.assign(We,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of We.rings)e.w=0;We.keep.w=0,an.go(0),ze.visit(an.spots.map(e=>e.name),e=>an.go(e)),document.activeElement?.blur()}function Bv(){De="menu",Sc.vicino=!1,on.relief.value=0,We.kick=1,Nv(!1),an.group.visible=!1,zi.walls=!0,Qn.mode=et.mode,We.dof=zv,We.rig=Qo,It.live=!1,$i=null,di=[0,0],al.clear(),Dc(),ze.menu(!1),ja(1/60)}function $u(n){Qn.update(n),zi.tick(n);let e=rl,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);an.yaw+=t*1.7*n,an.pitch=En(an.pitch+i*1.2*n,-1.2,1.25);let r=an.update(n,di[0],di[1],Fv);N0+=r,N0>.78&&(N0=0,qt.step(.7,!0,an.sotto())),an.eye(ln.position),ln.rotation.set(an.pitch,an.yaw,0)}function Fc(){if(De==="visit"){Bv();return}if(_e){Yi()-(_e.esc||-9)<3?yf():(_e.esc=Yi(),ze.note("Tocca di nuovo per abbandonare la sfida"));return}De!=="play"&&De!=="dead"||(Or=!0,ga(),_f(),Dc(),It.zone=!1,It.live=!1,ze.menu(!0))}function Ov(){Or=!1,It.live=!0,document.activeElement?.blur(),document.body.className="play"+(Qe.zone?" zone":""),It.zone=!!Qe.zone}var ze=kg({save:et,go:td,resume:Ov,pause:Fc,onCat:()=>la(et),onVisit:()=>Mf(),duel:{can:A0,open:R_,accept:L_,change:P_,leave:()=>yf(),again:I_},onPick:async(n,e)=>{n==="mode"?(et.mode=e,la(et),Qn.mode=e):n==="place"?(await $a(e),et.place=e,la(et)):(await wc(e),et.ball=e,la(et)),Uc&&(ja(1/60),n!=="mode"&&bf(),yr(1/60))},audio:n=>{et.vol=n,la(et),It.vol=n/100},toggles:{q:()=>(We.scale=1,jo=0,V_(!vr),"Qualit\xE0: "+(vr?"alta":"veloce")),lens:()=>(We.wide=!We.wide,Jo(),"Ottica: "+(We.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if(kn){C_(),document.hidden&&_e&&It.sleep();return}document.hidden?(De==="visit"?(al.clear(),rl.clear(),di=[0,0]):Fc(),It.sleep()):De==="visit"&&(It.live=!0)});function bf(){let n=[];Bt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),We.warm=!0,yr(1/60),yr(1/60),We.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var B0=performance.now(),Mc=!1,jo=0,gv=0,Xo=[],pr={n:0,s:0,k:0,di:null},kv=()=>pr.n>300?{fps:Math.round(pr.n/pr.s),salti:Math.round(pr.k/pr.s*60)}:null;function G_(n){let e=_e||"solo";if(pr.di!==e){let t=pr.di==="solo"&&kv();t&&(et.fluido=t),Object.assign(pr,{n:0,s:0,k:0,di:e})}pr.n++,pr.s+=n,n>.025&&pr.k++}function ef(n){let e=(n-B0)/1e3,t=Math.min(.05,e);if(B0=n,(De==="menu"||De==="over")&&e<.08&&!Mc){B0=n-e*1e3,requestAnimationFrame(ef);return}if(De==="visit"&&!Mc)$u(t),yr(t);else if(!Mc&&!Or&&!ze.busy&&Qo.length&&(De==="play"&&e<.5&&G_(e),ja(t),yr(t),De==="play"&&e<.25&&jo<3&&(Xo.push(e),Xo.length>=150&&Ke[Ye].who==="him"&&Ke[Ye].act!=="dig"))){Xo.sort((r,a)=>r-a);let i=Xo[Xo.length>>1];Xo.length=0,jo&&Math.abs(i-gv)<.0012?(jo=9,We.scale=1,Jo()):i>.025&&jo<2&&(jo++,gv=i,We.scale*=.86,Jo())}requestAnimationFrame(ef)}var H_=async()=>{await wc(et.ball).catch(()=>(et.ball="v200w",wc())),et.place!=="palestra"&&await $a(et.place).catch(()=>(et.place="palestra",$a("palestra"))),Qn.mode=et.mode},O0=0,k0=n=>n.then(e=>(O0++,window.avvio?.(.42+O0*.15,["","Gonfio il pallone","Monto la rete","Accendo le luci"][O0]),e));window.avvio?.(.42);Promise.all([k0(n_()),k0(Q2()),k0(H_())]).then(async()=>{window.avvio?.(1,"Accendo le luci"),await new Promise(n=>setTimeout(n,60)),Uc=!0,ja(1/60),bf();{let n=A0&&Wg();n&&ze.duel({guest:!0,code:n})}if(ze.ready(),requestAnimationFrame(ef),location.hash.startsWith("#misura")){let n=et.place;Mc=!0,Vg({gl:$n.getContext(),relief:e=>{on.relief.value=e},async play(e){await wu(),await $a(e),et.place=e,td();for(let t=0;t<30;t++)ja(1/60);for(let t=0;t<4;t++)yr(1/60)},playStep(){ja(1/900),yr(1/60)},stop(){De!=="menu"&&Fc()},async visit(e){await Mf(),an.go(2);for(let t=0;t<4;t++)$u(1/60),yr(1/60)},visitStep(){an.yaw+=.012,$u(1/60),yr(1/60)},leave(){Bv(),et.place=n}},As.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),ze.fail("Errore di caricamento")});$n.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#misura"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(la(et),location.reload()):(Fc(),ze.fail("Memoria del telefono esaurita: chiudi qualche app e riapri"))});location.hash==="#test"&&(window.vp={ora:async n=>(K1(n),await $a(Yn),Su.el),vs:()=>_e,filo:()=>kn,judged:()=>bn,due:()=>_e&&_e.due-Yi(),steps:()=>Ke[Ye],setCharge:n=>{qa=n},visit:an,micU:on,loadMicro:wu,gl:()=>$n.getContext(),enter:Mf,stroll:(n,e=0,t=0)=>{di=[e,t],$u(n)},audio:It,pickBall:wc,lastNet:()=>Mv,place:$a,mode:n=>{et.mode=n},dbg:()=>({off:[+(-vt.hip.x+On).toFixed(2),+(vt.hip.z-Bn).toFixed(2)],hoff:[+(Et.hip.x-Tn).toFixed(2),+(Et.hip.z-wn).toFixed(2)],jm:li,jh:da,netAct:cn,killAt:Fi,kills:Qe.kills,balls:Qe.balls,cov:bv(),from:Sn.toArray(),to:en.toArray(),on:Ku()}),room:()=>[It.room,It.state],run:()=>Qe,ui:()=>ze,save:()=>et,shots:()=>[ji,xr,tl],setHis:(n,e=1)=>{xr=n,tl=e},ball:()=>Pe.position.toArray(),zone:()=>pa,over:()=>De==="over",look:(n,e,t)=>{let i=Et;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of Na[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),p=d*d*(3-2*d);c.p.lerpVectors(u,st(h.x,0,h.z),p),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*p}}let r=i.predict(n,0,0,Nt),a=r.clone().add(st(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Pe.position.copy(a),Pe.position.z-=Kn,_v(),i.pose(Ql(n,e,new Float64Array(29)),1,a,null,0);let s=ln.position.clone(),o=ln.fov;We.wide=!1,ln.fov=34,ln.aspect=innerWidth/innerHeight,ln.updateProjectionMatrix(),t?ln.position.set(4.2,1.15,-Kn+.2):ln.position.set(0,1.25,-Kn+4.4),ln.lookAt(0,1.1,-Kn+.15),Ju.visible=Us.visible=!1,$n.render(Bt,ln)},start:()=>td(),hit:df,press:hf,letGo:uf,charge:()=>[qa,Wa],step:n=>ja(n),cam:()=>[ln,We],gap:()=>{let n=Kl(St.act,vt.side.L.arm,vt.side.R.arm,Nt),e=ci(Pe.position.clone());return n.distanceTo(e)*100},pend:()=>Cn,my:()=>St,arms:()=>(ln.updateMatrixWorld(),We.arms(1/60),Qo),draw:n=>yr(n),manual:n=>Mc=n,rig:()=>Et,self:()=>vt,CLIPS:Na,probe:()=>{let n=(e,t)=>new U(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[Et,vt])e.root.updateWorldMatrix(!0,!0);return{st:De,step:Ye,kL:Et.side.L.foot.k,kR:Et.side.R.foot.k,sL:vt.side.L.foot.k,sR:vt.side.R.foot.k,fk:["L","R"].map(e=>n(Et,e)),sk:["L","R"].map(e=>n(vt,e)),w:Et.side.R.arm.wrist.toArray(),hip:Et.P[0].toArray(),mhip:vt.P[0].toArray(),mw:vt.side.R.arm.wrist.toArray(),eye:dr.toArray(),cam:ln.position.toArray().concat(ln.rotation.toArray().slice(0,3)),b:Pe.position.toArray(),kmh:Ui,hs:bi}},info:()=>({hold:Dt,state:De,step:Ye,left:He-at,streak:Za,score:nf,ready:Uc,kmh:Ui,tris:$n.info.render.triangles,calls:$n.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
