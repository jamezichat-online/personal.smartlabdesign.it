var Sn=Uint8Array,Sa=Uint16Array,og=Int32Array,xp=new Sn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),_p=new Sn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),lg=new Sn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Mp=function(n,e){for(var t=new Sa(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new og(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Sp=Mp(xp,2),bp=Sp.b,cg=Sp.r;bp[28]=258,cg[258]=28;var Tp=Mp(_p,0),hg=Tp.b,Cy=Tp.r,xh=new Sa(32768);for(lt=0;lt<32768;++lt)Ai=(lt&43690)>>1|(lt&21845)<<1,Ai=(Ai&52428)>>2|(Ai&13107)<<2,Ai=(Ai&61680)>>4|(Ai&3855)<<4,xh[lt]=((Ai&65280)>>8|(Ai&255)<<8)>>1;var Ai,lt,ws=(function(n,e,t){for(var i=n.length,r=0,a=new Sa(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Sa(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Sa(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[xh[u]>>l]=c}else for(o=new Sa(i),r=0;r<i;++r)n[r]&&(o[r]=xh[s[n[r]-1]++]>>15-n[r]);return o}),Es=new Sn(288);for(lt=0;lt<144;++lt)Es[lt]=8;var lt;for(lt=144;lt<256;++lt)Es[lt]=9;var lt;for(lt=256;lt<280;++lt)Es[lt]=7;var lt;for(lt=280;lt<288;++lt)Es[lt]=8;var lt,wp=new Sn(32);for(lt=0;lt<32;++lt)wp[lt]=5;var lt;var ug=ws(Es,9,1);var dg=ws(wp,5,1),vh=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},$n=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},yh=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},pg=function(n){return(n+7)/8|0},fg=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Sn(n.subarray(e,t))};var mg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Jn=function(n,e,t){var i=new Error(e||mg[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Jn),!t)throw i;return i},gg=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,y=e.m,f=e.n;if(!r||h&&!p)return o?new Sn(0):t.subarray(0,e.b||0);o&&(t=new Sn(r*3));var g=function(C){var b=t.length;if(C>b){var L=new Sn(Math.max(b*2,C));L.set(t),t=L}};do{if(!p){h=$n(n,u,1);var v=$n(n,u+1,3);if(u+=3,v)if(v==1)p=ug,m=dg,y=9,f=5;else if(v==2){var A=$n(n,u,31)+257,F=$n(n,u+10,15)+4,E=A+$n(n,u+5,31)+1;u+=14;for(var U=new Sn(E),B=new Sn(19),q=0;q<F;++q)B[lg[q]]=$n(n,u+q*3,7);u+=F*3;for(var V=vh(B),K=(1<<V)-1,j=ws(B,V,1),q=0;q<E;){var se=j[$n(n,u,K)];u+=se&15;var x=se>>4;if(x<16)U[q++]=x;else{var ie=0,ce=0;for(x==16?(ce=3+$n(n,u,3),u+=2,ie=U[q-1]):x==17?(ce=3+$n(n,u,7),u+=3):x==18&&(ce=11+$n(n,u,127),u+=7);ce--;)U[q++]=ie}}var Q=U.subarray(0,A),he=U.subarray(A);y=vh(Q),f=vh(he),p=ws(Q,y,1),m=ws(he,f,1)}else Jn(1);else{var x=pg(u)+4,M=n[x-4]|n[x-3]<<8,R=x+M;if(R>r){l&&Jn(0);break}c&&g(d+M),t.set(n.subarray(x,Math.min(R,x+t.length-d)),d),e.b=d+=M,e.p=u=R*8,e.f=h;continue}if(u>s){l&&Jn(0);break}}c&&g(d+131072);for(var le=(1<<y)-1,X=(1<<f)-1,te=u;;te=u){var ie=p[yh(n,u)&le],oe=ie>>4;if(u+=ie&15,u>s){l&&Jn(0);break}if(ie||Jn(2),oe<256)t[d++]=oe;else if(oe==256){te=u,p=null;break}else{var fe=oe-254;if(oe>264){var q=oe-257,ue=xp[q];fe=$n(n,u,(1<<ue)-1)+bp[q],u+=ue}var T=m[yh(n,u)&X],w=T>>4;T||Jn(3),u+=T&15;var he=hg[w];if(w>3){var ue=_p[w];he+=yh(n,u)&(1<<ue)-1,u+=ue}if(u>s){l&&Jn(0);break}c&&g(d+131072);var O=d+fe;if(d<he){var _=a-he,S=Math.min(he,O);for(_+d<0&&Jn(3);d<S;++d)t[d]=i[_+d]}for(;d<O;++d)t[d]=t[d-he]}}e.l=p,e.p=te,e.b=d,e.f=h,p&&(h=1,e.m=y,e.d=m,e.n=f)}while(!h&&(c||d<t.length));return d!=t.length&&o?fg(t,0,d):t.subarray(0,d)};var vg=new Sn(0);var yg=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Jn(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},xg=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Ep(n,e){var t=yg(n),i=n.length-t-8,r=xg(n);return(i<0||r>i*1032)&&Jn(6,"invalid gzip data"),gg(n.subarray(t,-8),{i:2},e&&e.out||new Sn(r),e&&e.dictionary)}var _g=typeof TextDecoder<"u"&&new TextDecoder,Mg=0;try{_g.decode(vg,{stream:!0}),Mg=1}catch{}var jo=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Ep(e):e).slice().buffer};var lf=0,su=1,cf=2;var ou=1,ec=2,gi=3,Ka=0,Ln=1,$t=2,mr=0,co=1,lu=2,cu=3,hu=4,hf=5,Qa=100,uf=101,df=102,pf=103,ff=104,mf=200,gf=201,vf=202,yf=203,xf=204,_f=205,Mf=206,Sf=207,bf=208,Tf=209,wf=210,Ef=211,Af=212,Cf=213,Rf=214,tc=0,nc=1,ic=2,ho=3,rc=4,ac=5,sc=6,oc=7,Lf=0,Pf=1,If=2,Vi=0,Df=1,Uf=2,Nf=3,lc=4,Ff=5,Of=6,Bf=7,Yh="attached",zf="detached",uu=300,Jr=301,Kr=302,cc=303,hc=304,uo=306,cr=1e3,za=1001,Ml=1002,kn=1003,kf=1004;var po=1005;var wn=1006,uc=1007;var Qr=1008;var ti=1009,du=1010,pu=1011,es=1012,dc=1013,gr=1014,Vn=1015,yn=1016,pc=1017,fc=1018,ts=1020,fu=35902,Vf=1021,Gf=1022,xn=1023,Hf=1024,Wf=1025,ka=1026,kr=1027,ns=1028,mc=1029,qf=1030,mu=1031;var gu=1033,gc=33776,vc=33777,yc=33778,xc=33779,vu=35840,yu=35841,xu=35842,_u=35843,Mu=36196,Su=37492,bu=37496,Tu=37808,wu=37809,Eu=37810,Au=37811,Cu=37812,Ru=37813,Lu=37814,Pu=37815,Iu=37816,Du=37817,Uu=37818,Nu=37819,Fu=37820,Ou=37821,_c=36492,Bu=36494,zu=36495,Xf=36283,ku=36284,Vu=36285,Gu=36286;var Fs=2300,Sl=2301,_l=2302,Zh=2400,$h=2401,Jh=2402;var jf=3201;var Yf=0,Zf=1,Gi="",Nt="srgb",Vr="srgb-linear",Os="linear",pt="srgb";var zr=7680;var $f=512,Jf=513,Kf=514,Hu=515,Qf=516,em=517,tm=518,nm=519,Kh=35044;var Wu="300 es",Gr=2e3,Bs=2001,Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ap=1234567,Oa=Math.PI/180,Va=180/Math.PI;function vr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(on[255&n]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[255&e]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[63&t|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[255&i]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function He(n,e,t){return Math.max(e,Math.min(t,n))}function Qh(n,e){return(n%e+e)%e}function Ds(n,e,t){return(1-t)*n+t*e}function Na(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var _t={DEG2RAD:Oa,RAD2DEG:Va,generateUUID:vr,clamp:He,euclideanModulo:Qh,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Ds,damp:function(n,e,t,i){return Ds(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Qh(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Ap=n);let e=Ap+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Oa},radToDeg:function(n){return n*Va},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:mn,denormalize:Na},pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],y=r[0],f=r[3],g=r[6],v=r[1],x=r[4],M=r[7],R=r[2],A=r[5],F=r[8];return a[0]=s*y+o*v+l*R,a[3]=s*f+o*x+l*A,a[6]=s*g+o*M+l*F,a[1]=c*y+h*v+u*R,a[4]=c*f+h*x+u*A,a[7]=c*g+h*M+u*F,a[2]=d*y+p*v+m*R,a[5]=d*f+p*x+m*A,a[8]=d*g+p*M+m*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(r*c-h*i)*y,e[2]=(o*i-r*s)*y,e[3]=d*y,e[4]=(h*t-r*l)*y,e[5]=(r*a-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(s*t-i*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_h.makeScale(e,t)),this}rotate(e){return this.premultiply(_h.makeRotation(-e)),this}translate(e,t){return this.premultiply(_h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_h=new Ie;function qu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function im(){let n=Ga("canvas");return n.style.display="block",n}var Cp={};function ea(n){n in Cp||(Cp[n]=!0,console.warn(n))}function rm(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function am(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var Rp=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lp=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sg(){let n={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===pt&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===pt&&(r.r=Ba(r.r),r.g=Ba(r.g),r.b=Ba(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Os:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vr]:{primaries:e,whitePoint:i,transfer:Os,toXYZ:Rp,fromXYZ:Lp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Rp,fromXYZ:Lp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var at=Sg();function Ni(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Ba(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var ba,bl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ba===void 0&&(ba=Ga("canvas")),ba.width=e.width,ba.height=e.height;let i=ba.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ba}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ga("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Ni(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ni(t[i]/255)):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bg=0,zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Mh(r[s].image)):a.push(Mh(r[s]))}else a=Mh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tg=0,jt=class n extends Oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=vr(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case za:e.x=e.x<0?0:1;break;case Ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case za:e.y=e.y<0?0:1;break;case Ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null,jt.DEFAULT_MAPPING=uu,jt.DEFAULT_ANISOTROPY=1;var je=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],y=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(p+1)/2,R=(g+1)/2,A=(h+d)/4,F=(u+y)/4,E=(m+f)/4;return x>M&&x>R?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=A/i,a=F/i):M>R?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=A/r,a=E/r):R<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(R),i=F/a,r=E/a),this.set(i,r,a,t),this}let v=Math.sqrt((f-m)*(f-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Oi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new jt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new zs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ks=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],y=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=y);if(u!==y||l!==d||c!==p||h!==m){let f=1-o,g=l*d+c*p+h*m+u*y,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let R=Math.sqrt(x),A=Math.atan2(R,g*v);f=Math.sin(f*A)/R,o=Math.sin(o*A)/R}let M=o*v;if(l=l*f+d*M,c=c*f+p*M,h=h*f+m*M,u=u*f+y*M,f===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new I,Pp=new Ge,En=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Kn):Kn.fromBufferAttribute(a,s),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Zo.subVectors(this.max,As),Ta.subVectors(e.a,As),wa.subVectors(e.b,As),Ea.subVectors(e.c,As),tr.subVectors(wa,Ta),nr.subVectors(Ea,wa),Nr.subVectors(Ta,Ea);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Nr.z,Nr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Nr.z,0,-Nr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Nr.y,Nr.x,0];return!!bh(t,Ta,wa,Ea,Zo)&&(t=[1,0,0,0,1,0,0,0,1],!!bh(t,Ta,wa,Ea,Zo)&&($o.crossVectors(tr,nr),t=[$o.x,$o.y,$o.z],bh(t,Ta,wa,Ea,Zo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Kn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ci=[new I,new I,new I,new I,new I,new I,new I,new I],Kn=new I,Yo=new En,Ta=new I,wa=new I,Ea=new I,tr=new I,nr=new I,Nr=new I,As=new I,Zo=new I,$o=new I,Fr=new I;function bh(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Fr.fromArray(n,a);let o=r.x*Math.abs(Fr.x)+r.y*Math.abs(Fr.y)+r.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),h=i.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var wg=new En,Cs=new I,Th=new I,cn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wg.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Cs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(Th)),this.expandByPoint(Cs.copy(e.center).sub(Th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new I,wh=new I,Jo=new I,ir=new I,Eh=new I,Ko=new I,Ah=new I,Hr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){wh.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),ir.copy(this.origin).sub(wh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Jo),o=ir.dot(this.direction),l=-ir.dot(Jo),c=ir.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wh).addScaledVector(Jo,d),p}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),r=Ri.dot(Ri)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,r,a){Eh.subVectors(t,e),Ko.subVectors(i,e),Ah.crossVectors(Eh,Ko);let s,o=this.direction.dot(Ah);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}ir.subVectors(this.origin,e);let l=s*this.direction.dot(Ko.crossVectors(ir,Ko));if(l<0)return null;let c=s*this.direction.dot(Eh.cross(ir));if(c<0||l+c>o)return null;let h=-s*ir.dot(Ah);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,p,m,y,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,y,f)}set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,y,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Aa.setFromMatrixColumn(e,0).length(),a=1/Aa.setFromMatrixColumn(e,1).length(),s=1/Aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,y=c*u;t[0]=d+y*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=y+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,y=c*u;t[0]=d-y*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=y-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,y=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=s*l,p=s*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eg,e,Ag)}lookAt(e,t,i){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),rr.crossVectors(i,bn),rr.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),rr.crossVectors(i,bn)),rr.normalize(),Qo.crossVectors(bn,rr),r[0]=rr.x,r[4]=Qo.x,r[8]=bn.x,r[1]=rr.y,r[5]=Qo.y,r[9]=bn.y,r[2]=rr.z,r[6]=Qo.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],y=i[6],f=i[10],g=i[14],v=i[3],x=i[7],M=i[11],R=i[15],A=r[0],F=r[4],E=r[8],U=r[12],B=r[1],q=r[5],V=r[9],K=r[13],j=r[2],se=r[6],ie=r[10],ce=r[14],Q=r[3],he=r[7],le=r[11],X=r[15];return a[0]=s*A+o*B+l*j+c*Q,a[4]=s*F+o*q+l*se+c*he,a[8]=s*E+o*V+l*ie+c*le,a[12]=s*U+o*K+l*ce+c*X,a[1]=h*A+u*B+d*j+p*Q,a[5]=h*F+u*q+d*se+p*he,a[9]=h*E+u*V+d*ie+p*le,a[13]=h*U+u*K+d*ce+p*X,a[2]=m*A+y*B+f*j+g*Q,a[6]=m*F+y*q+f*se+g*he,a[10]=m*E+y*V+f*ie+g*le,a[14]=m*U+y*K+f*ce+g*X,a[3]=v*A+x*B+M*j+R*Q,a[7]=v*F+x*q+M*se+R*he,a[11]=v*E+x*V+M*ie+R*le,a[15]=v*U+x*K+M*ce+R*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],y=e[13],f=e[14],g=e[15],v=u*f*c-y*d*c+y*l*p-o*f*p-u*l*g+o*d*g,x=m*d*c-h*f*c-m*l*p+s*f*p+h*l*g-s*d*g,M=h*y*c-m*u*c+m*o*p-s*y*p-h*o*g+s*u*g,R=m*u*l-h*y*l-m*o*d+s*y*d+h*o*f-s*u*f,A=t*v+i*x+r*M+a*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/A;return e[0]=v*F,e[1]=(y*d*a-u*f*a-y*r*p+i*f*p+u*r*g-i*d*g)*F,e[2]=(o*f*a-y*l*a+y*r*c-i*f*c-o*r*g+i*l*g)*F,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*p-i*l*p)*F,e[4]=x*F,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*F,e[6]=(m*l*a-s*f*a-m*r*c+t*f*c+s*r*g-t*l*g)*F,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*p+t*l*p)*F,e[8]=M*F,e[9]=(m*u*a-h*y*a-m*i*p+t*y*p+h*i*g-t*u*g)*F,e[10]=(s*y*a-m*o*a+m*i*c-t*y*c-s*i*g+t*o*g)*F,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*F,e[12]=R*F,e[13]=(h*y*r-m*u*r+m*i*d-t*y*d-h*i*f+t*u*f)*F,e[14]=(m*o*r-s*y*r-m*i*l+t*y*l+s*i*f-t*o*f)*F,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*F,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,m=a*u,y=s*h,f=s*u,g=o*u,v=l*c,x=l*h,M=l*u,R=i.x,A=i.y,F=i.z;return r[0]=(1-(y+g))*R,r[1]=(p+M)*R,r[2]=(m-x)*R,r[3]=0,r[4]=(p-M)*A,r[5]=(1-(d+g))*A,r[6]=(f+v)*A,r[7]=0,r[8]=(m+x)*F,r[9]=(f-v)*F,r[10]=(1-(d+y))*F,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Aa.set(r[0],r[1],r[2]).length(),s=Aa.set(r[4],r[5],r[6]).length(),o=Aa.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);let l=1/a,c=1/s,h=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=c,Qn.elements[5]*=c,Qn.elements[6]*=c,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===Gr)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Bs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,p=(i+r)*h,m,y;if(o===Gr)m=(s+a)*u,y=-2*u;else{if(o!==Bs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,y=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Aa=new I,Qn=new Te,Eg=new I(0,0,0),Ag=new I(1,1,1),rr=new I,Qo=new I,bn=new I,Ip=new Te,Dp=new Ge,Bt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ip,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dp.setFromEuler(this),this.setFromQuaternion(Dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bt.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Cg=0,Up=new I,Ca=new Ge,Li=new Te,el=new I,Rs=new I,Rg=new I,Lg=new Ge,Np=new I(1,0,0),Fp=new I(0,1,0),Op=new I(0,0,1),Bp={type:"added"},Pg={type:"removed"},Ra={type:"childadded",child:null},Ch={type:"childremoved",child:null},en=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Bt,i=new Ge,r=new I(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Te},normalMatrix:{value:new Ie}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.multiply(Ca),this}rotateOnWorldAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.premultiply(Ca),this}rotateX(e){return this.rotateOnAxis(Np,e)}rotateY(e){return this.rotateOnAxis(Fp,e)}rotateZ(e){return this.rotateOnAxis(Op,e)}translateOnAxis(e,t){return Up.copy(e).applyQuaternion(this.quaternion),this.position.add(Up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Np,e)}translateY(e){return this.translateOnAxis(Fp,e)}translateZ(e){return this.translateOnAxis(Op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?el.copy(e):el.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Rs,el,this.up):Li.lookAt(el,Rs,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(r.matrixWorld),Ca.setFromRotationMatrix(Li),this.quaternion.premultiply(Ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bp),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pg),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bp),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};en.DEFAULT_UP=new I(0,1,0),en.DEFAULT_MATRIX_AUTO_UPDATE=!0,en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new I,Pi=new I,Rh=new I,Ii=new I,La=new I,Pa=new I,zp=new I,Lh=new I,Ph=new I,Ih=new I,Dh=new je,Uh=new je,Nh=new je,Di=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ei.subVectors(e,t),r.cross(ei);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ei.subVectors(r,t),Pi.subVectors(i,t),Rh.subVectors(e,t);let s=ei.dot(ei),o=ei.dot(Pi),l=ei.dot(Rh),c=Pi.dot(Pi),h=Pi.dot(Rh),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ii)!==null&&Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ii.x),l.addScaledVector(s,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Dh.setScalar(0),Uh.setScalar(0),Nh.setScalar(0),Dh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,i),Nh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Dh,a.x),s.addScaledVector(Uh,a.y),s.addScaledVector(Nh,a.z),s}static isFrontFacing(e,t,i,r){return ei.subVectors(i,t),Pi.subVectors(e,t),ei.cross(Pi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),.5*ei.cross(Pi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;La.subVectors(r,i),Pa.subVectors(a,i),Lh.subVectors(e,i);let l=La.dot(Lh),c=Pa.dot(Lh);if(l<=0&&c<=0)return t.copy(i);Ph.subVectors(e,r);let h=La.dot(Ph),u=Pa.dot(Ph);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(La,s);Ih.subVectors(e,a);let p=La.dot(Ih),m=Pa.dot(Ih);if(m>=0&&p<=m)return t.copy(a);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Pa,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return zp.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(zp,o);let g=1/(f+y+d);return s=y*g,o=d*g,t.copy(i).addScaledVector(La,s).addScaledVector(Pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},tl={h:0,s:0,l:0};function Fh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=Qh(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Fh(s,a,e+1/3),this.g=Fh(s,a,e),this.b=Fh(s,a,e-1/3)}return at.toWorkingColorSpace(this,r),this}setStyle(e,t=Nt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=om[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return at.fromWorkingColorSpace(ln.copy(this),e),65536*Math.round(He(255*ln.r,0,255))+256*Math.round(He(255*ln.g,0,255))+Math.round(He(255*ln.b,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(ln.copy(this),t);let i=ln.r,r=ln.g,a=ln.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Nt){at.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,r=ln.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+t,ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ar),e.getHSL(tl);let i=Ds(ar.h,tl.h,t),r=Ds(ar.s,tl.s,t),a=Ds(ar.l,tl.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new De;De.NAMES=om;var Ig=0,hr=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},An=class extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ui=Dg();function Dg(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function Ug(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=He(n,-65504,65504),Ui.floatView[0]=n;let e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((8388607&e)>>Ui.shiftTable[t])}function Ng(n){let e=n>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(1023&n)]+Ui.exponentTable[e],Ui.floatView[0]}var Mc={toHalfFloat:Ug,fromHalfFloat:Ng},Ut=new I,nl=new pe,st=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kh,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Na(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Na(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Na(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Na(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Na(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),r=mn(r,this.array),a=mn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kh&&(e.usage=this.usage),e}};var Gs=class extends st{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Hs=class extends st{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ue=class extends st{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fg=0,Bn=new Te,Oh=new en,Ia=new I,Tn=new En,Ls=new En,Xt=new I,ut=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?Hs:Gs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ie().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ia).negate(),this.translate(Ia.x,Ia.y,Ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(e){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Tn.min,Ls.min),Tn.expandByPoint(Xt),Xt.addVectors(Tn.max,Ls.max),Tn.expandByPoint(Xt)):(Tn.expandByPoint(Ls.min),Tn.expandByPoint(Ls.max))}Tn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Xt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xt.fromBufferAttribute(o,c),l&&(Ia.fromBufferAttribute(e,c),Xt.add(Ia)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new I,l[E]=new I;let c=new I,h=new I,u=new I,d=new pe,p=new pe,m=new pe,y=new I,f=new I;function g(E,U,B){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,B),d.fromBufferAttribute(a,E),p.fromBufferAttribute(a,U),m.fromBufferAttribute(a,B),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let q=1/(p.x*m.y-m.x*p.y);isFinite(q)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(q),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(q),o[E].add(y),o[U].add(y),o[B].add(y),l[E].add(f),l[U].add(f),l[B].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,U=v.length;E<U;++E){let B=v[E],q=B.start;for(let V=q,K=q+B.count;V<K;V+=3)g(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let x=new I,M=new I,R=new I,A=new I;function F(E){R.fromBufferAttribute(r,E),A.copy(R);let U=o[E];x.copy(U),x.sub(R.multiplyScalar(R.dot(U))).normalize(),M.crossVectors(A,U);let B=M.dot(l[E])<0?-1:1;s.setXYZW(E,x.x,x.y,x.z,B)}for(let E=0,U=v.length;E<U;++E){let B=v[E],q=B.start;for(let V=q,K=q+B.count;V<K;V+=3)F(e.getX(V+0)),F(e.getX(V+1)),F(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new st(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new I,a=new I,s=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,y),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let y=0,f=l.length;y<f;y++){p=o.isInterleavedBufferAttribute?l[y]*o.data.stride+o.offset:l[y]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new st(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kp=new Te,Or=new Hr,il=new cn,Vp=new I,rl=new I,al=new I,sl=new I,Bh=new I,ol=new I,Gp=new I,ll=new I,ct=class extends en{constructor(e=new ut,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ol.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Bh.fromBufferAttribute(u,e),s?ol.addScaledVector(Bh,h):ol.addScaledVector(Bh.sub(t),h))}t.add(ol)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(a),Or.copy(e.ray).recast(e.near),il.containsPoint(Or.origin)===!1&&(Or.intersectSphere(il,Vp)===null||Or.origin.distanceToSquared(Vp)>(e.far-e.near)**2))return;kp.copy(a).invert(),Or.copy(e.ray).applyMatrix4(kp),i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Or)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,y=d.length;m<y;m++){let f=d[m],g=s[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=cl(this,g,e,i,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);m<y;m+=3)r=cl(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let m=0,y=d.length;m<y;m++){let f=d[m],g=s[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=cl(this,g,e,i,c,h,u,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);m<y;m+=3)r=cl(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function cl(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,rl),n.getVertexPosition(l,al),n.getVertexPosition(c,sl);let h=(function(u,d,p,m,y,f,g,v){let x;if(x=d.side===1?m.intersectTriangle(g,f,y,!0,v):m.intersectTriangle(y,f,g,d.side===0,v),x===null)return null;ll.copy(v),ll.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(ll);return M<p.near||M>p.far?null:{distance:M,point:ll.clone(),object:u}})(n,e,t,i,rl,al,sl,Gp);if(h){let u=new I;Di.getBarycoord(Gp,rl,al,sl,u),r&&(h.uv=Di.getInterpolatedAttribute(r,o,l,c,u,new pe)),a&&(h.uv1=Di.getInterpolatedAttribute(a,o,l,c,u,new pe)),s&&(h.normal=Di.getInterpolatedAttribute(s,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Di.getNormal(rl,al,sl,d.normal),h.face=d,h.barycoord=u}return h}var Bi=class n extends ut{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function m(y,f,g,v,x,M,R,A,F,E,U){let B=M/F,q=R/E,V=M/2,K=R/2,j=A/2,se=F+1,ie=E+1,ce=0,Q=0,he=new I;for(let le=0;le<ie;le++){let X=le*q-K;for(let te=0;te<se;te++){let oe=te*B-V;he[y]=oe*v,he[f]=X*x,he[g]=j,c.push(he.x,he.y,he.z),he[y]=0,he[f]=0,he[g]=A>0?1:-1,h.push(he.x,he.y,he.z),u.push(te/F),u.push(1-le/E),ce+=1}}for(let le=0;le<E;le++)for(let X=0;X<F;X++){let te=d+X+se*le,oe=d+X+se*(le+1),fe=d+(X+1)+se*(le+1),ue=d+(X+1)+se*le;l.push(te,oe,ue),l.push(oe,fe,ue),Q+=6}o.addGroup(p,Q,U),p+=Q,d+=ce}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ta(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function un(n){let e={};for(let t=0;t<n.length;t++){let i=ta(n[t]);for(let r in i)e[r]=i[r]}return e}function Xu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var lm={clone:ta,merge:un},hn=class extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ur=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Gr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sr=new I,Hp=new pe,Wp=new pe,Ot=class extends ur{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Va*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Oa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Va*Math.atan(Math.tan(.5*Oa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,Hp,Wp),t.subVectors(Wp,Hp)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Oa*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Da=-90,Wa=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(Da,1,e,t);r.layers=this.layers,this.add(r);let a=new Ot(Da,1,e,t);a.layers=this.layers,this.add(a);let s=new Ot(Da,1,e,t);s.layers=this.layers,this.add(s);let o=new Ot(Da,1,e,t);o.layers=this.layers,this.add(o);let l=new Ot(Da,1,e,t);l.layers=this.layers,this.add(l);let c=new Ot(Da,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Gr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Bs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ws=class extends jt{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Jr,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ws(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bi(5,5,5),a=new hn({name:"CubemapFromEquirect",uniforms:ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new ct(r,a),o=t.minFilter;return t.minFilter===Qr&&(t.minFilter=wn),new Wa(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var qs=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bt,this.environmentIntensity=1,this.environmentRotation=new Bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Iy=new I;var Dy=new I,Uy=new I,Ny=new I,Fy=new pe,Oy=new pe,By=new Te,zy=new I,ky=new I,Vy=new I,Gy=new pe,Hy=new pe,Wy=new pe;var qy=new I,Xy=new I;var qp=new I,Xp=new je,jp=new je,Og=new I,Yp=new Te,hl=new I,zh=new cn,Zp=new Te,kh=new Hr,zi=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new Te,this.bindMatrixInverse=new Te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hl),this.boundingBox.expandByPoint(hl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hl),this.boundingSphere.expandByPoint(hl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zh.copy(this.boundingSphere),zh.applyMatrix4(r),e.ray.intersectsSphere(zh)!==!1&&(Zp.copy(r).invert(),kh.copy(e.ray).applyMatrix4(Zp),this.boundingBox!==null&&kh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,kh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Xp.fromBufferAttribute(r.attributes.skinIndex,e),jp.fromBufferAttribute(r.attributes.skinWeight,e),qp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=jp.getComponent(a);if(s!==0){let o=Xp.getComponent(a);Yp.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Og.copy(qp).applyMatrix4(Yp),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Yt=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wr=class extends jt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$p=new Te,Bg=new Te,fi=class n{constructor(e=[],t=[]){this.uuid=vr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Te)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Te;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Bg;$p.multiplyMatrices(o,t[a]),$p.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Wr(t,e,e,xn,Vn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new Yt),this.bones.push(s),this.boneInverses.push(new Te().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Xs=class extends st{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ua=new Te,Jp=new Te,ul=[],Kp=new En,zg=new Te,Ps=new ct,Is=new cn,qr=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ua),Kp.copy(e.boundingBox).applyMatrix4(Ua),this.boundingBox.union(Kp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ua),Is.copy(e.boundingSphere).applyMatrix4(Ua),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(i),e.ray.intersectsSphere(Is)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ua),Jp.multiplyMatrices(i,Ua),Ps.matrixWorld=Jp,Ps.raycast(e,ul);for(let s=0,o=ul.length;s<o;s++){let l=ul[s];l.instanceId=a,l.object=this,t.push(l)}ul.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(r*this.count),r,this.count,ns,Vn));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Vh=new I,kg=new I,Vg=new Ie,pi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Vh.subVectors(i,t).cross(kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Vh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vg.getNormalMatrix(e),r=this.coplanarPoint(Vh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Br=new cn,dl=new I,ki=class{constructor(e=new pi,t=new pi,i=new pi,r=new pi,a=new pi,s=new pi){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],y=r[10],f=r[11],g=r[12],v=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-a,d-c,f-p,M-g).normalize(),i[1].setComponents(l+a,d+c,f+p,M+g).normalize(),i[2].setComponents(l+s,d+h,f+m,M+v).normalize(),i[3].setComponents(l-s,d-h,f-m,M-v).normalize(),i[4].setComponents(l-o,d-u,f-y,M-x).normalize(),t===Gr)i[5].setComponents(l+o,d+u,f+y,M+x).normalize();else{if(t!==Bs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,y,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){return Br.center.set(0,0,0),Br.radius=.7071067811865476,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(dl.x=r.normal.x>0?e.max.x:e.min.x,dl.y=r.normal.y>0?e.max.y:e.min.y,dl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},jy=new Te,Yy=new De(1,1,1),Zy=new ki,$y=new En,Jy=new cn,Ky=new I,Qy=new I,ex=new I,tx=new eu,nx=new ct;var ix=new I,rx=new I,ax=new Te,sx=new Hr,ox=new cn,lx=new I,cx=new I;var hx=new I,ux=new I;var dx=new Te,px=new Hr,fx=new cn,mx=new I;var Cn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}};var js=class extends jt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ys=class extends jt{constructor(e,t,i,r,a,s,o,l,c,h=1026){if(h!==ka&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ka&&(i=gr),i===void 0&&h===kr&&(i=1020),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new pe:new I);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,r=[],a=[],s=[],o=new I,l=new Te;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new I)}a[0]=new I,s[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(He(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(He(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xa=class extends Rn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends Xa{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var pl=new I,Gh=new ju,Hh=new ju,Wh=new ju,ja=class extends Rn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(pl.subVectors(r[0],r[1]).add(r[0]),o=pl);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(pl.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=pl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),Gh.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,y,f),Hh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,y,f),Wh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,y,f)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Hh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Wh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(Gh.calc(h),Hh.calc(h),Wh.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qp(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Us(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function Ns(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Zs=class extends Rn{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ns(e,r.x,a.x,s.x,o.x),Ns(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends Rn{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ns(e,r.x,a.x,s.x,o.x),Ns(e,r.y,a.y,s.y,o.y),Ns(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$s=class extends Rn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Rn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends Rn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Us(e,r.x,a.x,s.x),Us(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends Rn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Us(e,r.x,a.x,s.x),Us(e,r.y,a.y,s.y),Us(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Qp(o,l.x,c.x,h.x,u.x),Qp(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:ja,CubicBezierCurve:Zs,CubicBezierCurve3:El,EllipseCurve:Xa,LineCurve:$s,LineCurve3:Al,QuadraticBezierCurve:Js,QuadraticBezierCurve3:Ks,SplineCurve:Qs}),Rl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Cl[r.type]().fromJSON(r))}return this}},Ya=class extends Rl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $s(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Js(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Zs(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Qs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Xa(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xr=class n extends ut{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=He(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new I,d=new pe,p=new I,m=new I,y=new I,f=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let v=0;v<=t;v++){let x=i+v*h*r,M=Math.sin(x),R=Math.cos(x);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*M,u.y=e[A].y,u.z=e[A].x*R,s.push(u.x,u.y,u.z),d.x=v/t,d.y=A/(e.length-1),o.push(d.x,d.y);let F=l[3*A+0]*M,E=l[3*A+1],U=l[3*A+0]*R;c.push(F,E,U)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let M=x+v*e.length,R=M,A=M+e.length,F=M+e.length+1,E=M+1;a.push(R,A,E),a.push(F,E,A)}this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ll=class n extends Xr{constructor(e=1,t=1,i=4,r=8){let a=new Ya;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Za=class n extends ut{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new I,h=new pe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},eo=class n extends ut{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,y=[],f=i/2,g=0;function v(x){let M=m,R=new pe,A=new I,F=0,E=x===!0?e:t,U=x===!0?1:-1;for(let q=1;q<=r;q++)u.push(0,f*U,0),d.push(0,U,0),p.push(.5,.5),m++;let B=m;for(let q=0;q<=r;q++){let V=q/r*l+o,K=Math.cos(V),j=Math.sin(V);A.x=E*j,A.y=f*U,A.z=E*K,u.push(A.x,A.y,A.z),d.push(0,U,0),R.x=.5*K+.5,R.y=.5*j*U+.5,p.push(R.x,R.y),m++}for(let q=0;q<r;q++){let V=M+q,K=B+q;x===!0?h.push(K,K+1,V):h.push(K+1,K,V),F+=3}c.addGroup(g,F,x===!0?1:2),g+=F}(function(){let x=new I,M=new I,R=0,A=(t-e)/i;for(let F=0;F<=a;F++){let E=[],U=F/a,B=U*(t-e)+e;for(let q=0;q<=r;q++){let V=q/r,K=V*l+o,j=Math.sin(K),se=Math.cos(K);M.x=B*j,M.y=-U*i+f,M.z=B*se,u.push(M.x,M.y,M.z),x.set(j,A,se).normalize(),d.push(x.x,x.y,x.z),p.push(V,1-U),E.push(m++)}y.push(E)}for(let F=0;F<r;F++)for(let E=0;E<a;E++){let U=y[E][F],B=y[E+1][F],q=y[E+1][F+1],V=y[E][F+1];(e>0||E!==0)&&(h.push(U,B,V),R+=3),(t>0||E!==a-1)&&(h.push(B,q,V),R+=3)}c.addGroup(g,R,0),g+=R})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pl=class n extends eo{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pr=class n extends ut{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,y){let f=y+1,g=[];for(let v=0;v<=f;v++){g[v]=[];let x=d.clone().lerp(m,v/f),M=p.clone().lerp(m,v/f),R=f-v;for(let A=0;A<=R;A++)g[v][A]=A===0&&v===f?x:x.clone().lerp(M,A/R)}for(let v=0;v<f;v++)for(let x=0;x<2*(f-v)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[v][M+1]),l(g[v+1][M]),l(g[v][M])):(l(g[v][M+1]),l(g[v+1][M+1]),l(g[v+1][M]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,y){y<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=y/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new I,m=new I,y=new I;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],y),o(p,m,y,d)})(r),(function(d){let p=new I;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new I;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let y=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(y,1-f)}var p;(function(){let m=new I,y=new I,f=new I,g=new I,v=new pe,x=new pe,M=new pe;for(let R=0,A=0;R<a.length;R+=9,A+=6){m.set(a[R+0],a[R+1],a[R+2]),y.set(a[R+3],a[R+4],a[R+5]),f.set(a[R+6],a[R+7],a[R+8]),v.set(s[A+0],s[A+1]),x.set(s[A+2],s[A+3]),M.set(s[A+4],s[A+5]),g.copy(m).add(y).add(f).divideScalar(3);let F=u(g);h(v,A+0,m,F),h(x,A+2,y,F),h(M,A+4,f,F)}})(),(function(){for(let m=0;m<s.length;m+=6){let y=s[m+0],f=s[m+2],g=s[m+4],v=Math.max(y,f,g),x=Math.min(y,f,g);v>.9&&x<.1&&(y<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(a.slice(),3)),this.setAttribute("uv",new Ue(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Il=class n extends pr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fl=new I,ml=new I,qh=new I,gl=new Di,Dl=class extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Oa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:y,b:f,c:g}=gl;if(y.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),gl.getNormal(qh),u[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let x=(v+1)%3,M=u[v],R=u[x],A=gl[h[v]],F=gl[h[x]],E=`${M}_${R}`,U=`${R}_${M}`;U in d&&d[U]?(qh.dot(d[U].normal)<=a&&(p.push(A.x,A.y,A.z),p.push(F.x,F.y,F.z)),d[U]=null):E in d||(d[E]={index0:c[v],index1:c[x],normal:qh.clone()})}}for(let m in d)if(d[m]){let{index0:y,index1:f}=d[m];fl.fromBufferAttribute(o,y),ml.fromBufferAttribute(o,f),p.push(fl.x,fl.y,fl.z),p.push(ml.x,ml.y,ml.z)}this.setAttribute("position",new Ue(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},to=class extends Ya{constructor(e){super(e),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ya().fromJSON(r))}return this}},Gg=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=ef(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=(function(m,y,f,g){let v=[],x,M,R,A,F;for(x=0,M=y.length;x<M;x++)R=y[x]*g,A=x<M-1?y[x+1]*g:m.length,F=ef(m,R,A,g,!1),F===F.next&&(F.steiner=!0),v.push($g(F));for(v.sort(jg),x=0;x<v.length;x++)f=Yg(v[x],f);return f})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return no(a,s,t,o,l,p,0),s};function ef(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=tf(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=tf(a,n[a],n[a+1],s);return s&&Sc(s,s.next)&&(ro(s),s=s.next),s}function jr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Sc(i,i.next)&&At(i.prev,i,i.next)!==0)i=i.next;else{if(ro(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function no(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=tu(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(y){let f,g,v,x,M,R,A,F,E=1;do{for(g=y,y=null,M=null,R=0;g;){for(R++,v=g,A=0,f=0;f<E&&(A++,v=v.nextZ,v);f++);for(F=E;A>0||F>0&&v;)A!==0&&(F===0||!v||g.z<=v.z)?(x=g,g=g.nextZ,A--):(x=v,v=v.nextZ,F--),M?M.nextZ=x:y=x,x.prevZ=M,M=x;g=v}M.nextZ=null,E*=2}while(R>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?Wg(n,i,r,a):Hg(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),ro(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?no(n=qg(jr(n),e,t),e,t,i,r,a,2):s===2&&Xg(n,e,t,i,r,a):no(jr(n),e,t,i,r,a,1);break}}function Hg(n){let e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Fa(r,o,a,l,s,c,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Wg(n,e,t,i){let r=n.prev,a=n,s=n.next;if(At(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,y=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,g=tu(p,m,e,t,i),v=tu(y,f,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=g&&M&&M.z<=v;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Fa(o,h,l,u,c,d,x.x,x.y)&&At(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=y&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&Fa(o,h,l,u,c,d,M.x,M.y)&&At(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Fa(o,h,l,u,c,d,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=y&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&Fa(o,h,l,u,c,d,M.x,M.y)&&At(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function qg(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Sc(r,a)&&cm(r,i,i.next,a)&&io(r,a)&&io(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),ro(i),ro(i.next),i=n=a),i=i.next}while(i!==n);return jr(i)}function Xg(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Jg(s,o)){let l=hm(s,o);return s=jr(s,s.next),l=jr(l,l.next),no(s,e,t,i,r,a,0),void no(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function jg(n,e){return n.x-e.x}function Yg(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,y=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Fa(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),io(o,r)&&(m<y||m===y&&(o.x>s.x||o.x===s.x&&Zg(s,o)))&&(s=o,y=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=hm(t,n);return jr(i,i.next),jr(t,t.next)}function Zg(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function tu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function $g(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Fa(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Jg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&cm(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(io(n,e)&&io(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||Sc(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Sc(n,e){return n.x===e.x&&n.y===e.y}function cm(n,e,t,i){let r=yl(At(n,e,t)),a=yl(At(n,e,i)),s=yl(At(t,i,n)),o=yl(At(t,i,e));return r!==a&&s!==o||!(r!==0||!vl(n,t,e))||!(a!==0||!vl(n,i,e))||!(s!==0||!vl(t,n,i))||!(o!==0||!vl(t,e,i))}function vl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yl(n){return n>0?1:n<0?-1:0}function io(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function hm(n,e){let t=new nu(n.i,n.x,n.y),i=new nu(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function tf(n,e,t,i){let r=new nu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ro(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Fi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];nf(e),rf(i,e);let s=e.length;t.forEach(nf);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,rf(i,t[l]);let o=Gg(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function nf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ul=class n extends ut{constructor(e=new to([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Kg,x,M,R,A,F,E=!1;g&&(x=g.getSpacedPoints(h),E=!0,d=!1,M=g.computeFrenetFrames(h,!1),R=new I,A=new I,F=new I),d||(f=0,p=0,m=0,y=0);let U=o.extractPoints(c),B=U.shape,q=U.holes;if(!Fi.isClockWise(B)){B=B.reverse();for(let _=0,S=q.length;_<S;_++){let C=q[_];Fi.isClockWise(C)&&(q[_]=C.reverse())}}let V=Fi.triangulateShape(B,q),K=B;for(let _=0,S=q.length;_<S;_++){let C=q[_];B=B.concat(C)}function j(_,S,C){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),_.clone().addScaledVector(S,C)}let se=B.length,ie=V.length;function ce(_,S,C){let b,L,D,G=_.x-S.x,N=_.y-S.y,W=C.x-_.x,H=C.y-_.y,Z=G*G+N*N,ve=G*H-N*W;if(Math.abs(ve)>Number.EPSILON){let ye=Math.sqrt(Z),k=Math.sqrt(W*W+H*H),Y=S.x-N/ye,ee=S.y+G/ye,J=((C.x-H/k-Y)*H-(C.y+W/k-ee)*W)/(G*H-N*W);b=Y+G*J-_.x,L=ee+N*J-_.y;let re=b*b+L*L;if(re<=2)return new pe(b,L);D=Math.sqrt(re/2)}else{let ye=!1;G>Number.EPSILON?W>Number.EPSILON&&(ye=!0):G<-Number.EPSILON?W<-Number.EPSILON&&(ye=!0):Math.sign(N)===Math.sign(H)&&(ye=!0),ye?(b=-N,L=G,D=Math.sqrt(Z)):(b=G,L=N,D=Math.sqrt(Z/2))}return new pe(b/D,L/D)}let Q=[];for(let _=0,S=K.length,C=S-1,b=_+1;_<S;_++,C++,b++)C===S&&(C=0),b===S&&(b=0),Q[_]=ce(K[_],K[C],K[b]);let he=[],le,X=Q.concat();for(let _=0,S=q.length;_<S;_++){let C=q[_];le=[];for(let b=0,L=C.length,D=L-1,G=b+1;b<L;b++,D++,G++)D===L&&(D=0),G===L&&(G=0),le[b]=ce(C[b],C[D],C[G]);he.push(le),X=X.concat(le)}for(let _=0;_<f;_++){let S=_/f,C=p*Math.cos(S*Math.PI/2),b=m*Math.sin(S*Math.PI/2)+y;for(let L=0,D=K.length;L<D;L++){let G=j(K[L],Q[L],b);fe(G.x,G.y,-C)}for(let L=0,D=q.length;L<D;L++){let G=q[L];le=he[L];for(let N=0,W=G.length;N<W;N++){let H=j(G[N],le[N],b);fe(H.x,H.y,-C)}}}let te=m+y;for(let _=0;_<se;_++){let S=d?j(B[_],X[_],te):B[_];E?(A.copy(M.normals[0]).multiplyScalar(S.x),R.copy(M.binormals[0]).multiplyScalar(S.y),F.copy(x[0]).add(A).add(R),fe(F.x,F.y,F.z)):fe(S.x,S.y,0)}for(let _=1;_<=h;_++)for(let S=0;S<se;S++){let C=d?j(B[S],X[S],te):B[S];E?(A.copy(M.normals[_]).multiplyScalar(C.x),R.copy(M.binormals[_]).multiplyScalar(C.y),F.copy(x[_]).add(A).add(R),fe(F.x,F.y,F.z)):fe(C.x,C.y,u/h*_)}for(let _=f-1;_>=0;_--){let S=_/f,C=p*Math.cos(S*Math.PI/2),b=m*Math.sin(S*Math.PI/2)+y;for(let L=0,D=K.length;L<D;L++){let G=j(K[L],Q[L],b);fe(G.x,G.y,u+C)}for(let L=0,D=q.length;L<D;L++){let G=q[L];le=he[L];for(let N=0,W=G.length;N<W;N++){let H=j(G[N],le[N],b);E?fe(H.x,H.y+x[h-1].y,x[h-1].x+C):fe(H.x,H.y,u+C)}}}function oe(_,S){let C=_.length;for(;--C>=0;){let b=C,L=C-1;L<0&&(L=_.length-1);for(let D=0,G=h+2*f;D<G;D++){let N=se*D,W=se*(D+1);T(S+b+N,S+L+N,S+L+W,S+b+W)}}}function fe(_,S,C){l.push(_),l.push(S),l.push(C)}function ue(_,S,C){w(_),w(S),w(C);let b=r.length/3,L=v.generateTopUV(i,r,b-3,b-2,b-1);O(L[0]),O(L[1]),O(L[2])}function T(_,S,C,b){w(_),w(S),w(b),w(S),w(C),w(b);let L=r.length/3,D=v.generateSideWallUV(i,r,L-6,L-3,L-2,L-1);O(D[0]),O(D[1]),O(D[3]),O(D[1]),O(D[2]),O(D[3])}function w(_){r.push(l[3*_+0]),r.push(l[3*_+1]),r.push(l[3*_+2])}function O(_){a.push(_.x),a.push(_.y)}(function(){let _=r.length/3;if(d){let S=0,C=se*S;for(let b=0;b<ie;b++){let L=V[b];ue(L[2]+C,L[1]+C,L[0]+C)}S=h+2*f,C=se*S;for(let b=0;b<ie;b++){let L=V[b];ue(L[0]+C,L[1]+C,L[2]+C)}}else{for(let S=0;S<ie;S++){let C=V[S];ue(C[2],C[1],C[0])}for(let S=0;S<ie;S++){let C=V[S];ue(C[0]+se*h,C[1]+se*h,C[2]+se*h)}}i.addGroup(_,r.length/3-_,0)})(),(function(){let _=r.length/3,S=0;oe(K,S),S+=K.length;for(let C=0,b=q.length;C<b;C++){let L=q[C];oe(L,S),S+=L.length}i.addGroup(_,r.length/3-_,1)})()}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Cl[r.type]().fromJSON(r)),new n(i,e.options)}},Kg={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new pe(a,s),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],y=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new pe(s,1-l),new pe(c,1-u),new pe(d,1-m),new pe(y,1-g)]:[new pe(o,1-l),new pe(h,1-u),new pe(p,1-m),new pe(f,1-g)]}},Nl=class n extends pr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fl=class n extends pr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Zt=class n extends ut{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],y=[],f=[];for(let g=0;g<h;g++){let v=g*d-s;for(let x=0;x<c;x++){let M=x*u-a;m.push(M,-v,0),y.push(0,0,1),f.push(x/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let x=v+c*g,M=v+c*(g+1),R=v+1+c*(g+1),A=v+1+c*g;p.push(x,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},fr=class n extends ut{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new I,m=new pe;for(let y=0;y<=r;y++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<r;y++){let f=y*(i+1);for(let g=0;g<i;g++){let v=g+f,x=v,M=v+i+1,R=v+i+2,A=v+1;o.push(x,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ol=class n extends ut{constructor(e=new to([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Fi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let v=m[f];Fi.isClockWise(v)===!0&&(m[f]=v.reverse())}let y=Fi.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let v=m[f];p=p.concat(v)}for(let f=0,g=p.length;f<g;f++){let v=p[f];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let f=0,g=y.length;f<g;f++){let v=y[f],x=v[0]+u,M=v[1]+u,R=v[2]+u;i.push(x,M,R),l+=3}}this.setIndex(i),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},mi=class n extends ut{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new I,d=new I,p=[],m=[],y=[],f=[];for(let g=0;g<=i;g++){let v=[],x=g/i,M=0;g===0&&s===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let A=R/t;u.x=-e*Math.cos(r+A*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+A*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),f.push(A+M,1-x),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let x=h[g][v+1],M=h[g][v],R=h[g+1][v],A=h[g+1][v+1];(g!==0||s>0)&&p.push(x,M,A),(g!==i-1||l<Math.PI)&&p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bl=class n extends pr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$a=class n extends ut{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let y=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(y),u.y=(e+t*Math.cos(f))*Math.sin(y),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let y=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,v=(r+1)*p+m;s.push(y,f,v),s.push(f,g,v)}this.setIndex(s),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},zl=class n extends ut{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new I,d=new I,p=new I,m=new I,y=new I,f=new I,g=new I;for(let x=0;x<=i;++x){let M=x/i*a*Math.PI*2;v(M,a,s,e,p),v(M+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),y.crossVectors(f,g),g.crossVectors(y,f),y.normalize(),g.normalize();for(let R=0;R<=r;++R){let A=R/r*Math.PI*2,F=-t*Math.cos(A),E=t*Math.sin(A);u.x=p.x+(F*g.x+E*y.x),u.y=p.y+(F*g.y+E*y.y),u.z=p.z+(F*g.z+E*y.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(R/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){let R=(r+1)*(x-1)+(M-1),A=(r+1)*x+(M-1),F=(r+1)*x+M,E=(r+1)*(x-1)+M;o.push(R,A,E),o.push(A,F,E)}function v(x,M,R,A,F){let E=Math.cos(x),U=Math.sin(x),B=R/M*x,q=Math.cos(B);F.x=A*(2+q)*.5*E,F.y=A*(2+q)*U*.5,F.z=A*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},kl=class n extends ut{constructor(e=new Ks(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new I,l=new I,c=new pe,h=new I,u=[],d=[],p=[],m=[];function y(f){h=e.getPointAt(f/t,h);let g=s.normals[f],v=s.binormals[f];for(let x=0;x<=r;x++){let M=x/r*Math.PI*2,R=Math.sin(M),A=-Math.cos(M);l.x=A*g.x+R*v.x,l.y=A*g.y+R*v.y,l.z=A*g.z+R*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)y(f);y(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)c.x=f/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let v=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),M=(r+1)*f+g,R=(r+1)*(f-1)+g;m.push(v,x,R),m.push(x,M,R)}})()})(),this.setIndex(m),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vl=class extends ut{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new I,a=new I;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let y=0;y<3;y++){let f=o.getX(p+y),g=o.getX(p+(y+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),af(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),af(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function af(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var gx=Object.freeze({__proto__:null,BoxGeometry:Bi,CapsuleGeometry:Ll,CircleGeometry:Za,ConeGeometry:Pl,CylinderGeometry:eo,DodecahedronGeometry:Il,EdgesGeometry:Dl,ExtrudeGeometry:Ul,IcosahedronGeometry:Nl,LatheGeometry:Xr,OctahedronGeometry:Fl,PlaneGeometry:Zt,PolyhedronGeometry:pr,RingGeometry:fr,ShapeGeometry:Ol,SphereGeometry:mi,TetrahedronGeometry:Bl,TorusGeometry:$a,TorusKnotGeometry:zl,TubeGeometry:kl,WireframeGeometry:Vl});var Ct=class extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gl=class extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Yr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends Yr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case $h:a=e,o=2*t-i;break;case Jh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:s=e,l=2*i-t;break;case Jh:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),y=m*m,f=y*m,g=-d*f+2*d*y-d*m,v=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*y+.5*m,M=p*f-p*y;for(let R=0;R!==o;++R)a[R]=g*s[h+R]+v*s[c+R]+x*s[l+R]+M*s[u+R];return a}},ql=class extends Yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Xl=class extends Yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xl(t,this.TimeBufferType),this.values=xl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xl(e.times,Array),values:xl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Sl:t=this.InterpolantFactoryMethodLinear;break;case _l:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Qg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===_l,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};zn.prototype.TimeBufferType=Float32Array,zn.prototype.ValueBufferType=Float32Array,zn.prototype.DefaultInterpolation=Sl;var or=class extends zn{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="bool",or.prototype.ValueBufferType=Array,or.prototype.DefaultInterpolation=Fs,or.prototype.InterpolantFactoryMethodLinear=void 0,or.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends zn{};jl.prototype.ValueTypeName="color";var Yl=class extends zn{};Yl.prototype.ValueTypeName="number";var Zl=class extends Yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ge.slerpFlat(a,0,s,c-o,s,c,l);return a}},ao=class extends zn{InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion",ao.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends zn{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="string",lr.prototype.ValueBufferType=Array,lr.prototype.DefaultInterpolation=Fs,lr.prototype.InterpolantFactoryMethodLinear=void 0,lr.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends zn{};$l.prototype.ValueTypeName="vector";var iu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Jl=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},um=new Jl,Ja=class{constructor(e){this.manager=e!==void 0?e:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kl=class extends Ja{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=iu.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=Ga("img");function l(){h(),iu.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var Zr=class extends Ja{constructor(e){super(e)}load(e,t,i,r){let a=new jt,s=new Kl(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},so=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},oo=class extends so{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xh=new Te,sf=new I,of=new I,ru=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(of),t.updateMatrixWorld(),Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var vx=new Te,yx=new I,xx=new I;var lo=class extends ur{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},au=class extends ru{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new au}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _x=new Te,Mx=new Te,Sx=new Te;var Ql=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var bx=new I,Tx=new Ge,wx=new I,Ex=new I;var Ax=new I,Cx=new Ge,Rx=new I,Lx=new I;var Yu="\\[\\]\\.:\\/",ev=new RegExp("["+Yu+"]","g"),jh="[^"+Yu+"]",tv="[^"+Yu.replace("\\.","")+"]",nv=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",jh)+/(WCOD+)?/.source.replace("WCOD",tv)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh)+"$"),iv=["material","materials","bones","map"],bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ev,"")}static parseTrackName(e){let t=nv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);iv.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=class{constructor(n,e,t){let i=t||bt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray],bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var Ix=new Te;var Dx=new pe;var Ux=new I,Nx=new I;var Fx=new I;var Ox=new I,Bx=new Te,zx=new Te;var kx=new I,Vx=new De,Gx=new De;var Hx=new I,Wx=new I,qx=new I;var Xx=new I,jx=new ur;var Yx=new En;var Zx=new I;function Zu(n,e,t,i){let r=(function(a){switch(a){case ti:case du:return{byteLength:1,components:1};case es:case pu:case yn:return{byteLength:2,components:1};case pc:case fc:return{byteLength:2,components:4};case gr:case dc:case Vn:return{byteLength:4,components:1};case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case ns:case mc:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case xn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Nm(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function av(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var We={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Se={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},vi={basic:{uniforms:un([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:un([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new De(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:un([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:un([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:un([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new De(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:un([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:un([Se.points,Se.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:un([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:un([Se.common,Se.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:un([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:un([Se.sprite,Se.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:un([Se.common,Se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:un([Se.lights,Se.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};vi.physical={uniforms:un([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var bc={r:0,b:0,g:0},na=new Bt,sv=new Te;function ov(n,e,t,i,r,a,s){let o=new De(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function y(f,g){f.getRGB(bc,Xu(n)),i.buffers.color.setClear(bc.r,bc.g,bc.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,y(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,y(o,h)},render:function(f){let g=!1,v=m(f);v===null?y(o,h):v&&v.isColor&&(y(v,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let v=m(g);v&&(v.isCubeTexture||v.mapping===uo)?(c===void 0&&(c=new ct(new Bi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:ta(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),na.copy(g.backgroundRotation),na.x*=-1,na.y*=-1,na.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(na.y*=-1,na.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(na)),c.material.toneMapped=at.getTransfer(v.colorSpace)!==pt,u===v&&d===v.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ct(new Zt(2,2),new hn({name:"BackgroundMaterial",uniforms:ta(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=at.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function lv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let v=[],x=[],M=[];for(let R=0;R<t;R++)v[R]=0,x[R]=0,M[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:x,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let v=0,x=g.length;v<x;v++)g[v]=0}function u(g){d(g,0)}function d(g,v){let x=a.newAttributes,M=a.enabledAttributes,R=a.attributeDivisors;x[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),R[g]!==v&&(n.vertexAttribDivisor(g,v),R[g]=v)}function p(){let g=a.newAttributes,v=a.enabledAttributes;for(let x=0,M=v.length;x<M;x++)v[x]!==g[x]&&(n.disableVertexAttribArray(x),v[x]=0)}function m(g,v,x,M,R,A,F){F===!0?n.vertexAttribIPointer(g,v,x,R,A):n.vertexAttribPointer(g,v,x,M,R,A)}function y(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,v,x,M,R){let A=!1,F=(function(E,U,B){let q=B.wireframe===!0,V=i[E.id];V===void 0&&(V={},i[E.id]=V);let K=V[U.id];K===void 0&&(K={},V[U.id]=K);let j=K[q];return j===void 0&&(j=c(n.createVertexArray()),K[q]=j),j})(M,x,v);a!==F&&(a=F,o(a.object)),A=(function(E,U,B,q){let V=a.attributes,K=U.attributes,j=0,se=B.getAttributes();for(let ie in se)if(se[ie].location>=0){let ce=V[ie],Q=K[ie];if(Q===void 0&&(ie==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),ie==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),ce===void 0||ce.attribute!==Q||Q&&ce.data!==Q.data)return!0;j++}return a.attributesNum!==j||a.index!==q})(g,M,x,R),A&&(function(E,U,B,q){let V={},K=U.attributes,j=0,se=B.getAttributes();for(let ie in se)if(se[ie].location>=0){let ce=K[ie];ce===void 0&&(ie==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),ie==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor));let Q={};Q.attribute=ce,ce&&ce.data&&(Q.data=ce.data),V[ie]=Q,j++}a.attributes=V,a.attributesNum=j,a.index=q})(g,M,x,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,(function(E,U,B,q){h();let V=q.attributes,K=B.getAttributes(),j=U.defaultAttributeValues;for(let se in K){let ie=K[se];if(ie.location>=0){let ce=V[se];if(ce===void 0&&(se==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),se==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor)),ce!==void 0){let Q=ce.normalized,he=ce.itemSize,le=e.get(ce);if(le===void 0)continue;let X=le.buffer,te=le.type,oe=le.bytesPerElement,fe=te===n.INT||te===n.UNSIGNED_INT||ce.gpuType===dc;if(ce.isInterleavedBufferAttribute){let ue=ce.data,T=ue.stride,w=ce.offset;if(ue.isInstancedInterleavedBuffer){for(let O=0;O<ie.locationSize;O++)d(ie.location+O,ue.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let O=0;O<ie.locationSize;O++)u(ie.location+O);n.bindBuffer(n.ARRAY_BUFFER,X);for(let O=0;O<ie.locationSize;O++)m(ie.location+O,he/ie.locationSize,te,Q,T*oe,(w+he/ie.locationSize*O)*oe,fe)}else{if(ce.isInstancedBufferAttribute){for(let ue=0;ue<ie.locationSize;ue++)d(ie.location+ue,ce.meshPerAttribute);E.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ue=0;ue<ie.locationSize;ue++)u(ie.location+ue);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ue=0;ue<ie.locationSize;ue++)m(ie.location+ue,he/ie.locationSize,te,Q,he*oe,he/ie.locationSize*ue*oe,fe)}}else if(j!==void 0){let Q=j[se];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(ie.location,Q);break;case 3:n.vertexAttrib3fv(ie.location,Q);break;case 4:n.vertexAttrib4fv(ie.location,Q);break;default:n.vertexAttrib1fv(ie.location,Q)}}}}p()})(g,v,x,M),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))},reset:y,resetDefaultState:f,dispose:function(){y();for(let g in i){let v=i[g];for(let x in v){let M=v[x];for(let R in M)l(M[R].object),delete M[R];delete v[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let v=i[g.id];for(let x in v){let M=v[x];for(let R in M)l(M[R].object),delete M[R];delete v[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let v in i){let x=i[v];if(x[g.id]===void 0)continue;let M=x[g.id];for(let R in M)l(M[R].object),delete M[R];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function cv(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function hv(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===xn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==ti&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Vn&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function uv(n){let e=this,t=null,i=0,r=!1,a=!1,s=new pi,o=new Ie,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,y=null;if(m!==0){if(y=l.value,p!==!0||y===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(y===null||y.length<f)&&(y=new Float32Array(f));for(let v=0,x=d;v!==m;++v,x+=4)s.copy(h[v]).applyMatrix4(g,o),s.normal.toArray(y,x),y[x+3]=s.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,y}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,y=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!y)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,v=4*g,x=f.clippingState||null;l.value=x,x=c(p,u,v,d);for(let M=0;M!==v;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function dv(n){let e=new WeakMap;function t(r,a){return a===cc?r.mapping=Jr:a===hc&&(r.mapping=Kr),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===cc||a===hc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new qa(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var dm=[.125,.215,.35,.446,.526,.582],fo=20,$u=new lo,pm=new De,Ju=null,Ku=0,Qu=0,ed=!1,ra=(1+Math.sqrt(5))/2,is=1/ra,fm=[new I(-ra,is,0),new I(ra,is,0),new I(-is,0,ra),new I(is,0,ra),new I(0,ra,-is),new I(0,ra,is),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],aa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ju=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ju,Ku,Qu),this._renderer.xr.enabled=ed,e.scissorTest=!1,Tc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Jr||e.mapping===Kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ju=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:yn,format:xn,colorSpace:Vr,depthBuffer:!1},r=mm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mm(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+dm.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>s-4?m=dm[d-s+4-1]:d===0&&(m=0),c.push(m);let y=1/(p-2),f=-y,g=1+y,v=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,M=6,R=3,A=2,F=1,E=new Float32Array(R*M*x),U=new Float32Array(A*M*x),B=new Float32Array(F*M*x);for(let V=0;V<x;V++){let K=V%3*2/3-1,j=V>2?0:-1,se=[K,j,0,K+2/3,j,0,K+2/3,j+1,0,K,j,0,K+2/3,j+1,0,K,j+1,0];E.set(se,R*M*V),U.set(v,A*M*V);let ie=[V,V,V,V,V,V];B.set(ie,F*M*V)}let q=new ut;q.setAttribute("position",new st(E,R)),q.setAttribute("uv",new st(U,A)),q.setAttribute("faceIndex",new st(B,F)),o.push(q),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(fo),h=new I(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:fo,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:hd(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,$u)}_sceneToCubeUV(e,t,i,r){let a=new Ot(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(pm),l.toneMapping=Vi,l.autoClear=!1;let u=new An({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),d=new ct(new Bi,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(pm),p=!0);for(let y=0;y<6;y++){let f=y%3;f===0?(a.up.set(0,s[y],0),a.lookAt(o[y],0,0)):f===1?(a.up.set(0,0,s[y]),a.lookAt(0,o[y],0)):(a.up.set(0,s[y],0),a.lookAt(0,0,o[y]));let g=this._cubeSize;Tc(r,f*g,y>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Jr||e.mapping===Kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gm());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new ct(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Tc(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,$u)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=fm[(r-a-1)%fm.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ct(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,y=isFinite(a)?1+Math.floor(3*m):fo;y>fo&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let f=[],g=0;for(let M=0;M<fo;++M){let R=M/m,A=Math.exp(-R*R/2);f.push(A),M===0?g+=A:M<y&&(g+=2*A)}for(let M=0;M<f.length;M++)f[M]=f[M]/g;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let x=this._sizeLods[r];Tc(t,3*x*(r>v-4?r-v+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,$u)}};function mm(n,e,t){let i=new gn(n,e,t);return i.texture.mapping=uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function gm(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function vm(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function pv(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===cc||a===hc,o=a===Jr||a===Kr;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new aa(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new aa(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function fv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ea("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function mv(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let y=h.array;d=h.version;for(let f=0,g=y.length;f<g;f+=3){let v=y[f+0],x=y[f+1],M=y[f+2];c.push(v,x,x,M,M,v)}}else{if(u===void 0)return;{let y=u.array;d=u.version;for(let f=0,g=y.length/3-1;f<g;f+=3){let v=f+0,x=f+1,M=f+2;c.push(v,x,x,M,M,v)}}}let p=new(qu(c)?Hs:Gs)(c,1);p.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function gv(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function vv(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function yv(n,e,t){let i=new WeakMap,r=new je;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){let E=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,y=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let x=s.attributes.position.count*v,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*M*4*h),A=new ks(R,x,M,h);A.type=Vn,A.needsUpdate=!0;let F=4*v;for(let U=0;U<h;U++){let B=y[U],q=f[U],V=g[U],K=x*M*4*U;for(let j=0;j<B.count;j++){let se=j*F;d===!0&&(r.fromBufferAttribute(B,j),R[K+se+0]=r.x,R[K+se+1]=r.y,R[K+se+2]=r.z,R[K+se+3]=0),p===!0&&(r.fromBufferAttribute(q,j),R[K+se+4]=r.x,R[K+se+5]=r.y,R[K+se+6]=r.z,R[K+se+7]=0),m===!0&&(r.fromBufferAttribute(V,j),R[K+se+8]=r.x,R[K+se+9]=r.y,R[K+se+10]=r.z,R[K+se+11]=V.itemSize===4?r.w:1)}}u={count:h,texture:A,size:new pe(x,M)},i.set(s,u),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function xv(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Fm=new jt,ym=new Ys(1,1),Om=new ks,Bm=new Ha,zm=new Ws,xm=[],_m=[],Mm=new Float32Array(16),Sm=new Float32Array(9),bm=new Float32Array(4);function as(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=xm[r];if(a===void 0&&(a=new Float32Array(r),xm[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=_m[e];t===void 0&&(t=new Int32Array(e),_m[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function Tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;bm.set(i),n.uniformMatrix2fv(this.addr,!1,bm),kt(t,i)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Sm.set(i),n.uniformMatrix3fv(this.addr,!1,Sm),kt(t,i)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Mm.set(i),n.uniformMatrix4fv(this.addr,!1,Mm),kt(t,i)}}function Av(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function Pv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Nv(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(ym.compareFunction=Hu,a=ym):a=Fm,t.setTexture2D(e||a,r)}function Fv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Bm,r)}function Ov(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||zm,r)}function Bv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Om,r)}function zv(n,e){n.uniform1fv(this.addr,e)}function kv(n,e){let t=as(e,this.size,2);n.uniform2fv(this.addr,t)}function Vv(n,e){let t=as(e,this.size,3);n.uniform3fv(this.addr,t)}function Gv(n,e){let t=as(e,this.size,4);n.uniform4fv(this.addr,t)}function Hv(n,e){let t=as(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wv(n,e){let t=as(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qv(n,e){let t=as(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xv(n,e){n.uniform1iv(this.addr,e)}function jv(n,e){n.uniform2iv(this.addr,e)}function Yv(n,e){n.uniform3iv(this.addr,e)}function Zv(n,e){n.uniform4iv(this.addr,e)}function $v(n,e){n.uniform1uiv(this.addr,e)}function Jv(n,e){n.uniform2uiv(this.addr,e)}function Kv(n,e){n.uniform3uiv(this.addr,e)}function Qv(n,e){n.uniform4uiv(this.addr,e)}function e1(n,e,t){let i=this.cache,r=e.length,a=Ac(t,r);zt(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Fm,a[s])}function t1(n,e,t){let i=this.cache,r=e.length,a=Ac(t,r);zt(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Bm,a[s])}function n1(n,e,t){let i=this.cache,r=e.length,a=Ac(t,r);zt(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||zm,a[s])}function i1(n,e,t){let i=this.cache,r=e.length,a=Ac(t,r);zt(i,a)||(n.uniform1iv(this.addr,a),kt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Om,a[s])}var nd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return _v;case 35664:return Mv;case 35665:return Sv;case 35666:return bv;case 35674:return Tv;case 35675:return wv;case 35676:return Ev;case 5124:case 35670:return Av;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Lv;case 5125:return Pv;case 36294:return Iv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}})(t.type)}},id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return zv;case 35664:return kv;case 35665:return Vv;case 35666:return Gv;case 35674:return Hv;case 35675:return Wv;case 35676:return qv;case 5124:case 35670:return Xv;case 35667:case 35671:return jv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return $v;case 36294:return Jv;case 36295:return Kv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}})(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},td=/(\w+)(\])?(\[|\.)?/g;function Tm(n,e){n.seq.push(e),n.map[e.id]=e}function r1(n,e,t){let i=n.name,r=i.length;for(td.lastIndex=0;;){let a=td.exec(i),s=td.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Tm(t,c===void 0?new nd(o,n,e):new id(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new rd(o),Tm(t,h)),t=h}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);r1(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function wm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var a1=0,Em=new Ie;function Am(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function s1(n,e){let t=(function(i){at._getMatrix(Em,at.workingColorSpace,i);let r=`mat3( ${Em.elements.map((a=>a.toFixed(4)))} )`;switch(at.getTransfer(i)){case Os:return[r,"LinearTransferOETF"];case pt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function o1(n,e){let t;switch(e){case Df:t="Linear";break;case Uf:t="Reinhard";break;case Nf:t="Cineon";break;case lc:t="ACESFilmic";break;case Of:t="AgX";break;case Bf:t="Neutral";break;case Ff:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new I;function l1(){return at.getLuminanceCoefficients(wc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${wc.x.toFixed(4)}, ${wc.y.toFixed(4)}, ${wc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mo(n){return n!==""}function Cm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(n){return n.replace(c1,u1)}var h1=new Map;function u1(n,e){let t=We[e];if(t===void 0){let i=h1.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return ad(t)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(n){return n.replace(d1,p1)}function p1(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Pm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function f1(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(q){let V="SHADOWMAP_TYPE_BASIC";return q.shadowMapType===ou?V="SHADOWMAP_TYPE_PCF":q.shadowMapType===ec?V="SHADOWMAP_TYPE_PCF_SOFT":q.shadowMapType===gi&&(V="SHADOWMAP_TYPE_VSM"),V})(t),c=(function(q){let V="ENVMAP_TYPE_CUBE";if(q.envMap)switch(q.envMapMode){case Jr:case Kr:V="ENVMAP_TYPE_CUBE";break;case uo:V="ENVMAP_TYPE_CUBE_UV"}return V})(t),h=(function(q){let V="ENVMAP_MODE_REFLECTION";return q.envMap&&q.envMapMode===Kr&&(V="ENVMAP_MODE_REFRACTION"),V})(t),u=(function(q){let V="ENVMAP_BLENDING_NONE";if(q.envMap)switch(q.combine){case Lf:V="ENVMAP_BLENDING_MULTIPLY";break;case Pf:V="ENVMAP_BLENDING_MIX";break;case If:V="ENVMAP_BLENDING_ADD"}return V})(t),d=(function(q){let V=q.envMapCubeUVHeight;if(V===null)return null;let K=Math.log2(V)-2,j=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,K),112)),texelHeight:j,maxMip:K}})(t),p=(function(q){return[q.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",q.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)})(t),m=(function(q){let V=[];for(let K in q){let j=q[K];j!==!1&&V.push("#define "+K+" "+j)}return V.join(`
`)})(a),y=r.createProgram(),f,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),g.length>0&&(g+=`
`)):(f=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),g=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?We.tonemapping_pars_fragment:"",t.toneMapping!==Vi?o1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,s1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),s=ad(s),s=Cm(s,t),s=Rm(s,t),o=ad(o),o=Cm(o,t),o=Rm(o,t),s=Lm(s),o=Lm(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+f+s,M=v+g+o,R=wm(r,r.VERTEX_SHADER,x),A=wm(r,r.FRAGMENT_SHADER,M);function F(q){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(y).trim(),K=r.getShaderInfoLog(R).trim(),j=r.getShaderInfoLog(A).trim(),se=!0,ie=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,R,A);else{let ce=Am(r,R,"vertex"),Q=Am(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+V+`
`+ce+`
`+Q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):K!==""&&j!==""||(ie=!1);ie&&(q.diagnostics={runnable:se,programLog:V,vertexShader:{log:K,prefix:f},fragmentShader:{log:j,prefix:g}})}r.deleteShader(R),r.deleteShader(A),E=new rs(r,y),U=(function(V,K){let j={},se=V.getProgramParameter(K,V.ACTIVE_ATTRIBUTES);for(let ie=0;ie<se;ie++){let ce=V.getActiveAttrib(K,ie),Q=ce.name,he=1;ce.type===V.FLOAT_MAT2&&(he=2),ce.type===V.FLOAT_MAT3&&(he=3),ce.type===V.FLOAT_MAT4&&(he=4),j[Q]={type:ce.type,location:V.getAttribLocation(K,Q),locationSize:he}}return j})(r,y)}let E,U;r.attachShader(y,R),r.attachShader(y,A),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y),this.getUniforms=function(){return E===void 0&&F(this),E},this.getAttributes=function(){return U===void 0&&F(this),U};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(y,37297)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=A,this}var m1=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new od(e),t.set(e,i)),i}},od=class{constructor(e){this.id=m1++,this.code=e,this.usedTimes=0}};function g1(n,e,t,i,r,a,s){let o=new Vs,l=new sd,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,v,x,M){let R=x.fog,A=M.geometry,F=f.isMeshStandardMaterial?x.environment:null,E=(f.isMeshStandardMaterial?t:e).get(f.envMap||F),U=E&&E.mapping===uo?E.image.height:null,B=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let q=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,V=q!==void 0?q.length:0,K,j,se,ie,ce=0;if(A.morphAttributes.position!==void 0&&(ce=1),A.morphAttributes.normal!==void 0&&(ce=2),A.morphAttributes.color!==void 0&&(ce=3),B){let pn=vi[B];K=pn.vertexShader,j=pn.fragmentShader}else K=f.vertexShader,j=f.fragmentShader,l.update(f),se=l.getVertexShaderID(f),ie=l.getFragmentShaderID(f);let Q=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),le=M.isInstancedMesh===!0,X=M.isBatchedMesh===!0,te=!!f.map,oe=!!f.matcap,fe=!!E,ue=!!f.aoMap,T=!!f.lightMap,w=!!f.bumpMap,O=!!f.normalMap,_=!!f.displacementMap,S=!!f.emissiveMap,C=!!f.metalnessMap,b=!!f.roughnessMap,L=f.anisotropy>0,D=f.clearcoat>0,G=f.dispersion>0,N=f.iridescence>0,W=f.sheen>0,H=f.transmission>0,Z=L&&!!f.anisotropyMap,ve=D&&!!f.clearcoatMap,ye=D&&!!f.clearcoatNormalMap,k=D&&!!f.clearcoatRoughnessMap,Y=N&&!!f.iridescenceMap,ee=N&&!!f.iridescenceThicknessMap,J=W&&!!f.sheenColorMap,re=W&&!!f.sheenRoughnessMap,me=!!f.specularMap,xe=!!f.specularColorMap,Ae=!!f.specularIntensityMap,_e=H&&!!f.transmissionMap,be=H&&!!f.thicknessMap,Le=!!f.gradientMap,qe=!!f.alphaMap,tt=f.alphaTest>0,$e=!!f.alphaHash,Et=!!f.extensions,qt=Vi;f.toneMapped&&(Q!==null&&Q.isXRRenderTarget!==!0||(qt=n.toneMapping));let z={shaderID:B,shaderType:f.type,shaderName:f.name,vertexShader:K,fragmentShader:j,defines:f.defines,customVertexShaderID:se,customFragmentShaderID:ie,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:X,batchingColor:X&&M._colorsTexture!==null,instancing:le,instancingColor:le&&M.instanceColor!==null,instancingMorph:le&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Vr,alphaToCoverage:!!f.alphaToCoverage,map:te,matcap:oe,envMap:fe,envMapMode:fe&&E.mapping,envMapCubeUVHeight:U,aoMap:ue,lightMap:T,bumpMap:w,normalMap:O,displacementMap:d&&_,emissiveMap:S,normalMapObjectSpace:O&&f.normalMapType===Zf,normalMapTangentSpace:O&&f.normalMapType===Yf,metalnessMap:C,roughnessMap:b,anisotropy:L,anisotropyMap:Z,clearcoat:D,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:k,dispersion:G,iridescence:N,iridescenceMap:Y,iridescenceThicknessMap:ee,sheen:W,sheenColorMap:J,sheenRoughnessMap:re,specularMap:me,specularColorMap:xe,specularIntensityMap:Ae,transmission:H,transmissionMap:_e,thicknessMap:be,gradientMap:Le,opaque:f.transparent===!1&&f.blending===co&&f.alphaToCoverage===!1,alphaMap:qe,alphaTest:tt,alphaHash:$e,combine:f.combine,mapUv:te&&y(f.map.channel),aoMapUv:ue&&y(f.aoMap.channel),lightMapUv:T&&y(f.lightMap.channel),bumpMapUv:w&&y(f.bumpMap.channel),normalMapUv:O&&y(f.normalMap.channel),displacementMapUv:_&&y(f.displacementMap.channel),emissiveMapUv:S&&y(f.emissiveMap.channel),metalnessMapUv:C&&y(f.metalnessMap.channel),roughnessMapUv:b&&y(f.roughnessMap.channel),anisotropyMapUv:Z&&y(f.anisotropyMap.channel),clearcoatMapUv:ve&&y(f.clearcoatMap.channel),clearcoatNormalMapUv:ye&&y(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&y(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&y(f.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&y(f.iridescenceThicknessMap.channel),sheenColorMapUv:J&&y(f.sheenColorMap.channel),sheenRoughnessMapUv:re&&y(f.sheenRoughnessMap.channel),specularMapUv:me&&y(f.specularMap.channel),specularColorMapUv:xe&&y(f.specularColorMap.channel),specularIntensityMapUv:Ae&&y(f.specularIntensityMap.channel),transmissionMapUv:_e&&y(f.transmissionMap.channel),thicknessMapUv:be&&y(f.thicknessMap.channel),alphaMapUv:qe&&y(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(O||L),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!A.attributes.uv&&(te||qe),fog:!!R,useFog:f.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:he,skinning:M.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ce,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:te&&f.map.isVideoTexture===!0&&at.getTransfer(f.map.colorSpace)===pt,decodeVideoTextureEmissive:S&&f.emissiveMap.isVideoTexture===!0&&at.getTransfer(f.emissiveMap.colorSpace)===pt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===$t,flipSided:f.side===Ln,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Et&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&f.extensions.multiDraw===!0||X)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)g.push(v),g.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)})(g,f),(function(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],v;if(g){let x=vi[g];v=lm.clone(x.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,g){let v;for(let x=0,M=h.length;x<M;x++){let R=h[x];if(R.cacheKey===g){v=R,++v.usedTimes;break}}return v===void 0&&(v=new f1(n,g,f,a),h.push(v)),v},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function v1(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function y1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Im(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dm(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||y1),i.length>1&&i.sort(o||Im),r.length>1&&r.sort(o||Im)}}}function x1(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Dm,n.set(e,[r])):t>=i.length?(r=new Dm,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function _1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new De};break;case"SpotLight":t={position:new I,direction:new I,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new I,halfWidth:new I,halfHeight:new I}}return n[e.id]=t,t}}}var M1=0;function S1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function b1(n){let e=new _1,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new I);let r=new I,a=new Te,s=new Te;return{setup:function(o){let l=0,c=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let u=0,d=0,p=0,m=0,y=0,f=0,g=0,v=0,x=0,M=0,R=0;o.sort(S1);for(let F=0,E=o.length;F<E;F++){let U=o[F],B=U.color,q=U.intensity,V=U.distance,K=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)l+=B.r*q,c+=B.g*q,h+=B.b*q;else if(U.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(U.sh.coefficients[j],q);R++}else if(U.isDirectionalLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let se=U.shadow,ie=t.get(U);ie.shadowIntensity=se.intensity,ie.shadowBias=se.bias,ie.shadowNormalBias=se.normalBias,ie.shadowRadius=se.radius,ie.shadowMapSize=se.mapSize,i.directionalShadow[u]=ie,i.directionalShadowMap[u]=K,i.directionalShadowMatrix[u]=U.shadow.matrix,f++}i.directional[u]=j,u++}else if(U.isSpotLight){let j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(B).multiplyScalar(q),j.distance=V,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,i.spot[p]=j;let se=U.shadow;if(U.map&&(i.spotLightMap[x]=U.map,x++,se.updateMatrices(U),U.castShadow&&M++),i.spotLightMatrix[p]=se.matrix,U.castShadow){let ie=t.get(U);ie.shadowIntensity=se.intensity,ie.shadowBias=se.bias,ie.shadowNormalBias=se.normalBias,ie.shadowRadius=se.radius,ie.shadowMapSize=se.mapSize,i.spotShadow[p]=ie,i.spotShadowMap[p]=K,v++}p++}else if(U.isRectAreaLight){let j=e.get(U);j.color.copy(B).multiplyScalar(q),j.halfWidth.set(.5*U.width,0,0),j.halfHeight.set(0,.5*U.height,0),i.rectArea[m]=j,m++}else if(U.isPointLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let se=U.shadow,ie=t.get(U);ie.shadowIntensity=se.intensity,ie.shadowBias=se.bias,ie.shadowNormalBias=se.normalBias,ie.shadowRadius=se.radius,ie.shadowMapSize=se.mapSize,ie.shadowCameraNear=se.camera.near,ie.shadowCameraFar=se.camera.far,i.pointShadow[d]=ie,i.pointShadowMap[d]=K,i.pointShadowMatrix[d]=U.shadow.matrix,g++}i.point[d]=j,d++}else if(U.isHemisphereLight){let j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(q),j.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[y]=j,y++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let A=i.hash;A.directionalLength===u&&A.pointLength===d&&A.spotLength===p&&A.rectAreaLength===m&&A.hemiLength===y&&A.numDirectionalShadows===f&&A.numPointShadows===g&&A.numSpotShadows===v&&A.numSpotMaps===x&&A.numLightProbes===R||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=y,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=v+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,A.directionalLength=u,A.pointLength=d,A.spotLength=p,A.rectAreaLength=m,A.hemiLength=y,A.numDirectionalShadows=f,A.numPointShadows=g,A.numSpotShadows=v,A.numSpotMaps=x,A.numLightProbes=R,i.version=M1++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let y=0,f=o.length;y<f;y++){let g=o[y];if(g.isDirectionalLight){let v=i.directional[c];v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),c++}else if(g.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let v=i.rectArea[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(m),p++}}},state:i}}function Um(n){let e=new b1(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function T1(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Um(n),e.set(t,[a])):i>=r.length?(a=new Um(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function w1(n,e,t){let i=new ki,r=new pe,a=new pe,s=new je,o=new Gl({depthPacking:jf}),l=new Hl,c={},h=t.maxTextureSize,u={[Ka]:Ln,[Ln]:Ka,[$t]:$t},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ut;m.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ct(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let g=this.type;function v(A,F){let E=e.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(F,null,E,d,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(F,null,E,p,y,null)}function x(A,F,E,U){let B=null,q=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(q!==void 0)B=q;else if(B=E.isPointLight===!0?l:o,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let V=B.uuid,K=F.uuid,j=c[V];j===void 0&&(j={},c[V]=j);let se=j[K];se===void 0&&(se=B.clone(),j[K]=se,F.addEventListener("dispose",R)),B=se}return B.visible=F.visible,B.wireframe=F.wireframe,B.side=U===gi?F.shadowSide!==null?F.shadowSide:F.side:F.shadowSide!==null?F.shadowSide:u[F.side],B.alphaMap=F.alphaMap,B.alphaTest=F.alphaTest,B.map=F.map,B.clipShadows=F.clipShadows,B.clippingPlanes=F.clippingPlanes,B.clipIntersection=F.clipIntersection,B.displacementMap=F.displacementMap,B.displacementScale=F.displacementScale,B.displacementBias=F.displacementBias,B.wireframeLinewidth=F.wireframeLinewidth,B.linewidth=F.linewidth,E.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(n.properties.get(B).light=E),B}function M(A,F,E,U,B){if(A.visible===!1)return;if(A.layers.test(F.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===gi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let V=e.update(A),K=A.material;if(Array.isArray(K)){let j=V.groups;for(let se=0,ie=j.length;se<ie;se++){let ce=j[se],Q=K[ce.materialIndex];if(Q&&Q.visible){let he=x(A,Q,U,B);A.onBeforeShadow(n,A,F,E,V,he,ce),n.renderBufferDirect(E,null,V,he,A,ce),A.onAfterShadow(n,A,F,E,V,he,ce)}}}else if(K.visible){let j=x(A,K,U,B);A.onBeforeShadow(n,A,F,E,V,j,null),n.renderBufferDirect(E,null,V,j,A,null),A.onAfterShadow(n,A,F,E,V,j,null)}}let q=A.children;for(let V=0,K=q.length;V<K;V++)M(q[V],F,E,U,B)}function R(A){A.target.removeEventListener("dispose",R);for(let F in c){let E=c[F],U=A.target.uuid;U in E&&(E[U].dispose(),delete E[U])}}this.render=function(A,F,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let U=n.getRenderTarget(),B=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),V=n.state;V.setBlending(mr),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let K=g!==gi&&this.type===gi,j=g===gi&&this.type!==gi;for(let se=0,ie=A.length;se<ie;se++){let ce=A[se],Q=ce.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;r.copy(Q.mapSize);let he=Q.getFrameExtents();if(r.multiply(he),a.copy(Q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/he.x),r.x=a.x*he.x,Q.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/he.y),r.y=a.y*he.y,Q.mapSize.y=a.y)),Q.map===null||K===!0||j===!0){let X=this.type!==gi?{minFilter:kn,magFilter:kn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new gn(r.x,r.y,X),Q.map.texture.name=ce.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let le=Q.getViewportCount();for(let X=0;X<le;X++){let te=Q.getViewport(X);s.set(a.x*te.x,a.y*te.y,a.x*te.z,a.y*te.w),V.viewport(s),Q.updateMatrices(ce,X),i=Q.getFrustum(),M(F,E,Q.camera,ce,this.type)}Q.isPointLightShadow!==!0&&this.type===gi&&v(Q,E),Q.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(U,B,q)}}var E1={[tc]:nc,[ic]:sc,[rc]:oc,[ho]:ac,[nc]:tc,[sc]:ic,[oc]:rc,[ac]:ho};function A1(n,e){let t=new function(){let b=!1,L=new je,D=null,G=new je(0,0,0,0);return{setMask:function(N){D===N||b||(n.colorMask(N,N,N,N),D=N)},setLocked:function(N){b=N},setClear:function(N,W,H,Z,ve){ve===!0&&(N*=Z,W*=Z,H*=Z),L.set(N,W,H,Z),G.equals(L)===!1&&(n.clearColor(N,W,H,Z),G.copy(L))},reset:function(){b=!1,D=null,G.set(-1,0,0,0)}}},i=new function(){let b=!1,L=!1,D=null,G=null,N=null;return{setReversed:function(W){if(L!==W){let H=e.get("EXT_clip_control");L?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT);let Z=N;N=null,this.setClear(Z)}L=W},getReversed:function(){return L},setTest:function(W){W?fe(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(W){D===W||b||(n.depthMask(W),D=W)},setFunc:function(W){if(L&&(W=E1[W]),G!==W){switch(W){case tc:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case ho:n.depthFunc(n.LEQUAL);break;case rc:n.depthFunc(n.EQUAL);break;case ac:n.depthFunc(n.GEQUAL);break;case sc:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}G=W}},setLocked:function(W){b=W},setClear:function(W){N!==W&&(L&&(W=1-W),n.clearDepth(W),N=W)},reset:function(){b=!1,D=null,G=null,N=null,L=!1}}},r=new function(){let b=!1,L=null,D=null,G=null,N=null,W=null,H=null,Z=null,ve=null;return{setTest:function(ye){b||(ye?fe(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(ye){L===ye||b||(n.stencilMask(ye),L=ye)},setFunc:function(ye,k,Y){D===ye&&G===k&&N===Y||(n.stencilFunc(ye,k,Y),D=ye,G=k,N=Y)},setOp:function(ye,k,Y){W===ye&&H===k&&Z===Y||(n.stencilOp(ye,k,Y),W=ye,H=k,Z=Y)},setLocked:function(ye){b=ye},setClear:function(ye){ve!==ye&&(n.clearStencil(ye),ve=ye)},reset:function(){b=!1,L=null,D=null,G=null,N=null,W=null,H=null,Z=null,ve=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,y=null,f=null,g=null,v=null,x=null,M=new De(0,0,0),R=0,A=!1,F=null,E=null,U=null,B=null,q=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,j=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(se)[1]),K=j>=1):se.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),K=j>=2);let ie=null,ce={},Q=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),le=new je().fromArray(Q),X=new je().fromArray(he);function te(b,L,D,G){let N=new Uint8Array(4),W=n.createTexture();n.bindTexture(b,W),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<D;H++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(L,0,n.RGBA,1,1,G,0,n.RGBA,n.UNSIGNED_BYTE,N):n.texImage2D(L+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,N);return W}let oe={};function fe(b){o[b]!==!0&&(n.enable(b),o[b]=!0)}function ue(b){o[b]!==!1&&(n.disable(b),o[b]=!1)}oe[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),fe(n.DEPTH_TEST),i.setFunc(ho),_(!1),S(su),fe(n.CULL_FACE),O(mr);let T={[Qa]:n.FUNC_ADD,[uf]:n.FUNC_SUBTRACT,[df]:n.FUNC_REVERSE_SUBTRACT};T[pf]=n.MIN,T[ff]=n.MAX;let w={[mf]:n.ZERO,[gf]:n.ONE,[vf]:n.SRC_COLOR,[xf]:n.SRC_ALPHA,[wf]:n.SRC_ALPHA_SATURATE,[bf]:n.DST_COLOR,[Mf]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[_f]:n.ONE_MINUS_SRC_ALPHA,[Tf]:n.ONE_MINUS_DST_COLOR,[Sf]:n.ONE_MINUS_DST_ALPHA,[Ef]:n.CONSTANT_COLOR,[Af]:n.ONE_MINUS_CONSTANT_COLOR,[Cf]:n.CONSTANT_ALPHA,[Rf]:n.ONE_MINUS_CONSTANT_ALPHA};function O(b,L,D,G,N,W,H,Z,ve,ye){if(b!==mr){if(d===!1&&(fe(n.BLEND),d=!0),b===hf)N=N||L,W=W||D,H=H||G,L===m&&N===g||(n.blendEquationSeparate(T[L],T[N]),m=L,g=N),D===y&&G===f&&W===v&&H===x||(n.blendFuncSeparate(w[D],w[G],w[W],w[H]),y=D,f=G,v=W,x=H),Z.equals(M)!==!1&&ve===R||(n.blendColor(Z.r,Z.g,Z.b,ve),M.copy(Z),R=ve),p=b,A=!1;else if(b!==p||ye!==A){if(m===Qa&&g===Qa||(n.blendEquation(n.FUNC_ADD),m=Qa,g=Qa),ye)switch(b){case co:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lu:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}y=null,f=null,v=null,x=null,M.set(0,0,0),R=0,p=b,A=ye}}else d===!0&&(ue(n.BLEND),d=!1)}function _(b){F!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),F=b)}function S(b){b!==lf?(fe(n.CULL_FACE),b!==E&&(b===su?n.cullFace(n.BACK):b===cf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),E=b}function C(b,L,D){b?(fe(n.POLYGON_OFFSET_FILL),B===L&&q===D||(n.polygonOffset(L,D),B=L,q=D)):ue(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:fe,disable:ue,bindFramebuffer:function(b,L){return l[b]!==L&&(n.bindFramebuffer(b,L),l[b]=L,b===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=L),b===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(b,L){let D=h,G=!1;if(b){D=c.get(L),D===void 0&&(D=[],c.set(L,D));let N=b.textures;if(D.length!==N.length||D[0]!==n.COLOR_ATTACHMENT0){for(let W=0,H=N.length;W<H;W++)D[W]=n.COLOR_ATTACHMENT0+W;D.length=N.length,G=!0}}else D[0]!==n.BACK&&(D[0]=n.BACK,G=!0);G&&n.drawBuffers(D)},useProgram:function(b){return u!==b&&(n.useProgram(b),u=b,!0)},setBlending:O,setMaterial:function(b,L){b.side===$t?ue(n.CULL_FACE):fe(n.CULL_FACE);let D=b.side===Ln;L&&(D=!D),_(D),b.blending===co&&b.transparent===!1?O(mr):O(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),t.setMask(b.colorWrite);let G=b.stencilWrite;r.setTest(G),G&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),C(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:_,setCullFace:S,setLineWidth:function(b){b!==U&&(K&&n.lineWidth(b),U=b)},setPolygonOffset:C,setScissorTest:function(b){b?fe(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=n.TEXTURE0+V-1),ie!==b&&(n.activeTexture(b),ie=b)},bindTexture:function(b,L,D){D===void 0&&(D=ie===null?n.TEXTURE0+V-1:ie);let G=ce[D];G===void 0&&(G={type:void 0,texture:void 0},ce[D]=G),G.type===b&&G.texture===L||(ie!==D&&(n.activeTexture(D),ie=D),n.bindTexture(b,L||oe[b]),G.type=b,G.texture=L)},unbindTexture:function(){let b=ce[ie];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,L){let D=s.get(L);D===void 0&&(D=new WeakMap,s.set(L,D));let G=D.get(b);G===void 0&&(G=n.getUniformBlockIndex(L,b.name),D.set(b,G))},uniformBlockBinding:function(b,L){let D=s.get(L).get(b);a.get(L)!==D&&(n.uniformBlockBinding(L,D,b.__bindingPointIndex),a.set(L,D))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){le.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),le.copy(b))},viewport:function(b){X.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),X.copy(b))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},ie=null,ce={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,y=null,f=null,g=null,v=null,x=null,M=new De(0,0,0),R=0,A=!1,F=null,E=null,U=null,B=null,q=null,le.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function C1(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return p?new OffscreenCanvas(T,w):Ga("canvas")}function y(T,w,O){let _=1,S=ue(T);if((S.width>O||S.height>O)&&(_=O/Math.max(S.width,S.height)),_<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let C=Math.floor(_*S.width),b=Math.floor(_*S.height);u===void 0&&(u=m(C,b));let L=w?m(C,b):u;return L.width=C,L.height=b,L.getContext("2d").drawImage(T,0,0,C,b),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+C+"x"+b+")."),L}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),T}return T}function f(T){return T.generateMipmaps}function g(T){n.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(T,w,O,_,S=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let C=w;if(w===n.RED&&(O===n.FLOAT&&(C=n.R32F),O===n.HALF_FLOAT&&(C=n.R16F),O===n.UNSIGNED_BYTE&&(C=n.R8)),w===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(C=n.R8UI),O===n.UNSIGNED_SHORT&&(C=n.R16UI),O===n.UNSIGNED_INT&&(C=n.R32UI),O===n.BYTE&&(C=n.R8I),O===n.SHORT&&(C=n.R16I),O===n.INT&&(C=n.R32I)),w===n.RG&&(O===n.FLOAT&&(C=n.RG32F),O===n.HALF_FLOAT&&(C=n.RG16F),O===n.UNSIGNED_BYTE&&(C=n.RG8)),w===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(C=n.RG8UI),O===n.UNSIGNED_SHORT&&(C=n.RG16UI),O===n.UNSIGNED_INT&&(C=n.RG32UI),O===n.BYTE&&(C=n.RG8I),O===n.SHORT&&(C=n.RG16I),O===n.INT&&(C=n.RG32I)),w===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(C=n.RGB8UI),O===n.UNSIGNED_SHORT&&(C=n.RGB16UI),O===n.UNSIGNED_INT&&(C=n.RGB32UI),O===n.BYTE&&(C=n.RGB8I),O===n.SHORT&&(C=n.RGB16I),O===n.INT&&(C=n.RGB32I)),w===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(C=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(C=n.RGBA16UI),O===n.UNSIGNED_INT&&(C=n.RGBA32UI),O===n.BYTE&&(C=n.RGBA8I),O===n.SHORT&&(C=n.RGBA16I),O===n.INT&&(C=n.RGBA32I)),w===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(C=n.RGB9_E5),w===n.RGBA){let b=S?Os:at.getTransfer(_);O===n.FLOAT&&(C=n.RGBA32F),O===n.HALF_FLOAT&&(C=n.RGBA16F),O===n.UNSIGNED_BYTE&&(C=b===pt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(C=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(C=n.RGB5_A1)}return C!==n.R16F&&C!==n.R32F&&C!==n.RG16F&&C!==n.RG32F&&C!==n.RGBA16F&&C!==n.RGBA32F||e.get("EXT_color_buffer_float"),C}function M(T,w){let O;return T?w===null||w===gr||w===ts?O=n.DEPTH24_STENCIL8:w===Vn?O=n.DEPTH32F_STENCIL8:w===es&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===gr||w===ts?O=n.DEPTH_COMPONENT24:w===Vn?O=n.DEPTH_COMPONENT32F:w===es&&(O=n.DEPTH_COMPONENT16),O}function R(T,w){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==kn&&T.minFilter!==wn?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function A(T){let w=T.target;w.removeEventListener("dispose",A),(function(O){let _=i.get(O);if(_.__webglInit===void 0)return;let S=O.source,C=d.get(S);if(C){let b=C[_.__cacheKey];b.usedTimes--,b.usedTimes===0&&E(O),Object.keys(C).length===0&&d.delete(S)}i.remove(O)})(w),w.isVideoTexture&&h.delete(w)}function F(T){let w=T.target;w.removeEventListener("dispose",F),(function(O){let _=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(_.__webglFramebuffer[C]))for(let b=0;b<_.__webglFramebuffer[C].length;b++)n.deleteFramebuffer(_.__webglFramebuffer[C][b]);else n.deleteFramebuffer(_.__webglFramebuffer[C]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[C])}else{if(Array.isArray(_.__webglFramebuffer))for(let C=0;C<_.__webglFramebuffer.length;C++)n.deleteFramebuffer(_.__webglFramebuffer[C]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let C=0;C<_.__webglColorRenderbuffer.length;C++)_.__webglColorRenderbuffer[C]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[C]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let S=O.textures;for(let C=0,b=S.length;C<b;C++){let L=i.get(S[C]);L.__webglTexture&&(n.deleteTexture(L.__webglTexture),s.memory.textures--),i.remove(S[C])}i.remove(O)})(w)}function E(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let O=T.source;delete d.get(O)[w.__cacheKey],s.memory.textures--}let U=0;function B(T,w){let O=i.get(T);if(T.isVideoTexture&&(function(_){let S=s.render.frame;h.get(_)!==S&&(h.set(_,S),_.update())})(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let _=T.image;if(_===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(_.complete!==!1)return void ie(O,T,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+w)}let q={[cr]:n.REPEAT,[za]:n.CLAMP_TO_EDGE,[Ml]:n.MIRRORED_REPEAT},V={[kn]:n.NEAREST,[kf]:n.NEAREST_MIPMAP_NEAREST,[po]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[uc]:n.LINEAR_MIPMAP_NEAREST,[Qr]:n.LINEAR_MIPMAP_LINEAR},K={[$f]:n.NEVER,[nm]:n.ALWAYS,[Jf]:n.LESS,[Hu]:n.LEQUAL,[Kf]:n.EQUAL,[tm]:n.GEQUAL,[Qf]:n.GREATER,[em]:n.NOTEQUAL};function j(T,w){if(w.type!==Vn||e.has("OES_texture_float_linear")!==!1||w.magFilter!==wn&&w.magFilter!==uc&&w.magFilter!==po&&w.magFilter!==Qr&&w.minFilter!==wn&&w.minFilter!==uc&&w.minFilter!==po&&w.minFilter!==Qr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,q[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,q[w.wrapT]),T!==n.TEXTURE_3D&&T!==n.TEXTURE_2D_ARRAY||n.texParameteri(T,n.TEXTURE_WRAP_R,q[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,V[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,K[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kn||w.minFilter!==po&&w.minFilter!==Qr||w.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function se(T,w){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",A));let _=w.source,S=d.get(_);S===void 0&&(S={},d.set(_,S));let C=(function(b){let L=[];return L.push(b.wrapS),L.push(b.wrapT),L.push(b.wrapR||0),L.push(b.magFilter),L.push(b.minFilter),L.push(b.anisotropy),L.push(b.internalFormat),L.push(b.format),L.push(b.type),L.push(b.generateMipmaps),L.push(b.premultiplyAlpha),L.push(b.flipY),L.push(b.unpackAlignment),L.push(b.colorSpace),L.join()})(w);if(C!==T.__cacheKey){S[C]===void 0&&(S[C]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,O=!0),S[C].usedTimes++;let b=S[T.__cacheKey];b!==void 0&&(S[T.__cacheKey].usedTimes--,b.usedTimes===0&&E(w)),T.__cacheKey=C,T.__webglTexture=S[C].texture}return O}function ie(T,w,O){let _=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_=n.TEXTURE_3D);let S=se(T,w),C=w.source;t.bindTexture(_,T.__webglTexture,n.TEXTURE0+O);let b=i.get(C);if(C.version!==b.__version||S===!0){t.activeTexture(n.TEXTURE0+O);let L=at.getPrimaries(at.workingColorSpace),D=w.colorSpace===Gi?null:at.getPrimaries(w.colorSpace),G=w.colorSpace===Gi||L===D?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let N=y(w.image,!1,r.maxTextureSize);N=fe(w,N);let W=a.convert(w.format,w.colorSpace),H=a.convert(w.type),Z,ve=x(w.internalFormat,W,H,w.colorSpace,w.isVideoTexture);j(_,w);let ye=w.mipmaps,k=w.isVideoTexture!==!0,Y=b.__version===void 0||S===!0,ee=C.dataReady,J=R(w,N);if(w.isDepthTexture)ve=M(w.format===kr,w.type),Y&&(k?t.texStorage2D(n.TEXTURE_2D,1,ve,N.width,N.height):t.texImage2D(n.TEXTURE_2D,0,ve,N.width,N.height,0,W,H,null));else if(w.isDataTexture)if(ye.length>0){k&&Y&&t.texStorage2D(n.TEXTURE_2D,J,ve,ye[0].width,ye[0].height);for(let re=0,me=ye.length;re<me;re++)Z=ye[re],k?ee&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,W,H,Z.data):t.texImage2D(n.TEXTURE_2D,re,ve,Z.width,Z.height,0,W,H,Z.data);w.generateMipmaps=!1}else k?(Y&&t.texStorage2D(n.TEXTURE_2D,J,ve,N.width,N.height),ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,W,H,N.data)):t.texImage2D(n.TEXTURE_2D,0,ve,N.width,N.height,0,W,H,N.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&Y&&t.texStorage3D(n.TEXTURE_2D_ARRAY,J,ve,ye[0].width,ye[0].height,N.depth);for(let re=0,me=ye.length;re<me;re++)if(Z=ye[re],w.format!==xn)if(W!==null)if(k){if(ee)if(w.layerUpdates.size>0){let xe=Zu(Z.width,Z.height,w.format,w.type);for(let Ae of w.layerUpdates){let _e=Z.data.subarray(Ae*xe/Z.data.BYTES_PER_ELEMENT,(Ae+1)*xe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Ae,Z.width,Z.height,1,W,_e)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,N.depth,W,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,ve,Z.width,Z.height,N.depth,0,Z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,N.depth,W,H,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,ve,Z.width,Z.height,N.depth,0,W,H,Z.data)}else{k&&Y&&t.texStorage2D(n.TEXTURE_2D,J,ve,ye[0].width,ye[0].height);for(let re=0,me=ye.length;re<me;re++)Z=ye[re],w.format!==xn?W!==null?k?ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,W,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,re,ve,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ee&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,W,H,Z.data):t.texImage2D(n.TEXTURE_2D,re,ve,Z.width,Z.height,0,W,H,Z.data)}else if(w.isDataArrayTexture)if(k){if(Y&&t.texStorage3D(n.TEXTURE_2D_ARRAY,J,ve,N.width,N.height,N.depth),ee)if(w.layerUpdates.size>0){let re=Zu(N.width,N.height,w.format,w.type);for(let me of w.layerUpdates){let xe=N.data.subarray(me*re/N.data.BYTES_PER_ELEMENT,(me+1)*re/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,N.width,N.height,1,W,H,xe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,W,H,N.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,N.width,N.height,N.depth,0,W,H,N.data);else if(w.isData3DTexture)k?(Y&&t.texStorage3D(n.TEXTURE_3D,J,ve,N.width,N.height,N.depth),ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,W,H,N.data)):t.texImage3D(n.TEXTURE_3D,0,ve,N.width,N.height,N.depth,0,W,H,N.data);else if(w.isFramebufferTexture){if(Y)if(k)t.texStorage2D(n.TEXTURE_2D,J,ve,N.width,N.height);else{let re=N.width,me=N.height;for(let xe=0;xe<J;xe++)t.texImage2D(n.TEXTURE_2D,xe,ve,re,me,0,W,H,null),re>>=1,me>>=1}}else if(ye.length>0){if(k&&Y){let re=ue(ye[0]);t.texStorage2D(n.TEXTURE_2D,J,ve,re.width,re.height)}for(let re=0,me=ye.length;re<me;re++)Z=ye[re],k?ee&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,W,H,Z):t.texImage2D(n.TEXTURE_2D,re,ve,W,H,Z);w.generateMipmaps=!1}else if(k){if(Y){let re=ue(N);t.texStorage2D(n.TEXTURE_2D,J,ve,re.width,re.height)}ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,W,H,N)}else t.texImage2D(n.TEXTURE_2D,0,ve,W,H,N);f(w)&&g(_),b.__version=C.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function ce(T,w,O,_,S,C){let b=a.convert(O.format,O.colorSpace),L=a.convert(O.type),D=x(O.internalFormat,b,L,O.colorSpace),G=i.get(w),N=i.get(O);if(N.__renderTarget=w,!G.__hasExternalTextures){let W=Math.max(1,w.width>>C),H=Math.max(1,w.height>>C);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?t.texImage3D(S,C,D,W,H,w.depth,0,b,L,null):t.texImage2D(S,C,D,W,H,0,b,L,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),oe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_,S,N.__webglTexture,0,te(w)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_,S,N.__webglTexture,C),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(T,w,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let _=w.depthTexture,S=_&&_.isDepthTexture?_.type:null,C=M(w.stencilBuffer,S),b=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=te(w);oe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L,C,w.width,w.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,L,C,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,C,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,T)}else{let _=w.textures;for(let S=0;S<_.length;S++){let C=_[S],b=a.convert(C.format,C.colorSpace),L=a.convert(C.type),D=x(C.internalFormat,b,L,C.colorSpace),G=te(w);O&&oe(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,D,w.width,w.height):oe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,D,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,D,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(T){let w=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let _=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_){let S=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_.removeEventListener("dispose",S)};_.addEventListener("dispose",S),w.__depthDisposeCallback=S}w.__boundDepthTexture=_}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(_,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,_),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=i.get(S.depthTexture);C.__renderTarget=S,C.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let b=C.__webglTexture,L=te(S);if(S.depthTexture.format===ka)oe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,b,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,b,0);else{if(S.depthTexture.format!==kr)throw new Error("Unknown depthTexture format");oe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,b,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,b,0)}})(w.__webglFramebuffer,T)}else if(O){w.__webglDepthbuffer=[];for(let _=0;_<6;_++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[_]),w.__webglDepthbuffer[_]===void 0)w.__webglDepthbuffer[_]=n.createRenderbuffer(),Q(w.__webglDepthbuffer[_],T,!1);else{let S=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer[_];n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,C)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Q(w.__webglDepthbuffer,T,!1);else{let _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,S),n.framebufferRenderbuffer(n.FRAMEBUFFER,_,n.RENDERBUFFER,S)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let le=[],X=[];function te(T){return Math.min(r.maxSamples,T.samples)}function oe(T){let w=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fe(T,w){let O=T.colorSpace,_=T.format,S=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Vr&&O!==Gi&&(at.getTransfer(O)===pt?_===xn&&S===ti||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function ue(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=U;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),U+=1,T},this.resetTextureUnits=function(){U=0},this.setTexture2D=B,this.setTexture2DArray=function(T,w){let O=i.get(T);T.version>0&&O.__version!==T.version?ie(O,T,w):t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+w)},this.setTexture3D=function(T,w){let O=i.get(T);T.version>0&&O.__version!==T.version?ie(O,T,w):t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+w)},this.setTextureCube=function(T,w){let O=i.get(T);T.version>0&&O.__version!==T.version?(function(_,S,C){if(S.image.length!==6)return;let b=se(_,S),L=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture,n.TEXTURE0+C);let D=i.get(L);if(L.version!==D.__version||b===!0){t.activeTexture(n.TEXTURE0+C);let G=at.getPrimaries(at.workingColorSpace),N=S.colorSpace===Gi?null:at.getPrimaries(S.colorSpace),W=S.colorSpace===Gi||G===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let H=S.isCompressedTexture||S.image[0].isCompressedTexture,Z=S.image[0]&&S.image[0].isDataTexture,ve=[];for(let _e=0;_e<6;_e++)ve[_e]=H||Z?Z?S.image[_e].image:S.image[_e]:y(S.image[_e],!0,r.maxCubemapSize),ve[_e]=fe(S,ve[_e]);let ye=ve[0],k=a.convert(S.format,S.colorSpace),Y=a.convert(S.type),ee=x(S.internalFormat,k,Y,S.colorSpace),J=S.isVideoTexture!==!0,re=D.__version===void 0||b===!0,me=L.dataReady,xe,Ae=R(S,ye);if(j(n.TEXTURE_CUBE_MAP,S),H){J&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ee,ye.width,ye.height);for(let _e=0;_e<6;_e++){xe=ve[_e].mipmaps;for(let be=0;be<xe.length;be++){let Le=xe[be];S.format!==xn?k!==null?J?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be,0,0,Le.width,Le.height,k,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be,ee,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be,0,0,Le.width,Le.height,k,Y,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be,ee,Le.width,Le.height,0,k,Y,Le.data)}}}else{if(xe=S.mipmaps,J&&re){xe.length>0&&Ae++;let _e=ue(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ee,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Z){J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ve[_e].width,ve[_e].height,k,Y,ve[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ee,ve[_e].width,ve[_e].height,0,k,Y,ve[_e].data);for(let be=0;be<xe.length;be++){let Le=xe[be].image[_e].image;J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be+1,0,0,Le.width,Le.height,k,Y,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be+1,ee,Le.width,Le.height,0,k,Y,Le.data)}}else{J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,k,Y,ve[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ee,k,Y,ve[_e]);for(let be=0;be<xe.length;be++){let Le=xe[be];J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be+1,0,0,k,Y,Le.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be+1,ee,k,Y,Le.image[_e])}}}f(S)&&g(n.TEXTURE_CUBE_MAP),D.__version=L.version,S.onUpdate&&S.onUpdate(S)}_.__version=S.version})(O,T,w):t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+w)},this.rebindTextures=function(T,w,O){let _=i.get(T);w!==void 0&&ce(_.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&he(T)},this.setupRenderTarget=function(T){let w=T.texture,O=i.get(T),_=i.get(w);T.addEventListener("dispose",F);let S=T.textures,C=T.isWebGLCubeRenderTarget===!0,b=S.length>1;if(b||(_.__webglTexture===void 0&&(_.__webglTexture=n.createTexture()),_.__version=w.version,s.memory.textures++),C){O.__webglFramebuffer=[];for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[L]=[];for(let D=0;D<w.mipmaps.length;D++)O.__webglFramebuffer[L][D]=n.createFramebuffer()}else O.__webglFramebuffer[L]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let L=0;L<w.mipmaps.length;L++)O.__webglFramebuffer[L]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(b)for(let L=0,D=S.length;L<D;L++){let G=i.get(S[L]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&oe(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let L=0;L<S.length;L++){let D=S[L];O.__webglColorRenderbuffer[L]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[L]);let G=a.convert(D.format,D.colorSpace),N=a.convert(D.type),W=x(D.internalFormat,G,N,D.colorSpace,T.isXRRenderTarget===!0),H=te(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,W,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+L,n.RENDERBUFFER,O.__webglColorRenderbuffer[L])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(C){t.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture),j(n.TEXTURE_CUBE_MAP,w);for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0)for(let D=0;D<w.mipmaps.length;D++)ce(O.__webglFramebuffer[L][D],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,D);else ce(O.__webglFramebuffer[L],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);f(w)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(b){for(let L=0,D=S.length;L<D;L++){let G=S[L],N=i.get(G);t.bindTexture(n.TEXTURE_2D,N.__webglTexture),j(n.TEXTURE_2D,G),ce(O.__webglFramebuffer,T,G,n.COLOR_ATTACHMENT0+L,n.TEXTURE_2D,0),f(G)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let L=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,_.__webglTexture),j(L,w),w.mipmaps&&w.mipmaps.length>0)for(let D=0;D<w.mipmaps.length;D++)ce(O.__webglFramebuffer[D],T,w,n.COLOR_ATTACHMENT0,L,D);else ce(O.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,L,0);f(w)&&g(L),t.unbindTexture()}T.depthBuffer&&he(T)},this.updateRenderTargetMipmap=function(T){let w=T.textures;for(let O=0,_=w.length;O<_;O++){let S=w[O];if(f(S)){let C=v(T),b=i.get(S).__webglTexture;t.bindTexture(C,b),g(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(oe(T)===!1){let w=T.textures,O=T.width,_=T.height,S=n.COLOR_BUFFER_BIT,C=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,b=i.get(T),L=w.length>1;if(L)for(let D=0;D<w.length;D++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,b.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,b.__webglFramebuffer);for(let D=0;D<w.length;D++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),L){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,b.__webglColorRenderbuffer[D]);let G=i.get(w[D]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,O,_,0,0,O,_,S,n.NEAREST),l===!0&&(le.length=0,X.length=0,le.push(n.COLOR_ATTACHMENT0+D),T.depthBuffer&&T.resolveDepthBuffer===!1&&(le.push(C),X.push(C),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,X)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),L)for(let D=0;D<w.length;D++){t.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,b.__webglColorRenderbuffer[D]);let G=i.get(w[D]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.TEXTURE_2D,G,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,b.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=oe}function R1(n,e){return{convert:function(t,i=Gi){let r,a=at.getTransfer(i);if(t===ti)return n.UNSIGNED_BYTE;if(t===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(t===fc)return n.UNSIGNED_SHORT_5_5_5_1;if(t===fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===du)return n.BYTE;if(t===pu)return n.SHORT;if(t===es)return n.UNSIGNED_SHORT;if(t===dc)return n.INT;if(t===gr)return n.UNSIGNED_INT;if(t===Vn)return n.FLOAT;if(t===yn)return n.HALF_FLOAT;if(t===Vf)return n.ALPHA;if(t===Gf)return n.RGB;if(t===xn)return n.RGBA;if(t===Hf)return n.LUMINANCE;if(t===Wf)return n.LUMINANCE_ALPHA;if(t===ka)return n.DEPTH_COMPONENT;if(t===kr)return n.DEPTH_STENCIL;if(t===ns)return n.RED;if(t===mc)return n.RED_INTEGER;if(t===qf)return n.RG;if(t===mu)return n.RG_INTEGER;if(t===gu)return n.RGBA_INTEGER;if(t===gc||t===vc||t===yc||t===xc)if(a===pt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===gc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===gc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===vu||t===yu||t===xu||t===_u){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===xu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===_u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Mu||t===Su||t===bu){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Mu||t===Su)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===bu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Tu||t===wu||t===Eu||t===Au||t===Cu||t===Ru||t===Lu||t===Pu||t===Iu||t===Du||t===Uu||t===Nu||t===Fu||t===Ou){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Tu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===wu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Eu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Au)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Cu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ru)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Lu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Pu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Iu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Du)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Uu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Nu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Fu)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ou)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===_c||t===Bu||t===zu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===_c)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Xf||t===ku||t===Vu||t===Gu){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(t===ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Vu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ts?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var L1={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),g=this._getHandJoint(c,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new jt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends Oi{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,y=new ld,f=t.getContextAttributes(),g=null,v=null,x=[],M=[],R=new pe,A=null,F=new Ot;F.viewport=new je;let E=new Ot;E.viewport=new je;let U=[F,E],B=new Ql,q=null,V=null;function K(X){let te=M.indexOf(X.inputSource);if(te===-1)return;let oe=x[te];oe!==void 0&&(oe.update(X.inputSource,X.frame,c||s),oe.dispatchEvent({type:X.type,data:X.inputSource}))}function j(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",se);for(let X=0;X<x.length;X++){let te=M[X];te!==null&&(M[X]=null,x[X].disconnect(te))}q=null,V=null,y.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,v=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}function se(X){for(let te=0;te<X.removed.length;te++){let oe=X.removed[te],fe=M.indexOf(oe);fe>=0&&(M[fe]=null,x[fe].disconnect(oe))}for(let te=0;te<X.added.length;te++){let oe=X.added[te],fe=M.indexOf(oe);if(fe===-1){for(let T=0;T<x.length;T++){if(T>=M.length){M.push(oe),fe=T;break}if(M[T]===null){M[T]=oe,fe=T;break}}if(fe===-1)break}let ue=x[fe];ue&&ue.connect(oe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=x[X];return te===void 0&&(te=new go,x[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=x[X];return te===void 0&&(te=new go,x[X]=te),te.getGripSpace()},this.getHand=function(X){let te=x[X];return te===void 0&&(te=new go,x[X]=te),te.getHandSpace()},this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",j),r.addEventListener("inputsourceschange",se),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let te=null,oe=null,fe=null;f.depth&&(fe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=f.stencil?kr:ka,oe=f.stencil?ts:gr);let ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new gn(d.textureWidth,d.textureHeight,{format:xn,type:ti,depthTexture:new Ys(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new gn(p.framebufferWidth,p.framebufferHeight,{format:xn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};let ie=new I,ce=new I;function Q(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let te=X.near,oe=X.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(oe=y.depthFar)),B.near=E.near=F.near=te,B.far=E.far=F.far=oe,q===B.near&&V===B.far||(r.updateRenderState({depthNear:B.near,depthFar:B.far}),q=B.near,V=B.far),F.layers.mask=2|X.layers.mask,E.layers.mask=4|X.layers.mask,B.layers.mask=F.layers.mask|E.layers.mask;let fe=X.parent,ue=B.cameras;Q(B,fe);for(let T=0;T<ue.length;T++)Q(ue[T],fe);ue.length===2?(function(T,w,O){ie.setFromMatrixPosition(w.matrixWorld),ce.setFromMatrixPosition(O.matrixWorld);let _=ie.distanceTo(ce),S=w.projectionMatrix.elements,C=O.projectionMatrix.elements,b=S[14]/(S[10]-1),L=S[14]/(S[10]+1),D=(S[9]+1)/S[5],G=(S[9]-1)/S[5],N=(S[8]-1)/S[0],W=(C[8]+1)/C[0],H=b*N,Z=b*W,ve=_/(-N+W),ye=ve*-N;if(w.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(ye),T.translateZ(ve),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),S[10]===-1)T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let k=b+ve,Y=L+ve,ee=H-ye,J=Z+(_-ye),re=D*L/Y*k,me=G*L/Y*k;T.projectionMatrix.makePerspective(ee,J,re,me,k,Y),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(B,F,E):B.projectionMatrix.copy(F.projectionMatrix),(function(T,w,O){O===null?T.matrix.copy(w.matrixWorld):(T.matrix.copy(O.matrixWorld),T.matrix.invert(),T.matrix.multiply(w.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Va*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(X,B,fe)},this.getCamera=function(){return B},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(B)};let he=null,le=new Nm;le.setAnimationLoop((function(X,te){if(h=te.getViewerPose(c||s),m=te,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let fe=!1;oe.length!==B.cameras.length&&(B.cameras.length=0,fe=!0);for(let T=0;T<oe.length;T++){let w=oe[T],O=null;if(p!==null)O=p.getViewport(w);else{let S=u.getViewSubImage(d,w);O=S.viewport,T===0&&(e.setRenderTargetTextures(v,S.colorTexture,d.ignoreDepthValues?void 0:S.depthStencilTexture),e.setRenderTarget(v))}let _=U[T];_===void 0&&(_=new Ot,_.layers.enable(T),_.viewport=new je,U[T]=_),_.matrix.fromArray(w.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.projectionMatrix.fromArray(w.projectionMatrix),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),_.viewport.set(O.x,O.y,O.width,O.height),T===0&&(B.matrix.copy(_.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),fe===!0&&B.cameras.push(_)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let T=u.getDepthInformation(oe[0]);T&&T.isValid&&T.texture&&y.init(e,T,r.renderState)}}for(let oe=0;oe<x.length;oe++){let fe=M[oe],ue=x[oe];fe!==null&&ue!==void 0&&ue.update(fe,te,c||s)}he&&he(X,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null})),this.setAnimationLoop=function(X){he=X},this.dispose=function(){}}},ia=new Bt,P1=new Te;function I1(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Ln&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Ln&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,ia.copy(l),ia.x*=-1,ia.y*=-1,ia.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ia.y*=-1,ia.z*=-1),r.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(ia)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Xu(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ln&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function D1(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let y=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let g=m[f];if(typeof y=="number"||typeof y=="boolean"){if(g!==y)return m[f]=y,!0}else if(g.equals(y)===!1)return g.copy(y),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,v=0,x=16;for(let R=0,A=g.length;R<A;R++){let F=Array.isArray(g[R])?g[R]:[g[R]];for(let E=0,U=F.length;E<U;E++){let B=F[E],q=Array.isArray(B.value)?B.value:[B.value];for(let V=0,K=q.length;V<K;V++){let j=c(q[V]),se=v%x,ie=se%j.boundary,ce=se+ie;v+=ie,ce!==0&&x-ce<j.storage&&(v+=x-ce),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=j.storage}}}let M=v%x;M>0&&(v+=x-M),f.__size=v,f.__cache={}})(u),p=(function(f){let g=(function(){for(let R=0;R<o;R++)if(s.indexOf(R)===-1)return s.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let v=n.createBuffer(),x=f.__size,M=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,v),v})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let y=e.render.frame;a[u.id]!==y&&((function(f){let g=r[f.id],v=f.uniforms,x=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,R=v.length;M<R;M++){let A=Array.isArray(v[M])?v[M]:[v[M]];for(let F=0,E=A.length;F<E;F++){let U=A[F];if(l(U,M,F,x)===!0){let B=U.__offset,q=Array.isArray(U.value)?U.value:[U.value],V=0;for(let K=0;K<q.length;K++){let j=q[K],se=c(j);typeof j=="number"||typeof j=="boolean"?(U.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,B+V,U.__data)):j.isMatrix3?(U.__data[0]=j.elements[0],U.__data[1]=j.elements[1],U.__data[2]=j.elements[2],U.__data[3]=0,U.__data[4]=j.elements[3],U.__data[5]=j.elements[4],U.__data[6]=j.elements[5],U.__data[7]=0,U.__data[8]=j.elements[6],U.__data[9]=j.elements[7],U.__data[10]=j.elements[8],U.__data[11]=0):(j.toArray(U.__data,V),V+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=y)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var Ec=class{constructor(e={}){let{canvas:t=im(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),y=new Int32Array(4),f=null,g=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=Vi,this.toneMappingExposure=1;let M=this,R=!1,A=0,F=0,E=null,U=-1,B=null,q=new je,V=new je,K=null,j=new De(0),se=0,ie=t.width,ce=t.height,Q=1,he=null,le=null,X=new je(0,0,ie,ce),te=new je(0,0,ie,ce),oe=!1,fe=new ki,ue=!1,T=!1;this.transmissionResolutionScale=1;let w=new Te,O=new Te,_=new I,S=new je,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function L(){return E===null?Q:1}let D,G,N,W,H,Z,ve,ye,k,Y,ee,J,re,me,xe,Ae,_e,be,Le,qe,tt,$e,Et,qt,z=i;function pn(P,$){return t.getContext(P,$)}try{let P={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Lr,!1),t.addEventListener("webglcontextrestored",Pr,!1),t.addEventListener("webglcontextcreationerror",Ir,!1),z===null){let $="webgl2";if(z=pn($,P),z===null)throw pn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}function qn(){D=new fv(z),D.init(),$e=new R1(z,D),G=new hv(z,D,e,$e),N=new A1(z,D),G.reverseDepthBuffer&&d&&N.buffers.depth.setReversed(!0),W=new vv(z),H=new v1,Z=new C1(z,D,N,H,G,$e,W),ve=new dv(M),ye=new pv(M),k=new av(z),Et=new lv(z,k),Y=new mv(z,k,W,Et),ee=new xv(z,Y,k,W),Le=new yv(z,G,Z),Ae=new uv(H),J=new g1(M,ve,ye,D,G,Et,Ae),re=new I1(M,H),me=new x1,xe=new T1(D),be=new ov(M,ve,ye,N,ee,p,l),_e=new w1(M,ee,G),qt=new D1(z,W,G,N),qe=new cv(z,D,W),tt=new gv(z,D,W),W.programs=J.programs,M.capabilities=G,M.extensions=D,M.properties=H,M.renderLists=me,M.shadowMap=_e,M.state=N,M.info=W}qn();let yt=new cd(M,z);function Lr(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Pr(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let P=W.autoReset,$=_e.enabled,ae=_e.autoUpdate,de=_e.needsUpdate,ne=_e.type;qn(),W.autoReset=P,_e.enabled=$,_e.autoUpdate=ae,_e.needsUpdate=de,_e.type=ne}function Ir(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function wi(P){let $=P.target;$.removeEventListener("dispose",wi),(function(ae){(function(de){let ne=H.get(de).programs;ne!==void 0&&(ne.forEach((function(ge){J.releaseProgram(ge)})),de.isShaderMaterial&&J.releaseShaderCache(de))})(ae),H.remove(ae)})($)}function Ss(P,$,ae){P.transparent===!0&&P.side===$t&&P.forceSinglePass===!1?(P.side=Ln,P.needsUpdate=!0,qo(P,$,ae),P.side=Ka,P.needsUpdate=!0,qo(P,$,ae),P.side=$t):qo(P,$,ae)}this.xr=yt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=D.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=D.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(P){P!==void 0&&(Q=P,this.setSize(ie,ce,!1))},this.getSize=function(P){return P.set(ie,ce)},this.setSize=function(P,$,ae=!0){yt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ie=P,ce=$,t.width=Math.floor(P*Q),t.height=Math.floor($*Q),ae===!0&&(t.style.width=P+"px",t.style.height=$+"px"),this.setViewport(0,0,P,$))},this.getDrawingBufferSize=function(P){return P.set(ie*Q,ce*Q).floor()},this.setDrawingBufferSize=function(P,$,ae){ie=P,ce=$,Q=ae,t.width=Math.floor(P*ae),t.height=Math.floor($*ae),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,$,ae,de){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,$,ae,de),N.viewport(q.copy(X).multiplyScalar(Q).round())},this.getScissor=function(P){return P.copy(te)},this.setScissor=function(P,$,ae,de){P.isVector4?te.set(P.x,P.y,P.z,P.w):te.set(P,$,ae,de),N.scissor(V.copy(te).multiplyScalar(Q).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(P){N.setScissorTest(oe=P)},this.setOpaqueSort=function(P){he=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(P=!0,$=!0,ae=!0){let de=0;if(P){let ne=!1;if(E!==null){let ge=E.texture.format;ne=ge===gu||ge===mu||ge===mc}if(ne){let ge=E.texture.type,we=ge===ti||ge===gr||ge===es||ge===ts||ge===pc||ge===fc,Ee=be.getClearColor(),Pe=be.getClearAlpha(),ke=Ee.r,Be=Ee.g,Ve=Ee.b;we?(m[0]=ke,m[1]=Be,m[2]=Ve,m[3]=Pe,z.clearBufferuiv(z.COLOR,0,m)):(y[0]=ke,y[1]=Be,y[2]=Ve,y[3]=Pe,z.clearBufferiv(z.COLOR,0,y))}else de|=z.COLOR_BUFFER_BIT}$&&(de|=z.DEPTH_BUFFER_BIT),ae&&(de|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Lr,!1),t.removeEventListener("webglcontextrestored",Pr,!1),t.removeEventListener("webglcontextcreationerror",Ir,!1),be.dispose(),me.dispose(),xe.dispose(),H.dispose(),ve.dispose(),ye.dispose(),ee.dispose(),Et.dispose(),qt.dispose(),J.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",va),yt.removeEventListener("sessionend",ya),Xn.stop()},this.renderBufferDirect=function(P,$,ae,de,ne,ge){$===null&&($=C);let we=ne.isMesh&&ne.matrixWorld.determinant()<0,Ee=(function(ft,Pt,fn,Xe,ze){Pt.isScene!==!0&&(Pt=C),Z.resetTextureUnits();let jn=Pt.fog,dh=Xe.isMeshStandardMaterial?Pt.environment:null,Xo=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Vr,Qi=(Xe.isMeshStandardMaterial?ye:ve).get(Xe.envMap||dh),ui=Xe.vertexColors===!0&&!!fn.attributes.color&&fn.attributes.color.itemSize===4,_a=!!fn.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),Ei=!!fn.morphAttributes.position,ph=!!fn.morphAttributes.normal,Ma=!!fn.morphAttributes.color,mp=Vi;Xe.toneMapped&&(E!==null&&E.isXRRenderTarget!==!0||(mp=M.toneMapping));let gp=fn.morphAttributes.position||fn.morphAttributes.normal||fn.morphAttributes.color,rg=gp!==void 0?gp.length:0,Qe=H.get(Xe),ag=g.state.lights;if(ue===!0&&(T===!0||ft!==B)){let On=ft===B&&Xe.id===U;Ae.setState(Xe,ft,On)}let Yn=!1;Xe.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==ag.state.version||Qe.outputColorSpace!==Xo||ze.isBatchedMesh&&Qe.batching===!1?Yn=!0:ze.isBatchedMesh||Qe.batching!==!0?ze.isBatchedMesh&&Qe.batchingColor===!0&&ze.colorTexture===null||ze.isBatchedMesh&&Qe.batchingColor===!1&&ze.colorTexture!==null||ze.isInstancedMesh&&Qe.instancing===!1?Yn=!0:ze.isInstancedMesh||Qe.instancing!==!0?ze.isSkinnedMesh&&Qe.skinning===!1?Yn=!0:ze.isSkinnedMesh||Qe.skinning!==!0?ze.isInstancedMesh&&Qe.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&Qe.instancingColor===!1&&ze.instanceColor!==null||ze.isInstancedMesh&&Qe.instancingMorph===!0&&ze.morphTexture===null||ze.isInstancedMesh&&Qe.instancingMorph===!1&&ze.morphTexture!==null||Qe.envMap!==Qi||Xe.fog===!0&&Qe.fog!==jn?Yn=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===Ae.numPlanes&&Qe.numIntersection===Ae.numIntersection?(Qe.vertexAlphas!==ui||Qe.vertexTangents!==_a||Qe.morphTargets!==Ei||Qe.morphNormals!==ph||Qe.morphColors!==Ma||Qe.toneMapping!==mp||Qe.morphTargetsCount!==rg)&&(Yn=!0):Yn=!0:Yn=!0:Yn=!0:Yn=!0:(Yn=!0,Qe.__version=Xe.version);let Ur=Qe.currentProgram;Yn===!0&&(Ur=qo(Xe,Pt,ze));let vp=!1,Ts=!1,fh=!1,It=Ur.getUniforms(),er=Qe.uniforms;if(N.useProgram(Ur.program)&&(vp=!0,Ts=!0,fh=!0),Xe.id!==U&&(U=Xe.id,Ts=!0),vp||B!==ft){N.buffers.depth.getReversed()?(w.copy(ft.projectionMatrix),am(w),sm(w),It.setValue(z,"projectionMatrix",w)):It.setValue(z,"projectionMatrix",ft.projectionMatrix),It.setValue(z,"viewMatrix",ft.matrixWorldInverse);let On=It.map.cameraPosition;On!==void 0&&On.setValue(z,_.setFromMatrixPosition(ft.matrixWorld)),G.logarithmicDepthBuffer&&It.setValue(z,"logDepthBufFC",2/(Math.log(ft.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&It.setValue(z,"isOrthographic",ft.isOrthographicCamera===!0),B!==ft&&(B=ft,Ts=!0,fh=!0)}if(ze.isSkinnedMesh){It.setOptional(z,ze,"bindMatrix"),It.setOptional(z,ze,"bindMatrixInverse");let On=ze.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),It.setValue(z,"boneTexture",On.boneTexture,Z))}ze.isBatchedMesh&&(It.setOptional(z,ze,"batchingTexture"),It.setValue(z,"batchingTexture",ze._matricesTexture,Z),It.setOptional(z,ze,"batchingIdTexture"),It.setValue(z,"batchingIdTexture",ze._indirectTexture,Z),It.setOptional(z,ze,"batchingColorTexture"),ze._colorsTexture!==null&&It.setValue(z,"batchingColorTexture",ze._colorsTexture,Z));let mh=fn.morphAttributes;mh.position===void 0&&mh.normal===void 0&&mh.color===void 0||Le.update(ze,fn,Ur),(Ts||Qe.receiveShadow!==ze.receiveShadow)&&(Qe.receiveShadow=ze.receiveShadow,It.setValue(z,"receiveShadow",ze.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(er.envMap.value=Qi,er.flipEnvMap.value=Qi.isCubeTexture&&Qi.isRenderTargetTexture===!1?-1:1),Xe.isMeshStandardMaterial&&Xe.envMap===null&&Pt.environment!==null&&(er.envMapIntensity.value=Pt.environmentIntensity),Ts&&(It.setValue(z,"toneMappingExposure",M.toneMappingExposure),Qe.needsLights&&(Zn=fh,(di=er).ambientLightColor.needsUpdate=Zn,di.lightProbe.needsUpdate=Zn,di.directionalLights.needsUpdate=Zn,di.directionalLightShadows.needsUpdate=Zn,di.pointLights.needsUpdate=Zn,di.pointLightShadows.needsUpdate=Zn,di.spotLights.needsUpdate=Zn,di.spotLightShadows.needsUpdate=Zn,di.rectAreaLights.needsUpdate=Zn,di.hemisphereLights.needsUpdate=Zn),jn&&Xe.fog===!0&&re.refreshFogUniforms(er,jn),re.refreshMaterialUniforms(er,Xe,Q,ce,g.state.transmissionRenderTarget[ft.id]),rs.upload(z,pp(Qe),er,Z));var di,Zn;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&(rs.upload(z,pp(Qe),er,Z),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&It.setValue(z,"center",ze.center),It.setValue(z,"modelViewMatrix",ze.modelViewMatrix),It.setValue(z,"normalMatrix",ze.normalMatrix),It.setValue(z,"modelMatrix",ze.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let On=Xe.uniformsGroups;for(let gh=0,sg=On.length;gh<sg;gh++){let yp=On[gh];qt.update(yp,Ur),qt.bind(yp,Ur)}}return Ur})(P,$,ae,de,ne);N.setMaterial(de,we);let Pe=ae.index,ke=1;if(de.wireframe===!0){if(Pe=Y.getWireframeAttribute(ae),Pe===void 0)return;ke=2}let Be=ae.drawRange,Ve=ae.attributes.position,Je=Be.start*ke,xt=(Be.start+Be.count)*ke;ge!==null&&(Je=Math.max(Je,ge.start*ke),xt=Math.min(xt,(ge.start+ge.count)*ke)),Pe!==null?(Je=Math.max(Je,0),xt=Math.min(xt,Pe.count)):Ve!=null&&(Je=Math.max(Je,0),xt=Math.min(xt,Ve.count));let sn=xt-Je;if(sn<0||sn===1/0)return;let St;Et.setup(ne,de,Ee,ae,Pe);let Tt=qe;if(Pe!==null&&(St=k.get(Pe),Tt=tt,Tt.setIndex(St)),ne.isMesh)de.wireframe===!0?(N.setLineWidth(de.wireframeLinewidth*L()),Tt.setMode(z.LINES)):Tt.setMode(z.TRIANGLES);else if(ne.isLine){let ft=de.linewidth;ft===void 0&&(ft=1),N.setLineWidth(ft*L()),ne.isLineSegments?Tt.setMode(z.LINES):ne.isLineLoop?Tt.setMode(z.LINE_LOOP):Tt.setMode(z.LINE_STRIP)}else ne.isPoints?Tt.setMode(z.POINTS):ne.isSprite&&Tt.setMode(z.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Tt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let ft=ne._multiDrawStarts,Pt=ne._multiDrawCounts,fn=ne._multiDrawCount,Xe=Pe?k.get(Pe).bytesPerElement:1,ze=H.get(de).currentProgram.getUniforms();for(let jn=0;jn<fn;jn++)ze.setValue(z,"_gl_DrawID",jn),Tt.render(ft[jn]/Xe,Pt[jn])}else if(ne.isInstancedMesh)Tt.renderInstances(Je,sn,ne.count);else if(ae.isInstancedBufferGeometry){let ft=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Pt=Math.min(ae.instanceCount,ft);Tt.renderInstances(Je,sn,Pt)}else Tt.render(Je,sn)},this.compile=function(P,$,ae=null){ae===null&&(ae=P),g=xe.get(ae),g.init($),x.push(g),ae.traverseVisible((function(ne){ne.isLight&&ne.layers.test($.layers)&&(g.pushLight(ne),ne.castShadow&&g.pushShadow(ne))})),P!==ae&&P.traverseVisible((function(ne){ne.isLight&&ne.layers.test($.layers)&&(g.pushLight(ne),ne.castShadow&&g.pushShadow(ne))})),g.setupLights();let de=new Set;return P.traverse((function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let ge=ne.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){let Ee=ge[we];Ss(Ee,ae,ne),de.add(Ee)}else Ss(ge,ae,ne),de.add(ge)})),x.pop(),g=null,de},this.compileAsync=function(P,$,ae=null){let de=this.compile(P,$,ae);return new Promise((ne=>{function ge(){de.forEach((function(we){H.get(we).currentProgram.isReady()&&de.delete(we)})),de.size!==0?setTimeout(ge,10):ne(P)}D.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)}))};let ga=null;function va(){Xn.stop()}function ya(){Xn.start()}let Xn=new Nm;function Dr(P,$,ae,de){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||fe.intersectsSprite(P)){de&&S.setFromMatrixPosition(P.matrixWorld).applyMatrix4(O);let ge=ee.update(P),we=P.material;we.visible&&f.push(P,ge,we,ae,S.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||fe.intersectsObject(P))){let ge=ee.update(P),we=P.material;if(de&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),S.copy(P.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),S.copy(ge.boundingSphere.center)),S.applyMatrix4(P.matrixWorld).applyMatrix4(O)),Array.isArray(we)){let Ee=ge.groups;for(let Pe=0,ke=Ee.length;Pe<ke;Pe++){let Be=Ee[Pe],Ve=we[Be.materialIndex];Ve&&Ve.visible&&f.push(P,ge,Ve,ae,S.z,Be)}}else we.visible&&f.push(P,ge,we,ae,S.z,null)}}let ne=P.children;for(let ge=0,we=ne.length;ge<we;ge++)Dr(ne[ge],$,ae,de)}function xa(P,$,ae,de){let ne=P.opaque,ge=P.transmissive,we=P.transparent;g.setupLightsView(ae),ue===!0&&Ae.setGlobalState(M.clippingPlanes,ae),de&&N.viewport(q.copy(de)),ne.length>0&&Wo(ne,$,ae),ge.length>0&&Wo(ge,$,ae),we.length>0&&Wo(we,$,ae),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function bs(P,$,ae,de){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[de.id]===void 0&&(g.state.transmissionRenderTarget[de.id]=new gn(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?yn:ti,minFilter:Qr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ne=g.state.transmissionRenderTarget[de.id],ge=de.viewport||q;ne.setSize(ge.z*M.transmissionResolutionScale,ge.w*M.transmissionResolutionScale);let we=M.getRenderTarget();M.setRenderTarget(ne),M.getClearColor(j),se=M.getClearAlpha(),se<1&&M.setClearColor(16777215,.5),M.clear(),b&&be.render(ae);let Ee=M.toneMapping;M.toneMapping=Vi;let Pe=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),g.setupLightsView(de),ue===!0&&Ae.setGlobalState(M.clippingPlanes,de),Wo(P,ae,de),Z.updateMultisampleRenderTarget(ne),Z.updateRenderTargetMipmap(ne),D.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Be=0,Ve=$.length;Be<Ve;Be++){let Je=$[Be],xt=Je.object,sn=Je.geometry,St=Je.material,Tt=Je.group;if(St.side===$t&&xt.layers.test(de.layers)){let ft=St.side;St.side=Ln,St.needsUpdate=!0,dp(xt,ae,de,sn,St,Tt),St.side=ft,St.needsUpdate=!0,ke=!0}}ke===!0&&(Z.updateMultisampleRenderTarget(ne),Z.updateRenderTargetMipmap(ne))}M.setRenderTarget(we),M.setClearColor(j,se),Pe!==void 0&&(de.viewport=Pe),M.toneMapping=Ee}function Wo(P,$,ae){let de=$.isScene===!0?$.overrideMaterial:null;for(let ne=0,ge=P.length;ne<ge;ne++){let we=P[ne],Ee=we.object,Pe=we.geometry,ke=de===null?we.material:de,Be=we.group;Ee.layers.test(ae.layers)&&dp(Ee,$,ae,Pe,ke,Be)}}function dp(P,$,ae,de,ne,ge){P.onBeforeRender(M,$,ae,de,ne,ge),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ne.onBeforeRender(M,$,ae,de,P,ge),ne.transparent===!0&&ne.side===$t&&ne.forceSinglePass===!1?(ne.side=Ln,ne.needsUpdate=!0,M.renderBufferDirect(ae,$,de,ne,P,ge),ne.side=Ka,ne.needsUpdate=!0,M.renderBufferDirect(ae,$,de,ne,P,ge),ne.side=$t):M.renderBufferDirect(ae,$,de,ne,P,ge),P.onAfterRender(M,$,ae,de,ne,ge)}function qo(P,$,ae){$.isScene!==!0&&($=C);let de=H.get(P),ne=g.state.lights,ge=g.state.shadowsArray,we=ne.state.version,Ee=J.getParameters(P,ne.state,ge,$,ae),Pe=J.getProgramCacheKey(Ee),ke=de.programs;de.environment=P.isMeshStandardMaterial?$.environment:null,de.fog=$.fog,de.envMap=(P.isMeshStandardMaterial?ye:ve).get(P.envMap||de.environment),de.envMapRotation=de.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,ke===void 0&&(P.addEventListener("dispose",wi),ke=new Map,de.programs=ke);let Be=ke.get(Pe);if(Be!==void 0){if(de.currentProgram===Be&&de.lightsStateVersion===we)return fp(P,Ee),Be}else Ee.uniforms=J.getUniforms(P),P.onBeforeCompile(Ee,M),Be=J.acquireProgram(Ee,Pe),ke.set(Pe,Be),de.uniforms=Ee.uniforms;let Ve=de.uniforms;return(P.isShaderMaterial||P.isRawShaderMaterial)&&P.clipping!==!0||(Ve.clippingPlanes=Ae.uniform),fp(P,Ee),de.needsLights=(function(Je){return Je.isMeshLambertMaterial||Je.isMeshToonMaterial||Je.isMeshPhongMaterial||Je.isMeshStandardMaterial||Je.isShadowMaterial||Je.isShaderMaterial&&Je.lights===!0})(P),de.lightsStateVersion=we,de.needsLights&&(Ve.ambientLightColor.value=ne.state.ambient,Ve.lightProbe.value=ne.state.probe,Ve.directionalLights.value=ne.state.directional,Ve.directionalLightShadows.value=ne.state.directionalShadow,Ve.spotLights.value=ne.state.spot,Ve.spotLightShadows.value=ne.state.spotShadow,Ve.rectAreaLights.value=ne.state.rectArea,Ve.ltc_1.value=ne.state.rectAreaLTC1,Ve.ltc_2.value=ne.state.rectAreaLTC2,Ve.pointLights.value=ne.state.point,Ve.pointLightShadows.value=ne.state.pointShadow,Ve.hemisphereLights.value=ne.state.hemi,Ve.directionalShadowMap.value=ne.state.directionalShadowMap,Ve.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ve.spotShadowMap.value=ne.state.spotShadowMap,Ve.spotLightMatrix.value=ne.state.spotLightMatrix,Ve.spotLightMap.value=ne.state.spotLightMap,Ve.pointShadowMap.value=ne.state.pointShadowMap,Ve.pointShadowMatrix.value=ne.state.pointShadowMatrix),de.currentProgram=Be,de.uniformsList=null,Be}function pp(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=rs.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function fp(P,$){let ae=H.get(P);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}Xn.setAnimationLoop((function(P){ga&&ga(P)})),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(P){ga=P,yt.setAnimationLoop(P),P===null?Xn.stop():Xn.start()},yt.addEventListener("sessionstart",va),yt.addEventListener("sessionend",ya),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera($),$=yt.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,$,E),g=xe.get(P,x.length),g.init($),x.push(g),O.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),fe.setFromProjectionMatrix(O),T=this.localClippingEnabled,ue=Ae.init(this.clippingPlanes,T),f=me.get(P,v.length),f.init(),v.push(f),yt.enabled===!0&&yt.isPresenting===!0){let ge=M.xr.getDepthSensingMesh();ge!==null&&Dr(ge,$,-1/0,M.sortObjects)}Dr(P,$,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(he,le),b=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,b&&be.addToRenderList(f,P),this.info.render.frame++,ue===!0&&Ae.beginShadows();let ae=g.state.shadowsArray;_e.render(ae,P,$),ue===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=f.opaque,ne=f.transmissive;if(g.setupLights(),$.isArrayCamera){let ge=$.cameras;if(ne.length>0)for(let we=0,Ee=ge.length;we<Ee;we++)bs(de,ne,P,ge[we]);b&&be.render(P);for(let we=0,Ee=ge.length;we<Ee;we++){let Pe=ge[we];xa(f,P,Pe,Pe.viewport)}}else ne.length>0&&bs(de,ne,P,$),b&&be.render(P),xa(f,P,$);E!==null&&F===0&&(Z.updateMultisampleRenderTarget(E),Z.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(M,P,$),Et.resetDefaultState(),U=-1,B=null,x.pop(),x.length>0?(g=x[x.length-1],ue===!0&&Ae.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,v.pop(),f=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,$,ae){H.get(P.texture).__webglTexture=$,H.get(P.depthTexture).__webglTexture=ae;let de=H.get(P);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=ae===void 0,de.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,$){let ae=H.get(P);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0};let tg=z.createFramebuffer();this.setRenderTarget=function(P,$=0,ae=0){E=P,A=$,F=ae;let de=!0,ne=null,ge=!1,we=!1;if(P){let Ee=H.get(P);if(Ee.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(z.FRAMEBUFFER,null),de=!1;else if(Ee.__webglFramebuffer===void 0)Z.setupRenderTarget(P);else if(Ee.__hasExternalTextures)Z.rebindTextures(P,H.get(P.texture).__webglTexture,H.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Be=P.depthTexture;if(Ee.__boundDepthTexture!==Be){if(Be!==null&&H.has(Be)&&(P.width!==Be.image.width||P.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(P)}}let Pe=P.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);let ke=H.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(ne=Array.isArray(ke[$])?ke[$][ae]:ke[$],ge=!0):ne=P.samples>0&&Z.useMultisampledRTT(P)===!1?H.get(P).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[ae]:ke,q.copy(P.viewport),V.copy(P.scissor),K=P.scissorTest}else q.copy(X).multiplyScalar(Q).floor(),V.copy(te).multiplyScalar(Q).floor(),K=oe;if(ae!==0&&(ne=tg),N.bindFramebuffer(z.FRAMEBUFFER,ne)&&de&&N.drawBuffers(P,ne),N.viewport(q),N.scissor(V),N.setScissorTest(K),ge){let Ee=H.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee.__webglTexture,ae)}else if(we){let Ee=H.get(P.texture),Pe=$;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.__webglTexture,ae,Pe)}else if(P!==null&&ae!==0){let Ee=H.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ee.__webglTexture,ae)}U=-1},this.readRenderTargetPixels=function(P,$,ae,de,ne,ge,we){if(!P||!P.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=H.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee){N.bindFramebuffer(z.FRAMEBUFFER,Ee);try{let Pe=P.texture,ke=Pe.format,Be=Pe.type;if(!G.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=P.width-de&&ae>=0&&ae<=P.height-ne&&z.readPixels($,ae,de,ne,$e.convert(ke),$e.convert(Be),ge)}finally{let Pe=E!==null?H.get(E).__webglFramebuffer:null;N.bindFramebuffer(z.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(P,$,ae,de,ne,ge,we){if(!P||!P.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=H.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee){let Pe=P.texture,ke=Pe.format,Be=Pe.type;if(!G.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=P.width-de&&ae>=0&&ae<=P.height-ne){N.bindFramebuffer(z.FRAMEBUFFER,Ee);let Ve=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ve),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels($,ae,de,ne,$e.convert(ke),$e.convert(Be),0);let Je=E!==null?H.get(E).__webglFramebuffer:null;N.bindFramebuffer(z.FRAMEBUFFER,Je);let xt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rm(z,xt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ve),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.deleteBuffer(Ve),z.deleteSync(xt),ge}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,$=null,ae=0){P.isTexture!==!0&&(ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,P=arguments[1]);let de=Math.pow(2,-ae),ne=Math.floor(P.image.width*de),ge=Math.floor(P.image.height*de),we=$!==null?$.x:0,Ee=$!==null?$.y:0;Z.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,we,Ee,ne,ge),N.unbindTexture()};let ng=z.createFramebuffer(),ig=z.createFramebuffer();this.copyTextureToTexture=function(P,$,ae=null,de=null,ne=0,ge=null){let we,Ee,Pe,ke,Be,Ve,Je,xt,sn;P.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture function signature has changed."),de=arguments[0]||null,P=arguments[1],$=arguments[2],ge=arguments[3]||0,ae=null),ge===null&&(ne!==0?(ea("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=ne,ne=0):ge=0);let St=P.isCompressedTexture?P.mipmaps[ge]:P.image;if(ae!==null)we=ae.max.x-ae.min.x,Ee=ae.max.y-ae.min.y,Pe=ae.isBox3?ae.max.z-ae.min.z:1,ke=ae.min.x,Be=ae.min.y,Ve=ae.isBox3?ae.min.z:0;else{let ui=Math.pow(2,-ne);we=Math.floor(St.width*ui),Ee=Math.floor(St.height*ui),Pe=P.isDataArrayTexture?St.depth:P.isData3DTexture?Math.floor(St.depth*ui):1,ke=0,Be=0,Ve=0}de!==null?(Je=de.x,xt=de.y,sn=de.z):(Je=0,xt=0,sn=0);let Tt=$e.convert($.format),ft=$e.convert($.type),Pt;$.isData3DTexture?(Z.setTexture3D($,0),Pt=z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Z.setTexture2DArray($,0),Pt=z.TEXTURE_2D_ARRAY):(Z.setTexture2D($,0),Pt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);let fn=z.getParameter(z.UNPACK_ROW_LENGTH),Xe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ze=z.getParameter(z.UNPACK_SKIP_PIXELS),jn=z.getParameter(z.UNPACK_SKIP_ROWS),dh=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,St.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ke),z.pixelStorei(z.UNPACK_SKIP_ROWS,Be),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ve);let Xo=P.isDataArrayTexture||P.isData3DTexture,Qi=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let ui=H.get(P),_a=H.get($),Ei=H.get(ui.__renderTarget),ph=H.get(_a.__renderTarget);N.bindFramebuffer(z.READ_FRAMEBUFFER,Ei.__webglFramebuffer),N.bindFramebuffer(z.DRAW_FRAMEBUFFER,ph.__webglFramebuffer);for(let Ma=0;Ma<Pe;Ma++)Xo&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,H.get(P).__webglTexture,ne,Ve+Ma),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,H.get($).__webglTexture,ge,sn+Ma)),z.blitFramebuffer(ke,Be,we,Ee,Je,xt,we,Ee,z.DEPTH_BUFFER_BIT,z.NEAREST);N.bindFramebuffer(z.READ_FRAMEBUFFER,null),N.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ne!==0||P.isRenderTargetTexture||H.has(P)){let ui=H.get(P),_a=H.get($);N.bindFramebuffer(z.READ_FRAMEBUFFER,ng),N.bindFramebuffer(z.DRAW_FRAMEBUFFER,ig);for(let Ei=0;Ei<Pe;Ei++)Xo?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ui.__webglTexture,ne,Ve+Ei):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ui.__webglTexture,ne),Qi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_a.__webglTexture,ge,sn+Ei):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_a.__webglTexture,ge),ne!==0?z.blitFramebuffer(ke,Be,we,Ee,Je,xt,we,Ee,z.COLOR_BUFFER_BIT,z.NEAREST):Qi?z.copyTexSubImage3D(Pt,ge,Je,xt,sn+Ei,ke,Be,we,Ee):z.copyTexSubImage2D(Pt,ge,Je,xt,ke,Be,we,Ee);N.bindFramebuffer(z.READ_FRAMEBUFFER,null),N.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Qi?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Pt,ge,Je,xt,sn,we,Ee,Pe,Tt,ft,St.data):$.isCompressedArrayTexture?z.compressedTexSubImage3D(Pt,ge,Je,xt,sn,we,Ee,Pe,Tt,St.data):z.texSubImage3D(Pt,ge,Je,xt,sn,we,Ee,Pe,Tt,ft,St):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,Je,xt,we,Ee,Tt,ft,St.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,Je,xt,St.width,St.height,Tt,St.data):z.texSubImage2D(z.TEXTURE_2D,ge,Je,xt,we,Ee,Tt,ft,St);z.pixelStorei(z.UNPACK_ROW_LENGTH,fn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,jn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,dh),ge===0&&$.generateMipmaps&&z.generateMipmap(Pt),N.unbindTexture()},this.copyTextureToTexture3D=function(P,$,ae=null,de=null,ne=0){return P.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,de=arguments[1]||null,P=arguments[2],$=arguments[3],ne=arguments[4]||0),ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,$,ae,de,ne)},this.initRenderTarget=function(P){H.get(P).__webglFramebuffer===void 0&&Z.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Z.setTextureCube(P,0):P.isData3DTexture?Z.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Z.setTexture2DArray(P,0):Z.setTexture2D(P,0),N.unbindTexture()},this.resetState=function(){A=0,F=0,E=null,N.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var U1=[.0091,.0097,.009,.0073];async function Vm(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin.gz?v=9").then(jo)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new Zr,o=(u,d)=>new Promise((p,m)=>s.load(n+u,y=>{y.colorSpace=d?Nt:Gi,y.anisotropy=8,(y.image.decode?y.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(y))},void 0,m)),[l,c,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:l,normal:c,rm:h}}var ud=8,dd=.043;function Gm(n){let e=[],t=[],i=new I,r=new I,a=new I(0,1,0),s=new Ge,o=new I;for(let c=0;c<ud;c++)if(t.push(new Te),c){let h=new Yt;n.add(h),e.push(h)}function l(c,h){i.copy(c).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<ud;u++){let d=u/ud;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-dd*(1-d)*(1-d)).addScaledVector(a,dd*d*d).addScaledVector(r,dd*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:l}}function Hm(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let c=0;c<t;c++)r[3*c]=n.nrm[4*c]/127,r[3*c+1]=n.nrm[4*c+1]/127,r[3*c+2]=n.nrm[4*c+2]/127,e<0&&(i[3*c]=-i[3*c],r[3*c]=-r[3*c]);for(let c=0;c<t*4;c++)a[c]=n.si[c],s[c]=n.sw[c]/255;if(e<0)for(let c=0;c<o.length;c+=3){let h=o[c+1];o[c+1]=o[c+2],o[c+2]=h}let l=new ut;return l.setAttribute("position",new st(i,3)),l.setAttribute("normal",new st(r,3)),l.setAttribute("uv",new st(new Float32Array(n.uv),2)),l.setAttribute("skinIndex",new st(a,4)),l.setAttribute("skinWeight",new st(s,4)),l.setIndex(new st(o,1)),l}function Wm(n,e={}){let t=new Ct({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new pe(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new je(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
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
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function km(n,e,t,i){let r=n.meta.rig,a=new I(0,1,0),s=[];return[...r.fingers.map(l=>({pts:l.pts})),{pts:r.thumb,thumb:!0}].forEach((l,c)=>{let h=l.pts.map(m=>new I(e*m[0],m[1]-r.wrist[1],m[2])),u=new Ge,d=[];for(let m=0;m<h.length-1;m++){let y=h[m+1].clone().sub(h[m]),f=y.length(),g=new Ge().setFromUnitVectors(a,y.clone().normalize()),v=new Yt;v.quaternion.copy(u.clone().invert().multiply(g)),v.position.copy(m===0?h[0]:new I(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(v),d.push({bone:v,len:f}),i.push(v),u=g}let p=!!l.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][c],wide:(p?.0139:U1[c])*.77,anchor:h[0].clone()})}),s}function qm(n,e,t,i,r,a,s){let o=new Yt,l=new Yt,c=new Yt;o.add(l),l.position.copy(i.position),l.add(c),c.position.copy(r.position);let h=[o,l,c],u=new zi(new ut);u.add(o),km(n,e,c,h),u.bind(new fi(h));let d=[t,i,r],p=km(n,e,r,d),m=u.skeleton.boneInverses.map(y=>y.clone());for(let y of s.nodes)d.push(y),m.push(m[2].clone());return a.bind(new fi(d,m),new Te),p}var Ne=(n=0,e=0,t=0)=>new I(n,e,t),Gn=Math.PI/180,hs=_t.clamp,us=(n,e,t)=>_t.smoothstep(t,n,e),pd=Ne(1,0,0),Hi=Ne(0,1,0),IS=Ne(0,0,1);function Ye(n,e,t=20,i=0,r=.4,a=null){let s=Ne(...n).normalize(),o=Ne(...e).normalize(),l=s.angleTo(o)/Gn,c=a?Ne(...a):l>20?s.clone().cross(o):Ne(-1,0,0);return c.addScaledVector(s,-c.dot(s)).normalize(),[s.x,s.y,s.z,c.x,c.y,c.z,l,t,i,r]}var nt=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),ss=[.035,7,0,0,0,.5,0,0,0],os=Ye([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),dn=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),ls=[-1,0,0],yr={dig:{keys:[nt(-1,ss,os),nt(-.72,[.1,16,0,0,0,.5,0,0,0],Ye([.2,-.86,.46],[0,-.42,.91],28,4,.45)),nt(-.44,[.25,32,0,0,0,.5,0,.02,.12],Ye([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,ls)),nt(-.25,[.27,34,0,0,0,.5,0,.03,.82],Ye([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,ls)),nt(-.11,[.245,28,0,0,0,.5,0,.04,1],Ye([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,ls)),nt(0,[.185,20,0,0,0,.5,0,.06,1],Ye([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,ls)),nt(.13,[.09,17,0,0,0,.5,0,.09,1],Ye([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,ls)),nt(.3,[.05,12,0,0,0,.5,0,.07,.8],Ye([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,ls)),nt(.52,[.04,9,0,0,0,.5,0,.02,.1],Ye([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),nt(.95,ss,os)],steps:[dn("L",-.74,-.52,.31,.1,8),dn("R",-.66,-.44,-.31,-.02,-8),dn("L",.34,.58,.17,.04),dn("R",.55,.78,-.17,0)]},set:{keys:[nt(-1,ss,os),nt(-.78,[.045,5,0,0,0,.5,0,0,0],Ye([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),nt(-.56,[.07,-1,0,0,0,.5,0,0,0],Ye([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),nt(-.34,[.13,-4,0,0,0,.5,0,.01,0],Ye([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),nt(-.1,[.165,-5,0,0,0,.5,0,.02,0],Ye([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),nt(0,[.13,-3,0,0,0,.5,0,.03,0],Ye([.11,.08,.99],[-.29,.91,.3],36,40,.26)),nt(.07,[.06,0,0,0,0,.5,0,.05,0],Ye([.08,.32,.94],[-.23,.91,.35],42,24,.22)),nt(.17,[-.02,2,0,0,0,.5,0,.07,0],Ye([.05,.44,.9],[-.22,.9,.37],46,6,.24)),nt(.34,[0,4,0,0,0,.5,0,.07,0],Ye([.06,.12,.99],[-.26,.82,.5],46,2,.34)),nt(.56,[.03,6,0,0,0,.5,0,.03,0],Ye([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),nt(.95,ss,os)],steps:[dn("L",-1.16,-1,.19,.02,0,.035),dn("R",-1.02,-.86,-.19,.03,0,.035),dn("L",-.8,-.58,.25,-.03,6),dn("R",-.6,-.38,-.25,.08,-4),dn("L",.42,.64,.17,.02),dn("R",.62,.82,-.17,0)]},spike:{keys:[nt(-1.45,ss,os),nt(-1.18,[.05,6,0,0,0,.5,0,0,0],Ye([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),nt(-.88,[.05,0,0,-4,-6,.58,0,0,0],Ye([.16,.2,.97],[-.1,.9,.42],65,8,.3),Ye([.26,.04,.96],[-.26,.94,.22],60,8,.3)),nt(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],Ye([.08,.52,.85],[.02,.8,.6],72,4,.2),Ye([.8,.12,.35],[-.42,.7,.58],28,12,.3)),nt(-.34,[.09,-10,0,-24,-30,.62,0,0,0],Ye([.05,.6,.8],[.03,.76,.65],75,0,.18),Ye([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),nt(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],Ye([.1,.3,.95],[-.02,.55,.84],70,0,.25),Ye([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),nt(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],Ye([.18,-.2,.96],[-.12,.3,.95],60,0,.4),Ye([.66,.72,.22],[.02,.66,-.75],6,34,.15)),nt(0,[.03,8,-9,4,12,.2,0,.12,0],Ye([.22,-.62,.75],[-.24,.2,.95],45,0,.6),Ye([.44,.76,.47],[.05,.93,.36],4,8,.12)),nt(.07,[.035,15,-8,9,22,.16,0,.14,0],Ye([.24,-.8,.55],[-.3,.12,.95],40,0,.7),Ye([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),nt(.17,[.05,21,-5,12,30,.14,0,.15,0],Ye([.25,-.88,.4],[-.3,0,.95],40,0,.7),Ye([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),nt(.32,[.06,20,-2,10,28,.22,0,.13,0],Ye([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),Ye([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),nt(.62,[.045,11,0,4,8,.45,0,.04,0],Ye([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),Ye([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),nt(1.05,ss,os)],steps:[dn("R",-1.12,-.86,-.17,-.16,-14),dn("L",-.62,-.26,.13,.4,2,.07),dn("R",.13,.44,-.17,.3,0,.075),dn("L",.52,.76,.17,.1),dn("R",.78,1,-.17,0),dn("L",.98,1.18,.17,0)]}},ni=29,Rc=9,Ym=10;for(let n of Object.values(yr)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(ni));for(let i=0;i<ni;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let l=e[a].t-e[a-1].t,c=e[a+1].t-e[a].t,h=2*c+l,u=c+2*l;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function _o(n,e,t){let i=yr[n],r=i.keys;e=hs(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,l=o*o,c=l*o,h=2*c-3*l+1,u=c-2*l+o,d=-2*c+3*l,p=c-l;for(let m=0;m<ni;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var fd=class{constructor(){this.out=new Float64Array(ni),this.off=new Float64Array(ni),this.a=new Float64Array(ni),this.b=new Float64Array(ni),this.fresh=!0}raw(e,t,i,r){_o(e,t,this.a),_o(i,-r,this.b);let a=yr[i],s=us(a.start,a.start+.3,-r);for(let o=0;o<ni;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<ni;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),l=Math.exp(-e*(this.rate??22));for(let c=0;c<ni;c++)this.off[c]*=l,this.out[c]=o[c]+this.off[c];return this.fresh=!1,this.out}},Vt=Ne(),sa=Ne(),Jt=Ne(),yo=new Ge,N1=new Te,F1=()=>({u:Ne(),h:Ne(),f:Ne(),g:Ne(),n:Ne(),shoulder:Ne(),elbow:Ne(),wrist:Ne(),curl:.4,pron:0,ext:0});function O1(n,e,t,i,r,a,s){let o=e>0?Rc:Rc+Ym;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Hi,a),s.h.applyAxisAngle(Hi,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*Gn),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),Zm(s,e),s}function Zm(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*Gn),Vt.crossVectors(n.f,sa.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(Vt,n.ext*Gn),n.n.applyAxisAngle(Vt,n.ext*Gn)}function md(n,e,t,i,r){Vt.copy(t).sub(n.shoulder);let a=hs(Vt.length(),Math.abs(i-r)+.02,(i+r)*.9985);Vt.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));Jt.copy(n.h).addScaledVector(Vt,-n.h.dot(Vt)).normalize(),sa.crossVectors(Vt,Jt).normalize(),n.elbow.copy(n.shoulder).addScaledVector(Vt,s).addScaledVector(sa,o),n.wrist.copy(n.shoulder).addScaledVector(Vt,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),Jt.crossVectors(n.u,n.f),Jt.lengthSq()>.004?(Jt.normalize(),Jt.dot(n.h)<0&&Jt.negate(),n.h.copy(Jt)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),Zm(n,e)}function Xm(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=Ne(1,0,0).applyAxisAngle(Hi,a),l=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[c,h]of[[n,1],[e,-1]]){let u=c.wrist.clone().sub(c.shoulder),d=u.length(),p=hs(l+h*.034-c.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),y=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));md(c,h,u.lerp(y,t).setLength(d).add(c.shoulder),i,r)}}function xo(n,e,t,i,r=Ne()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Hi.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(Vt.set(0,i*.5,i*.42))}var gd=(n,e,t)=>Math.max(n==="set"?us(-.48,-.04,-t):us(-.17,-.01,-t),0),cs=(n,e,t)=>(Vt.copy(e).addScaledVector(n,-e.dot(n)).normalize(),sa.crossVectors(n,Vt),t.setFromRotationMatrix(N1.makeBasis(n,Vt,sa))),Cc=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],jm=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],Mo=class{constructor(e,t,i,r=null){this.H=i,this.corrL=Ne(),this.corrR=Ne(),this.onStep=null;let a=t.joints,s=h=>Ne(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),l=[Ne(0,.52,-.012),Ne(0,.585,-.012),Ne(0,.69,-.018),Ne(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];l.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];l.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=l,this.J=a,this.root=new Cn,this.root.scale.setScalar(i),e.add(this.root),this.bones=Cc.map(h=>{let u=new Yt;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(l[u]);let d=jm[u];d>=0&&(h.position.sub(l[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new fi(this.bones,l.map(h=>new Te().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=Cc.map(()=>new Ge),this.P=Cc.map(()=>Ne()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let c=(h,u)=>cs(h,u,new Ge).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),y=s(d.wrist),f=s(d.hand),g=s(d.hip),v=s(d.knee),x=s(d.ankle),M={u:m.clone().sub(p).normalize(),f:y.clone().sub(m).normalize(),g:f.clone().sub(y).normalize(),t:v.clone().sub(g).normalize(),s:x.clone().sub(v).normalize()},R=Ne(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(y)*i,lt:g.distanceTo(v)*i,ls:v.distanceTo(x)*i,iu:c(M.u,R),iff:c(M.f,R),ig:c(M.g,Ne(-u,0,0)),it:c(M.t,pd),is:c(M.s,pd),du:M.u,arm:F1(),foot:{p:Ne(u*.17,0,0),a:Ne(u*.17,0,0),b:Ne(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new fd,this.hip=Ne(0,0,0),this.anchor=Ne(),this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,l,c=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(Hi,this.face).add(sa.set(l,0,c)),u=s>.95&&i>.3?1.35:1;for(let[f,g,v,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[M,R]of yr[f].steps.entries()){if(x!==R.t0<0||g<R.t0||g>R.t1)continue;let A=this.side[R.f].foot,F=v+":"+M;if(A.id===F)continue;A.id=F,A.goal={x:R.x,z:R.z,yaw:R.yaw*Gn};let E=h(A.goal,Ne()),U=A.p.distanceTo(E);this.begin(A,E,A.goal.yaw+this.face,Math.max(R.t1-g,.13+U*.22),Math.max(.022,Math.min(R.h,.03+U*.16)))}let{L:d,R:p}=this.side,m=d.foot,y=p.foot;if(m.k>=1&&y.k>=1){let f=[m,y].map(v=>{let x=h(v.goal,Ne()).sub(v.p);return x.y=0,x}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let v=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,x=[m,y][v],M=f[v].clampLength(0,.6),R=M.length();this.begin(x,M.add(x.p),x.goal.yaw+this.face,(.14+R*.25)*u,.02+R*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=hs(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,Jt),1-Math.exp(-e*14));let v=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,v),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*v,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:l,H:c,side:h,base:u}=this,d=Object.fromEntries(Cc.map((le,X)=>[le,X])),p=h.L.foot,m=h.R.foot,y=e[0],f=e[1]*Gn,g=e[2]*Gn,v=e[3]*Gn+this.face,x=e[4]*Gn,M=e[5],R=Ne(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,y-.035)*.42).applyAxisAngle(Hi,this.face),A=p.p.x+(m.p.x-p.p.x)*M+R.x,F=p.p.z+(m.p.z-p.p.z)*M+R.z,E=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(A-this.hip.x)*E,this.hip.z+=(F-this.hip.z)*E;let U=this.rest[0].y*c-y,B=new Bt(0,0,0,"YXZ");o[0].setFromEuler(B.set(f*.35,v,g*.4)),o[1].setFromEuler(B.set(f*.7,v+x*.5,g*.7)),o[2].setFromEuler(B.set(f,v+x,g)),l[0].set(this.hip.x,U,this.hip.z);let q=(le,X)=>l[le].copy(u[le]).multiplyScalar(c).applyQuaternion(o[X]).add(l[X]);q(1,0),q(2,1),q(3,2),Jt.copy(i).sub(l[3]);let V=this.face+hs(Math.atan2(Jt.x,Math.max(.15,Jt.z))-this.face,-1,1),K=hs(-Math.atan2(Jt.y-.1,Math.hypot(Jt.x,Jt.z)),-.85,.55),j=t>=1?1:1-Math.exp(-t*11);this.headY+=(V-this.headY)*j,this.headP+=(K-this.headP)*j,o[3].setFromEuler(B.set(this.headP*.9,this.headY*.85,g*.3));let se=v+x;for(let le of["L","R"]){let X=h[le],te=d["up"+le],oe=X.s>0?Rc:Rc+Ym,fe=us(-.3,.8,e[oe+1]),ue=us(.3,1,e[oe+2]);s[te].position.copy(u[te]).add(Jt.set(-X.s*(this.med*fe+.022*e[8]),.026*fe,.016*ue+.02*e[8])),l[te].copy(s[te].position).multiplyScalar(c).applyQuaternion(o[2]).add(l[2]),O1(e,X.s,l[te],X.lu,X.lf,se,X.arm)}let ie=h.L.arm,ce=h.R.arm,Q=h.L.lu,he=h.L.lf;Xm(ie,ce,e[8],Q,he,se);{let le=Ne();r&&a>0&&le.copy(r.p).sub(xo(r.act,ie,ce,r.r,Ne())).clampLength(0,.4).multiplyScalar(a);let X=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let te=le.clone(),oe=le;if(r?.act==="spike"&&te.set(0,0,0),r?.act==="set"&&a>0)for(let[fe,ue,T]of[[ie,1,te],[ce,-1,oe]])T.set(ue*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(fe.wrist).addScaledVector(fe.g,-.09).addScaledVector(fe.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(oe,X),this.corrL.lerp(te,X);for(let[fe,ue,T]of[[ie,1,this.corrL],[ce,-1,this.corrR]])if(T.lengthSq()>1e-7){let w=fe.wrist.clone().sub(fe.shoulder),O=w.length(),_=w.clone().add(T),S=_.length();md(fe,ue,_.setLength(S+(O-S)*Math.min(1,e[8])).add(fe.shoulder),Q,he)}if(r&&a>.6&&r.act!=="set")for(let fe=0;fe<4;fe++){let ue=r.p.clone().sub(xo(r.act,ie,ce,r.r,Ne())).clampLength(0,.25).multiplyScalar(us(.6,1,a));if(r.act==="dig"){let T=ie.wrist.clone().add(ce.wrist).sub(ie.shoulder).sub(ce.shoulder).normalize();ue.addScaledVector(T,-ue.dot(T))}if(ue.lengthSq()<1e-6)break;for(let[T,w]of r.act==="spike"?[[ce,-1]]:[[ie,1],[ce,-1]]){let O=T.wrist.clone().sub(T.shoulder),_=O.length(),S=O.add(ue),C=S.length();md(T,w,S.setLength(C+(_-C)*Math.min(1,e[8])).add(T.shoulder),Q,he)}}e[8]>.01&&Xm(ie,ce,Math.min(1,e[8]),Q,he,se,!0)}for(let le of["L","R"]){let X=h[le],te=X.arm,oe=d["up"+le],fe=cs(te.u,te.h,new Ge).multiply(X.iu),ue=Ne(X.s,0,0),T=new Ge().setFromUnitVectors(ue,te.u).multiply(yo.setFromUnitVectors(X.du,ue));o[oe].copy(T).slerp(fe,.55),Jt.copy(X.du).applyQuaternion(o[oe]),o[oe].premultiply(yo.setFromUnitVectors(Jt,te.u)),o[oe+1].copy(fe);let w=cs(te.f,te.h,new Ge).multiply(X.iff);o[oe+2].copy(w),o[oe+3].copy(yo.setFromAxisAngle(te.f,X.s*te.pron*Gn*.6)).multiply(w),o[oe+4].copy(cs(te.g,te.n,new Ge).multiply(X.ig))}for(let le of["L","R"]){let X=h[le],te=X.foot,oe=d["thigh"+le],fe=new Ge().setFromAxisAngle(Hi,te.yaw),ue=.066*c,T=.047*c;l[oe].copy(u[oe]).multiplyScalar(c).applyQuaternion(o[0]).add(l[0]);let w=te.lift,O=(X.lt+X.ls)*.993,_=Ne();for(let H=0;H<56&&(_.set(0,T*Math.cos(w)+ue*Math.sin(w),ue+T*Math.sin(w)-ue*Math.cos(w)).applyQuaternion(fe).add(te.p),_.z+=X.rz*.4,!(_.distanceTo(l[oe])<=O));H++)w+=.02;let S=te.smooth??w;te.smooth=S+(w-S)*(t>=1?1:1-Math.exp(-t*26)),w=te.smooth,_.set(0,T*Math.cos(w)+ue*Math.sin(w),ue+T*Math.sin(w)-ue*Math.cos(w)).applyQuaternion(fe).add(te.p),_.z+=X.rz*.4,Vt.copy(_).sub(l[oe]);let C=Math.min(Vt.length(),O);Vt.normalize();let b=Vt.clone(),L=(X.lt**2-X.ls**2+C*C)/(2*C),D=Math.sqrt(Math.max(0,X.lt**2-L*L)),G=Ne(X.s*.16,0,1).applyAxisAngle(Hi,(te.yaw+v)*.5);G.addScaledVector(b,-G.dot(b)).normalize();let N=l[oe].clone().addScaledVector(b,L).addScaledVector(G,D),W=G.clone().cross(b).normalize();o[oe].copy(cs(N.clone().sub(l[oe]).normalize(),W,new Ge).multiply(X.it)),o[oe+1].copy(cs(_.clone().sub(N).normalize(),W,new Ge).multiply(X.is)),o[oe+2].copy(fe).multiply(yo.setFromAxisAngle(pd,w))}s[0].position.copy(l[0]).divideScalar(c);for(let le=0;le<s.length;le++){let X=jm[le];X<0?s[le].quaternion.copy(o[le]):s[le].quaternion.copy(yo.copy(o[X]).invert()).multiply(o[le])}}predict(e,t,i,r){let a=this.corrL.clone(),s=this.corrR.clone(),o=this.face;this.face=this.faceT;let l={},c=this.hip.clone(),h=this.headY,u=this.headP;for(let m of["L","R"]){let y=this.side[m].foot;l[m]=[y.p.clone(),y.yaw,y.lift,y.smooth];let f=yr[e].steps.filter(g=>g.f===m&&g.t0<0).pop();y.p.set(f.x,0,f.z).applyAxisAngle(Hi,this.face).add(sa.set(t,0,i)),y.yaw=f.yaw*Gn+this.face,y.lift=0}let d=_o(e,0,new Float64Array(ni));this.pose(d,1,Ne(0,2,3),null,0);let p=xo(e,this.side.L.arm,this.side.R.arm,r);for(let m of["L","R"]){let y=this.side[m].foot;[y.yaw,y.lift]=[l[m][1],l[m][2]],y.p.copy(l[m][0]),y.smooth=l[m][3]}return this.hip.copy(c),this.headY=h,this.headP=u,this.corrL.copy(a),this.corrR.copy(s),this.face=o,p}};var oa=21,vd=6;function $m(n,e,t){let i={type:yn,samples:4},r=Array.from({length:6},()=>({rt:new gn(16,16,i),cam:new Ot,q:new Ge,b:[0,0,0,0],on:!1})),a=new gn(16,16,i),s={...Object.fromEntries(r.map((he,le)=>["v"+le,{value:he.rt.texture}])),vR:{value:r.map(()=>new Ie)},vB:{value:r.map(()=>new je)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},zone:{value:0},keep:{value:new je},him:{value:new je(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new pe(1,1)},kick:{value:1},rush:{value:0},focus:{value:new pe},px:{value:new pe},hit:{value:0},rings:{value:Array.from({length:4},()=>new je)},eye:{value:new I},eye0:{value:new I},rot:{value:new Ie},rot0:{value:new Ie},shut:{value:0},pt:{value:Array.from({length:vd},()=>new je)}},o=new hn({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${vd}];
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
    for(int i=0;i<${oa};i++){vec2 q=p-v*((float(i)+j)/${oa}.-.35);float w=float(i)/${oa-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${oa}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${vd};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${oa+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${oa+4}.-.42)),vec4(12.));s/=${oa+4}.;}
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
  }`}),l=[0,1].map(()=>new gn(16,16,{type:yn,depthBuffer:!1})),c={src:{value:null},step:{value:new pe}},h=new gn(16,16,{type:yn,depthBuffer:!1}),u=h.clone(),d=new hn({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),p=new hn({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new hn({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),y=new dr,f=new ct(new Zt(2,2),o);f.frustumCulled=!1,y.add(f);for(let he of r)he.cam.matrixAutoUpdate=!1,he.cam.matrixWorldAutoUpdate=!1;let g=new Te,v=new ur,x=new Ot(60,1,.05,6);x.layers.set(1);let M={vmF:{value:new pe},vmOn:{value:0},vmPx:{value:new pe},vmRes:{value:new pe},vmHalf:{value:new pe},vmEye:{value:new I},vmRot:{value:new Ie},vmBall:{value:new je(0,-9,0,.1)}},R=[2,3,0,1,4,5].map(he=>r[he]),A=new ki,F=new Te,E=200,U=1,B=1,q=!0,V=!0,K=new I,j=new pe,se=new I,ie=new Ie,ce=[],Q={set zone(he){s.zone.value=he},get wide(){return q},set wide(he){q=he,V=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:M.vmF,focus:new pe,rig:null,cull:[],ball:M.vmBall.value,viewmodel(he,le,X=!1){let te=he.onBeforeCompile;return he.onBeforeCompile=(oe,fe)=>{te?.call(he,oe,fe),Object.assign(oe.uniforms,M,le),oe.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(X?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),X&&(oe.fragmentShader=oe.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),oe.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+oe.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},he.customProgramCacheKey=()=>"vm"+he.type+X,he},resize(he){U=innerWidth,B=innerHeight;let le=U/B,X=Math.min(devicePixelRatio||1,he?1.5:1);n.setPixelRatio(X),n.setSize(U,B),t.aspect=le,t.fov=le<.8?86:70,t.updateProjectionMatrix(),x.aspect=le,x.updateProjectionMatrix(),E=B*_t.lerp(.285,.36,_t.smoothstep(le,.7,1.35));let te=le<1;s.half_.value.set(U/2/E,B/2/E),s.px.value.set(1/(E*X),1/(E*X));let oe=U/2/E*1.27,fe=B/2/E*1.27,ue=te?9:Math.min(.9,oe*.4),T=E*X*(he?1.12:.85)*Q.scale;s.split.value=ue;let w=[],O=new I(1,0,0),_=new I(0,1,0),S=new I,C=new Ge,b=(G,N)=>{let W=G*G+N*N;return S.set(4*G,4*N,W-4).multiplyScalar(1/(4+W))};r.forEach((G,N)=>{let W=N>>1,H=N%2?-1:1;if(G.on=!te||W===1,!G.on)return;let Z=W===0?-oe:W===1?-Math.min(ue,oe):ue,ve=W===0?-ue:W===1?Math.min(ue,oe):oe,ye=10,k=10,Y=null;for(let J=0;J<(W===1?1:6);J++)for(let re=0;re<7;re++){let me=W===1?0:(W===0?1:-1)*(.6+J*.12),xe=H*(.22+re*.12),Ae=new Ge().setFromAxisAngle(_,me).multiply(new Ge().setFromAxisAngle(O,xe));C.copy(Ae).invert();let _e=9,be=-9,Le=9,qe=-9,tt=9,$e=!0,Et=(pn,qn)=>(b(pn,qn).applyQuaternion(C),S.z>-.12&&($e=!1),[S.x/-S.z,S.y/-S.z]);for(let pn=0;pn<=ye&&$e;pn++)for(let qn=0;qn<=k&&$e;qn++){let yt=Z+(ve-Z)*pn/ye,Lr=H*fe*qn/k,[Pr,Ir]=Et(yt,Lr);if(_e=Math.min(_e,Pr),be=Math.max(be,Pr),Le=Math.min(Le,Ir),qe=Math.max(qe,Ir),Math.abs(yt)>U/2/E*1.02||Math.abs(Lr)>B/2/E*1.02)continue;let wi=.004,Ss=Et(yt+wi,Lr),ga=Et(yt,Lr+wi),va=(Ss[0]-Pr)/wi,ya=(ga[0]-Pr)/wi,Xn=(Ss[1]-Ir)/wi,Dr=(ga[1]-Ir)/wi,xa=va*va+ya*ya+Xn*Xn+Dr*Dr,bs=va*Dr-ya*Xn;tt=Math.min(tt,Math.sqrt(Math.max(0,(xa-Math.sqrt(Math.max(0,xa*xa-4*bs*bs)))/2)))}if(!$e)continue;let qt=(be-_e+.06)/tt,z=(qe-Le+.06)/tt;(!Y||qt*z<Y.a)&&(Y={a:qt*z,w:qt,t:z,q:Ae,b:[_e-.03,be+.03,Le-.03,qe+.03],sv:tt})}G.q.copy(Y.q),G.b=Y.b;let ee=T*(te||W===1?1:.8);G.w=Math.min(4096,Math.max(16,Math.round(Y.w*ee))),G.h=Math.min(4096,Math.max(16,Math.round(Y.t*ee)));{let J=he?4:2;G.rt.samples!==J&&(G.rt.dispose(),G.rt.samples=J)}G.rt.setSize(G.w,G.h);{C.copy(Y.q).invert();let J=1.045,re=Math.max(Z,-U/2/E*J),me=Math.min(ve,U/2/E*J),xe=B/2/E*J,Ae=9,_e=-9,be=9,Le=-9;for(let z=0;z<=24;z++)for(let pn=0;pn<=24;pn++){b(re+(me-re)*z/24,H*xe*pn/24-H*.012).applyQuaternion(C);let qn=S.x/-S.z,yt=S.y/-S.z;Ae=Math.min(Ae,qn),_e=Math.max(_e,qn),be=Math.min(be,yt),Le=Math.max(Le,yt)}let qe=G.b,tt=G.w/(qe[1]-qe[0]),$e=G.h/(qe[3]-qe[2]),Et=Math.max(0,Math.floor((Ae-qe[0])*tt)-3),qt=Math.max(0,Math.floor((be-qe[2])*$e)-3);G.cut=[Et,qt,Math.min(G.w,Math.ceil((_e-qe[0])*tt)+3)-Et,Math.min(G.h,Math.ceil((Le-qe[2])*$e)+3)-qt]}s.vR.value[N].setFromMatrix4(new Te().makeRotationFromQuaternion(C.copy(Y.q).invert())),s.vB.value[N].set(Y.b[0],Y.b[2],1/(Y.b[1]-Y.b[0]),1/(Y.b[3]-Y.b[2]))});let L=G=>Math.min(4096,Math.max(16,Math.round(G)));for(let G of l)G.setSize(Math.max(16,Math.round(U/5)),Math.max(16,Math.round(B/5)));for(let G of[h,u])G.setSize(Math.max(16,Math.round(U/3)),Math.max(16,Math.round(B/3)));let D=X*Math.max(.7,Q.scale);a.setSize(L(U*D),L(B*D)),M.vmRes.value.set(a.width,a.height),V=!0},arms(he){let le=t.matrixWorldInverse.copy(t.matrixWorld).invert(),X=Q.back,te=new I(0,0,-1),oe=new Ge,fe=new Te,ue=0;x.position.copy(t.position),x.quaternion.copy(t.quaternion),x.updateMatrixWorld(),M.vmPx.value.set(2/U,2/B);for(let T of Q.rig){let w=T.wrist.clone().applyMatrix4(le),O=w.length(),_=w.clone().divideScalar(O),S=Math.min(1.15,Math.acos(_t.clamp(-_.z,-1,1)));oe.setFromUnitVectors(_,te);let C=E*Q.kick*(1+Math.tan(S/2)**2)/Math.max(.4,O),b=Q.toScreen(T.wrist,new I),L=b.x/U*2-1,D=1-b.y/B*2;T.u.vmR.value.setFromMatrix4(fe.makeRotationFromQuaternion(oe)),T.u.vmP.value.set(C,X,O),T.u.vmA.value.set(L,D),T.u.vmE.value.copy(T.elbow).applyMatrix4(le).applyQuaternion(oe),T.u.vmS.value.copy(T.shoulder).applyMatrix4(le).applyQuaternion(oe);{let G=T.u.vmE.value,N=T.u.vmS.value,W=Math.max(.12,X-G.z),H=C*(O+X)*2/U,Z=C*(O+X)*2/B,ve=.13*H/W,ye=.13*Z/W,k=.72,Y=()=>{let ee=1/(W*(1-k)),J=L+N.x*ee*H,re=D+N.y*ee*Z;return T.end=[J,re],Math.abs(J)>1.02+ve||Math.abs(re)>1.02+ye};for(;!Y()&&k<.985;)k+=.008;T.u.vmC.value=k,T.out=Y()}for(let G of["tip","wrist","elbow"]){K.copy(T[G]).applyMatrix4(le).applyQuaternion(oe);let N=C*(O+X)/Math.max(.2,X-K.z),W=(L*U/2+K.x*N)/E,H=(D*B/2+K.y*N)/E,Z=ce[ue]??={x:W,y:H,vx:0,vy:0};Q.freeze?Z.vx=Z.vy=0:he>0&&(Z.vx=V?0:(W-Z.x)/he,Z.vy=V?0:(H-Z.y)/he),Z.x=W,Z.y=H,s.pt.value[ue++].set(W,H,Z.vx*Q.shutterArms,Z.vy*Q.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(he=1/60){let le=Q.rig?Q.rig.flatMap(T=>T.mats):[];if(!q){M.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let X=t.near,te=t.far;for(let T of le)T.colorWrite=!1,T.depthWrite=!1;M.vmOn.value=0;let oe=Q.kick>.985&&Q.rush<=0&&Q.shutter<=0&&!Q.freeze&&!Q.rings.some(T=>T.w>0),fe=!0,ue=Q.rig?Q.rig.flatMap(T=>T.meshes||[]):[];for(let T of R){if(!T.on)continue;let w=T.cam,O=T.b;if(w.matrixWorld.copy(t.matrixWorld).multiply(g.makeRotationFromQuaternion(T.q)),w.matrixWorldInverse.copy(w.matrixWorld).invert(),w.projectionMatrix.makePerspective(O[0]*X,O[1]*X,O[3]*X,O[2]*X,X,te),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.near=X,w.far=te,!fe&&!Q.warm){A.setFromProjectionMatrix(F.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse));for(let _ of Q.cull)_.o.visible=A.intersectsSphere(_.s);for(let _ of ue)_.visible=!1}fe=!1,oe&&T.rt.scissor.set(...T.cut),T.rt.scissorTest=oe,n.setRenderTarget(T.rt),n.render(e,w),n.shadowMap.needsUpdate=!1}for(let T of Q.cull)T.o.visible=!0;for(let T of ue)T.visible=!0;for(let T of le)T.colorWrite=!0,T.depthWrite=!0;if(s.hasArms.value=Q.rig?1:0,Q.rig){Q.arms(he),M.vmOn.value=1,M.vmHalf.value.copy(s.half_.value).divideScalar(Q.kick),M.vmEye.value.copy(t.position),M.vmRot.value.setFromMatrix4(t.matrixWorld);let T=e.background,w=n.getClearAlpha(),O=n.getClearColor(new De);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,x),e.background=T,n.setClearColor(O,w)}s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!Q.freeze||V)&&(s.eye0.value.copy(V?t.position:se),s.rot0.value.copy(V?s.rot.value:ie),s.shut.value=he>0?Q.shutter/Math.max(he,1/240):0),se.copy(t.position),ie.copy(s.rot.value),V=!1,s.kick.value=Q.kick,s.rush.value=Q.rush,s.hit.value=Q.hit,s.cap.value=Q.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(Q.focus);{f.material=d,n.setRenderTarget(h),n.render(y,v),f.material=m;for(let[T,w,O,_]of[[h,u,.55,0],[u,h,0,.55]])c.src.value=T.texture,c.step.value.set(O/h.width,_/h.height),n.setRenderTarget(w),n.render(y,v);s.haze.value=h.texture,f.material=p,n.setRenderTarget(l[0]),n.render(y,v),f.material=m;for(let T of[1,2.6])for(let[w,O,_,S]of[[0,1,1,0],[1,0,0,1]])c.src.value=l[w].texture,c.step.value.set(_*T/l[0].width,S*T/l[0].height),n.setRenderTarget(l[O]),n.render(y,v);f.material=o,s.bloom.value=l[0].texture}n.setRenderTarget(null),n.render(y,v)},toScreen(he,le,X){if(t.updateMatrixWorld(),!q)return le.copy(he).project(t),le.set((le.x+1)/2*U,(1-le.y)/2*B,0);le.copy(he).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let te=le.length(),oe=Math.acos(_t.clamp(-le.z/te,-1,1)),fe=2*Math.tan(Math.min(oe,2.5)/2),ue=Math.hypot(le.x,le.y)+1e-9,T=le.x/ue*fe,w=le.y/ue*fe;return X?.set(T,w),le.set(U/2+T*E*Q.kick,B/2-w*E*Q.kick,0)}};return Q}var it=-22,xi=11,Ce=11,yi=(it+xi)/2,_n=xi-it,So=9.6,xr={feet:Array.from({length:4},()=>new je(0,-9,0,.16)),him:new je(0,0,-7.5,1.78),ball:new je(0,-9,0,.105)};function B1(){let t=new Uint16Array(49152),i=[];for(let o=it+3.7;o<xi;o+=3.4)for(let l of[-6,0,6])i.push([l,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let l=it+2;l<xi;l+=3)i.push([o*Ce,6,l,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,it,0,-.15,1,.74,.87,1,4.4]);let r=(o,l,c,h,u,d)=>{let p=[0,0,0];for(let m of i){let y=m[0]-o,f=m[1]-l,g=m[2]-c,v=y*y+f*f+g*g+.5,x=Math.sqrt(v),M=Math.max(0,(y*h+f*u+g*d)/x),R=Math.max(0,-(y*m[3]+f*m[4]+g*m[5])/x),A=M*R/v*m[9];p[0]+=A*m[6],p[1]+=A*m[7],p[2]+=A*m[8]}return p},a=(o,l,c,h,u)=>{let d=(c*64*4+o*64+l)*4;for(let p=0;p<3;p++)t[d+p]=Mc.toHalfFloat(h[p]+u[p]);t[d+3]=Mc.toHalfFloat(1)};for(let o=0;o<48;o++)for(let l=0;l<64;l++){let c=(l+.5)/64,h=(o+.5)/48,u=-Ce+2*Ce*c,d=it+_n*h,p=it+_n*c,m=So*h,y=.17*(1-h)+.07;a(0,l,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,l,o,r(u,So-.3,d,0,-1,0),[.2,.18,.155]),a(2,l,o,r(-Ce+.05,m,p,1,0,0),[y*1.05,y*.98,y*.92]),a(3,l,o,r(u,m,it+.05,0,0,1),[y*1.05,y*.98,y*.92])}let s=new Wr(t,256,48,xn,yn);return s.minFilter=s.magFilter=wn,s.needsUpdate=!0,s}var Wi=.125,yd=-11.25,xd=-.25,_d=-22.25,Lc=180,Pc=84,Md=268;function z1(n){let e=new Uint8Array(Lc*Pc*Md).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],l=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;l.push(m/2),o.push(p.map(y=>y/m))}let c=[0,1,2].map(d=>Math.abs(o[0][d])*l[0]+Math.abs(o[1][d])*l[1]+Math.abs(o[2][d])*l[2]+.78),h=[Math.max(0,Math.ceil((s[0]-c[0]-yd)/Wi)),Math.max(0,Math.ceil((s[1]-c[1]-xd)/Wi)),Math.max(0,Math.ceil((s[2]-c[2]-_d)/Wi))],u=[Math.min(Lc-1,Math.floor((s[0]+c[0]-yd)/Wi)),Math.min(Pc-1,Math.floor((s[1]+c[1]-xd)/Wi)),Math.min(Md-1,Math.floor((s[2]+c[2]-_d)/Wi))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=_d+d*Wi-s[2],y=xd+p*Wi-s[1],f=(d*Pc+p)*Lc+h[0];for(let g=h[0];g<=u[0];g++,f++){let v=yd+g*Wi-s[0],x=0,M=-9;for(let F=0;F<3;F++){let E=Math.abs(v*o[F][0]+y*o[F][1]+m*o[F][2])-l[F];E>0&&(x+=E*E),E>M&&(M=E)}let R=M>0?Math.sqrt(x):M,A=(R+.2)*255;A<e[f]&&(e[f]=A<0?0:A)}}}let i=new Ha(e,Lc,Pc,Md);return i.format=ns,i.type=ti,i.minFilter=i.magFilter=wn,i.unpackAlignment=1,i.needsUpdate=!0,i}var k1=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,V1=`
 uniform highp sampler3D field;uniform float fine;
 float sd(vec3 p){return texture(field,(p-vec3(${(-11.25).toFixed(2)},${(-.25).toFixed(2)},${(-22.25).toFixed(2)})+.0625)/vec3(22.5,10.5,33.5)).r-.2;}
 // occlusione: lungo la normale lo spazio dovrebbe aprirsi; dove non succede c'\xE8 un altro elemento vicino
 float contact(vec3 p,vec3 n,float far){float o=0.,w=1.;
  for(int i=0;i<5;i++){if(far>9.&&(i==0||i==2))continue;float h=.05+.035*float(i)+.032*float(i*i);o+=w*max(0.,h-sd(p+n*h)-.012)/h;w*=.80;}
  return clamp(1.-.56*o,.10,1.);}
 // ombra morbida dalla lampada pi\xF9 vicina, tracciata nel campo di distanza
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(it+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-it-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${Ce}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-it-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${Ce}.)/${2*Ce}.,z=(p.z+${-it}.)/${_n}.,y=p.y/${So};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${Ce}.-abs(p.x),.50,n.x)*corner(p.z+${-it}.,.50,n.z)*corner(${xi}.-p.z,.5,n.z)*corner(${So}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${Ce}.:-${Ce}.)-o.x)/r.x,tz=((r.z>0.?${xi}.:${it}.)-o.z)/r.z,ty=(${So}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-it-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85),bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-it-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`;function Jm(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:B1()},feet:{value:xr.feet},him:{value:xr.him},balls:{value:xr.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null}},r=(_,S=0,C=null)=>(_.onBeforeCompile=b=>{Object.assign(b.uniforms,i),C&&(b.uniforms.tint={value:new De(C)}),b.vertexShader=`varying vec3 vW;
`+b.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),b.fragmentShader=`uniform float zone;
`+V1+(S===1?"uniform sampler2D planks,boards,wear;"+(C?"uniform vec3 tint;":""):"")+`
`+b.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+k1).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${C?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${Ce}.)/${2*Ce}.,(vW.z+${-it}.)/${_n}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${Ce-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][S]).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${S===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular*=.35;reflectedLight.indirectSpecular*=ao*.8*dim;"}}`)},_.customProgramCacheKey=()=>"gym"+S+!!C,_),a=(_,S,C={},b=0)=>r(new Ct({color:_,roughness:S,...C}),b),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),l=a("#213a69",.55,{},3),c=a("#9a6a3c",.55),h=a("#2a2e38",.8,{metalness:.3}),u=a("#dfe3e8",.5,{metalness:0}),d=a("#b9bcc0",.9),p=a("#c3c8cf",.45,{metalness:0}),m=a("#46329c",.42,{side:$t}),y=a("#8c97a8",.5),f=a("#eceef0",.45),g=a("#d8541c",.45),v=new An({color:new De("#cfe0ff").multiplyScalar(1.7)}),x=new An({color:new De("#fff6e0").multiplyScalar(5)}),M=new Map,R=new Te,A=new Ge,F=new Bt,E=(_,S,C,b,L,D,G,N=0,W=0,H=!1)=>{let Z=_.uuid+H;M.has(Z)||M.set(Z,{mat:_,cast:H,list:[]}),M.get(Z).list.push(R.compose(new I(L,D,G),A.setFromEuler(F.set(W,0,N)).clone(),new I(S,C,b)).clone())},U,B=e(512,1024,(_,S,C)=>{U=_,_.fillStyle="rgb(128,128,90)",_.fillRect(0,0,S,C)},!1),q=e(1024,2048,(_,S,C)=>{for(let b=0;b<S;b+=64)for(let L=-600;L<C;){let D=320+t()*620,G=57+t()*11;_.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${G}%)`,_.fillRect(b,L,64,D),U.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,U.fillRect(b/2,L/2,32,D/2),U.fillStyle="rgb(128,128,255)",U.fillRect(b/2,L/2,32,1),U.fillRect(b/2,L/2,1,D/2),_.fillStyle="rgba(70,38,14,.42)",_.fillRect(b,L,64,2.5),_.fillRect(b,L,2,D);for(let N=0;N<26;N++)_.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,_.fillRect(b+t()*62,L+t()*D*.7,1+t(),D*(.15+t()*.5));L+=D}});q.wrapS=q.wrapT=cr,q.anisotropy=16,B.wrapS=B.wrapT=cr,B.anisotropy=16,i.planks.value=q,i.boards.value=B,i.wear.value=e(1408,2112,(_,S,C)=>{_.fillStyle="#000",_.fillRect(0,0,S,C),_.globalCompositeOperation="lighter";let b=S/(2*Ce),L=G=>(G+Ce)*b,D=G=>(G-it)*b;_.lineCap="round";for(let G=0;G<520;G++){let N=t()<.7,W=N?(t()+t()-1)*3.2:(t()-.5)*10,H=N?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Z=t()*6.28,ve=.05+t()*.32,ye=(t()-.5)*.25;_.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,_.lineWidth=1+t()*2.6,_.beginPath(),_.moveTo(L(W),D(H)),_.quadraticCurveTo(L(W+Math.cos(Z)*ve/2-Math.sin(Z)*ye),D(H+Math.sin(Z)*ve/2+Math.cos(Z)*ye),L(W+Math.cos(Z)*ve),D(H+Math.sin(Z)*ve)),_.stroke()}for(let G=0;G<46;G++){let N=L((t()-.5)*9),W=D(-16+t()*22),H=_.createRadialGradient(N,W,0,N,W,9);H.addColorStop(0,"rgba(255,0,0,.13)"),H.addColorStop(1,"rgba(255,0,0,0)"),_.fillStyle=H,_.fillRect(N-9,W-9,18,18)}_.fillStyle="#0f0";for(let[G,N,W]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])_.save(),_.translate(L(G),D(N)),_.rotate(W),_.fillRect(-.16*b,-.024*b,.32*b,.048*b),_.restore()},!1);let V=(_,S,C,b,L)=>{let D=new ct(_,S);return D.rotation.x=-Math.PI/2,D.position.set(C,b,L),D.receiveShadow=!0,n.add(D),D};V(new Zt(2*Ce,_n),r(new Ct({roughness:1}),1),0,0,yi);let K=r(new Ct({roughness:1}),1,"#235089"),j=r(new Ct({roughness:1}),1,"#e9e6de");for(let _ of[-1,1])V(new Zt(Ce-5.2,_n),K,_*(5.2+(Ce-5.2)/2),.0015,yi);let se=(_,S,C,b)=>V(new Zt(C,b),j,_,.004,S);for(let _ of[-4.5,4.5])se(_,-4.5,.055,18);for(let _ of[4.5,-1.5,-4.5,-7.5,-13.5])se(0,_,9.05,.055);for(let _ of[-1,1])se(_*5.2,yi,.05,_n);V(new Za(1.8,72),K,0,.0025,-7.5),V(new fr(1.78,1.835,90),j,0,.0045,-7.5),V(new fr(1.78,1.835,90),j,0,.0045,1.2),V(new fr(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),j,0,.0045,-1.6),E(s,2*Ce,9.5,.2,0,4.75,it-.1),E(s,2*Ce,9.5,.2,0,4.75,xi+.1);for(let _ of[-1,1]){E(s,.2,9.5,_n,_*(Ce+.1),4.75,yi),E(o,.05,1.5,_n,_*(Ce-.01),2.55,yi);for(let S=it+2;S<xi;S+=3)E(v,.06,1.9,2.3,_*(Ce-.02),6,S),E(h,.1,2,.07,_*(Ce-.05),6,S),E(h,.1,.07,2.4,_*(Ce-.05),6.95,S),E(h,.1,.07,2.4,_*(Ce-.05),5.05,S),E(d,.28,9.5,.34,_*(Ce-.12),4.75,S+1.5)}E(o,2*Ce,1.5,.05,0,2.55,it+.02);for(let _=-Ce+.8;_<Ce;_+=1.6)E(l,1.54,1.8,.16,_,.9,it+.1);for(let _=it+1;_<xi;_+=2)E(l,.14,1.8,1.93,-Ce+.08,.9,_);for(let _=-8;_<=8;_+=4)E(v,2.6,1.3,.06,_,6.2,it+.03),E(h,.07,1.3,.1,_,6.2,it+.06);for(let _ of[-7,-5.5,5.5,7]){for(let S of[-.45,.45])E(c,.07,3,.07,_+S,1.5,it+.26);for(let S=.3;S<3;S+=.2)E(c,.9,.045,.045,_,S,it+.29)}let ie=null,ce=[],Q=(()=>{let _=new ja([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(N=>new I(N[0],N[1],0))),S=16,C=8,b=[],L=[];for(let N of[0,1])for(let W=0;W<=S;W++){let H=_.getPoint(W/S),Z=_.getTangent(W/S),ve=-Z.y,ye=Z.x;for(let k=0;k<=C;k++){let Y=k/C*2-1,ee=W/S,J=.215*(1-.16*Math.pow(Math.abs(ee*2-1),6)),re=.028*Y*Y,me=(N?-.013:.013)*(1-Math.pow(Math.abs(Y),8))+re;b.push(H.x+ve*me,H.y+ye*me,Y*J)}}let D=(N,W,H)=>N*(S+1)*(C+1)+W*(C+1)+H;for(let N=0;N<S;N++)for(let W=0;W<C;W++)L.push(D(0,N,W),D(0,N,W+1),D(0,N+1,W),D(0,N,W+1),D(0,N+1,W+1),D(0,N+1,W),D(1,N,W),D(1,N+1,W),D(1,N,W+1),D(1,N,W+1),D(1,N+1,W),D(1,N+1,W+1));let G=new ut;return G.setAttribute("position",new Ue(b,3)),G.setIndex(L),G.computeVertexNormals(),G})();for(let _=0;_<4;_++){E(d,.9,.42*(_+1),24,Ce-.55-(3-_)*.9,.21*(_+1),-8);for(let S=-19.4;S<3.6;S+=.56)t()>.05&&ce.push(R.makeTranslation(Ce-.62-(3-_)*.9,.42*(_+1),S).clone())}{let _=new qr(Q,m,ce.length);ce.forEach((S,C)=>_.setMatrixAt(C,S)),_.receiveShadow=!0,_.computeBoundingSphere(),n.add(_);for(let S of ce){let C=new I().setFromMatrixPosition(S);E(h,.05,.24,.05,C.x,C.y+.12,C.z)}}for(let _=0;_<4;_++)E(h,.012,.05,24,Ce-1.006-(3-_)*.9,.42*(_+1)-.03,-8);for(let _=-19.6;_<4;_+=2.4)E(u,.045,1,.045,7.36,.5,_);for(let _ of[.55,1])E(u,.045,.045,23.9,7.36,_,-8);let he=(_,S,C,b,L,D,G,N=0)=>{let W=e(1024,Math.round(1024*S/_),G),H=N?new An({map:W,color:new De(N,N,N)}):r(new Ct({map:W,roughness:.7})),Z=new ct(new Zt(_,S),H);return Z.position.set(C,b,L),Z.rotation.y=D,n.add(Z),Z};E(h,3.3,1.5,.14,0,4.35,it+.12),he(3.1,1.32,0,4.35,it+.2,0,(_,S,C)=>{_.fillStyle="#07090d",_.fillRect(0,0,S,C),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#c9d2e2",_.font="700 58px system-ui,sans-serif",_.fillText("CASA",190,62),_.fillText("OSPITI",S-190,62),_.fillText("SET",S/2,62),_.fillStyle="#ff4a2e",_.font="800 210px ui-monospace,monospace",_.fillText("21",190,235),_.fillText("18",S-190,235),_.fillStyle="#ffc23a",_.font="800 120px ui-monospace,monospace",_.fillText("2",S/2,190),_.font="800 84px ui-monospace,monospace",_.fillText("12:47",S/2,330)},1.5);{let C=Ce-.33,b=4.05,L=-8.5,D;D=e(4096,369,(H,Z,ve)=>{let ye=H.createLinearGradient(0,0,0,ve);ye.addColorStop(0,"#14305f"),ye.addColorStop(1,"#0e2349"),H.fillStyle=ye,H.fillRect(0,0,Z,ve),H.lineCap="round";for(let Y=0;Y<70;Y++){let ee=Y<35,J=ee?t()*430:Z-430+t()*330,re=t()*ve,me=60+t()*170;H.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,H.lineWidth=2+t()*9,H.beginPath(),H.moveTo(J,re),H.quadraticCurveTo(J+me*.5,re-30-t()*30,J+me,re-40-t()*60),H.stroke()}H.fillStyle="#f4f3ee",H.fillRect(0,14,Z,8),H.fillRect(0,ve-22,Z,8),H.textAlign="center",H.textBaseline="middle",H.font='900 214px "Arial Black",Impact,system-ui,sans-serif',H.fillText("PAPIRO VOLLEY",Z/2,ve/2-34),H.font="800 78px system-ui,sans-serif",H.fillText("F I U M E F R E D D O",Z/2,ve-66);let k=new Image;k.onload=()=>{let ee=322*k.width/k.height;for(let J of[Z/2-1215,Z/2+1215])H.save(),H.shadowColor="rgba(0,0,0,.45)",H.shadowBlur=14,H.shadowOffsetY=5,H.drawImage(k,J-ee/2,(ve-322)/2,ee,322),H.restore();D.needsUpdate=!0},k.src="./logo.webp"});let G=new Zt(15,1.35,180,8),N=G.attributes.position;for(let H=0;H<N.count;H++){let Z=N.getX(H),ve=N.getY(H),ye=.5-ve/1.35,k=Math.cos((Z+L*0)/3*6.283);N.setZ(H,.022*Math.sin(Z*5.3+ye*1.2)*(.35+ye)+.03*ye*Math.sin(Z*1.7)),N.setY(H,ve-.035*(1+k)*.5*(1-ye*.4))}G.computeVertexNormals(),D.anisotropy=16;let W=new ct(G,r(new Ct({map:D,roughness:.72,side:$t})));W.position.set(C,b,L),W.rotation.y=-Math.PI/2,n.add(W),E(u,.03,.03,15+.2,C-.005,b+1.35/2-.01,L),ie=[.05,1.35,15,C+.01,b,L]}for(let _ of[-9.4,9.4]){E(h,1.9,2.25,.1,_,1.12,it+.22);for(let S of[-.44,.44])E(y,.84,2.08,.06,_+S,1.06,it+.27),E(u,.62,.05,.06,_+S,1.02,it+.33);he(.62,.26,_,2.44,it+.24,0,(S,C,b)=>{S.fillStyle="#0c8f4c",S.fillRect(0,0,C,b),S.fillStyle="#fff",S.textAlign="center",S.textBaseline="middle",S.font="800 230px system-ui,sans-serif",S.fillText("USCITA",C/2,b/2+12)},1.35)}for(let _ of[-16,-3]){E(f,.05,1.05,1.8,-Ce+.62,3.35,_),E(h,.055,.05,1.84,-Ce+.62,3.86,_),E(h,.055,.05,1.84,-Ce+.62,2.84,_);for(let C of[-.6,.6])E(u,.6,.06,.06,-Ce+.32,3.35,_+C);let S=new ct(new $a(.225,.012,8,28),g);S.rotation.x=Math.PI/2,S.position.set(-Ce+.9,3.05,_),n.add(S)}{for(let L of[-.42,.42])for(let D of[-.3,.3])E(u,.03,.95,.03,-8.6+D,.55,-7.2+L),E(h,.05,.07,.05,-8.6+D,.05,-7.2+L);for(let L of[.42,1.02])for(let D of[-.42,.42])E(u,.62,.025,.025,-8.6,L,-7.2+D);for(let L of[.42,1.02])for(let D of[-.3,.3])E(u,.025,.025,.86,-8.6+D,L,-7.2);let C=[];for(let L=0;L<2;L++)for(let D=0;D<3;D++)for(let G=0;G<4;G++)C.push([-8.6-.2+D*.2+L*.03,.52+L*.19,-7.2-.31+G*.207]);let b=new qr(new mi(.103,20,14),r(new Ct({map:e(256,128,(L,D,G)=>{L.fillStyle="#e8a623",L.fillRect(0,0,D,G),L.strokeStyle="#17206b",L.lineWidth=26;for(let N=0;N<4;N++)L.beginPath(),L.moveTo(N*D/4,-10),L.bezierCurveTo(N*D/4+60,G*.35,N*D/4-20,G*.65,N*D/4+40,G+10),L.stroke()}),roughness:.5})),C.length);C.forEach((L,D)=>b.setMatrixAt(D,R.compose(new I(...L),A.setFromEuler(F.set(D*1.7,D*2.3,D)).clone(),new I(1,1,1)))),b.computeBoundingSphere(),n.add(b)}let le=e(256,256,(_,S)=>{for(let C=0;C<S;C+=16){let b=_.createLinearGradient(C,0,C+16,0);b.addColorStop(0,"#868c96"),b.addColorStop(.35,"#b2b8c0"),b.addColorStop(.6,"#a2a8b0"),b.addColorStop(1,"#848a94"),_.fillStyle=b,_.fillRect(C,0,16,S)}_.fillStyle="rgba(30,34,40,.45)",_.fillRect(0,0,S,3)});le.wrapS=le.wrapT=cr,le.repeat.set(11,9);let X=r(new Ct({map:le,color:"#aeb6c2",roughness:.8}));for(let _ of[-1,1]){let S=new ct(new Zt(Ce+.4,_n),X);S.rotation.set(Math.PI/2,_*.13,0,"XYZ"),S.position.set(_*Ce/2,9.35,yi),n.add(S)}let te=_=>9.95-Math.abs(_)*.13,oe=(_,S,C,b,L,D)=>E(u,Math.hypot(C-_,b-S),D,D,(_+C)/2,(S+b)/2,L,Math.atan2(b-S,C-_));for(let _=it+2;_<=xi;_+=3.4){oe(-Ce,te(Ce),0,te(0),_,.13),oe(0,te(0),Ce,te(Ce),_,.13),oe(-Ce,7.9,Ce,7.9,_,.12);for(let S=-Ce,C=0;S<Ce-.1;S+=1.57,C++)oe(S,C%2?te(S):7.9,Math.min(Ce,S+1.57),C%2?7.9:te(Math.min(Ce,S+1.57)),_,.055);for(let S of[-6,0,6])E(h,1.1,.08,.5,S,7.55,_+1.7),E(x,.95,.02,.38,S,7.5,_+1.7)}for(let _ of[-7,-3,3,7])E(u,.09,.09,_n,_,8.6,yi);E(p,.75,.6,_n,-4.6,8.35,yi);for(let _ of[-1,1])E(h,.07,.44,.3,-8.4+_,.22,-12,0,0,!0);E(c,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let fe=new Bi(1,1,1);for(let{mat:_,cast:S,list:C}of M.values()){let b=new qr(fe,_,C.length);C.forEach((L,D)=>b.setMatrixAt(D,L)),b.receiveShadow=!0,b.castShadow=S,b.computeBoundingSphere(),n.add(b)}let ue=[];for(let{list:_}of M.values())ue.push(..._);let T=(_,S,C,b,L,D,G=0)=>ue.push(new Te().compose(new I(b,L,D),new Ge().setFromEuler(new Bt(0,0,G)),new I(_,S,C)));for(let _ of ce){let S=new I().setFromMatrixPosition(_);T(.4,.05,.42,S.x-.03,S.y+.245,S.z),T(.05,.32,.42,S.x+.215,S.y+.43,S.z)}T(.6,.42,.82,-8.6,.7,-7.2),T(...ie),T(2*Ce+1,.4,_n+1,0,-.2,yi);for(let _ of[-1,1])T(Ce+.6,.3,_n+1,_*Ce/2,9.53,yi,-_*.13);i.field.value=z1(ue);let w=x.color.clone(),O=v.color.clone();return{set fine(_){i.fine.value=_?1:0},set zone(_){i.zone.value=_,x.color.copy(w).multiplyScalar(1-.93*_),v.color.copy(O).multiplyScalar(1-.93*_)}}}var Qm=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],G1=Object.fromEntries(Qm.map(n=>[n,fetch(`./snd/${n}.wav?v=9`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Fe=null,ii,Uc,ps,e0={},Nc=!0,bd=.8,To=null,Ic=null,Fc=!1;var t0=!1,Dc=()=>Nc&&t0&&!Fc?.1:0,Sd=(n,e=.1)=>ps?.gain.setTargetAtTime(n,Fe.currentTime,e),tn={get on(){return Nc},set on(n){Nc=n,Sd(Dc())},get room(){return ps?ps.gain.value:null},get state(){return Fe?.state},set live(n){t0=n,Fe&&(n&&Fe.resume(),Sd(Dc(),n?.4:.18))},sleep(){Fe?.suspend()},get vol(){return bd},set vol(n){bd=n,To?.gain.setTargetAtTime(n/.8,Fe.currentTime,.03)},set zone(n){Fc!==n&&(Fc=n,!(!Fe||!ii)&&(Sd(Dc(),n?.5:.25),Ic.gain.setTargetAtTime(n?.55:0,Fe.currentTime,.2)))}};function n0(){try{Fe=Fe||new AudioContext,Fe.resume()}catch{return}if(ii)return;let n=Fe.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,To=Fe.createGain(),To.gain.value=bd/.8,n.connect(To).connect(Fe.destination),ii=Fe.createGain(),ii.connect(n),Uc=Fe.createBuffer(1,Fe.sampleRate,Fe.sampleRate);let e=Uc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;{let t=Math.round(Fe.sampleRate*2.2),i=Fe.createBuffer(2,t,Fe.sampleRate);for(let a=0;a<2;a++){let s=i.getChannelData(a),o=0;for(let l=0;l<t;l++){let c=l/t;o+=(Math.random()*2-1-o)*(.55-.45*c),s[l]=o*(1-c)**3.2}}let r=Fe.createConvolver();r.buffer=i,Ic=Fe.createGain(),Ic.gain.value=Fc?.55:0,ii.connect(Ic).connect(r).connect(n)}for(let t of Qm)G1[t].then(i=>i&&Fe.decodeAudioData(i.slice(0))).then(i=>{if(i&&(e0[t]=i,t==="room")){let r=Fe.createBufferSource();ps=Fe.createGain(),ps.gain.value=Dc(),r.buffer=i,r.loop=!0,r.connect(ps).connect(To),r.start()}}).catch(()=>{})}var _r=()=>Fe&&ii&&Nc;function ds(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=e0[n];if(!s)return!1;let o=Fe.createBufferSource(),l=Fe.createGain(),c=Fe.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),l.gain.value=e*(.92+Math.random()*.16),c.pan.value=i;let h=o.connect(l);if(r){let u=Fe.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(c).connect(ii),o.start(),!0}function bo(n,e,t,i){let r=Fe.currentTime,a=Fe.createOscillator(),s=Fe.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(ii),a.start(r),a.stop(r+i+.05)}function Km(n,e,t,i){let r=Fe.currentTime,a=Fe.createBufferSource(),s=Fe.createBiquadFilter(),o=Fe.createGain();a.buffer=Uc,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(ii),a.start(r),a.stop(r+i+.1)}function H1(n){let e=Fe.currentTime,t=Fe.createBufferSource(),i=Fe.createBiquadFilter(),r=Fe.createGain();t.buffer=Uc,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(ii),t.start(e),t.stop(e+.5)}var Hn={hit(n,e,t){if(!_r())return;if(!t){ds(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e),{cut:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),l=s-o,c=n==="spike"?.95+.07*e:1;if(!r)ds("set",.55+.35*e);else{let u=.97+Math.random()*.06;l<.98&&ds(i[o],.84*Math.cos(l*Math.PI/2),{rate:c*u,fix:1}),l>.02&&ds(i[o+1],.84*Math.sin(l*Math.PI/2),{rate:c*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?bo(120,38,.42*h*h,.12+.16*h):n==="dig"&&bo(100,40,.32*h*h,.22),n!=="set"&&e>.55&&H1((e-.55)*(n==="spike"?.6:.34))},bounce(n){_r()&&ds("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e){_r()&&(bo(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&ds("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5}))},note(n,e=.07){if(!_r())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Fe.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,l])=>{let c=Fe.createOscillator(),h=Fe.createGain();c.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+l),c.connect(h).connect(ii),c.start(a),c.stop(a+l+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){_r()&&(bo(62,40,.3,.16),setTimeout(()=>_r()&&bo(54,38,.2,.16),190))},swing(){_r()&&Km(500,1200,.12,.12)},rush(n){_r()&&Km(260,1500,.17,n)}};var ri={drive:{name:"Bordata",how:"Carica a fondo e rilascia",key:"Tieni premuto e rilascia",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Rilascia frustando in gi\xF9",key:"Rilascia frustando in gi\xF9, o tasto \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Diagonale stretta",how:"Rilascia frustando di lato",key:"Rilascia frustando di lato, o \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Rilascia frustando in su",key:"Rilascia frustando in su, o tasto \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Pallonetto",how:"Tocco secco, senza caricare",key:"Clic secco, senza caricare",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},W1={"#":{pts:100,name:"Perfetto"},"+":{pts:60,name:"Positivo"},"-":{pts:25,name:"Sporco"},"=":{pts:0,name:"Errore"}},i0={A:"Attacco",E:"Alzata",D:"Difesa"},wd=6,gt={rally:n=>({t:`Scambio di ${n} tocchi`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} ${t} #`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} attacchi #`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("it-IT",{useGrouping:"always"})} punti`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n} per ${e} volte`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} tocchi in trance`:"Entra in trance",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} difese # oltre ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${i0[n]} positiva al ${e}% (min. ${t})`,v:i=>Mr(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Mr(i,n)):0,n:e}),eff:(n,e)=>({t:`Efficienza in attacco ${n}% (min. ${e})`,v:t=>Mr(t,"A")>=e?s0(t,"A"):0,n})},Rt=[{name:"Under 17",goals:[gt.rally(6),gt.att(3),gt.shot("tip",1,"pallonetto")],pool:{drive:1}},{name:"Prima Divisione",goals:[gt.rally(12),gt.shot("roll",2,"roll shot"),gt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"Serie D",goals:[gt.rally(15),gt.shot("topspin",3,"topspin"),gt.combo("Contrattacco",1)],pool:{drive:4,tip:1,roll:1}},{name:"Serie C",goals:[gt.shot("cut",3,"diagonali strette"),gt.combo("Cambio di ritmo",2),gt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"Serie B",goals:[gt.zone(1),gt.combo("Repertorio completo",1),gt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Serie A3",goals:[gt.hard(5,48),gt.combo("Giro perfetto",3),gt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Serie A2",goals:[gt.zone(12),gt.eff(60,10),gt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"SuperLega",goals:[gt.combo("Contrattacco",5),gt.rally(50),gt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"Nazionale",goals:[gt.zone(24),gt.hard(10,56),gt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],r0=n=>n/(Rt.length-1);function a0(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Mr=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),s0=(n,e)=>{let t=Mr(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},Td=()=>({"#":0,"+":0,"-":0,"=":0}),Ed=n=>({cat:n,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:Td(),E:Td(),D:Td()},prev:null}),Oc=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function o0(n,e){let t=Oc(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=W1[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=ri[e.shot],o=n.last.slice(-4),l=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=l?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=l,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Contrattacco",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Cambio di ritmo",350),n.last.length===5&&new Set(n.last).size===5&&(a("Repertorio completo",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:ri[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=wd&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Giro perfetto",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=Oc(n),i}function l0(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function c0(n){let e=["A","E","D"].reduce((c,h)=>c+Mr(n,h),0),t=["A","E","D"].reduce((c,h)=>c+n.tot[h]["#"],0),i=["A","E","D"].reduce((c,h)=>c+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((c,h)=>c+h,0)/12),o=Math.min(1,e/12),l=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(l*2)/2,rows:["A","E","D"].map(c=>({s:c,name:i0[c],n:Mr(n,c),h:n.tot[c]["#"],pos:Mr(n,c)?Math.round(100*(n.tot[c]["#"]+n.tot[c]["+"])/Mr(n,c)):0,err:n.tot[c]["="],eff:s0(n,c)}))}}var Ad=n=>n>=9.5?"Fuori categoria":n>=8.5?"Trascinatore":n>=7.5?"Tra i migliori":n>=6.5?"Prestazione solida":n>=6?"Sufficiente":n>=5?"Da rivedere":"Serata storta",Bc=n=>n>=100?3:n>=30?2:n>=8?1:0,h0=[8,30,100],u0="vp-carriera",q1=()=>({cat:0,sel:0,goals:Rt.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0});function d0(){let n=q1();try{let e=JSON.parse(localStorage.getItem(u0)||"null");e?n={...n,...e,goals:Rt.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=+localStorage.getItem("vp-best")||0}catch{}return n}function zc(n){try{localStorage.setItem(u0,JSON.stringify(n))}catch{}}function p0(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};Rt[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Bc(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Bc(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<Rt.length-1&&(n.cat++,n.sel=n.cat,t.promo=Rt[n.cat].name),zc(n),t}var nn={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var X1="MIA!";var f0="sites.smartlabdesign.it/mia",Me=n=>document.getElementById(n),qi=n=>Math.round(n).toLocaleString("it-IT",{useGrouping:"always"}),la=(n,e,t)=>Math.max(e,Math.min(t,n)),fs={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},m0={"#":"g","+":"p","-":"m","=":"e"},Cd=matchMedia("(pointer:coarse)").matches,g0='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',j1={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},Y1=[{name:"Palestra",sub:"Pepper, senza rete",img:"palestra.webp",on:1},{name:"PalaPanini",sub:"Modena, 1985",tag:"Il tempio del volley"},{name:"Palaverde",sub:"Villorba, Treviso, 1983"},{name:"PalaBarton",sub:"Perugia"},{name:"PalaTrento",sub:"Trento"},{name:"Eurosuole Forum",sub:"Civitanova"},{name:"PalaDozza",sub:"Bologna, 1957"},{name:"Mandela Forum",sub:"Firenze, 1985"},{name:"Arena di Verona",sub:"Sotto le stelle",tag:"USA-URSS 1988, Europei 2023"},{name:"Beach volley",sub:"Sabbia, vento, due contro due",beach:1}],Z1=[{name:"Mikasa V200W",sub:"In gioco dal 2019",img:"v200w.webp",on:1},{name:"Mikasa MVA200",sub:"Fino al 2019"},{name:"Mikasa MVL200",sub:"Anni Novanta"},{name:"Molten",sub:"Serie A 1997/98"},{name:"Bianco in cuoio",sub:"Prima del colore"}],$1=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function v0({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s}){let o=Me("aim"),l=o.getContext("2d"),c=Math.min(2,devicePixelRatio||1),h=null,u=0,d=0,p=0,m=null,y=0,f="",g=()=>{p=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),o.width=o.height=p*4*c,o.style.width=o.style.height=p*4+"px"};g(),addEventListener("resize",g);function v(k,Y,ee,J,re=0){l.strokeStyle=ee;for(let[me,xe]of re?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])l.globalAlpha=J*(me===1?1:xe*re),l.lineWidth=Y*me,l.beginPath(),l.arc(0,0,k,0,6.2832),l.stroke();l.globalAlpha=1}let x=0;function M(k,Y){l.setTransform(c,0,0,c,0,0),l.clearRect(0,0,p*4,p*4);let ee=!1,J=p*.5;if(k){ee=!0,o.style.transform=`translate(${k.x-p*2}px,${k.y-p*2}px)`,l.translate(p*2,p*2);let re=k.left,me=Math.abs(re)<=k.win,xe=me?1:re>0?la(1-(re-k.win)/.34,0,1)**1.6*.75:0,Ae=!me&&re<0,_e=(tt,$e,Et)=>Math.round(tt+($e-tt)*Et),be=Ae?fs["-"]:`rgb(${_e(255,61,xe)},255,${_e(255,160,xe)})`,Le=1+Math.max(0,re)*2.2-(re<0?Math.min(.12,-re):0);if(me){let tt=1-Math.abs(re)/k.win*.45,$e=l.createRadialGradient(0,0,0,0,0,J*1.7);$e.addColorStop(0,"rgba(61,255,160,0)"),$e.addColorStop(.4,`rgba(61,255,160,${.05*tt})`),$e.addColorStop(.6,`rgba(61,255,160,${.38*tt})`),$e.addColorStop(1,"rgba(61,255,160,0)"),l.fillStyle=$e,l.beginPath(),l.arc(0,0,J*1.7,0,6.2832),l.fill()}v(J,me?5:2,me?fs["#"]:"#fff",me?1:.62,me?1:.35),l.strokeStyle=me?fs["#"]:"#fff",l.lineWidth=me?6:3,l.lineCap="round";let qe=me?J*1.17:J*1.3-J*.1*xe;l.globalAlpha=me?1:.35+.5*xe;for(let tt=0;tt<4;tt++){let $e=tt*1.5708+.7854;l.beginPath(),l.arc(0,0,qe,$e-.2,$e+.2),l.stroke()}l.globalAlpha=1,(Le>1.01||Ae)&&v(J*Le,2.5+4*xe,be,la((.8-re)*5,0,1),.5+.5*xe),me&&(ee="go")}if(m){m.t+=Y;let re=m.t/.42;re>=1?m=null:k||(o.style.transform=`translate(${m.x-p*2}px,${m.y-p*2}px)`,l.translate(p*2,p*2),ee=!0,v(J*(1+.75*(1-(1-re)**3)),7*(1-re)+1,m.c,(1-re)**1.5,m.g))}o.style.opacity=ee?1:0,x+=((ee==="go"?1:0)-x)*(1-Math.exp(-Y*(ee==="go"?40:7))),Me("edge").style.opacity=x*.85,document.body.classList.toggle("now",ee==="go"),u!==d&&(u+=(d-u)*(1-Math.exp(-Y*11)),Math.abs(d-u)<3&&(u=d),Me("pts").textContent=qi(u)),y>0&&(y-=Y)<=0&&Me("judge").classList.remove("on")}let R=(k,Y)=>{k.classList.remove(Y),k.offsetWidth,k.classList.add(Y)};function A(){let k=Oc(h);Me("mult").textContent="\xD7"+k,Me("mult").className=k>1?"up":"",Me("rally").textContent=h.rally,Me("left").innerHTML=[0,1,2].map(re=>`<i class="${re<h.balls?"":"off"}">${g0}</i>`).join(""),Me("left").setAttribute("aria-label",`Palloni rimasti: ${h.balls}`),Me("flow").style.setProperty("--k",h.zone?1:Math.min(1,h.hash/wd));let Y=Rt[h.cat].goals,ee=Y.findIndex((re,me)=>!n.goals[h.cat][me]&&re.v(h)<re.n),J=Y[ee];Me("goal").hidden=!J,J&&(Me("gname").textContent=J.t,Me("gbar").style.transform=`scaleX(${la(J.v(h)/J.n,0,1)})`)}function F(k){let Y=Me("strip"),ee=document.createElement("b");for(ee.className=m0[k[1]]+" in",ee.textContent=k,Y.append(ee);Y.children.length>(innerWidth<600?8:14);)Y.firstChild.remove()}let E=[],U={play(k){ve(),h=k,u=d=0,Me("pts").textContent="0",Me("strip").innerHTML="",Me("rcat").textContent=Rt[k.cat].name,E=Rt[k.cat].goals.map((Y,ee)=>!!n.goals[k.cat][ee]),document.body.className="play"+(Cd&&n.runs<3?" guide":""),U.clear(),A()},cue(k,Y=""){f!==k+Y&&(f=k+Y,Me("act").innerHTML=k?`${k}${Y?` <span>${Y}</span>`:""}`:"")},clear(){Me("judge").classList.remove("on"),y=0},say(k,Y,ee,J=1.15){let re=Me("judge");re.style.setProperty("--c",fs[k]||"#fff"),re.innerHTML=`<strong>${Y}</strong><small>${ee}</small>`,R(re,"on"),y=J},touch(k,Y,ee){ee.skill==="A"&&document.body.classList.remove("guide"),A(),F(ee.skill+ee.grade),d=k.pts,R(Me("pts"),"hit");let J=ee.skill==="A"?ri[ee.shot].name:{E:"Alzata",D:"Difesa"}[ee.skill],re=ee.clean?"pulita":ee.grade==="#"?"perfetta":ee.grade==="+"?ee.early?"in anticipo":"in ritardo":ee.early?"troppo presto":"troppo tardi",me=Y.zoneOn?"In trance":Y.tags.at(-1);U.say(ee.grade,me&&!Y.zoneOn?me:`${J} ${ee.grade}`,`+${qi(Y.pts)}${ee.kmh?` \xB7 ${ee.kmh} km/h`:""}${Y.same&&!me?" \xB7 colpo gi\xE0 letto":ee.grade==="#"?ee.clean?" \xB7 palla pulita":"":` \xB7 ${re}`}`,me?1.6:1.1),m={t:0,x:parseFloat(U.x||innerWidth/2),y:parseFloat(U.y||innerHeight/2),c:fs[ee.grade],g:ee.grade==="#"?1:.4},Y.zoneOn&&(Me("zt").textContent="In trance",R(Me("zt"),"on")),document.body.classList.toggle("zone",!!k.zone),Rt[k.cat].goals.forEach((xe,Ae)=>{!E[Ae]&&xe.v(k)>=xe.n&&!xe.t.includes("%")&&(E[Ae]=!0,Me("toast").innerHTML=`<b>Obiettivo centrato</b> ${xe.t}`,R(Me("toast"),"on"))})},miss(k){U.say("=",k,"")},ground(k){A(),document.body.classList.remove("zone");let Y=k.code.at(-1);F(Y),U.say("=",Me("judge").querySelector("strong")?.textContent||"Palla a terra",k.balls?`Palla a terra \xB7 ${k.balls===1?"ultimo pallone":"restano due palloni"}`:"Palla a terra",2.2)},at(k,Y){U.x=k,U.y=Y},marker:M,stick(k,Y){let ee=Me("stick");if(ee.style.opacity=k?1:0,!k)return;ee.style.transform=`translate(${k[0]}px,${k[1]}px)`;let J=Y[0]-k[0],re=Y[1]-k[1],me=Math.max(1,Math.hypot(J,re)/44);ee.firstElementChild.style.transform=`translate(${J/me}px,${re/me}px)`},end(k,Y){q(k,Y)},ready(){Me("go").disabled=!1,Me("go").textContent="Scendi in campo",U.intro()},fail(k){ve(),Me("go").textContent=k},menu(k){document.body.className="menu",Me("resume").hidden=!k,Me("go").classList.toggle("ghost",k),Me("go").textContent=k?"Ricomincia":"Scendi in campo",ie(),k||L()}},B=null;Me("elogo").innerHTML=`<svg viewBox="${nn.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${nn.word}"/><path fill="#3dffa0" d="${nn.mark+nn.ball}"/></svg>`;function q(k,Y){let ee=c0(k);B={r:k,R:ee},document.body.className="end";let J=n.bestRally-k.bestRally,re=Rt[k.cat].goals.map((xe,Ae)=>({g:xe,i:Ae,ok:n.goals[k.cat][Ae],v:xe.v(k)})),me=re.filter(xe=>!xe.ok).sort((xe,Ae)=>Ae.v/Ae.g.n-xe.v/xe.g.n)[0];Me("ehead").innerHTML=Y.promo?`Promosso in ${Y.promo}`:Ad(ee.vote),Me("ehead").className=Y.promo?"promo":"",Me("evote").textContent=String(ee.vote).replace(".",","),Me("ecat").textContent=Rt[k.cat].name,Me("epts").innerHTML=`<b>${qi(k.pts)}</b> punti${Y.record?" <em>record</em>":""}`,Me("erally").innerHTML=`<b>${k.bestRally}</b> tocchi di fila${Y.rallyRecord?" <em>record</em>":""}`,Me("etop").innerHTML=`<b>${k.top}</b> km/h`,Me("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+ee.rows.map(xe=>`<tr><th>${xe.name}</th><td>${xe.n}</td><td class="g">${xe.h}</td><td>${xe.err}</td><td>${xe.pos}</td><td>${xe.eff}</td></tr>`).join(""),Me("ecode").innerHTML=k.code.slice(-36).map(xe=>`<b class="${m0[xe[1]]}">${xe}</b>`).join(""),Me("egoals").innerHTML=re.map(xe=>`<li class="${xe.ok?"ok":""}"><span>${xe.g.t}</span><i>${xe.ok?"fatto":`${qi(Math.min(xe.v,xe.g.n))} su ${qi(xe.g.n)}`}</i></li>`).join(""),Me("enext").textContent=Y.promo?"Il compagno ora attacca pi\xF9 forte e legge meglio i tuoi colpi.":Y.stars.length?`${ri[Y.stars[0]].name}: una stella in pi\xF9 nel repertorio.`:J>0&&J<=6?`Il tuo scambio pi\xF9 lungo \xE8 a ${J===1?"un tocco":J+" tocchi"}.`:me?`Per salire di categoria manca: ${me.g.t}.`:"",Me("ecard").hidden=!0,Me("share").textContent="Condividi il tabellino"}let V=()=>{let{r:k,R:Y}=B;return`${X1} ${Rt[k.cat].name}, voto ${String(Y.vote).replace(".",",")}
${qi(k.pts)} punti, scambio di ${k.bestRally} tocchi
${k.code.slice(-12).join(" ")}
La prossima \xE8 tua?
https://${f0}/`};function K(){let{r:k,R:Y}=B,ee=document.createElement("canvas");ee.width=1080,ee.height=1350;let J=ee.getContext("2d"),re="italic 900 ",me='"Sofia Extra",sans-serif',xe='"Sofia Text",sans-serif',Ae=J.createLinearGradient(0,0,500,1350);Ae.addColorStop(0,"#23184f"),Ae.addColorStop(.45,"#0d0c18"),Ae.addColorStop(1,"#07080c"),J.fillStyle=Ae,J.fillRect(0,0,1080,1350);let _e=J.createRadialGradient(860,240,0,860,240,560);_e.addColorStop(0,"#6d4cff88"),_e.addColorStop(1,"#6d4cff00"),J.fillStyle=_e,J.fillRect(0,0,1080,900);let be=(qe,tt,$e,Et,qt="#fff",z="left")=>{J.font=Et,J.fillStyle=qt,J.textAlign=z,J.fillText(qe,tt,$e)};J.save(),J.translate(66,62),J.scale(.352,.352),J.translate(-nn.box[0],-nn.box[1]),J.fillStyle="#fff",J.fill(new Path2D(nn.word),"evenodd"),J.fillStyle="#3dffa0",J.fill(new Path2D(nn.mark+nn.ball)),J.restore(),be(Rt[k.cat].name,1008,398,"700 42px "+xe,"#b9a8ff","right"),be(String(Y.vote).replace(".",","),1008,250,re+"270px "+me,"#3dffa0","right"),be(Ad(Y.vote),1008,340,"700 42px "+xe,"#fff","right"),be(qi(k.pts),72,520,re+"190px "+me),be(`punti \xB7 scambio di ${k.bestRally} tocchi \xB7 ${k.top} km/h`,76,578,"700 42px "+xe,"#d9d6ea");let Le=690;["Tot","#","Err","Pos%","Eff%"].forEach((qe,tt)=>be(qe,482+tt*127,Le,"700 36px "+xe,"#a9a4c4","right"));for(let qe of Y.rows)Le+=86,J.fillStyle="#ffffff14",J.fillRect(72,Le-62,936,74),be(qe.name,92,Le-10,"700 46px "+xe),[qe.n,qe.h,qe.err,qe.pos,qe.eff].forEach((tt,$e)=>be(String(tt),482+$e*127,Le-8,re+"60px "+me,$e===1?"#3dffa0":"#fff","right"));return Le=1040,k.code.slice(-24).forEach((qe,tt)=>be(qe,72+tt%12*79,Le+Math.floor(tt/12)*78,re+"58px "+me,fs[qe[1]])),be("La prossima \xE8 tua?",72,1242,re+"84px "+me),be(f0,76,1300,"700 38px "+xe,"#b9a8ff"),ee}Me("share").onclick=async()=>{let k=K(),Y=await new Promise(re=>k.toBlob(re,"image/png")),ee=new File([Y],"tabellino.png",{type:"image/png"});if(Cd&&navigator.canShare?.({files:[ee]}))try{await navigator.share({files:[ee],text:V()});return}catch(re){if(re.name==="AbortError")return}let J=!1;try{await navigator.clipboard.writeText(V()),J=!0}catch{}Me("ecard").src=k.toDataURL("image/png"),Me("ecard").hidden=!1,Me("share").textContent=J?"Testo copiato, immagine qui sotto":"Immagine qui sotto, da salvare",Me("ecard").scrollIntoView({block:"center",behavior:"smooth"})},Me("again").onclick=e,Me("tomenu").onclick=()=>U.menu(!1);let j=n.sel;function se(){let k=Rt[j],Y=j<=n.cat;Me("cgoals").innerHTML=k.goals.map((ee,J)=>`<li class="${n.goals[j][J]?"ok":""}">${ee.t}</li>`).join(""),Me("cnote").textContent=Y?j===n.cat?j<Rt.length-1?`Centra i tre obiettivi, anche in prove diverse, e sali in ${Rt[j+1].name}.`:"Il livello pi\xF9 alto. Da qui si gioca per il record.":"Categoria superata, puoi rigiocarla quando vuoi.":`Si apre con la promozione dalla ${Rt[j-1].name}.`}function ie(){j=n.sel,Me("cats").innerHTML=Rt.map((ee,J)=>`<button data-c="${J}" aria-pressed="${J===j}" class="${J>n.cat?"lk":J<n.cat?"dn":""}">${ee.name}</button>`).join(""),se(),Me("cats").querySelectorAll("button").forEach(ee=>ee.onclick=()=>{j=+ee.dataset.c,j<=n.cat&&(n.sel=j,s()),Me("cats").querySelectorAll("button").forEach(J=>J.setAttribute("aria-pressed",J===ee)),se()});let k=Me("cats").querySelector("[aria-pressed=true]");k&&(Me("cats").scrollLeft=k.offsetLeft-Me("cats").clientWidth/2+k.offsetWidth/2);let Y=(ee,J)=>`<div class="card ${J}${ee.on?" on":""}">${ee.img?`<img src="${ee.img}" alt="">`:J==="sc"?$1(ee.beach):`<span class="ph">${g0}</span>`}<div><b>${ee.name}</b><small>${ee.sub}${ee.tag?`<br>${ee.tag}`:""}</small></div>${ee.on?"":"<em>In arrivo</em>"}</div>`;Me("scenes").innerHTML=Y1.map(ee=>Y(ee,"sc")).join(""),Me("balls").innerHTML=Z1.map(ee=>Y(ee,"bl")).join(""),Me("shots").innerHTML=Object.entries(ri).map(([ee,J])=>{let re=n.shots[ee]||0,me=Bc(re),xe=h0[Math.min(2,me)],Ae=me>=3?1:re/xe;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${j1[ee]}"/></svg><div><b>${J.name}</b><small>${Cd?J.how:J.key}</small><span class="st" style="--p:${Ae}">${me>=3?`${re} #, padronanza completa`:`${re} su ${xe} #`}<i>${"\u2605".repeat(me)}${"\u2606".repeat(3-me)}</i></span></div></div>`}).join(""),Me("tot").innerHTML=n.runs?`Record <b>${qi(n.best)}</b> \xB7 scambio pi\xF9 lungo <b>${n.bestRally}</b> \xB7 punti in carriera <b>${qi(n.total)}</b>`:""}Me("go").onclick=e,Me("resume").onclick=t,Me("esc").onclick=i,Me("vol").value=n.vol,Me("vol").oninput=k=>r(+k.target.value);for(let[k,Y]of Object.entries(a))Me(k).onclick=ee=>{ee.currentTarget.textContent=Y()};let[ce,Q]=nn.c;Me("logo").innerHTML=`<svg viewBox="${nn.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${nn.word}"/><g clip-path="url(#lc)"><path d="${nn.cut}"/></g><path d="${nn.leg}"/></g><path class="x" d="${nn.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${nn.ball}"/></svg>`;let he=Me("logo"),le=he.querySelector(".w"),X=he.querySelector("rect"),te=le.children[1],oe=le.children[2],fe=he.querySelector(".x"),ue=he.querySelector("circle"),T=he.querySelector(".b"),w=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[ce,Q]],O=.72,_=k=>{let Y=la(k,0,.99999)*(w.length-1),ee=Math.floor(Y),J=Y-ee,re=me=>w[la(me,0,w.length-1)];return[0,1].map(me=>{let xe=re(ee-1)[me],Ae=re(ee)[me],_e=re(ee+1)[me],be=re(ee+2)[me];return .5*(2*Ae+(_e-xe)*J+(2*xe-5*Ae+4*_e-be)*J*J+(3*Ae-xe-3*_e+be)*J*J*J)})};function S(k){let Y=k<O,ee=la(k/O,0,1),J=1/(1+11*(1-ee)),re=((J-1/12)/(11/12))**.62,[me,xe]=Y?_(re):[ce,Q],Ae=k-O,_e=(Et,qt)=>Y?0:Math.exp(-Ae*qt)*Math.sin(Ae*Et),be=58*_e(19,5.6),Le=Y?0:.15*Math.exp(-Ae*7)*Math.cos(Ae*19),qe=_e(23,6.5);T.setAttribute("transform",`translate(${me+.31*be} ${xe+.95*be}) rotate(70) scale(${J*(1-Le)} ${J*(1+Le*.7)}) rotate(${-70+(Y?-560*(1-re):0)}) translate(${-ce} ${-Q})`),ue.setAttribute("transform",`translate(${me} ${xe}) scale(${J})`),ue.style.display=Y?"":"none",oe.style.display=Y?"":"none",X.setAttribute("x",Y?me:1600),te.style.display=Y?"":"none",le.setAttribute("transform",`translate(${22*qe} ${15*qe})`);let tt=la(Ae/.13,0,1),$e=(1-tt)**2;return fe.style.opacity=Y?0:Math.min(1,tt*4),fe.setAttribute("transform",`translate(${70*$e+.31*be*.35} ${-250*$e+.95*be*.35})`),k<O+1.15}let C=matchMedia("(prefers-reduced-motion: reduce)").matches,b=0;function L(k=.26){let Y=++b;return new Promise(ee=>{if(C){S(9),ee();return}let J=-k,re=0;S(0);let me=xe=>{if(Y!==b){ee();return}J+=re?Math.min(1/30,(xe-re)/1e3):0,re=xe,S(Math.max(0,J))?requestAnimationFrame(me):(S(9),ee())};requestAnimationFrame(me)})}let D=Me("intro"),G=D.firstElementChild,N=he.firstElementChild,W=!0;G.append(N),S(0),U.busy=!1;let H=()=>new Promise(requestAnimationFrame),Z=k=>new Promise(Y=>setTimeout(Y,k));function ve(){W&&(W=!1,U.busy=!1,b++,S(9),he.append(N),D.remove())}U.intro=async()=>{let k=0,Y=performance.now(),ee=Y;for(;k<4&&Y-ee<4e3;){let me=await H();k=me-Y<70?k+1:0,Y=me}if(!W||(D.classList.add("on"),U.busy=!0,await L(.35),!W)||(await Z(C?500:380),!W))return;let J=G.getBoundingClientRect(),re=he.getBoundingClientRect();D.classList.add("up"),C||await G.animate([{transform:"none"},{transform:`translate(${re.left-J.left}px,${re.top-J.top}px) scale(${re.width/J.width})`}],{duration:620,easing:"cubic-bezier(.7,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),ve()};for(let k of["pointerdown","keydown"])addEventListener(k,Y=>{W&&D.classList.contains("on")&&(Y.stopImmediatePropagation(),Y.preventDefault(),ve())},!0);let ye=0;Me("logo").addEventListener("pointerdown",()=>{ye=setTimeout(()=>{n.cat=Rt.length-1,s(),ie()},3e3)});for(let k of["pointerup","pointerleave","pointercancel"])Me("logo").addEventListener(k,()=>clearTimeout(ye));return U.logoAt=S,ie(),U}var J1=n=>document.getElementById(n),Oe=(n=0,e=0,t=0)=>new I(n,e,t),ih=9.81,Uo=1.78,K1=1.66,Un=7.5,Fn=new Ec({antialias:!0,powerPreference:"high-performance"});Fn.outputColorSpace=Nt;Fn.toneMapping=lc;Fn.toneMappingExposure=1.05;Fn.shadowMap.enabled=!0;Fn.shadowMap.type=ec;document.body.prepend(Fn.domElement);var wt=new dr;wt.background=new De("#3a4048");wt.fog=new qs("#a9a59c",20,90);var Dt=new Ot(70,1,.03,70);Dt.position.set(0,K1,0);Dt.rotation.order="YXZ";wt.add(Dt);var Si=!0,Ze=$m(Fn,wt,Dt),Ho=()=>Ze.resize(Si),Qc=n=>Ze.render(n);addEventListener("resize",Ho);Ho();var rh=n=>(n.layers.enable(1),wt.add(n),n);function Qd(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new js(r);return i&&(a.colorSpace=Nt),a.anisotropy=8,a}var y0=7,Yi=()=>(y0=y0*16807%2147483647)/2147483647;{let n=new dr;n.background=new De("#30343f");let e=(t,i,r,a,s,o,l="#ffffff")=>{let c=new ct(new Zt(a,s),new An({color:new De(l).multiplyScalar(o),side:$t}));c.position.set(t,i,r),c.lookAt(0,0,0),n.add(c)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),wt.environment=new aa(Fn).fromScene(n,.03).texture,wt.environmentIntensity=.62}rh(new oo("#dfe8ff","#6b4a30",.75));var hi=new $r("#fff3e2",2.3);hi.position.set(-3.5,9,-1);hi.target.position.set(0,0,-3.6);hi.castShadow=!0;hi.shadow.mapSize.set(2048,2048);hi.shadow.bias=-4e-4;hi.shadow.normalBias=.02;Object.assign(hi.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});hi.shadow.radius=4;rh(hi);wt.add(hi.target);var N0=new $r("#ffdcae",1.5);N0.position.set(-9,8,-10);rh(N0);var ah=new $r("#fff4e6",1.25);ah.position.set(2,4,6);ah.target.position.set(0,1,-6);rh(ah);wt.add(ah.target);var F0=Jm(wt,Qd,Yi);{let n=new qa(256,{type:yn}),e=new Wa(.1,60,n);e.position.set(0,1.7,-3.5),wt.add(e),e.update(Fn,wt),wt.remove(e),wt.environment=new aa(Fn).fromCubemap(n.texture).texture,wt.environmentIntensity=1.25,n.dispose()}var O0=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},an=.105,Re=new ct(new mi(an,24,16),new Ct({color:"#e8a623",roughness:.46}));async function Q1(){let n=await fetch("./ball.bin").then(u=>{if(!u.ok)throw new Error("pallone");return u.arrayBuffer()}),e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,r=(u,d)=>new d(n.slice(i+t[u][0],i+t[u][0]+t[u][1])),a=async(u,d)=>{let p=new jt(await createImageBitmap(new Blob([r(u,Uint8Array)],{type:"image/webp"})));return p.flipY=!1,p.anisotropy=8,d&&(p.colorSpace=Nt),p.needsUpdate=!0,p},[s,o,l]=await Promise.all([a("map",!0),a("nrm"),a("rgh")]),c=new ut;c.setAttribute("position",new st(r("pos",Float32Array),3)),c.setAttribute("normal",new st(r("nor",Float32Array),3)),c.setAttribute("uv",new st(r("uv",Float32Array),2)),c.setIndex(new st(r("idx",Uint16Array),1)),Re.geometry=c,Re.material=O0(new Ct({map:s,normalMap:o,roughnessMap:l,normalScale:new pe(1.5,-1.5),roughness:1,envMapIntensity:1}));let h=new ut;h.setAttribute("position",new st(r("gp",Float32Array),3)),h.setAttribute("color",new st(r("gc",Float32Array),3)),h.setIndex(new st(r("gi",Uint16Array),1)),h.computeVertexNormals();for(let u of Bd)u.geometry=h,u.material.map=null,u.material.color.set("#fff"),u.material.vertexColors=!0,u.material.roughness=.6,u.material.needsUpdate=!0}Re.castShadow=!0;wt.add(Re);var Ar={v:0,dir:Oe(0,0,1)},x0=new Te,Rd=new Te,_0=new Ge;Re.matrixAutoUpdate=!1;function B0(){if(Re.updateMatrix(),Ar.v>.004){_0.setFromUnitVectors(Oe(0,0,1),Ar.dir);let n=Ar.v;Rd.makeRotationFromQuaternion(_0),x0.makeScale(1+n*.45,1+n*.45,1-n).premultiply(Rd).multiply(Rd.clone().invert());let e=Re.position.clone();Re.matrix.setPosition(0,0,0).premultiply(x0).setPosition(e.x,e.y,e.z)}}var ey=new mi(an,22,14),Bd=Array.from({length:16},(n,e)=>{let t=new ct(ey,Re.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,wt.add(t),t}),qc=Oe();function ty(n){let e=Si&&n>9.5&&Ke==="play"&&Ht<=0&&In<=0;Bd.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/Bd.length;t.position.copy(Re.position).addScaledVector(qc,-r*Math.min(.046-.016*wr,mt)),t.quaternion.copy(Re.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*wr)*Math.min(1,(n-9.5)/3)})}var eh=new ct(new Zt(.5,.5),new An({map:Qd(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));eh.rotation.x=-Math.PI/2;wt.add(eh);var No=new Cn;No.position.set(0,0,-Un);wt.add(No);var Mt=null,ot=null,Fo=new Cn;Fo.rotation.y=Math.PI;wt.add(Fo);async function ny(){let n=async(l,c)=>{let h=await fetch(l);if(!h.ok)throw new Error(l+" "+h.status);return h[c]()},e=new Zr,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin.gz?v=9").then(jo),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg")]);r.flipY=!1,a.flipY=!1;for(let l of[r,a])l.colorSpace=Nt,l.anisotropy=8;Mt=new Mo(No,t,Uo),No.updateMatrixWorld(!0),ot=new Mo(Fo,t,Uo,{lu:fa,lf:th,half:.18}),Fo.updateMatrixWorld(!0);let s=(l,c)=>(l.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${c==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},l.customProgramCacheKey=()=>"soft"+c,l),o=[s(new Ct({map:r,roughness:.62}),"skin"),s(new Ct({map:a,roughness:.82,side:$t}),"cloth"),s(new Ct({map:a,roughness:.76,side:$t}),"cloth"),new Ct({color:"#ecebe6",roughness:.5}),new Ct({color:"#131c3c",roughness:.9})];o.forEach(O0),t.groups.forEach((l,c)=>{let h=new ut,u=l.count,d=(R,A)=>new st(new Float32Array(i,l[R],u*A),A);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new st(new Uint8Array(i,l.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),l.ni&&h.setIndex(new st(new Uint32Array(i,l.idx,l.ni),1));let p=new zi(h,o[c]);p.bind(Mt.skeleton,new Te),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,Mt.root.add(p);let m=new Uint8Array(i,l.si,u*4),y=l.ni?new Uint32Array(i,l.idx,l.ni):null,f=y?l.ni:u,g=[],v=R=>{let A=m[R*4];return A>=3&&A<=13};for(let R=0;R<f;R+=3){let A=y?y[R]:R,F=y?y[R+1]:R+1,E=y?y[R+2]:R+2;!v(A)&&!v(F)&&!v(E)&&g.push(A,F,E)}let x=h.clone();x.setIndex(g);let M=new zi(x,o[c]);M.bind(ot.skeleton,new Te),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,ot.root.add(M),M.material=o[c].clone(),M.material.colorWrite=M.material.depthWrite=!1})}var ep=new Cn;wt.add(ep);var M0=Oe(0,1,0),iy=Oe(1,0,0),fa=.296,th=.258,kc=new Ge,Oo=[];function ry(n){let i=.636-(fa+th),r=s=>s>=.636?s-i:s>=.334?fa+(s-.334)*th/(.636-.334):s*fa/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function ay(){let n=ry(await Vm(new URL("./arm/",location.href).href)),e=Qd(512,512,(t,i,r)=>{t.fillStyle="#eeeef0",t.fillRect(0,0,i,r),t.fillStyle="#10244c",t.fillRect(0,r-60,i,60),t.lineCap="round";for(let a=0;a<15;a++){let s=Yi()*i,o=r*(.25+Yi()*.7);for(let l=0;l<26;l++){t.strokeStyle=`rgba(16,36,76,${.25+Yi()*.7})`,t.lineWidth=1+Yi()*3.2;let c=l*2.1-26,h=50+Yi()*95;t.beginPath(),t.moveTo(s+c*.5,o+c),t.quadraticCurveTo(s+h*.5,o+c-16,s+h,o+c-h*.45),t.stroke()}}for(let a=0;a<2600;a++)t.fillStyle=`rgba(${Yi()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(Yi()*i,Yi()*r,1,3)},!0);for(let t of[-1,1]){let i=new Yt,r=new Yt,a=new Yt;i.add(r),r.position.y=fa,r.add(a),a.position.y=th;let s={vmA:{value:new pe},vmP:{value:new I(1,.5,1)},vmR:{value:new Ie},vmE:{value:Oe()},vmS:{value:Oe()},vmC:{value:.72}},o=Ze.viewmodel(Wm(n),s),l=new zi(Hm(n,t),o);l.layers.enable(1),l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!0,ep.add(l),l.add(i);let c=Gm(a),h=qm(n,t,i,r,a,l,c),u=sy(l,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,v])=>new pe(v,g)),p=new Xr(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let v=m.getX(g),x=m.getY(g),M=m.getZ(g),R=Math.atan2(M,v),A=1+.03*Math.sin(5*R+x*38)*vt(x,-.03,.12)+.018*Math.sin(9*R-x*60)*vt(x,-.02,.1);m.setXYZ(g,v*A,x,M*A*.96)}p.computeVertexNormals();let y=Ze.viewmodel(new Ct({map:e,roughness:.82,side:$t}),s,!0),f=new ct(p,y);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),Oo.push({sign:t,meshes:[l,f],clavicle:i,hinge:r,wristBone:a,arc:c,digits:h,...u,u:s,mats:[o,y],shoulder:Oe(),elbow:Oe(),wrist:Oe(),tip:Oe()})}Ze.rig=Oo}function vt(n,e,t){return _t.smoothstep(n,e,t)}function sy(n,e,t){let i=n.skeleton,r=i.bones.length,a=new Yt,s=[0,1,2].map(()=>new Yt);a.position.y=fa,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],l=[...i.bones,a,...s],c=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],y=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let E=0;E<4;E++)d.getComponent(f,E)===1&&d.setComponent(f,E,r+3);continue}let v=(g-fa)/.085,x=vt(-v,0,1),M=vt(v,0,1),R=0;for(;R<2&&g>m[R+1];)R++;let A=vt(g,m[R],m[R+1]),F=[[0,x],[r,1-x-M],[y[R],M*(1-A)],[y[R+1],M*A]];d.setXYZW(f,...F.map(E=>E[0])),p.setXYZW(f,...F.map(E=>E[1]))}return n.bind(new fi(l,c),new Te),{mid:a,tw:s}}var sh=new ct(new mi(.115,20,14),new An({colorWrite:!1,depthWrite:!1}));sh.castShadow=!0;sh.scale.set(.85,1.15,1);wt.add(sh);var Do=0,_i=Oe(),Dn=n=>n.set(-n.x,n.y,-n.z);function oy(n,e){let t=new Bt().setFromQuaternion(n.W[2],"YXZ");return Dn(e.set(0,(.094-.034*Do)*Uo,(.07+.034*Do)*Uo).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var ms=Oe(),wo=Oe(),Eo=Oe(),Vc=Oe(),S0=Oe(),Ao=Oe(),Sr=Oe(),Xi=Oe(),Co=new Ge,b0=new Ge,T0=new Te,Ld=new Ge,Gc=new Ge,ly=Oe();function cy(){let n=ot.side.L.arm,e=ot.side.R.arm;for(let t of Oo){let i=t.sign<0?n:e;Eo.copy(i.shoulder),ms.copy(i.elbow),wo.copy(i.wrist),i.jolt&&(ms.y+=i.jolt*.55,wo.y+=i.jolt),Dn(Eo),Dn(ms),Dn(wo),t.shoulder.copy(Eo),t.elbow.copy(ms),t.wrist.copy(wo),t.tip.copy(i.wrist).addScaledVector(i.g,.15),Dn(t.tip),Sr.copy(i.g),Xi.copy(i.n).negate(),Dn(Sr),Dn(Xi),Xi.addScaledVector(Sr,-Xi.dot(Sr)).normalize(),Ao.crossVectors(Sr,Xi),Co.setFromRotationMatrix(T0.makeBasis(Ao,Sr,Xi)),Vc.subVectors(wo,ms).normalize(),S0.subVectors(ms,Eo).normalize(),Sr.copy(M0).applyQuaternion(Co),b0.setFromUnitVectors(Sr,Vc).multiply(Co),t.arc.update(Vc,Co),Xi.copy(i.h),Dn(Xi);let r=(s,o)=>(Ao.crossVectors(Xi,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(T0.makeBasis(Ao,s,ly.crossVectors(Ao,s))));r(S0,Ld),r(Vc,Gc),t.clavicle.position.copy(Eo),t.clavicle.quaternion.copy(Ld),t.hinge.quaternion.copy(Ld).invert().multiply(Gc),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),kc.copy(Gc).invert().multiply(b0);let a=2*Math.atan2(kc.y,kc.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(M0,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Gc).invert().multiply(Co);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(l=>l.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((l,c)=>l.quaternion.copy(s.rest[c]).multiply(kc.setFromAxisAngle(iy,-o*(c?1:.55))))}}}var rt=[{who:"me",act:"spike",label:"SCHIACCIA",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"PALLEGGIA",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"BAGHER",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],zd=1,kd=0,Xc=.07,Ke="menu",et=0,mt=0,ht=1.5,ai=Oe(),Mn=Oe(),Kt=Oe(),rn=!1,Ms=0,z0=0;var Bo=0,da=0,ha=0,hy=0,Pd=0,Id=0,Ht=0,Wn=0,si=0,oi=0,Mi=0,In=0,Po=0,Vd=0,Cr=0,k0=0,jc=0,Gd=0,ca=9,V0=Oe(),G0=Oe(),Tr=null,Zi=null,Hd=0,Gt={act:"set",t:9,id:"h0"},dt={act:"dig",t:9,id:"m0"},Yc=()=>ot.mover,Ji=d0(),Wt=Ed(Ji.sel),pa="drive",bi="drive",tp=1,zo=1,wr=0,Wd=0,xs=null,_s=null,Rr=!1,Ti=Oe(0,-ih,0),np=()=>r0(Wt.cat),uy=()=>_t.lerp(1.3,.72,np()),qd=()=>Math.min(1,Wt.rally/45),ko=(n,e)=>e?(n==="set"?.2:.13)*_t.lerp(1,.78,Math.max(np(),qd()*.7))*(1-.38*Math.min(1,Wt.rally/80)):(n==="set"?.078:.058)*uy()*(1-.28*qd());function ip(n,e){n.act=e,n.t=0,n.id="c"+ ++Hd,py(n===dt?"me":"him")}var Vo=(n,e)=>n+Math.random()*(e-n),Nn=_t.clamp,dy={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},H0={me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},$i={me:[0,0],him:[0,0]},li=[0,0],Zc=9;function py(n){let[e,t,i]=H0[n],r=$i[n];if(!(n==="me"&&Zc<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=Vo(.45,1.05),l=r[0]*.92+Math.cos(s)*o,c=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(l)<e&&c>t&&c<i){r[0]=l,r[1]=c;break}}}var nh=()=>{let n=Math.max(3,Un-si-Mi);Mt.faceT=Math.atan2(-oi-Wn,n),ot.faceT=Math.atan2(-Wn-oi,n)};function fy(n){Zc+=n;let e=Ke==="play"&&rt[et].who==="me",t=Ke==="play"&&rt[et].who==="him",i=1-Math.exp(-n*4.5);if(li[0]||li[1]){Zc=0;let[r,a,s]=H0.me,o=$i.me;o[0]=Nn(o[0]-li[0]*2.1*n,-r,r),o[1]=Nn(o[1]+li[1]*2.1*n,a,s)}!e&&(dt.t>.28||Zc<.1)&&(oi+=($i.me[0]-oi)*i,Mi+=($i.me[1]-Mi)*i),!t&&Gt.t>.28&&Ke==="play"&&(Wn+=($i.him[0]-Wn)*i,si+=($i.him[1]-si)*i),nh()}function Hc(n,e,t,i){let[r,a,s]=dy[n];return[e+Vo(-r,r)*i,t+Vo(a,s)*i]}function W0(n,e,t=1){et=n,mt=0,rn=!1,vn=null;let i=rt[n],r=Math.min(1,Ms/18),a=.7+.3*r;ht=_t.lerp(i.T,i.min,r)*t,ai.copy(e);let s=i.act==="dig"?i.who==="him"?pa:bi:null,o=s&&ri[s],l=s==="cut"?i.who==="him"?tp:zo:0;i.who==="me"?(o&&(Mi=Nn(Mi+o.near,-1.6,1.7),oi=Nn(oi+l*.62,-2.2,2.2)),[oi,Mi]=i.act==="dig"?Hc("dig",oi,Mi,a):Hc(i.act,...$i.me,a),nh(),Zi={act:i.act,p:ot.predict(i.act,oi,Mi,an),r:an},Mn.copy(Dn(Zi.p.clone()))):([Wn,si]=i.act==="dig"?Hc("dig",Wn,si,a):Hc(i.act,...$i.him,a),o&&(Wn=Nn(Wn+(l?l*.95:Bo*.55),-2.4,2.4),si=Nn(si+o.near,-1.8,1.8),Bo=0),nh(),Mn.copy(Mt.predict(i.act,Wn,si,an)),Tr={act:i.act,p:Mn.clone(),r:an},Mn.z-=Un),i.act==="dig"&&(ht*=Nn(Math.hypot(Mn.x-ai.x,Mn.z-ai.z)/6.4,.85,1.3)*(i.who==="me"?_t.lerp(1.12,.84,np())*(1-.1*qd()):1)/(o.speed||1)),i.act==="dig"&&i.who==="him"&&kd&&(ht=Math.hypot(Mn.x-ai.x,Mn.z-ai.z)/(kd*(o.speed||1))),o?.time&&(ht=o.time*Vo(.96,1.06)),Ti.set(0,-ih,0),o?(Ti.y*=1+o.dip,Ti.x=l*o.side,Jc=o.spin,Io.set(-Math.sign(ai.z-Mn.z||1),0,0),l&&Io.set(Io.x*.55,-l*Math.sign(ai.z-Mn.z||1),0).normalize()):Io.set(1,.2,0).normalize(),Kt.copy(Mn).sub(ai).divideScalar(ht).addScaledVector(Ti,-.5*ht),k0=Cr,Cr=Math.round(Kt.length()*3.6),i.who==="me"&&i.act==="dig"&&!o.time&&Hn.rush(ht),i.who==="him"&&i.act==="spike"&&(bi=a0(Rt[Wt.cat].pool),zo=Math.random()<.5?-1:1),Ft.cue(i.who==="me"?i.label:"",i.who==="me"&&o&&bi!=="drive"&&Wt.cat<4?ri[bi].name:"")}function w0(n){let e=ht-mt+(Ht>0?Ht:0),t=et;for(;rt[t].who!==n;)t=(t+1)%6,e+=_t.lerp(rt[t].T,rt[t].min,Math.min(1,Ms/18));return[rt[t].act,e]}function q0(n,e,t){if(n!=="set"){W0((et+1)%6,Re.position.clone(),t),Ar.v=n==="spike"?.24:.13,Ar.dir.copy(Kt).normalize();return}Ht=Xc,zd=t,V0.copy(Re.position),G0.copy(Re.position).add(Oe(0,.085,e==="me"?-.045:.045))}function my(n,e){return e.copy(ai).addScaledVector(Kt,n).addScaledVector(Ti,.5*n*n)}function gy(){Ms=0,Wt=Ed(Ji.sel),Ft.play(Wt),oi=Mi=0,Ke="dead",ha=.45,X0()}var ua=Oe();function X0(){et=5,mt=0,ht=1,Ht=0,rn=!1,[Wn,si]=$i.him,nh(),Tr={act:"set",p:Mt.predict("set",Wn,si,an),r:an},ua.copy(Tr.p),ua.z-=Un,Mt.mover.cut(Gt.act,Gt.t,"set",1),Ft.cue("")}var vy=.8,vn=null,Go=!1,ma=0,Er=0,rp=()=>{if(Ke==="play"&&rt[et].who==="me"&&rt[et].act!=="spike"){sp(.5);return}Go=!0,ma=0},oh=()=>{Go=!1,ma=0};function ap(){if(!Go)return;let n=ma;if(oh(),rt[et].act==="spike"){let e=wy();sp(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function sp(n=.65,e="drive",t=1){if(Ke!=="play"||rn||vn||Ht>0)return;let i=rt[et];if(i.who!=="me")return;let r=mt-ht;if(r<-.45)return;let a=Math.abs(r)<=ko(i.act,1);if(pa=e,tp=t,!a){rn=!0,Ft.miss(r<0?"Troppo presto":"Troppo tardi"),Hn.swing(),Kt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),ai.copy(Re.position),J0();return}if(r<-.01){vn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}j0(n,r)}function j0(n,e){let t=rt[et],i=Math.abs(e),r=ko(t.act,0),a=i<=r,s=a?"#":i<=r+(ko(t.act,1)-r)*.6?"+":"-",o=xy(),l=ri[pa];if(rn=!0,vn=null,hy=a?1:0,Ms++,Zi={act:t.act,p:Dn(Re.position.clone()),r:an},ip(dt,t.act),Yc().cut(dt.act,0,rt[(et+2)%6].act,2),Yc().off.fill(0,19),t.act!=="spike"&&Yc().off.fill(0,9),Kc=1,ot.snap=!0,xs=t.act==="spike"?pa:null,Hn.hit(xs==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?Nn(Cr/60,.3,1):xs==="tip"?.3:xs==="roll"?.42:(.25+.85*n)*(a?1:.85),!0),q0(t.act,"me",t.act==="spike"?(kd=_t.lerp(8.2,18.2,n)*(a?1:.93),1):_t.lerp(.84,1.26,n)),t.act==="spike"){let u=l.time?0:n;A0(l.time?.16:_t.lerp(.32,1.15,u)*(a?1:.8),"spike",vt(u,.22,1)*(a?1:.85))}else t.act==="dig"?A0((a?1:.78)*_t.lerp(.6,1.05,n)*Nn(o/42,.8,1.15),"dig",.8*vt(o,38,64)):(Lt.y.v+=.22,Lt.pitch.v+=.35);let c={spike:"A",set:"E",dig:"D"}[t.act],h=o0(Wt,{skill:c,grade:s,clean:i<=r*.42,shot:pa,p:n,kmh:Cr,caught:o,his:bi});z0=Wt.pts,a&&Hn.note(Wt.hash-1),h.zoneOn&&(tn.zone=!0,Wd=0),h.zoneOff&&(tn.zone=!1),Ft.touch(Wt,h,{skill:c,grade:s,clean:i<=r*.42,shot:pa,kmh:t.act==="spike"?Cr:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var $c=[{x:0,v:0},{x:0,v:0}],ji=new pe,E0=Oe(),Xd=Oe(),Dd=Oe(),Y0=Oe(),Z0=0,br=0,$0=!1,jd=9;function A0(n,e,t=0){let i=e==="spike";In=(i?.085:.075)*n,jc=(i?.2:.17)*n,Vd=(i?1.75:1.35)*n,Po=(i?1.9:1.1)*n,Gd=(i?1:.8)*n,ca=0,Xd.copy(Re.position),Y0.copy(Kt),jd=0,$0=i,br=t,Z0=i?t**2.4:.45*t**2,Ar.v=(i?.4:.34)*n,i?(Lt.pitch.v-=6.4*n,Lt.roll.v+=3.2*n,Lt.yaw.v+=2.9*n,Lt.y.v-=1.3*n,Lt.z.v-=1.8*n,$c[1].v+=5*n):(Lt.y.v-=2.9*n,Lt.pitch.v-=4.2*n,Lt.roll.v+=Vo(-1.6,1.6),Lt.z.v+=2.1*n,$c[0].v-=6.5*n,$c[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function J0(){Ke="dead",ha=-.75,Ht=0,Ms=0,Ti.set(0,-ih,0),tn.zone=!1;let n=l0(Wt,{spike:"A",set:"E",dig:"D"}[rt[et].act]);Ft.cue(""),Ft.ground(Wt),n||(op=!0)}var op=!1;function yy(){op=!1,Ke="over",tn.zone=!1,tn.live=!1;let n=p0(Ji,Wt);Ft.end(Wt,n),n.promo&&Hn.fanfare()}var xy=()=>rt[et].act==="dig"?Cr:k0;function C0(){let n=rt[et];ip(Gt,n.act),Mt.mover.cut(n.act,0,rt[(et+2)%6].act,2),_s=n.act==="spike"?bi:null,Hn.hit(_s==="tip"?"set":n.act,_s==="roll"?.45:_s==="cut"?.75:.92,!1),q0(n.act,"him")}var Ro=Oe();function _y(n){let e=rt[et],t=Ke==="play"&&e.who==="me"&&!rn&&!vn&&Ht<=0&&ht-mt<.8;t&&(Ze.toScreen(Mn,Ro),Ft.at(Ro.x,Ro.y)),Ft.marker(t?{x:Ro.x,y:Ro.y,left:ht-mt,win:ko(e.act,0)}:null,n)}var My=()=>Ke!=="play",Lo=Oe(0,-9,0),R0=Oe(),L0=Oe(),Ud=0,Nd=Oe(),Io=Oe(1,.2,0).normalize(),Wc=Oe(),Jc=3,Fd=0,Kc=0,gs=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),Lt={y:gs(4.2,.72),pitch:gs(4.6,.7),roll:gs(4,.72),yaw:gs(4.4,.72),x:gs(3.6,.8),z:gs(3.4,.75)},Pn=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function Sy(n,e){Lt.y.v-=.14*e,Lt.pitch.v-=.05*e,Lt.roll.v+=n*.06*e,Hn.step(e,!0)}var vs=(n,e,t,i)=>Math.sin(da*n*.09+i)*.6+Math.sin(da*e*.09+i*2.1)*.4;function by(n,e,t,i){let r=Ke==="play"&&rt[et].who==="me"&&t==="spike"&&!rn&&Ht<=0;Go&&r&&!vn&&(ma=Math.min(1,ma+e/vy));let a=r&&(Go||vn)?vt(vn?vn.p:ma,0,1):0;Er+=(a-Er)*(1-Math.exp(-e*(a>Er?14:9)));let s=Er*(1-vt(-i,-.16,-.02));if(s<.002)return n;let o=(l,c,h,u)=>{let d=Math.hypot(n[l]+=c*s,n[l+1]+=h*s,n[l+2]+=u*s);n[l]/=d,n[l+1]/=d,n[l+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function P0(n,e,t,i){let r=vt(e,.4,.85)*vt(t,.35,.95),a=i?1:.4,s=Math.sin(da*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(da*1.9+i),n[1]+=r*(3+.7*a*Math.sin(da*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(da*1.9+i+.5),n}function I0(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=vt(t.t,0,.07)*(1-vt(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function Ty(n,e,t){if(e!=="spike"||!ri[bi].time||t>.6)return n;let i=vt(.6-t,0,.28)*(bi==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var D0=(n,e,t)=>n+_t.clamp(e-n,-9*t,14*t);function lp(n){let e=n;In>0?(In-=n,e=n*.03):jc>0&&(jc-=n,e=n*_t.lerp(1,.32,Nn(jc/.17,0,1)));let t=(E,U)=>E&&U<.34?E==="tip"?.45:E==="roll"?.72:1:1;da+=e,Gt.t+=e*t(_s,Gt.t),dt.t+=e*t(xs,dt.t);{let E=Wt.zone&&Ke==="play"?1:0;wr+=(E-wr)*(1-Math.exp(-n*(E?2.2:5))),wr<.002&&(wr=0),F0.zone=Ze.zone=wr,E&&(Wd-=n)<=0&&(Wd=1.05,Hn.heart())}if(Ke==="play"&&Ht>0){Ht-=e;let E=1-Math.max(0,Ht)/Xc;Re.position.lerpVectors(V0,G0,E*E),Re.position.y-=Math.sin(Math.min(1,E*2)*Math.PI)*.018,Ht<=0&&(Jc=.8,W0((et+1)%6,Re.position.clone(),zd),zd=1)}else if(Ke==="play"){mt+=e*(vn?vn.rate:1);let E=rt[et],U=(E.act==="dig"?.045:.12)/Math.hypot(Kt.x+Ti.x*ht,Kt.y+Ti.y*ht,Kt.z);my(mt<=ht?mt:E.who==="me"?ht+U*(1-Math.exp((ht-mt)/U)):ht,Nd),Re.position.copy(Nd),E.who==="me"&&!rn&&mt>ht&&Zi.p.copy(Dn(Nd.clone())),vn&&mt>=ht?(mt=ht,Re.position.copy(Mn),j0(vn.p,vn.err)):E.who==="him"&&mt>=ht?(Re.position.copy(Mn),C0()):E.who==="me"&&!rn&&mt>ht+ko(E.act,1)&&(rn=!0,ip(dt,E.act),dt.t=mt-ht,Ft.miss("Non l'hai toccata"),Hn.swing(),ai.copy(Re.position),Kt.addScaledVector(Ti,mt),mt=0,J0())}else if(Ke==="dead")if(ha+=e,ha<.45&&ha-e<=.45)Kt.y-=ih*e,Re.position.addScaledVector(Kt,e),Re.position.y<an&&(Re.position.y=an,Kt.y<-.6&&Hn.bounce(Math.min(1,-Kt.y/6)),Kt.y*=-.62,Kt.x*=.8,Kt.z*=.8);else{if(op){yy();return}ha-e<.45&&(Ft.clear(),X0()),mt+=e;let E=Math.min(1,mt/ht),U=E<.35?0:(E-.35)/.65;Re.position.set(ua.x,ua.y,ua.z);let B=1.08;E<.35?Re.position.y=B:Re.position.y=B+(ua.y-B)*U+4*.55*U*(1-U),Re.position.z+=.1*(1-U),E>=1&&(Ke="play",Re.position.copy(ua),Jc=2,C0())}else Ke==="menu"&&Re.position.set(0,1.05,-Un+.32);Re.rotateOnWorldAxis(Io,e*Jc),Ar.v*=Math.exp(-e*26),B0(),qc.copy(Kt),Ke==="play"&&qc.addScaledVector(Ti,mt),ty(qc.length()),eh.position.set(Re.position.x,.006,Re.position.z),eh.material.opacity=Si?0:_t.clamp(1-Re.position.y/4,.15,1),fy(e);let i="set",r=9,a="spike",s=9;if(Ke==="play"){if([i,r]=w0("him"),[a,s]=w0("me"),rt[et].who==="me"&&rn&&Ht>0)s=9;else if(rt[et].who==="me"&&!rn){let E=a==="spike"?.035:.012;s<E&&(s=E*Math.exp((s-E)/E*.5))}}else Ke==="dead"&&ha>=.45&&(r=ht-mt);if(Ke==="play"&&Ht>0)if(rt[et].who==="him"){let E=(et+2)%6;i=rt[E].act,r=9}else a=rt[(et+2)%6].act,s=9;Mt.feet(e,Gt.act,Gt.t,Gt.id,i,r,"n"+Hd+i+(Ke==="dead"),Wn,si),Wc.copy(Re.position),Wc.z+=Un;let o=Math.max(Tr&&i===Tr.act?gd(i,0,r):0,Gt.act&&Gt.t<.2?1-vt(Gt.t,Gt.act==="set"?Xc:0,Gt.act==="set"?.18:.11):0);Fd=D0(Fd,o,e);let l=Tr?{...Tr,p:Gt.t<.2&&Ht>0&&rt[et].who==="him"?Wc:Tr.p}:null;Mt.pose(I0(Ty(P0(Mt.mover.update(e,Gt.act,Gt.t,i,r),Gt.t,r,1.3),i,r),_s,Gt,zo),e,Wc,l,Fd);let c=Math.max(Zi&&a===Zi.act&&!rn?gd(a,0,s):0,dt.t<.2?1-vt(dt.t,dt.act==="set"?Xc:0,dt.act==="set"?.2:.11):0);Kc=D0(Kc,c,e),ot.feet(e,dt.act,dt.t,dt.id,a,s,"m"+Hd+a+(Ke==="dead"),oi,Mi);let h=P0(Yc().update(e,dt.act,dt.t,a,s),dt.t,s,0),u=Dn(Re.position.clone());by(h,e,a,s),I0(h,xs,dt,tp),ot.pose(h,e,u,Zi?{...Zi,p:Ht>0&&rt[et].who==="me"?u:Zi.p}:null,Kc);for(let[E,U]of[[0,"L"],[1,"R"]]){let B=$c[E],q=n/4;for(let V=0;V<4;V++)B.v+=(-7100*B.x-58*B.v)*q*(In>0?.12:1),B.x+=B.v*q*(In>0?.12:1);ot.side[U].arm.jolt=B.x}cy(),oy(ot,_i),sh.position.set(_i.x,_i.y+.02,_i.z+.17);for(let E in Lt){let U=Lt[E],B=4,q=e/B;for(let V=0;V<B;V++)U.v+=(-U.k*U.x-U.c*U.v)*q,U.x+=U.v*q}let d=Re.position.x-_i.x,p=Re.position.y-_i.y,m=Math.max(.8,_i.z-Re.position.z),y=Ke==="play"&&rt[et].who==="me",f=y&&rt[et].act==="dig"&&!rn?vt(-(ht-mt),-.45,-.12):dt.act==="dig"&&dt.t<.5?1-vt(dt.t,.25,.5):0,g=Ke==="menu"?-.03:Nn(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let v=y&&rt[et].act==="set"&&(Ht>0||!rn)?vt(-(ht-mt),-.65,-.15):dt.act==="set"&&dt.t<.3?1-vt(dt.t,.1,.3):0;g+=(.16-g)*v,Do+=(f-Do)*(1-Math.exp(-e*9)),Ze.back=.4-.33*Do-.12*v,Pd+=(g-Pd)*(1-Math.exp(-e*8)),Id+=(Nn((-Math.atan2(d,m)-ot.face)*(y&&rt[et].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-Id)*(1-Math.exp(-e*8));let x=vt(ot.hip.distanceTo(R0)/Math.max(e,.001),.6,2.2);R0.copy(ot.hip),Ud+=(x-Ud)*(1-Math.exp(-e*7));let M=Pn*(9e-4+.0016*Ud),R=new Bt().setFromQuaternion(ot.W[2],"YXZ");{let E=Math.max(1-vt(dt.t,.2,.45),y&&!rn?vt(-(ht-mt),-.4,-.15):0),U=Lo.distanceTo(_i)>.6;Lo.lerp(_i,U?1:1-Math.exp(-e*_t.lerp(11,60,E)))}Dt.position.set(Lo.x+Lt.x.x*Pn+vs(17,29,43,1)*M*.8,Lo.y+Lt.y.x*Pn+vs(19,31,47,2)*M*.9,Lo.z+Lt.z.x*Pn+vs(15,27,41,3)*M*.6),Dt.rotation.set(Pd+Lt.pitch.x*Pn+vs(21,33,52,4)*M,ot.face+Id+Lt.yaw.x*Pn+vs(18,31,49,5)*M,-R.z*.45*Pn+Lt.roll.x*Pn+vs(16,28,45,6)*M*1.2),In<=0&&(Vd*=Math.exp(-n*6.2),Po*=Math.exp(-n*_t.lerp(9,4.6,br)),Po<.06&&(Po=0)),Gd*=Math.exp(-n*(In>0?1:9)),ca+=n,Ze.kick=1-Nn(.115*Vd*Pn,0,.205)+.075*Er*Pn,Ze.hit=Gd*Pn,Ze.freeze=In>0;{let E=Z0*Pn,U=ca/.6;Ze.toScreen(Xd,E0,ji),Ze.rings[0].set(ji.x,ji.y,.19+(.45+.85*E)*(1-Math.exp(-ca*4.2)),U<1?E*vt(ca,0,.07)*(1-U)**1.4:0),In<=0&&(jd+=e),[.035,.08,.14].forEach((B,q)=>{let V=jd-B,K=Ze.rings[q+1];if(!$0||E<=0||V<=0||V>.46){K.w=0;return}Dd.copy(Xd).addScaledVector(Y0,B);let j=Dd.distanceTo(Dt.position);Ze.toScreen(Dd,E0,ji),K.set(ji.x,ji.y,(an*1.35+.5*(1-Math.exp(-V*6)))/Math.max(.5,j),E*.95*vt(V,0,.08)*(1-V/.46)**1.4)}),Ze.flutter.value.set(.0075*E*Math.exp(-ca*5.5),ca)}Ze.rush=(Si?1:.6)*Pn*(.045+.06*br)*Po,Ze.toScreen(No.position.clone().setY(1.3),L0,Ze.focus);let A=dt.act!=="set"&&!My()?(.45+1.05*br)*(1-vt(dt.t,.1+.08*br,.34+.16*br)):0,F=y&&!rn&&rt[et].act==="spike"?vt(-(ht-mt),-.15,-.03)*(.35+.95*Er):0;{let E=Re.position.distanceTo(Dt.position);Ze.toScreen(Re.position,L0,ji),Ze.keep.set(ji.x,ji.y,an/Math.max(.3,E)*1.25,In>0?1:0),Ze.him.copy(xr.him)}Ze.shutter=.04*Math.max(A,F),Ze.cap=In>0?.05+.09*br:F>A?.08+.12*Er:.07+.33*br,Ze.ball.set(Re.position.x,Re.position.y,Re.position.z,an*(1-Ar.v*.3)),[[Mt,1],[ot,-1]].forEach(([E,U],B)=>["L","R"].forEach((q,V)=>{let K=E.side[q].foot.p;xr.feet[B*2+V].set(K.x*U,K.y+(E.side[q].foot.lift||0),K.z*U-(B?0:Un),.17)})),Ze.cull.length||Ze.cull.push({o:Mt.root,s:new cn(Oe(),1.5)},{o:ot.root,s:new cn(Oe(),.86)}),Ze.cull[0].s.center.set(Mt.hip.x,1.1,Mt.hip.z-Un),Ze.cull[1].s.center.set(-ot.hip.x,.72,-ot.hip.z),xr.him.set(Mt.hip.x,0,Mt.hip.z-Un,Uo),xr.ball.set(Re.position.x,Re.position.y,Re.position.z,an),_y(n)}var ci=null,Yd=0,lh=null,Ki=[],ch=new Set;function wy(){for(let o of["Down","Up","Left","Right"])if(ch.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=Ki.findIndex(o=>n-o[0]<140),t=Ki.at(-1),i=Ki[Math.max(0,e-1)];if(Ki=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var K0=()=>{ci=null,li=[0,0]},Qt=null,U0=(n,e)=>{let t=n/(Qt?44:70),i=-e/(Qt?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},cp=()=>{Qt=null,li=[0,0],Ft.stick(null)};addEventListener("pointerdown",n=>{if(!(Ke==="menu"||Ke==="over"||Rr||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!Qt&&n.clientX<innerWidth*.42){Qt={id:n.pointerId,o:[n.clientX,n.clientY]},Ft.stick(Qt.o,Qt.o);return}ci===null&&(lh=n.pointerId,ci=n.clientX,Yd=n.clientY,Ki=[[performance.now(),ci,Yd]],rp())}});addEventListener("pointermove",n=>{if(Qt&&n.pointerId===Qt.id){li=U0(n.clientX-Qt.o[0],n.clientY-Qt.o[1]),Ft.stick(Qt.o,[n.clientX,n.clientY]);return}ci===null||n.pointerId!==lh||(Ki.push([performance.now(),n.clientX,n.clientY]),Ki.length>40&&Ki.shift(),n.pointerType!=="touch"&&(li=U0(n.clientX-ci,n.clientY-Yd)),Math.abs(n.clientX-ci)>42&&(Bo=Math.sign(n.clientX-ci)))});addEventListener("pointerup",n=>{if(Qt&&n.pointerId===Qt.id){cp();return}n.pointerId===lh&&ci!==null&&(Ki.push([performance.now(),n.clientX,n.clientY]),ci=null,Qt||(li=[0,0]),ap())});addEventListener("pointercancel",n=>{Qt&&n.pointerId===Qt.id?cp():n.pointerId===lh&&(ci=null,Qt||(li=[0,0]),oh())});var hh=new Set,Zd={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},Q0=()=>{let n=0,e=0;for(let i of hh)n+=Zd[i][0],e+=Zd[i][1];let t=Math.hypot(n,e)||1;li=[n/t,e/t]};addEventListener("keydown",n=>{Zd[n.code]&&(hh.add(n.code),Q0())});addEventListener("keyup",n=>{hh.delete(n.code)&&Q0()});addEventListener("blur",()=>{hh.clear(),ch.clear(),K0(),oh()});addEventListener("keydown",n=>{n.code==="Space"&&(n.preventDefault(),n.repeat||((Ke==="menu"||Ke==="over")&&uh&&!Rr?hp():Rr||rp())),n.code.startsWith("Arrow")&&(ch.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(Bo=-1),n.code==="ArrowRight"&&(Bo=1),n.code==="Escape"&&(Rr?eg():up())});addEventListener("keyup",n=>{n.code==="Space"&&ap(),ch.delete(n.code)});var uh=!1;function hp(){uh&&(n0(),tn.live=!0,tn.vol=Ji.vol/100,tn.zone=!1,Rr=!1,ot.onStep=Sy,Mt.onStep=(n,e)=>Hn.step(e,!1),document.activeElement?.blur(),gy())}function Ey(n){Si=n,hi.castShadow=Si,F0.fine=Si,Ho(),J1("q").textContent="Qualit\xE0: "+(Si?"alta":"veloce")}function up(){Ke!=="play"&&Ke!=="dead"||(Rr=!0,oh(),K0(),cp(),tn.zone=!1,tn.live=!1,Ft.menu(!0))}function eg(){Rr=!1,tn.live=!0,document.activeElement?.blur(),document.body.className="play"+(Wt.zone?" zone":""),tn.zone=!!Wt.zone}var Ft=v0({save:Ji,go:hp,resume:eg,pause:up,onCat:()=>zc(Ji),audio:n=>{Ji.vol=n,zc(Ji),tn.vol=n/100},toggles:{q:()=>(Ze.scale=1,Jd=0,Ey(!Si),"Qualit\xE0: "+(Si?"alta":"veloce")),lens:()=>(Ze.wide=!Ze.wide,Ho(),"Ottica: "+(Ze.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{document.hidden&&(up(),tn.sleep())});function Ay(){let n=[];wt.traverse(e=>{e.isMesh&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),Ze.warm=!0,Qc(1/60),Qc(1/60),Ze.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var Od=performance.now(),$d=!1,Jd=0,ys=[];function Kd(n){let e=(n-Od)/1e3,t=Math.min(.05,e);if(Od=n,(Ke==="menu"||Ke==="over")&&e<.08&&!$d){Od=n-e*1e3,requestAnimationFrame(Kd);return}if(!$d&&!Rr&&!Ft.busy&&Oo.length&&(lp(t),Qc(t),Ke==="play"&&e<.25&&Jd<2&&(ys.push(e),ys.length>=150&&rt[et].who==="him"&&rt[et].act!=="dig"))){ys.sort((r,a)=>r-a);let i=ys[ys.length>>1];ys.length=0,i>.025&&(Jd++,Ze.scale*=.86,Ho())}requestAnimationFrame(Kd)}Promise.all([ay(),ny(),Q1()]).then(()=>{uh=!0,lp(1/60),Ay(),Ft.ready(),requestAnimationFrame(Kd)}).catch(n=>{console.error(n),Ft.fail("Errore di caricamento")});location.hash==="#test"&&(window.vp={room:()=>[tn.room,tn.state],run:()=>Wt,ui:()=>Ft,save:()=>Ji,shots:()=>[pa,bi,zo],setHis:(n,e=1)=>{bi=n,zo=e},ball:()=>Re.position.toArray(),zone:()=>wr,over:()=>Ke==="over",look:(n,e,t)=>{let i=Mt;for(let l of["L","R"]){let c=i.side[l].foot;c.k=1,c.lift=0,c.p.set(l==="L"?.17:-.17,0,0),c.yaw=0;for(let h of yr[n].steps)if(h.f===l&&e>=h.t0){let u=c.p.clone(),d=Math.min(1,(e-h.t0)/(h.t1-h.t0)),p=d*d*(3-2*d);c.p.lerpVectors(u,Oe(h.x,0,h.z),p),c.p.y=Math.sin(Math.PI*d)*h.h,c.yaw=h.yaw*Math.PI/180*p}}let r=i.predict(n,0,0,an),a=r.clone().add(Oe(0,Math.min(1.5,Math.abs(e)*3),Math.abs(e)));Re.position.copy(a),Re.position.z-=Un,B0(),i.pose(_o(n,e,new Float64Array(29)),1,a,null,0);let s=Dt.position.clone(),o=Dt.fov;Ze.wide=!1,Dt.fov=34,Dt.aspect=innerWidth/innerHeight,Dt.updateProjectionMatrix(),t?Dt.position.set(4.2,1.15,-Un+.2):Dt.position.set(0,1.25,-Un+4.4),Dt.lookAt(0,1.1,-Un+.15),ep.visible=Fo.visible=!1,Fn.render(wt,Dt)},start:()=>hp(),hit:sp,press:rp,letGo:ap,charge:()=>[ma,Er],step:n=>lp(n),cam:()=>[Dt,Ze],gap:()=>{let n=xo(dt.act,ot.side.L.arm,ot.side.R.arm,an),e=Dn(Re.position.clone());return n.distanceTo(e)*100},pend:()=>vn,my:()=>dt,arms:()=>(Dt.updateMatrixWorld(),Ze.arms(1/60),Oo),draw:n=>Qc(n),manual:n=>$d=n,rig:()=>Mt,self:()=>ot,CLIPS:yr,probe:()=>{let n=(e,t)=>new I(0,-.047,.066).applyMatrix4(e.bones[t==="L"?16:19].matrixWorld).toArray();for(let e of[Mt,ot])e.root.updateWorldMatrix(!0,!0);return{st:Ke,step:et,kL:Mt.side.L.foot.k,kR:Mt.side.R.foot.k,sL:ot.side.L.foot.k,sR:ot.side.R.foot.k,fk:["L","R"].map(e=>n(Mt,e)),sk:["L","R"].map(e=>n(ot,e)),w:Mt.side.R.arm.wrist.toArray(),hip:Mt.P[0].toArray(),mhip:ot.P[0].toArray(),mw:ot.side.R.arm.wrist.toArray(),eye:_i.toArray(),cam:Dt.position.toArray().concat(Dt.rotation.toArray().slice(0,3)),b:Re.position.toArray(),kmh:Cr,hs:In}},info:()=>({hold:Ht,state:Ke,step:et,left:ht-mt,streak:Ms,score:z0,ready:uh,kmh:Cr,tris:Fn.info.render.triangles,calls:Fn.info.render.calls})});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
