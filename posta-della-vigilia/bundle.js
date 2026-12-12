(()=>{var Cl="172";var af=0,$u=1,lf=2;var Ku=1,Rl=2,Li=3,is=0,Bn=1,Bt=2,ls=0,Hs=1,Mi=2,ju=3,Qu=4,cf=5,Ts=100,uf=101,hf=102,df=103,ff=104,pf=200,mf=201,gf=202,vf=203,nl=204,il=205,yf=206,xf=207,_f=208,Mf=209,bf=210,Sf=211,Tf=212,wf=213,Af=214,Pl=0,Il=1,Ll=2,Ws=3,Dl=4,Ul=5,Nl=6,Fl=7,eh=0,Ef=1,Cf=2,cs=0,Rf=1,Pf=2,If=3,Bl=4,Lf=5,Df=6,Uf=7;var th=300,ir=301,sr=302,Ol=303,zl=304,jo=306,ii=1e3,Ci=1001,sl=1002,zn=1003,Nf=1004;var Qo=1005;var Mn=1006,kl=1007;var Rs=1008;var Gn=1009,nh=1010,ih=1011,Jr=1012,Vl=1013,Di=1014,bi=1015,Ui=1016,Gl=1017,Hl=1018,rr=1020,sh=35902,rh=1021,oh=1022,ui=1023,ah=1024,lh=1025,Gs=1026,Xs=1027,Wl=1028,Xl=1029,ch=1030,ql=1031;var Yl=1033,ea=33776,ta=33777,na=33778,ia=33779,Zl=35840,Jl=35841,$l=35842,Kl=35843,jl=36196,Ql=37492,ec=37496,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,uc=37817,hc=37818,dc=37819,fc=37820,pc=37821,sa=36492,mc=36494,gc=36495,uh=36283,vc=36284,yc=36285,xc=36286;var wo=2300,rl=2301,tl=2302,Bu=2400,Ou=2401,zu=2402;var Ff=3200,Bf=3201;var hh=0,Of=1,Qn="",_t="srgb",qs="srgb-linear",Ao="linear",Ft="srgb";var Vs=7680;var ku=519,zf=512,kf=513,Vf=514,dh=515,Gf=516,Hf=517,Wf=518,Xf=519,ol=35044;var fh="300 es",Ri=2e3,Eo=2001,ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,Mo=Math.PI/180,Ys=180/Math.PI;function Pi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function ph(n,e){return(n%e+e)%e}function h0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function d0(n,e,t){return n!==e?(t-n)/(e-n):0}function bo(n,e,t){return(1-t)*n+t*e}function f0(n,e,t,i){return bo(n,e,1-Math.exp(-t*i))}function p0(n,e=1){return e-Math.abs(ph(n,e*2)-e)}function m0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function g0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function v0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function y0(n,e){return n+Math.random()*(e-n)}function x0(n){return n*(.5-Math.random())}function _0(n){n!==void 0&&(Ed=n);let e=Ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function M0(n){return n*Mo}function b0(n){return n*Ys}function S0(n){return(n&n-1)===0&&n!==0}function T0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function w0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function A0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),m=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*m,a*l);break;case"YZY":n.set(c*m,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*m,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ps={DEG2RAD:Mo,RAD2DEG:Ys,generateUUID:Pi,clamp:mt,euclideanModulo:ph,mapLinear:h0,inverseLerp:d0,lerp:bo,damp:f0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:v0,randFloat:y0,randFloatSpread:x0,seededRandom:_0,degToRad:M0,radToDeg:b0,isPowerOfTwo:S0,ceilPowerOfTwo:T0,floorPowerOfTwo:w0,setQuaternionFromProperEuler:A0,normalize:Ut,denormalize:vi},Me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],m=i[2],f=i[5],g=i[8],v=s[0],p=s[3],h=s[6],x=s[1],y=s[4],_=s[7],I=s[2],A=s[5],k=s[8];return r[0]=o*v+a*x+c*I,r[3]=o*p+a*y+c*A,r[6]=o*h+a*_+c*k,r[1]=l*v+u*x+d*I,r[4]=l*p+u*y+d*A,r[7]=l*h+u*_+d*k,r[2]=m*v+f*x+g*I,r[5]=m*p+f*y+g*A,r[8]=m*h+f*_+g*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,m=a*c-u*r,f=l*r-o*c,g=t*d+i*m+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=m*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hu.makeScale(e,t)),this}rotate(e){return this.premultiply(hu.makeRotation(-e)),this}translate(e,t){return this.premultiply(hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hu=new dt;function mh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){let n=zr("canvas");return n.style.display="block",n}var Cd={};function or(n){n in Cd||(Cd[n]=!0,console.warn(n))}function Yf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Zf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Jf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Rd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let n={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Ao:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qs]:{primaries:e,whitePoint:i,transfer:Ao,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),n}var wt=E0();function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,al=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_r===void 0&&(_r=zr("canvas")),_r.width=e.width,_r.height=e.height;let i=_r.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ts(t[i]/255)*255):t[i]=ts(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},C0=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function du(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var R0=0,Cn=class n extends ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ci,s=Ci,r=Mn,o=Rs,a=ui,c=Gn,l=n.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Pi(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=th;Cn.DEFAULT_ANISOTROPY=1;var Nt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],m=c[1],f=c[5],g=c[9],v=c[2],p=c[6],h=c[10];if(Math.abs(u-m)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,I=(h+1)/2,A=(u+m)/4,k=(d+v)/4,P=(g+p)/4;return y>_&&y>I?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=k/i):_>I?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=k/r,s=P/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(m-u)*(m-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-v)/x,this.z=(m-u)/x,this.w=Math.acos((l+f+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends ss{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ro=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],m=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=m,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==m||l!==f||u!==g){let p=1-a,h=c*m+l*f+u*g+d*v,x=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let I=Math.sqrt(y),A=Math.atan2(I,h*x);p=Math.sin(p*A)/I,a=Math.sin(a*A)/I}let _=a*x;if(c=c*p+m*_,l=l*p+f*_,u=u*p+g*_,d=d*p+v*_,p===1-a){let I=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=I,l*=I,u*=I,d*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],m=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*m,e[t+1]=c*g+u*m+l*d-a*f,e[t+2]=l*g+u*f+a*m-c*d,e[t+3]=u*g-a*d-c*m-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),m=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=m*u*d+l*f*g,this._y=l*f*d-m*u*g,this._z=l*u*g+m*f*d,this._w=l*u*d-m*f*g;break;case"YXZ":this._x=m*u*d+l*f*g,this._y=l*f*d-m*u*g,this._z=l*u*g-m*f*d,this._w=l*u*d+m*f*g;break;case"ZXY":this._x=m*u*d-l*f*g,this._y=l*f*d+m*u*g,this._z=l*u*g+m*f*d,this._w=l*u*d-m*f*g;break;case"ZYX":this._x=m*u*d-l*f*g,this._y=l*f*d+m*u*g,this._z=l*u*g-m*f*d,this._w=l*u*d+m*f*g;break;case"YZX":this._x=m*u*d+l*f*g,this._y=l*f*d+m*u*g,this._z=l*u*g-m*f*d,this._w=l*u*d-m*f*g;break;case"XZY":this._x=m*u*d-l*f*g,this._y=l*f*d-m*u*g,this._z=l*u*g+m*f*d,this._w=l*u*d+m*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],m=i+a+d;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,m=Math.sin(t*u)/l;return this._w=o*d+this._w*m,this._x=i*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new L,Id=new Rn,xn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),Ra.subVectors(this.max,uo),Mr.subVectors(e.a,uo),br.subVectors(e.b,uo),Sr.subVectors(e.c,uo),ys.subVectors(br,Mr),xs.subVectors(Sr,br),Bs.subVectors(Mr,Sr);let t=[0,-ys.z,ys.y,0,-xs.z,xs.y,0,-Bs.z,Bs.y,ys.z,0,-ys.x,xs.z,0,-xs.x,Bs.z,0,-Bs.x,-ys.y,ys.x,0,-xs.y,xs.x,0,-Bs.y,Bs.x,0];return!pu(t,Mr,br,Sr,Ra)||(t=[1,0,0,0,1,0,0,0,1],!pu(t,Mr,br,Sr,Ra))?!1:(Pa.crossVectors(ys,xs),t=[Pa.x,Pa.y,Pa.z],pu(t,Mr,br,Sr,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],pi=new L,Ca=new xn,Mr=new L,br=new L,Sr=new L,ys=new L,xs=new L,Bs=new L,uo=new L,Ra=new L,Pa=new L,Os=new L;function pu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Os.fromArray(n,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=e.dot(Os),l=t.dot(Os),u=i.dot(Os);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var P0=new xn,ho=new L,mu=new L,rs=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):P0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(mu)),this.expandByPoint(ho.copy(e.center).sub(mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new L,gu=new L,Ia=new L,_s=new L,vu=new L,La=new L,yu=new L,ws=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gu.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(gu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ia),a=_s.dot(this.direction),c=-_s.dot(Ia),l=_s.lengthSq(),u=Math.abs(1-o*o),d,m,f,g;if(u>0)if(d=o*c-a,m=o*a-c,g=r*u,d>=0)if(m>=-g)if(m<=g){let v=1/u;d*=v,m*=v,f=d*(d+o*m+2*a)+m*(o*d+m+2*c)+l}else m=r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+l;else m=-r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+l;else m<=-g?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+m*(m+2*c)+l):m<=g?(d=0,m=Math.min(Math.max(-r,-c),r),f=m*(m+2*c)+l):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+m*(m+2*c)+l);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gu).addScaledVector(Ia,m),f}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,r){vu.subVectors(t,e),La.subVectors(i,e),yu.crossVectors(vu,La);let o=this.direction.dot(yu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,e);let c=a*this.direction.dot(La.crossVectors(_s,La));if(c<0)return null;let l=a*this.direction.dot(vu.cross(_s));if(l<0||c+l>o)return null;let u=-a*_s.dot(yu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class n{constructor(e,t,i,s,r,o,a,c,l,u,d,m,f,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,m,f,g,v,p)}set(e,t,i,s,r,o,a,c,l,u,d,m,f,g,v,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=m,h[3]=f,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let m=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=m-v*l,t[9]=-a*c,t[2]=v-m*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let m=c*u,f=c*d,g=l*u,v=l*d;t[0]=m+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*u,f=c*d,g=l*u,v=l*d;t[0]=m-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=m*l+v,t[1]=c*d,t[5]=v*l+m,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-m*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=m-v*d}else if(e.order==="XZY"){let m=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=m*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,L0)}lookAt(e,t,i){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ms.crossVectors(i,$n),Ms.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ms.crossVectors(i,$n)),Ms.normalize(),Da.crossVectors($n,Ms),s[0]=Ms.x,s[4]=Da.x,s[8]=$n.x,s[1]=Ms.y,s[5]=Da.y,s[9]=$n.y,s[2]=Ms.z,s[6]=Da.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],m=i[9],f=i[13],g=i[2],v=i[6],p=i[10],h=i[14],x=i[3],y=i[7],_=i[11],I=i[15],A=s[0],k=s[4],P=s[8],b=s[12],M=s[1],N=s[5],W=s[9],H=s[13],E=s[2],B=s[6],V=s[10],q=s[14],U=s[3],K=s[7],$=s[11],te=s[15];return r[0]=o*A+a*M+c*E+l*U,r[4]=o*k+a*N+c*B+l*K,r[8]=o*P+a*W+c*V+l*$,r[12]=o*b+a*H+c*q+l*te,r[1]=u*A+d*M+m*E+f*U,r[5]=u*k+d*N+m*B+f*K,r[9]=u*P+d*W+m*V+f*$,r[13]=u*b+d*H+m*q+f*te,r[2]=g*A+v*M+p*E+h*U,r[6]=g*k+v*N+p*B+h*K,r[10]=g*P+v*W+p*V+h*$,r[14]=g*b+v*H+p*q+h*te,r[3]=x*A+y*M+_*E+I*U,r[7]=x*k+y*N+_*B+I*K,r[11]=x*P+y*W+_*V+I*$,r[15]=x*b+y*H+_*q+I*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],m=e[10],f=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+r*c*d-s*l*d-r*a*m+i*l*m+s*a*f-i*c*f)+v*(+t*c*f-t*l*m+r*o*m-s*o*f+s*l*u-r*c*u)+p*(+t*l*d-t*a*f-r*o*d+i*o*f+r*a*u-i*l*u)+h*(-s*a*u-t*c*d+t*a*m+s*o*d-i*o*m+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],m=e[10],f=e[11],g=e[12],v=e[13],p=e[14],h=e[15],x=d*p*l-v*m*l+v*c*f-a*p*f-d*c*h+a*m*h,y=g*m*l-u*p*l-g*c*f+o*p*f+u*c*h-o*m*h,_=u*v*l-g*d*l+g*a*f-o*v*f-u*a*h+o*d*h,I=g*d*c-u*v*c-g*a*m+o*v*m+u*a*p-o*d*p,A=t*x+i*y+s*_+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/A;return e[0]=x*k,e[1]=(v*m*r-d*p*r-v*s*f+i*p*f+d*s*h-i*m*h)*k,e[2]=(a*p*r-v*c*r+v*s*l-i*p*l-a*s*h+i*c*h)*k,e[3]=(d*c*r-a*m*r-d*s*l+i*m*l+a*s*f-i*c*f)*k,e[4]=y*k,e[5]=(u*p*r-g*m*r+g*s*f-t*p*f-u*s*h+t*m*h)*k,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*h-t*c*h)*k,e[7]=(o*m*r-u*c*r+u*s*l-t*m*l-o*s*f+t*c*f)*k,e[8]=_*k,e[9]=(g*d*r-u*v*r-g*i*f+t*v*f+u*i*h-t*d*h)*k,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*h+t*a*h)*k,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*f-t*a*f)*k,e[12]=I*k,e[13]=(u*v*s-g*d*s+g*i*m-t*v*m-u*i*p+t*d*p)*k,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*p-t*a*p)*k,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*m+t*a*m)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,m=r*l,f=r*u,g=r*d,v=o*u,p=o*d,h=a*d,x=c*l,y=c*u,_=c*d,I=i.x,A=i.y,k=i.z;return s[0]=(1-(v+h))*I,s[1]=(f+_)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(m+h))*A,s[6]=(p+x)*A,s[7]=0,s[8]=(g+y)*k,s[9]=(p-x)*k,s[10]=(1-(m+v))*k,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let l=1/r,u=1/o,d=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,t.setFromRotationMatrix(mi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ri){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),f,g;if(a===Ri)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Eo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ri){let c=this.elements,l=1/(t-e),u=1/(i-s),d=1/(o-r),m=(t+e)*l,f=(i+s)*u,g,v;if(a===Ri)g=(o+r)*d,v=-2*d;else if(a===Eo)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new L,mi=new Mt,I0=new L(0,0,0),L0=new L(1,1,1),Ms=new L,Da=new L,$n=new L,Ld=new Mt,Dd=new Rn,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D0=0,Ud=new L,wr=new Rn,Ki=new Mt,Ua=new L,fo=new L,U0=new L,N0=new Rn,Nd=new L(1,0,0),Fd=new L(0,1,0),Bd=new L(0,0,1),Od={type:"added"},F0={type:"removed"},Ar={type:"childadded",child:null},xu={type:"childremoved",child:null},At=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new yi,i=new Rn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new dt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ua.copy(e):Ua.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(fo,Ua,this.up):Ki.lookAt(Ua,fo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Ki),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),xu.child=e,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,U0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,N0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),m=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new L(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new L,ji=new L,_u=new L,Qi=new L,Er=new L,Cr=new L,zd=new L,Mu=new L,bu=new L,Su=new L,Tu=new Nt,wu=new Nt,Au=new Nt,es=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),ji.subVectors(i,t),_u.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(ji),c=gi.dot(_u),l=ji.dot(ji),u=ji.dot(_u),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,f=(l*c-a*u)*m,g=(o*u-a*c)*m;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Tu.setScalar(0),wu.setScalar(0),Au.setScalar(0),Tu.fromBufferAttribute(e,t),wu.fromBufferAttribute(e,i),Au.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Tu,r.x),o.addScaledVector(wu,r.y),o.addScaledVector(Au,r.z),o}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),ji.subVectors(e,t),gi.cross(ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),gi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Cr.subVectors(r,i),Mu.subVectors(e,i);let c=Er.dot(Mu),l=Cr.dot(Mu);if(c<=0&&l<=0)return t.copy(i);bu.subVectors(e,s);let u=Er.dot(bu),d=Cr.dot(bu);if(u>=0&&d<=u)return t.copy(s);let m=c*d-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Er,o);Su.subVectors(e,r);let f=Er.dot(Su),g=Cr.dot(Su);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Cr,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return zd.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(zd,a);let h=1/(p+v+m);return o=v*h,a=m*h,t.copy(i).addScaledVector(Er,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Eu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=ph(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Eu(o,r,e+1/3),this.g=Eu(o,r,e),this.b=Eu(o,r,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=_t){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=$f[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return wt.fromWorkingColorSpace(En.copy(this),e),Math.round(mt(En.r*255,0,255))*65536+Math.round(mt(En.g*255,0,255))*256+Math.round(mt(En.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=_t){wt.fromWorkingColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Na);let i=bo(bs.h,Na.h,t),s=bo(bs.s,Na.s,t),r=bo(bs.l,Na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Je;Je.NAMES=$f;var B0=0,Ii=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Hs,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==il&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kn=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var rn=new L,Fa=new Me,$t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ol,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ol&&(e.usage=this.usage),e}};var Po=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Io=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},O0=0,ti=new Mt,Cu=new At,Rr=new L,Kn=new xn,po=new xn,vn=new L,Et=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mh(e)?Io:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Cu.lookAt(e),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(Kn.min,po.min),Kn.expandByPoint(vn),vn.addVectors(Kn.max,po.max),Kn.expandByPoint(vn)):(Kn.expandByPoint(po.min),Kn.expandByPoint(po.max))}Kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vn.fromBufferAttribute(a,l),c&&(Rr.fromBufferAttribute(e,l),vn.add(Rr)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new L,c[P]=new L;let l=new L,u=new L,d=new L,m=new Me,f=new Me,g=new Me,v=new L,p=new L;function h(P,b,M){l.fromBufferAttribute(i,P),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,M),m.fromBufferAttribute(r,P),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(l),d.sub(l),f.sub(m),g.sub(m);let N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(N),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(N),a[P].add(v),a[b].add(v),a[M].add(v),c[P].add(p),c[b].add(p),c[M].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){let M=x[P],N=M.start,W=M.count;for(let H=N,E=N+W;H<E;H+=3)h(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let y=new L,_=new L,I=new L,A=new L;function k(P){I.fromBufferAttribute(s,P),A.copy(I);let b=a[P];y.copy(b),y.sub(I.multiplyScalar(I.dot(b))).normalize(),_.crossVectors(A,b);let N=_.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,N)}for(let P=0,b=x.length;P<b;++P){let M=x[P],N=M.start,W=M.count;for(let H=N,E=N+W;H<E;H+=3)k(e.getX(H+0)),k(e.getX(H+1)),k(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,d=new L;if(e)for(let m=0,f=e.count;m<f;m+=3){let g=e.getX(m+0),v=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,m=new l.constructor(c.length*u),f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let h=0;h<u;h++)m[g++]=l[f++]}return new $t(m,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let m=l[u],f=e(m,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,m=l.length;d<m;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let m=0,f=d.length;m<f;m++)u.push(d[m].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new Mt,zs=new ws,Ba=new rs,Vd=new L,Oa=new L,za=new L,ka=new L,Ru=new L,Va=new L,Gd=new L,Ga=new L,je=class extends At{constructor(e=new Et,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Ru.fromBufferAttribute(d,e),o?Va.addScaledVector(Ru,u):Va.addScaledVector(Ru.sub(t),u))}t.add(Va)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Ba.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ba,Vd)===null||zs.origin.distanceToSquared(Vd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),zs.copy(e.ray).applyMatrix4(kd),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],h=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,I=y;_<I;_+=3){let A=a.getX(_),k=a.getX(_+1),P=a.getX(_+2);s=Ha(this,h,e,i,l,u,d,A,k,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,h=v;p<h;p+=3){let x=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=Ha(this,o,e,i,l,u,d,x,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],h=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,I=y;_<I;_+=3){let A=_,k=_+1,P=_+2;s=Ha(this,h,e,i,l,u,d,A,k,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,h=v;p<h;p+=3){let x=p,y=p+1,_=p+2;s=Ha(this,o,e,i,l,u,d,x,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function z0(n,e,t,i,s,r,o,a){let c;if(e.side===Bn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===is,a),c===null)return null;Ga.copy(a),Ga.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ga);return l<t.near||l>t.far?null:{distance:l,point:Ga.clone(),object:n}}function Ha(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Oa),n.getVertexPosition(c,za),n.getVertexPosition(l,ka);let u=z0(n,e,t,i,Oa,za,ka,Gd);if(u){let d=new L;es.getBarycoord(Gd,Oa,za,ka,d),s&&(u.uv=es.getInterpolatedAttribute(s,a,c,l,d,new Me)),r&&(u.uv1=es.getInterpolatedAttribute(r,a,c,l,d,new Me)),o&&(u.normal=es.getInterpolatedAttribute(o,a,c,l,d,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new L,materialIndex:0};es.getNormal(Oa,za,ka,m.normal),u.face=m,u.barycoord=d}return u}var Ct=class n extends Et{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],m=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function g(v,p,h,x,y,_,I,A,k,P,b){let M=_/k,N=I/P,W=_/2,H=I/2,E=A/2,B=k+1,V=P+1,q=0,U=0,K=new L;for(let $=0;$<V;$++){let te=$*N-H;for(let pe=0;pe<B;pe++){let Oe=pe*M-W;K[v]=Oe*x,K[p]=te*y,K[h]=E,l.push(K.x,K.y,K.z),K[v]=0,K[p]=0,K[h]=A>0?1:-1,u.push(K.x,K.y,K.z),d.push(pe/k),d.push(1-$/P),q+=1}}for(let $=0;$<P;$++)for(let te=0;te<k;te++){let pe=m+te+B*$,Oe=m+te+B*($+1),J=m+(te+1)+B*($+1),ne=m+(te+1)+B*$;c.push(pe,Oe,ne),c.push(Oe,J,ne),U+=6}a.addGroup(f,U,b),f+=U,m+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function In(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function k0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Kf={clone:ar,merge:In},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=k0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Lo=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new L,Hd=new Me,Wd=new Me,yn=class extends Lo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Hd,Wd),t.subVectors(Wd,Hd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Ir=1,Vr=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Pr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new yn(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let o=new yn(Pr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new yn(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let c=new yn(Pr,Ir,e,t);c.layers=this.layers,this.add(c);let l=new yn(Pr,Ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,m,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Do=class extends Cn{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ir,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Do(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:ls});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=Mn),new Vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Zs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Js=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Uo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ol,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new L,Hr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wr=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,mo=new L,Dr=new L,Ur=new L,Nr=new Me,go=new Me,jf=new Mt,Wa=new L,vo=new L,Xa=new L,Xd=new Me,Pu=new Me,qd=new Me,No=class extends At{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Uo(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Hr(i,3,0,!1)),Lr.setAttribute("uv",new Hr(i,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),jf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Ur.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;qa(Wa.set(-.5,-.5,0),Ur,o,Dr,s,r),qa(vo.set(.5,-.5,0),Ur,o,Dr,s,r),qa(Xa.set(.5,.5,0),Ur,o,Dr,s,r),Xd.set(0,0),Pu.set(1,0),qd.set(1,1);let a=e.ray.intersectTriangle(Wa,vo,Xa,!1,mo);if(a===null&&(qa(vo.set(-.5,.5,0),Ur,o,Dr,s,r),Pu.set(0,1),a=e.ray.intersectTriangle(Wa,Xa,vo,!1,mo),a===null))return;let c=e.ray.origin.distanceTo(mo);c<e.near||c>e.far||t.push({distance:c,point:mo.clone(),uv:es.getInterpolation(mo,Wa,vo,Xa,Xd,Pu,qd,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function qa(n,e,t,i,s,r){Nr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(go.x=r*Nr.x-s*Nr.y,go.y=s*Nr.x+r*Nr.y):go.copy(Nr),n.copy(e),n.x+=go.x,n.y+=go.y,n.applyMatrix4(jf)}var ul=class extends Cn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=zn,u=zn,d,m){super(null,o,a,c,l,u,s,r,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new Mt,Yd=new Mt,Ya=[],Zd=new xn,H0=new Mt,yo=new je,xo=new rs,xi=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),Zd.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),xo.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(i),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Yd.multiplyMatrices(i,Fr),yo.matrixWorld=Yd,yo.raycast(e,Ya);for(let o=0,a=Ya.length;o<a;o++){let c=Ya[o];c.instanceId=r,c.object=this,t.push(c)}Ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(s*this.count),s,this.count,Wl,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Iu=new L,W0=new L,X0=new dt,ni=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Iu.subVectors(i,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Iu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||X0.getNormalMatrix(e),s=this.coplanarPoint(Iu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new rs,Za=new L,Xr=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],m=s[7],f=s[8],g=s[9],v=s[10],p=s[11],h=s[12],x=s[13],y=s[14],_=s[15];if(i[0].setComponents(c-r,m-l,p-f,_-h).normalize(),i[1].setComponents(c+r,m+l,p+f,_+h).normalize(),i[2].setComponents(c+o,m+u,p+g,_+x).normalize(),i[3].setComponents(c-o,m-u,p-g,_-x).normalize(),i[4].setComponents(c-a,m-d,p-v,_-y).normalize(),t===Ri)i[5].setComponents(c+a,m+d,p+v,_+y).normalize();else if(t===Eo)i[5].setComponents(a,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qr=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jd=new Mt,Vu=new ws,Ja=new rs,$a=new L,Fo=class extends At{constructor(e=new Et,t=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;Jd.copy(s).invert(),Vu.copy(e.ray).applyMatrix4(Jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let m=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=m,v=f;g<v;g++){let p=l.getX(g);$a.fromBufferAttribute(d,p),$d($a,p,c,s,e,t,this)}}else{let m=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=m,v=f;g<v;g++)$a.fromBufferAttribute(d,g),$d($a,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $d(n,e,t,i,s,r,o){let a=Vu.distanceSqToPoint(n);if(a<t){let c=new L;Vu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}};var jt=class extends Cn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends Cn{constructor(e,t,i,s,r,o,a,c,l,u=Gs){if(u!==Gs&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Gs&&(i=Di),i===void 0&&u===Xs&&(i=rr),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zn,this.minFilter=c!==void 0?c:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,f=(o-u)/m;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,c=new Mt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends jn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,f=l-this.aY;c=m*u-f*d+this.aX,l=m*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends Yr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;m*=u,f*=u,s(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ka=new L,Lu=new vh,Du=new vh,Uu=new vh,Vn=class extends jn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ka.subVectors(s[0],s[1]).add(s[0]),l=Ka);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(m),f),p=Math.pow(m.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Lu.initNonuniformCatmullRom(l.x,d.x,m.x,u.x,g,v,p),Du.initNonuniformCatmullRom(l.y,d.y,m.y,u.y,g,v,p),Uu.initNonuniformCatmullRom(l.z,d.z,m.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Lu.initCatmullRom(l.x,d.x,m.x,u.x,this.tension),Du.initCatmullRom(l.y,d.y,m.y,u.y,this.tension),Uu.initCatmullRom(l.z,d.z,m.z,u.z,this.tension));return i.set(Lu.calc(c),Du.calc(c),Uu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function q0(n,e){let t=1-n;return t*t*e}function Y0(n,e){return 2*(1-n)*n*e}function Z0(n,e){return n*n*e}function So(n,e,t,i){return q0(n,e)+Y0(n,t)+Z0(n,i)}function J0(n,e){let t=1-n;return t*t*t*e}function $0(n,e){let t=1-n;return 3*t*t*n*e}function K0(n,e){return 3*(1-n)*n*n*e}function j0(n,e){return n*n*n*e}function To(n,e,t,i,s){return J0(n,e)+$0(n,t)+K0(n,i)+j0(n,s)}var Bo=class extends jn{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends jn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y),To(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends jn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends jn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends jn{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends jn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y),So(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Kd(a,c.x,l.x,u.x,d.x),Kd(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Vn,CubicBezierCurve:Bo,CubicBezierCurve3:dl,EllipseCurve:Yr,LineCurve:Oo,LineCurve3:fl,QuadraticBezierCurve:zo,QuadraticBezierCurve3:ko,SplineCurve:Vo}),ml=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new pl[s.type]().fromJSON(s))}return this}},Ks=class extends ml{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Oo(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new zo(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Bo(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Yr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Go=class n extends Et{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new L,m=new Me,f=new L,g=new L,v=new L,p=0,h=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,h=e[x+1].y-e[x].y,f.x=h*1,f.y=-p,f.z=h*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,h=e[x+1].y-e[x].y,f.x=h*1,f.y=-p,f.z=h*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){let y=i+x*u*s,_=Math.sin(y),I=Math.cos(y);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*_,d.y=e[A].y,d.z=e[A].x*I,o.push(d.x,d.y,d.z),m.x=x/t,m.y=A/(e.length-1),a.push(m.x,m.y);let k=c[3*A+0]*_,P=c[3*A+1],b=c[3*A+0]*I;l.push(k,P,b)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,I=_,A=_+e.length,k=_+e.length+1,P=_+1;r.push(I,A,P),r.push(k,P,A)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class n extends Et{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],f=[],g=0,v=[],p=i/2,h=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(m,3)),this.setAttribute("uv",new st(f,2));function x(){let _=new L,I=new L,A=0,k=(t-e)/i;for(let P=0;P<=r;P++){let b=[],M=P/r,N=M*(t-e)+e;for(let W=0;W<=s;W++){let H=W/s,E=H*c+a,B=Math.sin(E),V=Math.cos(E);I.x=N*B,I.y=-M*i+p,I.z=N*V,d.push(I.x,I.y,I.z),_.set(B,k,V).normalize(),m.push(_.x,_.y,_.z),f.push(H,1-M),b.push(g++)}v.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let M=v[b][P],N=v[b+1][P],W=v[b+1][P+1],H=v[b][P+1];(e>0||b!==0)&&(u.push(M,N,H),A+=3),(t>0||b!==r-1)&&(u.push(N,W,H),A+=3)}l.addGroup(h,A,0),h+=A}function y(_){let I=g,A=new Me,k=new L,P=0,b=_===!0?e:t,M=_===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,p*M,0),m.push(0,M,0),f.push(.5,.5),g++;let N=g;for(let W=0;W<=s;W++){let E=W/s*c+a,B=Math.cos(E),V=Math.sin(E);k.x=b*V,k.y=p*M,k.z=b*B,d.push(k.x,k.y,k.z),m.push(0,M,0),A.x=B*.5+.5,A.y=V*.5*M+.5,f.push(A.x,A.y),g++}for(let W=0;W<s;W++){let H=I+W,E=N+W;_===!0?u.push(E,E+1,H):u.push(E+1,E,H),P+=3}l.addGroup(h,P,_===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ri=class n extends Vt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qt=class extends Ks{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ks().fromJSON(s))}return this}},Q0={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Qf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,d,m,f;if(i&&(r=sg(n,e,r,t)),n.length>80*t){a=l=n[0],c=u=n[1];for(let g=t;g<s;g+=t)d=n[g],m=n[g+1],d<a&&(a=d),m<c&&(c=m),d>l&&(l=d),m>u&&(u=m);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return Ho(r,o,t,a,c,f,0),o}};function Qf(n,e,t,i,s){let r,o;if(s===mg(n,e,t,i)>0)for(r=e;r<t;r+=i)o=jd(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=jd(r,n[r],n[r+1],o);return o&&_c(o,o.next)&&(Xo(o),o=o.next),o}function js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_c(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Xo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ho(n,e,t,i,s,r,o){if(!n)return;!o&&r&&cg(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?tg(n,i,s,r):eg(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Xo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=ng(js(n),e,t),Ho(n,e,t,i,s,r,2)):o===2&&ig(n,e,t,i,s,r):Ho(js(n),e,t,i,s,r,1);break}}}function eg(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,m=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=m&&g.y>=d&&g.y<=f&&Br(s,a,r,c,o,l,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,m=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<d?u<m?u:m:d<m?d:m,v=a>c?a>l?a:l:c>l?c:l,p=u>d?u>m?u:m:d>m?d:m,h=Gu(f,g,e,t,i),x=Gu(v,p,e,t,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=h&&_&&_.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Br(a,u,c,d,l,m,y.x,y.y)&&Zt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Br(a,u,c,d,l,m,_.x,_.y)&&Zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=h;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Br(a,u,c,d,l,m,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Br(a,u,c,d,l,m,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ng(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!_c(s,r)&&ep(s,i,i.next,r)&&Wo(s,r)&&Wo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Xo(i),Xo(i.next),i=n=r),i=i.next}while(i!==n);return js(i)}function ig(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dg(o,a)){let c=tp(o,a);o=js(o,o.next),c=js(c,c.next),Ho(o,e,t,i,s,r,0),Ho(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function sg(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Qf(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(hg(l));for(s.sort(rg),r=0;r<s.length;r++)t=og(s[r],t);return t}function rg(n,e){return n.x-e.x}function og(n,e){let t=ag(n,e);if(!t)return e;let i=tp(t,n);return js(i,i.next),js(t,t.next)}function ag(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let m=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Br(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Wo(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&lg(s,t)))&&(s=t,u=d)),t=t.next;while(t!==a);return s}function lg(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function cg(n,e,t,i){let s=n;do s.z===0&&(s.z=Gu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ug(s)}function ug(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function Gu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Br(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function dg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fg(n,e)&&(Wo(n,e)&&Wo(e,n)&&pg(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||_c(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _c(n,e){return n.x===e.x&&n.y===e.y}function ep(n,e,t,i){let s=Qa(Zt(n,e,t)),r=Qa(Zt(n,e,i)),o=Qa(Zt(t,i,n)),a=Qa(Zt(t,i,e));return!!(s!==r&&o!==a||s===0&&ja(n,t,e)||r===0&&ja(n,i,e)||o===0&&ja(t,n,i)||a===0&&ja(t,e,i))}function ja(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qa(n){return n>0?1:n<0?-1:0}function fg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ep(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Wo(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function pg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function tp(n,e){let t=new Hu(n.i,n.x,n.y),i=new Hu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function jd(n,e,t,i){let s=new Hu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ns=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Qd(e),ef(i,e);let o=e.length;t.forEach(Qd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,ef(i,t[c]);let a=Q0.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Qd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ef(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var hn=class n extends Et{constructor(e=new qt([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:gg,y,_=!1,I,A,k,P;h&&(y=h.getSpacedPoints(u),_=!0,m=!1,I=h.computeFrenetFrames(u,!1),A=new L,k=new L,P=new L),m||(p=0,f=0,g=0,v=0);let b=a.extractPoints(l),M=b.shape,N=b.holes;if(!ns.isClockWise(M)){M=M.reverse();for(let ce=0,ge=N.length;ce<ge;ce++){let z=N[ce];ns.isClockWise(z)&&(N[ce]=z.reverse())}}let H=ns.triangulateShape(M,N),E=M;for(let ce=0,ge=N.length;ce<ge;ce++){let z=N[ce];M=M.concat(z)}function B(ce,ge,z){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ge,z)}let V=M.length,q=H.length;function U(ce,ge,z){let ze,ve,xe,_e=ce.x-ge.x,Ve=ce.y-ge.y,Re=z.x-ce.x,D=z.y-ce.y,T=_e*_e+Ve*Ve,oe=_e*D-Ve*Re;if(Math.abs(oe)>Number.EPSILON){let ue=Math.sqrt(T),me=Math.sqrt(Re*Re+D*D),de=ge.x-Ve/ue,De=ge.y+_e/ue,Pe=z.x-D/me,Ne=z.y+Re/me,et=((Pe-de)*D-(Ne-De)*Re)/(_e*D-Ve*Re);ze=de+_e*et-ce.x,ve=De+Ve*et-ce.y;let be=ze*ze+ve*ve;if(be<=2)return new Me(ze,ve);xe=Math.sqrt(be/2)}else{let ue=!1;_e>Number.EPSILON?Re>Number.EPSILON&&(ue=!0):_e<-Number.EPSILON?Re<-Number.EPSILON&&(ue=!0):Math.sign(Ve)===Math.sign(D)&&(ue=!0),ue?(ze=-Ve,ve=_e,xe=Math.sqrt(T)):(ze=_e,ve=Ve,xe=Math.sqrt(T/2))}return new Me(ze/xe,ve/xe)}let K=[];for(let ce=0,ge=E.length,z=ge-1,ze=ce+1;ce<ge;ce++,z++,ze++)z===ge&&(z=0),ze===ge&&(ze=0),K[ce]=U(E[ce],E[z],E[ze]);let $=[],te,pe=K.concat();for(let ce=0,ge=N.length;ce<ge;ce++){let z=N[ce];te=[];for(let ze=0,ve=z.length,xe=ve-1,_e=ze+1;ze<ve;ze++,xe++,_e++)xe===ve&&(xe=0),_e===ve&&(_e=0),te[ze]=U(z[ze],z[xe],z[_e]);$.push(te),pe=pe.concat(te)}for(let ce=0;ce<p;ce++){let ge=ce/p,z=f*Math.cos(ge*Math.PI/2),ze=g*Math.sin(ge*Math.PI/2)+v;for(let ve=0,xe=E.length;ve<xe;ve++){let _e=B(E[ve],K[ve],ze);re(_e.x,_e.y,-z)}for(let ve=0,xe=N.length;ve<xe;ve++){let _e=N[ve];te=$[ve];for(let Ve=0,Re=_e.length;Ve<Re;Ve++){let D=B(_e[Ve],te[Ve],ze);re(D.x,D.y,-z)}}}let Oe=g+v;for(let ce=0;ce<V;ce++){let ge=m?B(M[ce],pe[ce],Oe):M[ce];_?(k.copy(I.normals[0]).multiplyScalar(ge.x),A.copy(I.binormals[0]).multiplyScalar(ge.y),P.copy(y[0]).add(k).add(A),re(P.x,P.y,P.z)):re(ge.x,ge.y,0)}for(let ce=1;ce<=u;ce++)for(let ge=0;ge<V;ge++){let z=m?B(M[ge],pe[ge],Oe):M[ge];_?(k.copy(I.normals[ce]).multiplyScalar(z.x),A.copy(I.binormals[ce]).multiplyScalar(z.y),P.copy(y[ce]).add(k).add(A),re(P.x,P.y,P.z)):re(z.x,z.y,d/u*ce)}for(let ce=p-1;ce>=0;ce--){let ge=ce/p,z=f*Math.cos(ge*Math.PI/2),ze=g*Math.sin(ge*Math.PI/2)+v;for(let ve=0,xe=E.length;ve<xe;ve++){let _e=B(E[ve],K[ve],ze);re(_e.x,_e.y,d+z)}for(let ve=0,xe=N.length;ve<xe;ve++){let _e=N[ve];te=$[ve];for(let Ve=0,Re=_e.length;Ve<Re;Ve++){let D=B(_e[Ve],te[Ve],ze);_?re(D.x,D.y+y[u-1].y,y[u-1].x+z):re(D.x,D.y,d+z)}}}J(),ne();function J(){let ce=s.length/3;if(m){let ge=0,z=V*ge;for(let ze=0;ze<q;ze++){let ve=H[ze];Se(ve[2]+z,ve[1]+z,ve[0]+z)}ge=u+p*2,z=V*ge;for(let ze=0;ze<q;ze++){let ve=H[ze];Se(ve[0]+z,ve[1]+z,ve[2]+z)}}else{for(let ge=0;ge<q;ge++){let z=H[ge];Se(z[2],z[1],z[0])}for(let ge=0;ge<q;ge++){let z=H[ge];Se(z[0]+V*u,z[1]+V*u,z[2]+V*u)}}i.addGroup(ce,s.length/3-ce,0)}function ne(){let ce=s.length/3,ge=0;j(E,ge),ge+=E.length;for(let z=0,ze=N.length;z<ze;z++){let ve=N[z];j(ve,ge),ge+=ve.length}i.addGroup(ce,s.length/3-ce,1)}function j(ce,ge){let z=ce.length;for(;--z>=0;){let ze=z,ve=z-1;ve<0&&(ve=ce.length-1);for(let xe=0,_e=u+p*2;xe<_e;xe++){let Ve=V*xe,Re=V*(xe+1),D=ge+ze+Ve,T=ge+ve+Ve,oe=ge+ve+Re,ue=ge+ze+Re;Ae(D,T,oe,ue)}}}function re(ce,ge,z){c.push(ce),c.push(ge),c.push(z)}function Se(ce,ge,z){Ce(ce),Ce(ge),Ce(z);let ze=s.length/3,ve=x.generateTopUV(i,s,ze-3,ze-2,ze-1);Ge(ve[0]),Ge(ve[1]),Ge(ve[2])}function Ae(ce,ge,z,ze){Ce(ce),Ce(ge),Ce(ze),Ce(ge),Ce(z),Ce(ze);let ve=s.length/3,xe=x.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);Ge(xe[0]),Ge(xe[1]),Ge(xe[3]),Ge(xe[1]),Ge(xe[2]),Ge(xe[3])}function Ce(ce){s.push(c[ce*3+0]),s.push(c[ce*3+1]),s.push(c[ce*3+2])}function Ge(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return vg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pl[s.type]().fromJSON(s)),new n(i,e.options)}},gg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new Me(r,o),new Me(a,c),new Me(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],m=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],h=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-d),new Me(m,1-g),new Me(v,1-h)]:[new Me(a,1-c),new Me(u,1-d),new Me(f,1-g),new Me(p,1-h)]}};function vg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bt=class n extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,m=t/c,f=[],g=[],v=[],p=[];for(let h=0;h<u;h++){let x=h*m-o;for(let y=0;y<l;y++){let _=y*d-r;g.push(_,-x,0),v.push(0,0,1),p.push(y/a),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let x=0;x<a;x++){let y=x+l*h,_=x+l*(h+1),I=x+1+l*(h+1),A=x+1+l*h;f.push(y,_,A),f.push(_,I,A)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var oi=class n extends Et{constructor(e=new qt([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(o,2));function l(u){let d=s.length/3,m=u.extractPoints(t),f=m.shape,g=m.holes;ns.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,h=g.length;p<h;p++){let x=g[p];ns.isClockWise(x)===!0&&(g[p]=x.reverse())}let v=ns.triangulateShape(f,g);for(let p=0,h=g.length;p<h;p++){let x=g[p];f=f.concat(x)}for(let p=0,h=f.length;p<h;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,h=v.length;p<h;p++){let x=v[p],y=x[0]+d,_=x[1]+d,I=x[2]+d;i.push(y,_,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function yg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var _n=class n extends Et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new L,m=new L,f=[],g=[],v=[],p=[];for(let h=0;h<=i;h++){let x=[],y=h/i,_=0;h===0&&o===0?_=.5/t:h===i&&c===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){let A=I/t;d.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),m.copy(d).normalize(),v.push(m.x,m.y,m.z),p.push(A+_,1-y),x.push(l++)}u.push(x)}for(let h=0;h<i;h++)for(let x=0;x<t;x++){let y=u[h][x+1],_=u[h][x],I=u[h+1][x],A=u[h+1][x+1];(h!==0||o>0)&&f.push(y,_,A),(h!==i-1||c<Math.PI)&&f.push(_,I,A)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ai=class n extends Et{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,d=new L,m=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let v=g/s*r,p=f/i*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,h=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(v,p,x),o.push(p,h,x)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var os=class n extends Et{constructor(e=new ko(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new Me,u=new L,d=[],m=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(m,3)),this.setAttribute("uv",new st(f,2));function v(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),x(),h()}function p(y){u=e.getPointAt(y/t,u);let _=o.normals[y],I=o.binormals[y];for(let A=0;A<=s;A++){let k=A/s*Math.PI*2,P=Math.sin(k),b=-Math.cos(k);c.x=b*_.x+P*I.x,c.y=b*_.y+P*I.y,c.z=b*_.z+P*I.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,d.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let I=(s+1)*(y-1)+(_-1),A=(s+1)*y+(_-1),k=(s+1)*y+_,P=(s+1)*(y-1)+_;g.push(I,A,P),g.push(A,k,P)}}function x(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new pl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Rt=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qo=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gl=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function el(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ou:r=e,a=2*t-i;break;case zu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:o=e,c=2*i-t;break;case zu:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,h=-m*p+2*m*v-m*g,x=(1+m)*p+(-1.5-2*m)*v+(-.5+m)*g+1,y=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let I=0;I!==a;++I)r[I]=h*o[u+I]+x*o[l+I]+y*o[c+I]+_*o[d+I];return r}},xl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*d+o[c+m]*u;return r}},_l=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case rl:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&xg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,m=d-i,f=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[m+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,m=o*i;for(let f=0;f!==i;++f)t[m+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=rl;var As=class extends li{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=wo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends li{};Ml.prototype.ValueTypeName="color";var bl=class extends li{};bl.prototype.ValueTypeName="number";var Sl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yo=class extends li{InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends li{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=wo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends li{};Tl.prototype.ValueTypeName="vector";var Wu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=l.length;d<m;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},np=new wl,Zr=class{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Al=class extends Zr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Wu.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=zr("img");function c(){u(),Wu.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var _i=class extends Zr{constructor(e){super(e)}load(e,t,i,s){let r=new Cn,o=new Al(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Cs=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zo=class extends Cs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nu=new Mt,tf=new L,nf=new L,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(tf),nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nf),t.updateMatrixWorld(),Nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xu=class extends Jo{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$o=class extends Cs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sf=new Mt,_o=new L,Fu=new L,qu=class extends Jo{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),i.position.copy(_o),Fu.copy(i.position),Fu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Fu),i.updateMatrixWorld(),s.makeTranslation(-_o.x,-_o.y,-_o.z),sf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sf)}},ci=class extends Cs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},er=class extends Lo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yu=class extends Jo{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ko=class extends Cs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var tr=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var El=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var yh="\\[\\]\\.:\\/",_g=new RegExp("["+yh+"]","g"),xh="[^"+yh+"]",Mg="[^"+yh.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",xh),Sg=/(WCOD+)?/.source.replace("WCOD",Mg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Ag=new RegExp("^"+bg+Sg+Tg+wg+"$"),Eg=["material","materials","bones","map"],Zu=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(e){let t=Ag.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Eg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Zu;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var rf=new Mt,nr=class{constructor(e,t,i=0,s=1/0){this.ray=new ws(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(e,t=!0,i=[]){return Ju(e,this,i,t),i.sort(of),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ju(e[s],this,i,t);return i.sort(of),i}};function of(n,e){return n.distance-e.distance}function Ju(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ju(r[o],e,t,!0)}}function _h(n,e,t,i){let s=Cg(i);switch(t){case rh:return n*e;case ah:return n*e;case lh:return n*e*2;case Wl:return n*e/s.components*s.byteLength;case Xl:return n*e/s.components*s.byteLength;case ch:return n*e*2/s.components*s.byteLength;case ql:return n*e*2/s.components*s.byteLength;case oh:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case Yl:return n*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:case Kl:return Math.max(n,16)*Math.max(e,8)/4;case Zl:case $l:return Math.max(n,8)*Math.max(e,8)/2;case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sa:case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uh:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cg(n){switch(n){case Gn:case nh:return{byteLength:1,components:1};case Jr:case ih:case Ui:return{byteLength:2,components:1};case Gl:case Hl:return{byteLength:2,components:4};case Di:case Vl:case bi:return{byteLength:4,components:1};case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);function Ap(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Lg(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let m=0;for(let f=1;f<d.length;f++){let g=d[m],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++m,d[m]=v)}d.length=m+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qg=`#ifdef USE_IRIDESCENCE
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
#endif`,Yg=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n1=`#define PI 3.141592653589793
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
} // validated`,i1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s1=`vec3 transformedNormal = objectNormal;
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
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",u1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_1=`#ifdef USE_GRADIENTMAP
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
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T1=`uniform bool receiveShadow;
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
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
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
#endif`,I1=`struct PhysicalMaterial {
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
}`,L1=`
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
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
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z1=`#ifdef USE_MORPHTARGETS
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
#endif`,J1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tv=`#ifdef USE_NORMALMAP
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
#endif`,nv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,av=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vv=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,_v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dv=`uniform sampler2D t2D;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,zv=`#if DEPTH_PACKING == 3200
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
}`,kv=`#define DISTANCE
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
}`,Vv=`#define DISTANCE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Zv=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,$v=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,Qv=`#define NORMAL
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
}`,ey=`#define PHONG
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
}`,ty=`#define PHONG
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
}`,ny=`#define STANDARD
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
}`,iy=`#define STANDARD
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
}`,sy=`#define TOON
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
}`,ry=`#define TOON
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
}`,oy=`uniform float size;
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 color;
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
}`,uy=`uniform float rotation;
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
}`,hy=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Dg,alphahash_pars_fragment:Ug,alphamap_fragment:Ng,alphamap_pars_fragment:Fg,alphatest_fragment:Bg,alphatest_pars_fragment:Og,aomap_fragment:zg,aomap_pars_fragment:kg,batching_pars_vertex:Vg,batching_vertex:Gg,begin_vertex:Hg,beginnormal_vertex:Wg,bsdfs:Xg,iridescence_fragment:qg,bumpmap_pars_fragment:Yg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Kg,color_fragment:jg,color_pars_fragment:Qg,color_pars_vertex:e1,color_vertex:t1,common:n1,cube_uv_reflection_fragment:i1,defaultnormal_vertex:s1,displacementmap_pars_vertex:r1,displacementmap_vertex:o1,emissivemap_fragment:a1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:u1,envmap_fragment:h1,envmap_common_pars_fragment:d1,envmap_pars_fragment:f1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:w1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:v1,fog_fragment:y1,fog_pars_fragment:x1,gradientmap_pars_fragment:_1,lightmap_pars_fragment:M1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:S1,lights_pars_begin:T1,lights_toon_fragment:A1,lights_toon_pars_fragment:E1,lights_phong_fragment:C1,lights_phong_pars_fragment:R1,lights_physical_fragment:P1,lights_physical_pars_fragment:I1,lights_fragment_begin:L1,lights_fragment_maps:D1,lights_fragment_end:U1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:O1,map_fragment:z1,map_pars_fragment:k1,map_particle_fragment:V1,map_particle_pars_fragment:G1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:W1,morphinstance_vertex:X1,morphcolor_vertex:q1,morphnormal_vertex:Y1,morphtarget_pars_vertex:Z1,morphtarget_vertex:J1,normal_fragment_begin:$1,normal_fragment_maps:K1,normal_pars_fragment:j1,normal_pars_vertex:Q1,normal_vertex:ev,normalmap_pars_fragment:tv,clearcoat_normal_fragment_begin:nv,clearcoat_normal_fragment_maps:iv,clearcoat_pars_fragment:sv,iridescence_pars_fragment:rv,opaque_fragment:ov,packing:av,premultiplied_alpha_fragment:lv,project_vertex:cv,dithering_fragment:uv,dithering_pars_fragment:hv,roughnessmap_fragment:dv,roughnessmap_pars_fragment:fv,shadowmap_pars_fragment:pv,shadowmap_pars_vertex:mv,shadowmap_vertex:gv,shadowmask_pars_fragment:vv,skinbase_vertex:yv,skinning_pars_vertex:xv,skinning_vertex:_v,skinnormal_vertex:Mv,specularmap_fragment:bv,specularmap_pars_fragment:Sv,tonemapping_fragment:Tv,tonemapping_pars_fragment:wv,transmission_fragment:Av,transmission_pars_fragment:Ev,uv_pars_fragment:Cv,uv_pars_vertex:Rv,uv_vertex:Pv,worldpos_vertex:Iv,background_vert:Lv,background_frag:Dv,backgroundCube_vert:Uv,backgroundCube_frag:Nv,cube_vert:Fv,cube_frag:Bv,depth_vert:Ov,depth_frag:zv,distanceRGBA_vert:kv,distanceRGBA_frag:Vv,equirect_vert:Gv,equirect_frag:Hv,linedashed_vert:Wv,linedashed_frag:Xv,meshbasic_vert:qv,meshbasic_frag:Yv,meshlambert_vert:Zv,meshlambert_frag:Jv,meshmatcap_vert:$v,meshmatcap_frag:Kv,meshnormal_vert:jv,meshnormal_frag:Qv,meshphong_vert:ey,meshphong_frag:ty,meshphysical_vert:ny,meshphysical_frag:iy,meshtoon_vert:sy,meshtoon_frag:ry,points_vert:oy,points_frag:ay,shadow_vert:ly,shadow_frag:cy,sprite_vert:uy,sprite_frag:hy},Fe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ni={basic:{uniforms:In([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:In([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:In([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:In([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:In([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:In([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:In([Fe.points,Fe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:In([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:In([Fe.common,Fe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:In([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:In([Fe.sprite,Fe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:In([Fe.common,Fe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:In([Fe.lights,Fe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ni.physical={uniforms:In([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Mc={r:0,b:0,g:0},lr=new yi,dy=new Mt;function fy(n,e,t,i,s,r,o){let a=new Je(0),c=r===!0?0:1,l,u,d=null,m=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1,I=g(y);I===null?h(a,c):I&&I.isColor&&(h(I,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,_){let I=g(_);I&&(I.isCubeTexture||I.mapping===jo)?(u===void 0&&(u=new je(new Ct(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:ar(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,k,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),lr.copy(_.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dy.makeRotationFromEuler(lr)),u.material.toneMapped=wt.getTransfer(I.colorSpace)!==Ft,(d!==I||m!==I.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=I,m=I.version,f=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new je(new bt(2,2),new Kt({name:"BackgroundMaterial",uniforms:ar(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=wt.getTransfer(I.colorSpace)!==Ft,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||m!==I.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=I,m=I.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,_){y.getRGB(Mc,gh(n)),i.buffers.color.setClear(Mc.r,Mc.g,Mc.b,_,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(a,c)},render:v,addToRenderList:p,dispose:x}}function py(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(M,N,W,H,E){let B=!1,V=d(H,W,N);r!==V&&(r=V,l(r.object)),B=f(M,H,W,E),B&&g(M,H,W,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(M,N,W,H),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,N,W){let H=W.wireframe===!0,E=i[M.id];E===void 0&&(E={},i[M.id]=E);let B=E[N.id];B===void 0&&(B={},E[N.id]=B);let V=B[H];return V===void 0&&(V=m(c()),B[H]=V),V}function m(M){let N=[],W=[],H=[];for(let E=0;E<t;E++)N[E]=0,W[E]=0,H[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:H,object:M,attributes:{},index:null}}function f(M,N,W,H){let E=r.attributes,B=N.attributes,V=0,q=W.getAttributes();for(let U in q)if(q[U].location>=0){let $=E[U],te=B[U];if(te===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),$===void 0||$.attribute!==te||te&&$.data!==te.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function g(M,N,W,H){let E={},B=N.attributes,V=0,q=W.getAttributes();for(let U in q)if(q[U].location>=0){let $=B[U];$===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let te={};te.attribute=$,$&&$.data&&(te.data=$.data),E[U]=te,V++}r.attributes=E,r.attributesNum=V,r.index=H}function v(){let M=r.newAttributes;for(let N=0,W=M.length;N<W;N++)M[N]=0}function p(M){h(M,0)}function h(M,N){let W=r.newAttributes,H=r.enabledAttributes,E=r.attributeDivisors;W[M]=1,H[M]===0&&(n.enableVertexAttribArray(M),H[M]=1),E[M]!==N&&(n.vertexAttribDivisor(M,N),E[M]=N)}function x(){let M=r.newAttributes,N=r.enabledAttributes;for(let W=0,H=N.length;W<H;W++)N[W]!==M[W]&&(n.disableVertexAttribArray(W),N[W]=0)}function y(M,N,W,H,E,B,V){V===!0?n.vertexAttribIPointer(M,N,W,E,B):n.vertexAttribPointer(M,N,W,H,E,B)}function _(M,N,W,H){v();let E=H.attributes,B=W.getAttributes(),V=N.defaultAttributeValues;for(let q in B){let U=B[q];if(U.location>=0){let K=E[q];if(K===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let $=K.normalized,te=K.itemSize,pe=e.get(K);if(pe===void 0)continue;let Oe=pe.buffer,J=pe.type,ne=pe.bytesPerElement,j=J===n.INT||J===n.UNSIGNED_INT||K.gpuType===Vl;if(K.isInterleavedBufferAttribute){let re=K.data,Se=re.stride,Ae=K.offset;if(re.isInstancedInterleavedBuffer){for(let Ce=0;Ce<U.locationSize;Ce++)h(U.location+Ce,re.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ce=0;Ce<U.locationSize;Ce++)p(U.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let Ce=0;Ce<U.locationSize;Ce++)y(U.location+Ce,te/U.locationSize,J,$,Se*ne,(Ae+te/U.locationSize*Ce)*ne,j)}else{if(K.isInstancedBufferAttribute){for(let re=0;re<U.locationSize;re++)h(U.location+re,K.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let re=0;re<U.locationSize;re++)p(U.location+re);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let re=0;re<U.locationSize;re++)y(U.location+re,te/U.locationSize,J,$,te*ne,te/U.locationSize*re*ne,j)}}else if(V!==void 0){let $=V[q];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(U.location,$);break;case 3:n.vertexAttrib3fv(U.location,$);break;case 4:n.vertexAttrib4fv(U.location,$);break;default:n.vertexAttrib1fv(U.location,$)}}}}x()}function I(){P();for(let M in i){let N=i[M];for(let W in N){let H=N[W];for(let E in H)u(H[E].object),delete H[E];delete N[W]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let N=i[M.id];for(let W in N){let H=N[W];for(let E in H)u(H[E].object),delete H[E];delete N[W]}delete i[M.id]}function k(M){for(let N in i){let W=i[N];if(W[M.id]===void 0)continue;let H=W[M.id];for(let E in H)u(H[E].object),delete H[E];delete W[M.id]}}function P(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function my(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,m){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],m[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,m,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*m[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(k){return!(k!==ui&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(k){let P=k===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==Gn&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==bi&&!P)}function c(k){if(k==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:I,maxSamples:A}}function vy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let f=d.length!==0||m||i!==0||s;return s=m,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){t=u(d,m,0)},this.setState=function(d,m,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let x=r?0:i,y=x*4,_=h.clippingState||null;c.value=_,_=u(g,m,y,f);for(let I=0;I!==y;++I)_[I]=t[I];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,m,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let h=f+v*4,x=m.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function yy(n){let e=new WeakMap;function t(o,a){return a===Ol?o.mapping=ir:a===zl&&(o.mapping=sr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===zl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gr(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Kr=4,ip=[.125,.215,.35,.446,.526,.582],hr=20,Mh=new er,sp=new Je,bh=null,Sh=0,Th=0,wh=!1,ur=(1+Math.sqrt(5))/2,$r=1/ur,rp=[new L(-ur,$r,0),new L(ur,$r,0),new L(-$r,0,ur),new L($r,0,ur),new L(0,ur,-$r),new L(0,ur,$r),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Qr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){bh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,Sh,Th),this._renderer.xr.enabled=wh,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Ui,format:ui,colorSpace:qs,depthBuffer:!1},s=op(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=op(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xy(r)),this._blurMaterial=_y(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Mh)}_sceneToCubeUV(e,t,i,s){let a=new yn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(sp),u.toneMapping=cs,u.autoClear=!1;let f=new kn({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),g=new je(new Ct,f),v=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(sp),v=!0);for(let h=0;h<6;h++){let x=h%3;x===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):x===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));let y=this._cubeSize;bc(s,x*y,h>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ir||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ap());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;bc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Mh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rp[(s-r-1)%rp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new je(this._lodPlanes[s],l),m=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hr-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):hr;p>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hr}`);let h=[],x=0;for(let k=0;k<hr;++k){let P=k/v,b=Math.exp(-P*P/2);h.push(b),k===0?x+=b:k<p&&(x+=2*b)}for(let k=0;k<h.length;k++)h[k]=h[k]/x;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=h,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-i;let _=this._sizeLods[s],I=3*_*(s>y-Kr?s-y+Kr:0),A=4*(this._cubeSize-_);bc(t,I,A,3*_,2*_),c.setRenderTarget(t),c.render(d,Mh)}};function xy(n){let e=[],t=[],i=[],s=n,r=n-Kr+1+ip.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Kr?c=ip[o-n+Kr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,m=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,p=2,h=1,x=new Float32Array(v*g*f),y=new Float32Array(p*g*f),_=new Float32Array(h*g*f);for(let A=0;A<f;A++){let k=A%3*2/3-1,P=A>2?0:-1,b=[k,P,0,k+2/3,P,0,k+2/3,P+1,0,k,P,0,k+2/3,P+1,0,k,P+1,0];x.set(b,v*g*A),y.set(m,p*g*A);let M=[A,A,A,A,A,A];_.set(M,h*g*A)}let I=new Et;I.setAttribute("position",new $t(x,v)),I.setAttribute("uv",new $t(y,p)),I.setAttribute("faceIndex",new $t(_,h)),e.push(I),s>Kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function op(n,e,t){let i=new si(n,e,t);return i.texture.mapping=jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function _y(n,e,t){let i=new Float32Array(hr),s=new L(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function ap(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function lp(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Nh(){return`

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
	`}function My(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ol||c===zl,u=c===ir||c===sr;if(l||u){let d=e.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Qr(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Qr(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function by(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&or("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sy(n,e,t,i){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(e.remove(f),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(d){let m=d.attributes;for(let f in m)e.update(m[f],n.ARRAY_BUFFER)}function l(d){let m=[],f=d.index,g=d.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){let I=x[y+0],A=x[y+1],k=x[y+2];m.push(I,A,A,k,k,I)}}else if(g!==void 0){let x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){let I=y+0,A=y+1,k=y+2;m.push(I,A,A,k,k,I)}}else return;let p=new(mh(m)?Io:Po)(m,1);p.version=v;let h=r.get(d);h&&e.remove(h),r.set(d,p)}function u(d){let m=r.get(d);if(m){let f=d.index;f!==null&&m.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Ty(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,f){n.drawElements(i,f,r,m*o),t.update(f,i,1)}function l(m,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,m*o,g),t.update(f,i,g))}function u(m,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,g);let p=0;for(let h=0;h<g;h++)p+=f[h];t.update(p,i,1)}function d(m,f,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<m.length;h++)l(m[h]/o,f[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,m,0,v,0,g);let h=0;for(let x=0;x<g;x++)h+=f[x]*v[x];t.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function wy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ay(n,e,t){let i=new WeakMap,s=new Nt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==d){let b=function(){k.dispose(),i.delete(a),a.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,I=1;_>e.maxTextureSize&&(I=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*I*4*d),k=new Ro(A,_,I,d);k.type=bi,k.needsUpdate=!0;let P=y*4;for(let M=0;M<d;M++){let N=p[M],W=h[M],H=x[M],E=_*I*4*M;for(let B=0;B<N.count;B++){let V=B*P;f===!0&&(s.fromBufferAttribute(N,B),A[E+V+0]=s.x,A[E+V+1]=s.y,A[E+V+2]=s.z,A[E+V+3]=0),g===!0&&(s.fromBufferAttribute(W,B),A[E+V+4]=s.x,A[E+V+5]=s.y,A[E+V+6]=s.z,A[E+V+7]=0),v===!0&&(s.fromBufferAttribute(H,B),A[E+V+8]=s.x,A[E+V+9]=s.y,A[E+V+10]=s.z,A[E+V+11]=H.itemSize===4?s.w:1)}}m={count:d,texture:k,size:new Me(_,I)},i.set(a,m),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Ey(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ep=new Cn,cp=new $s(1,1),Cp=new Ro,Rp=new cl,Pp=new Do,up=[],hp=[],dp=new Float32Array(16),fp=new Float32Array(9),pp=new Float32Array(4);function eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wc(n,e){let t=hp[e];t===void 0&&(t=new Int32Array(e),hp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function Py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function Ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;pp.set(i),n.uniformMatrix2fv(this.addr,!1,pp),fn(t,i)}}function Dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;fp.set(i),n.uniformMatrix3fv(this.addr,!1,fp),fn(t,i)}}function Uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;dp.set(i),n.uniformMatrix4fv(this.addr,!1,dp),fn(t,i)}}function Ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function Hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cp.compareFunction=dh,r=cp):r=Ep,t.setTexture2D(e||r,s)}function Wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rp,s)}function Xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Pp,s)}function qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cp,s)}function Yy(n){switch(n){case 5126:return Cy;case 35664:return Ry;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Uy;case 5124:case 35670:return Ny;case 35667:case 35671:return Fy;case 35668:case 35672:return By;case 35669:case 35673:return Oy;case 5125:return zy;case 36294:return ky;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}function Zy(n,e){n.uniform1fv(this.addr,e)}function Jy(n,e){let t=eo(e,this.size,2);n.uniform2fv(this.addr,t)}function $y(n,e){let t=eo(e,this.size,3);n.uniform3fv(this.addr,t)}function Ky(n,e){let t=eo(e,this.size,4);n.uniform4fv(this.addr,t)}function jy(n,e){let t=eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qy(n,e){let t=eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ex(n,e){let t=eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tx(n,e){n.uniform1iv(this.addr,e)}function nx(n,e){n.uniform2iv(this.addr,e)}function ix(n,e){n.uniform3iv(this.addr,e)}function sx(n,e){n.uniform4iv(this.addr,e)}function rx(n,e){n.uniform1uiv(this.addr,e)}function ox(n,e){n.uniform2uiv(this.addr,e)}function ax(n,e){n.uniform3uiv(this.addr,e)}function lx(n,e){n.uniform4uiv(this.addr,e)}function cx(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ep,r[o])}function ux(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rp,r[o])}function hx(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Pp,r[o])}function dx(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cp,r[o])}function fx(n){switch(n){case 5126:return Zy;case 35664:return Jy;case 35665:return $y;case 35666:return Ky;case 35674:return jy;case 35675:return Qy;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return dx}}var Eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yy(t.type)}},Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function mp(n,e){n.seq.push(e),n.map[e.id]=e}function px(n,e,t){let i=n.name,s=i.length;for(Ah.lastIndex=0;;){let r=Ah.exec(i),o=Ah.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){mp(t,l===void 0?new Eh(a,n,e):new Ch(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Rh(a),mp(t,d)),t=d}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);px(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function gp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var mx=37297,gx=0;function vx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var vp=new dt;function yx(n){wt._getMatrix(vp,wt.workingColorSpace,n);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case Ao:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+vx(n.getShaderSource(e),o)}else return s}function xx(n,e){let t=yx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _x(n,e){let t;switch(e){case Rf:t="Linear";break;case Pf:t="Reinhard";break;case If:t="Cineon";break;case Bl:t="ACESFilmic";break;case Df:t="AgX";break;case Uf:t="Neutral";break;case Lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new L;function Mx(){wt.getLuminanceCoefficients(Sc);let n=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function Sx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ra(n){return n!==""}function xp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _p(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(wx,Ex)}var Ax=new Map;function Ex(n,e){let t=gt[e];if(t===void 0){let i=Ax.get(e);if(i!==void 0)t=gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ph(t)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(n){return n.replace(Cx,Rx)}function Rx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Px(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ku?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Rl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function Ix(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case sr:e="ENVMAP_MODE_REFRACTION";break}return e}function Dx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case eh:e="ENVMAP_BLENDING_MULTIPLY";break;case Ef:e="ENVMAP_BLENDING_MIX";break;case Cf:e="ENVMAP_BLENDING_ADD";break}return e}function Ux(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Nx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Px(t),l=Ix(t),u=Lx(t),d=Dx(t),m=Ux(t),f=bx(t),g=Sx(r),v=s.createProgram(),p,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),h.length>0&&(h+=`
`)):(p=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),h=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?gt.tonemapping_pars_fragment:"",t.toneMapping!==cs?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,xx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),o=Ph(o),o=xp(o,t),o=_p(o,t),a=Ph(a),a=xp(a,t),a=_p(a,t),o=Mp(o),a=Mp(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=x+p+o,_=x+h+a,I=gp(s,s.VERTEX_SHADER,y),A=gp(s,s.FRAGMENT_SHADER,_);s.attachShader(v,I),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function k(N){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(v).trim(),H=s.getShaderInfoLog(I).trim(),E=s.getShaderInfoLog(A).trim(),B=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,A);else{let q=yp(s,I,"vertex"),U=yp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+W+`
`+q+`
`+U)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||E==="")&&(V=!1);V&&(N.diagnostics={runnable:B,programLog:W,vertexShader:{log:H,prefix:p},fragmentShader:{log:E,prefix:h}})}s.deleteShader(I),s.deleteShader(A),P=new jr(s,v),b=Tx(s,v)}let P;this.getUniforms=function(){return P===void 0&&k(this),P};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,mx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=A,this}var Fx=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lh(e),t.set(e,i)),i}},Lh=class{constructor(e){this.id=Fx++,this.code=e,this.usedTimes=0}};function Bx(n,e,t,i,s,r,o){let a=new kr,c=new Ih,l=new Set,u=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,N,W,H){let E=W.fog,B=H.geometry,V=b.isMeshStandardMaterial?W.environment:null,q=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),U=q&&q.mapping===jo?q.image.height:null,K=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,te=$!==void 0?$.length:0,pe=0;B.morphAttributes.position!==void 0&&(pe=1),B.morphAttributes.normal!==void 0&&(pe=2),B.morphAttributes.color!==void 0&&(pe=3);let Oe,J,ne,j;if(K){let ht=Ni[K];Oe=ht.vertexShader,J=ht.fragmentShader}else Oe=b.vertexShader,J=b.fragmentShader,c.update(b),ne=c.getVertexShaderID(b),j=c.getFragmentShaderID(b);let re=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Ae=H.isInstancedMesh===!0,Ce=H.isBatchedMesh===!0,Ge=!!b.map,ce=!!b.matcap,ge=!!q,z=!!b.aoMap,ze=!!b.lightMap,ve=!!b.bumpMap,xe=!!b.normalMap,_e=!!b.displacementMap,Ve=!!b.emissiveMap,Re=!!b.metalnessMap,D=!!b.roughnessMap,T=b.anisotropy>0,oe=b.clearcoat>0,ue=b.dispersion>0,me=b.iridescence>0,de=b.sheen>0,De=b.transmission>0,Pe=T&&!!b.anisotropyMap,Ne=oe&&!!b.clearcoatMap,et=oe&&!!b.clearcoatNormalMap,be=oe&&!!b.clearcoatRoughnessMap,ke=me&&!!b.iridescenceMap,$e=me&&!!b.iridescenceThicknessMap,Q=de&&!!b.sheenColorMap,S=de&&!!b.sheenRoughnessMap,F=!!b.specularMap,O=!!b.specularColorMap,Y=!!b.specularIntensityMap,R=De&&!!b.transmissionMap,Z=De&&!!b.thicknessMap,X=!!b.gradientMap,ee=!!b.alphaMap,he=b.alphaTest>0,we=!!b.alphaHash,Ke=!!b.extensions,rt=cs;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(rt=n.toneMapping);let vt={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:Oe,fragmentShader:J,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&H._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&H.instanceColor!==null,instancingMorph:Ae&&H.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:qs,alphaToCoverage:!!b.alphaToCoverage,map:Ge,matcap:ce,envMap:ge,envMapMode:ge&&q.mapping,envMapCubeUVHeight:U,aoMap:z,lightMap:ze,bumpMap:ve,normalMap:xe,displacementMap:m&&_e,emissiveMap:Ve,normalMapObjectSpace:xe&&b.normalMapType===Of,normalMapTangentSpace:xe&&b.normalMapType===hh,metalnessMap:Re,roughnessMap:D,anisotropy:T,anisotropyMap:Pe,clearcoat:oe,clearcoatMap:Ne,clearcoatNormalMap:et,clearcoatRoughnessMap:be,dispersion:ue,iridescence:me,iridescenceMap:ke,iridescenceThicknessMap:$e,sheen:de,sheenColorMap:Q,sheenRoughnessMap:S,specularMap:F,specularColorMap:O,specularIntensityMap:Y,transmission:De,transmissionMap:R,thicknessMap:Z,gradientMap:X,opaque:b.transparent===!1&&b.blending===Hs&&b.alphaToCoverage===!1,alphaMap:ee,alphaTest:he,alphaHash:we,combine:b.combine,mapUv:Ge&&v(b.map.channel),aoMapUv:z&&v(b.aoMap.channel),lightMapUv:ze&&v(b.lightMap.channel),bumpMapUv:ve&&v(b.bumpMap.channel),normalMapUv:xe&&v(b.normalMap.channel),displacementMapUv:_e&&v(b.displacementMap.channel),emissiveMapUv:Ve&&v(b.emissiveMap.channel),metalnessMapUv:Re&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:Pe&&v(b.anisotropyMap.channel),clearcoatMapUv:Ne&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:S&&v(b.sheenRoughnessMap.channel),specularMapUv:F&&v(b.specularMap.channel),specularColorMapUv:O&&v(b.specularColorMap.channel),specularIntensityMapUv:Y&&v(b.specularIntensityMap.channel),transmissionMapUv:R&&v(b.transmissionMap.channel),thicknessMapUv:Z&&v(b.thicknessMap.channel),alphaMapUv:ee&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xe||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!B.attributes.uv&&(Ge||ee),fog:!!E,useFog:b.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Se,skinning:H.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:pe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ge&&b.map.isVideoTexture===!0&&wt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ve&&b.emissiveMap.isVideoTexture===!0&&wt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bt,flipSided:b.side===Bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ke&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&b.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function h(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)M.push(N),M.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(x(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],N;if(M){let W=Ni[M];N=Kf.clone(W.uniforms)}else N=b.uniforms;return N}function I(b,M){let N;for(let W=0,H=u.length;W<H;W++){let E=u[W];if(E.cacheKey===M){N=E,++N.usedTimes;break}}return N===void 0&&(N=new Nx(n,M,b,r),u.push(N)),N}function A(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function k(b){c.remove(b)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:_,acquireProgram:I,releaseProgram:A,releaseShaderCache:k,programs:u,dispose:P}}function Ox(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,m,f,g,v,p){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:m,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},n[e]=h):(h.id=d.id,h.object=d,h.geometry=m,h.material=f,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=p),e++,h}function a(d,m,f,g,v,p){let h=o(d,m,f,g,v,p);f.transmission>0?i.push(h):f.transparent===!0?s.push(h):t.push(h)}function c(d,m,f,g,v,p){let h=o(d,m,f,g,v,p);f.transmission>0?i.unshift(h):f.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,m){t.length>1&&t.sort(d||zx),i.length>1&&i.sort(m||Sp),s.length>1&&s.sort(m||Sp)}function u(){for(let d=e,m=n.length;d<m;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function kx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Tp,n.set(i,[o])):s>=r.length?(o=new Tp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Je};break;case"SpotLight":t={position:new L,direction:new L,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Gx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hx=0;function Wx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xx(n){let e=new Vx,t=Gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new Mt,o=new Mt;function a(l){let u=0,d=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,v=0,p=0,h=0,x=0,y=0,_=0,I=0,A=0,k=0;l.sort(Wx);for(let b=0,M=l.length;b<M;b++){let N=l[b],W=N.color,H=N.intensity,E=N.distance,B=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=W.r*H,d+=W.g*H,m+=W.b*H;else if(N.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(N.sh.coefficients[V],H);k++}else if(N.isDirectionalLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,U=t.get(N);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=N.shadow.matrix,x++}i.directional[f]=V,f++}else if(N.isSpotLight){let V=e.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(W).multiplyScalar(H),V.distance=E,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,i.spot[v]=V;let q=N.shadow;if(N.map&&(i.spotLightMap[I]=N.map,I++,q.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[v]=q.matrix,N.castShadow){let U=t.get(N);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=B,_++}v++}else if(N.isRectAreaLight){let V=e.get(N);V.color.copy(W).multiplyScalar(H),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),i.rectArea[p]=V,p++}else if(N.isPointLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let q=N.shadow,U=t.get(N);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,U.shadowCameraNear=q.camera.near,U.shadowCameraFar=q.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=N.shadow.matrix,y++}i.point[g]=V,g++}else if(N.isHemisphereLight){let V=e.get(N);V.skyColor.copy(N.color).multiplyScalar(H),V.groundColor.copy(N.groundColor).multiplyScalar(H),i.hemi[h]=V,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=m;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==h||P.numDirectionalShadows!==x||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==I||P.numLightProbes!==k)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=k,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=h,P.numDirectionalShadows=x,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=I,P.numLightProbes=k,i.version=Hx++)}function c(l,u){let d=0,m=0,f=0,g=0,v=0,p=u.matrixWorldInverse;for(let h=0,x=l.length;h<x;h++){let y=l[h];if(y.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(y.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function wp(n){let e=new Xx(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function qx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wp(n),e.set(s,[a])):r>=o.length?(a=new wp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`;function Jx(n,e,t){let i=new Xr,s=new Me,r=new Me,o=new Nt,a=new gl({depthPacking:Bf}),c=new vl,l={},u=t.maxTextureSize,d={[is]:Bn,[Bn]:is,[Bt]:Bt},m=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Yx,fragmentShader:Zx}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let h=this.type;this.render=function(A,k,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ls),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=h!==Li&&this.type===Li,E=h===Li&&this.type!==Li;for(let B=0,V=A.length;B<V;B++){let q=A[B],U=q.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let K=U.getFrameExtents();if(s.multiply(K),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,U.mapSize.y=r.y)),U.map===null||H===!0||E===!0){let te=this.type!==Li?{minFilter:zn,magFilter:zn}:{};U.map!==null&&U.map.dispose(),U.map=new si(s.x,s.y,te),U.map.texture.name=q.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let $=U.getViewportCount();for(let te=0;te<$;te++){let pe=U.getViewport(te);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),W.viewport(o),U.updateMatrices(q,te),i=U.getFrustum(),_(k,P,U.camera,q,this.type)}U.isPointLightShadow!==!0&&this.type===Li&&x(U,P),U.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(b,M,N)};function x(A,k){let P=e.update(v);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new si(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(k,null,P,m,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(k,null,P,f,v,null)}function y(A,k,P,b){let M=null,N=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)M=N;else if(M=P.isPointLight===!0?c:a,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let W=M.uuid,H=k.uuid,E=l[W];E===void 0&&(E={},l[W]=E);let B=E[H];B===void 0&&(B=M.clone(),E[H]=B,k.addEventListener("dispose",I)),M=B}if(M.visible=k.visible,M.wireframe=k.wireframe,b===Li?M.side=k.shadowSide!==null?k.shadowSide:k.side:M.side=k.shadowSide!==null?k.shadowSide:d[k.side],M.alphaMap=k.alphaMap,M.alphaTest=k.alphaTest,M.map=k.map,M.clipShadows=k.clipShadows,M.clippingPlanes=k.clippingPlanes,M.clipIntersection=k.clipIntersection,M.displacementMap=k.displacementMap,M.displacementScale=k.displacementScale,M.displacementBias=k.displacementBias,M.wireframeLinewidth=k.wireframeLinewidth,M.linewidth=k.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let W=n.properties.get(M);W.light=P}return M}function _(A,k,P,b,M){if(A.visible===!1)return;if(A.layers.test(k.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Li)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let H=e.update(A),E=A.material;if(Array.isArray(E)){let B=H.groups;for(let V=0,q=B.length;V<q;V++){let U=B[V],K=E[U.materialIndex];if(K&&K.visible){let $=y(A,K,b,M);A.onBeforeShadow(n,A,k,P,H,$,U),n.renderBufferDirect(P,null,H,$,A,U),A.onAfterShadow(n,A,k,P,H,$,U)}}}else if(E.visible){let B=y(A,E,b,M);A.onBeforeShadow(n,A,k,P,H,B,null),n.renderBufferDirect(P,null,H,B,A,null),A.onAfterShadow(n,A,k,P,H,B,null)}}let W=A.children;for(let H=0,E=W.length;H<E;H++)_(W[H],k,P,b,M)}function I(A){A.target.removeEventListener("dispose",I);for(let P in l){let b=l[P],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var $x={[Pl]:Il,[Ll]:Nl,[Dl]:Fl,[Ws]:Ul,[Il]:Pl,[Nl]:Ll,[Fl]:Dl,[Ul]:Ws};function Kx(n,e){function t(){let R=!1,Z=new Nt,X=null,ee=new Nt(0,0,0,0);return{setMask:function(he){X!==he&&!R&&(n.colorMask(he,he,he,he),X=he)},setLocked:function(he){R=he},setClear:function(he,we,Ke,rt,vt){vt===!0&&(he*=rt,we*=rt,Ke*=rt),Z.set(he,we,Ke,rt),ee.equals(Z)===!1&&(n.clearColor(he,we,Ke,rt),ee.copy(Z))},reset:function(){R=!1,X=null,ee.set(-1,0,0,0)}}}function i(){let R=!1,Z=!1,X=null,ee=null,he=null;return{setReversed:function(we){if(Z!==we){let Ke=e.get("EXT_clip_control");Z?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let rt=he;he=null,this.setClear(rt)}Z=we},getReversed:function(){return Z},setTest:function(we){we?re(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(we){X!==we&&!R&&(n.depthMask(we),X=we)},setFunc:function(we){if(Z&&(we=$x[we]),ee!==we){switch(we){case Pl:n.depthFunc(n.NEVER);break;case Il:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case Dl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Nl:n.depthFunc(n.GREATER);break;case Fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=we}},setLocked:function(we){R=we},setClear:function(we){he!==we&&(Z&&(we=1-we),n.clearDepth(we),he=we)},reset:function(){R=!1,X=null,ee=null,he=null,Z=!1}}}function s(){let R=!1,Z=null,X=null,ee=null,he=null,we=null,Ke=null,rt=null,vt=null;return{setTest:function(ht){R||(ht?re(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(ht){Z!==ht&&!R&&(n.stencilMask(ht),Z=ht)},setFunc:function(ht,Gt,ct){(X!==ht||ee!==Gt||he!==ct)&&(n.stencilFunc(ht,Gt,ct),X=ht,ee=Gt,he=ct)},setOp:function(ht,Gt,ct){(we!==ht||Ke!==Gt||rt!==ct)&&(n.stencilOp(ht,Gt,ct),we=ht,Ke=Gt,rt=ct)},setLocked:function(ht){R=ht},setClear:function(ht){vt!==ht&&(n.clearStencil(ht),vt=ht)},reset:function(){R=!1,Z=null,X=null,ee=null,he=null,we=null,Ke=null,rt=null,vt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},m=new WeakMap,f=[],g=null,v=!1,p=null,h=null,x=null,y=null,_=null,I=null,A=null,k=new Je(0,0,0),P=0,b=!1,M=null,N=null,W=null,H=null,E=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(U)[1]),V=q>=1):U.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),V=q>=2);let K=null,$={},te=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),Oe=new Nt().fromArray(te),J=new Nt().fromArray(pe);function ne(R,Z,X,ee){let he=new Uint8Array(4),we=n.createTexture();n.bindTexture(R,we),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<X;Ke++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(Z+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return we}let j={};j[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(n.DEPTH_TEST),o.setFunc(Ws),ve(!1),xe($u),re(n.CULL_FACE),z(ls);function re(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function Se(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function Ae(R,Z){return d[R]!==Z?(n.bindFramebuffer(R,Z),d[R]=Z,R===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Z),R===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ce(R,Z){let X=f,ee=!1;if(R){X=m.get(Z),X===void 0&&(X=[],m.set(Z,X));let he=R.textures;if(X.length!==he.length||X[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Ke=he.length;we<Ke;we++)X[we]=n.COLOR_ATTACHMENT0+we;X.length=he.length,ee=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ee=!0);ee&&n.drawBuffers(X)}function Ge(R){return g!==R?(n.useProgram(R),g=R,!0):!1}let ce={[Ts]:n.FUNC_ADD,[uf]:n.FUNC_SUBTRACT,[hf]:n.FUNC_REVERSE_SUBTRACT};ce[df]=n.MIN,ce[ff]=n.MAX;let ge={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[nl]:n.SRC_ALPHA,[bf]:n.SRC_ALPHA_SATURATE,[_f]:n.DST_COLOR,[yf]:n.DST_ALPHA,[vf]:n.ONE_MINUS_SRC_COLOR,[il]:n.ONE_MINUS_SRC_ALPHA,[Mf]:n.ONE_MINUS_DST_COLOR,[xf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[Tf]:n.ONE_MINUS_CONSTANT_COLOR,[wf]:n.CONSTANT_ALPHA,[Af]:n.ONE_MINUS_CONSTANT_ALPHA};function z(R,Z,X,ee,he,we,Ke,rt,vt,ht){if(R===ls){v===!0&&(Se(n.BLEND),v=!1);return}if(v===!1&&(re(n.BLEND),v=!0),R!==cf){if(R!==p||ht!==b){if((h!==Ts||_!==Ts)&&(n.blendEquation(n.FUNC_ADD),h=Ts,_=Ts),ht)switch(R){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.ONE,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}x=null,y=null,I=null,A=null,k.set(0,0,0),P=0,p=R,b=ht}return}he=he||Z,we=we||X,Ke=Ke||ee,(Z!==h||he!==_)&&(n.blendEquationSeparate(ce[Z],ce[he]),h=Z,_=he),(X!==x||ee!==y||we!==I||Ke!==A)&&(n.blendFuncSeparate(ge[X],ge[ee],ge[we],ge[Ke]),x=X,y=ee,I=we,A=Ke),(rt.equals(k)===!1||vt!==P)&&(n.blendColor(rt.r,rt.g,rt.b,vt),k.copy(rt),P=vt),p=R,b=!1}function ze(R,Z){R.side===Bt?Se(n.CULL_FACE):re(n.CULL_FACE);let X=R.side===Bn;Z&&(X=!X),ve(X),R.blending===Hs&&R.transparent===!1?z(ls):z(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let ee=R.stencilWrite;a.setTest(ee),ee&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ve(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(R){M!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),M=R)}function xe(R){R!==af?(re(n.CULL_FACE),R!==N&&(R===$u?n.cullFace(n.BACK):R===lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),N=R}function _e(R){R!==W&&(V&&n.lineWidth(R),W=R)}function Ve(R,Z,X){R?(re(n.POLYGON_OFFSET_FILL),(H!==Z||E!==X)&&(n.polygonOffset(Z,X),H=Z,E=X)):Se(n.POLYGON_OFFSET_FILL)}function Re(R){R?re(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function D(R){R===void 0&&(R=n.TEXTURE0+B-1),K!==R&&(n.activeTexture(R),K=R)}function T(R,Z,X){X===void 0&&(K===null?X=n.TEXTURE0+B-1:X=K);let ee=$[X];ee===void 0&&(ee={type:void 0,texture:void 0},$[X]=ee),(ee.type!==R||ee.texture!==Z)&&(K!==X&&(n.activeTexture(X),K=X),n.bindTexture(R,Z||j[R]),ee.type=R,ee.texture=Z)}function oe(){let R=$[K];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function de(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ne(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function et(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ke(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $e(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Q(R){Oe.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Oe.copy(R))}function S(R){J.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),J.copy(R))}function F(R,Z){let X=l.get(Z);X===void 0&&(X=new WeakMap,l.set(Z,X));let ee=X.get(R);ee===void 0&&(ee=n.getUniformBlockIndex(Z,R.name),X.set(R,ee))}function O(R,Z){let ee=l.get(Z).get(R);c.get(Z)!==ee&&(n.uniformBlockBinding(Z,ee,R.__bindingPointIndex),c.set(Z,ee))}function Y(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},K=null,$={},d={},m=new WeakMap,f=[],g=null,v=!1,p=null,h=null,x=null,y=null,_=null,I=null,A=null,k=new Je(0,0,0),P=0,b=!1,M=null,N=null,W=null,H=null,E=null,Oe.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Se,bindFramebuffer:Ae,drawBuffers:Ce,useProgram:Ge,setBlending:z,setMaterial:ze,setFlipSided:ve,setCullFace:xe,setLineWidth:_e,setPolygonOffset:Ve,setScissorTest:Re,activeTexture:D,bindTexture:T,unbindTexture:oe,compressedTexImage2D:ue,compressedTexImage3D:me,texImage2D:ke,texImage3D:$e,updateUBOMapping:F,uniformBlockBinding:O,texStorage2D:et,texStorage3D:be,texSubImage2D:de,texSubImage3D:De,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ne,scissor:Q,viewport:S,reset:Y}}function jx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap,d,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return f?new OffscreenCanvas(D,T):zr("canvas")}function v(D,T,oe){let ue=1,me=Re(D);if((me.width>oe||me.height>oe)&&(ue=oe/Math.max(me.width,me.height)),ue<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let de=Math.floor(ue*me.width),De=Math.floor(ue*me.height);d===void 0&&(d=g(de,De));let Pe=T?g(de,De):d;return Pe.width=de,Pe.height=De,Pe.getContext("2d").drawImage(D,0,0,de,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+de+"x"+De+")."),Pe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function p(D){return D.generateMipmaps}function h(D){n.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,T,oe,ue,me=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let de=T;if(T===n.RED&&(oe===n.FLOAT&&(de=n.R32F),oe===n.HALF_FLOAT&&(de=n.R16F),oe===n.UNSIGNED_BYTE&&(de=n.R8)),T===n.RED_INTEGER&&(oe===n.UNSIGNED_BYTE&&(de=n.R8UI),oe===n.UNSIGNED_SHORT&&(de=n.R16UI),oe===n.UNSIGNED_INT&&(de=n.R32UI),oe===n.BYTE&&(de=n.R8I),oe===n.SHORT&&(de=n.R16I),oe===n.INT&&(de=n.R32I)),T===n.RG&&(oe===n.FLOAT&&(de=n.RG32F),oe===n.HALF_FLOAT&&(de=n.RG16F),oe===n.UNSIGNED_BYTE&&(de=n.RG8)),T===n.RG_INTEGER&&(oe===n.UNSIGNED_BYTE&&(de=n.RG8UI),oe===n.UNSIGNED_SHORT&&(de=n.RG16UI),oe===n.UNSIGNED_INT&&(de=n.RG32UI),oe===n.BYTE&&(de=n.RG8I),oe===n.SHORT&&(de=n.RG16I),oe===n.INT&&(de=n.RG32I)),T===n.RGB_INTEGER&&(oe===n.UNSIGNED_BYTE&&(de=n.RGB8UI),oe===n.UNSIGNED_SHORT&&(de=n.RGB16UI),oe===n.UNSIGNED_INT&&(de=n.RGB32UI),oe===n.BYTE&&(de=n.RGB8I),oe===n.SHORT&&(de=n.RGB16I),oe===n.INT&&(de=n.RGB32I)),T===n.RGBA_INTEGER&&(oe===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),oe===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),oe===n.UNSIGNED_INT&&(de=n.RGBA32UI),oe===n.BYTE&&(de=n.RGBA8I),oe===n.SHORT&&(de=n.RGBA16I),oe===n.INT&&(de=n.RGBA32I)),T===n.RGB&&oe===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),T===n.RGBA){let De=me?Ao:wt.getTransfer(ue);oe===n.FLOAT&&(de=n.RGBA32F),oe===n.HALF_FLOAT&&(de=n.RGBA16F),oe===n.UNSIGNED_BYTE&&(de=De===Ft?n.SRGB8_ALPHA8:n.RGBA8),oe===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),oe===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function _(D,T){let oe;return D?T===null||T===Di||T===rr?oe=n.DEPTH24_STENCIL8:T===bi?oe=n.DEPTH32F_STENCIL8:T===Jr&&(oe=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===rr?oe=n.DEPTH_COMPONENT24:T===bi?oe=n.DEPTH_COMPONENT32F:T===Jr&&(oe=n.DEPTH_COMPONENT16),oe}function I(D,T){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==zn&&D.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){let T=D.target;T.removeEventListener("dispose",A),P(T),T.isVideoTexture&&u.delete(T)}function k(D){let T=D.target;T.removeEventListener("dispose",k),M(T)}function P(D){let T=i.get(D);if(T.__webglInit===void 0)return;let oe=D.source,ue=m.get(oe);if(ue){let me=ue[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&b(D),Object.keys(ue).length===0&&m.delete(oe)}i.remove(D)}function b(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let oe=D.source,ue=m.get(oe);delete ue[T.__cacheKey],o.memory.textures--}function M(D){let T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let me=0;me<T.__webglFramebuffer[ue].length;me++)n.deleteFramebuffer(T.__webglFramebuffer[ue][me]);else n.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[ue]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let oe=D.textures;for(let ue=0,me=oe.length;ue<me;ue++){let de=i.get(oe[ue]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(oe[ue])}i.remove(D)}let N=0;function W(){N=0}function H(){let D=N;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),N+=1,D}function E(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function B(D,T){let oe=i.get(D);if(D.isVideoTexture&&_e(D),D.isRenderTargetTexture===!1&&D.version>0&&oe.__version!==D.version){let ue=D.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(oe,D,T);return}}t.bindTexture(n.TEXTURE_2D,oe.__webglTexture,n.TEXTURE0+T)}function V(D,T){let oe=i.get(D);if(D.version>0&&oe.__version!==D.version){J(oe,D,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,oe.__webglTexture,n.TEXTURE0+T)}function q(D,T){let oe=i.get(D);if(D.version>0&&oe.__version!==D.version){J(oe,D,T);return}t.bindTexture(n.TEXTURE_3D,oe.__webglTexture,n.TEXTURE0+T)}function U(D,T){let oe=i.get(D);if(D.version>0&&oe.__version!==D.version){ne(oe,D,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture,n.TEXTURE0+T)}let K={[ii]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},$={[zn]:n.NEAREST,[Nf]:n.NEAREST_MIPMAP_NEAREST,[Qo]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},te={[zf]:n.NEVER,[Xf]:n.ALWAYS,[kf]:n.LESS,[dh]:n.LEQUAL,[Vf]:n.EQUAL,[Wf]:n.GEQUAL,[Gf]:n.GREATER,[Hf]:n.NOTEQUAL};function pe(D,T){if(T.type===bi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===kl||T.magFilter===Qo||T.magFilter===Rs||T.minFilter===Mn||T.minFilter===kl||T.minFilter===Qo||T.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,K[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,K[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,K[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,$[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,$[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zn||T.minFilter!==Qo&&T.minFilter!==Rs||T.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(D,T){let oe=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",A));let ue=T.source,me=m.get(ue);me===void 0&&(me={},m.set(ue,me));let de=E(T);if(de!==D.__cacheKey){me[de]===void 0&&(me[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,oe=!0),me[de].usedTimes++;let De=me[D.__cacheKey];De!==void 0&&(me[D.__cacheKey].usedTimes--,De.usedTimes===0&&b(T)),D.__cacheKey=de,D.__webglTexture=me[de].texture}return oe}function J(D,T,oe){let ue=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=n.TEXTURE_3D);let me=Oe(D,T),de=T.source;t.bindTexture(ue,D.__webglTexture,n.TEXTURE0+oe);let De=i.get(de);if(de.version!==De.__version||me===!0){t.activeTexture(n.TEXTURE0+oe);let Pe=wt.getPrimaries(wt.workingColorSpace),Ne=T.colorSpace===Qn?null:wt.getPrimaries(T.colorSpace),et=T.colorSpace===Qn||Pe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let be=v(T.image,!1,s.maxTextureSize);be=Ve(T,be);let ke=r.convert(T.format,T.colorSpace),$e=r.convert(T.type),Q=y(T.internalFormat,ke,$e,T.colorSpace,T.isVideoTexture);pe(ue,T);let S,F=T.mipmaps,O=T.isVideoTexture!==!0,Y=De.__version===void 0||me===!0,R=de.dataReady,Z=I(T,be);if(T.isDepthTexture)Q=_(T.format===Xs,T.type),Y&&(O?t.texStorage2D(n.TEXTURE_2D,1,Q,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,Q,be.width,be.height,0,ke,$e,null));else if(T.isDataTexture)if(F.length>0){O&&Y&&t.texStorage2D(n.TEXTURE_2D,Z,Q,F[0].width,F[0].height);for(let X=0,ee=F.length;X<ee;X++)S=F[X],O?R&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,ke,$e,S.data):t.texImage2D(n.TEXTURE_2D,X,Q,S.width,S.height,0,ke,$e,S.data);T.generateMipmaps=!1}else O?(Y&&t.texStorage2D(n.TEXTURE_2D,Z,Q,be.width,be.height),R&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,ke,$e,be.data)):t.texImage2D(n.TEXTURE_2D,0,Q,be.width,be.height,0,ke,$e,be.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&Y&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Z,Q,F[0].width,F[0].height,be.depth);for(let X=0,ee=F.length;X<ee;X++)if(S=F[X],T.format!==ui)if(ke!==null)if(O){if(R)if(T.layerUpdates.size>0){let he=_h(S.width,S.height,T.format,T.type);for(let we of T.layerUpdates){let Ke=S.data.subarray(we*he/S.data.BYTES_PER_ELEMENT,(we+1)*he/S.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,we,S.width,S.height,1,ke,Ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,S.width,S.height,be.depth,ke,S.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Q,S.width,S.height,be.depth,0,S.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?R&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,S.width,S.height,be.depth,ke,$e,S.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Q,S.width,S.height,be.depth,0,ke,$e,S.data)}else{O&&Y&&t.texStorage2D(n.TEXTURE_2D,Z,Q,F[0].width,F[0].height);for(let X=0,ee=F.length;X<ee;X++)S=F[X],T.format!==ui?ke!==null?O?R&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,ke,S.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Q,S.width,S.height,0,S.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?R&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,ke,$e,S.data):t.texImage2D(n.TEXTURE_2D,X,Q,S.width,S.height,0,ke,$e,S.data)}else if(T.isDataArrayTexture)if(O){if(Y&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Z,Q,be.width,be.height,be.depth),R)if(T.layerUpdates.size>0){let X=_h(be.width,be.height,T.format,T.type);for(let ee of T.layerUpdates){let he=be.data.subarray(ee*X/be.data.BYTES_PER_ELEMENT,(ee+1)*X/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,be.width,be.height,1,ke,$e,he)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,ke,$e,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,be.width,be.height,be.depth,0,ke,$e,be.data);else if(T.isData3DTexture)O?(Y&&t.texStorage3D(n.TEXTURE_3D,Z,Q,be.width,be.height,be.depth),R&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,ke,$e,be.data)):t.texImage3D(n.TEXTURE_3D,0,Q,be.width,be.height,be.depth,0,ke,$e,be.data);else if(T.isFramebufferTexture){if(Y)if(O)t.texStorage2D(n.TEXTURE_2D,Z,Q,be.width,be.height);else{let X=be.width,ee=be.height;for(let he=0;he<Z;he++)t.texImage2D(n.TEXTURE_2D,he,Q,X,ee,0,ke,$e,null),X>>=1,ee>>=1}}else if(F.length>0){if(O&&Y){let X=Re(F[0]);t.texStorage2D(n.TEXTURE_2D,Z,Q,X.width,X.height)}for(let X=0,ee=F.length;X<ee;X++)S=F[X],O?R&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ke,$e,S):t.texImage2D(n.TEXTURE_2D,X,Q,ke,$e,S);T.generateMipmaps=!1}else if(O){if(Y){let X=Re(be);t.texStorage2D(n.TEXTURE_2D,Z,Q,X.width,X.height)}R&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke,$e,be)}else t.texImage2D(n.TEXTURE_2D,0,Q,ke,$e,be);p(T)&&h(ue),De.__version=de.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ne(D,T,oe){if(T.image.length!==6)return;let ue=Oe(D,T),me=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+oe);let de=i.get(me);if(me.version!==de.__version||ue===!0){t.activeTexture(n.TEXTURE0+oe);let De=wt.getPrimaries(wt.workingColorSpace),Pe=T.colorSpace===Qn?null:wt.getPrimaries(T.colorSpace),Ne=T.colorSpace===Qn||De===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let et=T.isCompressedTexture||T.image[0].isCompressedTexture,be=T.image[0]&&T.image[0].isDataTexture,ke=[];for(let ee=0;ee<6;ee++)!et&&!be?ke[ee]=v(T.image[ee],!0,s.maxCubemapSize):ke[ee]=be?T.image[ee].image:T.image[ee],ke[ee]=Ve(T,ke[ee]);let $e=ke[0],Q=r.convert(T.format,T.colorSpace),S=r.convert(T.type),F=y(T.internalFormat,Q,S,T.colorSpace),O=T.isVideoTexture!==!0,Y=de.__version===void 0||ue===!0,R=me.dataReady,Z=I(T,$e);pe(n.TEXTURE_CUBE_MAP,T);let X;if(et){O&&Y&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Z,F,$e.width,$e.height);for(let ee=0;ee<6;ee++){X=ke[ee].mipmaps;for(let he=0;he<X.length;he++){let we=X[he];T.format!==ui?Q!==null?O?R&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,0,0,we.width,we.height,Q,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,F,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,0,0,we.width,we.height,Q,S,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,F,we.width,we.height,0,Q,S,we.data)}}}else{if(X=T.mipmaps,O&&Y){X.length>0&&Z++;let ee=Re(ke[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Z,F,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(be){O?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke[ee].width,ke[ee].height,Q,S,ke[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,F,ke[ee].width,ke[ee].height,0,Q,S,ke[ee].data);for(let he=0;he<X.length;he++){let Ke=X[he].image[ee].image;O?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,0,0,Ke.width,Ke.height,Q,S,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,F,Ke.width,Ke.height,0,Q,S,Ke.data)}}else{O?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Q,S,ke[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,F,Q,S,ke[ee]);for(let he=0;he<X.length;he++){let we=X[he];O?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,0,0,Q,S,we.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,F,Q,S,we.image[ee])}}}p(T)&&h(n.TEXTURE_CUBE_MAP),de.__version=me.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function j(D,T,oe,ue,me,de){let De=r.convert(oe.format,oe.colorSpace),Pe=r.convert(oe.type),Ne=y(oe.internalFormat,De,Pe,oe.colorSpace),et=i.get(T),be=i.get(oe);if(be.__renderTarget=T,!et.__hasExternalTextures){let ke=Math.max(1,T.width>>de),$e=Math.max(1,T.height>>de);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,de,Ne,ke,$e,T.depth,0,De,Pe,null):t.texImage2D(me,de,Ne,ke,$e,0,De,Pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),xe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,me,be.__webglTexture,0,ve(T)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,me,be.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(D,T,oe){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let ue=T.depthTexture,me=ue&&ue.isDepthTexture?ue.type:null,de=_(T.stencilBuffer,me),De=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=ve(T);xe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,de,T.width,T.height):oe?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,de,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,de,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,D)}else{let ue=T.textures;for(let me=0;me<ue.length;me++){let de=ue[me],De=r.convert(de.format,de.colorSpace),Pe=r.convert(de.type),Ne=y(de.internalFormat,De,Pe,de.colorSpace),et=ve(T);oe&&xe(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Ne,T.width,T.height):xe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,Ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ue=i.get(T.depthTexture);ue.__renderTarget=T,(!ue.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let me=ue.__webglTexture,de=ve(T);if(T.depthTexture.format===Gs)xe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(T.depthTexture.format===Xs)xe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Ae(D){let T=i.get(D),oe=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let ue=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",me)};ue.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=ue}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(oe)throw new Error("target.depthTexture not supported in Cube render targets");Se(T.__webglFramebuffer,D)}else if(oe){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=n.createRenderbuffer(),re(T.__webglDepthbuffer[ue],D,!1);else{let me=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,de)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),re(T.__webglDepthbuffer,D,!1);else{let ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(D,T,oe){let ue=i.get(D);T!==void 0&&j(ue.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),oe!==void 0&&Ae(D)}function Ge(D){let T=D.texture,oe=i.get(D),ue=i.get(T);D.addEventListener("dispose",k);let me=D.textures,de=D.isWebGLCubeRenderTarget===!0,De=me.length>1;if(De||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=T.version,o.memory.textures++),de){oe.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0){oe.__webglFramebuffer[Pe]=[];for(let Ne=0;Ne<T.mipmaps.length;Ne++)oe.__webglFramebuffer[Pe][Ne]=n.createFramebuffer()}else oe.__webglFramebuffer[Pe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){oe.__webglFramebuffer=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)oe.__webglFramebuffer[Pe]=n.createFramebuffer()}else oe.__webglFramebuffer=n.createFramebuffer();if(De)for(let Pe=0,Ne=me.length;Pe<Ne;Pe++){let et=i.get(me[Pe]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&xe(D)===!1){oe.__webglMultisampledFramebuffer=n.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let Pe=0;Pe<me.length;Pe++){let Ne=me[Pe];oe.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,oe.__webglColorRenderbuffer[Pe]);let et=r.convert(Ne.format,Ne.colorSpace),be=r.convert(Ne.type),ke=y(Ne.internalFormat,et,be,Ne.colorSpace,D.isXRRenderTarget===!0),$e=ve(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,ke,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,oe.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(oe.__webglDepthRenderbuffer=n.createRenderbuffer(),re(oe.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),pe(n.TEXTURE_CUBE_MAP,T);for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)j(oe.__webglFramebuffer[Pe][Ne],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ne);else j(oe.__webglFramebuffer[Pe],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);p(T)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Pe=0,Ne=me.length;Pe<Ne;Pe++){let et=me[Pe],be=i.get(et);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),pe(n.TEXTURE_2D,et),j(oe.__webglFramebuffer,D,et,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),p(et)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Pe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ue.__webglTexture),pe(Pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)j(oe.__webglFramebuffer[Ne],D,T,n.COLOR_ATTACHMENT0,Pe,Ne);else j(oe.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,Pe,0);p(T)&&h(Pe),t.unbindTexture()}D.depthBuffer&&Ae(D)}function ce(D){let T=D.textures;for(let oe=0,ue=T.length;oe<ue;oe++){let me=T[oe];if(p(me)){let de=x(D),De=i.get(me).__webglTexture;t.bindTexture(de,De),h(de),t.unbindTexture()}}}let ge=[],z=[];function ze(D){if(D.samples>0){if(xe(D)===!1){let T=D.textures,oe=D.width,ue=D.height,me=n.COLOR_BUFFER_BIT,de=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(D),Pe=T.length>1;if(Pe)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ne]);let et=i.get(T[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,oe,ue,0,0,oe,ue,me,n.NEAREST),c===!0&&(ge.length=0,z.length=0,ge.push(n.COLOR_ATTACHMENT0+Ne),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ge.push(de),z.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ne]);let et=i.get(T[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ve(D){return Math.min(s.maxSamples,D.samples)}function xe(D){let T=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _e(D){let T=o.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function Ve(D,T){let oe=D.colorSpace,ue=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||oe!==qs&&oe!==Qn&&(wt.getTransfer(oe)===Ft?(ue!==ui||me!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",oe)),T}function Re(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=U,this.rebindTextures=Ce,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=j,this.useMultisampledRTT=xe}function Qx(n,e){function t(i,s=Qn){let r,o=wt.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===rh)return n.ALPHA;if(i===oh)return n.RGB;if(i===ui)return n.RGBA;if(i===ah)return n.LUMINANCE;if(i===lh)return n.LUMINANCE_ALPHA;if(i===Gs)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===Wl)return n.RED;if(i===Xl)return n.RED_INTEGER;if(i===ch)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Yl)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===Jl||i===$l||i===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Ql||i===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Ql)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===uc||i===hc||i===dc||i===fc||i===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sa||i===mc||i===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===sa)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uh||i===vc||i===yc||i===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var e_={type:"move"},oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),h=this._getHandJoint(l,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&m>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends ss{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,m=null,f=null,g=null,v=new Dh,p=t.getContextAttributes(),h=null,x=null,y=[],_=[],I=new Me,A=null,k=new yn;k.viewport=new Nt;let P=new yn;P.viewport=new Nt;let b=[k,P],M=new El,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=y[J];return ne===void 0&&(ne=new oa,y[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=y[J];return ne===void 0&&(ne=new oa,y[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=y[J];return ne===void 0&&(ne=new oa,y[J]=ne),ne.getHandSpace()};function H(J){let ne=_.indexOf(J.inputSource);if(ne===-1)return;let j=y[ne];j!==void 0&&(j.update(J.inputSource,J.frame,l||o),j.dispatchEvent({type:J.type,data:J.inputSource}))}function E(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",B);for(let J=0;J<y.length;J++){let ne=_[J];ne!==null&&(_[J]=null,y[J].disconnect(ne))}N=null,W=null,v.reset(),e.setRenderTarget(h),f=null,m=null,d=null,s=null,x=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",E),s.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let j=null,re=null,Se=null;p.depth&&(Se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=p.stencil?Xs:Gs,re=p.stencil?rr:Di);let Ae={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=new XRWebGLBinding(s,t),m=d.createProjectionLayer(Ae),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new si(m.textureWidth,m.textureHeight,{format:ui,type:Gn,depthTexture:new $s(m.textureWidth,m.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}else{let j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new si(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(J){for(let ne=0;ne<J.removed.length;ne++){let j=J.removed[ne],re=_.indexOf(j);re>=0&&(_[re]=null,y[re].disconnect(j))}for(let ne=0;ne<J.added.length;ne++){let j=J.added[ne],re=_.indexOf(j);if(re===-1){for(let Ae=0;Ae<y.length;Ae++)if(Ae>=_.length){_.push(j),re=Ae;break}else if(_[Ae]===null){_[Ae]=j,re=Ae;break}if(re===-1)break}let Se=y[re];Se&&Se.connect(j)}}let V=new L,q=new L;function U(J,ne,j){V.setFromMatrixPosition(ne.matrixWorld),q.setFromMatrixPosition(j.matrixWorld);let re=V.distanceTo(q),Se=ne.projectionMatrix.elements,Ae=j.projectionMatrix.elements,Ce=Se[14]/(Se[10]-1),Ge=Se[14]/(Se[10]+1),ce=(Se[9]+1)/Se[5],ge=(Se[9]-1)/Se[5],z=(Se[8]-1)/Se[0],ze=(Ae[8]+1)/Ae[0],ve=Ce*z,xe=Ce*ze,_e=re/(-z+ze),Ve=_e*-z;if(ne.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ve),J.translateZ(_e),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Se[10]===-1)J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Re=Ce+_e,D=Ge+_e,T=ve-Ve,oe=xe+(re-Ve),ue=ce*Ge/D*Re,me=ge*Ge/D*Re;J.projectionMatrix.makePerspective(T,oe,ue,me,Re,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function K(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ne=J.near,j=J.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(j=v.depthFar)),M.near=P.near=k.near=ne,M.far=P.far=k.far=j,(N!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,W=M.far),k.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,M.layers.mask=k.layers.mask|P.layers.mask;let re=J.parent,Se=M.cameras;K(M,re);for(let Ae=0;Ae<Se.length;Ae++)K(Se[Ae],re);Se.length===2?U(M,k,P):M.projectionMatrix.copy(k.projectionMatrix),$(J,M,re)};function $(J,ne,j){j===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(j.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ys*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function(J){c=J,m!==null&&(m.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let te=null;function pe(J,ne){if(u=ne.getViewerPose(l||o),g=ne,u!==null){let j=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let re=!1;j.length!==M.cameras.length&&(M.cameras.length=0,re=!0);for(let Ae=0;Ae<j.length;Ae++){let Ce=j[Ae],Ge=null;if(f!==null)Ge=f.getViewport(Ce);else{let ge=d.getViewSubImage(m,Ce);Ge=ge.viewport,Ae===0&&(e.setRenderTargetTextures(x,ge.colorTexture,m.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(x))}let ce=b[Ae];ce===void 0&&(ce=new yn,ce.layers.enable(Ae),ce.viewport=new Nt,b[Ae]=ce),ce.matrix.fromArray(Ce.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Ce.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Ae===0&&(M.matrix.copy(ce.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),re===!0&&M.cameras.push(ce)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Ae=d.getDepthInformation(j[0]);Ae&&Ae.isValid&&Ae.texture&&v.init(e,Ae,s.renderState)}}for(let j=0;j<y.length;j++){let re=_[j],Se=y[j];re!==null&&Se!==void 0&&Se.update(re,ne,l||o)}te&&te(J,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Oe=new Ap;Oe.setAnimationLoop(pe),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},cr=new yi,i_=new Mt;function s_(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,gh(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,x,y,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),m(p,h),h.isMeshPhysicalMaterial&&f(p,h,_)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),v(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?c(p,h,x,y):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Bn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Bn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let x=e.get(h),y=x.envMap,_=x.envMapRotation;y&&(p.envMap.value=y,cr.copy(_),cr.x*=-1,cr.y*=-1,cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),p.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(cr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,x,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*x,p.scale.value=y*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function m(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,x){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Bn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){let x=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){let _=y.program;i.uniformBlockBinding(x,_)}function l(x,y){let _=s[x.id];_===void 0&&(g(x),_=u(x),s[x.id]=_,x.addEventListener("dispose",p));let I=y.program;i.updateUBOMapping(x,I);let A=e.render.frame;r[x.id]!==A&&(m(x),r[x.id]=A)}function u(x){let y=d();x.__bindingPointIndex=y;let _=n.createBuffer(),I=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(x){let y=s[x.id],_=x.uniforms,I=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,k=_.length;A<k;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,M=P.length;b<M;b++){let N=P[b];if(f(N,A,b,I)===!0){let W=N.__offset,H=Array.isArray(N.value)?N.value:[N.value],E=0;for(let B=0;B<H.length;B++){let V=H[B],q=v(V);typeof V=="number"||typeof V=="boolean"?(N.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,W+E,N.__data)):V.isMatrix3?(N.__data[0]=V.elements[0],N.__data[1]=V.elements[1],N.__data[2]=V.elements[2],N.__data[3]=0,N.__data[4]=V.elements[3],N.__data[5]=V.elements[4],N.__data[6]=V.elements[5],N.__data[7]=0,N.__data[8]=V.elements[6],N.__data[9]=V.elements[7],N.__data[10]=V.elements[8],N.__data[11]=0):(V.toArray(N.__data,E),E+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,y,_,I){let A=x.value,k=y+"_"+_;if(I[k]===void 0)return typeof A=="number"||typeof A=="boolean"?I[k]=A:I[k]=A.clone(),!0;{let P=I[k];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return I[k]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(x){let y=x.uniforms,_=0,I=16;for(let k=0,P=y.length;k<P;k++){let b=Array.isArray(y[k])?y[k]:[y[k]];for(let M=0,N=b.length;M<N;M++){let W=b[M],H=Array.isArray(W.value)?W.value:[W.value];for(let E=0,B=H.length;E<B;E++){let V=H[E],q=v(V),U=_%I,K=U%q.boundary,$=U+K;_+=K,$!==0&&I-$<q.storage&&(_+=I-$),W.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=q.storage}}}let A=_%I;return A>0&&(_+=I-A),x.__size=_,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){let y=x.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:h}}var Tc=class{constructor(e={}){let{canvas:t=qf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,h=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=cs,this.toneMappingExposure=1;let _=this,I=!1,A=0,k=0,P=null,b=-1,M=null,N=new Nt,W=new Nt,H=null,E=new Je(0),B=0,V=t.width,q=t.height,U=1,K=null,$=null,te=new Nt(0,0,V,q),pe=new Nt(0,0,V,q),Oe=!1,J=new Xr,ne=!1,j=!1;this.transmissionResolutionScale=1;let re=new Mt,Se=new Mt,Ae=new L,Ce=new Nt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ge(){return P===null?U:1}let z=i;function ze(w,se){return t.getContext(w,se)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cl}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){let se="webgl2";if(z=ze(se,w),z===null)throw ze(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ve,xe,_e,Ve,Re,D,T,oe,ue,me,de,De,Pe,Ne,et,be,ke,$e,Q,S,F,O,Y,R;function Z(){ve=new by(z),ve.init(),O=new Qx(z,ve),xe=new gy(z,ve,e,O),_e=new Kx(z,ve),xe.reverseDepthBuffer&&m&&_e.buffers.depth.setReversed(!0),Ve=new wy(z),Re=new Ox,D=new jx(z,ve,_e,Re,xe,O,Ve),T=new yy(_),oe=new My(_),ue=new Lg(z),Y=new py(z,ue),me=new Sy(z,ue,Ve,Y),de=new Ey(z,me,ue,Ve),Q=new Ay(z,xe,D),be=new vy(Re),De=new Bx(_,T,oe,ve,xe,Y,be),Pe=new s_(_,Re),Ne=new kx,et=new qx(ve),$e=new fy(_,T,oe,_e,de,f,c),ke=new Jx(_,de,xe),R=new r_(z,Ve,xe,_e),S=new my(z,ve,Ve),F=new Ty(z,ve,Ve),Ve.programs=De.programs,_.capabilities=xe,_.extensions=ve,_.properties=Re,_.renderLists=Ne,_.shadowMap=ke,_.state=_e,_.info=Ve}Z();let X=new Uh(_,z);this.xr=X,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=ve.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ve.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(w){w!==void 0&&(U=w,this.setSize(V,q,!1))},this.getSize=function(w){return w.set(V,q)},this.setSize=function(w,se,ae=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,q=se,t.width=Math.floor(w*U),t.height=Math.floor(se*U),ae===!0&&(t.style.width=w+"px",t.style.height=se+"px"),this.setViewport(0,0,w,se)},this.getDrawingBufferSize=function(w){return w.set(V*U,q*U).floor()},this.setDrawingBufferSize=function(w,se,ae){V=w,q=se,U=ae,t.width=Math.floor(w*ae),t.height=Math.floor(se*ae),this.setViewport(0,0,w,se)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(te)},this.setViewport=function(w,se,ae,le){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,se,ae,le),_e.viewport(N.copy(te).multiplyScalar(U).round())},this.getScissor=function(w){return w.copy(pe)},this.setScissor=function(w,se,ae,le){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,se,ae,le),_e.scissor(W.copy(pe).multiplyScalar(U).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(w){_e.setScissorTest(Oe=w)},this.setOpaqueSort=function(w){K=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(w=!0,se=!0,ae=!0){let le=0;if(w){let ie=!1;if(P!==null){let ye=P.texture.format;ie=ye===Yl||ye===ql||ye===Xl}if(ie){let ye=P.texture.type,Ue=ye===Gn||ye===Di||ye===Jr||ye===rr||ye===Gl||ye===Hl,We=$e.getClearColor(),qe=$e.getClearAlpha(),at=We.r,lt=We.g,Qe=We.b;Ue?(g[0]=at,g[1]=lt,g[2]=Qe,g[3]=qe,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=at,v[1]=lt,v[2]=Qe,v[3]=qe,z.clearBufferiv(z.COLOR,0,v))}else le|=z.COLOR_BUFFER_BIT}se&&(le|=z.DEPTH_BUFFER_BIT),ae&&(le|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",we,!1),$e.dispose(),Ne.dispose(),et.dispose(),Re.dispose(),T.dispose(),oe.dispose(),de.dispose(),Y.dispose(),R.dispose(),De.dispose(),X.dispose(),X.removeEventListener("sessionstart",Xe),X.removeEventListener("sessionend",tt),He.stop()};function ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=Ve.autoReset,se=ke.enabled,ae=ke.autoUpdate,le=ke.needsUpdate,ie=ke.type;Z(),Ve.autoReset=w,ke.enabled=se,ke.autoUpdate=ae,ke.needsUpdate=le,ke.type=ie}function we(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ke(w){let se=w.target;se.removeEventListener("dispose",Ke),rt(se)}function rt(w){vt(w),Re.remove(w)}function vt(w){let se=Re.get(w).programs;se!==void 0&&(se.forEach(function(ae){De.releaseProgram(ae)}),w.isShaderMaterial&&De.releaseShaderCache(w))}this.renderBufferDirect=function(w,se,ae,le,ie,ye){se===null&&(se=Ge);let Ue=ie.isMesh&&ie.matrixWorld.determinant()<0,We=wi(w,se,ae,le,ie);_e.setMaterial(le,Ue);let qe=ae.index,at=1;if(le.wireframe===!0){if(qe=me.getWireframeAttribute(ae),qe===void 0)return;at=2}let lt=ae.drawRange,Qe=ae.attributes.position,nt=lt.start*at,Pt=(lt.start+lt.count)*at;ye!==null&&(nt=Math.max(nt,ye.start*at),Pt=Math.min(Pt,(ye.start+ye.count)*at)),qe!==null?(nt=Math.max(nt,0),Pt=Math.min(Pt,qe.count)):Qe!=null&&(nt=Math.max(nt,0),Pt=Math.min(Pt,Qe.count));let Ht=Pt-nt;if(Ht<0||Ht===1/0)return;Y.setup(ie,le,We,ae,qe);let Yt,St=S;if(qe!==null&&(Yt=ue.get(qe),St=F,St.setIndex(Yt)),ie.isMesh)le.wireframe===!0?(_e.setLineWidth(le.wireframeLinewidth*ge()),St.setMode(z.LINES)):St.setMode(z.TRIANGLES);else if(ie.isLine){let it=le.linewidth;it===void 0&&(it=1),_e.setLineWidth(it*ge()),ie.isLineSegments?St.setMode(z.LINES):ie.isLineLoop?St.setMode(z.LINE_LOOP):St.setMode(z.LINE_STRIP)}else ie.isPoints?St.setMode(z.POINTS):ie.isSprite&&St.setMode(z.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)St.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))St.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let it=ie._multiDrawStarts,en=ie._multiDrawCounts,Tt=ie._multiDrawCount,qn=qe?ue.get(qe).bytesPerElement:1,ms=Re.get(le).currentProgram.getUniforms();for(let tn=0;tn<Tt;tn++)ms.setValue(z,"_gl_DrawID",tn),St.render(it[tn]/qn,en[tn])}else if(ie.isInstancedMesh)St.renderInstances(nt,Ht,ie.count);else if(ae.isInstancedBufferGeometry){let it=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,en=Math.min(ae.instanceCount,it);St.renderInstances(nt,Ht,en)}else St.render(nt,Ht)};function ht(w,se,ae){w.transparent===!0&&w.side===Bt&&w.forceSinglePass===!1?(w.side=Bn,w.needsUpdate=!0,kt(w,se,ae),w.side=is,w.needsUpdate=!0,kt(w,se,ae),w.side=Bt):kt(w,se,ae)}this.compile=function(w,se,ae=null){ae===null&&(ae=w),h=et.get(ae),h.init(se),y.push(h),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(se.layers)&&(h.pushLight(ie),ie.castShadow&&h.pushShadow(ie))}),w!==ae&&w.traverseVisible(function(ie){ie.isLight&&ie.layers.test(se.layers)&&(h.pushLight(ie),ie.castShadow&&h.pushShadow(ie))}),h.setupLights();let le=new Set;return w.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let ye=ie.material;if(ye)if(Array.isArray(ye))for(let Ue=0;Ue<ye.length;Ue++){let We=ye[Ue];ht(We,ae,ie),le.add(We)}else ht(ye,ae,ie),le.add(ye)}),y.pop(),h=null,le},this.compileAsync=function(w,se,ae=null){let le=this.compile(w,se,ae);return new Promise(ie=>{function ye(){if(le.forEach(function(Ue){Re.get(Ue).currentProgram.isReady()&&le.delete(Ue)}),le.size===0){ie(w);return}setTimeout(ye,10)}ve.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Gt=null;function ct(w){Gt&&Gt(w)}function Xe(){He.stop()}function tt(){He.start()}let He=new Ap;He.setAnimationLoop(ct),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(w){Gt=w,X.setAnimationLoop(w),w===null?He.stop():He.start()},X.addEventListener("sessionstart",Xe),X.addEventListener("sessionend",tt),this.render=function(w,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(se),se=X.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,se,P),h=et.get(w,y.length),h.init(se),y.push(h),Se.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),J.setFromProjectionMatrix(Se),j=this.localClippingEnabled,ne=be.init(this.clippingPlanes,j),p=Ne.get(w,x.length),p.init(),x.push(p),X.enabled===!0&&X.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&Ie(ye,se,-1/0,_.sortObjects)}Ie(w,se,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(K,$),ce=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ce&&$e.addToRenderList(p,w),this.info.render.frame++,ne===!0&&be.beginShadows();let ae=h.state.shadowsArray;ke.render(ae,w,se),ne===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=p.opaque,ie=p.transmissive;if(h.setupLights(),se.isArrayCamera){let ye=se.cameras;if(ie.length>0)for(let Ue=0,We=ye.length;Ue<We;Ue++){let qe=ye[Ue];It(le,ie,w,qe)}ce&&$e.render(w);for(let Ue=0,We=ye.length;Ue<We;Ue++){let qe=ye[Ue];ot(p,w,qe,qe.viewport)}}else ie.length>0&&It(le,ie,w,se),ce&&$e.render(w),ot(p,w,se);P!==null&&k===0&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,se),Y.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(h=y[y.length-1],ne===!0&&be.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Ie(w,se,ae,le){if(w.visible===!1)return;if(w.layers.test(se.layers)){if(w.isGroup)ae=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(se);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){le&&Ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Se);let Ue=de.update(w),We=w.material;We.visible&&p.push(w,Ue,We,ae,Ce.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let Ue=de.update(w),We=w.material;if(le&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ce.copy(w.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ce.copy(Ue.boundingSphere.center)),Ce.applyMatrix4(w.matrixWorld).applyMatrix4(Se)),Array.isArray(We)){let qe=Ue.groups;for(let at=0,lt=qe.length;at<lt;at++){let Qe=qe[at],nt=We[Qe.materialIndex];nt&&nt.visible&&p.push(w,Ue,nt,ae,Ce.z,Qe)}}else We.visible&&p.push(w,Ue,We,ae,Ce.z,null)}}let ye=w.children;for(let Ue=0,We=ye.length;Ue<We;Ue++)Ie(ye[Ue],se,ae,le)}function ot(w,se,ae,le){let ie=w.opaque,ye=w.transmissive,Ue=w.transparent;h.setupLightsView(ae),ne===!0&&be.setGlobalState(_.clippingPlanes,ae),le&&_e.viewport(N.copy(le)),ie.length>0&&yt(ie,se,ae),ye.length>0&&yt(ye,se,ae),Ue.length>0&&yt(Ue,se,ae),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function It(w,se,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[le.id]===void 0&&(h.state.transmissionRenderTarget[le.id]=new si(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Ui:Gn,minFilter:Rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let ye=h.state.transmissionRenderTarget[le.id],Ue=le.viewport||N;ye.setSize(Ue.z*_.transmissionResolutionScale,Ue.w*_.transmissionResolutionScale);let We=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(E),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),ce&&$e.render(ae);let qe=_.toneMapping;_.toneMapping=cs;let at=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),h.setupLightsView(le),ne===!0&&be.setGlobalState(_.clippingPlanes,le),yt(w,ae,le),D.updateMultisampleRenderTarget(ye),D.updateRenderTargetMipmap(ye),ve.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Qe=0,nt=se.length;Qe<nt;Qe++){let Pt=se[Qe],Ht=Pt.object,Yt=Pt.geometry,St=Pt.material,it=Pt.group;if(St.side===Bt&&Ht.layers.test(le.layers)){let en=St.side;St.side=Bn,St.needsUpdate=!0,zt(Ht,ae,le,Yt,St,it),St.side=en,St.needsUpdate=!0,lt=!0}}lt===!0&&(D.updateMultisampleRenderTarget(ye),D.updateRenderTargetMipmap(ye))}_.setRenderTarget(We),_.setClearColor(E,B),at!==void 0&&(le.viewport=at),_.toneMapping=qe}function yt(w,se,ae){let le=se.isScene===!0?se.overrideMaterial:null;for(let ie=0,ye=w.length;ie<ye;ie++){let Ue=w[ie],We=Ue.object,qe=Ue.geometry,at=le===null?Ue.material:le,lt=Ue.group;We.layers.test(ae.layers)&&zt(We,se,ae,qe,at,lt)}}function zt(w,se,ae,le,ie,ye){w.onBeforeRender(_,se,ae,le,ie,ye),w.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ie.onBeforeRender(_,se,ae,le,w,ye),ie.transparent===!0&&ie.side===Bt&&ie.forceSinglePass===!1?(ie.side=Bn,ie.needsUpdate=!0,_.renderBufferDirect(ae,se,le,ie,w,ye),ie.side=is,ie.needsUpdate=!0,_.renderBufferDirect(ae,se,le,ie,w,ye),ie.side=Bt):_.renderBufferDirect(ae,se,le,ie,w,ye),w.onAfterRender(_,se,ae,le,ie,ye)}function kt(w,se,ae){se.isScene!==!0&&(se=Ge);let le=Re.get(w),ie=h.state.lights,ye=h.state.shadowsArray,Ue=ie.state.version,We=De.getParameters(w,ie.state,ye,se,ae),qe=De.getProgramCacheKey(We),at=le.programs;le.environment=w.isMeshStandardMaterial?se.environment:null,le.fog=se.fog,le.envMap=(w.isMeshStandardMaterial?oe:T).get(w.envMap||le.environment),le.envMapRotation=le.environment!==null&&w.envMap===null?se.environmentRotation:w.envMapRotation,at===void 0&&(w.addEventListener("dispose",Ke),at=new Map,le.programs=at);let lt=at.get(qe);if(lt!==void 0){if(le.currentProgram===lt&&le.lightsStateVersion===Ue)return Un(w,We),lt}else We.uniforms=De.getUniforms(w),w.onBeforeCompile(We,_),lt=De.acquireProgram(We,qe),at.set(qe,lt),le.uniforms=We.uniforms;let Qe=le.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Qe.clippingPlanes=be.uniform),Un(w,We),le.needsLights=Zc(w),le.lightsStateVersion=Ue,le.needsLights&&(Qe.ambientLightColor.value=ie.state.ambient,Qe.lightProbe.value=ie.state.probe,Qe.directionalLights.value=ie.state.directional,Qe.directionalLightShadows.value=ie.state.directionalShadow,Qe.spotLights.value=ie.state.spot,Qe.spotLightShadows.value=ie.state.spotShadow,Qe.rectAreaLights.value=ie.state.rectArea,Qe.ltc_1.value=ie.state.rectAreaLTC1,Qe.ltc_2.value=ie.state.rectAreaLTC2,Qe.pointLights.value=ie.state.point,Qe.pointLightShadows.value=ie.state.pointShadow,Qe.hemisphereLights.value=ie.state.hemi,Qe.directionalShadowMap.value=ie.state.directionalShadowMap,Qe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Qe.spotShadowMap.value=ie.state.spotShadowMap,Qe.spotLightMatrix.value=ie.state.spotLightMatrix,Qe.spotLightMap.value=ie.state.spotLightMap,Qe.pointShadowMap.value=ie.state.pointShadowMap,Qe.pointShadowMatrix.value=ie.state.pointShadowMatrix),le.currentProgram=lt,le.uniformsList=null,lt}function Jt(w){if(w.uniformsList===null){let se=w.currentProgram.getUniforms();w.uniformsList=jr.seqWithValue(se.seq,w.uniforms)}return w.uniformsList}function Un(w,se){let ae=Re.get(w);ae.outputColorSpace=se.outputColorSpace,ae.batching=se.batching,ae.batchingColor=se.batchingColor,ae.instancing=se.instancing,ae.instancingColor=se.instancingColor,ae.instancingMorph=se.instancingMorph,ae.skinning=se.skinning,ae.morphTargets=se.morphTargets,ae.morphNormals=se.morphNormals,ae.morphColors=se.morphColors,ae.morphTargetsCount=se.morphTargetsCount,ae.numClippingPlanes=se.numClippingPlanes,ae.numIntersection=se.numClipIntersection,ae.vertexAlphas=se.vertexAlphas,ae.vertexTangents=se.vertexTangents,ae.toneMapping=se.toneMapping}function wi(w,se,ae,le,ie){se.isScene!==!0&&(se=Ge),D.resetTextureUnits();let ye=se.fog,Ue=le.isMeshStandardMaterial?se.environment:null,We=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:qs,qe=(le.isMeshStandardMaterial?oe:T).get(le.envMap||Ue),at=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,lt=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Qe=!!ae.morphAttributes.position,nt=!!ae.morphAttributes.normal,Pt=!!ae.morphAttributes.color,Ht=cs;le.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ht=_.toneMapping);let Yt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,St=Yt!==void 0?Yt.length:0,it=Re.get(le),en=h.state.lights;if(ne===!0&&(j===!0||w!==M)){let Wt=w===M&&le.id===b;be.setState(le,w,Wt)}let Tt=!1;le.version===it.__version?(it.needsLights&&it.lightsStateVersion!==en.state.version||it.outputColorSpace!==We||ie.isBatchedMesh&&it.batching===!1||!ie.isBatchedMesh&&it.batching===!0||ie.isBatchedMesh&&it.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&it.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&it.instancing===!1||!ie.isInstancedMesh&&it.instancing===!0||ie.isSkinnedMesh&&it.skinning===!1||!ie.isSkinnedMesh&&it.skinning===!0||ie.isInstancedMesh&&it.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&it.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&it.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&it.instancingMorph===!1&&ie.morphTexture!==null||it.envMap!==qe||le.fog===!0&&it.fog!==ye||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==be.numPlanes||it.numIntersection!==be.numIntersection)||it.vertexAlphas!==at||it.vertexTangents!==lt||it.morphTargets!==Qe||it.morphNormals!==nt||it.morphColors!==Pt||it.toneMapping!==Ht||it.morphTargetsCount!==St)&&(Tt=!0):(Tt=!0,it.__version=le.version);let qn=it.currentProgram;Tt===!0&&(qn=kt(le,se,ie));let ms=!1,tn=!1,mn=!1,Ot=qn.getUniforms(),Sn=it.uniforms;if(_e.useProgram(qn.program)&&(ms=!0,tn=!0,mn=!0),le.id!==b&&(b=le.id,tn=!0),ms||M!==w){_e.buffers.depth.getReversed()?(re.copy(w.projectionMatrix),Zf(re),Jf(re),Ot.setValue(z,"projectionMatrix",re)):Ot.setValue(z,"projectionMatrix",w.projectionMatrix),Ot.setValue(z,"viewMatrix",w.matrixWorldInverse);let Nn=Ot.map.cameraPosition;Nn!==void 0&&Nn.setValue(z,Ae.setFromMatrixPosition(w.matrixWorld)),xe.logarithmicDepthBuffer&&Ot.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Ot.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,tn=!0,mn=!0)}if(ie.isSkinnedMesh){Ot.setOptional(z,ie,"bindMatrix"),Ot.setOptional(z,ie,"bindMatrixInverse");let Wt=ie.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Ot.setValue(z,"boneTexture",Wt.boneTexture,D))}ie.isBatchedMesh&&(Ot.setOptional(z,ie,"batchingTexture"),Ot.setValue(z,"batchingTexture",ie._matricesTexture,D),Ot.setOptional(z,ie,"batchingIdTexture"),Ot.setValue(z,"batchingIdTexture",ie._indirectTexture,D),Ot.setOptional(z,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Ot.setValue(z,"batchingColorTexture",ie._colorsTexture,D));let On=ae.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&Q.update(ie,ae,qn),(tn||it.receiveShadow!==ie.receiveShadow)&&(it.receiveShadow=ie.receiveShadow,Ot.setValue(z,"receiveShadow",ie.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Sn.envMap.value=qe,Sn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&se.environment!==null&&(Sn.envMapIntensity.value=se.environmentIntensity),tn&&(Ot.setValue(z,"toneMappingExposure",_.toneMappingExposure),it.needsLights&&Yc(Sn,mn),ye&&le.fog===!0&&Pe.refreshFogUniforms(Sn,ye),Pe.refreshMaterialUniforms(Sn,le,U,q,h.state.transmissionRenderTarget[w.id]),jr.upload(z,Jt(it),Sn,D)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(jr.upload(z,Jt(it),Sn,D),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Ot.setValue(z,"center",ie.center),Ot.setValue(z,"modelViewMatrix",ie.modelViewMatrix),Ot.setValue(z,"normalMatrix",ie.normalMatrix),Ot.setValue(z,"modelMatrix",ie.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let Wt=le.uniformsGroups;for(let Nn=0,Us=Wt.length;Nn<Us;Nn++){let Yn=Wt[Nn];R.update(Yn,qn),R.bind(Yn,qn)}}return qn}function Yc(w,se){w.ambientLightColor.needsUpdate=se,w.lightProbe.needsUpdate=se,w.directionalLights.needsUpdate=se,w.directionalLightShadows.needsUpdate=se,w.pointLights.needsUpdate=se,w.pointLightShadows.needsUpdate=se,w.spotLights.needsUpdate=se,w.spotLightShadows.needsUpdate=se,w.rectAreaLights.needsUpdate=se,w.hemisphereLights.needsUpdate=se}function Zc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,se,ae){Re.get(w.texture).__webglTexture=se,Re.get(w.depthTexture).__webglTexture=ae;let le=Re.get(w);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,se){let ae=Re.get(w);ae.__webglFramebuffer=se,ae.__useDefaultFramebuffer=se===void 0};let fa=z.createFramebuffer();this.setRenderTarget=function(w,se=0,ae=0){P=w,A=se,k=ae;let le=!0,ie=null,ye=!1,Ue=!1;if(w){let qe=Re.get(w);if(qe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(z.FRAMEBUFFER,null),le=!1;else if(qe.__webglFramebuffer===void 0)D.setupRenderTarget(w);else if(qe.__hasExternalTextures)D.rebindTextures(w,Re.get(w.texture).__webglTexture,Re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qe=w.depthTexture;if(qe.__boundDepthTexture!==Qe){if(Qe!==null&&Re.has(Qe)&&(w.width!==Qe.image.width||w.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(w)}}let at=w.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ue=!0);let lt=Re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(lt[se])?ie=lt[se][ae]:ie=lt[se],ye=!0):w.samples>0&&D.useMultisampledRTT(w)===!1?ie=Re.get(w).__webglMultisampledFramebuffer:Array.isArray(lt)?ie=lt[ae]:ie=lt,N.copy(w.viewport),W.copy(w.scissor),H=w.scissorTest}else N.copy(te).multiplyScalar(U).floor(),W.copy(pe).multiplyScalar(U).floor(),H=Oe;if(ae!==0&&(ie=fa),_e.bindFramebuffer(z.FRAMEBUFFER,ie)&&le&&_e.drawBuffers(w,ie),_e.viewport(N),_e.scissor(W),_e.setScissorTest(H),ye){let qe=Re.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+se,qe.__webglTexture,ae)}else if(Ue){let qe=Re.get(w.texture),at=se;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,qe.__webglTexture,ae,at)}else if(w!==null&&ae!==0){let qe=Re.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qe.__webglTexture,ae)}b=-1},this.readRenderTargetPixels=function(w,se,ae,le,ie,ye,Ue){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(We=We[Ue]),We){_e.bindFramebuffer(z.FRAMEBUFFER,We);try{let qe=w.texture,at=qe.format,lt=qe.type;if(!xe.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=w.width-le&&ae>=0&&ae<=w.height-ie&&z.readPixels(se,ae,le,ie,O.convert(at),O.convert(lt),ye)}finally{let qe=P!==null?Re.get(P).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(w,se,ae,le,ie,ye,Ue){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(We=We[Ue]),We){let qe=w.texture,at=qe.format,lt=qe.type;if(!xe.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=w.width-le&&ae>=0&&ae<=w.height-ie){_e.bindFramebuffer(z.FRAMEBUFFER,We);let Qe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Qe),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(se,ae,le,ie,O.convert(at),O.convert(lt),0);let nt=P!==null?Re.get(P).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,nt);let Pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Yf(z,Pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Qe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.deleteBuffer(Qe),z.deleteSync(Pt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,se=null,ae=0){w.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,w=arguments[1]);let le=Math.pow(2,-ae),ie=Math.floor(w.image.width*le),ye=Math.floor(w.image.height*le),Ue=se!==null?se.x:0,We=se!==null?se.y:0;D.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,Ue,We,ie,ye),_e.unbindTexture()};let Jc=z.createFramebuffer(),ln=z.createFramebuffer();this.copyTextureToTexture=function(w,se,ae=null,le=null,ie=0,ye=null){w.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,w=arguments[1],se=arguments[2],ye=arguments[3]||0,ae=null),ye===null&&(ie!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=ie,ie=0):ye=0);let Ue,We,qe,at,lt,Qe,nt,Pt,Ht,Yt=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(ae!==null)Ue=ae.max.x-ae.min.x,We=ae.max.y-ae.min.y,qe=ae.isBox3?ae.max.z-ae.min.z:1,at=ae.min.x,lt=ae.min.y,Qe=ae.isBox3?ae.min.z:0;else{let On=Math.pow(2,-ie);Ue=Math.floor(Yt.width*On),We=Math.floor(Yt.height*On),w.isDataArrayTexture?qe=Yt.depth:w.isData3DTexture?qe=Math.floor(Yt.depth*On):qe=1,at=0,lt=0,Qe=0}le!==null?(nt=le.x,Pt=le.y,Ht=le.z):(nt=0,Pt=0,Ht=0);let St=O.convert(se.format),it=O.convert(se.type),en;se.isData3DTexture?(D.setTexture3D(se,0),en=z.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(D.setTexture2DArray(se,0),en=z.TEXTURE_2D_ARRAY):(D.setTexture2D(se,0),en=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,se.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,se.unpackAlignment);let Tt=z.getParameter(z.UNPACK_ROW_LENGTH),qn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ms=z.getParameter(z.UNPACK_SKIP_PIXELS),tn=z.getParameter(z.UNPACK_SKIP_ROWS),mn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Yt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Yt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,at),z.pixelStorei(z.UNPACK_SKIP_ROWS,lt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Qe);let Ot=w.isDataArrayTexture||w.isData3DTexture,Sn=se.isDataArrayTexture||se.isData3DTexture;if(w.isDepthTexture){let On=Re.get(w),Wt=Re.get(se),Nn=Re.get(On.__renderTarget),Us=Re.get(Wt.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Nn.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,Us.__webglFramebuffer);for(let Yn=0;Yn<qe;Yn++)Ot&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Re.get(w).__webglTexture,ie,Qe+Yn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Re.get(se).__webglTexture,ye,Ht+Yn)),z.blitFramebuffer(at,lt,Ue,We,nt,Pt,Ue,We,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ie!==0||w.isRenderTargetTexture||Re.has(w)){let On=Re.get(w),Wt=Re.get(se);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Jc),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,ln);for(let Nn=0;Nn<qe;Nn++)Ot?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,On.__webglTexture,ie,Qe+Nn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,On.__webglTexture,ie),Sn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.__webglTexture,ye,Ht+Nn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wt.__webglTexture,ye),ie!==0?z.blitFramebuffer(at,lt,Ue,We,nt,Pt,Ue,We,z.COLOR_BUFFER_BIT,z.NEAREST):Sn?z.copyTexSubImage3D(en,ye,nt,Pt,Ht+Nn,at,lt,Ue,We):z.copyTexSubImage2D(en,ye,nt,Pt,at,lt,Ue,We);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Sn?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(en,ye,nt,Pt,Ht,Ue,We,qe,St,it,Yt.data):se.isCompressedArrayTexture?z.compressedTexSubImage3D(en,ye,nt,Pt,Ht,Ue,We,qe,St,Yt.data):z.texSubImage3D(en,ye,nt,Pt,Ht,Ue,We,qe,St,it,Yt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,nt,Pt,Ue,We,St,it,Yt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,nt,Pt,Yt.width,Yt.height,St,Yt.data):z.texSubImage2D(z.TEXTURE_2D,ye,nt,Pt,Ue,We,St,it,Yt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Tt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,qn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ms),z.pixelStorei(z.UNPACK_SKIP_ROWS,tn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,mn),ye===0&&se.generateMipmaps&&z.generateMipmap(en),_e.unbindTexture()},this.copyTextureToTexture3D=function(w,se,ae=null,le=null,ie=0){return w.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,w=arguments[2],se=arguments[3],ie=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,se,ae,le,ie)},this.initRenderTarget=function(w){Re.get(w).__webglFramebuffer===void 0&&D.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?D.setTextureCube(w,0):w.isData3DTexture?D.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?D.setTexture2DArray(w,0):D.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){A=0,k=0,P=null,_e.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};function Ac(){let n=document.createElement("canvas");n.width=128,n.height=64;let e=n.getContext("2d"),t=e.createImageData(n.width,n.height),i=12719;for(let r=0;r<n.height;r++)for(let o=0;o<n.width;o++){i=Math.imul(i,1664525)+1013904223>>>0;let c=202+(Math.sin(r*.97+o*.035)*16+Math.sin(r*2.7+o*.012)*12)+i%19-9,l=(r*n.width+o)*4;t.data.set([c,c,c,255],l)}e.putImageData(t,0,0);let s=new jt(n);return s.colorSpace=Qn,s.anisotropy=4,s}function Ip(n,e,t,i){let s=n.extensions.has("EXT_color_buffer_float"),r=new Gr(128,{type:s?Ui:Gn,generateMipmaps:!1,minFilter:Mn,magFilter:Mn}),o=new Vr(.055,24,r),a=new Qr(n),c=i.visible,l=n.shadowMap.needsUpdate;try{return t.updateWorldMatrix(!0,!1),o.position.copy(t.localToWorld(new L(0,0,.32))),i.visible=!1,n.shadowMap.needsUpdate=!1,o.update(n,e),a.fromCubemap(r.texture)}finally{i.visible=c,n.shadowMap.needsUpdate=l,a.dispose(),r.dispose()}}function us(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Et,l=0;for(let u=0;u<n.length;++u){let d=n[u],m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let m=0;m<n.length;++m){let f=n[m].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=n[m].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Lp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let m=0;m<d;++m){let f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][m]);let g=Lp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Lp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new $t(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let m=0,f=u.count;m<f;m++)for(let g=0;g<t;g++){let v=u.getComponent(m,g);a.setComponent(m+d,g,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var o_=n=>new Je(n);function Qt(n,e=.68,t=0,i={}){return new Rt({color:n,roughness:e,metalness:t,...i})}function a_(n,e,t){let i=document.createElement("canvas");i.width=256,i.height=512;let s=i.getContext("2d"),r={x:30487},o=()=>(r.x=Math.imul(r.x,1664525)+1013904223>>>0)/4294967296;if(s.fillStyle=n,s.fillRect(0,0,i.width,i.height),t==="fur"||t==="coat"){if(t==="coat"){let c=s.createLinearGradient(0,0,256,0);c.addColorStop(0,"#00000000"),c.addColorStop(.08,"#592c2230"),c.addColorStop(.25,"#4e2b2073"),c.addColorStop(.4,"#592c2230"),c.addColorStop(.52,"#00000000"),c.addColorStop(.78,"#f3d9ae38"),c.addColorStop(1,"#00000000"),s.fillStyle=c,s.fillRect(0,0,256,512)}for(let c=0;c<11500;c++){let l=o()*256,u=o()*512,d=3+o()*16;s.strokeStyle=c%4?e:"#ffdfb378",s.globalAlpha=.08+o()*.18,s.lineWidth=.25+o()*1.04,s.beginPath(),s.moveTo(l,u),s.quadraticCurveTo(l-.6,u+3,l+(o()-.52)*3,u+d),s.stroke()}}else for(let c=0;c<9500;c++){s.globalAlpha=.06+o()*.17,s.fillStyle=c%3?e:"#fff1d2";let l=o()*256,u=o()*512;s.fillRect(l,u,.5+o()*(t==="brass"?6.5:2.2),.5+o()*1.6)}let a=new jt(i);return a.colorSpace=_t,a.anisotropy=4,a}function l_(n){let e=(d,m,f)=>n?a_(d,m,f):null,t=e("#b98958","#4d301d","fur"),i=e("#af784b","#4d301d","coat"),s=e("#8b5938","#4b2c1f","fur"),r=e("#ded0b3","#795246","fur"),o=e("#e9b65b","#6f3a20","brass"),a=e("#b53e35","#6b271f","grain"),c=e("#a33833","#4b2020","grain"),l=e("#82322d","#391916","grain"),u=(d,m,f,g=0,v={})=>Qt(m?"#fff5ed":d,f,g,{...v,...m?{map:m}:{}});return{fur:u("#a6744b",t,.88),coat:u("#a6744b",i,.88),back:u("#92603c",s,.88),cream:u("#d6c6a9",r,.9),tip:Qt("#cb9e71",.76),antler:Qt("#856145",.7),hoof:Qt("#383034",.62),nose:Qt("#25181a",.43),socket:Qt("#56371e",.86),iris:Qt("#995822",.38),eye:new qo({color:"#1e1110",roughness:.14,clearcoat:1,clearcoatRoughness:.1}),catch:Qt("#fff3cf",.35,0,{emissive:"#ffe4b2",emissiveIntensity:.31}),inner:Qt("#a26354",.81),gold:u("#d39c48",o,.29,.45,{emissive:"#a75917",emissiveIntensity:.09}),patina:Qt("#815521",.52,.4),red:u("#ab322b",a,.43,.09),strap:u("#a03129",c,.55,.06),seat:u("#8c332b",l,.69),piping:Qt("#dc6e52",.57),wood:Qt("#6d3925",.69),green:Qt("#284e34",.84),pine:Qt("#426047",.89),paper:Qt("#e7c984",.75),parcelR:Qt("#a92d35",.66),parcelG:Qt("#435a3b",.72),parcelC:Qt("#bb813d",.65),berry:Qt("#a91d2b",.37),flame:Qt("#ffe1a0",.38,0,{emissive:"#ffb848",emissiveIntensity:2.04}),snow:Qt("#dde6eb",.94)}}function Fh(){let n=new Map,e=new At,t=(u,d,m=[0,0,0],f=[0,0,0])=>{let g=u.index?u.toNonIndexed():u;e.position.set(...m),e.rotation.set(...f),e.updateMatrix(),g.applyMatrix4(e.matrix),n.has(d)||n.set(d,[]),n.get(d).push(g)},i=(u,d,m,f=[0,0,0],g=12,v=8)=>t(new _n(1,g,v).scale(...d),m,u,f),s=(u,d,m,f)=>t(new Ct(...d),m,u,f),r=(u,d,m,f,g,v=10,p)=>t(new Vt(d,m,f,v),g,u,p);function o(u,d,m=8,f=u.length*2){let g=new Vn(u.map(([_,I,A])=>new L(_,I,A)),!1,"centripetal"),v=g.computeFrenetFrames(f,!1),p=[],h=[],x=[];for(let _=0;_<=f;_++){let I=_/f,A=I*(u.length-1),k=Math.min(u.length-2,Math.floor(A)),P=u[k],b=u[k+1],M=g.getPoint(I),N=Ps.lerp(P[3],b[3],A-k),W=Ps.lerp(P[4]??1,b[4]??1,A-k);for(let H=0;H<=m;H++){let E=H/m*Math.PI*2,B=M.clone().addScaledVector(v.normals[_],Math.cos(E)*N).addScaledVector(v.binormals[_],Math.sin(E)*N*W);if(p.push(B.x,B.y,B.z),h.push(H/m,I),_&&H){let V=_*(m+1)+H,q=V-(m+1);x.push(q-1,q,V-1,q,V,V-1)}}}let y=new Et;y.setAttribute("position",new st(p,3)),y.setAttribute("uv",new st(h,2)),y.setIndex(x),y.computeVertexNormals(),t(y,d)}let a=(u,d,m,f=u.length*3,g=5)=>o(u.map(v=>[...v,d]),m,g,f),c=(u,d,m,f,g=[0,0,0])=>t(new ai(d,m,6,18),f,u,g);function l(u,d=null){for(let[m,f]of n){let g=us(f,!1);if(!g)throw Error("Impossibile unire il materiale della slitta");let v=d?new xi(g,m,d.length):new je(g,m);d&&d.forEach((p,h)=>{v.setMatrixAt(h,p.matrix),v.setColorAt(h,p.color)}),v.castShadow=!m.emissiveIntensity||m.emissive.getHex()===0||m.emissiveIntensity<1,v.receiveShadow=!0,u.add(v)}n.clear()}return{add:t,ell:i,box:s,cyl:r,branch:o,cord:a,hoop:c,finishTo:l}}function c_(){let n=[[-.756,1.121,.006,.008],[-.69,1.1,.196,.24],[-.56,1.1,.275,.32],[-.38,1.109,.276,.313],[-.13,1.138,.274,.267],[.11,1.145,.306,.287],[.29,1.155,.296,.336],[.45,1.158,.236,.287],[.56,1.2,.135,.194],[.62,1.25,.006,.013]],e=new Vn(n.map(([l,u,d,m])=>new L(l,u,d)),!1,"centripetal"),t=new Vn(n.map(([l,u,d,m])=>new L(l,u,m)),!1,"centripetal"),i=[],s=[],r=[],o=23,a=20;for(let l=0;l<=o;l++){let u=l/o,d=e.getPoint(u),m=t.getPoint(u).z;for(let f=0;f<=a;f++){let g=f/a,v=g*2*Math.PI;if(i.push(d.z*Math.cos(v),d.y+m*Math.sin(v),d.x),s.push(g,u),f&&l){let p=l*(a+1)+f,h=p-a-1;r.push(h-1,h,p-1,h,p,p-1)}}}let c=new Et;return c.setAttribute("position",new st(i,3)),c.setAttribute("uv",new st(s,2)),c.setIndex(r),c.computeVertexNormals(),c}function u_(n){let e=Fh(),{branch:t,cord:i,ell:s,box:r,hoop:o,cyl:a}=e;e.add(c_(),n.coat),t([[0,1.02,.37,.09],[0,1.24,.42,.265],[0,1.49,.52,.205],[0,1.7,.57,.147],[0,1.84,.62,.126],[0,1.91,.65,.025]],n.fur,14,17),s([0,1.375,.626],[.217,.439,.132],n.cream,[-.26,0,0],14,11);for(let c=-3;c<=3;c++){let l=c*.037,u=1.255+.025*Math.abs(c);t([[l,u+.22,.716,.03],[l*1.03,u+.093,.741,.034],[l*.95,u-.02,.71,.021],[l*.65,u-.11,.653,.003]],n.cream,5,6)}s([0,1.865,.65],[.182,.203,.232],n.fur,[.05,0,0],15,10),s([0,1.793,.82],[.148,.108,.216],n.cream,[-.1,0,0],14,8),s([0,1.804,.909],[.128,.08,.147],n.fur,[.18,0,0]),s([0,1.815,1.006],[.096,.054,.062],n.nose,[.17,0,0]),i([[-.074,1.76,.956],[0,1.752,.997],[.074,1.76,.956]],.007,n.socket,9),s([0,1.12,-.743],[.104,.108,.24],n.back,[-.81,0,0]),s([0,1.042,-.765],[.09,.072,.149],n.cream,[-.65,0,0]);for(let c of[-1,1]){let l=.37+c*.04,u=-.44-c*.085;t([[c*.155,1.142,l,.029],[c*.174,.979,l,.121],[c*.172,.73,l+.036,.076],[c*.155,.5,l-.02,.056],[c*.164,.25,l-.041,.043],[c*.175,.1,l+.014,.049]],n.fur,8,13),t([[c*.174,.12,l+.015,.056],[c*.17,.21,l-.035,.05],[c*.165,.29,l-.043,.039]],n.cream,8,7),t([[c*.18,1.19,u+.06,.043],[c*.173,1.014,u,.14],[c*.178,.74,u+.128,.117],[c*.198,.54,u-.071,.062],[c*.2,.4,u-.203,.051],[c*.196,.23,u-.193,.04],[c*.186,.11,u-.137,.057]],n.fur,8,14),t([[c*.186,.11,u-.14,.063],[c*.195,.21,u-.171,.047],[c*.198,.29,u-.203,.037]],n.cream,8,7);for(let f of[l+.03,u-.121])s([c*.176-.03,.073,f],[.033,.073,.082],n.hoof,[.1,0,0],8,5),s([c*.176+.029,.073,f],[.033,.073,.082],n.hoof,[.1,0,0],8,5);s([c*.233,1.954,.621],[.146,.053,.085],n.fur,[.12,0,c*.44],12,7),s([c*.244,1.96,.663],[.108,.039,.037],n.inner,[.12,0,c*.44],10,6),s([c*.144,1.885,.785],[.06,.064,.061],n.socket),s([c*.167,1.887,.796],[.038,.052,.049],n.iris),s([c*.186,1.894,.806],[.024,.037,.033],n.eye),s([c*.198,1.912,.823],[.006,.01,.008],n.catch,[0,0,0],6,4);let d=f=>f.map(([g,v,p,h])=>[g*c,v,p,h]);t(d([[.115,1.996,.577,.046],[.185,2.13,.53,.051],[.313,2.26,.482,.043],[.472,2.33,.429,.04],[.615,2.42,.373,.031],[.69,2.57,.344,.024],[.71,2.7,.303,.009],[.68,2.77,.27,.0015]]),n.antler,8,16);for(let f of[[[.224,2.175,.52,.032],[.207,2.26,.57,.026],[.15,2.38,.67,.019],[.135,2.53,.653,.009],[.157,2.57,.644,.0015]],[[.366,2.286,.462,.035],[.356,2.45,.49,.029],[.392,2.56,.459,.021],[.383,2.73,.416,.012],[.349,2.79,.396,.002]],[[.51,2.35,.416,.034],[.53,2.49,.402,.026],[.524,2.63,.37,.014],[.55,2.7,.354,.002]],[[.628,2.435,.369,.025],[.736,2.52,.367,.017],[.788,2.63,.338,.008],[.79,2.68,.321,.002]],[[.155,2.49,.657,.01],[.073,2.515,.693,.009],[.045,2.56,.695,.002]],[[.39,2.562,.46,.017],[.449,2.65,.477,.011],[.457,2.72,.47,.002]]])t(d(f),n.antler,6,f.length+2);i([[c*.116,1.81,.949],[c*.162,1.81,.855],[c*.193,1.894,.742],[c*.124,2.013,.65]],.016,n.strap,12),i([[c*.145,1.81,.872],[c*.179,1.76,.82],[c*.161,1.72,.701],[c*.122,1.77,.589]],.014,n.strap,12),o([c*.178,1.795,.858],.03,.006,n.gold,[0,Math.PI*.37,0]);let m=[[c*.09,1.01,.7],[c*.171,1.11,.729],[c*.236,1.258,.648],[c*.245,1.4,.532],[c*.134,1.485,.385],[0,1.488,.322]];t(m.map(f=>[...f,.029,.83]),n.strap,6,14),i([[c*.27,1.225,.396],[c*.328,1.142,.12],[c*.323,1.102,-.219],[c*.29,1.075,-.488],[c*.183,1.079,-.64]],.023,n.strap,13),i([[c*.01,1.465,-.24],[c*.2,1.393,-.24],[c*.315,1.188,-.23],[c*.28,.974,-.237],[c*.19,.865,-.233],[0,.855,-.231]],.025,n.strap,13),o([c*.323,1.119,-.23],.047,.008,n.gold,[0,Math.PI*.5,0]),s([c*.311,1.27,.376],[.016,.053,.054],n.patina,[0,0,0],9,6),o([c*.329,1.27,.376],.05,.007,n.gold,[0,Math.PI*.5,0]);for(let f=0;f<4;f++){let[g,v,p]=m[f];s([g+c*.014,v+.003,p+.022],[.019,.019,.016],n.gold,[0,0,0],6,4)}}return i([[-.128,2.001,.64],[0,2.041,.665],[.128,2.001,.64]],.014,n.strap),i([[-.09,1.081,.709],[0,1.04,.73],[.09,1.081,.709]],.018,n.strap),s([0,1.026,.76],[.054,.058,.036],n.patina),s([0,.97,.775],[.058,.064,.054],n.gold,[0,0,0],10,7),i([[-.035,.959,.818],[0,.951,.83],[.035,.959,.818]],.004,n.socket),e}function h_(n){let e=Fh(),{add:t,branch:i,cord:s,ell:r,box:o,hoop:a,cyl:c}=e,l=new qt;l.moveTo(-1.43,.57),l.bezierCurveTo(-1.6,.64,-1.62,1.27,-1.71,1.32),l.bezierCurveTo(-1.49,1.53,-1.02,1.52,-.8,1.31),l.bezierCurveTo(-.6,1.1,-.61,.71,-.19,.67),l.bezierCurveTo(.12,.637,.6,.66,.85,.77),l.bezierCurveTo(1.02,.87,.94,1.08,1.03,1.22),l.bezierCurveTo(1.14,1.41,1.5,1.36,1.54,1.16),l.bezierCurveTo(1.53,.91,1.25,1.04,1.29,1.19),l.bezierCurveTo(1.38,1.19,1.39,1.18,1.38,1.16),l.bezierCurveTo(1.41,.84,1.31,.61,1.24,.53),l.bezierCurveTo(.95,.33,.23,.36,-.43,.37),l.bezierCurveTo(-.98,.37,-1.28,.405,-1.43,.57),l.closePath();let u=new hn(l,{depth:.052,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:1,curveSegments:9}),d=l.getPoints(8).map(g=>[g.x,g.y]),m=(g,v,p,h)=>{for(let x=0;x<6;x++){let y=x/6*Math.PI*2,_=Math.cos(y),I=Math.sin(y),A=v+I*h,k=p+_*h,P=g*.743;s([[P,p,v],[P,k,A]],.009,n.gold,1,5);for(let b of[-1,1]){let M=y+b*.66;s([[P,p+_*h*.62,v+I*h*.62],[P,p+_*h*.62-Math.cos(M)*h*.28,v+I*h*.62-Math.sin(M)*h*.28]],.007,n.gold,1,5)}}};for(let g of[-1,1]){let v=g*.69;t(u.clone().rotateY(-Math.PI/2),n.red,[v+.032,0,0]),s(d.map(([x,y])=>[g*.731,y,x]),.027,n.gold,98,6);let p=d.map(([x,y])=>[g*.735,(y-.76)*.92+.76,x*.954]);s(p,.009,n.patina,92,5);let h=[[v,.165,-1.65,.023],[v,.104,-1.77,.042],[v,.05,-1.66,.056],[v,.045,-1.35,.06],[v,.047,-.75,.06],[v,.045,0,.059],[v,.049,.79,.063],[v,.075,1.4,.064],[v,.218,1.64,.062],[v,.466,1.69,.06],[v,.675,1.61,.056],[v,.822,1.43,.046],[v,1.025,1.4,.042],[v,1.196,1.41,.038],[v,1.243,1.3,.036],[v,1.207,1.22,.033],[v,1.138,1.23,.022]];i(h,n.gold,9,49),s(h.slice(1,11).map(([x,y,_])=>[x+g*.026,y-.026,_]),.014,n.patina,24,5);for(let x of[-1.12,-.42,.47,1.02])i([[v,.072,x-.18,.031],[v,.2,x-.09,.055],[v,.4,x+.1,.044],[v,.55,x+.12,.028]],n.gold,8,10);for(let x of[.48,.54])s([[g*.747,x-.018,.92],[g*.748,x,0],[g*.748,x+.015,-1.26]],.01,n.gold,13,5);m(g,-1.1,.99,.237),m(g,.978,.815,.117);for(let x=0;x<9;x++){let y=-.7+x*.18;r([g*.749,.505,y],[.013,.017,.017],n.gold,[0,0,0],6,4)}for(let x=0;x<15;x++){let y=-1.52+x*.046;x%5!==1&&r([g*.7,1.466-(x/15)**2*.122,y],[.038,.021+x%4*.005,.047],n.snow,[0,0,0],7,5)}for(let x of[1.32,-1.52]){let y=x>0?1.14:1.43,_=g*.78;s([[v,y-.25,x],[_,y-.04,x],[_,y+.14,x]],.022,n.patina),c([_,y+.12,x],.081,.072,.034,n.gold,6),c([_,y+.213,x],.113,.079,.157,n.flame,6),c([_,y+.31,x],.048,.126,.069,n.patina,6),r([_,y+.371,x],[.041,.047,.041],n.gold,[0,0,0],9,6);for(let I=0;I<6;I++){let A=I*Math.PI/3,k=Math.sin(A),P=Math.cos(A);s([[_+k*.078,y+.132,x+P*.078],[_+k*.113,y+.287,x+P*.113]],.01,n.patina,1,5)}}}o([0,.407,-.036],[1.33,.12,2.72],n.wood);for(let g=-3;g<=3;g++)o([g*.18,.498,.34],[.17,.029,1.77],n.wood);for(let g of[-1.373,1.211]){o([0,.683,g],[1.331,.405,.092],n.red,[g<0?-.21:.18,0,0]),s([[-.64,.83,g],[0,.86,g+(g>0?.043:-.04)],[.64,.83,g]],.026,n.gold,16,6);for(let v=0;v<24;v++){let p=v/24*Math.PI*2,h=.225,x=Math.cos(p)*h,y=.697+Math.sin(p)*h,_=g+(g<0?-.07:.066);r([x,y,_],[.059,.063,.029],v%3?n.green:n.pine,[0,0,p],8,5),v%4===0&&r([x,y+.01,_+(g<0?-.034:.034)],[.024,.022,.021],n.berry,[0,0,0],7,5)}for(let v of[-1,1])r([v*.079,.922,g+(g<0?-.088:.092)],[.08,.046,.023],n.parcelR,[0,0,v*.32],9,6)}r([0,.599,-.461],[.612,.142,.535],n.seat,[.035,0,0],22,11),r([0,1.031,-.918],[.606,.399,.153],n.seat,[-.23,0,0],21,13);for(let g=0;g<4;g++)for(let v=-3;v<=3;v++){let p=v*.159+(g%2?.054:0),h=.785+g*.15;if(Math.abs(p)>.54||g===3&&Math.abs(p)>.5)continue;let x=-.82-(h-1)*.2-(Math.abs(p)*.2)**2;r([p,h,x],[.105,.091,.052],n.seat,[-.14,0,.58],8,6),r([p-.056,h-.049,x+.036],[.014,.016,.011],n.piping,[0,0,0],7,5)}s([[-.59,.66,-.83],[-.61,.93,-.9],[-.59,1.21,-.978],[-.39,1.416,-1.01],[0,1.453,-1.03],[.39,1.416,-1.01],[.59,1.21,-.978],[.61,.93,-.9],[.59,.66,-.83]],.018,n.piping,33,6);let f=[[-.42,.985,-1.19,.31,.35,.3,.15,n.parcelR],[.24,1.05,-1.23,.42,.48,.32,-.13,n.parcelG],[-.04,.91,-1.33,.31,.28,.33,.22,n.parcelC],[.46,1.29,-1.203,.26,.23,.3,.36,n.parcelR],[-.33,1.29,-1.29,.34,.23,.28,-.38,n.parcelG],[.067,1.29,-1.45,.33,.22,.27,.15,n.parcelC]];for(let[g,v,p,h,x,y,_,I]of f){let A=Math.cos(_),k=Math.sin(_),P=(M,N,W)=>[g+M*A+W*k,v+N,p-M*k+W*A],b=[0,_,0];o([g,v,p],[h,x,y],I,b),o(P(0,x*.5+.002,0),[h+.01,.009,y*.17],n.paper,b),o(P(0,x*.5+.006,0),[h*.14,.009,y+.012],n.paper,b);for(let M of[-1,1])o(P(0,0,M*y*.503),[h*.14,x+.004,.007],n.paper,b),o(P(M*h*.503,0,0),[.007,x+.004,y*.17],n.paper,b),a(P(M*.046,x*.5+.04,0),.044,.009,n.berry,[0,_,M*.38])}r([-.17,1.455,-1.39],[.118,.16,.093],n.parcelC),r([-.17,1.627,-1.36],[.12,.1,.084],n.parcelC);for(let g of[-.26,-.084])r([g,1.7,-1.37],[.05,.051,.035],n.parcelC),r([g,1.696,-1.34],[.028,.028,.013],n.paper),r([-.17+(g+.17)*.53,1.647,-1.288],[.013,.015,.009],n.eye,[0,0,0],7,5);return r([-.17,1.607,-1.285],[.046,.028,.029],n.paper),r([-.17,1.611,-1.256],[.016,.009,.009],n.nose,[0,0,0],7,5),e}function d_(n,e){let t=[],i=new At;for(let a of e){for(let l of[-.184,.184])for(let u of[-.59,.41])t.push([new L(l,0,u).applyMatrix4(a.matrix),.29,.35,.32]);let c=new L(0,0,0).applyMatrix4(a.matrix);t.push([c,1.04,1.65,.145])}for(let a of[-1,1])t.push([new L(a*.69,0,-.045),.28,3.54,.34]);let s=new Kt({transparent:!0,depthWrite:!1,vertexShader:`
 varying vec2 p;varying float shade;
 attribute float opacityPart;
 void main(){p=uv;shade=opacityPart;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 p;varying float shade;
 void main(){
  vec2 q=(p-.5)*2.;float a=(1.-smoothstep(.06,1.,dot(q,q)))*shade;
  gl_FragColor=vec4(.047,.063,.098,a);
 }
 `}),r=new bt(1,1);r.setAttribute("opacityPart",new Pn(new Float32Array(t.map(a=>a[3])),1));let o=new xi(r,s,t.length);t.forEach(([a,c,l],u)=>{i.position.set(a.x,u<40?-.024:.018,a.z),i.rotation.set(-Math.PI/2,0,0),i.scale.set(c,l,1),i.updateMatrix(),o.setMatrixAt(u,i.matrix)}),o.name="Ombre di contatto degli zoccoli e dei pattini",o.renderOrder=2,n.add(o)}function Dp(n){return{target:[7.85,1.47,6.7],yaw:-.34,pitch:n?.17:.2,distance:n?21:12.3}}function Up(n,{textures:e=!0}={}){let t=new pt;t.name="Tiro di Babbo Natale",t.position.set(3.9,-.028,3.86),t.rotation.y=.99,n.add(t);let i=l_(e),s=new pt;s.name="Slitta di Babbo Natale",t.add(s),h_(i).finishTo(s);let r=[],o=Fh();for(let c=0;c<4;c++)for(let l of[-1,1]){let u=c*2+(l>0?1:0),d=l*.72,m=2.92+c*2.08+(l<0?.035:-.045),f=new At;f.position.set(d,0,m),f.rotation.y=.055*Math.sin(u*1.92);let g=[1,.95,.99,.96,.96,.92,.99,.965][u];f.scale.setScalar(g),f.updateMatrix(),r.push({matrix:f.matrix.clone(),color:o_(["#ffffff","#ede2da","#fae8d5","#e2dfd4","#fff0e3","#e5dbd2","#fff7ef","#eadbc8"][u])})}let a=new pt;a.name="Otto renne in quattro coppie",t.add(a),u_(i).finishTo(a,r);for(let c of[-1,1])for(let l=0;l<4;l++){let u=2.92+l*2.08,d=l?u-2.08+.39:1.23;o.cord([[c*(l?.78:.49),l?1.22:.97,d],[c*1.04,l?1.025:.82,(d+u-.43)/2],[c*1,1.115,u-.46]],.022,i.strap,13,6),o.cord([[c*(l?.8:.55),l?1.3:1.09,d],[c*1.05,l?1.11:.93,(d+u-.47)/2],[c*1.01,1.165,u-.43]],.009,i.patina,12,5)}return o.finishTo(t),e&&d_(t,r),t.userData.reindeer=8,t}var f_={legno:[.026,1],pietra:[.065,1],mattone:[.043,1],ardesia:[.032,1],neve:[.018,1],smalto:[.013,1]},Bh=new WeakMap;function hs(n){if(Bh.has(n))return Bh.get(n);let e=new _i,t=new Map,i=new Map,s=(r,o=1,a=o)=>{let c=[r,o,a].join(":");if(t.has(c))return t.get(c);let l=(g,v)=>{let p=r+g;if(!i.has(p)){let x=e.load(n("materiali/"+p+".webp"));x.colorSpace=v?_t:Qn,x.anisotropy=v?4:2,x.wrapS=x.wrapT=ii,i.set(p,x)}let h=i.get(p).clone();return h.repeat.set(o,a),h},u=l("-superficie",!1),[d,m]=f_[r],f={map:l("",!0),bumpMap:u,bumpScale:d,roughnessMap:u,roughness:m};return t.set(c,f),f};return Bh.set(n,s),s}function Np(n,e=t=>t){let t=new pt;t.name="Botteghe e vicoli",t.userData.focusVolumes=[],t.userData.alleyWalls=[],t.rotation.y=-Math.PI*.25,n.add(t),n.background=new Je("#172d42"),n.fog=new Zs("#23364c",.031);let i=34145,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function r(E){let B=document.createElement("canvas");B.width=B.height=256,E(B.getContext("2d"));let V=new jt(B);return V.colorSpace=_t,V.wrapS=V.wrapT=ii,V.anisotropy=4,V}let o=hs(e),a=o("mattone",1.55,1.48),c=(E,B={})=>new Rt({color:E,roughness:.89,...B}),l={brick:[c("#b7a09c",{...a}),c("#926871",{...a}),c("#b39e9c",{...a}),c("#928ca1",{...a})],snow:c("#d4e5f6",{...o("neve",12,12)}),road:c("#a1a1aa",{...o("pietra",5,32),metalness:.06}),walkway:c("#aeb6c1",{...o("pietra",2.2,32)}),trim:c("#4d5364"),metal:c("#263640",{roughness:.53,metalness:.22}),wood:c("#829388",{...o("legno",1.2,1.2)}),roof:c("#5e6f84",{...o("ardesia",1.6,1.65)}),lintel:c("#777a80"),dark:c("#273548"),berry:c("#901e30"),spruce:c("#2a544c"),frost:c("#8aaaaf")},u=[];["#d7a162","#febf71","#b58554","#66819a","#ffce83"].forEach((E,B)=>{let V=r(q=>{q.fillStyle=E,q.fillRect(0,0,256,256);let U=q.createRadialGradient(131,187,17,131,165,182);if(U.addColorStop(0,"#ffecb8"),U.addColorStop(.65,E),U.addColorStop(1,"#513139"),q.fillStyle=U,q.fillRect(0,0,256,256),B!==3){q.fillStyle="#935f482e";for(let K=0;K<6;K++){let $=11+s()*40;q.fillRect(0,189+K*8,256,$)}for(let K=0;K<21;K++){let $=s()*256;q.fillStyle=K%2?"#773a2b30":"#fff0c04d",q.fillRect($,0,5+s()*13,256)}}});u.push(new Rt({map:V,emissive:E,emissiveMap:V,emissiveIntensity:B===3?.21:.7,roughness:.9}))});let m=new Map,f=new At;function g(E,B,V,q,U,K=0,$=0,te=0){f.position.set(V,q,U),f.rotation.set(K,$,te),f.updateMatrix();let pe=E.index?E.toNonIndexed():E.clone();pe.applyMatrix4(f.matrix),m.has(B)||m.set(B,[]),m.get(B).push(pe)}function v(E,B,V,q,U,K,$,te=0,pe=0,Oe=0){g(new Ct(q,U,K),$,E,B,V,te,pe,Oe)}function p(E,B,V,q,U,K,$,te=9){let pe=new _n(1,te,5);pe.scale(q,U,K),g(pe,$,E,B,V)}function h(E,B,V,q,U,K,$,te=10,pe=0){g(new Vt(q,U,K,te),$,E,B,V,0,0,pe)}v(-2.8,-.185,0,9.3,.15,85,l.road),v(2.94,-.119,0,7.8,.22,85,l.walkway),v(-6.88,-.11,0,2.6,.16,85,l.walkway);for(let E=41;E>-43;E-=.62){let B=.075+s()*.12;v(-.95,-.064,E,.19,.19,.601,l.lintel,0,(s()-.5)*.045,0),p(-.85+s()*.17,.011,E,.14+s()*.11,B*.39,.27+s()*.24,l.snow),v(-5.57,-.055,E,.17,.16,.6,l.trim),s()>.28&&p(-5.64+s()*.04,.009,E,.19,B*.49,.35+s()*.26,l.snow),s()>.86&&p(-4+s()*3.2,-.105,E,.13+s()*.32,.025,.19+s()*.28,l.snow),s()>.32&&p(6.32-s()*.27,.015,E,.31+s()*.32,.07+s()*.034,.29+s()*.43,l.snow)}function x(E,B,V,q,U,K,$){let te=B-E*.042;v(te,q,V,.075,K+.18,U+.18,l.trim),v(te-E*.043,q,V,.012,K,U,u[$]);for(let pe of[-K*.5,K*.5])v(te-E*.087,q+pe,V,.096,.065,U+.12,l.wood);for(let pe of[-U*.5,0,U*.5])v(te-E*.087,q,V+pe,.096,K,.052,l.wood);v(te-E*.093,q+.09,V,.104,.045,U,l.wood),v(te-E*.12,q-K*.52,V,.29,.098,U+.24,l.lintel),p(te-E*.17,q-K*.459,V,.138,.027,U*.55,l.snow)}function y(E,B,V,q,U){let K=E===1?6.75:-8.05,$=3.45+s()*1.4,te=K+E*$*.5,pe=q*.5;if(v(te,pe,B,$,q,V,l.brick[U%4]),t.userData.focusVolumes.push(new xn(new L(te-$*.5,0,B-V*.5),new L(te+$*.5,q,B+V*.5))),v(te,q+.012,B,$+.17,.2,V+.22,l.lintel),U%4===0){let J=K-E*.28;for(let ne of[-.26,.26]){let j=B+V*ne;v(J,2.38,j,.42,2.8,.93,l.brick[(U+1)%4]),v(J-E*.17,3.8,j,.75,.19,1.02,l.lintel),x(E,J-E*.2,j,2.9,.55,.72,1)}}else if(U%4===1){let J=B-V*.25;v(K-E*.13,q+.61,J,.55,1.27,V*.34,l.brick[2]),v(K+E*.31,q+1.26,J,.97,.14,V*.43,l.roof,0,0,E*.14),x(E,K-E*.41,J,q+.54,.5,.61,2)}else if(U%4===2)for(let J of[2.26,3.89])J<q-.4&&v(K-E*.17,J,B,.44,.17,V*.95,l.trim);v(te,.35,B,$+.11,.65,V+.1,l.trim);for(let J of[-1,1]){let ne=.48*J,j=.6,re=$*.25;v(te+re*J,q+j,B,$*.63,.16,V+.48,l.roof,0,0,-ne),v(te+(re+.12)*J,q+j-.08,B,$*.63,.07,V+.52,l.snow,0,0,-ne),v(te+J*$*.47,q+.12,B,.13,.1,V+.55,l.snow),v(te+J*$*.22,q+1.34,B+(s()-.5)*V*.44,.62,1.25,.68,l.brick[1])}for(let J=2.65;J<q-.4;J+=1.76){v(te,J-1,B,$+.09,.08,V+.12,l.lintel);for(let ne of[-.31,0,.31])x(E,K,B+ne*V,J,.6+s()*.16,.88+s()*.19,s()>.54?1:[0,2,3,4][Math.floor(s()*4)])}if(U%3===0){v(K-E*.08,1.02,B,.18,2.03,V*.84,l.wood);for(let J of[-1,1])x(E,K-E*.19,B+J*V*.22,.98,V*.31,1.22,J>0?1:4);v(K-E*.24,2.11,B,.41,.19,V*.92,l.trim),v(K-E*.29,2.29,B,.41,.08,V*.96,l.snow)}else{v(K-E*.052,1.02,B+.23,.11,1.9,.85,l.dark),v(K-E*.124,1.03,B+.23,.044,1.78,.74,l.wood),p(K-E*.165,.94,B+.48,.027,.039,.037,l.berry);for(let J of[-.31,.31])x(E,K,B+J*V,1.31,.59,.79,J>0?1:2)}for(let J of[-1,1]){v(K-E*.042,q*.5,B+J*V*.489,.14,q,.19,l.trim);for(let ne=0;ne<Math.floor(q/.29);ne++)v(K-E*.084,.2+ne*.29,B+J*V*.445,.14,.12,.19+ne%2*.08,l.lintel)}let Oe=B+V*.38;h(K-E*.13,q*.44,Oe,.036,.034,q*.87,l.metal,7);for(let J=0;J<5;J++){let ne=.68+J*.84;if(ne>=q)break;v(K-E*.095,ne,Oe,.15,.043,.09,l.metal)}for(let J=0;J<3;J++)v(K-E*(.21+J*.17),.042+(2-J)*.045,B+.2,.26,.07+(2-J)*.09,.92,l.lintel);for(let J=0;J<8;J++)p(K-E*(.29+s()*.26),.017,B+.5+s()*.68,.12+s()*.17,.018+s()*.04,.07+s()*.14,l.snow,6)}let _=[];for(let E of[-1,1])for(let B=0,V=40;B<19&&V>-38;B++){let q=3.45+s()*2.2;if(E===1&&V>1.2&&V-q<1.2){let U=V-1.2;U>.65&&y(E,V-U*.5,U,4.7,B),V=-6.46;continue}if(E===1&&V<=1.2&&V>-6.46){V=-6.46;continue}if(B===(E<0?8:9)||B===(E<0?5:12)){let U=B>8?2.45:3.05;_.push({s:E,z:V-U*.5,arch:E<0&&B===8}),V-=U}y(E,V-q*.5,q,3.8+s()*2.75,B+(E<0?1:0)),V-=q+.1}let I=(E,B,V,q,U,K)=>t.userData.alleyWalls.push(new xn(new L(E-q/2,B-U/2,V-K/2),new L(E+q/2,B+U/2,V+K/2)));for(let{s:E,z:B,arch:V}of _){let q=E>0?6.75:-8.05;v(q+E*3.2,-.16,B,6.65,.18,2.42,l.walkway),v(q+E*6.2,-.16,B+.95,3.65,.18,4.35,l.walkway);for(let K of[-1,1])v(q+E*3.44,1.73,B+K*1.27,6.98,3.49,.18,l.brick[2]),I(q+E*3.44,1.73,B+K*1.27,6.98,3.49,.18),v(q+E*5.3,1.22,B+K*1.17,3.11,2.43,.3,l.brick[1]);if(V){for(let K=0;K<17;K++){let $=K/16*Math.PI,te=1.37;v(q+E*.014,1.54+Math.sin($)*te,B+Math.cos($)*te,.45,.36,.25,l.brick[K%4],-$,0,0)}v(q+E*.01,3.11,B,.55,.2,3.11,l.lintel)}let U=q+E*7.28;v(U,1.6,B-1.05,.2,3.2,2.02,l.brick[2]),I(U,1.6,B-1.05,.2,3.2,2.02),v(U-E*.144,1.37,B-.95,.1,.95,.43,u[0]);for(let K=0;K<7;K++)p(q+E*(K*.81+.25),-.015,B+(K%2?1:-1)*.92,.17,.025,.27,l.snow)}let A=document.createElement("canvas");A.width=A.height=128;let k=A.getContext("2d"),P=k.createRadialGradient(64,64,0,64,64,63);P.addColorStop(0,"rgba(255,215,132,.83)"),P.addColorStop(.19,"rgba(255,180,83,.44)"),P.addColorStop(.52,"rgba(255,159,61,.13)"),P.addColorStop(1,"rgba(255,139,51,0)"),k.fillStyle=P,k.fillRect(0,0,128,128);let b=new jt(A);b.colorSpace=_t;let M=r(E=>{let B=E.createRadialGradient(128,128,1,128,128,124);B.addColorStop(0,"rgba(239,149,55,.52)"),B.addColorStop(.45,"rgba(210,123,59,.20)"),B.addColorStop(1,"rgba(254,165,76,0)"),E.fillStyle=B,E.fillRect(0,0,256,256)}),N=new kn({map:M,transparent:!0,opacity:.73,depthWrite:!1,blending:Mi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function W(E,B,V){h(E,.095,B,.15,.23,.26,l.metal),h(E,.44,B,.1,.138,.56,l.metal),h(E,1.66,B,.045,.086,2.02,l.metal),h(E,2.66,B,.105,.055,.12,l.metal),h(E,2.82,B,.205,.135,.17,l.metal);let q=new Rt({color:"#ffde9e",emissive:"#ffb357",emissiveIntensity:1.75,roughness:.6});h(E,3.07,B,.19,.12,.43,q,4),h(E,3.34,B,.025,.23,.18,l.metal,4),p(E,3.47,B,.048,.095,.047,l.metal);for(let $ of[-1,1])for(let te of[-1,1])v(E+$*.115,3.08,B+te*.115,.027,.47,.027,l.metal,0,0,$*.14);let U=new No(new Wr({map:b,color:"#ffca81",transparent:!0,opacity:.63,depthWrite:!1,blending:Mi}));U.position.set(E,3.08,B),U.scale.setScalar(V?2.45:1.85),t.add(U);let K=new je(new bt(V?5.8:4.8,4.2),N);if(K.position.set(E-.5,.015,B),K.rotation.x=-Math.PI/2,t.add(K),V){let $=new ci("#ffbb78",18,6,2);$.position.set(E-.58,3.12,B+.47),t.add($)}if(V){let $=new ai(.24,.064,7,19);g($,l.spruce,E-.053,2.11,B+.095);for(let te=0;te<28;te++){let pe=te*2.399,Oe=.22+s()*.04;p(E+Math.cos(pe)*Oe-.033,2.11+Math.sin(pe)*Oe,B+.14,.033,.024,.027,te%3?l.spruce:l.berry,6)}v(E-.046,1.955,B+.17,.17,.095,.055,l.berry,0,0,.36),v(E+.047,1.955,B+.17,.17,.095,.055,l.berry,0,0,-.36)}}for(let{s:E,z:B}of _)W((E<0?-8.05:6.75)+E*4.4,B+.54,!1);W(3.43,-.4,!0),W(5.95,9.3,!1),W(-6.55,20.2,!1),W(5.93,31.2,!1),W(-5.34,-10.65,!1),W(1.54,-20.4,!1),W(-5.25,-29.4,!1);for(let E=-7;E>-36;E-=9)for(let B=0;B<3;B++){let V=(B%2?5.84:-6.8)+(s()-.5)*.2,q=.29+s()*.19,U=E+B*.51,K=.65+s()*.5;h(V,.22,U,.21,.17,.4,l.brick[1],8);for(let $=0;$<3;$++){let te=.29-$*.065;g(new ri(te,K*.62,8),$===2?l.frost:l.spruce,V,q+.31+$*K*.23,U)}}let H=[-7.64,-5.62,-.91,6.58];for(let E=0;E<205;E++){let B=s()*64-32,V=H[E%4]+(s()-.5)*.37;p(V,.014,B,.13+s()*.21,.014+s()*.035,.085+s()*.36,l.snow,7)}for(let[E,B]of m){let V=us(B);if(V){let q=new je(V,E);q.receiveShadow=[l.road,l.walkway].includes(E),t.add(q)}B.forEach(q=>q.dispose())}return t}var Ec=[[.470703,.97434],[.477783,.975073],[.512939,.958944],[.524658,.945748],[.539795,.912023],[.554443,.90176],[.567139,.887097],[.573242,.871701],[.578125,.845308],[.584717,.824047],[.61792,.835777],[.629639,.835777],[.639404,.829912],[.659424,.796188],[.673096,.78739],[.680908,.777126],[.692383,.748534],[.702393,.711144],[.707764,.702346],[.736084,.715543],[.751221,.714076],[.764404,.702346],[.795166,.71261],[.814697,.708211],[.829834,.690616],[.841309,.664956],[.844238,.648827],[.844238,.6239],[.842773,.61217],[.837891,.597507],[.842529,.583578],[.862061,.595308],[.876709,.596774],[.892334,.58651],[.905518,.570381],[.933838,.561584],[.949951,.543988],[.958008,.524194],[.961426,.505132],[.962402,.481672],[.960449,.459677],[.958252,.454545],[.953857,.454545],[.949951,.461877],[.945312,.447947],[.945312,.235337],[.942627,.231672],[.922607,.231672],[.914795,.225806],[.886963,.181818],[.865967,.168622],[.851318,.130499],[.830811,.108504],[.80249,.108504],[.787354,.118768],[.763916,.146628],[.759033,.131965],[.756592,.131965],[.751221,.148094],[.746582,.134164],[.746582,.118035],[.744141,.098974],[.738525,.08651],[.733154,.083578],[.725098,.093109],[.723633,.116569],[.726807,.1261],[.732666,.120235],[.737305,.134164],[.736328,.141496],[.725342,.170088],[.712158,.187683],[.700928,.195015],[.685303,.193548],[.680664,.176686],[.688477,.128299],[.688477,.107771],[.682373,.090909],[.669678,.082111],[.656494,.085044],[.642334,.102639],[.63916,.115103],[.63623,.157625],[.631104,.171554],[.616455,.152493],[.607422,.1239],[.608398,.119501],[.604492,.107771],[.605469,.104839],[.602783,.107038],[.596436,.08651],[.591553,.096774],[.588623,.087977],[.58667,.092375],[.583252,.087977],[.579346,.092375],[.574707,.078446],[.576172,.074047],[.576172,.06085],[.57251,.049853],[.570557,.052786],[.569092,.048387],[.564697,.058651],[.562256,.05132],[.552979,.076246],[.550537,.070381],[.543701,.082111],[.538574,.066716],[.54126,.046921],[.529053,.057185],[.518799,.021994],[.51123,.079912],[.506592,.093842],[.486572,.093842],[.481934,.079912],[.473877,.020528],[.464111,.055718],[.451904,.048387],[.455078,.066716],[.450439,.080645],[.44458,.070381],[.441162,.073314],[.438721,.065982],[.436768,.068915],[.43335,.058651],[.431885,.061584],[.427002,.049853],[.424072,.058651],[.419678,.048387],[.410645,.069648],[.413086,.079912],[.408447,.093842],[.401611,.083578],[.395752,.101173],[.388916,.08651],[.380127,.11437],[.376953,.116569],[.379395,.1239],[.376465,.132698],[.377441,.141496],[.372314,.156891],[.361084,.171554],[.356445,.157625],[.354004,.120968],[.350342,.104106],[.334229,.085044],[.318604,.083578],[.305908,.096774],[.302734,.115103],[.303223,.125367],[.313477,.179619],[.307861,.195015],[.299072,.195015],[.286377,.187683],[.272217,.168622],[.262207,.141496],[.26123,.137097],[.265869,.123167],[.27124,.1261],[.272949,.122434],[.273926,.103372],[.27124,.089443],[.261963,.085044],[.254395,.097507],[.251953,.11217],[.251465,.131232],[.246826,.145161],[.23999,.127566],[.232666,.146628],[.212646,.121701],[.193604,.108504],[.164795,.108504],[.151611,.120235],[.144287,.131965],[.129639,.170088],[.108154,.186217],[.084717,.22434],[.075928,.231672],[.055908,.231672],[.054688,.235337],[.055176,.449413],[.050537,.463343],[.046631,.456012],[.041748,.456012],[.039551,.461144],[.038086,.480205],[.038574,.497801],[.041992,.516862],[.052979,.542522],[.07251,.565982],[.102783,.577713],[.12085,.59824],[.128662,.602639],[.138428,.602639],[.155518,.589443],[.160156,.603372],[.154297,.622434],[.154297,.660557],[.1604,.686217],[.174561,.708211],[.185791,.714076],[.201904,.709677],[.220459,.714076],[.23999,.70088],[.253662,.714076],[.262451,.715543],[.281982,.703812],[.291504,.72654],[.298584,.756598],[.30835,.77566],[.320557,.791789],[.338623,.803519],[.356201,.834311],[.366455,.841642],[.382568,.844575],[.392822,.83871],[.403076,.819648],[.408691,.83651],[.411621,.854106],[.424805,.88783],[.431152,.915689],[.439209,.938416],[.452393,.960411]];function Fp(n,e=i=>i,{standalone:t=!1}={}){let i=new pt;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,n.add(i);let s=34145,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function o(Q,S=1,F=1){let O=new _i().load(e(Q));return O.colorSpace=_t,O.wrapS=O.wrapT=ii,O.repeat.set(S,F),O.anisotropy=4,O}let a=(Q,S={})=>new Rt({color:Q,roughness:.78,...S}),c=hs(e),l=c("legno",1.25,1.2),u=c("mattone",1.55,1.28),d=a("#b68f7f",{...u}),m=a("#633a39",{...l}),f=a("#728679",{...l}),g=a("#222333"),v=a("#cda26a",{metalness:.4,roughness:.43}),p=a("#bccddd",c("neve",1.75,1.75)),h=a("#b3aa9b",{...c("pietra",1.3,1.1),bumpScale:.029}),x=a("#264c48"),y=a("#9e3341"),_=a("#cda25b"),I=a("#f1d7ab"),A=a("#3c5371"),k=a("#ffce80",{emissive:"#ffb45c",emissiveIntensity:.85}),P=a("#472d27",{...l}),b=a("#294e3d"),M=a("#a5493c",{...l,roughness:.43,emissive:"#5c251d",emissiveIntensity:.31}),N=a("#823528",{...l}),W=a("#935a29",{...l,metalness:.21,roughness:.48}),H=a("#901c24",{side:Bt}),E=a("#ffce88",{emissive:"#ffc779",emissiveIntensity:1.75,side:Bt}),B=new Map,V=new At;function q(Q,S,F=0,O=0,Y=0,R=0,Z=0,X=0){if(!S)throw new Error("Facciata senza materiale: "+Q.type);V.position.set(F,O,Y),V.rotation.set(R,Z,X),V.updateMatrix();let ee=Q.index?Q.toNonIndexed():Q.clone();ee.applyMatrix4(V.matrix),B.has(S)||B.set(S,[]),B.get(S).push(ee)}let U=(Q,S,F,O,Y,R,Z,X=0,ee=0,he=0)=>q(new Ct(O,Y,R),Z,Q,S,F,X,ee,he),K=(Q,S,F,O,Y,R,Z=10,X=0,ee=0)=>q(new Vt(O*.87,O,Y,Z),R,Q,S,F,X,0,ee),$=(Q,S,F,O,Y,R,Z)=>{let X=new _n(1,10,7);X.scale(O,Y,R),q(X,Z,Q,S,F)},te=(Q,S,F)=>q(new os(new Vn(Q.map(O=>new L(...O))),Math.max(7,Q.length*3),S,6),F);if(t?(U(0,1.98,-2.16,7.2,3.98,4.32,N),U(0,.27,-2.15,7.25,.55,4.34,d),U(0,2.7,.025,7.22,.13,.16,x),U(0,3.89,.025,7.34,.16,.27,x)):(U(0,2.4,-1.23,7.56,4.81,2.46,d),U(0,2.64,.035,7.64,.2,.25,x),U(0,4.69,.035,7.78,.23,.39,h)),t||U(.51,5.02,-1.28,7.32,.42,2.66,g,.07,0,.032),!t)for(let Q of[-2.9,2.65])U(Q,5.27,-1.5,.68,.94,.71,d),U(Q,5.79,-1.5,.79,.11,.8,h),U(Q+.12,5.95,-1.51,.19,.28,.18,m);if(!t)for(let Q of[-2.24,2.24]){let S=Q<0;U(Q,1.46,.06,2.91,2.04,.58,f),U(Q,1.47,.365,2.69,1.78,.029,S?x:m),U(Q,2.29,.5,2.88,.113,.47,v),U(Q,.58,.52,2.92,.17,.48,f),S||U(Q,1.4,.54,2.74,.092,.4,P),U(Q,.61,.57,2.73,.091,.47,P);for(let F of[.7,.71])for(let O of[-1.34,1.34])U(Q+O,1.48,F,.087,1.8,.032,f);if(U(Q,2.34,.73,2.78,.094,.052,v),U(Q,.63,.73,2.78,.087,.052,v),!S)for(let F of[.83,1.58])for(let O=0;O<5;O++){let Y=Q-1.1+O*.52;(O+(F>1?1:0))%3===0?(U(Y,F+.1,.6,.25,.24,.21,O%2?y:x),U(Y,F+.1,.715,.034,.24,.017,_),U(Y,F+.1,.716,.254,.029,.016,_)):(O+(F>1?1:0))%3===1?(K(Y,F+.034,.6,.14,.08,A),$(Y,F+.18,.6,.09,.16,.069,I),$(Y+.01,F+.35,.62,.076,.087,.072,I),$(Y+.01,F+.41,.62,.1,.04,.082,y),$(Y-.11,F+.21,.58,.045,.089,.056,y),$(Y+.1,F+.21,.59,.041,.086,.055,y)):(U(Y,F+.052,.6,.34,.087,.17,y),K(Y-.1,F+.03,.715,.063,.029,g,13,Math.PI/2),K(Y+.11,F+.03,.715,.063,.029,g,13,Math.PI/2),K(Y+.06,F+.125,.6,.084,.33,x,13,0,Math.PI/2),K(Y+.137,F+.209,.6,.036,.105,_),U(Y-.098,F+.172,.6,.129,.15,.15,A))}for(let F of[2.41,.57])U(Q,F,.7,2.94,.054,.44,p);for(let F=0;F<3;F++){let O=Q-1.14+F*1.14;U(O,4.08,.046,.68,.83,.19,x),U(O,4.08,.15,.54,.7,.02,k),U(O,4.08,.17,.047,.72,.03,g),U(O,4.06,.17,.56,.052,.03,g),U(O,3.65,.18,.78,.07,.29,h)}U(Q,.29,.46,2.9,.43,.2,x);for(let F of[-.91,0,.91])U(Q+F,.291,.573,.8,.33,.052,m),U(Q+F,.291,.606,.7,.26,.025,N);if(!S){for(let O of[1.15,1.74])U(Q,O,.833,2.73,.025,.034,x);for(let O of[-.54,.54])U(Q+O,1.47,.833,.024,1.79,.035,x);let F=a("#e8b26a",{transparent:!0,opacity:.08,metalness:.34,depthWrite:!1,roughness:.26});U(Q,1.49,.847,2.67,1.7,.015,F)}}U(0,1.27,.2,1.42,2.52,.4,g),U(0,1.2,.377,1.214,2.34,.056,M);function pe(Q,S,F,O){let Y=new qt;return Y.moveTo(-Q,S),Y.lineTo(Q,S),Y.lineTo(Q,F),Y.quadraticCurveTo(0,F+O*2,-Q,F),Y.closePath(),Y}q(new oi(pe(.601,.14,2.12,.28),20),M,0,0,.423),q(new oi(pe(.483,1.12,2.008,.24),20),k,0,0,.434);let Oe=[];for(let Q of[-1,1])U(Q*.681,1.28,.42,.125,2.46,.375,x),U(Q*.61,1.3,.53,.035,2.36,.063,v),U(Q*.325,.549,.459,.386,.74,.065,N),U(Q*.325,.549,.496,.3,.64,.029,M),U(Q*.159,1.626,.448,.038,1.01,.04,M),U(Q*.533,.4,.581,.13,.28,.09,x);for(let Q of[1.32,1.76,1.994])U(0,Q,.452,.985,.034,.041,M);for(let Q=0;Q<=20;Q++){let S=Q/20,F=.615*(1-2*S);Oe.push([F,2.109+.294*(1-(F/.615)**2),.55])}te(Oe,.053,M),te(Oe.map(([Q,S,F])=>[Q*.99,S-.043,F+.031]),.013,v),$(.487,.96,.53,.052,.054,.041,v),$(.487,.963,.593,.033,.036,.034,v);for(let Q=0;Q<3;Q++)U(0,.044+Q*.052,.99-Q*.137,1.53,.078,.28,h),U(0,.083+Q*.052,.99-Q*.137,1.58,.013,.283,p);if(!t){let S=1.25876953125,F=new qt;Ec.forEach(([R,Z],X)=>{let ee=(R-.5)*3.78,he=(Z-.5)*S;X?F.lineTo(ee,he):F.moveTo(ee,he)}),F.closePath();let O=new hn(F,{depth:.116,steps:1,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1});q(O,W,0,3.1,.925);let Y=o("insegna-santa-hd.webp");Y.wrapS=Y.wrapT=Ci,q(new bt(3.78,S),a("#fff8eb",{map:Y,emissiveMap:Y,emissive:"#ffe9cb",emissiveIntensity:.42,alphaTest:.16}),0,3.1,1.061);for(let R of[-1.12,1.12])U(R,3.14,.47,.19,.33,.86,g)}if(!t)for(let Q of[-2.46,2.46]){U(Q,2.59,.6,2.53,.055,.79,N,-.51),U(Q,2.616,.597,2.53+.018,.025,.79,p,-.51);for(let O=0;O<10;O++){let Y=Q+2.53*(O/9-.5);U(Y,2.605,.604,.019,.027,.79,m,-.51),$(Y,2.481,.931,.141,.064,.021,N),$(Y,2.507,.928,.093+.06*r(),.019+.019*r(),.042,p)}}let J=[],ne=[],j=new Je,re=new L,Se=new L,Ae=new L;function Ce(Q,S,F,O=.15){for(let R=0;R<21;R++){let Z=2.399963*R+r(),X=(.3+r()*.8)*O,ee=(r()-.55)*O*.7;re.set(Q+Math.cos(Z)*X*.28,S+ee*.2,F+Math.sin(Z)*X*.28),Se.set(Q+Math.cos(Z)*X,S+ee,F+Math.sin(Z)*X),Ae.set(re.x+.014*Math.sin(Z),re.y-.02,re.z-.014*Math.cos(Z)),J.push(...re,...Se,...Ae),j.setHSL(.229+r()*.077,.25+r()*.26,.16+r()*.16),ne.push(j.r,j.g,j.b,j.r*.8,j.g*.8,j.b*.8,j.r*.68,j.g*.68,j.b*.68)}}let Ge=[];function ce(Q,S,F,O=.026){$(Q,S,F,O,O*1.14,O,k),Ge.push([Q,S,F,O])}if(!t)for(let Q of[-2.47,2.47])for(let S=0;S<30;S++){let F=Q+(S/29-.5)*2.59,O=2.422-.08*Math.sin(S/29*Math.PI);Ce(F,O,.864+.04*r(),.134),S%3===0&&ce(F,O-(S%2?.048:.015),.944),S%7===1&&$(F,O+.042,.857,.051,.03,.047,p)}for(let Q of[-.708,.708])for(let S=0;S<16;S++){let F=.83+S*.09;Ce(Q,F,.668,.092),S%4===0&&ce(Q,F,.773,.021)}for(let Q=0;Q<38;Q++){let S=Q/38*Math.PI*2,F=.299*Math.cos(S),O=1.71+.339*Math.sin(S);Ce(F,O,.527+.029*r(),.124),Q%3===0&&$(F,O,.627,.027,.025,.023,y),Q%7===0&&$(F,O+.045,.583,.049,.018,.042,p)}for(let Q of[-1,1]){let S=new qt;S.moveTo(0,0),S.bezierCurveTo(Q*.082,.075,Q*.19,.09,Q*.169,-.002),S.bezierCurveTo(Q*.141,-.087,Q*.055,-.046,0,0),S.closePath();let F=new qt;F.moveTo(0,0),F.lineTo(Q*.11,-.198),F.lineTo(Q*.138,-.171),F.lineTo(Q*.187,-.215),F.lineTo(Q*.068,.01),F.closePath(),q(new hn(S,{depth:.027,bevelEnabled:!0,bevelSize:.007,bevelThickness:.007,bevelSegments:1}),H,0,1.82,.655),q(new oi(F),H,0,1.817,.668)}$(0,1.82,.695,.051,.047,.034,H);let ge=new Et;ge.setAttribute("position",new st(J,3)),ge.setAttribute("color",new st(ne,3)),ge.computeVertexNormals(),i.add(new je(ge,a("#ffffff",{vertexColors:!0,side:Bt})));let z=[];for(let Q of[-.778,.778]){U(Q,2.48,.57,.13,.24,.065,g),te([[Q,2.49,.62],[Q,2.54,.706],[Q,2.49,.81],[Q,2.43,.83]],.014,g),K(Q,2.42,.81,.185,.1,g,4,0,Math.PI*.015),$(Q,2.478,.81,.083,.045,.086,p),K(Q,2.448,.81,.13,.082,p,4);let O=new je(new Vt(.128,.087,.234,4,1,!0,Math.PI/4),E);O.position.set(Q,2.11+.15,.81),t&&(O.userData.noShadow=!0),i.add(O),K(Q,2.11+.024,.81,.112,.06,g,4),$(Q,2.11-.025,.81,.038,.045,.036,g);for(let Y of[-1,1])for(let R of[-1,1])te([[Q+Y*.065,2.11+.039,.81+R*.067],[Q+Y*.093,2.11+.271,.81+R*.093]],.01,g),te([[Q+Y*.066,2.11+.085,.81+R*.067],[Q-Y*.092,2.11+.234,.81+R*.093]],.005,g);if(t)z.push(["porta "+(Q<0?"sinistra":"destra"),[Q,2.11+.15,.81],[0,0,1],!0]);else{let Y=new ci("#ffad65",2.1,3.05,1.8);Y.position.set(Q,2.11+.15,1.01),i.add(Y)}Ge.push([Q,2.11+.16,.81,t?.044:.076])}if(!t)for(let Q of[-3.3,3.3]){K(Q,.185,.89,.24,.33,h,13),K(Q,.346,.89,.252,.035,m,13);for(let S=0;S<6;S++){let F=.397-S*.051,O=.51+S*.144;q(new ri(F,.42,12),b,Q,O,.91,0,S*.34),q(new ri(F*.83,.192,12),p,Q,O+.095,.908,0,S*.34+.19)}for(let S=0;S<12;S++){let F=S*2.39,O=.319-S*.019,Y=.57+S*.056,R=Q+Math.sin(F)*O,Z=.92+Math.cos(F)*O;S%3===0?$(R,Y,Z,.032,.03,.033,y):ce(R,Y,Z,.019)}}let ze=new pt;ze.position.set(-2.24,1.49,t?1.043:.75),i.add(ze);let ve=new pt;ve.position.set(2.24,1.41,.816),i.add(ve);let xe=a("#33493c",{roughness:.92,emissive:"#233e35",emissiveIntensity:.75});if(t||U(-2.24,1.49,.719,2.67,1.74,.022,xe),t||U(-1.04,.008,1.13,.72,.061,.74,h),!t){let Q=new ci("#ffc38a",10.7,7.3,1.84);Q.position.set(-.45,2,1.34),i.add(Q)}let _e=new kn({color:"#fff0af",transparent:!0,opacity:.38,depthWrite:!1,blending:Mi}),Ve=document.createElement("canvas");Ve.width=Ve.height=64;let Re=Ve.getContext("2d"),D=Re.createRadialGradient(32,32,1,32,32,31);D.addColorStop(0,"#fff5babb"),D.addColorStop(.24,"#edc4865a"),D.addColorStop(1,"#edc48600"),Re.fillStyle=D,Re.fillRect(0,0,64,64);let T=new jt(Ve);T.colorSpace=_t,_e.map=T;let oe=new tr().copy(new bt(1,1)),ue=[],me=[],de=[];for(let[Q,S,F,O]of Ge)ue.push(Q,S,F+.014),me.push(O*7.9),de.push(O>.06?.72:.51);oe.instanceCount=Ge.length,oe.setAttribute("lampOrigin",new Pn(new Float32Array(ue),3)),oe.setAttribute("lampScale",new Pn(new Float32Array(me),1)),oe.setAttribute("lampAlpha",new Pn(new Float32Array(de),1));let De=new je(oe,new Kt({uniforms:{tGlow:{value:T},color:{value:new Je("#ffca77")}},vertexShader:`attribute vec3 lampOrigin;attribute float lampScale,lampAlpha;varying vec2 vUv;varying float vA;
    void main(){vUv=uv;vA=lampAlpha;vec4 p=modelViewMatrix*vec4(lampOrigin,1.);p.xy+=position.xy*lampScale;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform sampler2D tGlow;uniform vec3 color;varying vec2 vUv;varying float vA;
    void main(){float a=texture2D(tGlow,vUv).a;gl_FragColor=vec4(color,a*vA);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,blending:Mi}));De.frustumCulled=!1,i.add(De);let Pe=new je(new bt(7.5,4.2),_e);Pe.position.set(-.3,.018,2.02),Pe.rotation.x=-Math.PI*.5,t||i.add(Pe);let Ne=new pt;Ne.position.set(2.42,.876,.74),i.add(Ne);function et(Q,S,F,O,Y){let R=new je(Q,S);return R.position.set(F,O,Y),Ne.add(R),R}et(new Ct(.37,.067,.19),y,0,0,0),et(new Ct(.15,.16,.17),x,-.074,.095,0),et(new Ct(.079,.065,.016),I,-.069,.124,.091);let be=et(new Vt(.062,.062,.27,12),_,.055,.077,0);be.rotation.z=Math.PI*.5,et(new Vt(.029,.025,.085,10),g,.153,.159,0);let ke=[];for(let Q of[-.11,.105]){let S=et(new Vt(.06,.06,.044,12),g,Q,-.023,.102);S.rotation.x=Math.PI*.5,ke.push(S)}t&&(Ne.visible=!1);function $e(Q){Ne.position.x=2.3+Math.sin(Q*.00105)*.58;for(let S of ke)S.rotation.y=Q*.018}for(let[Q,S]of B){let F=us(S);if(F){let O=new je(F,Q);O.receiveShadow=Q.transparent!==!0,O.castShadow=[m,M,N,x,h,W,g].includes(Q),i.add(O)}S.forEach(O=>O.dispose())}return{root:i,glass:ze,rightGlass:ve,animate:$e,porchFixtures:z,door:new L(0,1.43,.67),toy:new L(2.17,1.45,.78)}}function m_(n,e,t,i,s=4){let r=e*t,o=Math.min(s,r<=95e4?4:r<=22e5?2:0);if(o<2)return 0;try{let a=n.getInternalformatParameter(n.RENDERBUFFER,i,n.SAMPLES),c=n.getInternalformatParameter(n.RENDERBUFFER,n.DEPTH_COMPONENT24,n.SAMPLES);return[4,2].find(l=>l<=o&&a.includes(l)&&c.includes(l))??0}catch{return 0}}function Bp(n,e,{quietHorizon:t=!1,edgeSmoothing:i=!0,sampleBudget:s=4,compact:r=!1}={}){let o=null,a=0,c=new Js,l=new er(-1,1,1,-1,0,1),u=new Kt({defines:r?{OPTICAL_TAPS:6,MIST_TAPS:4}:{OPTICAL_TAPS:9,MIST_TAPS:7},depthTest:!1,depthWrite:!1,uniforms:{radiance:{value:null},depthTex:{value:null},pixel:{value:new Me},opticalPixel:{value:new Me},focus:{value:6},near:{value:e.near},far:{value:e.far},intensity:{value:1},invProj:{value:new Mt},camWorld:{value:new Mt},fogAnchor:{value:new L},fogColor:{value:new Je("#4c6177")},clock:{value:0},edgeAA:{value:0},quietHorizon:{value:t?1:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 #include <packing>
 uniform sampler2D radiance,depthTex;
 uniform vec2 pixel,opticalPixel; uniform mat4 invProj,camWorld; uniform vec3 fogAnchor,fogColor;
 uniform float near,far,focus,intensity,clock,quietHorizon,edgeAA;
 varying vec2 v;
 float zAt(vec2 uv){return -perspectiveDepthToViewZ(texture2D(depthTex,uv).r,near,far);}
 float cocAt(float z){float gap=z-focus;float n=abs(gap)/max(.85,focus*.31);return smoothstep(.100,1.95,n)*(gap<0.? .78:1.0);}
 float hazeAt(vec3 p,float d){
   vec3 q=p-fogAnchor;float rad=length(q.xz);float veil=smoothstep(4.5,19.5,rad);
   float ground=exp(-max(q.y,0.)*.29);
   float layers=.95+.05*sin(q.x*.62+q.z*.22+clock*.045)+.04*sin(q.z*.31-clock*.032+q.x*.15);
   return clamp(veil*(.68+.26*ground)*layers,0.,.94);
 }
 // Contrast-guided subpixel filter when hardware MSAA would be too costly
 // or color and depth formats cannot be resolved at the same sample count.
 float edgeLuma(vec3 x){float y=dot(x,vec3(.2126,.7152,.0722));return sqrt(max(0.,y)/(1.+max(0.,y)));}
 vec3 smoothEdge(vec2 uv,vec3 c){
   float a=edgeLuma(texture2D(radiance,uv+pixel*vec2(-1.,1.)).rgb);
   float b=edgeLuma(texture2D(radiance,uv+pixel*vec2(1.,1.)).rgb);
   float d=edgeLuma(texture2D(radiance,uv+pixel*vec2(-1.,-1.)).rgb);
   float e=edgeLuma(texture2D(radiance,uv+pixel*vec2(1.,-1.)).rgb);
   float l=edgeLuma(c),lo=min(l,min(min(a,b),min(d,e))),hi=max(l,max(max(a,b),max(d,e)));
   float contrast=hi-lo;
   if(contrast<max(.022,hi*.105))return c;
   vec2 along=vec2(d+e-a-b,a+d-b-e);
   float reduction=max((a+b+d+e)*.03125,.011);
   float span=min(abs(along.x),abs(along.y))+reduction;
   along=clamp(along/span,-3.15,3.15)*pixel;
   vec3 inner=(texture2D(radiance,uv+along*.1667).rgb+texture2D(radiance,uv-along*.1667).rgb)*.5;
   vec3 outer=inner*.50+(texture2D(radiance,uv+along*.5).rgb+texture2D(radiance,uv-along*.5).rgb)*.25;
   float ol=edgeLuma(outer);
   return mix(c,(ol<lo||ol>hi)?inner:outer,.94*smoothstep(.023,.16,contrast));
 }
 void main(){
   float raw=texture2D(depthTex,v).r;
   float d=-perspectiveDepthToViewZ(raw,near,far),fog=0.;
   if(raw<.999999){
     vec4 w=invProj*vec4(v*2.-1.,raw*2.-1.,1.);
     vec3 world=(camWorld*vec4(w.xyz/w.w,1.)).xyz;
     fog=hazeAt(world,d);
     if(quietHorizon>.5) fog=mix(fog,1.,smoothstep(27.,66.,d));
   }
   // Keep the approved optical kernel and motion; use a tighter focus band
   // so nearby differences in depth become visible sooner.
   float coc=cocAt(d)*intensity;
   vec3 col=texture2D(radiance,v).rgb;
   if(edgeAA>.5&&coc<.25&&fog<.60)col=mix(col,smoothEdge(v,col),1.-smoothstep(.09,.25,coc));
   if(coc>.046){
    vec3 sum=col;float w=1.0;float r= .57+coc*6.9;
    for(int j=0;j<OPTICAL_TAPS;j++){float k=float(j)+.5;float t=k*2.399963;vec2 p=v+vec2(cos(t),sin(t))*sqrt(k/float(OPTICAL_TAPS))*opticalPixel*r;
    float dz=zAt(p);float pc=cocAt(dz);
    float ok=smoothstep(.035,.18,pc)*exp(-abs(dz-d)*.09);sum+=texture2D(radiance,p).rgb*ok;w+=ok;}
    col=mix(col,sum/w,clamp(coc*2.7,.0,1.0));
   }
   // Diffusion from the fog does not modify the optical kernel. Only
   // evaluate it in the mist, and reject sharp foreground samples.
   float air=smoothstep(.19,.83,fog);
   if(air>.012){
    vec3 mist=col;float count=1.;float spread=.57+air*9.1;
    for(int j=0;j<MIST_TAPS;j++){
     float k=float(j)+.5, t=k*2.399963;
     vec2 p=v+vec2(cos(t),sin(t))*sqrt(k/float(MIST_TAPS))*opticalPixel*spread;
     float dz=zAt(p),w=smoothstep(max(2.,d*.52),max(5.,d*.82),dz)*air;
     mist+=texture2D(radiance,p).rgb*w;count+=w;
    }
    col=mix(col,mist/count,air);
   }
   if(raw<.999999) col=mix(col,fogColor,fog);
   else if(quietHorizon>.5){
     vec4 farRay=invProj*vec4(v*2.-1.,1.,1.);
     vec3 shaft=normalize((camWorld*vec4(normalize(farRay.xyz/farRay.w),0.)).xyz);
     col=mix(fogColor,col,smoothstep(0.,.44,max(0.,shaft.y)));
   }else col=mix(col,fogColor,.32);
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`});c.add(new je(new bt(2,2),u));let d=new Me;return{resize(m=1){n.getDrawingBufferSize(d);let f=Math.round(d.x),g=Math.round(d.y);if(!f||!g||(u.uniforms.opticalPixel.value.set(m/f,m/g),o&&o.width===f&&o.height===g))return;o&&o.dispose();let v=n.extensions.has("EXT_color_buffer_float"),p=n.getContext();a=i?m_(p,f,g,v?p.RGBA16F:p.RGBA8,s):0,u.uniforms.edgeAA.value=i&&a===0?1:0,o=new si(f,g,{type:v?Ui:Gn,samples:a,resolveDepthBuffer:!0,depthBuffer:!0,stencilBuffer:!1,minFilter:Mn,magFilter:Mn}),o.depthTexture=new $s(f,g,Di),u.uniforms.radiance.value=o.texture,u.uniforms.depthTex.value=o.depthTexture,u.uniforms.pixel.value.set(1/f,1/g)},draw(m,f,g=1,v,p=0){if(!o||g===0){n.render(m,e);return}u.uniforms.focus.value=f,u.uniforms.intensity.value=g,u.uniforms.invProj.value.copy(e.projectionMatrixInverse),u.uniforms.camWorld.value.copy(e.matrixWorld),v&&u.uniforms.fogAnchor.value.copy(v),u.uniforms.clock.value=p,n.setRenderTarget(o),n.render(m,e),n.setRenderTarget(null);let h={triangles:n.info.render.triangles,calls:n.info.render.calls,renderPixels:o.width*o.height,antialias:i?a?"MSAA "+a+"\xD7":"FXAA":"no"};return n.render(c,l),h}}}function Cc(n,e){let t=Math.min(1152/n,384/e);return[Math.max(1,Math.round(n*t)),Math.max(1,Math.round(e*t))]}function Rc(n,e,t,i,s,r){let o=l=>"bold "+l+'px Georgia, "Times New Roman", serif';n.font=o(s);let a=n.measureText(e).width||1,c=Math.min(s,Math.floor(s*r/a));return c!==s&&(n.font=o(Math.max(1,c))),n.fillText(e,t,i),c}var g_="#d9ad66";function dr(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.lineTo(e+i-r,t),n.quadraticCurveTo(e+i,t,e+i,t+r),n.lineTo(e+i,t+s-r),n.quadraticCurveTo(e+i,t+s,e+i-r,t+s),n.lineTo(e+r,t+s),n.quadraticCurveTo(e,t+s,e,t+s-r),n.lineTo(e,t+r),n.quadraticCurveTo(e,t,e+r,t),n.closePath()}function Op(n,e,t,i){n.save(),n.translate(e,t),n.beginPath(),n.moveTo(0,-i),n.lineTo(i*.18,-i*.22),n.lineTo(i*.7,0),n.lineTo(i*.18,i*.22),n.lineTo(0,i),n.lineTo(-i*.18,i*.22),n.lineTo(-i*.7,0),n.lineTo(-i*.18,-i*.22),n.closePath(),n.fillStyle=g_,n.fill(),n.restore()}function Pc(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i,s),n.strokeStyle="#a78049",n.lineWidth=1.5,n.beginPath(),n.moveTo(-2,3),n.quadraticCurveTo(13,-6,38,10),n.stroke();for(let r=0;r<5;r++){let o=r*6.4,a=r*1.35-2;for(let c of[-1,1])n.save(),n.translate(o,a),n.rotate(c*(.55+r*.055)),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(4,-5,9,-3),n.lineTo(15,-3),n.quadraticCurveTo(12,1,16,2),n.lineTo(13,5),n.quadraticCurveTo(9,8,0,0),n.fillStyle=(r+c)%2?"#4c7350":"#35583e",n.fill(),n.strokeStyle="#8c9b60",n.lineWidth=.48,n.beginPath(),n.moveTo(1,1),n.lineTo(13,3),n.stroke(),n.restore()}for(let[r,o,a]of[[5,1,4],[12,3,3.8],[8,7,3.7]])n.fillStyle="#ab3939",n.beginPath(),n.arc(r,o,a,0,2*Math.PI),n.fill(),n.fillStyle="#e99c76",n.beginPath(),n.arc(r-1,o-1,1.08,0,2*Math.PI),n.fill();n.restore()}function Oh(n,e,t){n.save(),n.scale(e/704,t/456),dr(n,12,9,680,438,20),n.lineWidth=4,n.strokeStyle="#694737",n.stroke(),dr(n,16,13,672,430,15),n.lineWidth=1.6,n.strokeStyle="#c3975c",n.stroke(),dr(n,22,18,660,420,12),n.lineWidth=.9,n.strokeStyle="#906943a8",n.stroke(),n.restore()}function zp(n,e,t){n.save(),dr(n,10,7,e-20,t-14,22),n.clip();let i=n.createRadialGradient(e*.5,t*.3,22,e*.5,t*.47,e*.68);i.addColorStop(0,"#274637"),i.addColorStop(.58,"#1c3229"),i.addColorStop(1,"#111f1b"),n.fillStyle=i,n.fillRect(0,0,e,t);let s=90319,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<1100;o++){let a=r()*e,c=r()*t;n.fillStyle=o%2?"rgba(234,216,169,.035)":"rgba(5,13,9,.092)",n.fillRect(a,c,1+r()*2,1+r()*10)}for(let o=1;o<13;o++){let a=17+(e-34)*o/13;n.fillStyle="rgba(6,23,17,.16)",n.fillRect(a,8,1,t-16),n.fillStyle="rgba(121,155,122,.048)",n.fillRect(a+1.5,8,1,t-16)}n.restore(),Oh(n,e,t),Pc(n,26,32,1,1),Pc(n,e-26,32,-1,1),Pc(n,26,t-31,1,-1),Pc(n,e-26,t-31,-1,-1);for(let o of[32,e-32])for(let a of[106,151,241,316,394])Op(n,o,a,3.8);n.strokeStyle="#d5ad706f",n.lineWidth=1.2;for(let o of[-1,1])n.beginPath(),n.moveTo(e/2+o*15,76),n.lineTo(e/2+o*208,76),n.stroke();Op(n,e/2,76,6.6),n.font="600 13px Georgia",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#e4c695",n.fillText("S A N T A  C L A U S  T O Y S",e/2,20)}function kp(n,e){for(let t of[-1,1]){n.save(),n.translate(t===1?73:e-73,74),n.scale(t,1);for(let[i,s]of[[-.4,1],[-.12,.92],[.2,.84],[1.8,.7],[1.52,.68]]){n.save(),n.rotate(i),n.scale(s,s),n.strokeStyle="#286836",n.lineWidth=3,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(43,-11,123,3),n.stroke();for(let r=1;r<=16;r++){let o=r*7,a=-(8*Math.sin(r/16*Math.PI));for(let c of[-1,1])n.strokeStyle=r%3?"#237039":"#30613a",n.lineWidth=r%3?2.5:3.7,n.beginPath(),n.moveTo(o,a),n.quadraticCurveTo(o+7,a+c*9,o+16,a+c*(15-Math.abs(r-8)*.67)),n.stroke()}for(let[r,o,a]of[[48,-7,4.2],[58,1,3.8],[72,-4,4.2],[90,5,3.4]])n.fillStyle="#d11423",n.beginPath(),n.arc(r,o,a,0,7),n.fill();n.restore()}n.strokeStyle="#ed1824",n.lineWidth=5.5,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-3,-8,-25,-49,-8,-46),n.bezierCurveTo(12,-44,10,-22,0,0),n.bezierCurveTo(-31,-22,-55,-11,-49,2),n.bezierCurveTo(-43,19,-23,14,0,0),n.bezierCurveTo(31,-22,41,20,90,8),n.moveTo(0,0),n.bezierCurveTo(-18,37,6,47,-10,79),n.bezierCurveTo(-16,96,-18,108,-8,120),n.stroke(),n.restore()}}var Wn=n=>document.getElementById(n),bn=1584,Si=1110,Lc=2.45,kh=Lc*Si/bn,Dc="#f0d1a0",v_=new Set(["parent-back","parent-demo-action","parent-demo-day"]),Vp={"replay-story":1284,sound:1382,"parent-back":1480},Ic=new Set(["Viola","Roby"]),y_=[["Viola",320,467,392,220,"Viola"],["Roby",774,467,392,220,"Roby"],["actions",276,802,391,140,"Buone azioni"],["letter",792,802,545,140,"La mia letterina"],["gifts",1308,802,390,140,"Pacchi"],["start",431,1024,700,91,"Cartolina di Babbo Natale"],["adult",1034,1024,392,91,"Area Genitori"],["replay-story",1330,1024,88,88,""],["sound",1452,1024,88,88,""],["parent-back",1480,1018,88,88,""],["parent-demo-action",565,929,163,50,"+1 azione"],["parent-demo-day",1030,929,242,50,"Simula il 25/12"]];function Gp(n,e,t){let i=t/2,s=Math.max(0,(e-t)/2);return n.absarc(s,0,i,-Math.PI/2,Math.PI/2,!1),n.absarc(-s,0,i,Math.PI/2,Math.PI*1.5,!1),n.closePath(),n}function Hp(n,e,t=0){let i=Gp(new qt,n,e);return t>0&&i.holes.push(Gp(new Ks,n-t*2,e-t*2)),i}var zh=(n,e)=>[(n/bn-.5)*Lc,(.5-e/Si)*kh];function Wp(n,e,t){return new hn(n,{depth:e,bevelEnabled:!0,bevelSegments:5,bevelThickness:t,bevelSize:t,curveSegments:26,steps:1})}function Xp(n,e){let t=new Rt({color:n,roughness:e,emissive:n,emissiveIntensity:.48});return t.customProgramCacheKey=()=>"register-enamel-surface-v1",t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 enamelUV; varying vec2 vEnamel;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEnamel=enamelUV;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vEnamel;`).replace("#include <color_fragment>",`#include <color_fragment>
    vec2 enamelPoint=(vEnamel-vec2(.51,.57))*vec2(1.38,1.08);
    float enamelGloss=1.-smoothstep(.06,.69,length(enamelPoint));
    diffuseColor.rgb=diffuseColor.rgb*(.85+.22*enamelGloss)+vec3(.037,.035,.025)*enamelGloss;`)},t}function x_(n,e,t){let i=n.attributes.position,s=new Float32Array(i.count*2);for(let r=0;r<i.count;r++)s[r*2]=i.getX(r)/e+.5,s[r*2+1]=i.getY(r)/t+.5;return n.setAttribute("enamelUV",new $t(s,2))}function qp(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new jt(t);return i.colorSpace=_t,i.anisotropy=6,[t.getContext("2d"),i]}function Yp(n,e=.3){return new Rt({map:n,transparent:!0,depthWrite:!1,roughness:.8,emissiveMap:n,emissive:"#ffe4b2",emissiveIntensity:e})}function __(n,e,t,i){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.closePath(),n.fill()}function M_(n,e,t){if(n.lineWidth=28,n.lineCap="round",n.lineJoin="round",n.strokeStyle=Dc,n.fillStyle=Dc,e==="sound"){n.beginPath(),n.moveTo(202,313),n.lineTo(202,186),n.lineTo(322,158),n.lineTo(322,285),n.stroke();for(let[r,o]of[[177,314],[296,287]])n.beginPath(),n.ellipse(r,o,39,26,-.33,0,Math.PI*2),n.fill();t&&(n.strokeStyle="#c08367",n.lineWidth=14,n.beginPath(),n.moveTo(143,373),n.lineTo(367,143),n.stroke())}else e==="replay-story"?(n.beginPath(),n.arc(256,256,82,-Math.PI*.73,Math.PI*.96,!1),n.stroke(),n.beginPath(),n.moveTo(142,140),n.lineTo(145,243),n.lineTo(249,194),n.closePath(),n.fill()):e==="parent-back"?(n.beginPath(),n.moveTo(248,168),n.lineTo(162,168),n.lineTo(162,343),n.lineTo(248,343),n.stroke(),n.beginPath(),n.moveTo(216,256),n.lineTo(354,256),n.moveTo(302,208),n.lineTo(356,256),n.lineTo(302,305),n.stroke()):(n.beginPath(),n.moveTo(219,159),n.lineTo(346,254),n.lineTo(219,349),n.closePath(),n.fill())}function Zp(n,{demo:e=!1}={}){let t=new pt;t.name="Comandi della vetrina",t.position.set(-.023,.058,0),n.add(t);let i=Xp("#32674c",.52),s=Xp("#843344",.42),r=new Rt({color:"#ca9e66",metalness:.4,roughness:.52}),o=r.clone();o.color.set("#e5b983"),o.emissive.set("#ab5b28"),o.emissiveIntensity=.36;let[a,c]=qp(bn,Si),l=new je(new bt(Lc,kh),Yp(c,.65));l.position.z=.036,l.userData.print=!0,t.add(l);let u=new Map,d=null,m=null,f=null;for(let[v,p,h,x,y,_]of y_){let I=x===y,A=new pt,k=new pt,[P,b]=zh(p,h),M=x*Lc/bn,N=y*kh/Si,W=Ic.has(v)?.022:.01;A.position.set(P,b,.045),t.add(A),A.add(k),k.position.z=.031;let H=new je(Wp(Hp(M,N,W),.029,.0037),r);H.position.z=.01,A.add(H);let E=M-W*1.95,B=N-W*1.95,V=new je(x_(Wp(Hp(E,B),.025,.003),E,B),i);V.userData.command=v,k.add(V);let q=E*(I?.94:.99),U=B*(I?.94:.91),[K,$]=qp(...I?[384,384]:Cc(q,U)),te=new je(new bt(q,U),Yp($,.51));te.position.z=.029,k.add(te),u.set(v,{button:A,cap:k,top:V,frame:H,ink:K,map:$,w:x,h:y,title:_,circular:I,x:p,y:h})}function g(){let v=Wn("Viola")?.getAttribute("aria-pressed")==="true"?"Viola":Wn("Roby")?.getAttribute("aria-pressed")==="true"?"Roby":null,p=Math.min(10,Number(Wn("score")?.textContent)||0),h=Wn("count")?.textContent.trim()||"0",x=(Wn("next")?.textContent||"").trim()||(v?"Leggi la posta e porta la tua letterina":"Scegli Viola o Roby"),y=Wn("boardFace")?.dataset.santaNext,_=Wn("boardFace")?.dataset.panel==="parents",I=Wn("boardFace")?.dataset.simulation==="true",A=Wn("parent-demo-day")?.getAttribute("aria-pressed")==="true",k=Wn("sound")?.getAttribute("aria-pressed")==="true",P=!!Wn("letter")?.textContent.includes("spedita"),b=[_,I,A,v,p,h,x,k,P,y].join("|");if(f===b)return;f=b,d=v,a.clearRect(0,0,bn,Si),a.save(),dr(a,22,17,bn-44,Si-34,50),a.clip();let M=a.createRadialGradient(bn*.5,Si*.64,130,bn*.5,Si*.62,bn*.67);if(M.addColorStop(0,"#5a7063"),M.addColorStop(.52,"#3b5142"),M.addColorStop(1,"#243b2c"),a.fillStyle=M,a.fillRect(0,0,bn,Si),v){let W=v==="Viola"?320:774,H=467,E=a.createRadialGradient(W,H,34,W,H,318);E.addColorStop(0,"#ffc18157"),E.addColorStop(.53,"#e6b88431"),E.addColorStop(1,"#ffd39200"),a.fillStyle=E,a.fillRect(0,0,bn,Si)}a.restore(),Oh(a,bn,Si),kp(a,bn),a.textAlign="center",a.textBaseline="middle",a.fillStyle=Dc,a.font='bold 54px "Cooper Black",Georgia,serif',a.fillText("SANTA CLAUS TOYS",bn/2,79),a.font='bold 139px "Cooper Black",Georgia,serif',a.fillText("La Posta della Vigilia",bn/2,213,1385),a.strokeStyle="#e6bf8e",a.lineWidth=5;{dr(a,1058,321,395,292,35),a.stroke(),a.font="italic 900 190px Georgia,serif",a.fillText(v?String(p):"\u2013",1255,434,336),a.font="bold 51px Georgia,serif",a.fillText("Buone Azioni",1255,554,342);let W=_&&I?A?"Simulazione \xB7 25 dicembre":"Simulazione \xB7 "+x:x,H=53;for(a.font="bold "+H+"px Georgia,serif";H>28&&a.measureText(W).width>720;)a.font="bold "+--H+"px Georgia,serif";a.fillText(W,bn/2,676);for(let[E,B]of[[213,410],[1174,1371]])a.beginPath(),a.moveTo(E,673),a.lineTo(B,673),a.stroke()}let N=_?[[191,432],[1157,1349]]:[[445,738],[846,1139]];for(let[W,H]of N)a.beginPath(),a.moveTo(W,927),a.lineTo(H,927),a.stroke();__(a,bn/2,927,25),c.needsUpdate=!0;for(let[W,H]of u){let E=Wn(W);if(H.button.visible=!v_.has(W)||_&&!!E&&!E.hidden,!H.button.visible)continue;if(Object.hasOwn(Vp,W)){let[U,K]=_?zh(Vp[W],1018):zh(H.x,H.y);H.button.position.x=U,H.button.position.y=K}H.top.material=W==="start"||W===d||W==="parent-demo-day"&&A?s:i,H.frame.material=W===y?o:r;let B=H.ink,V=B.canvas.width,q=B.canvas.height;if(B.clearRect(0,0,V,q),H.circular)B.save(),B.scale(V/512,q/512),M_(B,W,W==="sound"&&!k),B.restore();else{let U=W==="gifts"?"Pacchi \u2022 "+(v?h:"\u2013"):W==="letter"&&P?"Lettera spedita":W==="parent-demo-day"&&A?"Prima di Natale":H.title;if(B.fillStyle=Dc,B.textAlign="center",B.textBaseline="middle",Rc(B,U,V/2,q*.54,Math.round(q*(Ic.has(W)?.49:.59)),V*(Ic.has(W)?.7:.87)),Ic.has(W))for(let K of[V*.111,V*.889]){let $=q*.53,te=q*.049;B.fillStyle="#e5c494",B.beginPath(),B.arc(K,$,te,0,Math.PI*2),B.fill(),B.strokeStyle="#9f794c",B.lineWidth=te*.27,B.beginPath(),B.moveTo(K-te*.43,$-te*.68),B.lineTo(K+te*.36,$+te*.68),B.stroke()}}H.map.needsUpdate=!0}}return{group:t,refresh:g,setBrassReflection(v){v&&(r.color.set("#cc9e68"),r.metalness=.94,r.roughness=.29,r.roughnessMap??=Ac(),r.envMap=v,r.envMapIntensity=1.42,r.needsUpdate=!0,o.metalness=r.metalness,o.roughness=r.roughness,o.roughnessMap=r.roughnessMap,o.envMap=v,o.envMapIntensity=1.42,o.needsUpdate=!0)},brassIntensityForTest(v){r.envMapIntensity=v},press(v){m=u.has(v)?v:null},fire(v){let p=u.get(v);p?.button.visible&&(p.cap.position.z=.012,Wn(v)?.click())},tick(v){for(let[p,h]of u){let x=p===m?.009:.031;h.cap.position.z+=(x-h.cap.position.z)*Math.min(1,v*22)}},hits(){return[...u.values()].filter(v=>v.button.visible&&!Wn(v.top.userData.command)?.disabled).map(v=>v.top)},state(){return{visible:[...u].filter(([,v])=>v.button.visible).map(([v])=>v),pressed:m,selected:d,brass:!!r.envMap}}}}var aa=new L;function hi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;aa.copy(e),aa[i]=0,aa.normalize();let l=.5*o/(o+a),u=1-aa.angleTo(n)/c;return Math.sign(aa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var fr=class extends Ct{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,c=new L,l=new L(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,f=u.length/6,g=new L,v=.5/s;for(let p=0,h=0;p<u.length;p+=3,h+=2)switch(a.fromArray(u,p),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[p+0]=l.x*Math.sign(a.x)+c.x*r,u[p+1]=l.y*Math.sign(a.y)+c.y*r,u[p+2]=l.z*Math.sign(a.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/f)){case 0:g.set(1,0,0),m[h+0]=hi(g,c,"z","y",r,i),m[h+1]=1-hi(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),m[h+0]=1-hi(g,c,"z","y",r,i),m[h+1]=1-hi(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),m[h+0]=1-hi(g,c,"x","z",r,e),m[h+1]=hi(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),m[h+0]=1-hi(g,c,"x","z",r,e),m[h+1]=1-hi(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),m[h+0]=1-hi(g,c,"x","y",r,e),m[h+1]=1-hi(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),m[h+0]=hi(g,c,"x","y",r,e),m[h+1]=1-hi(g,c,"y","x",r,t);break}}};var Fi=n=>document.getElementById(n);function Jp(n,{demo:e=!1,christmas:t=!1}={}){if(t)return Zp(n,{demo:e});let i=new pt;i.name="Comandi della vetrina",n.add(i);let s=704,r=456,o=2.76,a=1.81,c={oak:"#5a3226",red:"#903c32",green:"#294036",cream:"#ffe7b0"},l=new Rt({color:t?"#c7934f":"#8a6743",metalness:.26,roughness:.65}),u=new Rt({color:t?"#304d3a":c.oak,metalness:.07,roughness:.67}),d=new Rt({color:t?"#6c2e28":"#bf8850",metalness:.1,roughness:.59}),m=new Rt({color:"#712a27",metalness:.1,roughness:.52}),f=document.createElement("canvas");f.width=s,f.height=r;let g=f.getContext("2d"),v=new jt(f);v.colorSpace=_t,v.anisotropy=4;let p=new je(new bt(o,a),new Rt({map:v,transparent:!0,alphaTest:.17,depthWrite:!0,roughness:.88,emissive:"#ffe4b2",emissiveMap:v,emissiveIntensity:.23}));p.position.z=.036,i.add(p),p.userData.print=!0;let h=new Map,x=null,y="",_=[["start",352,111,414,53,"Lettera di Babbo Natale"],["Viola",180,177,150,49,"Viola"],["Roby",353,177,150,49,"Roby"],["actions",161,290,182,50,"Buone azioni"],["letter",351,290,182,50,"La mia letterina"],["gifts",546,290,172,50,"Pacchi"],["sound",125,369,62,47,"\u266B"],["adult",260,369,180,47,"Area adulti"]],I=[["start",352,111,414,53,"Apri la lettera di Babbo Natale"],["Viola",180,177,142,47,"Viola"],["Roby",347,177,142,47,"Roby"],["actions",167,282,150,50,"Buone azioni"],["letter",351,282,174,50,"La mia letterina"],["gifts",533,282,145,50,"Pacchi"],["sound",128,372,59,39,"\u266B"],["adult",260,372,164,39,"Area adulti"]],A=(P,b)=>[(P/s-.5)*o,(.5-b/r)*a];for(let[P,b,M,N,W,H]of t?I:_){let E=new pt,[B,V]=A(b,M);E.position.set(B,V,.045),i.add(E);let q=N*o/s,U=W*a/r,K=new je(new fr(q+.026,U+.02,.05,2,.021),l);K.position.z=.011,E.add(K);let $=new pt;$.position.z=.063,E.add($);let te=new je(new fr(q,U,.07,2,.024),t&&P==="start"?m:u);te.userData.command=P,$.add(te);let pe=document.createElement("canvas"),Oe=q*.947,J=U*.84;[pe.width,pe.height]=Cc(Oe,J);let ne=pe.getContext("2d"),j=new jt(pe);j.colorSpace=_t,j.anisotropy=4;let re=new je(new bt(Oe,J),new Rt({map:j,transparent:!0,alphaTest:.13,emissiveMap:j,emissive:"#fff1cc",emissiveIntensity:.3,roughness:.78}));re.position.z=.037,re.userData.command=P,$.add(re),h.set(P,{button:E,top:te,front:re,cap:$,pc:ne,map:j,paper:pe,title:H})}function k(){let P=!!Fi("start"),b=!P,M=b?e:!Fi("profiles")?.hidden,N=b||Fi("Viola")?.getAttribute("aria-pressed")==="true",W=Fi("score")?.textContent.trim()||"0",H=Fi("count")?.textContent.trim()||"0",E=Fi("sound")?.getAttribute("aria-pressed")==="true",B=(Fi("next")?.textContent||"").trim(),V=[M,N,W,H,E,B,Fi("letter")?.textContent].join("~");if(V===y)return;y=V,g.clearRect(0,0,s,r),t&&zp(g,s,r),g.textAlign="center",g.textBaseline="middle",g.fillStyle=c.cream,g.font=t?"bold 49px Georgia":"bold 54px Georgia",g.fillText("La Posta della Vigilia",s/2,t?48:44,t?568:s),t||(g.strokeStyle="#e3bd7b8a",g.lineWidth=1.4,g.beginPath(),g.moveTo(80,76),g.lineTo(s-80,76),g.stroke()),t&&(g.strokeStyle="#c0995c64",g.lineWidth=1.3,g.beginPath(),g.moveTo(94,322),g.lineTo(s-94,322),g.stroke(),g.font="14px Georgia",g.fillStyle="#ddc28f",g.fillText("PER I GRANDI",s/2,338),g.fillStyle=c.cream),M?(g.font="bold 35px Georgia",g.textAlign="left",g.fillText(W,462,172),g.font="21px Georgia",g.fillText("buone azioni",462,209),g.textAlign="center",g.font="24px Georgia",g.fillText(B||"Leggi la posta e porta la tua letterina",s/2,231)):t?(g.font="italic 36px Georgia",g.fillText("Per Viola e Roby",s/2,139)):(g.font="italic 31px Georgia",g.fillText("Per Viola e Roby",s/2,205),g.font="22px Georgia",g.fillText("Prima tappa: apri la lettera di Babbo Natale.",s/2,250)),v.needsUpdate=!0;let q=new Set(["Viola","Roby","actions","letter","gifts"]);for(let[U,K]of h){K.button.visible=!q.has(U)||M,t&&U==="start"&&(K.button.position.y=A(352,M?111:205)[1]),(U==="Viola"||U==="Roby")&&(K.top.material=U==="Viola"&&N||U==="Roby"&&!N?d:u);let $=t&&U==="start"?M?"Lettera di Babbo Natale":K.title:U==="gifts"?"Pacchi \xB7 "+H:U==="letter"&&Fi("letter")?.textContent.includes("spedita")?"Lettera spedita":U==="sound"?E?"\u266B On":"\u266B Off":K.title,te=K.paper.width,pe=K.paper.height;K.pc.clearRect(0,0,te,pe),K.pc.textBaseline="middle",K.pc.textAlign="center",K.pc.fillStyle="#ffedbd",Rc(K.pc,$,te/2,pe*.52,Math.round(pe*.58),te*.89),K.map.needsUpdate=!0}}return{group:i,refresh:k,setBrassReflection(P){!t||!P||(l.color.set("#cc9e68"),l.metalness=.94,l.roughness=.29,l.roughnessMap??=Ac(),l.envMap=P,l.envMapIntensity=1.42,l.needsUpdate=!0)},brassIntensityForTest(P){l.envMapIntensity=P},press(P){x=h.has(P)?P:null},fire(P){let b=h.get(P);b?.button.visible&&(b.cap.position.z=.035,Fi(P)?.click())},tick(P){for(let[b,M]of h){let N=b===x?.028:.063;M.cap.position.z+=(N-M.cap.position.z)*Math.min(1,P*22)}},hits(){let P=[];for(let b of h.values())b.button.visible&&P.push(b.top,b.front);return P},state(){return{visible:[...h].filter(([,P])=>P.button.visible).map(([P])=>P),pressed:x,brass:!!l.envMap}}}}function $p(n,{town:e,shop:t,mailbox:i,envelope:s,parcels:r,ui:o,isVisible:a,nestedShop:c=!1}){let l=new nr,u=new Me,d=new ws,m=new Mt,f=new L,g=new L,v=new L,p=new L,h=new ni(new L(0,1,0),.096),x=[],y=[];i.traverse(te=>{te.isMesh&&te.material?.transparent!==!0&&x.push(te)});let _=te=>te.isMesh&&te.material?.visible!==!1&&te.material?.transparent!==!0;for(let te of t.children)_(te)&&y.push(te);if(c){for(let te of t.children)if(!(!te.isGroup||te===i))for(let pe of te.children)pe!==o?.group&&_(pe)&&y.push(pe)}let I=t.getObjectByName("Tiro di Babbo Natale"),A=[];if(I){A.push(new xn(new L(-.84,.06,-1.7),new L(.84,1.78,1.4)));for(let te=0;te<4;te++)for(let pe of[-1,1]){let Oe=pe*.72,J=2.92+te*2.08;A.push(new xn(new L(Oe-.33,.09,J-.7),new L(Oe+.33,2.1,J+.96)))}}let k=I?I.matrixWorld.clone().invert():null,P=e.userData.focusVolumes||[],b=[];s.traverse(te=>{te.isMesh&&b.push(te)}),r.traverse(te=>{te.isMesh&&b.push(te)});let M=(te,pe)=>(te.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:pe}),N=new L(1/0,0,0),W=new Rn,H=new Me,E=-1/0,B=0,V=!1,q=!1,U=0,K=null;function $(te,pe){u.set(te,pe),l.setFromCamera(u,n),l.far=54;let Oe=l.intersectObjects([...x,...y,...o?.hits()||[]],!1).find(j=>a(j.object)),J=Oe?x.includes(Oe.object)?"cassetta":Oe.object.userData.command?"vetrina":"negozio":null,ne=Oe?.distance??1/0;if(Oe&&p.copy(Oe.point),k){d.copy(l.ray).applyMatrix4(k);for(let j of A){if(!d.intersectBox(j,f))continue;g.copy(f).applyMatrix4(I.matrixWorld);let re=l.ray.origin.distanceTo(g);re>.8&&re<ne&&(ne=re,p.copy(g),J="slitta")}}d.copy(l.ray).applyMatrix4(m);for(let j of P){if(!d.intersectBox(j,f))continue;g.copy(f).applyMatrix4(e.matrixWorld);let re=l.ray.origin.distanceTo(g);re>.8&&re<ne&&(ne=re,p.copy(g),J="vicolo")}if((!J||J==="vicolo")&&l.ray.direction.y<-.31&&l.ray.intersectPlane(h,f)){let j=l.ray.origin.distanceTo(f);j>.8&&j<ne&&(ne=j,p.copy(f),J="selciato")}return J?(v.copy(p).applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:J}):null}return{cue(te,pe,Oe,J){U=J+750,H.set(pe,Oe),E=-1/0},get(te,pe,Oe){if(Oe){let re=Oe==="gift"&&r.visible,Se=re?r:s.visible?s:i;if(Se.getWorldPosition(f),f.project(n),f.z<1&&f.z>-1&&Math.abs(f.x)<.8&&Math.abs(f.y)<.78)return V=!0,M(Se,re?"regalo":s.visible?"busta":"cassetta")}V&&(E=-1/0,V=!1);let J=te<U,ne=q&&!J;q=J;let j=N.distanceToSquared(n.position)>9e-4||W.angleTo(n.quaternion)>.0055||Math.abs(pe-B)>.013;if(!K||ne||te-E>138&&(j||J)){E=te,N.copy(n.position),W.copy(n.quaternion),B=pe,m.copy(e.matrixWorld).invert();let re=J?$(H.x,H.y):$(0,.028);(!re||re.kind==="selciato")&&(re=$(0,.24)??re),re||(t.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),re={distance:b_(-v.z,2.8,25),kind:"scorcio"}),K=re}return K}}}function b_(n,e,t){return Math.max(e,Math.min(t,n))}function jp(n,e,t=!1){return Number.isFinite(n)&&n<(t?5.85:5.35)+(e?.72:0)}var Kp=22;function Bi(n,e,t=!1,i,s=1){if(!n||n.dataset.visible===String(e)||(n.dataset.visible=String(e),!e)||(i?.(),t))return;let r=n.querySelector(".santa-dust");if(r){if(!r.firstChild)for(let o=0;o<Kp;o++)r.append(document.createElement("i"));for(let[o,a]of Array.from(r.children).entries()){let c=o/(Kp-1),l=(c-.5)*211*s,u=Math.sin(c*Math.PI)*(-31*s)+Math.sin(o*2.39)*15,d=(c-.5)*27+Math.sin(o*1.7)*10,m=.35+o*37%11*.082,f=.38+o*29%7*.09;a.getAnimations?.().forEach(g=>g.cancel()),a.animate?.([{opacity:0,transform:`translate(${l*.41}px, 9px) scale(.16)`},{offset:.24,opacity:f,transform:`translate(${l*.83}px, ${u*.54}px) scale(${m})`},{offset:.68,opacity:f*.71,transform:`translate(${l}px, ${u}px) scale(${m*.8})`},{opacity:0,transform:`translate(${l+d}px, ${u-15-o%5}px) scale(.17)`}],{delay:o*73%460,duration:1390+o*41%650,easing:"cubic-bezier(.15,.55,.31,1)"})}}}var pr=9.35;function la(n=1.8,e=n<.92){let s=new L(-3.94732,1.31081,1.76755),r=Math.min(1,Math.max(0,(1.18-n)/.63)),o=2.36415*(e?1.13+.31*r:1),a=new L(Math.cos(-.85668),0,-Math.sin(-.85668)),c=new L(Math.sin(-.85668)*Math.cos(-.14192),Math.sin(-.14192),Math.cos(-.85668)*Math.cos(-.14192)).multiplyScalar(o).add(s);return e&&(s.addScaledVector(a,.13*r),s.y+=.15*r,c.addScaledVector(a,.13*r),c.y+=.15*r),{eye:c,target:s,focusAt:new L(-4.24,1.065,1.95)}}var Is=[[0,[14.2,1.51,13.24],[5,1.55,4.6],[11.43,1.32,8.9]],[3.95,[5.29,2.36,19.1],[2.65,2.58,1.28],[0,2.38,.8]],[5.42,[-5.07,2.55,15.55],[1.23,2.72,.88],[-1.25,2,.8]],[7.06,[-7.87,1.91,8.24],[-2.35,1.81,1.28],[-3.24,1.26,1.56]],[9.35,...Object.values(la(2,!1)).map(n=>n.toArray())]],Qp=(n,e,t)=>{if(n<1||n>=Is.length-1)return 0;let i=Is[n-1],s=Is[n],r=Is[n+1],o=s[0]-i[0],a=r[0]-s[0],c=(s[e][t]-i[e][t])/o,l=(r[e][t]-s[e][t])/a;return c*l<=0?0:3*(a+o)/((2*a+o)/c+(a+2*o)/l)};function em(n,e=1.8,t=e<.92){let i=Is.findIndex((y,_)=>_>0&&y[0]>=n)-1;i<0&&(i=n<=0?0:Is.length-2);let s=Is[i],r=Is[i+1],o=r[0]-s[0],a=Math.max(0,Math.min(1,(n-s[0])/o)),c=a*a,l=a*c,u=y=>new L(...s[y].map((_,I)=>(2*l-3*c+1)*_+(l-2*c+a)*o*Qp(i,y,I)+(-2*l+3*c)*r[y][I]+(l-c)*o*Qp(i+1,y,I))),d=u(1),m=u(2),f=u(3),g=Math.min(1,Math.max(0,(1.18-e)/.63)),v=Math.max(0,Math.min(1,(n-7.06)/(pr-7.06))),p=v*v*(3-2*v),h=1+.24*g;d.sub(m).multiplyScalar(h).add(m);let x=Math.max(0,1-n/3.95);if(g>0){let y=x*x*(3-2*x);m.x+=y*g*1.35,m.y+=.12*y*g}if(t){let y=la(e,!0),_=la(2,!1);d.addScaledVector(y.eye.sub(_.eye.clone().sub(_.target).multiplyScalar(h).add(_.target)),p),m.addScaledVector(y.target.sub(_.target),p)}return{eye:d,target:m,focusAt:f}}function tm(n,e,{kind:t,floor:i,front:s,boutique:r,mobile:o,aspect:a=1.8}){if(n.updateWorldMatrix(!0,!1),r){let l=e.worldToLocal(n.localToWorld(new L(.3317,i+.353,s+.109))),u=o?2.7*Math.max(1.05,.64/Math.max(.32,a)):2.7;return{target:l,yaw:-.85,pitch:.3284,distance:u}}let c=e.worldToLocal(n.localToWorld(new L(t==="gift"?-.23:-.09,i+.2,s+.45)));return c.y+=.13,{target:c,yaw:r?.13:.09,pitch:.32,distance:o?2.75:2.55}}function Vh(n){let e=Math.min(1,Math.max(0,n));return e*e*e*(10+e*(-15+6*e))}function nm(n,e,t,i){return i?Math.min(t,1.25,Math.sqrt(105e4/(n*e))):Math.min(t,n<760?1.32:1.55)}var im=["x","z","y"],sm=.002;function rm(n,e){let t=n.matrixWorld.clone().invert(),i=t.clone().multiply(e.matrixWorld),s=(u,d)=>new xn(new L(...u),new L(...d)).applyMatrix4(i),r=e.userData.boutique,o=[...n.userData.focusVolumes,...n.userData.alleyWalls||[],r?s([-3.72,0,-4.47],[3.72,3.98,.02]):s([-3.78,0,-2.46],[3.78,4.81,0]),s([-3.7,.44,0],[-.77,2.52,.83]),s([.77,.44,0],[3.7,2.52,.83]),s([-.76,0,0],[.76,2.42,.67]),s([-3.73,2.42,.2],[-1.18,2.77,.96]),s([1.18,2.42,.2],[3.73,2.77,.96]),s([-1.65,2.48,.65],[1.68,3.72,1.065]),...r?Array.from({length:9},(u,d)=>{let m=-4.68+d*.567,f=m+.567;return s([-4.04,3.84,m],[4.04,5.98-.76*Math.abs((m+f)*.5+2.13)+.18,f])}):[s([-3.66,4.79,-2.61],[3.66,5.23,.06])]].map(u=>u.clone().expandByScalar(.2)),a=new L,c=new L,l=new L;return function(d,m,f){c.copy(m).applyMatrix4(t),a.copy(d||m).applyMatrix4(t),a.y=Math.max(.22,a.y),c.y=Math.max(.22,c.y),l.subVectors(c,a);let g=Math.abs(l.x)>=Math.abs(l.z)?im:["z","x","y"];for(let v of g){let p=c[v];for(let h of o)im.every(x=>x===v||a[x]>h.min[x]&&a[x]<h.max[x])&&(p>a[v]&&a[v]<=h.min[v]&&p>h.min[v]&&(p=h.min[v]-sm),p<a[v]&&a[v]>=h.max[v]&&p<h.max[v]&&(p=h.max[v]+sm));a[v]=p}return f.copy(a).applyMatrix4(n.matrixWorld)}}function om(n,e,t,i,{quality:s=18}={}){let r=new L(2.46,2.38,1.92),o=r.clone().multiplyScalar(.5),a=new L(.42,o.y,.12),c=new Kt({defines:{SMOKE_STEPS:s},uniforms:{eye:{value:new L},halfBox:{value:o},chimneyOffset:{value:a},time:{value:1.75}},transparent:!0,depthWrite:!1,depthTest:!0,side:Bt,forceSinglePass:!0,vertexShader:`
   varying vec3 localSurface;
   void main(){localSurface=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
   varying vec3 localSurface;
   uniform vec3 eye,halfBox,chimneyOffset;
   uniform float time;
   float hash3(vec3 p){
    p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);
    return fract((p.x+p.y)*p.z);
   }
   float noise3(vec3 p){
    vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(mix(hash3(i),hash3(i+vec3(1.,0.,0.)),f.x),
                   mix(hash3(i+vec3(0.,1.,0.)),hash3(i+vec3(1.,1.,0.)),f.x),f.y),
               mix(mix(hash3(i+vec3(0.,0.,1.)),hash3(i+vec3(1.,0.,1.)),f.x),
                   mix(hash3(i+vec3(0.,1.,1.)),hash3(i+vec3(1.,1.,1.)),f.x),f.y),f.z);
   }
   float density(vec3 p){
    vec3 q=p+chimneyOffset;
    float h=q.y;
    float shape=smoothstep(.004,.094,h)*(1.-smoothstep(1.48,2.35,h));
    vec2 center=vec2(.115*h+.162*h*h,.067*h);
    center+=h*vec2(sin(h*3.1-time*.84)*.073,sin(h*3.3+time*.69)*.051);
    float radius=.143+h*.209;
    float d=length((q.xz-center)*vec2(.93,1.15))/radius;
    float falloff=1.-smoothstep(.15,1.29,d);
    if(falloff<.003)return 0.;
    vec3 flow=q*vec3(3.14,2.66,3.14)+vec3(-time*.14,-time*.86,time*.09);
    float low=noise3(flow),high=noise3(flow*2.15+vec3(2.3,-time*.28,3.9));
    float billows=smoothstep(.20,.80,low*.77+high*.23);
    float boxFade=1.-smoothstep(.88,.999,max(abs(p.x)/halfBox.x,abs(p.z)/halfBox.z));
    return shape*falloff*boxFade*(.29+billows*.94)*(1.-min(.46,h*.174));
   }
   void main(){
    bool inside=all(lessThan(abs(eye),halfBox));
    if((!inside&&!gl_FrontFacing)||(inside&&gl_FrontFacing))discard;
    vec3 ray=normalize(localSurface-eye);
    vec3 inv=1./max(abs(ray),vec3(.00001))*mix(vec3(-1.),vec3(1.),step(vec3(0.),ray));
    vec3 a=(-halfBox-eye)*inv,b=(halfBox-eye)*inv;
    vec3 mn=min(a,b),mx=max(a,b);
    float begin=max(0.,max(mn.x,max(mn.y,mn.z)));
    float end=min(mx.x,min(mx.y,mx.z));
    float stepLen=(end-begin)/float(SMOKE_STEPS);
    if(stepLen<=0.)discard;
    vec4 accum=vec4(0.);
    float offset=.44+.12*hash3(vec3(floor(gl_FragCoord.xy),0.));
    for(int i=0;i<SMOKE_STEPS;i++){
     vec3 p=eye+ray*(begin+(float(i)+offset)*stepLen);
     float rho=density(p);
     if(rho>.006){
      float h=p.y+chimneyOffset.y;
      float alpha=1.-exp(-rho*stepLen*3.22);
      float cool=smoothstep(.02,.85,h);
      vec3 tint=mix(vec3(.44,.366,.321),vec3(.49,.545,.64),cool);
      float light=.92+smoothstep(-.13,.53,p.x)*.18-rho*.18;
      accum.rgb+=(1.-accum.a)*alpha*tint*light;
      accum.a+=(1.-accum.a)*alpha;
      if(accum.a>.81)break;
     }
    }
    if(accum.a<.004)discard;
    gl_FragColor=vec4(accum.rgb/max(.001,accum.a),min(.81,accum.a));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `}),l=new je(new Ct(r.x,r.y,r.z),c);return l.name="Fumo volumetrico \xB7 comignolo",l.position.set(e+a.x,t+a.y,i+a.z),l.onBeforeRender=(u,d,m)=>{let f=c.uniforms.eye.value;m.getWorldPosition(f),l.worldToLocal(f),c.uniformsNeedUpdate=!0},n.add(l),{update(u){c.uniforms.time.value=u*.001},mesh:l}}var Uc=["#ffbd68","#ff554c","#65d8a1","#83bfff"];function am(n,e,t,{mobile:i=!1}={}){let s=[],r=[],o=[];for(let[l,u,d,m=!1]of e){let f=l.startsWith("porta"),g=l.startsWith("retro"),v=new $o("#ffc380",f?17:g?22:14,4.35,Math.PI*.365,.75,2);v.name="Lanterna \xB7 "+l,v.position.set(...u),v.target.position.set(u[0]+d[0]*.37,.37,u[2]+d[2]*.37),v.castShadow=!0;let p=v.shadow,h=i?384:512;p.mapSize.set(h,h),p.camera.near=.23,p.camera.far=4.35,p.bias=-18e-5,p.normalBias=.011,p.intensity=.93,p.autoUpdate=!1,p.needsUpdate=!0,n.add(v,v.target),s.push(v),m&&r.push(v)}let a=new Set,c=[[-2.65,3.8,.43],[0,3.8,.43],[2.65,3.8,.43],[-2.53,3.8,-4.65],[.15,3.8,-4.65],[2.54,3.8,-4.65],[-3.97,4.72,-1.7],[3.97,4.72,-1.7],[.17,4.78,.047]];for(let[l,u,d]of c){let m=null,f=.9;for(let y of t){if(a.has(y)||y[4]<0)continue;let _=Math.hypot(y[0]-l,y[1]-u,y[2]-d);_<f&&(m=y,f=_)}if(!m)continue;a.add(m);let[g,v,p,,h]=m,x=new ci(Uc[h],h===0?1:1.04,1.26,2);x.name="Riflesso di un lume della ghirlanda",x.position.set(g,v,p),n.add(x),o.push(x)}return{lanterns:s,accents:o,invalidateFlap(){for(let l of r)l.shadow.needsUpdate=!0}}}function lm({box:n,ball:e,line:t,cone:i,put:s,light:r,lantern:o,stock:a,rnd:c}){let{darkBrass:l,gold:u,fir:d,fir2:m,holly:f,white:g,canvas:v,lanternGlass:p,red:h,green:x}=a,y=new qt;y.moveTo(0,0),y.lineTo(.035,.025),y.lineTo(.04,.05),y.lineTo(.066,.065),y.lineTo(.069,.089),y.lineTo(.098,.112),y.lineTo(.074,.115),y.lineTo(.071,.138),y.lineTo(.041,.125),y.lineTo(.029,.143),y.lineTo(.011,.117),y.lineTo(-.015,.116),y.lineTo(-.008,.078),y.lineTo(-.03,.07),y.lineTo(-.013,.044),y.closePath();function _(A,k,P,b=1){for(let M=0;M<3;M++){let N=(M-1)*1.05,W=M===1?m:d,H=new hn(y,{depth:.006,bevelEnabled:!1});H.scale(b,b,b),s(H,W,A+(M-1)*.025*b,k,P,0,0,N)}for(let[M,N]of[[-.025,0],[.025,-.006],[.003,.036]])e(A+M*b,k+N*b,P+.029*b,.022*b,.021*b,.021*b,f,6)}function I(A,k,P,b=1,M=0){for(let N of[-1,1]){let W=new qt;W.moveTo(0,0),W.bezierCurveTo(N*.056,.015,N*.174,.1,N*.199,.054),W.bezierCurveTo(N*.231,0,N*.193,-.061,N*.151,-.047),W.bezierCurveTo(N*.103,-.041,N*.039,-.013,0,0),W.closePath();let H=new hn(W,{depth:.016,bevelEnabled:!0,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:6});H.scale(b,b,b),s(H,v,A,k,P,0,M,N*-.14);let E=new qt;E.moveTo(0,0),E.lineTo(N*.032,-.114),E.lineTo(N*.086,-.202),E.lineTo(N*.105,-.161),E.lineTo(N*.15,-.164),E.quadraticCurveTo(N*.105,-.068,N*.072,.012),E.closePath();let B=new hn(E,{depth:.008,bevelEnabled:!1,curveSegments:5});B.scale(b,b,b),s(B,h,A,k-.007*b,P-.01*b,0,M,N*.16)}e(A,k,P+.018*b,.046*b,.039*b,.036*b,f,7)}I(0,4.85,.163,.96),_(-.99,4.658,.105,.76),_(.99,4.658,.105,.76);for(let A of[-1,1]){let k=A*3.48;A>0&&(I(k,.39,1.158,.62,A*.11),_(3.7,.57,1.05,.72),_(3.32,.53,1.15,.59)),_(A*3.41,2.38,1.015,.72),_(A*1.3,2.39,.988,.71);for(let N=0;N<5;N++){let W=A*(2.92+N*.14),H=3.78-Math.abs(Math.sin(N*.52))*.083;N===2&&I(W,H-.019,.558,.53),(N===0||N===4)&&_(W,H,.533,.65)}for(let[N,W]of[[4.13,.36],[4.13,-4.6],[5.91,-2.14]]){let H=A*(N>5?3.94:3.74);s(new Vt(.098,.114,.066,8),l,H,N,W),e(H,N+.066,W,.079,.062,.079,u,7),i(H,N+.15,W,.061,.118,u),e(H,N+.208,W,.023,.024,.023,u,6)}n(A*.78,2.46,.651,.121,.205,.048,l),e(A*.78,2.531,.681,.019,.019,.012,u,6),t([[A*.78,2.533,.676],[A*.78,2.585,.755],[A*.78,2.56,.822],[A*.78,2.493,.825]],l,.016);let P=A*3.87,b=1.98,M=.861;n(A*3.66,b+.278,.53,.141,.182,.056,l),t([[A*3.64,b+.31,.55],[A*3.7,b+.44,.64],[A*3.84,b+.397,.83],[P,b+.278,M]],l,.019),t([[A*3.66,b+.225,.58],[A*3.73,b+.26,.73],[A*3.82,b+.298,.833]],l,.013),i(P,b+.177,M,.137,.085,l),e(P,b+.219,M,.065,.028,.068,g,6),s(new Vt(.103,.07,.193,4,1,!1,Math.PI*.25),p,P,b+.041,M),s(new Vt(.077,.09,.053,4,1,!1,Math.PI*.25),l,P,b-.073,M),e(P,b-.106,M,.028,.035,.028,u,6);for(let N of[-1,1])for(let W of[-1,1])t([[P+N*.056,b-.054,M+W*.056],[P+N*.074,b+.128,M+W*.074]],l,.009);o("angolo "+(A<0?"sinistro":"destro"),[P,b+.041,M],[0,0,1])}_(-.485,2.273,.652,.53),_(.485,2.273,.652,.53);for(let A=0;A<9;A++){let k=.19+A*.109,P=2.103+.042*Math.sin(A/8*Math.PI);e(k,P,-4.62-c()*.021,.082,.043,.058,A%2?d:m,6),A%3===0&&r(k+.028,P+.007,-4.684,.018)}n(.52,1.96,-4.571,.22,.076,.019,x)}var ca=["#985342","#9b5745","#a35545","#a5604a","#914c3b","#ae6350"];function cm(n,e){let t=new pt;t.name="Bottega isolata",t.rotation.y=-Math.PI*.25,t.userData.focusVolumes=[],t.userData.alleyWalls=[],n.add(t),n.background=new Je("#142232"),n.fog=new Zs("#27394d",.041);let i=new pt;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,t.add(i);let s=hs(e),r=s("neve",16,16),o=new je(new bt(200,200),new Rt({color:"#a9bdd3",...r}));o.rotation.x=-Math.PI*.5,o.position.set(0,-.055,0),o.receiveShadow=!0,i.add(o);let a=new pt;a.position.set(0,0,1.08),i.add(a);let c=new qt;for(let h=0;h<78;h++){let x=h/78*Math.PI*2,y=1+.031*Math.sin(h*.9)+.023*Math.sin(h*.31),_=Math.cos(x)*5.35*y,I=Math.sin(x)*3.15*y;h?c.lineTo(_,I):c.moveTo(_,I)}c.closePath();let l=new oi(c),u=l.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,u.getX(h)/10+.5,u.getY(h)/7+.5);let d=new je(l,new Rt({color:"#756e68",...s("pietra",3.3,3.8),metalness:.03}));d.position.y=-.018,d.rotation.x=-Math.PI*.5,d.receiveShadow=!0,a.add(d);let m=431,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,g=new Rt({color:"#bdcde0",...s("neve",1.8,1.8)}),v=new xi(new _n(1,10,6),g,124),p=new At;for(let h=0;h<v.count;h++){let x=h/124*6.283+(f()-.5)*.045,y=.96+f()*.12;p.position.set(Math.cos(x)*5.35*y,-.028,Math.sin(x)*3.15*y),p.rotation.set(0,x-.5,0),p.scale.set(.28+f()*.39,.014+f()*.035,.21+f()*.34),p.updateMatrix(),v.setMatrixAt(h,p.matrix)}return v.receiveShadow=!0,a.add(v),t}function um(n,e){let t=n.root;t.userData.boutique=!0;let i=62879,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(S,F=1,O=1)=>{let Y=new _i().load(e(S));return Y.colorSpace=_t,Y.anisotropy=4,(F!==1||O!==1)&&(Y.wrapS=Y.wrapT=ii,Y.repeat.set(F,O)),Y},o=hs(e),a=o("legno",1.25,1.1),c=(S,F={})=>new Rt({color:S,roughness:.77,...F}),l={plank:ca.map(S=>c(S,{...a,emissive:"#713126",emissiveIntensity:.2})),dark:c("#684334",{...a}),red:c("#a94e37",{...a,emissive:"#52251d",emissiveIntensity:.17}),green:c("#527064",{map:r("legno.webp",1.7,1.7)}),gold:c("#c99653",{metalness:.29,roughness:.42}),stone:c("#a19689",{...o("pietra",1.3,1.2),bumpScale:.031}),mortar:c("#574c4a"),slate:c("#626071",{...o("ardesia",3.1,2.4)}),white:c("#d4dfef",{...o("neve",3.5,3.8)}),shadeSnow:c("#bccddd",o("neve",1.7,1.4)),fir:c("#374a35",{roughness:.93}),fir2:c("#526148",{roughness:.91}),holly:c("#9e2924",{roughness:.66}),lanternGlass:c("#ffce8b",{emissive:"#ffac55",emissiveIntensity:1.54,roughness:.52}),darkBrass:c("#493b37",{metalness:.31,roughness:.61}),canvas:c("#9a2c30",{roughness:.93,...a}),pane:c("#ffc078",{emissive:"#ffa43d",emissiveIntensity:1.04,roughness:.52})},u=new as("#ffddc3",.37);u.position.set(6.7,7.8,10.3),u.target.position.set(0,3.2,-1.2),t.add(u,u.target);let d=new as("#a9c5ed",.64);d.position.set(-5.3,9,-7.2),d.target.position.set(0,2.1,-2),t.add(d,d.target);let m=new Ko("#d4c7c9",.14);t.add(m);let f=new Map,g=new At;function v(S,F,O=0,Y=0,R=0,Z=0,X=0,ee=0){let he=S.index?S.toNonIndexed():S;g.position.set(O,Y,R),g.rotation.set(Z,X,ee),g.updateMatrix(),he.applyMatrix4(g.matrix),f.has(F)||f.set(F,[]),f.get(F).push(he)}let p=(S,F,O,Y,R,Z,X,ee=0,he=0,we=0)=>v(new Ct(Y,R,Z),X,S,F,O,ee,he,we),h=(S,F,O,Y,R,Z,X,ee=8)=>v(new _n(1,ee,5).scale(Y,R,Z),X,S,F,O),x=(S,F,O,Y,R,Z,X=0)=>v(new ri(Y,R,9),Z,S,F,O,0,0,X),y=(S,F,O=.026)=>v(new os(new Vn(S.map(Y=>new L(...Y))),Math.max(4,S.length*2),O,5,!1),F);function _(S){let F=S[0].length,O=[],Y=[],R=[];for(let X=0;X<S.length;X++)for(let ee=0;ee<F;ee++)if(O.push(...S[X][ee]),Y.push(ee/(F-1),1-X/(S.length-1)),ee&&X){let he=X*F+ee;R.push(he-F-1,he-1,he,he-F-1,he,he-F)}let Z=new Et;return Z.setAttribute("position",new st(O,3)),Z.setAttribute("uv",new st(Y,2)),Z.setIndex(R),Z.computeVertexNormals(),Z}for(let S of[-1,1]){for(let F=0;F<25;F++){let O=-.08-F*.168;p(S*3.607,2.05,O,.034,3.23,.155,l.plank[Math.floor(s()*ca.length)])}for(let F of[-.08,-1.3,-3.35,-4.2])p(S*3.654,2.14,F,.11,3.69,.122,l.green);for(let F of[.57,2.88,3.84])p(S*3.658,F,-2.1,.14,.12,4.31,l.green);for(let F=0;F<3;F++)for(let O=0;O<13;O++){let Y=-.18-O*.322+(F%2?.06:0),R=.095+F*.165;p(S*3.637+s()*.02*S,R,Y,.105,.13+s()*.034,.219+s()*.046,l.stone,0,.03*(s()-.5),0)}}for(let S of[-1,1])for(let F=0;F<16;F++){let O=.81+F*.17;p(S*O,2.85,.024,.153,2.05,.043,l.plank[F%ca.length])}for(let S=0;S<44;S++)p(-3.52+S*.163,2.02,-4.341,.152,3.28,.034,l.plank[Math.floor(s()*ca.length)]);for(let S of[.59,2.77,3.86])p(0,S,-4.38,7.23,.11,.15,l.green);for(let S of[-3.52,3.52])p(S,2.08,-4.37,.13,3.7,.127,l.green);for(let S=0;S<3;S++)for(let F=0;F<22;F++)p(-3.5+F*.323+S%2*.058,.1+S*.159,-4.368,.236+s()*.044,.119+s()*.037,.103,l.stone,0,.1*(s()-.5),0);let I=l.white.clone();I.side=Bt;let A=l.slate.clone();A.side=Bt;function k(S){let F=[],O=[];for(let R=0;R<=18;R++){let Z=R/18,X=5.81-1.91*Math.pow(Z,.94),ee=-2.13+S*2.5*Z,he=[],we=[];for(let Ke=0;Ke<=36;Ke++){let rt=Ke/36,vt=(rt-.5)*8.06,ht=.048*Math.sin(rt*19+Z*5)+.028*Math.cos(rt*46+Z*8);he.push([vt,X+.042*Math.cos(rt*6)+ht*.31,ee]);let Gt=.08*Math.sin(rt*20)+.053*Math.cos(rt*51),ct=.055+.026*Math.sin(rt*26+Z*17)+.019*Math.cos(rt*53+Z*31)+.03*(1-Z);we.push([vt*.994,X+ct+.05+ht,ee+S*(Z>.79?Gt*Math.pow(Z,4):0)])}F.push(he),O.push(we)}v(_(F),A),v(_(O),I);for(let R=0;R<140;R++){let Z=(s()-.5)*7.87,X=.05+s()*.94,ee=-2.13+S*(2.49*X),he=5.81-1.91*Math.pow(X,.94);Math.sin(Z*5.6+X*13)+Math.sin(Z*12.7-X*18)>1.02?p(Z,he+.067,ee,.18+s()*.23,.026,.13+s()*.15,l.slate,S*.65,0,(s()-.5)*.1):R%3===0&&h(Z,he+.09,ee,.15+s()*.13,.033+s()*.037,.1+s()*.15,l.white)}for(let R=0;R<51;R++){let Z=-3.94+R*.158,X=-2.13+S*(2.52+.044*Math.sin(R*.74));h(Z,3.94+s()*.066,X,.105+s()*.12,.07+s()*.07,.18+s()*.047,l.white,6)}p(0,3.875,-2.13+S*2.43,8.05,.155,.14,l.green)}k(1),k(-1),y([[-3.97,5.91,-2.13],[0,5.94,-2.13],[3.97,5.91,-2.13]],l.white,.092);function P(S,F,O,Y=.09){let R=new qt;S.forEach(([X,ee],he)=>he?R.lineTo(X,ee):R.moveTo(X,ee)),R.closePath();let Z=new hn(R,{depth:Y,bevelEnabled:!1});v(Z,F,0,0,O)}for(let S of[-1,1]){let Y=_([[[S*3.65,3.88,.33],[S*3.65,5.8,-2.13],[S*3.65,3.88,-4.61]],[[S*3.65,3.88,.33],[S*3.65,3.88,-2.13],[S*3.65,3.88,-4.61]]]),R=l.red.clone();R.side=Bt,v(Y,R);for(let Z=0;Z<22;Z++){let X=.2-Z*.211,ee=5.71-.75*Math.abs(X+2.13),he=3.9;ee>he&&p(S*3.667,(ee+he)*.5,X,.04,ee-he,.184,l.plank[Z%6])}for(let Z of[-1,1]){let X=Z===1?.36:-4.65;y([[S*3.88,3.91,X],[S*3.9,5.86,-2.13]],l.green,.091),y([[S*3.9,4.01,X],[S*3.93,5.96,-2.13]],l.white,.095)}}let b=l.red.clone();b.side=Bt;let M=c("#ffe2bc",{map:r("bottega/abbaino.webp"),emissiveMap:r("bottega/abbaino.webp"),emissive:"#ffd69c",emissiveIntensity:.43});function N(S,F,O=!1){let Y=F?1:-1,R=F?-.34:-3.86,Z=O?1.31:.65,X=O?6.24:5.82,ee=F?3.96:4.08,he=X-(O?.47:.58),we=(ct,Xe,tt)=>[S+ct,Xe,R+Y*tt];P([[S-Z,ee],[S+Z,ee],[S+Z,he],[S,X],[S-Z,he]],l.red,F?R-.14:R-.06,.23);let Ke=F?-.77:.71,rt=R+Y*.148,vt=R-Y*(Math.abs(Ke)+.065),ht=ct=>X-.53*Math.pow(Math.abs(ct)/(Z+.15),1.06)+(O?.125*Math.sin(Math.abs(ct)/(Z+.15)*Math.PI):0);for(let ct of[-1,1]){let Xe=S+ct*(Z-.045),tt=ht(ct*(Z-.045))-.018,He=F?ee-.066:ee-.08,Ie=new Et;Ie.setAttribute("position",new st([Xe,He,rt,Xe,tt,rt,Xe,tt-.36,vt,Xe,He,vt],3)),Ie.setAttribute("uv",new st([0,0,0,1,1,1,1,0],2)),Ie.setIndex([0,1,2,0,2,3]),Ie.computeVertexNormals(),v(Ie,b);for(let ot=0;ot<7;ot++){let It=ot/6,yt=rt+(vt-rt)*It,zt=tt-.36*It;p(Xe+ct*.011,(He+zt)*.5,yt,.04,zt-He,.132,l.plank[(ot+3)%ca.length])}y([[Xe,tt,rt],[Xe,tt-.36,vt]],l.green,.034),p(Xe+ct*.009,(He+tt)*.5,rt,.074,tt-He,.1,l.green)}P([[S-Z+.035,ee-.052],[S+Z-.035,ee-.052],[S+Z-.035,he-.37],[S,X-.39],[S-Z+.035,he-.37]],l.red,vt-.035,.076),p(S,ee-.06,(rt+vt)*.5,2*Z-.06,.11,Math.abs(rt-vt)+.031,l.dark);for(let ct=0;ct<Math.ceil(Z*13);ct++){let Xe=-Z+.06+ct*.146;if(Xe>Z-.015)continue;let tt=he+(X-he)*(1-Math.abs(Xe)/Z);tt>ee&&p(S+Xe,(tt+ee)/2,R+Y*.104,.139,tt-ee,.038,l.plank[ct%6])}for(let ct of[-1,1]){let Xe=[],tt=[];for(let Ie=0;Ie<=7;Ie++){let ot=Ie/7,It=[],yt=[];for(let zt=0;zt<=14;zt++){let kt=zt/14,Jt=ct*kt*(Z+.15),Un=X-.53*Math.pow(kt,1.06)+(O?.125*Math.sin(kt*Math.PI):0)-.36*ot,wi=R+Y*(.22-ot*(Math.abs(Ke)+.28));It.push([S+Jt,Un,wi]),yt.push([S+Jt,Un+.087+.022*Math.sin(kt*41+ot*15),wi])}Xe.push(It),tt.push(yt)}v(_(Xe),A),v(_(tt),I);let He=Array.from({length:9},(Ie,ot)=>{let It=ot/8;return we(ct*It*(Z+.15),X-.53*Math.pow(It,1.06)+(O?.125*Math.sin(It*Math.PI):0),.237)});y(He,l.green,.075),y(He.map(([Ie,ot,It])=>[Ie,ot+.071,It+Y*.019]),l.white,.06)}let Gt=R+Y*.117;if(!O){let ct=4.78+(F?.17:0),Xe=new je(new bt(.71,.81),M);Xe.position.set(S,ct,Gt+Y*.075),Xe.rotation.y=F?0:Math.PI,t.add(Xe),p(S,ct,Gt,.88,.95,.077,l.green),p(S,ct-.477,Gt+Y*.065,1.03,.092,.28,l.green),p(S,ct-.422,Gt+Y*.065,1.05,.048,.29,l.white);for(let tt of[-.39,0,.39])p(S+tt,ct,Gt+Y*.128,.038,.86,.06,l.red);for(let tt of[-.33,-.095,.148,.36])p(S,ct+tt,Gt+Y*.13,.775,.034,.06,l.red)}x(S,X+.16,R,.079,.173,l.gold),h(S,X+.082,R,.105,.05,.083,l.gold)}N(-2.39,!0),N(0,!0,!0),N(2.39,!0),N(-1.64,!1),N(1.48,!1);let W=2.16,H=-3.37;p(W,5.74,H,.65,1.94,.72,l.mortar);for(let S=0;S<10;S++)for(let F=0;F<3;F++){let O=4.88+S*.175,Y=W+(F-1)*.198+S%2*.028,R=H+(F-1)*.215;for(let Z of[-1,1])p(Y,O,H+Z*.368,.179,.137,.072,l.stone,0,0,(s()-.5)*.06),p(W+Z*.331,O,R,.078,.139,.186,l.stone,0,(s()-.5)*.07,0)}p(W,6.65,H,.81,.157,.875,l.stone),p(W,6.76,H,.83,.079,.89,l.white),v(new Vt(.206,.24,.25,15),l.red,W,6.93,H),v(new ai(.205,.063,7,18),l.red,W,7.067,H,Math.PI*.5);let E=[r("bottega/vetrina-sinistra.webp"),r("bottega/vetrina-destra.webp")];function B(S,F){let O=new pt;t.add(O);let Y=c("#56382a"),R=c("#ffe0a2",{map:E[F],emissiveMap:E[F],emissive:"#ffc479",emissiveIntensity:.39,roughness:.45,side:Bt}),Z=S,X=2.55,ee=.54,he=2.37,we=He=>.78+.306*Math.sin(Math.PI*He),Ke=new je(_(Array.from({length:8},(He,Ie)=>Array.from({length:22},(ot,It)=>{let yt=It/21;return[Z+(yt-.5)*X,he-Ie/7*(he-ee),we(yt)]}))),R);O.add(Ke);let rt=new Rt({color:"#43564b",metalness:.13,roughness:.65}),vt=[];function ht(He,Ie,ot,It,yt,zt){let kt=new Ct(It,yt,zt);kt.translate(He,Ie,ot),vt.push(kt.toNonIndexed())}for(let He=0;He<=4;He++){let Ie=He/4;ht(Z+(Ie-.5)*X,(ee+he)*.5,we(Ie)+.025,He%2===0?.052:.041,he-ee,.043)}for(let He of[ee,ee+.43,ee+.91,ee+1.35,he])for(let Ie=0;Ie<21;Ie++){let ot=Ie/21,It=(Ie+1)/21,yt=Z+(ot-.5)*X,zt=Z+(It-.5)*X,kt=we(ot)+.032,Jt=we(It)+.032,Un=new Ct(Math.hypot(zt-yt,Jt-kt)+.004,He===ee||He===he?.077:.04,.05);Un.rotateY(-Math.atan2(Jt-kt,zt-yt)),Un.translate((yt+zt)/2,He,(kt+Jt)/2),vt.push(Un.toNonIndexed())}let Gt=new je(us(vt),rt);O.add(Gt),vt.forEach(He=>He.dispose());for(let He=0;He<11;He++){let Ie=He/10,ot=we(Ie);p(Z+(Ie-.5)*X,.3,ot,.228,.5,.092,l.red,0,-Math.atan(.34*Math.cos(Ie*Math.PI)),0),p(Z+(Ie-.5)*X,.56,ot+.013,.229,.074,.24,l.green),h(Z+(Ie-.5)*X,.604,ot+.038,.18,.043,.15,l.white)}let ct=[],Xe=[];for(let He=0;He<=9;He++){let Ie=He/9,ot=[],It=[];for(let yt=0;yt<=42;yt++){let zt=yt/42,kt=Math.sin(zt*Math.PI),Jt=[Z+(zt-.5)*(2.64+.18*Ie),2.838-.382*Ie+.054*kt-.015*Math.cos(zt*10*2*Math.PI),.17+Ie*(.65+.37*kt)];ot.push(Jt),It.push([Jt[0],Jt[1]+.045+.023*Math.sin(zt*37+Ie*18),Jt[2]-(Ie>.6?.08*Math.sin(zt*29)**2:0)])}ct.push(ot),Xe.push(It)}let tt=l.canvas.clone();tt.side=Bt,v(_(ct),tt),v(_(Xe.slice(0,9)),I);for(let He=0;He<11;He++){let Ie=He/10;h(Z+(Ie-.5)*2.82,2.456+.062*Math.sin(Ie*Math.PI),.835+.365*Math.sin(Ie*Math.PI),.137,.09,.037,l.canvas),He%2===0&&Oe(Z+(Ie-.5)*2.62,2.418+.055*Math.sin(Ie*Math.PI),.813+.34*Math.sin(Ie*Math.PI),.025)}for(let He of[-1,1]){let Ie=Z+He*X/2,ot=.391;p(Ie,.297,ot,.082,.585,.792,l.red),p(Ie,1.477,ot,.074,1.891,.789,l.green),p(Ie,2.411,ot,.088,.132,.804,l.green);let It=new je(new bt(.589,1.666),R);It.rotation.y=He*Math.PI/2,It.position.set(Ie+He*.043,1.465,.409),t.add(It);for(let Jt of[.102,.425,.735])p(Ie+He*.046,1.452,Jt,.105,1.813,.052,l.green);for(let Jt of[.555,.975,1.422,1.889,2.376])p(Ie+He*.054,Jt,.416,.105,.052,.748,l.green);p(Ie+He*.052,.582,.416,.136,.096,.79,l.green),p(Ie+He*.055,.64,.416,.144,.034,.8,l.white);let yt=new Et,zt=Z+He*1.322,kt=Z+He*1.413;yt.setAttribute("position",new st([zt,2.823,.17,kt,2.442,.817,zt,2.406,.17],3)),yt.setAttribute("uv",new st([0,1,1,0,0,0],2)),yt.computeVertexNormals(),v(yt,tt),y([[zt,2.821,.175],[kt,2.446,.822]],l.red,.032)}return p(Z,.045,.434,2.55,.09,.897,l.stone),p(Z,2.389,.422,2.57,.101,.868,l.dark),O}let V=[],q=[],U=new Je;function K(S,F,O,Y,R,Z,X){h(S,F,O,Y*.57,R*.65,Z*.66,X,6);for(let ee=0;ee<31;ee++){let he=ee*2.399963+s()*.41,we=(s()-.5)*Math.PI,Ke=.73+s()*.63,rt=Math.cos(he)*Math.cos(we),vt=Math.sin(we),ht=Math.sin(he)*Math.cos(we),Gt=S+rt*Y*Ke,ct=F+vt*R*Ke,Xe=O+ht*Z*Ke,tt=S+rt*Y*.3,He=F+vt*R*.29,Ie=O+ht*Z*.3,ot=.009+s()*.007;V.push(tt+ht*ot,He+(ee%2?ot:-ot),Ie-rt*ot,Gt,ct,Xe,tt-ht*ot,He-(ee%2?ot:-ot),Ie+rt*ot),U.setHSL(.204+s()*.09,.23+s()*.29,.16+s()*.19),q.push(U.r*.73,U.g*.73,U.b*.73,U.r,U.g,U.b,U.r*.62,U.g*.62,U.b*.62)}}let $=[],te=[...n.porchFixtures],pe=Uc.map(S=>c(S,{emissive:S,emissiveIntensity:1.72,roughness:.5}));function Oe(S,F,O,Y=.031){let R=($.length+Math.floor($.length/7))%4;h(S,F,O,Y,Y*1.1,Y,pe[R],6),$.push([S,F,O,Y,R])}function J(S,F,O){te.push([S,F,O]),$.push([...F,.047,-1])}let ne=B(-2.24,0);B(2.24,1);function j(S,F,O,Y){let R=r(S<0?"bottega/fianco-sinistro.webp":"bottega/fianco-destro.webp"),Z=c("#ffe6c8",{map:R,emissiveMap:R,emissive:"#ffcb88",emissiveIntensity:.49}),X=new je(new bt(O-.13,Y-.14),Z);X.rotation.y=S*Math.PI*.5,X.position.set(S*3.774,1.66,F),t.add(X),p(S*3.681,1.67,F,.158,Y+.16,O+.22,l.dark);for(let ee of[-1,1]){p(S*3.73,1.67,F+ee*(O*.5+.047),.238,Y+.11,.12,l.green);for(let he of[-1,1])p(S*3.722,1.67+he*(Y*.5+.035),F+ee*O*.18,.218,.088,O*.39,l.green)}for(let ee of[-.52,0,.52])p(S*3.807,1.67,F+ee*O,.086,Y+.01,.048,l.green);for(let ee of[-.51,-.14,.2,.51])p(S*3.812,1.67+ee*Y,F,.092,.051,O+.062,l.green);p(S*3.847,1.63-Y/2,F,.33,.09,O+.24,l.green),p(S*3.847,1.697-Y/2,F,.36,.045,O+.28,l.white),p(S*3.783,1.76+Y/2,F,.28,.11,O+.22,l.green),p(S*3.79,1.834+Y/2,F,.29,.055,O+.24,l.white)}j(-1,-2.18,1.72,2.06),j(1,-2.32,1.71,2.01);let re=-4.425;p(.6,1.01,re,1.12,1.91,.145,l.dark),p(.6,1,re-.086,.93,1.82,.044,l.green);for(let S=0;S<6;S++)p(1.02-.168*S,1,re-.12,.151,1.78,.045,l.plank[(S+2)%6]);for(let S of[1.17,.045])p(S,1.05,re-.09,.105,2.01,.172,l.green);for(let S of[.14,1.89])p(.6,S,re-.14,1.06,.105,.1,l.green);p(.6,1,re-.148,.063,1.99,.049,l.green,0,0,-.46),p(.6,2.024,re-.1,1.18,.069,.29,l.white),h(.255,.95,re-.2,.043,.044,.035,l.gold),p(-2.03,1.81,re,.82,1.08,.14,l.green);let Se=new je(new bt(.63,.91),M);Se.rotation.y=Math.PI,Se.position.set(-2.03,1.81,re-.088),t.add(Se);for(let S of[-1.73,-2.03,-2.34])p(S,1.82,re-.12,.046,.99,.052,l.green);for(let S of[1.39,1.74,2.09,2.27])p(-2.03,S,re-.12,.69,.038,.05,l.green);function Ae(S,F,O){let Y=(R,Z,X)=>[S+R*Math.cos(O)+X*Math.sin(O),Z,F-R*Math.sin(O)+X*Math.cos(O)];for(let R of[-.21,.21])y([Y(R,.035,0),Y(R,1.487,.38)],l.dark,.044);for(let R=0;R<7;R++){let Z=.16+R*.18,X=.38*Z/1.49;y([Y(-.213,Z,X),Y(.213,Z,X)],l.plank[R%6],.027)}}Ae(2.52,-4.98,0),Ae(4.05,-3.55,-Math.PI*.5);function Ce(S,F,O=.47){p(S,.5*O,F,O,O,O,l.dark);for(let Y of[-.43,.43])for(let R of[-.43,.43])p(S+Y*O,.5*O,F+R*O,.078,O,.065,l.plank[3]);p(S,.5*O,F-.51*O,.045,O*1.2,.049,l.plank[2],0,0,.68),p(S,.5*O,F+.51*O,.045,O*1.2,.049,l.plank[2],0,0,-.68),h(S,.52*O,F,O*.53,.052,O*.53,l.white)}Ce(-1.48,-4.88,.56),Ce(-2.08,-4.93,.44),Ce(-3.52,-5.01,.37);function Ge(S,F){let O=Array.from({length:9},(Y,R)=>new Me(.17+.047*Math.sin(R/8*Math.PI),R/8*.58));v(new Go(O,12),l.plank[2],S,.035,F);for(let[Y,R]of[[.13,.205],[.5,.205],[.605,.171]])v(new ai(R,.024,5,14),l.darkBrass,S,Y,F,Math.PI*.5);h(S,.628,F,.181,.036,.187,l.white)}Ge(1.91,-4.91),Ge(3.91,-2.97);function ce(S,F,O,Y){let R=Y[2]<0,Z=Y[0],X=Y[2];p(S-Z*.24,F+.22,O-X*.24,R?.12:.033,.22,R?.033:.12,l.darkBrass),y([[S-Z*.24,F+.3,O-X*.24],[S-Z*.1,F+.38,O-X*.1],[S,F+.29,O],[S,F+.255,O]],l.darkBrass,.016),x(S,F+.21,O,.142,.107,l.darkBrass),h(S,F+.255,O,.071,.042,.074,l.white),v(new Vt(.116,.083,.234,4,1,!1,Math.PI/4),l.lanternGlass,S,F+.015,O);for(let ee of[-1,1])for(let he of[-1,1])y([[S+ee*.06,F-.086,O+he*.063],[S+ee*.085,F+.127,O+he*.087]],l.darkBrass,.011);p(S,F-.117,O,.148,.037,.15,l.darkBrass),J(R?"retro":Z<0?"fianco sinistro":"fianco destro",[S,F+.015,O],Y)}ce(-3.92,1.99,-.75,[-1,0,0]),ce(3.92,1.99,-.88,[1,0,0]),ce(1.55,1.93,-4.71,[0,0,-1]);function ge(S,F,O,Y=!0){Y&&(v(new Vt(.216*O,.156*O,.301*O,12),l.stone,S,.146*O,F),h(S,.28*O,F,.198*O,.049*O,.2*O,l.white));for(let R=0;R<6;R++){let Z=(.4-.05*R)*O,X=(.3+.138*R+(Y?.215:0))*O;x(S,X,F,Z,.38*O,R%2?l.fir2:l.fir,(R%2-.5)*.09);for(let ee=0;ee<7;ee++){let he=ee*2.39+R,we=(.56+s()*.35)*Z;h(S+Math.cos(he)*we,X-.083*O+s()*.036,F+Math.sin(he)*we,.093*O,.045*O,.091*O,l.white,6),Y&&ee%3===0&&R<5&&Oe(S+Math.cos(he)*Z,X-.083*O,F+Math.sin(he)*Z,.015*O)}}}ge(3.51,1.14,1.04),ge(-3.81,-4.48,1.01,!1),ge(3.81,-4.44,1.18,!1),ge(-3.92,-.42,.78,!1);for(let S of[-1,1])for(let F=0;F<72;F++){let O=-3.83+F*.107,Y=S===1?.32:-4.55,R=3.8-.1*Math.abs(Math.sin(F*.17));if(K(O,R+(s()-.5)*.097,Y+s()*.07,.15,.11+s()*.038,.13,F%3?l.fir:l.fir2),F%4===0&&Oe(O,R-s()*.068,Y+S*.1,.023+s()*.009),F%7===0&&h(O+.028,R+.06,Y+S*.092,.077,.037,.064,l.white,6),F%9===0)for(let Z=0;Z<3;Z++)h(O+Z*.027,R+.012,Y+S*.111,.024,.023,.023,l.holly,6)}for(let S of[-1,1])for(let F=0;F<33;F++){let O=-.08-F*.127,Y=3.93+.68*(2.11-Math.abs(O+2.13));K(S*3.88,Y,O,.145,.12,.15,F%2?l.fir:l.fir2),F%4===0&&Oe(S*3.986,Y-.035,O,.022)}for(let S=0;S<26;S++){let F=S/25,O=(F-.5)*2.76,Y=6.01-.67*Math.pow(Math.abs(O)/1.52,1.27);K(O,Y,-.172,.142,.112,.129,S%3?l.fir:l.fir2),S%3===0&&Oe(O,Y-.047,-.053,.026)}for(let S=0;S<31;S++){let F=S/30,O=(F-.5)*2.87,Y=4.32+.51*Math.sin(F*Math.PI);if(K(O,Y,-.063,.148,.115,.149,S%2?l.fir:l.fir2),S%3===0&&Oe(O,Y-.07,.047,.021+s()*.013),S%7===0)for(let R=0;R<3;R++)h(O+R*.027,Y,.076,.026,.027,.025,l.holly,6)}let z=3.78,ze=z*682/2048,ve=new qt;Ec.forEach(([S,F],O)=>O?ve.lineTo((S-.5)*z,(F-.5)*ze):ve.moveTo((S-.5)*z,(F-.5)*ze)),ve.closePath();let xe=3.42,_e=1.21;v(new hn(ve,{depth:.133,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1}),c("#6f4127",{...a,metalness:.17}),0,xe,_e-.149);let Ve=r("insegna-santa-hd.webp");v(new bt(z,ze),c("#fff5e0",{map:Ve,emissiveMap:Ve,emissive:"#ffdb9c",emissiveIntensity:.46,alphaTest:.16}),0,xe,_e+.003);for(let S of[-1.12,1.11])y([[S,xe+.12,.105],[S,xe+.3,.41],[S,xe+.23,.75],[S,xe+.075,_e-.039]],l.darkBrass,.034),y([[S,xe-.25,.105],[S,xe-.12,.43],[S,xe-.105,.74],[S,xe-.17,_e-.048]],l.darkBrass,.028),p(S,xe,.092,.13,.48,.12,l.green);lm({box:p,ball:h,line:y,cone:x,put:v,light:Oe,lantern:J,stock:l,rnd:s});let Re=new Et;Re.setAttribute("position",new st(V,3)),Re.setAttribute("color",new st(q,3)),Re.computeVertexNormals();let D=new je(Re,c("#ffffff",{vertexColors:!0,side:Bt,roughness:.98}));D.receiveShadow=!0,t.add(D);let T=am(t,te,$,{mobile:innerWidth<760}),oe=document.createElement("canvas");oe.width=oe.height=42;let ue=oe.getContext("2d"),me=ue.createRadialGradient(21,21,0,21,21,21);me.addColorStop(0,"rgba(255,255,255,0.88)"),me.addColorStop(.24,"rgba(255,255,255,.55)"),me.addColorStop(.52,"rgba(255,255,255,.14)"),me.addColorStop(1,"rgba(255,255,255,0)"),ue.fillStyle=me,ue.fillRect(0,0,42,42);let de=new jt(oe);de.colorSpace=_t;let De=new tr().copy(new bt(1,1));De.instanceCount=$.length,De.setAttribute("srcPos",new Pn(new Float32Array($.flatMap(S=>S.slice(0,3))),3)),De.setAttribute("srcSize",new Pn(new Float32Array($.map(S=>S[3]*(S[4]<0?7.4:5.7))),1)),De.setAttribute("srcColor",new Pn(new Float32Array($.flatMap(S=>new Je(S[4]<0?"#ffc078":Uc[S[4]]).toArray())),3));let Pe=new je(De,new Kt({uniforms:{glow:{value:de}},vertexShader:"attribute vec3 srcPos,srcColor;attribute float srcSize;varying vec2 p;varying vec3 c;void main(){p=uv;c=srcColor;vec4 v=modelViewMatrix*vec4(srcPos,1.);v.xy+=position.xy*srcSize;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform sampler2D glow;varying vec2 p;varying vec3 c;
 void main(){gl_FragColor=vec4(c,texture2D(glow,p).a*.73);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,transparent:!0,blending:Mi,depthWrite:!1}));Pe.frustumCulled=!1,t.add(Pe);for(let[S,F]of f){let O=us(F);if(O){let Y=new je(O,S);Y.receiveShadow=!0,Y.castShadow=S!==l.lanternGlass&&!pe.includes(S),Y.castShadow||(Y.userData.noShadow=!0),t.add(Y)}F.forEach(Y=>Y.dispose())}let Ne=c("#34493b",{...a,roughness:.72,emissive:"#192f23",emissiveIntensity:.25}),et=new je(new fr(2.63,1.78,.44,3,.026),Ne);et.name="Scocca opaca del registro",et.position.z=-.202,et.receiveShadow=!0,n.glass.add(et),et.visible=!1;let be=new je(new bt(2.48,1.76),new kn({visible:!1}));be.position.z=.058,be.userData.command="boutique-panel",n.glass.add(be);function ke(S){ne.visible=!S,et.visible=S}let $e=om(t,W,7.105,H,{quality:innerWidth<760?14:18}),Q=n.animate;return n.animate=S=>{Q?.(S),$e.update(S)},n.boutique={menu:ke,panelHit:be,lighting:T,name:"Santa Claus Toys \xB7 Bottega isolata"},n}function hm(n,{asset:e=v=>v,still:t=!1,portrait:i=!1,opened:s=!1,fixtureUI:r=!1,cinema:o=!1,boutique:a=!1,boutiqueUI:c=!1,sleighTour:l=!1,intro:u=!1,openingShot:d=!1,registerEnabled:m=!1,onMagic:f=()=>{},testSkipDraw:g=!1}={}){let v=t||matchMedia("(prefers-reduced-motion: reduce)").matches,p=!t&&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1),h=new Js,x=new yn(43,1,.1,85),y=new Tc({alpha:!0,antialias:!p,powerPreference:"high-performance"});y.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.32:1.55)),y.toneMapping=Bl,y.toneMappingExposure=1.145,y.shadowMap.enabled=!0,y.shadowMap.type=Rl,y.shadowMap.autoUpdate=!1,y.shadowMap.needsUpdate=!0,y.outputColorSpace=_t,y.domElement.setAttribute("aria-hidden","true"),n.append(y.domElement);let _=a?cm(h,e):Np(h,e),I=Fp(_,e,{standalone:a}),A=Bp(y,x,{quietHorizon:a,sampleBudget:p?0:4,compact:p});a&&um(I,e);let k=a?Up(I.root):null;h.updateMatrixWorld(!0);let P=!t||r?Jp(I.glass,{demo:r,christmas:a}):null;P?.refresh();let b=!1,M=!1,N=null;function W(){if(!P||!a||M)return;M=!0;let C=()=>{try{N=Ip(y,h,I.glass,P.group),P.setBrassReflection(N.texture)}catch(G){console.warn("Riflessi del pannello non disponibili",G)}yt=!0};t?C():typeof requestIdleCallback=="function"?requestIdleCallback(C,{timeout:850}):setTimeout(C,240)}let H=!a||r||c||m,E=null,B=document.getElementById("register-magic");function V(C){I.boutique&&(b=C,I.boutique.menu(C),P&&(P.group.visible=C))}a&&V(c);let q=new L(0,1.05,.05),U=new L,K=new L,$=!1,te=1,pe=1,Oe=0,J=-.13,ne=J,j=.17,re=j,Se=1,Ae=1,Ce=6,Ge={triangles:0,calls:0},ce=null,ge=new WeakMap,z=document.querySelector("#boardFace"),ze=document.querySelector("#windowGifts"),ve=document.querySelector("#doorKnob"),xe=document.querySelector("#stage"),_e=document.querySelector("#read-envelope"),Ve=document.querySelector("#mailbox");function Re(){let C=xe?.getBoundingClientRect(),G=C?C.top+C.height*.5:pe*.66;Oe=$?-pe*.04:pe*.035}let D=I.root.getWorldQuaternion(new Rn).invert(),T=rm(_,I.root),oe=new L,ue=new L,me=new L,de=new L,De=new L,Pe=new L,Ne=new L,et=new L,be=new L,ke=new L,$e=new L,Q=!1,S=!0,F=0,O=null,Y=u&&a&&!t&&!v&&!l?0:null,R=!1,Z=document.getElementById("opening"),X=document.getElementById("opening-title"),ee=()=>{let C=($?Math.max(8.6,6.28*pe/te):7.6)*Se,G=Math.cos(j),fe=Math.sin(j),Te=Math.sin(J),Le=Math.cos(J),Ze=($?-.82:-.46)+De.x,ut=($?.84:.77)+De.z,Lt=($?1.54:1.75)+De.y;q.set(Ze,Lt,ut).applyMatrix4(I.root.matrixWorld),ue.set(Te*G,fe,Le*G),oe.set(Ze+ue.x*C,Lt+ue.y*C,ut+ue.z*C).applyMatrix4(I.root.matrixWorld),T(Q?x.position:null,oe,x.position),Q=!0,me.copy(ue).transformDirection(I.root.matrixWorld).negate(),x.up.set(-Te*fe,G,-Le*fe).transformDirection(I.root.matrixWorld),x.lookAt(de.copy(x.position).add(me)),x.setViewOffset(te,pe,0,Oe,te,pe),x.updateMatrixWorld()},he=()=>{let C=n.getBoundingClientRect();ce=C,te=Math.max(1,C.width),pe=Math.max(1,C.height);let G=nm(te,pe,devicePixelRatio,p);G!==F&&(F=G,y.setPixelRatio(G)),y.setSize(te,pe),A.resize(G/Math.min(devicePixelRatio,te<760?1.32:1.55)),$=te<760||te/pe<.92||i,x.fov=o?$?57:47:$?55:42,x.updateProjectionMatrix(),Re(),Y!==null?(S=!1,lo(Y,!0)):S&&(o||a)?(S=!1,a&&d&&!l?(Ce=lo(pr,!0),R=!0):su()):(S=!1,ee())};new ResizeObserver(he).observe(n),!t&&xe&&new ResizeObserver(()=>{Re(),ee()}).observe(xe);function we(C,G,fe=30,Te=30){if(!C)return;let Le=ce||n.getBoundingClientRect(),Ze=Le.left+(G.x*.5+.5)*Le.width,ut=Le.top+(.5-G.y*.5)*Le.height,Lt=Math.round(Math.min(Le.right-Te,Math.max(Le.left+fe,Ze))),Ee=Math.round(Math.min(Le.bottom-43,Math.max(Le.top+43,ut))),ft=ge.get(C);(!ft||ft[0]!==Lt||ft[1]!==Ee)&&(ge.set(C,[Lt,Ee]),C.style.setProperty("--pin-x",Lt+"px"),C.style.setProperty("--pin-y",Ee+"px"))}let Ke=[[-1.31,.85],[1.31,.85],[1.31,-.85],[-1.31,-.85]],rt=[[-1.17,.23],[1.17,.23],[1.17,-.23],[-1.17,-.23]],vt=[[-.28,.205],[.28,.205],[.28,-.205],[-.28,-.205]];he();function ht(C,G,fe,Te,Le,Ze){let ut=new L(0,0,1).transformDirection(C.matrixWorld),Lt=x.position.clone().sub(C.getWorldPosition(new L));if(ut.dot(Lt)<.095)return G&&G.style.visibility!=="hidden"&&(G.style.visibility="hidden"),null;let Ee=fe.map(([Fs,u0])=>(U.set(Fs,u0,Te).applyMatrix4(C.matrixWorld).project(x),[(U.x*.5+.5)*te,(.5-U.y*.5)*pe]));if(!G)return Ee;let[[ft,Dt],[un,wn],[Yi,Zi],[Ei,sn]]=Ee,vs=un-Yi,Md=Ei-Yi,bd=ft-un+Yi-Ei,Sd=wn-Zi,Td=sn-Zi,wd=Dt-wn+Zi-sn,lu=vs*Td-Md*Sd;if(Math.abs(lu)<.002||Math.max(...Ee.map(Fs=>Fs[0]))<0||Math.min(...Ee.map(Fs=>Fs[0]))>te)return G.style.visibility="hidden",Ee;let cu=(bd*Td-Md*wd)/lu,uu=(vs*wd-bd*Sd)/lu,o0=un-ft+cu*un,a0=wn-Dt+cu*wn,l0=Ei-ft+uu*Ei,c0=sn-Dt+uu*sn,Ad="matrix3d("+[o0/Le,a0/Le,0,cu/Le,l0/Ze,c0/Ze,0,uu/Ze,0,0,1,0,ft,Dt,0,1].map(Fs=>Fs.toFixed(7)).join(",")+")";return G.style.transform!==Ad&&(G.style.transform=Ad),G.style.visibility!=="visible"&&(G.style.visibility="visible"),Ee}let Gt=()=>ht(I.glass,null,Ke,.065,440,290),ct=341,Xe=()=>(ct=Math.imul(ct,1664525)+1013904223>>>0)/4294967296,tt=(C,G=.55,fe=0,Te={})=>new Rt({color:C,roughness:G,metalness:fe,...Te}),He=(C,G=.012,fe,Te)=>Ie(new os(new Vn(C.map(Le=>new L(...Le))),Math.max(10,C.length*2),G,5,!1),fe,0,0,0,Te),Ie=(C,G,fe=0,Te=0,Le=0,Ze=ln)=>{let ut=new je(C,G);return ut.position.set(fe,Te,Le),Ze.add(ut),ut},ot=C=>{let G=document.createElement("canvas");G.width=G.height=512,C(G.getContext("2d"));let fe=new jt(G);return fe.colorSpace=_t,fe.anisotropy=Math.min(8,y.capabilities.getMaxAnisotropy()),fe},It=C=>{let G=new _i().load(e(C),()=>{yt=!0});return G.colorSpace=_t,G.anisotropy=Math.min(8,y.capabilities.getMaxAnisotropy()),G},yt=!0,zt=ot(C=>{C.fillStyle="#be2223",C.fillRect(0,0,512,512);let G=C.createLinearGradient(0,0,512,0);G.addColorStop(0,"#2d111a"),G.addColorStop(.045,"#6b151b"),G.addColorStop(.12,"#b02123"),G.addColorStop(.53,"#bf2729"),G.addColorStop(.88,"#b32325"),G.addColorStop(.976,"#6d211e"),G.addColorStop(1,"#35141b"),C.fillStyle=G,C.fillRect(0,0,512,512);for(let fe=0;fe<6500;fe++){let Te=Xe()*512,Le=Xe()*512,Ze=Math.min(Te,512-Te),ut=Ze<55&&Xe()>Ze/58;C.fillStyle=ut?"#29182099":fe%3?"#3e131032":"#ffd09d30",C.fillRect(Te,Le,1+Xe()*(ut?4:2),1+Xe()*2)}for(let fe=0;fe<180;fe++){let Te=Xe()*512,Le=Xe()*512;C.strokeStyle=fe%2?"#ffd3a62d":"#50152166",C.lineWidth=.35+Xe()*.65,C.beginPath(),C.moveTo(Te,Le),C.lineTo(Te+Xe()*12,Le+1+Xe()*4),C.stroke()}}),kt=hs(e)("smalto",1,1),Jt=tt("#fff1e0",.38,.22,{...kt,map:zt}),Un=tt("#591821",.55,.29),wi=tt("#b7282f",.36,.19,kt),Yc=tt("#29171d",.87,.08,{side:Bt}),Zc=tt("#f9efce",.48),fa=tt("#a81d27",.28),Jc=tt("#493126",.9),ln=new pt;ln.scale.setScalar(.37),ln.position.set(a?-4.24:-1.04,.031,a?1.77:1.67),I.root.add(ln);let w=new pt;ln.add(w),h.updateMatrixWorld(!0);let se=.74,ae=.83,le=.68,ie=2.14,ye=1.1,Ue=[[-se,0],[se,0],[se,ae],...Array.from({length:31},(C,G)=>{let fe=(G+1)*Math.PI/31;return[se*Math.cos(fe),ae+le*Math.sin(fe)]}),[-se,0]];function We(C=1){let G=new qt;return Ue.forEach(([fe,Te],Le)=>Le?G.lineTo(fe*C,Te*C):G.moveTo(fe*C,Te*C)),G.closePath(),G}function qe(C,G,fe=0){let Te=[],Le=[],Ze=[],ut=Ue.slice(1,-1);ut.push(Ue.at(-1));for(let Ee=0;Ee<ut.length;Ee++){let[ft,Dt]=ut[Ee];if(Te.push(ft*C,Dt+fe,-ye,ft*C,Dt+fe,ye),Le.push(0,Ee/(ut.length-1),1,Ee/(ut.length-1)),Ee){let un=Ee*2;Ze.push(un-2,un-1,un,un-1,un+1,un)}}let Lt=new Et;Lt.setAttribute("position",new st(Te,3)),Lt.setAttribute("uv",new st(Le,2)),Lt.setIndex(Ze),Lt.computeVertexNormals(),Ie(Lt,G,0,ie,0,w)}Jt.side=Bt,qe(1,Jt),qe(.97,Yc,-.019),Ie(new Ct(1.48,.06,2.2),wi,0,ie-.035,0,w);let at=Ie(new oi(We()),Un,0,ie,-ye,w);at.rotation.y=Math.PI,Un.side=Bt;for(let C of[-ye,ye])He(Ue.slice(1).map(([G,fe])=>[G,ie+fe,C]),.027,Un,w);let lt=It("letters.png"),Qe=new Rt({map:lt,transparent:!0,alphaTest:.03,depthWrite:!1,roughness:.65,metalness:0,emissive:"#ffe4b2",emissiveIntensity:.07});for(let C of[-1,1]){let G=Ie(new bt(1.44,.89),Qe,C*(se+.005),ie+.525,.12,w);G.rotation.y=C*Math.PI/2,G.name=C===1?"Scritta lato destro":"Scritta lato sinistro"}let nt=new pt;nt.position.set(0,ie-.013,ye+.015),w.add(nt),nt.rotation.x=s?Math.PI*.5:.035;let Pt=new hn(We(),{depth:.026,bevelEnabled:!0,bevelThickness:.009,bevelSize:.014,bevelSegments:1,curveSegments:2}),Ht=Ie(Pt,wi,0,0,0,nt);Ht.userData.command="mailbox",He(Ue.map(([C,G])=>[C,G,.032]),.014,Un,nt);for(let C of[-.49,.49]){let G=Ie(new Vt(.045,.045,.18,12),Un,C,ie-.035,ye+.025,w);G.rotation.z=Math.PI/2}let Yt=ot(C=>{C.fillStyle="#f8edd0",C.fillRect(0,0,512,512),C.fillStyle="#b42225";for(let G=-1;G<10;G++){let fe=G*100;C.beginPath(),C.moveTo(0,fe),C.lineTo(512,fe+100),C.lineTo(512,fe+150),C.lineTo(0,fe+50),C.closePath(),C.fill()}for(let G=0;G<8e3;G++)C.fillStyle=G%2?"#5c261e27":"#ffce9127",C.fillRect(Xe()*512,Xe()*512,1+Xe()*2,1+Xe()*2)});Ie(new Vt(.159,.153,2.15,44),tt("#fff3da",.44,.14,{...kt,map:Yt}),0,1.08,-.13),Ie(new Vt(.165,.173,.115,32),wi,0,2.12,-.13),Ie(new Vt(.82,.847,.047,48),wi,0,.085,-.14).scale.set(1,1,1.12);let it=Ie(new ai(.098,.021,8,24),wi,0,ie+ae+le+.094,-.12,w),en=[],Tt=[];for(let C=0;C<=31;C++){let G=C/31;for(let[fe,Te]of[[0,en],[Math.PI,Tt]])Te.push([.092*Math.sin(G*3.1)+.018*Math.cos(G*34+fe),ie+ae+le+.108-.087*G+.019*Math.sin(G*34+fe),-.12+.51*G])}He(en,.016,fa,w),He(Tt,.016,Zc,w);let qn=ot(C=>{C.fillStyle="#b31c22",C.fillRect(0,0,512,512),C.strokeStyle="#fff0d3",C.lineWidth=44;for(let G=-2;G<9;G++)C.beginPath(),C.moveTo(0,G*115),C.lineTo(512,G*115+235),C.stroke();for(let G=0;G<3500;G++)C.fillStyle=G%2?"#361d1d25":"#ffdbb935",C.fillRect(Xe()*512,Xe()*512,1+Xe()*3,1+Xe()*2)}),ms=tt("#fff1dc",.36,.2,{...kt,map:qn,side:Bt}),tn=new pt;tn.position.set(-se-.027,ie+.3,-.87),tn.rotation.y=-Math.PI/2,w.add(tn);let mn=new qt;mn.moveTo(-.088,0),mn.lineTo(.089,0),mn.lineTo(.089,1.38),mn.quadraticCurveTo(.089,1.44,.175,1.44),mn.lineTo(.34,1.44),mn.quadraticCurveTo(.41,1.44,.41,1.52),mn.lineTo(.41,1.68),mn.quadraticCurveTo(.404,1.75,.34,1.75),mn.lineTo(-.015,1.75),mn.quadraticCurveTo(-.09,1.75,-.09,1.67),mn.closePath();let Ot=new oi(mn,16),Sn=Ot.getAttribute("position"),On=Ot.getAttribute("uv");for(let C=0;C<Sn.count;C++)On.setXY(C,(Sn.getX(C)+.09)/.5,Sn.getY(C)/1.75);Ie(Ot,ms,0,0,0,tn);let Wt=new At,Nn=[],Us=new xi(new ri(.045,.28,4),tt("#355340",.9),106);ln.add(Us);for(let C=0;C<106;C++){let G=Xe()*Math.PI*2,fe=Math.sqrt(Xe())*.64;Wt.position.set(Math.cos(G)*fe,.12+Xe()*.17,-.03+Math.sin(G)*fe),Wt.rotation.set(.65+Xe()*1.7,G,-.2-Xe()*1.1),Wt.scale.setScalar(.6+Xe()*.61),Wt.updateMatrix(),Us.setMatrixAt(C,Wt.matrix),Us.setColorAt(C,new Je().setHSL(.27+Xe()*.1,.23+Xe()*.28,.2+Xe()*.21))}let Yn=new pt;Yn.position.set(-.34,.265,.32),Yn.rotation.set(.75,0,.43),ln.add(Yn),Ie(new _n(.19,12,10),tt("#453127",.95),0,0,0,Yn).scale.y=1.6;let $c=new xi(new _n(.074,7,5),tt("#6a5041",.84),45);Yn.add($c);for(let C=0;C<45;C++){let G=C*2.399,fe=C/44,Te=Math.sin((fe*.94+.04)*Math.PI)*.17;Wt.position.set(Math.cos(G)*Te,(fe-.46)*.51,Math.sin(G)*Te),Wt.rotation.set(.62,G,G),Wt.scale.set(.73+Xe()*.3,.47,.95+Xe()*.4),Wt.updateMatrix(),$c.setMatrixAt(C,Wt.matrix),$c.setColorAt(C,new Je(C%6===0?"#dfdbcd":"#825944"))}for(let[C,G,fe]of[[-.36,.52,.38],[-.12,.62,.48],[.34,.29,.12]])He([[C*.52,.14,fe*.53],[C*.87,G*.7,fe*.72],[C,G,fe]],.012,Jc,ln),Ie(new _n(.095,17,11),fa,C,G,fe);let Vm=ot(C=>{C.fillStyle="#c2cdc7",C.fillRect(0,0,512,512);for(let G=0;G<4e3;G++){let fe=Xe()*512,Te=Xe()*512;C.fillStyle=G%3?"#fbf8dc6c":"#566d7855",C.fillRect(fe,Te,1+Xe()*4,1+Xe()*4)}});Ie(new _n(1,34,11),tt("#aebfcb",.97,0,{map:Vm}),0,-.043,-.16).scale.set(.87,.111,.93);let Gm=ot(C=>{let G=C.createRadialGradient(256,256,2,256,256,251);G.addColorStop(0,"rgba(9,17,21,.75)"),G.addColorStop(.5,"rgba(11,17,20,.43)"),G.addColorStop(1,"rgba(11,17,20,0)"),C.fillStyle=G,C.fillRect(0,0,512,512)}),Hm=Ie(new bt(3,2.8),new kn({map:Gm,transparent:!0,depthWrite:!1}),.25,-.081,.12);Hm.rotation.x=-Math.PI/2;let Wm=new Zo("#a8c6ed","#63505b",.92);h.add(Wm);let Tn=new as("#ffcc95",2.73);Tn.position.set(-5.4,5.7,3.13).applyMatrix4(I.root.matrixWorld),Tn.target.position.set(.13,.96,1.48).applyMatrix4(I.root.matrixWorld),h.add(Tn,Tn.target),Tn.castShadow=!0,Tn.shadow.mapSize.set(innerWidth<760?1024:1536,innerWidth<760?1024:1536),Tn.shadow.camera.left=-5.3,Tn.shadow.camera.right=5.3,Tn.shadow.camera.top=5,Tn.shadow.camera.bottom=-4.4,Tn.shadow.camera.far=16,Tn.shadow.normalBias=.013,Tn.shadow.bias=-15e-5,Tn.shadow.radius=2.8,Tn.shadow.intensity=.84,I.root.traverse(C=>{C.isMesh&&C.material.isMeshStandardMaterial&&!C.material.transparent&&(C.receiveShadow=!0,C.parent===I.root&&!C.userData.noShadow&&(C.castShadow=!0))}),ln.traverse(C=>{C.isMesh&&C.material.transparent!==!0&&(C.castShadow=!0,C.receiveShadow=!0)});let ed=new as("#9fc5ff",.82);ed.position.set(4.4,5.5,-2.1).applyMatrix4(I.root.matrixWorld),h.add(ed);let pa=new ci("#ffad65",0,3.2,1.8);pa.position.set(0,ie+.59,ye+.15),w.add(pa);let xt=new pt,Xm=tt("#f3d9aa",.86),qm=tt("#8d292b",.62);w.add(xt),Ie(new Ct(.82,.55,.033),Xm,0,0,0,xt);let td=tt("#af905f",.8);He([[-.4,.26,.022],[0,-.1,.026],[.4,.26,.022]],.009,td,xt),He([[-.4,-.26,.021],[-.013,.028,.022],[.4,-.26,.021]],.007,td,xt),Ie(new _n(.072,12,8),qm,0,-.08,.026,xt).scale.z=.28;let Ym=ot(C=>{C.fillStyle="#efe2be",C.fillRect(0,0,512,512),C.strokeStyle="#993628",C.lineWidth=7,C.strokeRect(22,18,468,464),C.fillStyle="#72392e",C.textAlign="center",C.font="italic 65px Georgia",C.fillText("Polo Nord",255,268),C.font="42px Georgia",C.fillText("\u2726",254,155)}),Zm=Ie(new bt(.76,.49),new Rt({map:Ym,roughness:.79}),0,0,-.021,xt);Zm.rotation.y=Math.PI,xt.visible=!1;let Jm=[...xt.children],ma=new pt;xt.add(ma);let nd=It("cartolina-fronte-42.webp"),$m=tt("#fff5df",.83,0,{map:nd,emissive:"#ffedcd",emissiveMap:nd,emissiveIntensity:.13}),oo=tt("#d7ba88",.84);Ie(new Ct(.83*1198/1313,.83,.018),[oo,oo,oo,oo,$m,oo],0,0,.006,ma);function ga(C){ma.visible=C;for(let G of Jm)G.visible=!C}ga(!1);let cn=new pt;w.add(cn),cn.position.set(-.31,ie+.145,ye+.68),cn.scale.setScalar(.001);let Km=[tt("#902b36",.78),tt("#3b6558",.8),tt("#9f6b3b",.73)],ao=tt("#edb962",.43,.2),id=[];for(let C=0;C<3;C++){let G=new pt;cn.add(G);let fe=.43-C*.08,Te=.28-C*.045,Le=.43-C*.09;G.position.set(C*.13,C===0?0:C===1?.203:.414,-.056*C),G.rotation.y=(C-1)*.26,Ie(new Ct(fe,Te,Le),Km[C],0,0,0,G),Ie(new Ct(fe+.007,.032,.069),ao,0,Te*.5+.003,0,G),Ie(new Ct(.061,.032,Le+.007),ao,0,Te*.5+.004,0,G),Ie(new Ct(.062,Te+.014,.008),ao,0,0,Le*.5+.003,G),Ie(new Ct(.009,Te+.014,.069),ao,-fe*.5-.004,0,0,G);for(let Ze of[-1,1])He([[0,Te*.5+.027,0],[Ze*.07,Te*.5+.079,-.014],[Ze*.11,Te*.5+.063,.007],[0,Te*.5+.024,.01]],.012,ao,G);G.visible=!1,id.push(G)}let X_=Ie(new Ct(.53,.37,.45),new kn({visible:!1,transparent:!0}),.005,.06,.008,cn),va=0,ya=new Et,sd=[],Kc={value:0};for(let C=0;C<94;C++)sd.push((Xe()-.5)*12,Xe()*7-1,(Xe()-.5)*7);ya.setAttribute("position",new st(sd,3));let rd=new qr({color:"#fff5dd",size:.04,opacity:.61,transparent:!0,depthWrite:!1}),jc=new Float32Array(ya.attributes.position.count);for(let C=0;C<jc.length;C++)jc[C]=C;ya.setAttribute("flakeIndex",new $t(jc,1)),rd.onBeforeCompile=C=>{C.uniforms.snowTime=Kc,C.vertexShader=`uniform float snowTime; attribute float flakeIndex;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   float f=flakeIndex, speed=.23+mod(f,8.)*.035;
   transformed.y=6.4-mod(6.4-position.y+snowTime*speed,7.3);
   transformed.x=mod(position.x+6.+.07*snowTime+.20*sin(snowTime*.75+f),12.)-6.;`)};let od=new Fo(ya,rd);od.frustumCulled=!1,t||h.add(od);let Ai=s?Math.PI*.5:.035,gs=0,Zn=0,xa=0,gn=null,nn=null,q_=0,_a=NaN,Qc=0,eu=C=>C*C*(3-2*C),Ma=null;function lo(C,G=!1){let fe=C>=pr?la(te/pe,$):em(C,te/pe,$),Te=fe.eye.clone().sub(fe.target),Le=Math.atan2(Te.x,Te.z),Ze=tu(fe.target.x,fe.target.y,fe.target.z,Le,Math.atan2(Te.y,Math.hypot(Te.x,Te.z)),Te.length());return G&&(Q=!1),ne=J=Ze.yaw,re=j=Ze.pitch,Ae=Se=Ze.zoom,Pe.copy(Ze.pan),De.copy(Ze.pan),ee(),-fe.focusAt.applyMatrix4(I.root.matrixWorld).applyMatrix4(x.matrixWorldInverse).z}function ba(C=!1){Y!==null&&(Y=null,C||(Ce=lo(pr),R=!0),Z&&(Z.hidden=!0,Z.dataset.active="false"),X&&(X.dataset.visible="false"),yt=!0)}Y!==null&&Z&&(Z.hidden=!1,Z.dataset.active="true",document.getElementById("skip-opening")?.addEventListener("click",()=>ba()),window.addEventListener("keydown",C=>{C.key==="Escape"&&Y!==null&&(C.preventDefault(),ba())}));function tu(C,G,fe,Te,Le,Ze){return{yaw:Te,pitch:Le,zoom:Ze/($?Math.max(8.6,6.28*pe/te):7.6),pan:new L(C-($?-.82:-.46),G-($?1.54:1.75),fe-($?.84:.77))}}function nu(C,G){let fe=(Te,Le)=>Le+Math.atan2(Math.sin(Te-Le),Math.cos(Te-Le));ne=fe(C.yaw,J),re=fe(C.pitch,j),Ae=C.zoom,Pe.copy(C.pan),R=!1,O={from:{yaw:J,pitch:j,zoom:Se,pan:De.clone()},time:0,duration:G}}function jm(C="guide"){Ma={yaw:ne,pitch:re,zoom:Ae,pan:Pe.clone()};let G=tm(ln,I.root,{kind:C,floor:ie,front:ye,boutique:a,mobile:$,aspect:te/pe});nu(tu(G.target.x,G.target.y,G.target.z,G.yaw,G.pitch,G.distance),1.1)}function ad(){if(!Ma)return;let C=Ma;if(Ma=null,o||a){if(!H)return;E===null&&V(!0),ru();return}nu(C,1.1)}function Qm(C,G){if(gn)return gn.promise;if(nn)return Promise.resolve();ga(C==="guide"),jm(C),C==="guide"&&(xt.position.set(-.04,ie+.127,ye-.52),xt.rotation.set(-1.28,.022,-.055),xt.scale.setScalar(.96),xt.visible=!0);let fe,Te=new Promise(Le=>fe=Le);return gn={kind:C,elapsed:0,promise:Te,resolve:fe,signal:G,launched:!1},n.dataset.sequence="opening",y.shadowMap.needsUpdate=!0,Ai=Math.PI*.5,gs=.86,Te}function ld(C){xt.visible=!0;let G=eu(C);xt.position.set(-.03-.075*G,ie+.018+.09*Math.sin(Math.PI*G)+.31*(1-G),ye-.53+1.01*G),xt.rotation.set(-Math.PI*.5+.76*(1-G),.07*G,-.1*G),xt.scale.setScalar(.94)}function e0(C){if(!gn)return;let G=gn;G.elapsed+=C;let fe=v?.1:G.kind==="guide"&&a?1.1:.78,Te=v?.13:.88,Le=v?.06:.1;if(G.elapsed<fe){n.dataset.sequence="opening";return}if(G.launched||(G.launched=!0,G.signal?.()),G.kind==="guide"){gn=null,nn="guide",n.dataset.sequence="waiting",G.resolve();return}if(G.elapsed<fe+Te){if(n.dataset.sequence="delivery",G.kind!=="gift"||va<1)ld(Math.max(0,(G.elapsed-fe)/Te));else{let Ze=eu((G.elapsed-fe)/Te);cn.position.set(-.24,ie+.151+.095*Math.sin(Math.PI*Ze),ye-.39+.97*Ze)}return}n.dataset.sequence="arrived",G.kind==="gift"&&va>0?cn.position.set(-.24,ie+.151,ye+.58):ld(1),G.elapsed>=fe+Te+Le&&(gn=null,nn=G.kind,n.dataset.sequence="waiting",G.resolve())}function iu(C){O=null,ne+=C}function t0(){if(k&&l){let ut=Dp($),Lt=$?Math.max(ut.distance,8.2*pe/te):ut.distance;return{yaw:ut.yaw,pitch:ut.pitch,zoom:Lt/($?Math.max(8.6,6.28*pe/te):7.6),pan:new L(ut.target[0]-($?-.82:-.46),ut.target[1]-($?1.54:1.75),ut.target[2]-($?.84:.77))}}if(a&&!o){let ut=$?Math.max(8.6,6.28*pe/te):7.6,Lt=$?Math.max(14.2,7.77*pe/te+2.1):13.18;return{yaw:$?-.22:-.39,pitch:.16,zoom:Lt/ut,pan:new L(($?-.72:.1)-($?-.82:-.46),($?3.12:2.86)-($?1.54:1.75),-.82-($?.84:.77))}}if(!o)return{yaw:-.13,pitch:.17,zoom:1,pan:new L};let[C,G,fe]=$?[-3.13,1.41,4.94]:[-4.12,1.38,4.02],[Te,Le,Ze]=$?[-.5,1.69,1.54]:[-.32,1.7,1.52];return{yaw:Math.atan2(C-Te,fe-Ze),pitch:Math.atan2(G-Le,Math.hypot(C-Te,fe-Ze)),zoom:Math.hypot(C-Te,G-Le,fe-Ze)/($?Math.max(8.6,6.28*pe/te):7.6),pan:new L(Te-($?-.82:-.46),Le-($?1.54:1.75),Ze-($?.84:.77))}}function su(){ba(!0),R=!1;let C=t0();O=null,Q=!1,ne=J=C.yaw,re=j=C.pitch,Ae=Se=C.zoom,Pe.copy(C.pan),De.copy(C.pan),ee()}function ru(C=null){let[G,fe,Te]=[C?.x??(a?-2.35:-2.23),1.55,.91],Le=C?.yaw??(a?-.36:.06);nu(tu(G,fe,Te,Le,C?.pitch??(a?.18:.14),C?.radius??($?a?Math.max(5.36,2.4*pe/te+.96):4.95:a?4:3.6)),.95)}function Sa(C,G){if(!Number.isFinite(C)||!Number.isFinite(G))return;O=null;let fe=2*Math.tan(x.fov*Math.PI/360)*x.position.distanceTo(q)/pe;Ne.setFromMatrixColumn(x.matrixWorld,0),et.setFromMatrixColumn(x.matrixWorld,1),be.copy(Ne).multiplyScalar(-C*fe).addScaledVector(et,G*fe),ke.copy(x.position).add(be),T(x.position,ke,$e),Pe.add(be.subVectors($e,x.position).applyQuaternion(D))}let xr=new nr,cd=new Me,ud=[];ln.traverse(C=>{C.isMesh&&C!==Ht&&C.parent!==xt&&C.parent!==cn&&C.material?.transparent!==!0&&ud.push(C)});let n0=_.children.filter(C=>C.isMesh&&C.material?.transparent!==!0);function Ta(C){for(let G=C;G;G=G.parent)if(!G.visible)return!1;return!0}let hd=$p(x,{town:_,shop:I.root,mailbox:ln,envelope:xt,parcels:cn,ui:P,isVisible:Ta,nestedShop:a}),ou=new L(0,0,1.07).applyMatrix4(I.root.matrixWorld),dd="negozio",wa=[];xt.traverse(C=>{C.isMesh&&wa.push(C)}),cn.traverse(C=>{C.isMesh&&wa.push(C)});function Aa(C,G){let fe=ce||n.getBoundingClientRect();cd.set((C-fe.left)/fe.width*2-1,-((G-fe.top)/fe.height)*2+1),h.updateMatrixWorld(!0),xr.setFromCamera(cd,x),xr.far=x.far;let Te=P?.group.visible?P.hits():[];I.boutique&&H&&!nn&&!gn&&Te.push(I.boutique.panelHit),nn?(Te.push(...wa.filter(Ta)),nn==="gift"&&Te.push(Ht)):gn||Te.push(Ht);let Le=xr.intersectObjects(Te,!1),Ze=Le.find(Lt=>Ta(Lt.object));if(!Ze)return null;xr.far=Ze.distance-.007;let ut=xr.intersectObjects([...ud,...n0],!1).some(Lt=>Ta(Lt.object));return xr.far=x.far,ut?null:nn&&(wa.includes(Ze.object)||nn==="gift"&&Ze.object===Ht)?"read-envelope":Ze.object.userData.command||null}let Ns=document.querySelector("#santa-cue"),Jn=new L,fd=new L(1/0,0,0),pd=new Rn,md=-1/0,gd="",vd=0,yd=0,Ea=!1;function i0(C){if(!Ns)return;if(Y!==null){Bi(Ns,!1);return}let G=Ns.dataset.anchor||"",fe=[G,b,!!gn,nn,!!Zn].join("/");if(fe===gd&&te===vd&&pe===yd&&(C-md<120||fd.distanceToSquared(x.position)<1e-4&&pd.angleTo(x.quaternion)<.001))return;md=C,gd=fe,fd.copy(x.position),pd.copy(x.quaternion),vd=te,yd=pe;let Te;(G==="mailbox"||G==="register")&&!gn&&!nn&&!Zn?(nt.localToWorld(Jn.set(0,.64,.04)),Te="mailbox"):G==="delivery"&&nn&&((xt.visible?xt:cn).getWorldPosition(Jn),Te="read-envelope",nn==="gift"&&!xt.visible&&nt.localToWorld(Jn.set(0,.64,.04)));let Le=!1;if(Te?Ea=jp(x.position.distanceTo(Jn),Ea,$):Ea=!1,Te&&Ea){let Ze=ce||n.getBoundingClientRect();Jn.project(x);let ut=Ze.left+(Jn.x*.5+.5)*Ze.width,Lt=Ze.top+(.5-Jn.y*.5)*Ze.height;Le=Math.abs(Jn.x)<.985&&Math.abs(Jn.y)<.96&&Jn.z>-1&&Jn.z<1&&Aa(ut,Lt)===Te,Le&&(Jn.y-=14*2/Ze.height,we(Ns,Jn,Math.min(96,te*.48),Math.min(96,te*.48)))}Le&&Ns.dataset.position!=="anchored"&&(Ns.dataset.position="anchored"),Bi(Ns,Le,v,f)}if(xe&&!t){let C=new Map,G=!1,fe=0,Te=0,Le=0,Ze=null,ut=null;xe.addEventListener("click",Ee=>{if(!Ee.isTrusted||!ut)return;let ft=ut;if(ut=null,Math.hypot(Ee.clientX-ft.x,Ee.clientY-ft.y)>12)return;Ee.preventDefault(),Ee.stopImmediatePropagation();let Dt=ce||n.getBoundingClientRect();hd.cue(ft.action,(ft.x-Dt.left)/Dt.width*2-1,-((ft.y-Dt.top)/Dt.height)*2+1,performance.now()),ft.action==="mailbox"||ft.action==="read-envelope"?document.getElementById(ft.action)?.click():ft.action==="boutique-panel"?(V(!b),b&&ru()):P?.fire(ft.action)},!0),xe.style.touchAction="none",xe.addEventListener("touchmove",Ee=>{Ee.cancelable&&Ee.preventDefault()},{passive:!1}),xe.addEventListener("contextmenu",Ee=>{Ee.button===2&&Ee.pointerType!=="touch"&&Ee.preventDefault()}),xe.addEventListener("pointerdown",Ee=>{if(Y!==null||(R=!1,Ee.button<0||Ee.button>2||C.size>=2))return;let ft=Ee.shiftKey||Ee.button===1||Ee.button===2;if((Ee.pointerType==="touch"||Ee.button>0)&&Ee.preventDefault(),xe.setPointerCapture?.(Ee.pointerId),C.set(Ee.pointerId,{x:Ee.clientX,y:Ee.clientY,x0:Ee.clientX,y0:Ee.clientY,pan:ft}),C.size===1)ut=null,G=!1,fe=0,Ze=ft?null:Aa(Ee.clientX,Ee.clientY),P?.press(Ze);else if(C.size===2){G=!0,Ze=null,P?.press(null);let Dt=Array.from(C.values());fe=Math.hypot(Dt[0].x-Dt[1].x,Dt[0].y-Dt[1].y),Te=(Dt[0].x+Dt[1].x)*.5,Le=(Dt[0].y+Dt[1].y)*.5;for(let un of C.keys())xe.setPointerCapture?.(un)}xe.classList.add("orbit-grab")}),xe.addEventListener("pointermove",Ee=>{let ft=C.get(Ee.pointerId);if(!ft)return;let Dt=Ee.clientX-ft.x,un=Ee.clientY-ft.y;if(ft.x=Ee.clientX,ft.y=Ee.clientY,C.size>1){let wn=Array.from(C.values()),Yi=Math.hypot(wn[0].x-wn[1].x,wn[0].y-wn[1].y),Zi=(wn[0].x+wn[1].x)*.5,Ei=(wn[0].y+wn[1].y)*.5;fe>12&&Yi>12&&(Sa(Zi-Te,Ei-Le),Ae=co(Ae*fe/Yi,.29,2.38)),Te=Zi,Le=Ei,fe=Yi;return}!G&&Math.hypot(ft.x-ft.x0,ft.y-ft.y0)>7&&(G=!0,P?.press(null),xe.setPointerCapture?.(Ee.pointerId)),G&&(O=null,ft.pan||Ee.shiftKey?Sa(Dt,un):(iu(-Dt*.0086),re+=un*.006))});let Lt=Ee=>{let ft=C.delete(Ee.pointerId);if(P?.press(null),ft&&Ze&&!G&&!C.size&&Ee.type==="pointerup"){let Dt=Aa(Ee.clientX,Ee.clientY);Dt&&Dt===Ze&&(ut={action:Dt,x:Ee.clientX,y:Ee.clientY})}C.size||(Ze=null,xe.classList.remove("orbit-grab"))};xe.addEventListener("pointerup",Lt),xe.addEventListener("pointercancel",Lt),xe.addEventListener("lostpointercapture",Lt),xe.addEventListener("wheel",Ee=>{Ee.preventDefault(),Y===null&&(R=!1,O=null,Ae=co(Ae*Math.exp(Ee.deltaY*.0012),.29,2.38))},{passive:!1}),xe.tabIndex=0,xe.addEventListener("keydown",Ee=>{Y===null&&((Ee.key.startsWith("Arrow")||Ee.key==="+"||Ee.key==="-")&&(R=!1),Ee.shiftKey&&Ee.key.startsWith("Arrow")?(Sa(Ee.key==="ArrowLeft"?36:Ee.key==="ArrowRight"?-36:0,Ee.key==="ArrowUp"?36:Ee.key==="ArrowDown"?-36:0),Ee.preventDefault()):Ee.key.startsWith("Arrow")?(Ee.key==="ArrowUp"||Ee.key==="ArrowDown"?re+=Ee.key==="ArrowUp"?-.16:.16:iu(Ee.key==="ArrowLeft"?-.2:.2),Ee.preventDefault()):Ee.key==="+"||Ee.key==="-"?(Ae=co(Ae*(Ee.key==="+"?.82:1.22),.29,2.38),Ee.preventDefault()):Ee.key==="Home"&&su())})}function co(C,G,fe){return Math.max(G,Math.min(fe,C))}let au=new L;function xd(C){return C.project(x),[(C.x*.5+.5)*te,(.5-C.y*.5)*pe]}function s0(){return Ue.filter((C,G)=>G<Ue.length-1).map(([C,G])=>(au.set(C,G,.032).applyMatrix4(nt.matrixWorld).project(x),[(au.x*.5+.5)*te,(.5-au.y*.5)*pe]))}function Y_(C){C.set(-.12,2.95,.06).applyMatrix4(ln.matrixWorld).project(x)}function _d(){if(!nn||((xt.visible?xt:cn).getWorldPosition(U),U.project(x),U.z>1||U.z<-1))return null;let G=ce||n.getBoundingClientRect();return[G.left+(U.x*.5+.5)*G.width,G.top+(.5-U.y*.5)*G.height]}let r0=C=>{let G=Math.min(.1,(C-xa)/1e3||.016);if(document.hidden)return;if(Y!==null){Y=Math.min(pr,Y+G),xa=C;let sn=lo(Y);if(X){let vs=String(Y>1.02&&Y<4.62);X.dataset.visible!==vs&&(X.dataset.visible=vs)}Ce+=(sn-Ce)*Math.min(1,G*4.4),I.animate?.(C),Kc.value+=G,Ge=A.draw(h,Ce,.9,ou,C/1e3)??Ge,Y===pr&&ba();return}let fe=E!==null||O||gn||Zn>0||Math.abs(nt.rotation.x-Ai)>.025||Math.abs(re-j)+Math.abs(ne-J)+Math.abs(Ae-Se)>.001||De.distanceToSquared(Pe)>1e-6;if(!yt&&C-xa<(fe&&!v?14:31))return;xa=C,nt.rotation.x+=(Ai-nt.rotation.x)*Math.min(1,G*(v?18:9)),tn.rotation.z=-co(nt.rotation.x/(Math.PI*.5),0,1)*1.43,(!Number.isFinite(_a)||Math.abs(_a-nt.rotation.x)>.035&&C-Qc>102&&Math.abs(Ai-nt.rotation.x)<.035||Math.abs(_a-nt.rotation.x)>.17&&C-Qc>112)&&(y.shadowMap.needsUpdate=!0,I.boutique?.lighting.invalidateFlap(),_a=nt.rotation.x,Qc=C);let Te=!!O,Le=v?1:1-Math.exp(-G*9),Ze=J,ut=j,Lt=Se,Ee=De;if(O){let sn=O;sn.time+=G;let vs=v?1:Math.min(1,sn.time/sn.duration);Le=Vh(vs),Ze=sn.from.yaw,ut=sn.from.pitch,Lt=sn.from.zoom,Ee=sn.from.pan,vs===1&&(O=null)}let ft=Ps.lerp(Ze,ne,Le),Dt=Ps.lerp(ut,re,Le),un=Ps.lerp(Lt,Ae,Le),wn=Te||De.distanceToSquared(Pe)>1e-8;wn&&De.lerpVectors(Ee,Pe,Le),(wn||Math.abs(ft-J)+Math.abs(Dt-j)+Math.abs(un-Se)>1e-4)&&(J=ft,j=Dt,Se=un,ee()),e0(G),nn&&(xt.visible?xt.getWorldPosition(U):cn.getWorldPosition(U),U.project(x),we(_e,U,70,70)),E!==null&&(E+=G,B&&I.boutique&&(I.boutique.panelHit.getWorldPosition(U),U.project(x),U.y+=.13,we(B,U,70,70),E>.32&&E<2.38&&Bi(B,!0,v,f,1.6)),E>=.67&&!b&&V(!0),P&&b&&P.group.scale.setScalar(.971+.029*Vh((E-.67)/.88)),E>2.42&&(Bi(B,!1,v),E=null,P&&P.group.scale.setScalar(1))),P&&(P.refresh(),P.tick(G));let Yi=nt.rotation.x>1.3&&va>0&&(gn?.kind==="gift"&&gn.launched||nn==="gift")?1:0,Zi=cn.scale.x+(Yi-cn.scale.x)*Math.min(1,G*7);if(cn.visible=Zi>.012,cn.scale.setScalar(Math.max(.001,Zi)),gs>0?(gs=Math.max(0,gs-G*.72),pa.intensity=8*gs):pa.intensity=nt.rotation.x>1.3?.13:0,Zn>0&&!gn&&!nn){Zn+=G*.78;let sn=eu(Math.min(1,Zn));xt.visible=Zn<1,xt.position.set(-.1+.12*sn,ie+.018+Math.sin(sn*Math.PI)*.16,ye+.49-1*sn),xt.rotation.set(-Math.PI*.5+.7*sn,0,-.1*(1-sn)),xt.scale.setScalar(.94),Zn>=1&&(Zn=0,Ai=.035,ad())}i0(C),v||(Kc.value+=G);let Ei=R?{kind:"cassetta",distance:-ln.localToWorld(U.set(0,ie+.64,.44)).applyMatrix4(x.matrixWorldInverse).z}:hd.get(C,Se,gn?.kind||nn||(Zn?"letter":null));dd=Ei.kind,Ce+=(Ei.distance-Ce)*Math.min(1,G*(v?18:3.75)),v||I.animate?.(C),Ge=A.draw(h,Ce,.87,ou,v?0:C/1e3)??{calls:y.info.render.calls,triangles:y.info.render.triangles},yt=!1,P?.group.visible&&(!p||!fe)&&W()};return Y!==null&&(Ce=lo(0,!0)),g||y.setAnimationLoop(r0),{...t?{freezeFrame(){y.setAnimationLoop(null)},frameRegisterForTest(C=null){ru(C),C&&(J=ne,j=re,Se=Ae,De.copy(Pe),Q=!1,ee(),h.updateMatrixWorld(!0))},brassForTest(C){P?.brassIntensityForTest(C),A.draw(h,Ce,.87,ou,0)},setLanternTest({shadows:C=!0,lights:G=!0,decor:fe=!0}={}){let Te=I.boutique?.lighting;if(Te){for(let Le of Te.lanterns)Le.userData.intensity??=Le.intensity,Le.intensity=G?Le.userData.intensity:0,Le.shadow.intensity=C?.93:0;for(let Le of Te.accents)Le.userData.intensity??=Le.intensity,Le.intensity=fe?Le.userData.intensity:0;yt=!0}}}:{},...r?{hitForPx:Aa,pressForTest(C){P?.press(C)},facePointsForTest(C){let G=P?.hits().find(Ze=>Ze.userData.command===C&&!Ze.material.transparent);if(!G)return[];G.geometry.computeBoundingBox();let fe=G.geometry.boundingBox,Te=(fe.max.x-fe.min.x)*.37,Le=(fe.max.y-fe.min.y)*.28;return[[0,0],[-Te,-Le],[-Te,Le],[Te,-Le],[Te,Le]].map(([Ze,ut])=>xd(G.localToWorld(new L(Ze,ut,fe.max.z))))},pointForTest(C){let G=P?.hits().find(fe=>fe.userData.command===C);return G?xd(G.getWorldPosition(new L)):null},zForTest(C){return P?.hits().find(G=>G.userData.command===C)?.parent.position.z}}:{},unlockRegister(){H||(H=!0,v?(V(!0),f()):E=0,yt=!0)},toggleEmpty(){!gn&&!nn&&!Zn&&(xt.visible=!1,Ai=Ai>1?.035:Math.PI*.5,y.shadowMap.needsUpdate=!0,yt=!0)},setGifts(C){va=C,id.forEach((G,fe)=>G.visible=fe<Math.min(C,3))},invite:Qm,rotate:iu,reset(){su()},panBy:Sa,zoomBy(C){Ae=co(Ae*C,.29,2.38)},deliveryAnchor:_d,read(){nn=null,xt.visible=!1,ga(!1),n.dataset.sequence="idle"},send(){ga(!1),Ai=Math.PI*.5,Zn=.001,gs=1},ping(){gs=.82},open(){Ai=Math.PI*.5,gs=.8},close(){!Zn&&!gn&&!nn&&(Ai=.035,y.shadowMap.needsUpdate=!0,ad())},stats(){return{...Ge,focus:Ce,focused:dd,stage:n.dataset.sequence||"idle",yaw:J,pitch:j,eye:x.position.toArray(),shopEye:I.root.worldToLocal(x.position.clone()).toArray(),zoom:Se,pan:De.toArray(),mailbox:{scale:ln.scale.x,at:ln.position.toArray()},flag:tn.rotation.z,flap:nt.rotation.x,letter:xt.visible?xt.position.toArray():null,deliveryAnchor:_d(),guide:ma.visible,cinema:o,boutique:a,shopMenu:b,townBuildings:_.userData.focusVolumes.length,shadowSize:Tn.shadow.mapSize.x,tray:cn.visible?cn.position.toArray():null,board:Gt(),flapShape:s0(),ui:P?.state(),reindeer:k?.userData.reindeer??0,lanterns:I.boutique?.lighting.lanterns.length??0,decorLights:I.boutique?.lighting.accents.length??0,aligned:ln.getWorldQuaternion(new Rn).angleTo(I.root.getWorldQuaternion(new Rn))}}}}var Gh=new Map,ds,fm,dm=-1/0;function S_(){try{ds??=new(window.AudioContext||window.webkitAudioContext),ds.state==="suspended"&&ds.resume().catch(()=>{}),fm??=fetch("audio/magia.m4a").then(n=>{if(!n.ok)throw Error("audio");return n.arrayBuffer()}).then(n=>ds.decodeAudioData(n)).catch(()=>null)}catch{}}function Fc(){if(!Nc)return;let n=performance.now();if(!(n-dm<1e3)){if(dm=n,!ds||ds.state!=="running"){di("magia");return}fm?.then(e=>{if(!Nc||!e)return;let t=ds.createBufferSource(),i=ds.createGain();t.buffer=e,i.gain.value=.68,t.connect(i).connect(ds.destination),t.start()})}}var T_={magia:.58,sportello:.63,busta:.62,lettera:.69,nastro:.61,strappo0:.65,strappo1:.65,strappo2:.65,campana:.53,vento:.46},Nc=!1,w_=0;function Bc(n){if(Nc=n,n)S_(),di("vento");else for(let e of Gh.values())for(let t of e)t.pause(),t.currentTime=0}function di(n){if(Nc){n==="strappo"&&(n="strappo"+w_++%3);try{let e=Gh.get(n);e||(e=[],Gh.set(n,e));let t=e.find(i=>i.paused||i.ended);if(!t){if(e.length>1)return;t=new Audio("audio/"+n+".m4a"),t.preload="auto",t.loop=n==="vento",t.volume=T_[n]??.55,e.push(t)}t.currentTime=0,t.play().catch(()=>{})}catch{}}}var to=(n,e,t)=>Math.max(e,Math.min(n,t)),Hh=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[c,l]=t[r];a>e!=l>e&&n<(c-o)*(e-a)/(l-a)+o&&(i=!i)}return i};function A_(n,e){let t=[["#e9c769","#f8e3a9","#c59b49"],["#f5eacb","#bc201c","#426b4c"],["#9b3b40","#d09186","#572632"]][e%3];if(n.fillStyle=t[0],n.fillRect(0,0,420,540),e%3===0)for(let o=-3;o<420;o+=21)n.fillStyle=t[1],n.fillRect(o,0,9,540),n.fillStyle="#ffedb9a2",n.fillRect(o+10,0,2,540),n.fillStyle="#ad772d50",n.fillRect(o+16,0,2,540);let i=e%3===1?97:45;for(let o=20;o<540;o+=i)for(let a=16;a<420;a+=i*1.03){let c=a+o%3*8,l=o;if(n.save(),n.translate(c,l),e%3===1)n.rotate(Math.sin(a*o)*.86),n.fillStyle=t[1],n.beginPath(),n.arc(-13,15,12,0,7),n.arc(17,11,11,0,7),n.fill(),n.strokeStyle=t[2],n.lineWidth=2.7,n.beginPath(),n.moveTo(-13,7),n.quadraticCurveTo(-7,-8,11,-22),n.quadraticCurveTo(20,-12,17,5),n.stroke(),n.fillStyle="#ff6761",n.beginPath(),n.arc(-16,10,3.8,0,7),n.arc(14,7,3.3,0,7),n.fill();else if(e%3===2)n.strokeStyle=t[1],n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-21,-15,-15,-22,0,-3),n.bezierCurveTo(13,-22,20,-16,0,0),n.lineTo(7,13),n.moveTo(0,0),n.lineTo(-8,11),n.stroke();else{n.strokeStyle="#ffebae87",n.lineWidth=1.5,n.beginPath();for(let u=0;u<5;u++){let d=u*2.513,m=Math.sin(d)*4.7,f=Math.cos(d)*4.7;u?n.lineTo(m,f):n.moveTo(m,f)}n.closePath(),n.stroke()}n.restore()}let s=7123;for(let o=0;o<10300;o++){s=Math.imul(s,1664525)+1013904223>>>0;let a=s%420,c=(s>>>14)%540;n.fillStyle=o%2?"#ffffff30":"#48292839",n.fillRect(a,c,o%3===0?2:1,o%3===0?2:1)}let r=n.createRadialGradient(174,151,35,211,228,330);r.addColorStop(0,"#fff4d014"),r.addColorStop(1,"#481b1f3a"),n.fillStyle=r,n.fillRect(0,0,420,540)}var Oc=(n,e)=>{n.beginPath();for(let t=0;t<e.length;t++){let[i,s]=e[t];t?n.lineTo(i*420,s*540):n.moveTo(i*420,s*540)}n.closePath()},E_=n=>1-(1-n)**3,zc=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),Ls=(n,e,t)=>n+(e-n)*t;function C_(n){let[e,t,i]=n%3===2?["#172748","#414e71","#121b2c"]:["#771e25","#d9504c","#5e191f"],s="M211 -20 Q219 103 210 253 Q215 400 213 550",r="M-12 272 Q157 269 219 258 T440 263",o="M211 259C183 232 159 203 174 200C197 190 205 232 211 259C239 208 266 195 278 209C283 230 254 248 214 259M208 267C201 301 161 331 156 370M215 263Q247 294 255 354";return'<svg viewBox="0 0 420 540" preserveAspectRatio="none" style="overflow:visible" aria-hidden="true"><defs><linearGradient id="silk'+n+'"><stop stop-color="'+e+'"/><stop offset=".45" stop-color="'+t+'"/><stop offset="1" stop-color="'+i+'"/></linearGradient></defs><g data-bound><path d="'+s+r+o+'" fill="none" stroke="#351c2b85" stroke-width="14" stroke-linecap="round"/><path d="'+s+r+o+'" fill="none" stroke="url(#silk'+n+')" stroke-width="9" stroke-linecap="round"/><circle fill="'+t+'" cx="211" cy="260" r="7"/></g><path data-loose d="" fill="none" stroke="url(#silk'+n+')" stroke-width="11" stroke-linecap="round" style="filter:drop-shadow(0 3px 1px #351c2b75)"/></svg>'}function Wh(n,e,t){let i=[],s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[Math.max(0,r-1)],c=n[Math.min(r+1,n.length-1)],l=c[0]-a[0],u=(c[1]-a[1])*540/420,d=Math.hypot(l,u)||1,m=-u/d,f=l/d*420/540,g=.79+.17*Math.sin(r*2.85+e*.53)+.14*Math.sin(r*5.61+e*1.72),v=Math.min(1,.27+r*.32,.28+(n.length-1-r)*.37),p=t*g*v;i.push([o[0]+m*p,o[1]+f*p]),s.unshift([o[0]-m*p*(.91+.22*Math.sin(r*4.22+e)),o[1]-f*p*(.91+.22*Math.sin(r*4.22+e))])}return[...i,...s]}function R_(n,e,t){let i=Math.max(2,Math.ceil(zc(n,e)/.028));return Array.from({length:i+1},(s,r)=>{let o=r/i,a=Math.sin(Math.PI*o)*.014;return[Ls(n[0],e[0],o)+Math.sin(r*2.31+t)*a,Ls(n[1],e[1],o)+Math.sin(r*1.47+t)*a]})}function pm({host:n,gift:e,pack:t,reveal:i,onChange:s,onSound:r,onOpen:o}){let a=document.createElement("div");a.className="unbox-paper",a.innerHTML='<div class="paper-face"><div id="reveal" class="underwrap"></div><canvas class="wrap-canvas" width="420" height="540" aria-label="Carta del regalo da strappare"></canvas><div class="fiber"></div><div class="silk">'+C_(t)+'</div></div><div class="scrap-field" aria-hidden="true"></div>';let c=a.querySelector("#reveal");i!=null&&c.replaceChildren(i),i instanceof HTMLImageElement&&(a.style.aspectRatio=String(to(i.naturalWidth/i.naturalHeight,.72,1.35)),c.classList.add("underwrap-photo")),n.replaceChildren(a);let l=a.querySelector("canvas"),u=l.getContext("2d"),d=a.querySelector(".silk"),m=a.querySelector(".scrap-field"),f=d.querySelector("[data-bound]"),g=d.querySelector("[data-loose]");l.style.filter="none";let v=document.createElement("canvas"),p=174;v.width=420+p*2,v.height=540+p*2,v.setAttribute("aria-hidden","true"),Object.assign(v.style,{pointerEvents:"none",position:"absolute",width:v.width/420*100+"%",height:v.height/540*100+"%",left:-p/420*100+"%",top:-p/540*100+"%",zIndex:3}),l.parentElement.append(v);let h=v.getContext("2d"),x=document.createElement("canvas");x.width=420,x.height=540,A_(x.getContext("2d"),Math.max(0,t-1));let y=x.toDataURL("image/webp",.78);e.scraps??=[];let _=matchMedia("(prefers-reduced-motion: reduce)").matches,I=null,A=e.scraps.length,k=0,P=0;function b(ne){ne.length<3||(Oc(u,ne),u.globalCompositeOperation="destination-out",u.fill(),u.globalCompositeOperation="source-over")}function M(ne=null){if(u.clearRect(0,0,420,540),!e.opened){u.drawImage(x,0,0),u.strokeStyle="#ffefd0",u.lineWidth=4.5;for(let j of e.scraps)Oc(u,j),u.stroke();ne&&(Oc(u,ne),u.stroke());for(let j of e.scraps)b(j);ne&&b(ne)}}function N(){let ne=0;for(let j=0;j<20;j++)for(let re=0;re<15;re++)e.scraps.some(Se=>Hh((re+.5)/15,(j+.5)/20,Se))&&ne++;return ne/300}function W(){let ne=N();!e.opened&&ne>.9&&(e.opened=!0,M(),o()),a.dataset.phase=e.opened?"done":e.ribbon?"paper":"ribbon",a.dataset.progress=String(e.opened?1:ne),c.setAttribute("aria-hidden",String(!e.opened&&ne===0)),s(e.opened?100:Math.round(ne*100),e.opened,e.ribbon)}function H(ne,j,re,Se=!0){if(ne.length<3)return;m.childElementCount>15&&m.firstElementChild.remove();let Ae=document.createElement("i"),Ce=ne.reduce((_e,Ve)=>_e+Ve[0],0)/ne.length,Ge=ne.reduce((_e,Ve)=>_e+Ve[1],0)/ne.length,ce=(re?.[0]??Ce)>.53?1:(re?.[0]??Ce)<.47?-1:j%2?1:-1;Ae.style.clipPath="polygon("+ne.map(([_e,Ve])=>(_e*100).toFixed(3)+"% "+(Ve*100).toFixed(3)+"%").join(",")+")",Object.assign(Ae.style,{backgroundImage:"url("+y+")",filter:"drop-shadow(1px 3px 2px #331e1c85)",animation:"none",transformOrigin:Ce*100+"% "+Ge*100+"%"});let ge=(ce>0?1.13:-.13)-Ce,z=to(.24+j%6*.2,0,1.12)-Ge,ze=(23+j%4*19)*ce,ve=re?"translate("+(re[0]-Ce)*55+"%,"+(re[1]-Ge)*55+"%) rotate("+ze*.44+"deg) scale(.92)":"translate(0,0)",xe="translate("+ge*100+"%,"+z*100+"%) rotate("+ze+"deg) scale(.72,.58)";Ae.style.transform=xe,m.append(Ae),!_&&Se&&Ae.animate([{transform:ve,opacity:.95},{transform:xe,opacity:.93}],{duration:432+j%3*54,easing:"cubic-bezier(.16,.71,.29,1)",fill:"forwards"})}function E(){h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,v.width,v.height)}function B(ne,j){if(E(),!j||j.length<3||!ne?.moved)return;let re=ne.start,Se=ne.last,Ae=j.reduce((Re,D)=>Re+D[0],0)/j.length*420,Ce=j.reduce((Re,D)=>Re+D[1],0)/j.length*540,Ge=(Se[0]-re[0])*420,ce=(Se[1]-re[1])*540,ge=Math.hypot(Ge,ce)||1,z=Math.atan2(ce,Ge),ze=Math.min(1,ge/170),ve=18+52*ze,xe=Ge/ge*(ve+ge*.2),_e=ce/ge*(ve+ge*.2)-11;h.save(),h.translate(p+Ae+xe,p+Ce+_e),h.rotate(z),h.scale(-(.42+.24*ze),.88+.1*ze),h.rotate(-z),h.translate(-Ae,-Ce),Oc(h,j),h.shadowColor="#36241491",h.shadowBlur=15,h.shadowOffsetX=4,h.shadowOffsetY=9;let Ve=h.createLinearGradient(Ae-55,Ce-65,Ae+58,Ce+78);Ve.addColorStop(0,"#c8ac75"),Ve.addColorStop(.21,"#eee0bc"),Ve.addColorStop(.6,"#fffae7"),Ve.addColorStop(.86,"#e3cf9f"),Ve.addColorStop(1,"#c1a676"),h.fillStyle=Ve,h.fill(),h.shadowBlur=0,h.shadowColor="transparent",h.strokeStyle="#fff6d8",h.lineWidth=2,h.stroke(),h.clip(),h.globalAlpha=.13,h.drawImage(x,0,0),h.globalAlpha=.13,h.strokeStyle="#9f8c65",h.lineWidth=1;for(let Re=-1;Re<30;Re++){let D=Re*19;h.beginPath(),h.moveTo(0,D),h.quadraticCurveTo(Ae*.74,D-10,420,D+9),h.stroke()}h.restore()}function V(ne){let j=l.getBoundingClientRect();return[to((ne.clientX-j.left)/j.width,-.26,1.26),to((ne.clientY-j.top)/j.height,-.22,1.22)]}function q(ne){return ne[0]>=-.035&&ne[0]<=1.035&&ne[1]>=-.035&&ne[1]<=1.035&&!e.scraps.some(j=>Hh(ne[0],ne[1],j))}function U(ne=1,j=[-.14,1.14]){let re=1-ne,Se=Ls(j[0]*420,-63,ne),Ae=Ls(j[1]*540,576,ne),Ce=Ls(210,5,ne),Ge=Ls(260,545,ne);f.style.opacity=String(Math.max(0,1-ne*2.6)),g.style.opacity=String(.84+.16*re),g.setAttribute("d","M"+(Ce+21*re)+" "+(Ge-123*re)+" Q"+(Ce+(Se-Ce)*.39+58*re)+" "+(Ge+(Ae-Ge)*.28)+" "+Se+" "+Ae)}function K(ne){if(e.ribbon||e.opened)return;if(e.ribbon=!0,r("nastro"),W(),_){U();return}let j=performance.now();function re(Se){let Ae=to((Se-j)/520,0,1);U(E_(Ae),ne),Ae<1&&a.isConnected&&(P=requestAnimationFrame(re))}cancelAnimationFrame(P),P=requestAnimationFrame(re)}function $(){k||(k=requestAnimationFrame(()=>{if(k=0,!I||!e.ribbon||!I.moved)return;let ne=Wh(I.points,A,I.width);M(ne),B(I,ne)}))}function te(ne){if(e.opened||I||ne.button>0)return;let j=V(ne);!e.ribbon&&Math.abs(j[0]-.51)>.15&&Math.abs(j[1]-.49)>.12||(ne.preventDefault(),I={id:ne.pointerId,start:j,last:j,points:[j],moved:!1,elapsed:0,width:.104+Math.sin(A*2.42)*.024,hasPaper:e.ribbon&&q(j)},a.setPointerCapture?.(ne.pointerId))}function pe(ne){let j=I;if(!j||ne.pointerId!==j.id)return;let re=V(ne),Se=zc(j.start,re);if(!e.ribbon){j.last=re,j.moved=Se>.035,j.moved&&U(to(Se*1.65,0,.62),re),Se>.22&&(K(re),I=null);return}if(!j.hasPaper){if(!q(re))return;j.hasPaper=!0,j.start=j.last=re,j.points=[re];return}if(Se<.048&&!j.moved)return;let Ae=zc(j.last,re);if(Ae<.018)return;j.moved||(j.moved=!0,r("strappo"));let Ce=Math.ceil(Ae/.034);for(let Ge=1;Ge<=Ce;Ge++)j.points.push([Ls(j.last[0],re[0],Ge/Ce),Ls(j.last[1],re[1],Ge/Ce)]);j.points.length>145&&(j.points=j.points.filter((Ge,ce)=>ce%2===0)),j.last=re,$()}function Oe(ne,j){ne.length<5||(e.scraps.push(ne),H(ne,A++,j),M(),W())}function J(ne){let j=I;if(!(!j||ne.pointerId!==j.id)){if(I=null,cancelAnimationFrame(k),k=0,E(),!e.ribbon){j.moved&&zc(j.start,j.last)>.11?K(j.last):(f.style.opacity="1",g.setAttribute("d",""));return}j.moved?Oe(Wh(j.points,A,j.width),j.last):M()}}return a.addEventListener("pointerdown",te),a.addEventListener("pointermove",pe),a.addEventListener("pointerup",J),a.addEventListener("pointercancel",J),a.addEventListener("lostpointercapture",J),e.ribbon&&U(),e.scraps.slice(-12).forEach((ne,j)=>H(ne,Math.max(0,A-12)+j,null,!1)),M(),W(),{step(){if(e.opened)return;if(!e.ribbon){K([.51,.49]);return}let ne=.075,j=-1;for(let Se=0;Se<20;Se++){let Ae=.025+Se*.05,Ce=0;for(let Ge=.025;Ge<1;Ge+=.05)e.scraps.some(ce=>Hh(Ge,Ae,ce))||Ce++;Ce>j&&(j=Ce,ne=Ae)}let re=R_([-.15,ne],[1.14,ne+Math.sin(A)*.023],A);r("strappo"),Oe(Wh(re,A,.137),[1.05,ne])}}}function mm({guideRead:n,selected:e,name:t,score:i,sent:s,gifts:r,opened:o,christmas:a,actionsOpen:c}){if(!n)return{anchor:"mailbox",button:"start",scene:"Viola e Roby, toccate la cassetta: c\u2019\xE8 una cartolina per voi!",short:"Gira la mia cartolina"};if(!e)return{anchor:"register",button:null,scene:"Viola e Roby, ora scegliete il vostro nome per continuare.",short:"Scegli Viola o Roby"};let l=(d,m)=>({anchor:d?"register":"",button:d,scene:d?"Viola e Roby, continuate la vostra avventura di Natale!":"",short:m}),u=d=>d+(d===1?" azione":" azioni");return i>=3&&!s?l("letter","\xC8 ora di scrivere la tua letterina!"):r>o?a?l("gifts","Scegli un pacco da scartare!"):c&&i<10?l("actions","Pacchi il 25 dicembre. Un\u2019altra azione?"):l("gifts","I pacchi si aprono il 25 dicembre"):c?i<3?l("actions","Letterina: ancora "+u(3-i)):i<5?l("actions","Primo pacco: ancora "+u(5-i)):l(i<10?"actions":null,i<10?"Ogni gentilezza fa arrivare un pacco":"Dieci gentilezze! Buon Natale, "+t+"!"):l(null,r?"Buon Natale, "+t+"!":"Le buone azioni sono finite. Buon Natale!")}function gm(n,e=!1){let t=new URL(n);return t.searchParams.delete("regia"),t.searchParams.delete("slitta"),t.searchParams.set("bottega","1"),t.searchParams.set("intro","1"),e&&t.searchParams.set("prova","1"),t.hash="",t.href}function Xh({boutique:n,demo:e,sleighTour:t,cinema:i,requested:s,reduced:r,seen:o}){return!n||t||i||s==="0"||r?!1:s==="1"||!e&&!o}var ua=n=>n.postcardRevision===1;function vm(n,e=!0,t=ua(n)){return e&&!t?"postcard":"empty"}var ym=n=>{n.postcardRevision=1,n.guideRead=!0};var xm=()=>'<div class="postcard-space"><div class="postcard-turn" data-face="back" data-arrival="true"><div class="postcard-front" aria-hidden="true"><img src="cartolina-fronte-42.webp" alt="Illustrazione originale della cartolina di Babbo Natale"></div><div class="postcard-back"><div class="postcard-hand"><p>Cari Viola e Roby,</p><p>Ogni vostra buona azione accende una luce al Polo Nord. Ditelo a un grande: la segner\xE0 per voi.</p><p>A tre azioni, imbucate la letterina. Alla quinta arriva il primo pacco, poi uno per azione fino alla decima. Si aprono il 25 dicembre!</p><p class="postcard-sign">Con affetto, Babbo Natale</p></div><div class="postcard-route"><img src="francobollo-polo-nord.svg" alt="Francobollo delle Poste del Polo Nord con un abete nella neve"><span class="postmark" aria-hidden="true">POLO NORD<br>25 XII</span><p>A Viola<br>e Roby</p><i></i><i></i><i></i></div></div></div></div><div class="postcard-tools"><button id="turn-postcard" class="quiet" type="button" aria-pressed="false" disabled>\u21BB &nbsp; Mostra il fronte</button></div>';function _m(n,e=!1){let t=n.querySelector(".postcard-turn"),i=n.querySelector("#turn-postcard");if(!t||!i)return;let s=t.querySelector(".postcard-front"),r=t.querySelector(".postcard-back");function o(){t.dataset.arrival="false",i.disabled=!1}e?o():(t.addEventListener("animationend",o,{once:!0}),setTimeout(o,1360)),i.addEventListener("click",()=>{let a=t.dataset.face!=="front";t.dataset.face=a?"front":"back",s.setAttribute("aria-hidden",String(!a)),r.setAttribute("aria-hidden",String(a)),i.setAttribute("aria-pressed",String(a)),i.textContent=a?"\u21BB  Mostra il messaggio":"\u21BB  Mostra il fronte"})}var mr=["Finire i compiti prima di andare a danza aerea","Non alzare la mano quando i miei compagnetti dimenticano qualcosa","Fare i miei esercizi","Aiutare mamma a sparecchiare la tavola","Sistemare la casa ogni giorno","Terminare il quadretto a punto croce durante le vacanze di Natale","Pulire i giochi del giardino visto che c\u2019\xE8 una bella giornata","Annaffiare le piante di casa","Aiutare mio fratello quando \xE8 in difficolt\xE0","Completare i regali di Natale per la mia famiglia"],fs=mr.length,kc="propositi-2026",qh=(n,e)=>Math.min(fs,(n.previousActionCredit?.[e]??0)+n.actionIds.filter(t=>n.kids[e].done.includes(t)).length);function Mm(n,e){if(n.actionRevision===kc)return n;let t=Array.isArray(n.archivedActions)?n.archivedActions:[],i=n.actions.map((r,o)=>({label:r,id:n.actionIds[o]})),s=Math.max(-1,...[...i,...t].map(r=>Number.isSafeInteger(r?.id)?r.id:-1),...e.flatMap(r=>n.kids[r].done.filter(Number.isSafeInteger)));return n.previousActionCredit=Object.fromEntries(e.map(r=>[r,qh(n,r)])),n.archivedActions=[...t,...i],n.actions=[...mr],n.actionIds=mr.map((r,o)=>s+o+1),n.actionRevision=kc,n}var Ye=n=>document.querySelector(n),Ti=["Viola","Roby"],P_="Europe/Rome",Zh=new URLSearchParams(location.search),on=Ye("#modal"),qc=Ye("#body"),ps=Zh.get("prova")==="1",wm=!1,pn=!0,Am=pn&&Zh.get("slitta")==="1",Em=ps?"posta-della-vigilia-prova-v2":"posta-della-vigilia-v1",Cm=ps?sessionStorage:localStorage,I_=()=>({version:1,actionRevision:kc,seen:!1,guideRead:!1,who:Ti[0],actions:[...mr],actionIds:mr.map((n,e)=>e),pin:null,sound:!0,kids:Object.fromEntries(Ti.map(n=>[n,{done:[],earned:0,letter:"",sent:!1,gifts:{}}]))});function L_(n){let e=new Set,t=Array.isArray(n.actionIds)?n.actionIds:[],i=n.actions.flatMap((c,l)=>{let u=Number.isSafeInteger(t[l])&&t[l]>=0?t[l]:l;return typeof c!="string"||!c.trim()||e.has(u)?[]:(e.add(u),[{label:c,id:u,order:l}])}),s=c=>Ti.reduce((l,u)=>l+Number(n.kids[u]?.done?.includes(c)??!1),0),r=Math.max(-1,...i.map(c=>c.id),...Array.isArray(n.archivedActions)?n.archivedActions.map(c=>Number.isSafeInteger(c?.id)?c.id:-1):[]),o=[...i].sort((c,l)=>s(l.id)-s(c.id)||c.order-l.order),a=o.slice(0,fs).sort((c,l)=>c.order-l.order);o.length>fs&&(n.archivedActions=[...Array.isArray(n.archivedActions)?n.archivedActions:[],...o.slice(fs).map(({id:c,label:l})=>({id:c,label:l}))]);for(let c=a.length;c<fs;c++)a.push({label:mr[c],id:r+c+1});return n.actions=a.map(c=>c.label),n.actionIds=a.map(c=>c.id),n}var Be=I_(),ro=!1,Ds=null,Oi=!1,ki=!1,zi=!1,Yh="",Dn=null,Ln=0,bm,Gc=!0;try{let n=Cm.getItem(Em);if(n){let e=JSON.parse(n);e.version===1&&e.kids&&Array.isArray(e.actions)&&Ti.includes(e.who)&&(Be=Mm(L_(e),Ti),Be.guideRead??=Be.seen,ki=ps&&!!e.demoDay)}}catch{Gc=!1}var Rm=()=>{let n=new Intl.DateTimeFormat("it-IT",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:P_}).formatToParts(new Date);return["year","month","day"].map(e=>n.find(t=>t.type===e).value).join("-")},gr=()=>ps||Ds!==null,Pm="2026-12-25",Hc=()=>gr()?ki:Rm()>=Pm,no=()=>gr()||Rm()<=Pm;function Vi(n){let e=Ye("#toast");e.textContent=n,e.classList.add("shown"),clearTimeout(bm),bm=setTimeout(()=>e.classList.remove("shown"),3100)}function fi(){if(Ds)return!0;try{return ps&&(Be.demoDay=ki),Cm.setItem(Em,JSON.stringify(Be)),Gc=!0,!0}catch{return Gc=!1,Vi("Questo browser non riesce a salvare i progressi."),!1}}var Gi=(n=Be.who)=>Be.kids[n],Xn=(n=Be.who)=>qh(Be,n),Hi=(n=Be.who)=>Math.max(0,Xn(n)-4),so=n=>String(n??"").replace(/[<>&"']/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[e]),D_=n=>'<p class="kicker">'+n+"</p>";function Im(){let n=Be.who,e=Hi(),t=Gi();return mm({guideRead:pn?Xi:Be.guideRead,selected:Be.seen,name:n,score:Xn(),sent:t.sent,gifts:e,opened:Array.from({length:e},(i,s)=>t.gifts[s+1]?.opened).filter(Boolean).length,christmas:Hc(),actionsOpen:no()})}var Lm=!1;try{Lm=sessionStorage.getItem("vigilia-intro-33")==="seen"}catch{}var Dm={boutique:pn,demo:ps,sleighTour:Am,cinema:wm,requested:Zh.get("intro"),seen:Lm},Jh=Xh({...Dm,reduced:!1}),io=null,Xi=pn&&ua(Be)&&!Jh,Vc=!1;function vr(){let n=Ye("#santa-cue");if(!n)return;let e=Im(),t=on.open||zi?"":io?"delivery":e.anchor,i=t?io==="package"?"Tocca il pacco sullo sportello.":io==="postcard"?"Viola e Roby, toccate la cartolina sullo sportello.":io?"Tocca la busta per aprirla.":e.scene:"",s=n.querySelector("span"),r=s.textContent;n.dataset.anchor!==t&&(n.dataset.anchor=t),i||Bi(n,!1),document.body.classList.contains("no-webgl")&&n.dataset.anchor!=="delivery"&&Bi(n,!1),i&&r!==i&&(s.textContent=i,r&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(s.getAnimations?.().forEach(o=>o.cancel()),s.animate?.([{opacity:.32,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],{duration:270,easing:"cubic-bezier(.22,.7,.21,1)"})))}function ei(){document.body.classList.toggle("post-seen",Be.seen),document.body.classList.toggle("first-post-opened",!pn||Xi),Ye("#boardFace").inert=pn&&!Xi;let n=Be.who,e=Xn(),t=Hi();Ye("#profiles").hidden=!pn&&!Be.seen,Ti.forEach(s=>Ye("#"+s).setAttribute("aria-pressed",String(Be.seen&&s===n))),Ye("#score").textContent=Be.seen?e:"\u2013",Ye("#count").textContent=Be.seen?t:"\u2013",Ye("#stars").textContent="\u2605".repeat(Math.min(5,e))+"\u2606".repeat(Math.max(0,5-e));let i=Im();Ye("#next").textContent=i.short,Ye("#boardFace").dataset.santaNext=i.button??"",Ye("#letter").textContent=Gi().sent?"Lettera spedita":"La mia letterina",Dn?.setGifts(t),Ye("#sound").setAttribute("aria-pressed",String(Be.sound)),Ye("#sound").setAttribute("aria-label",(Be.sound?"Disattiva":"Attiva")+" suono"),ro&&z_(),vr()}function Wi(n,e,t){Yh=n,Ln++,on.dataset.view=n,qc.innerHTML=D_(n==="adult"?"Area riservata \xB7 Ufficio dei grandi":"Ufficio postale \xB7 Polo Nord")+'<h2 id="modal-title">'+e+"</h2>"+t,on.open||on.showModal(),on.scrollTop=0,on.scrollLeft=0,vr()}function an(n,e){Ye(n).addEventListener("click",e)}an("#close",()=>on.close());on.addEventListener("close",()=>{Yh==="postcard"&&pn&&!Xi&&ua(Be)&&(Xi=!0,ei(),Dn?.unlockRegister(),Dn||(Bi(Ye("#flat-register-magic"),!0,matchMedia("(prefers-reduced-motion: reduce)").matches,Fc,1.35),document.body.classList.add("first-register-reveal"))),Yh="",delete on.dataset.view,Ln++,Oi=!1,Dn?.close(),document.body.classList.remove("flap-open","flap-opening"),vr()});window.addEventListener("pagehide",()=>Oi=!1);var da=(n=0)=>{n&&di("campana")};an("#sound",()=>{Be.sound=!Be.sound,Bc(Be.sound),fi(),ei(),Be.sound&&di("campana")});Be.sound&&document.addEventListener("pointerup",function n(e){e.target.closest("#sound")||(document.removeEventListener("pointerup",n),Be.sound&&Bc(!0))},{passive:!0});function Um(){ua(Be)||(ym(Be),fi());let e=xm()+'<div class="form-row santa-choose"><button id="beginV" class="cta">Sono Viola</button><button id="beginR" class="cta">Sono Roby</button></div>'+'<details class="settings"><summary>Le 10 buone azioni</summary><ol class="actions-list">'+Be.actions.map(t=>"<li>"+so(t)+"</li>").join("")+"</ol></details>";ei(),Wi("postcard","Una cartolina da Babbo Natale",e),_m(qc,matchMedia("(prefers-reduced-motion: reduce)").matches);for(let[t,i]of[["#beginV","Viola"],["#beginR","Roby"]])an(t,()=>{Be.seen=!0,Be.who=i,fi(),ei(),on.close(),da(1)})}var qi=null;function yr(n,e="letter"){if(zi||qi||on.open||pn&&!Xi&&e!=="guide")return;Vc=!1,zi=!0,vr();let t=Ye("#delivery"),i=Ye("#stage"),s=Ye("#read-envelope");di("sportello");let r=()=>new Promise(o=>{let a=matchMedia("(prefers-reduced-motion: reduce)").matches;t.classList.remove("flying","waiting","gift","postcard"),t.offsetWidth,t.classList.toggle("gift",e==="gift"),t.classList.toggle("postcard",e==="guide"),i.classList.add("arrival"),document.body.classList.add("flap-opening"),setTimeout(()=>{document.body.classList.add("flap-open"),e!=="guide"&&di("busta")},a?68:415),e!=="guide"&&t.classList.add("flying"),setTimeout(()=>{t.classList.remove("flying"),t.classList.add("waiting"),i.classList.remove("arrival"),o()},a?272:e==="guide"?850:1480)});(Dn?.invite(e,()=>{e!=="guide"&&di("busta")})??r()).then(()=>{zi=!1,qi=n,io=e==="gift"&&Hi()>0?"package":e==="guide"?"postcard":"envelope";let o=e==="gift"?"Guarda i pacchi":e==="guide"?"Gira la cartolina di Babbo Natale":"Apri la busta";s.setAttribute("aria-label",o),s.querySelector("span").textContent=o,s.hidden=!1,vr()}).catch(()=>{zi=!1,vr()})}function Nm(n){let e=qi,t=Ye("#read-envelope").getBoundingClientRect(),i=Dn?.deliveryAnchor();if(qi=null,io=null,vr(),Ye("#read-envelope").hidden=!0,Ye("#delivery").classList.remove("waiting","flying","gift","postcard"),Dn?.read(),n&&e){di("lettera");let s=(i?.[0]??t.left+t.width*.5)-window.innerWidth*.5,r=(i?.[1]??t.top+t.height*.5)-window.innerHeight*.5;on.style.setProperty("--letter-dx",s+"px"),on.style.setProperty("--letter-dy",r+"px"),e()}else Dn?.close(),document.body.classList.remove("flap-open","flap-opening")}an("#read-envelope",()=>Nm(!0));document.addEventListener("keydown",n=>{n.key==="Escape"&&qi&&Nm(!1)});an("#start",()=>yr(Um,"guide"));for(let n of Ti)an("#"+n,()=>{Be.who=n,Be.seen=!0,fi(),ei(),da()});var $h=n=>()=>{if(!Be.seen){Vi("Scegli Viola o Roby sul pannello.");return}n()},Fm=n=>Be.previousActionCredit?.[n]?'<p class="adult-note">Nel totale ci sono anche '+Be.previousActionCredit[n]+" azioni della lista precedente.</p>":"";function Kh(){let n=Be.who;Wi("actions","Le buone azioni di "+n,'<p class="status">'+Xn()+" su 10 confermate.</p>"+Fm(n)+'<p class="santa-whisper"><b>Babbo Natale:</b> scegli una gentilezza dalla lista. Quando l\u2019hai fatta, raccontala a un grande: la segner\xE0 lui o lei.</p><ul class="actions-list">'+Be.actions.map((e,t)=>"<li>"+(Gi().done.includes(Be.actionIds[t])?"\u2605":"\u2606")+" &nbsp; "+so(e)+"</li>").join("")+"</ul>")}an("#actions",$h(()=>yr(Kh)));function jh(){let n=Be.who,e=Gi();if(Xn()<3&&!e.sent){Wi("locked","La cassetta \xE8 ancora chiusa","<p>Fai brillare <b>3 buone azioni</b> per poter imbucare la tua letterina. Ne hai "+Xn()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),an("#todolist",Kh);return}if(e.sent){Wi("letter","\xC8 partita per il Polo Nord",'<p class="status">\u2726 &nbsp; Lettera di '+n+' imbucata.</p><p style="white-space:pre-wrap">'+so(e.letter)+'</p><p class="script">Con affetto, '+n+'</p><p class="adult-note">La letterina resta qui nel gioco, non viene inviata online.</p>');return}Wi("letter","Caro Babbo Natale\u2026",'<form id="compose"><label for="message">Che cosa vorresti trovare sotto l\u2019albero, '+n+'?</label><textarea id="message" maxlength="1600" required placeholder="Quest\u2019anno per Natale mi piacerebbe\u2026">'+so(e.letter)+'</textarea><p class="script">Con affetto, '+n+'</p><button class="cta" type="submit">\u2709 &nbsp; Imbuca la letterina</button></form>'),Ye("#message").addEventListener("input",t=>{e.letter=t.target.value,fi()}),Ye("#compose").onsubmit=t=>{t.preventDefault();let i=Ye("#message").value.trim();if(!i){Ye("#message").focus();return}if(Xn(n)<3){jh();return}e.letter=i,e.sent=!0,fi(),on.close(),Dn?.send(),di("busta"),Vi("La letterina di "+n+" \xE8 stata imbucata!"),ei()}}an("#letter",$h(()=>yr(jh)));function Wc(){let n=Be.who,e=Hi();Wi("presents","I pacchi di "+n,e?"<p>"+(Hc()?"\xC8 Natale! Puoi togliere il nastro e strappare la carta di ciascun pacco.":"La cassetta li custodisce fino al 25 dicembre. Niente sbirciatine!")+'</p><div class="presents">'+Array.from({length:e},(t,i)=>'<button class="giftcard" data-pack="'+(i+1)+'"><span class="tinygift" aria-hidden="true">\u2726</span><strong>Pacco '+(i+1)+"</strong><small>"+(Gi().gifts[i+1]?.opened?"Scartato":Hc()?"Da scartare":"Sigillato \xB7 25 dic")+"</small></button>").join("")+"</div>":"<p>Il primo pacco arriva alla <b>quinta buona azione</b>. Per ora ne hai "+Xn()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),e?qc.querySelectorAll("[data-pack]").forEach(t=>t.onclick=()=>B_(n,+t.dataset.pack)):an("#todolist",Kh)}an("#gifts",$h(()=>yr(Wc,"gift")));an("#mailbox",()=>{if(!(zi||qi||on.open)){if(vm(Be,pn,Xi)==="postcard"||!pn&&!Be.guideRead){yr(Um,"guide");return}if(!pn){Hi()>0?yr(Wc,"gift"):yr(jh);return}Vc=!Vc,di("sportello"),Dn?Dn.toggleEmpty():document.body.classList.toggle("flap-open",Vc)}});var U_;function N_(){return U_??=new Promise((n,e)=>{let t=indexedDB.open(ps?"posta-della-vigilia-foto-prova-v2":"posta-della-vigilia-foto",1);t.onupgradeneeded=()=>t.result.createObjectStore("photos"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function ha(n,e,t){if(Ds)return;let i=await N_();return new Promise((s,r)=>{let o=i.transaction("photos",n==="get"?"readonly":"readwrite"),a=o.objectStore("photos"),c=n==="get"?a.get(e):n==="put"?a.put(t,e):a.delete(e);o.oncomplete=()=>s(c.result),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Bm={"Roby-1":"doni/pacco-invernale-01.jpg","Viola-1":"doni/pacco-invernale-02.jpg"};function Om(n,e){return pn&&e===void 0?Bm[n]:void 0}async function F_(n,e){let t=await ha("get",n).catch(()=>{}),i=Om(n,t),s=t instanceof Blob?URL.createObjectURL(t):null,r=s||i||(gr()?"trenino.svg":"");if(!r)return{content:"Una sorpresa ti aspetta!"};let o=new Image;o.alt="Il regalo di "+e,o.draggable=!1,o.src=r;try{return await o.decode(),{content:o,release:()=>{s&&URL.revokeObjectURL(s)}}}catch{return s&&URL.revokeObjectURL(s),{content:"Non riesco a caricare la foto del regalo."}}}async function B_(n,e){if(e<1||e>Hi(n)||!Hc()){Wi("xmas","Solo il 25 dicembre",'<p>Questo pacco non si pu\xF2 ancora scartare. Torna il giorno di Natale!</p><button id="back-presents" class="cta">Torna ai pacchi</button>'),an("#back-presents",Wc);return}let t=Gi(n).gifts[e]??={ribbon:!1,pieces:[],opened:!1};Wi("gift","Pacco "+e+" per "+n,'<div class="packing-counter"><div id="packing-wrap"></div></div><p class="center" id="gift-status" aria-live="polite">Babbo Natale sta preparando il pacco\u2026</p><div class="form-row"><button id="step-gift" class="cta" disabled>Sf\xECla il nastro</button><button id="back-presents" class="quiet">Torna ai pacchi</button></div>');let i=Ln,s=Ye("#packing-wrap"),r=Ye("#step-gift"),o=Ye("#gift-status");an("#back-presents",Wc);let a=await F_(n+"-"+e,n);if(i!==Ln||!s.isConnected||!on.open){a.release?.();return}let c=pm({host:s,gift:t,pack:e,reveal:a.content,onChange(l,u,d){r.hidden=u,r.textContent=d?"Strappa un lembo":"Sf\xECla il nastro",o.textContent=u?"Buon Natale, "+n+"!":d?"Babbo Natale: prendi un lembo di carta e tira. "+l+"% scartato.":"Babbo Natale: tira il nastro in diagonale.",fi(),u&&ei()},onSound:di,onOpen(){Dn?.ping(),da(2)}});a.release?.(),r.onclick=()=>c.step(),r.disabled=!1}async function Sm(n,e){let t=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e+"|"+n));return Array.from(new Uint8Array(t),i=>i.toString(16).padStart(2,"0")).join("")}function O_(){Oi=!1;let n=!Be.pin;Wi("adult",n?"Scegli il PIN dei grandi":"Entra nell\u2019area adulti","<p>"+(n?"Imposta un PIN di 4\u20138 cifre per separare i comandi dei grandi dal gioco.":"Inserisci il PIN per confermare le buone azioni e preparare i doni.")+'</p><form id="auth"><label for="pin">PIN</label><input id="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required autocomplete="off"><button type="submit" class="cta">'+(n?"Imposta PIN":"Entra")+'</button><p id="pin-msg" role="status"></p></form><p class="adult-note">Le lettere, le immagini e i progressi restano in questo browser. Usa lo stesso dispositivo e browser quando giocate. Il PIN evita modifiche accidentali, non \xE8 un account separato.</p>'),Ye("#auth").onsubmit=async e=>{e.preventDefault();let t=Ln,i=Ye("#pin").value,s=Ye("#pin-msg");try{if(n){let r=crypto.randomUUID(),o=await Sm(i,r);if(t!==Ln)return;if(Be.pin={salt:r,hash:o},!fi()){Be.pin=null,s.textContent="Salvataggio non disponibile.";return}}else if(await Sm(i,Be.pin.salt)!==Be.pin.hash){t===Ln&&(s.textContent="PIN non corretto.");return}if(t!==Ln)return;Oi=!0,Xc(Be.who)}catch{t===Ln&&(s.textContent="Non riesco a salvare il PIN in questo browser.")}}}function zm(){if(on.open||qi||zi||!ro)return!1;if(!ps&&!Ds){Ds=Be,Be=structuredClone(Be),Be.pin=null,ki=!1;for(let n of Ti)Be.kids[n].gifts={}}return!0}function km(){if(!Ds)return;let n=Be.sound;Be=Ds,Ds=null,ki=!1,n!==Be.sound&&Bc(Be.sound)}function Qh(n){if(!pn||!Xi||on.open||qi||zi)return;ro=n,n||km();let e=Ye("#boardFace");e.dataset.panel=n?"parents":"kids",e.setAttribute("aria-label",n?"Pannello Genitori":"Pannello Bambini"),Ye("#parent-back").hidden=!n,Ye("#parent-sim-board").hidden=!n,ei(),Ye(n?"#parent-demo-action":"#adult").focus({preventScroll:!0})}function z_(){Ye("#boardFace").dataset.simulation=String(gr()),Ye("#parent-demo-action").disabled=Be.seen&&Xn()>=fs,Ye("#parent-demo-day").setAttribute("aria-pressed",String(gr()&&ki)),Ye("#parent-demo-day").textContent=gr()&&ki?"Prima di Natale":"Simula il 25/12"}function Tm(){ps?(Oi=!0,Xc(Be.who)):O_()}an("#adult",()=>{if(!pn){Tm();return}if(!ro){Qh(!0);return}on.open||qi||zi||(km(),ei(),Tm())});an("#parent-back",()=>Qh(!1));an("#parent-demo-action",()=>{if(!ro)return;if(!Be.seen){Vi("Scegli Viola o Roby per simulare una buona azione.");return}if(!zm())return;let n=Be.who,e=Gi(n),t=Be.actionIds.findIndex(s=>!e.done.includes(s));if(t<0||Xn(n)>=fs)return;e.done.push(Be.actionIds[t]),fi(),ei();let i=Xn(n);Vi(i===3?n+" pu\xF2 imbucare la letterina nella prova.":i>=5?"Prova: "+n+" ha conquistato il pacco "+Hi(n)+"!":"Buona azione simulata: "+i),i>=5&&(Dn?.ping(),da(1))});an("#parent-demo-day",()=>{zm()&&(ki=!ki,fi(),ei(),Vi(ki?"Nella prova \xE8 il 25 dicembre.":"Nella prova non \xE8 ancora Natale."))});function k_(){let n=gm(location.href);n===location.href?location.reload():location.replace(n)}an("#replay-story",k_);document.addEventListener("keydown",n=>{n.key==="Escape"&&ro&&!on.open&&!qi&&!zi&&(n.preventDefault(),Qh(!1))});function Xc(n){if(!Oi)return;let e=Gi(n),t=fs-4,i=Hi(n),s=Be.actions.map((u,d)=>({label:u,i:d})).filter(({i:u})=>Ti.every(d=>!Gi(d).done.includes(Be.actionIds[u]))),r=s.length&&no()?'<form id="extra"><label for="action-slot">Scegli una gentilezza non ancora confermata</label><select id="action-slot">'+s.map(({label:u,i:d})=>'<option value="'+d+'">'+(d+1)+". "+so(u)+"</option>").join("")+'</select><label for="new-action">Testo della buona azione (vale per entrambi)</label><input id="new-action" maxlength="100" required><button type="submit" class="quiet">Salva modifica</button></form>':'<p class="adult-note">La lista contiene sempre 10 azioni. Le azioni gi\xE0 confermate non si modificano.</p>';Wi("adult","Il registro di "+n,'<div class="form-row">'+Ti.map(u=>'<button class="'+(u===n?"cta":"quiet")+'" data-admin="'+u+'">'+u+"</button>").join("")+'</div><p class="status" id="parent-stats">'+Xn(n)+" azioni confermate \xB7 "+i+" pacchi conquistati</p>"+Fm(n)+(no()?"":"<p>La raccolta delle buone azioni \xE8 terminata a Natale.</p>")+'<ul class="actions-list" id="checklist">'+Be.actions.map((u,d)=>'<li><label><input type="checkbox" data-index="'+d+'" '+(e.done.includes(Be.actionIds[d])?"checked ":"")+(no()?"":"disabled")+">"+so(u)+"</label></li>").join("")+'</ul><details class="settings"><summary>Personalizza i doni</summary><p class="adult-note">Carica o sostituisci una foto anche prima che il pacco sia conquistato. Comparir\xE0 solo una volta scartato a Natale.</p><label for="gift-id">Pacco per '+n+'</label><select id="gift-id">'+Array.from({length:t},(u,d)=>'<option value="'+(d+1)+'">Pacco '+(d+1)+" \xB7 "+(d+5)+" azioni</option>").join("")+'</select><label class="upload" for="upload">Immagine del regalo</label><input id="upload" type="file" accept="image/*"><button id="remove-photo" class="quiet">Rimuovi foto</button><p id="upload-msg" role="status"></p></details><details class="settings"><summary>Personalizza le buone azioni</summary>'+r+'</details><p class="adult-note">Progressi e foto sono salvati solo su questo browser. Nessun contenuto viene spedito al Polo Nord o pubblicato.</p>');let o=Ln;qc.querySelectorAll("[data-admin]").forEach(u=>u.onclick=()=>Xc(u.dataset.admin)),Ye("#checklist").onchange=u=>{if(!Oi||!no()||u.target.dataset.index===void 0)return;let d=Be.actionIds[+u.target.dataset.index];if(d===void 0)return;let m=Hi(n),f=e.done.includes(d);u.target.checked&&!f&&e.done.push(d),!u.target.checked&&f&&(e.done=e.done.filter(v=>v!==d));let g=Hi(n);g>m&&(Dn?.ping(),da(1),Vi(n+" ha conquistato il pacco "+g+"!")),Xn(n)===3&&u.target.checked&&!f&&Vi(n+" pu\xF2 imbucare la sua letterina."),fi(),ei(),Ye("#parent-stats").textContent=Xn(n)+" azioni confermate \xB7 "+g+" pacchi conquistati"};let a=()=>n+"-"+Ye("#gift-id").value;async function c(){let u=a();try{let d=await ha("get",u);o===Ln&&u===a()&&(Ye("#upload-msg").textContent=d?"Foto presente.":Om(u,d)?"Foto del regalo gi\xE0 pronta.":"Nessuna foto ancora caricata.")}catch{o===Ln&&(Ye("#upload-msg").textContent="Foto non accessibili su questo browser.")}}Ye("#gift-id").onchange=c,c(),Ye("#upload").onchange=async u=>{let d=u.target.files[0];if(!d||!Oi)return;let m=a();try{if(d.size>28e6)throw Error("size");let f=await V_(d);await ha("put",m,f),o===Ln&&(m===a()&&(Ye("#upload-msg").textContent="Foto salvata per il pacco "+m.split("-").at(-1)+"."),u.target.value="")}catch{o===Ln&&(Ye("#upload-msg").textContent="Non riesco a leggere questa immagine. Prova con un JPG o PNG sotto 28 MB.")}},an("#remove-photo",async()=>{if(!Oi)return;let u=a();try{pn&&Bm[u]&&!gr()?await ha("put",u,!1):await ha("delete",u),o===Ln&&c()}catch{o===Ln&&(Ye("#upload-msg").textContent="Non sono riuscito a rimuovere la foto.")}});let l=Ye("#extra");if(l){let u=Ye("#action-slot"),d=Ye("#new-action"),m=()=>{d.value=Be.actions[+u.value]??""};u.onchange=m,m(),l.onsubmit=f=>{if(f.preventDefault(),!Oi||!no())return;let g=+u.value,v=Be.actionIds[g],p=d.value.trim();!p||v===void 0||Ti.some(h=>Gi(h).done.includes(v))||(Be.actions[g]=p,fi(),Xc(n),Vi("Buona azione aggiornata."))}}}async function V_(n){let e=URL.createObjectURL(n);try{let t=new Image;t.src=e,await t.decode();let i=720/Math.max(t.naturalWidth,t.naturalHeight),s=Math.min(1,i),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t.naturalWidth*s)),r.height=Math.max(1,Math.round(t.naturalHeight*s));let o=r.getContext("2d");return o.fillStyle="#ffefd5",o.fillRect(0,0,r.width,r.height),o.drawImage(t,0,0,r.width,r.height),await new Promise((a,c)=>r.toBlob(l=>l?a(l):c(Error("image")),"image/jpeg",.87))}finally{URL.revokeObjectURL(e)}}function G_(){fetch(pn?"layout-bottega.json?v=24":"layout.json?v=11").then(n=>n.ok?n.json():Promise.reject()).then(n=>{function e(){let t=window.innerWidth,i=window.innerHeight,s=n[t<760||t/i<.92?"-mobile":"desktop"];if(!s?.board)return;let r=s.w,o=s.h,a=m=>m.map(([f,g])=>[f*t/r,g*i/o]);function c(m,f,g,v){if(!f)return;let[[p,h],[x,y],[_,I],[A,k]]=a(f),P=x-_,b=A-_,M=p-x+_-A,N=y-I,W=k-I,H=h-y+I-k,E=P*W-b*N;if(!E)return;let B=(M*W-b*H)/E,V=(P*H-M*N)/E;Ye(m).style.transform="matrix3d("+[(x-p+B*x)/g,(y-h+B*y)/g,0,B/g,(A-p+V*A)/v,(k-h+V*k)/v,0,V/v,0,0,1,0,p,h,0,1].join(",")+")"}c("#boardFace",s.board,440,290);let l=Ye("#santa-cue"),u=(m,f,g)=>{!l||l.dataset.anchor!==m||(l.style.setProperty("--pin-x",Math.max(91,Math.min(t-91,f))+"px"),l.style.setProperty("--pin-y",Math.max(90,Math.min(i-85,g))+"px"),l.dataset.position="anchored")};function d(){let m=document.body.classList.contains("flap-open"),f=s[m?"flapOpen":"flapShape"];if(!f?.length)return;let g=a(f),v=g.map(P=>P[0]),p=g.map(P=>P[1]),h=Math.min(...v),x=Math.max(...v),y=Math.min(...p),_=Math.max(...p),I=Ye("#mailbox");Object.assign(I.style,{left:h+"px",top:y+"px",width:x-h+"px",height:_-y+"px",transform:"none",clipPath:"polygon("+g.map(P=>[P[0]-h,P[1]-y].map(b=>b.toFixed(2)+"px").join(" ")).join(",")+")"});let A=(h+x)*.5,k=(y+_)*.5;Ye("#read-envelope").style.left=A+"px",Ye("#read-envelope").style.top=k+"px",Ye("#delivery").style.left=A+"px",Ye("#delivery").style.top=k+"px",u("mailbox",A,k),u("delivery",A,k),Bi(l,m&&l?.dataset.anchor==="delivery",matchMedia("(prefers-reduced-motion: reduce)").matches,Fc)}document.body.classList.add("aligned-flat"),document.body.classList.toggle("fallback-portrait",s===n["-mobile"]),d(),window.flatFlap&&window.flatFlap.disconnect(),window.flatFlap=new MutationObserver(d),window.flatFlap.observe(document.body,{attributes:!0,attributeFilter:["class"]}),l&&window.flatFlap.observe(l,{attributes:!0,attributeFilter:["data-anchor"]})}e(),window.addEventListener("resize",e,{passive:!0})}).catch(()=>{})}pn&&document.body.classList.add("boutique-mode");var H_=Xh({...Dm,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches});try{Dn=hm(Ye("#canvas"),{cinema:wm,boutique:pn,sleighTour:Am,intro:H_,openingShot:Jh||!Xi,registerEnabled:Xi,onMagic:Fc,asset:n=>/^bottega\/(vetrina|fianco)-(sinistra|destra|sinistro|destro)\.webp$/.test(n)?n+"?v=26":n}),window.sceneStats=()=>Dn.stats(),document.body.classList.add("physical-ui"),document.documentElement.classList.add("scene-viewport")}catch{document.body.classList.add("no-webgl"),G_()}if(Jh)try{sessionStorage.setItem("vigilia-intro-33","seen")}catch{}ei();Gc||Vi("La memoria di questo browser non \xE8 disponibile.");})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
