(()=>{var Il="172";var hf=0,eh=1,df=2;var th=1,Ll=2,Li=3,is=0,_n=1,Nt=2,ls=0,Gs=1,Mi=2,nh=3,ih=4,ff=5,Ts=100,pf=101,mf=102,gf=103,vf=104,yf=200,xf=201,_f=202,Mf=203,rl=204,ol=205,bf=206,Sf=207,Tf=208,wf=209,Af=210,Ef=211,Cf=212,Rf=213,Pf=214,Dl=0,Ul=1,Nl=2,Hs=3,Fl=4,Bl=5,Ol=6,zl=7,sh=0,If=1,Lf=2,cs=0,Df=1,Uf=2,Nf=3,kl=4,Ff=5,Bf=6,Of=7;var rh=300,nr=301,ir=302,Vl=303,Gl=304,jo=306,ti=1e3,Ci=1001,al=1002,zn=1003,zf=1004;var Qo=1005;var xn=1006,Hl=1007;var Rs=1008;var Vn=1009,oh=1010,ah=1011,Zr=1012,Wl=1013,Di=1014,bi=1015,Ui=1016,Xl=1017,ql=1018,sr=1020,lh=35902,ch=1021,uh=1022,li=1023,hh=1024,dh=1025,Vs=1026,Ws=1027,Yl=1028,Zl=1029,fh=1030,Jl=1031;var $l=1033,ea=33776,ta=33777,na=33778,ia=33779,Kl=35840,jl=35841,Ql=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,uc=37814,hc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,vc=37821,sa=36492,yc=36494,xc=36495,ph=36283,_c=36284,Mc=36285,bc=36286;var wo=2300,ll=2301,sl=2302,Vu=2400,Gu=2401,Hu=2402;var kf=3200,Vf=3201;var mh=0,Gf=1,Jn="",Mt="srgb",Xs="srgb-linear",Ao="linear",zt="srgb";var ks=7680;var Wu=519,Hf=512,Wf=513,Xf=514,gh=515,qf=516,Yf=517,Zf=518,Jf=519,cl=35044;var vh="300 es",Ri=2e3,Eo=2001,ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=1234567,Mo=Math.PI/180,qs=180/Math.PI;function Pi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function yh(n,e){return(n%e+e)%e}function v0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function y0(n,e,t){return n!==e?(t-n)/(e-n):0}function bo(n,e,t){return(1-t)*n+t*e}function x0(n,e,t,i){return bo(n,e,1-Math.exp(-t*i))}function _0(n,e=1){return e-Math.abs(yh(n,e*2)-e)}function M0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function b0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function S0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function T0(n,e){return n+Math.random()*(e-n)}function w0(n){return n*(.5-Math.random())}function A0(n){n!==void 0&&(Id=n);let e=Id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E0(n){return n*Mo}function C0(n){return n*qs}function R0(n){return(n&n-1)===0&&n!==0}function P0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function I0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function L0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),m=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*m,a*l);break;case"YZY":n.set(c*m,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*m,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ci={DEG2RAD:Mo,RAD2DEG:qs,generateUUID:Pi,clamp:pt,euclideanModulo:yh,mapLinear:v0,inverseLerp:y0,lerp:bo,damp:x0,pingpong:_0,smoothstep:M0,smootherstep:b0,randInt:S0,randFloat:T0,randFloatSpread:w0,seededRandom:A0,degToRad:E0,radToDeg:C0,isPowerOfTwo:R0,ceilPowerOfTwo:P0,floorPowerOfTwo:I0,setQuaternionFromProperEuler:L0,normalize:Bt,denormalize:vi},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],m=i[2],f=i[5],g=i[8],v=s[0],p=s[3],h=s[6],_=s[1],y=s[4],x=s[7],P=s[2],A=s[5],F=s[8];return r[0]=o*v+a*_+c*P,r[3]=o*p+a*y+c*A,r[6]=o*h+a*x+c*F,r[1]=l*v+u*_+d*P,r[4]=l*p+u*y+d*A,r[7]=l*h+u*x+d*F,r[2]=m*v+f*_+g*P,r[5]=m*p+f*y+g*A,r[8]=m*h+f*x+g*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,m=a*c-u*r,f=l*r-o*c,g=t*d+i*m+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=m*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mu.makeScale(e,t)),this}rotate(e){return this.premultiply(mu.makeRotation(-e)),this}translate(e,t){return this.premultiply(mu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mu=new dt;function xh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $f(){let n=Or("canvas");return n.style.display="block",n}var Ld={};function rr(n){n in Ld||(Ld[n]=!0,console.warn(n))}function Kf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function jf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Dd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let n={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Ao:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xs]:{primaries:e,whitePoint:i,transfer:Ao,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),n}var Ct=D0();function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,ul=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xr===void 0&&(xr=Or("canvas")),xr.width=e.width,xr.height=e.height;let i=xr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ts(t[i]/255)*255):t[i]=ts(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gu(s[o].image)):r.push(gu(s[o]))}else r=gu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N0=0,Cn=class n extends ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ci,s=Ci,r=xn,o=Rs,a=li,c=Vn,l=n.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Pi(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ti:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ti:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=rh;Cn.DEFAULT_ANISOTROPY=1;var Ot=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],m=c[1],f=c[5],g=c[9],v=c[2],p=c[6],h=c[10];if(Math.abs(u-m)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,P=(h+1)/2,A=(u+m)/4,F=(d+v)/4,I=(g+p)/4;return y>x&&y>P?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=F/i):x>P?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=I/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=F/r,s=I/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(m-u)*(m-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-v)/_,this.z=(m-u)/_,this.w=Math.acos((l+f+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends ss{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ro=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],m=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=m,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==m||l!==f||u!==g){let p=1-a,h=c*m+l*f+u*g+d*v,_=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let P=Math.sqrt(y),A=Math.atan2(P,h*_);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}let x=a*_;if(c=c*p+m*x,l=l*p+f*x,u=u*p+g*x,d=d*p+v*x,p===1-a){let P=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=P,l*=P,u*=P,d*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],m=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*m,e[t+1]=c*g+u*m+l*d-a*f,e[t+2]=l*g+u*f+a*m-c*d,e[t+3]=u*g-a*d-c*m-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),m=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=m*u*d+l*f*g,this._y=l*f*d-m*u*g,this._z=l*u*g+m*f*d,this._w=l*u*d-m*f*g;break;case"YXZ":this._x=m*u*d+l*f*g,this._y=l*f*d-m*u*g,this._z=l*u*g-m*f*d,this._w=l*u*d+m*f*g;break;case"ZXY":this._x=m*u*d-l*f*g,this._y=l*f*d+m*u*g,this._z=l*u*g+m*f*d,this._w=l*u*d-m*f*g;break;case"ZYX":this._x=m*u*d-l*f*g,this._y=l*f*d+m*u*g,this._z=l*u*g-m*f*d,this._w=l*u*d+m*f*g;break;case"YZX":this._x=m*u*d+l*f*g,this._y=l*f*d+m*u*g,this._z=l*u*g-m*f*d,this._w=l*u*d-m*f*g;break;case"XZY":this._x=m*u*d-l*f*g,this._y=l*f*d-m*u*g,this._z=l*u*g+m*f*d,this._w=l*u*d+m*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],m=i+a+d;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,m=Math.sin(t*u)/l;return this._w=o*d+this._w*m,this._x=i*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vu.copy(this).projectOnVector(e),this.sub(vu)}reflect(e){return this.sub(vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vu=new D,Nd=new Rn,vn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),La.subVectors(this.max,uo),_r.subVectors(e.a,uo),Mr.subVectors(e.b,uo),br.subVectors(e.c,uo),ys.subVectors(Mr,_r),xs.subVectors(br,Mr),Fs.subVectors(_r,br);let t=[0,-ys.z,ys.y,0,-xs.z,xs.y,0,-Fs.z,Fs.y,ys.z,0,-ys.x,xs.z,0,-xs.x,Fs.z,0,-Fs.x,-ys.y,ys.x,0,-xs.y,xs.x,0,-Fs.y,Fs.x,0];return!yu(t,_r,Mr,br,La)||(t=[1,0,0,0,1,0,0,0,1],!yu(t,_r,Mr,br,La))?!1:(Da.crossVectors(ys,xs),t=[Da.x,Da.y,Da.z],yu(t,_r,Mr,br,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ji=[new D,new D,new D,new D,new D,new D,new D,new D],pi=new D,Ia=new vn,_r=new D,Mr=new D,br=new D,ys=new D,xs=new D,Fs=new D,uo=new D,La=new D,Da=new D,Bs=new D;function yu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bs.fromArray(n,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),u=i.dot(Bs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var F0=new vn,ho=new D,xu=new D,rs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):F0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(xu)),this.expandByPoint(ho.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new D,_u=new D,Ua=new D,_s=new D,Mu=new D,Na=new D,bu=new D,ws=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_u.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(_u);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ua),a=_s.dot(this.direction),c=-_s.dot(Ua),l=_s.lengthSq(),u=Math.abs(1-o*o),d,m,f,g;if(u>0)if(d=o*c-a,m=o*a-c,g=r*u,d>=0)if(m>=-g)if(m<=g){let v=1/u;d*=v,m*=v,f=d*(d+o*m+2*a)+m*(o*d+m+2*c)+l}else m=r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+l;else m=-r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+l;else m<=-g?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+m*(m+2*c)+l):m<=g?(d=0,m=Math.min(Math.max(-r,-c),r),f=m*(m+2*c)+l):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+m*(m+2*c)+l);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_u).addScaledVector(Ua,m),f}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,r){Mu.subVectors(t,e),Na.subVectors(i,e),bu.crossVectors(Mu,Na);let o=this.direction.dot(bu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,e);let c=a*this.direction.dot(Na.crossVectors(_s,Na));if(c<0)return null;let l=a*this.direction.dot(Mu.cross(_s));if(l<0||c+l>o)return null;let u=-a*_s.dot(bu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class n{constructor(e,t,i,s,r,o,a,c,l,u,d,m,f,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,m,f,g,v,p)}set(e,t,i,s,r,o,a,c,l,u,d,m,f,g,v,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=m,h[3]=f,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let m=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=m-v*l,t[9]=-a*c,t[2]=v-m*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let m=c*u,f=c*d,g=l*u,v=l*d;t[0]=m+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*u,f=c*d,g=l*u,v=l*d;t[0]=m-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=m*l+v,t[1]=c*d,t[5]=v*l+m,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-m*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=m-v*d}else if(e.order==="XZY"){let m=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=m*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,O0)}lookAt(e,t,i){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ms.crossVectors(i,qn),Ms.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ms.crossVectors(i,qn)),Ms.normalize(),Fa.crossVectors(qn,Ms),s[0]=Ms.x,s[4]=Fa.x,s[8]=qn.x,s[1]=Ms.y,s[5]=Fa.y,s[9]=qn.y,s[2]=Ms.z,s[6]=Fa.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],m=i[9],f=i[13],g=i[2],v=i[6],p=i[10],h=i[14],_=i[3],y=i[7],x=i[11],P=i[15],A=s[0],F=s[4],I=s[8],b=s[12],M=s[1],L=s[5],G=s[9],W=s[13],R=s[2],N=s[6],V=s[10],Y=s[14],z=s[3],q=s[7],oe=s[11],Z=s[15];return r[0]=o*A+a*M+c*R+l*z,r[4]=o*F+a*L+c*N+l*q,r[8]=o*I+a*G+c*V+l*oe,r[12]=o*b+a*W+c*Y+l*Z,r[1]=u*A+d*M+m*R+f*z,r[5]=u*F+d*L+m*N+f*q,r[9]=u*I+d*G+m*V+f*oe,r[13]=u*b+d*W+m*Y+f*Z,r[2]=g*A+v*M+p*R+h*z,r[6]=g*F+v*L+p*N+h*q,r[10]=g*I+v*G+p*V+h*oe,r[14]=g*b+v*W+p*Y+h*Z,r[3]=_*A+y*M+x*R+P*z,r[7]=_*F+y*L+x*N+P*q,r[11]=_*I+y*G+x*V+P*oe,r[15]=_*b+y*W+x*Y+P*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],m=e[10],f=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+r*c*d-s*l*d-r*a*m+i*l*m+s*a*f-i*c*f)+v*(+t*c*f-t*l*m+r*o*m-s*o*f+s*l*u-r*c*u)+p*(+t*l*d-t*a*f-r*o*d+i*o*f+r*a*u-i*l*u)+h*(-s*a*u-t*c*d+t*a*m+s*o*d-i*o*m+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],m=e[10],f=e[11],g=e[12],v=e[13],p=e[14],h=e[15],_=d*p*l-v*m*l+v*c*f-a*p*f-d*c*h+a*m*h,y=g*m*l-u*p*l-g*c*f+o*p*f+u*c*h-o*m*h,x=u*v*l-g*d*l+g*a*f-o*v*f-u*a*h+o*d*h,P=g*d*c-u*v*c-g*a*m+o*v*m+u*a*p-o*d*p,A=t*_+i*y+s*x+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/A;return e[0]=_*F,e[1]=(v*m*r-d*p*r-v*s*f+i*p*f+d*s*h-i*m*h)*F,e[2]=(a*p*r-v*c*r+v*s*l-i*p*l-a*s*h+i*c*h)*F,e[3]=(d*c*r-a*m*r-d*s*l+i*m*l+a*s*f-i*c*f)*F,e[4]=y*F,e[5]=(u*p*r-g*m*r+g*s*f-t*p*f-u*s*h+t*m*h)*F,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*h-t*c*h)*F,e[7]=(o*m*r-u*c*r+u*s*l-t*m*l-o*s*f+t*c*f)*F,e[8]=x*F,e[9]=(g*d*r-u*v*r-g*i*f+t*v*f+u*i*h-t*d*h)*F,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*h+t*a*h)*F,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*f-t*a*f)*F,e[12]=P*F,e[13]=(u*v*s-g*d*s+g*i*m-t*v*m-u*i*p+t*d*p)*F,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*p-t*a*p)*F,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*m+t*a*m)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,m=r*l,f=r*u,g=r*d,v=o*u,p=o*d,h=a*d,_=c*l,y=c*u,x=c*d,P=i.x,A=i.y,F=i.z;return s[0]=(1-(v+h))*P,s[1]=(f+x)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(m+h))*A,s[6]=(p+_)*A,s[7]=0,s[8]=(g+y)*F,s[9]=(p-_)*F,s[10]=(1-(m+v))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),a=Sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let l=1/r,u=1/o,d=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,t.setFromRotationMatrix(mi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ri){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),f,g;if(a===Ri)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Eo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ri){let c=this.elements,l=1/(t-e),u=1/(i-s),d=1/(o-r),m=(t+e)*l,f=(i+s)*u,g,v;if(a===Ri)g=(o+r)*d,v=-2*d;else if(a===Eo)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Sr=new D,mi=new bt,B0=new D(0,0,0),O0=new D(1,1,1),Ms=new D,Fa=new D,qn=new D,Fd=new bt,Bd=new Rn,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z0=0,Od=new D,Tr=new Rn,Ki=new bt,Ba=new D,fo=new D,k0=new D,V0=new Rn,zd=new D(1,0,0),kd=new D(0,1,0),Vd=new D(0,0,1),Gd={type:"added"},G0={type:"removed"},wr={type:"childadded",child:null},Su={type:"childremoved",child:null},Rt=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new yi,i=new Rn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new dt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ba.copy(e):Ba.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(fo,Ba,this.up):Ki.lookAt(Ba,fo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gd),wr.child=e,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G0),Su.child=e,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gd),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),m=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new D,ji=new D,Tu=new D,Qi=new D,Ar=new D,Er=new D,Hd=new D,wu=new D,Au=new D,Eu=new D,Cu=new Ot,Ru=new Ot,Pu=new Ot,es=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),ji.subVectors(i,t),Tu.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(ji),c=gi.dot(Tu),l=ji.dot(ji),u=ji.dot(Tu),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,f=(l*c-a*u)*m,g=(o*u-a*c)*m;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Cu.setScalar(0),Ru.setScalar(0),Pu.setScalar(0),Cu.fromBufferAttribute(e,t),Ru.fromBufferAttribute(e,i),Pu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Cu,r.x),o.addScaledVector(Ru,r.y),o.addScaledVector(Pu,r.z),o}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),ji.subVectors(e,t),gi.cross(ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),gi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Er.subVectors(r,i),wu.subVectors(e,i);let c=Ar.dot(wu),l=Er.dot(wu);if(c<=0&&l<=0)return t.copy(i);Au.subVectors(e,s);let u=Ar.dot(Au),d=Er.dot(Au);if(u>=0&&d<=u)return t.copy(s);let m=c*d-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ar,o);Eu.subVectors(e,r);let f=Ar.dot(Eu),g=Er.dot(Eu);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Er,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Hd.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Hd,a);let h=1/(p+v+m);return o=v*h,a=m*h,t.copy(i).addScaledVector(Ar,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function Iu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ct.workingColorSpace){if(e=yh(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Iu(o,r,e+1/3),this.g=Iu(o,r,e),this.b=Iu(o,r,e-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ct.fromWorkingColorSpace(En.copy(this),e),Math.round(pt(En.r*255,0,255))*65536+Math.round(pt(En.g*255,0,255))*256+Math.round(pt(En.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Mt){Ct.fromWorkingColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Oa);let i=bo(bs.h,Oa.h,t),s=bo(bs.s,Oa.s,t),r=bo(bs.l,Oa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ze;Ze.NAMES=ep;var H0=0,Ii=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Gs,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==ol&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pn=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new D,za=new _e,Kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cl,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}};var Po=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Io=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var et=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},W0=0,Qn=new bt,Lu=new Rt,Cr=new D,Yn=new vn,po=new vn,mn=new D,St=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?Io:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Lu.lookAt(e),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Yn.min,po.min),Yn.expandByPoint(mn),mn.addVectors(Yn.max,po.max),Yn.expandByPoint(mn)):(Yn.expandByPoint(po.min),Yn.expandByPoint(po.max))}Yn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)mn.fromBufferAttribute(a,l),c&&(Cr.fromBufferAttribute(e,l),mn.add(Cr)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new D,c[I]=new D;let l=new D,u=new D,d=new D,m=new _e,f=new _e,g=new _e,v=new D,p=new D;function h(I,b,M){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,M),m.fromBufferAttribute(r,I),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(l),d.sub(l),f.sub(m),g.sub(m);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[I].add(v),a[b].add(v),a[M].add(v),c[I].add(p),c[b].add(p),c[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,b=_.length;I<b;++I){let M=_[I],L=M.start,G=M.count;for(let W=L,R=L+G;W<R;W+=3)h(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let y=new D,x=new D,P=new D,A=new D;function F(I){P.fromBufferAttribute(s,I),A.copy(P);let b=a[I];y.copy(b),y.sub(P.multiplyScalar(P.dot(b))).normalize(),x.crossVectors(A,b);let L=x.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,b=_.length;I<b;++I){let M=_[I],L=M.start,G=M.count;for(let W=L,R=L+G;W<R;W+=3)F(e.getX(W+0)),F(e.getX(W+1)),F(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,d=new D;if(e)for(let m=0,f=e.count;m<f;m+=3){let g=e.getX(m+0),v=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,m=new l.constructor(c.length*u),f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let h=0;h<u;h++)m[g++]=l[f++]}return new Kt(m,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let m=l[u],f=e(m,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,m=l.length;d<m;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let m=0,f=d.length;m<f;m++)u.push(d[m].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wd=new bt,Os=new ws,ka=new rs,Xd=new D,Va=new D,Ga=new D,Ha=new D,Du=new D,Wa=new D,qd=new D,Xa=new D,Ke=class extends Rt{constructor(e=new St,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Du.fromBufferAttribute(d,e),o?Wa.addScaledVector(Du,u):Wa.addScaledVector(Du.sub(t),u))}t.add(Wa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(ka.containsPoint(Os.origin)===!1&&(Os.intersectSphere(ka,Xd)===null||Os.origin.distanceToSquared(Xd)>(e.far-e.near)**2))&&(Wd.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Wd),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],h=o[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=_,P=y;x<P;x+=3){let A=a.getX(x),F=a.getX(x+1),I=a.getX(x+2);s=qa(this,h,e,i,l,u,d,A,F,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,h=v;p<h;p+=3){let _=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);s=qa(this,o,e,i,l,u,d,_,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],h=o[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=_,P=y;x<P;x+=3){let A=x,F=x+1,I=x+2;s=qa(this,h,e,i,l,u,d,A,F,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,h=v;p<h;p+=3){let _=p,y=p+1,x=p+2;s=qa(this,o,e,i,l,u,d,_,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function X0(n,e,t,i,s,r,o,a){let c;if(e.side===_n?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===is,a),c===null)return null;Xa.copy(a),Xa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Xa);return l<t.near||l>t.far?null:{distance:l,point:Xa.clone(),object:n}}function qa(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Va),n.getVertexPosition(c,Ga),n.getVertexPosition(l,Ha);let u=X0(n,e,t,i,Va,Ga,Ha,qd);if(u){let d=new D;es.getBarycoord(qd,Va,Ga,Ha,d),s&&(u.uv=es.getInterpolatedAttribute(s,a,c,l,d,new _e)),r&&(u.uv1=es.getInterpolatedAttribute(r,a,c,l,d,new _e)),o&&(u.normal=es.getInterpolatedAttribute(o,a,c,l,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new D,materialIndex:0};es.getNormal(Va,Ga,Ha,m.normal),u.face=m,u.barycoord=d}return u}var Pt=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],m=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function g(v,p,h,_,y,x,P,A,F,I,b){let M=x/F,L=P/I,G=x/2,W=P/2,R=A/2,N=F+1,V=I+1,Y=0,z=0,q=new D;for(let oe=0;oe<V;oe++){let Z=oe*L-W;for(let ue=0;ue<N;ue++){let be=ue*M-G;q[v]=be*_,q[p]=Z*y,q[h]=R,l.push(q.x,q.y,q.z),q[v]=0,q[p]=0,q[h]=A>0?1:-1,u.push(q.x,q.y,q.z),d.push(ue/F),d.push(1-oe/I),Y+=1}}for(let oe=0;oe<I;oe++)for(let Z=0;Z<F;Z++){let ue=m+Z+N*oe,be=m+Z+N*(oe+1),te=m+(Z+1)+N*(oe+1),$=m+(Z+1)+N*oe;c.push(ue,be,$),c.push(be,te,$),z+=6}a.addGroup(f,z,b),f+=z,m+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=or(n[t]);for(let s in i)e[s]=i[s]}return e}function q0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _h(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var tp={clone:or,merge:Ln},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Lo=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new D,Yd=new _e,Zd=new _e,gn=class extends Lo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Yd,Zd),t.subVectors(Zd,Yd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rr=-90,Pr=1,kr=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Rr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Rr,Pr,e,t);r.layers=this.layers,this.add(r);let o=new gn(Rr,Pr,e,t);o.layers=this.layers,this.add(o);let a=new gn(Rr,Pr,e,t);a.layers=this.layers,this.add(a);let c=new gn(Rr,Pr,e,t);c.layers=this.layers,this.add(c);let l=new gn(Rr,Pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,m,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Do=class extends Cn{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:nr,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vr=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Do(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pt(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ls});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=xn),new kr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ys=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zs=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Uo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new D,Gr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hr=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ir,mo=new D,Lr=new D,Dr=new D,Ur=new _e,go=new _e,np=new bt,Ya=new D,vo=new D,Za=new D,Jd=new _e,Uu=new _e,$d=new _e,No=class extends Rt{constructor(e=new Hr){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Uo(t,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Gr(i,3,0,!1)),Ir.setAttribute("uv",new Gr(i,2,3,!1))}this.geometry=Ir,this.material=e,this.center=new _e(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Dr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ja(Ya.set(-.5,-.5,0),Dr,o,Lr,s,r),Ja(vo.set(.5,-.5,0),Dr,o,Lr,s,r),Ja(Za.set(.5,.5,0),Dr,o,Lr,s,r),Jd.set(0,0),Uu.set(1,0),$d.set(1,1);let a=e.ray.intersectTriangle(Ya,vo,Za,!1,mo);if(a===null&&(Ja(vo.set(-.5,.5,0),Dr,o,Lr,s,r),Uu.set(0,1),a=e.ray.intersectTriangle(Ya,Za,vo,!1,mo),a===null))return;let c=e.ray.origin.distanceTo(mo);c<e.near||c>e.far||t.push({distance:c,point:mo.clone(),uv:es.getInterpolation(mo,Ya,vo,Za,Jd,Uu,$d,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ja(n,e,t,i,s,r){Ur.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(go.x=r*Ur.x-s*Ur.y,go.y=s*Ur.x+r*Ur.y):go.copy(Ur),n.copy(e),n.x+=go.x,n.y+=go.y,n.applyMatrix4(np)}var fl=class extends Cn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=zn,u=zn,d,m){super(null,o,a,c,l,u,s,r,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class extends Kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new bt,Kd=new bt,$a=[],jd=new vn,J0=new bt,yo=new Ke,xo=new rs,xi=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),jd.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),xo.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(i),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Kd.multiplyMatrices(i,Nr),yo.matrixWorld=Kd,yo.raycast(e,$a);for(let o=0,a=$a.length;o<a;o++){let c=$a[o];c.instanceId=r,c.object=this,t.push(c)}$a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fl(new Float32Array(s*this.count),s,this.count,Yl,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Nu=new D,$0=new D,K0=new dt,ei=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nu.subVectors(i,t).cross($0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||K0.getNormalMatrix(e),s=this.coplanarPoint(Nu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new rs,Ka=new D,Wr=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],m=s[7],f=s[8],g=s[9],v=s[10],p=s[11],h=s[12],_=s[13],y=s[14],x=s[15];if(i[0].setComponents(c-r,m-l,p-f,x-h).normalize(),i[1].setComponents(c+r,m+l,p+f,x+h).normalize(),i[2].setComponents(c+o,m+u,p+g,x+_).normalize(),i[3].setComponents(c-o,m-u,p-g,x-_).normalize(),i[4].setComponents(c-a,m-d,p-v,x-y).normalize(),t===Ri)i[5].setComponents(c+a,m+d,p+v,x+y).normalize();else if(t===Eo)i[5].setComponents(a,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xr=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qd=new bt,Xu=new ws,ja=new rs,Qa=new D,Fo=class extends Rt{constructor(e=new St,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Qd.copy(s).invert(),Xu.copy(e.ray).applyMatrix4(Qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let m=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=m,v=f;g<v;g++){let p=l.getX(g);Qa.fromBufferAttribute(d,p),ef(Qa,p,c,s,e,t,this)}}else{let m=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=m,v=f;g<v;g++)Qa.fromBufferAttribute(d,g),ef(Qa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ef(n,e,t,i,s,r,o){let a=Xu.distanceSqToPoint(n);if(a<t){let c=new D;Xu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ut=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var jt=class extends Cn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Js=class extends Cn{constructor(e,t,i,s,r,o,a,c,l,u=Vs){if(u!==Vs&&u!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Vs&&(i=Di),i===void 0&&u===Ws&&(i=sr),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zn,this.minFilter=c!==void 0?c:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,f=(o-u)/m;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new _e:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,s=[],r=[],o=[],a=new D,c=new bt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qr=class extends Zn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,f=l-this.aY;c=m*u-f*d+this.aX,l=m*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pl=class extends qr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;m*=u,f*=u,s(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var el=new D,Fu=new Mh,Bu=new Mh,Ou=new Mh,kn=class extends Zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(el.subVectors(s[0],s[1]).add(s[0]),l=el);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(el.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=el),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(m),f),p=Math.pow(m.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Fu.initNonuniformCatmullRom(l.x,d.x,m.x,u.x,g,v,p),Bu.initNonuniformCatmullRom(l.y,d.y,m.y,u.y,g,v,p),Ou.initNonuniformCatmullRom(l.z,d.z,m.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Fu.initCatmullRom(l.x,d.x,m.x,u.x,this.tension),Bu.initCatmullRom(l.y,d.y,m.y,u.y,this.tension),Ou.initCatmullRom(l.z,d.z,m.z,u.z,this.tension));return i.set(Fu.calc(c),Bu.calc(c),Ou.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tf(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function j0(n,e){let t=1-n;return t*t*e}function Q0(n,e){return 2*(1-n)*n*e}function eg(n,e){return n*n*e}function So(n,e,t,i){return j0(n,e)+Q0(n,t)+eg(n,i)}function tg(n,e){let t=1-n;return t*t*t*e}function ng(n,e){let t=1-n;return 3*t*t*n*e}function ig(n,e){return 3*(1-n)*n*n*e}function sg(n,e){return n*n*n*e}function To(n,e,t,i,s){return tg(n,e)+ng(n,t)+ig(n,i)+sg(n,s)}var Bo=class extends Zn{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends Zn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y),To(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends Zn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Zn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Zn{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Zn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y),So(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(tf(a,c.x,l.x,u.x,d.x),tf(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:kn,CubicBezierCurve:Bo,CubicBezierCurve3:ml,EllipseCurve:qr,LineCurve:Oo,LineCurve3:gl,QuadraticBezierCurve:zo,QuadraticBezierCurve3:ko,SplineCurve:Vo}),yl=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new vl[s.type]().fromJSON(s))}return this}},$s=class extends yl{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Oo(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new zo(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Bo(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new qr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Go=class n extends St{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new D,m=new _e,f=new D,g=new D,v=new D,p=0,h=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,h=e[_+1].y-e[_].y,f.x=h*1,f.y=-p,f.z=h*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,h=e[_+1].y-e[_].y,f.x=h*1,f.y=-p,f.z=h*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=t;_++){let y=i+_*u*s,x=Math.sin(y),P=Math.cos(y);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*x,d.y=e[A].y,d.z=e[A].x*P,o.push(d.x,d.y,d.z),m.x=_/t,m.y=A/(e.length-1),a.push(m.x,m.y);let F=c[3*A+0]*x,I=c[3*A+1],b=c[3*A+0]*P;l.push(F,I,b)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,P=x,A=x+e.length,F=x+e.length+1,I=x+1;r.push(P,A,I),r.push(F,I,A)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class n extends St{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],f=[],g=0,v=[],p=i/2,h=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(f,2));function _(){let x=new D,P=new D,A=0,F=(t-e)/i;for(let I=0;I<=r;I++){let b=[],M=I/r,L=M*(t-e)+e;for(let G=0;G<=s;G++){let W=G/s,R=W*c+a,N=Math.sin(R),V=Math.cos(R);P.x=L*N,P.y=-M*i+p,P.z=L*V,d.push(P.x,P.y,P.z),x.set(N,F,V).normalize(),m.push(x.x,x.y,x.z),f.push(W,1-M),b.push(g++)}v.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let M=v[b][I],L=v[b+1][I],G=v[b+1][I+1],W=v[b][I+1];(e>0||b!==0)&&(u.push(M,L,W),A+=3),(t>0||b!==r-1)&&(u.push(L,G,W),A+=3)}l.addGroup(h,A,0),h+=A}function y(x){let P=g,A=new _e,F=new D,I=0,b=x===!0?e:t,M=x===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*M,0),m.push(0,M,0),f.push(.5,.5),g++;let L=g;for(let G=0;G<=s;G++){let R=G/s*c+a,N=Math.cos(R),V=Math.sin(R);F.x=b*V,F.y=p*M,F.z=b*N,d.push(F.x,F.y,F.z),m.push(0,M,0),A.x=N*.5+.5,A.y=V*.5*M+.5,f.push(A.x,A.y),g++}for(let G=0;G<s;G++){let W=P+G,R=L+G;x===!0?u.push(R,R+1,W):u.push(R+1,R,W),I+=3}l.addGroup(h,I,x===!0?1:2),h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ii=class n extends Vt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xt=class extends $s{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new $s().fromJSON(s))}return this}},rg={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ip(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,d,m,f;if(i&&(r=ug(n,e,r,t)),n.length>80*t){a=l=n[0],c=u=n[1];for(let g=t;g<s;g+=t)d=n[g],m=n[g+1],d<a&&(a=d),m<c&&(c=m),d>l&&(l=d),m>u&&(u=m);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return Ho(r,o,t,a,c,f,0),o}};function ip(n,e,t,i,s){let r,o;if(s===Mg(n,e,t,i)>0)for(r=e;r<t;r+=i)o=nf(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=nf(r,n[r],n[r+1],o);return o&&Sc(o,o.next)&&(Xo(o),o=o.next),o}function Ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Sc(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Xo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ho(n,e,t,i,s,r,o){if(!n)return;!o&&r&&mg(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ag(n,i,s,r):og(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Xo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=lg(Ks(n),e,t),Ho(n,e,t,i,s,r,2)):o===2&&cg(n,e,t,i,s,r):Ho(Ks(n),e,t,i,s,r,1);break}}}function og(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,m=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=m&&g.y>=d&&g.y<=f&&Fr(s,a,r,c,o,l,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ag(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,m=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<d?u<m?u:m:d<m?d:m,v=a>c?a>l?a:l:c>l?c:l,p=u>d?u>m?u:m:d>m?d:m,h=qu(f,g,e,t,i),_=qu(v,p,e,t,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=h&&x&&x.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Fr(a,u,c,d,l,m,y.x,y.y)&&Zt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Fr(a,u,c,d,l,m,x.x,x.y)&&Zt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=h;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Fr(a,u,c,d,l,m,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Fr(a,u,c,d,l,m,x.x,x.y)&&Zt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function lg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Sc(s,r)&&sp(s,i,i.next,r)&&Wo(s,r)&&Wo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Xo(i),Xo(i.next),i=n=r),i=i.next}while(i!==n);return Ks(i)}function cg(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yg(o,a)){let c=rp(o,a);o=Ks(o,o.next),c=Ks(c,c.next),Ho(o,e,t,i,s,r,0),Ho(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ug(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=ip(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(vg(l));for(s.sort(hg),r=0;r<s.length;r++)t=dg(s[r],t);return t}function hg(n,e){return n.x-e.x}function dg(n,e){let t=fg(n,e);if(!t)return e;let i=rp(t,n);return Ks(i,i.next),Ks(t,t.next)}function fg(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let m=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Fr(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Wo(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&pg(s,t)))&&(s=t,u=d)),t=t.next;while(t!==a);return s}function pg(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function mg(n,e,t,i){let s=n;do s.z===0&&(s.z=qu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gg(s)}function gg(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function qu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Fr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function yg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!xg(n,e)&&(Wo(n,e)&&Wo(e,n)&&_g(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||Sc(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Sc(n,e){return n.x===e.x&&n.y===e.y}function sp(n,e,t,i){let s=nl(Zt(n,e,t)),r=nl(Zt(n,e,i)),o=nl(Zt(t,i,n)),a=nl(Zt(t,i,e));return!!(s!==r&&o!==a||s===0&&tl(n,t,e)||r===0&&tl(n,i,e)||o===0&&tl(t,n,i)||a===0&&tl(t,e,i))}function tl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function nl(n){return n>0?1:n<0?-1:0}function xg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Wo(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function _g(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rp(n,e){let t=new Yu(n.i,n.x,n.y),i=new Yu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function nf(n,e,t,i){let s=new Yu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ns=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];sf(e),rf(i,e);let o=e.length;t.forEach(sf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,rf(i,t[c]);let a=rg.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function sf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var cn=class n extends St{constructor(e=new Xt([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:bg,y,x=!1,P,A,F,I;h&&(y=h.getSpacedPoints(u),x=!0,m=!1,P=h.computeFrenetFrames(u,!1),A=new D,F=new D,I=new D),m||(p=0,f=0,g=0,v=0);let b=a.extractPoints(l),M=b.shape,L=b.holes;if(!ns.isClockWise(M)){M=M.reverse();for(let he=0,ve=L.length;he<ve;he++){let O=L[he];ns.isClockWise(O)&&(L[he]=O.reverse())}}let W=ns.triangulateShape(M,L),R=M;for(let he=0,ve=L.length;he<ve;he++){let O=L[he];M=M.concat(O)}function N(he,ve,O){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ve,O)}let V=M.length,Y=W.length;function z(he,ve,O){let ze,xe,Le,me=he.x-ve.x,Ge=he.y-ve.y,Pe=O.x-he.x,U=O.y-he.y,T=me*me+Ge*Ge,re=me*U-Ge*Pe;if(Math.abs(re)>Number.EPSILON){let de=Math.sqrt(T),ge=Math.sqrt(Pe*Pe+U*U),fe=ve.x-Ge/de,He=ve.y+me/de,Ee=O.x-U/ge,De=O.y+Pe/ge,nt=((Ee-fe)*U-(De-He)*Pe)/(me*U-Ge*Pe);ze=fe+me*nt-he.x,xe=He+Ge*nt-he.y;let Me=ze*ze+xe*xe;if(Me<=2)return new _e(ze,xe);Le=Math.sqrt(Me/2)}else{let de=!1;me>Number.EPSILON?Pe>Number.EPSILON&&(de=!0):me<-Number.EPSILON?Pe<-Number.EPSILON&&(de=!0):Math.sign(Ge)===Math.sign(U)&&(de=!0),de?(ze=-Ge,xe=me,Le=Math.sqrt(T)):(ze=me,xe=Ge,Le=Math.sqrt(T/2))}return new _e(ze/Le,xe/Le)}let q=[];for(let he=0,ve=R.length,O=ve-1,ze=he+1;he<ve;he++,O++,ze++)O===ve&&(O=0),ze===ve&&(ze=0),q[he]=z(R[he],R[O],R[ze]);let oe=[],Z,ue=q.concat();for(let he=0,ve=L.length;he<ve;he++){let O=L[he];Z=[];for(let ze=0,xe=O.length,Le=xe-1,me=ze+1;ze<xe;ze++,Le++,me++)Le===xe&&(Le=0),me===xe&&(me=0),Z[ze]=z(O[ze],O[Le],O[me]);oe.push(Z),ue=ue.concat(Z)}for(let he=0;he<p;he++){let ve=he/p,O=f*Math.cos(ve*Math.PI/2),ze=g*Math.sin(ve*Math.PI/2)+v;for(let xe=0,Le=R.length;xe<Le;xe++){let me=N(R[xe],q[xe],ze);ie(me.x,me.y,-O)}for(let xe=0,Le=L.length;xe<Le;xe++){let me=L[xe];Z=oe[xe];for(let Ge=0,Pe=me.length;Ge<Pe;Ge++){let U=N(me[Ge],Z[Ge],ze);ie(U.x,U.y,-O)}}}let be=g+v;for(let he=0;he<V;he++){let ve=m?N(M[he],ue[he],be):M[he];x?(F.copy(P.normals[0]).multiplyScalar(ve.x),A.copy(P.binormals[0]).multiplyScalar(ve.y),I.copy(y[0]).add(F).add(A),ie(I.x,I.y,I.z)):ie(ve.x,ve.y,0)}for(let he=1;he<=u;he++)for(let ve=0;ve<V;ve++){let O=m?N(M[ve],ue[ve],be):M[ve];x?(F.copy(P.normals[he]).multiplyScalar(O.x),A.copy(P.binormals[he]).multiplyScalar(O.y),I.copy(y[he]).add(F).add(A),ie(I.x,I.y,I.z)):ie(O.x,O.y,d/u*he)}for(let he=p-1;he>=0;he--){let ve=he/p,O=f*Math.cos(ve*Math.PI/2),ze=g*Math.sin(ve*Math.PI/2)+v;for(let xe=0,Le=R.length;xe<Le;xe++){let me=N(R[xe],q[xe],ze);ie(me.x,me.y,d+O)}for(let xe=0,Le=L.length;xe<Le;xe++){let me=L[xe];Z=oe[xe];for(let Ge=0,Pe=me.length;Ge<Pe;Ge++){let U=N(me[Ge],Z[Ge],ze);x?ie(U.x,U.y+y[u-1].y,y[u-1].x+O):ie(U.x,U.y,d+O)}}}te(),$();function te(){let he=s.length/3;if(m){let ve=0,O=V*ve;for(let ze=0;ze<Y;ze++){let xe=W[ze];Te(xe[2]+O,xe[1]+O,xe[0]+O)}ve=u+p*2,O=V*ve;for(let ze=0;ze<Y;ze++){let xe=W[ze];Te(xe[0]+O,xe[1]+O,xe[2]+O)}}else{for(let ve=0;ve<Y;ve++){let O=W[ve];Te(O[2],O[1],O[0])}for(let ve=0;ve<Y;ve++){let O=W[ve];Te(O[0]+V*u,O[1]+V*u,O[2]+V*u)}}i.addGroup(he,s.length/3-he,0)}function $(){let he=s.length/3,ve=0;ne(R,ve),ve+=R.length;for(let O=0,ze=L.length;O<ze;O++){let xe=L[O];ne(xe,ve),ve+=xe.length}i.addGroup(he,s.length/3-he,1)}function ne(he,ve){let O=he.length;for(;--O>=0;){let ze=O,xe=O-1;xe<0&&(xe=he.length-1);for(let Le=0,me=u+p*2;Le<me;Le++){let Ge=V*Le,Pe=V*(Le+1),U=ve+ze+Ge,T=ve+xe+Ge,re=ve+xe+Pe,de=ve+ze+Pe;Re(U,T,re,de)}}}function ie(he,ve,O){c.push(he),c.push(ve),c.push(O)}function Te(he,ve,O){we(he),we(ve),we(O);let ze=s.length/3,xe=_.generateTopUV(i,s,ze-3,ze-2,ze-1);Fe(xe[0]),Fe(xe[1]),Fe(xe[2])}function Re(he,ve,O,ze){we(he),we(ve),we(ze),we(ve),we(O),we(ze);let xe=s.length/3,Le=_.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);Fe(Le[0]),Fe(Le[1]),Fe(Le[3]),Fe(Le[1]),Fe(Le[2]),Fe(Le[3])}function we(he){s.push(c[he*3+0]),s.push(c[he*3+1]),s.push(c[he*3+2])}function Fe(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Sg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vl[s.type]().fromJSON(s)),new n(i,e.options)}},bg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new _e(r,o),new _e(a,c),new _e(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],m=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],h=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-d),new _e(m,1-g),new _e(v,1-h)]:[new _e(a,1-c),new _e(u,1-d),new _e(f,1-g),new _e(p,1-h)]}};function Sg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var At=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,m=t/c,f=[],g=[],v=[],p=[];for(let h=0;h<u;h++){let _=h*m-o;for(let y=0;y<l;y++){let x=y*d-r;g.push(x,-_,0),v.push(0,0,1),p.push(y/a),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<a;_++){let y=_+l*h,x=_+l*(h+1),P=_+1+l*(h+1),A=_+1+l*h;f.push(y,x,A),f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var si=class n extends St{constructor(e=new Xt([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function l(u){let d=s.length/3,m=u.extractPoints(t),f=m.shape,g=m.holes;ns.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,h=g.length;p<h;p++){let _=g[p];ns.isClockWise(_)===!0&&(g[p]=_.reverse())}let v=ns.triangulateShape(f,g);for(let p=0,h=g.length;p<h;p++){let _=g[p];f=f.concat(_)}for(let p=0,h=f.length;p<h;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,h=v.length;p<h;p++){let _=v[p],y=_[0]+d,x=_[1]+d,P=_[2]+d;i.push(y,x,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Tg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Tg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var sn=class n extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new D,m=new D,f=[],g=[],v=[],p=[];for(let h=0;h<=i;h++){let _=[],y=h/i,x=0;h===0&&o===0?x=.5/t:h===i&&c===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){let A=P/t;d.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),m.copy(d).normalize(),v.push(m.x,m.y,m.z),p.push(A+x,1-y),_.push(l++)}u.push(_)}for(let h=0;h<i;h++)for(let _=0;_<t;_++){let y=u[h][_+1],x=u[h][_],P=u[h+1][_],A=u[h+1][_+1];(h!==0||o>0)&&f.push(y,x,A),(h!==i-1||c<Math.PI)&&f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ri=class n extends St{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new D,d=new D,m=new D;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let v=g/s*r,p=f/i*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,h=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(v,p,_),o.push(p,h,_)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var os=class n extends St{constructor(e=new ko(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new _e,u=new D,d=[],m=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(f,2));function v(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),_(),h()}function p(y){u=e.getPointAt(y/t,u);let x=o.normals[y],P=o.binormals[y];for(let A=0;A<=s;A++){let F=A/s*Math.PI*2,I=Math.sin(F),b=-Math.cos(F);c.x=b*x.x+I*P.x,c.y=b*x.y+I*P.y,c.z=b*x.z+I*P.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,d.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let P=(s+1)*(y-1)+(x-1),A=(s+1)*y+(x-1),F=(s+1)*y+x,I=(s+1)*(y-1)+x;g.push(P,A,I),g.push(A,F,I)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)l.x=y/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var It=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qo=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xl=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function il(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var js=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends js{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=e,a=2*t-i;break;case Hu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gu:o=e,c=2*i-t;break;case Hu:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,h=-m*p+2*m*v-m*g,_=(1+m)*p+(-1.5-2*m)*v+(-.5+m)*g+1,y=(-1-f)*p+(1.5+f)*v+.5*g,x=f*p-f*v;for(let P=0;P!==a;++P)r[P]=h*o[u+P]+_*o[l+P]+y*o[c+P]+x*o[d+P];return r}},bl=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*d+o[c+m]*u;return r}},Sl=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&wg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,m=d-i,f=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[m+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,m=o*i;for(let f=0;f!==i;++f)t[m+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=ll;var As=class extends oi{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=wo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends oi{};Tl.prototype.ValueTypeName="color";var wl=class extends oi{};wl.prototype.ValueTypeName="number";var Al=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yo=class extends oi{InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends oi{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=wo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends oi{};El.prototype.ValueTypeName="vector";var Zu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Cl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=l.length;d<m;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},op=new Cl,Yr=class{constructor(e){this.manager=e!==void 0?e:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rl=class extends Yr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zu.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Or("img");function c(){u(),Zu.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var _i=class extends Yr{constructor(e){super(e)}load(e,t,i,s){let r=new Cn,o=new Rl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Cs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zo=class extends Cs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zu=new bt,of=new D,af=new D,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;of.setFromMatrixPosition(e.matrixWorld),t.position.copy(of),af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(af),t.updateMatrixWorld(),zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ju=class extends Jo{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$o=class extends Cs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},lf=new bt,_o=new D,ku=new D,$u=class extends Jo{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),i.position.copy(_o),ku.copy(i.position),ku.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ku),i.updateMatrixWorld(),s.makeTranslation(-_o.x,-_o.y,-_o.z),lf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lf)}},ai=class extends Cs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qs=class extends Lo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ku=class extends Jo{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ko=class extends Cs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var er=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Pl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var bh="\\[\\]\\.:\\/",Ag=new RegExp("["+bh+"]","g"),Sh="[^"+bh+"]",Eg="[^"+bh.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Rg=/(WCOD+)?/.source.replace("WCOD",Eg),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),Lg=new RegExp("^"+Cg+Rg+Pg+Ig+"$"),Dg=["material","materials","bones","map"],ju=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(e){let t=Lg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=ju;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var cf=new bt,tr=class{constructor(e,t,i=0,s=1/0){this.ray=new ws(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(e,t=!0,i=[]){return Qu(e,this,i,t),i.sort(uf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Qu(e[s],this,i,t);return i.sort(uf),i}};function uf(n,e){return n.distance-e.distance}function Qu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Qu(r[o],e,t,!0)}}function Th(n,e,t,i){let s=Ug(i);switch(t){case ch:return n*e;case hh:return n*e;case dh:return n*e*2;case Yl:return n*e/s.components*s.byteLength;case Zl:return n*e/s.components*s.byteLength;case fh:return n*e*2/s.components*s.byteLength;case Jl:return n*e*2/s.components*s.byteLength;case uh:return n*e*3/s.components*s.byteLength;case li:return n*e*4/s.components*s.byteLength;case $l:return n*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jl:case ec:return Math.max(n,16)*Math.max(e,8)/4;case Kl:case Ql:return Math.max(n,8)*Math.max(e,8)/2;case tc:case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sa:case yc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ph:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mc:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(n){switch(n){case Vn:case oh:return{byteLength:1,components:1};case Zr:case ah:case Ui:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Di:case Wl:case bi:return{byteLength:4,components:1};case lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);function Pp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Og(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let m=0;for(let f=1;f<d.length;f++){let g=d[m],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++m,d[m]=v)}d.length=m+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l1=`#define PI 3.141592653589793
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
} // validated`,c1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u1=`vec3 transformedNormal = objectNormal;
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
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A1=`#ifdef USE_GRADIENTMAP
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
}`,E1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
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
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F1=`PhysicalMaterial material;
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
#endif`,B1=`struct PhysicalMaterial {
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
}`,O1=`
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
#endif`,z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z1=`#if defined( USE_POINTS_UV )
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
#endif`,J1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
#endif`,tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sv=`float getShadowMask() {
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
}`,Tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zv=`uniform sampler2D t2D;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,Xv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Yv=`#define DISTANCE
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,iy=`#define MATCAP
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
}`,sy=`#define NORMAL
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
}`,ry=`#define NORMAL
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
}`,oy=`#define PHONG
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
}`,ay=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,hy=`#define TOON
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
}`,dy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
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
}`,gy=`uniform float rotation;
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
}`,vy=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:zg,alphahash_pars_fragment:kg,alphamap_fragment:Vg,alphamap_pars_fragment:Gg,alphatest_fragment:Hg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:qg,batching_pars_vertex:Yg,batching_vertex:Zg,begin_vertex:Jg,beginnormal_vertex:$g,bsdfs:Kg,iridescence_fragment:jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:e1,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:s1,color_pars_fragment:r1,color_pars_vertex:o1,color_vertex:a1,common:l1,cube_uv_reflection_fragment:c1,defaultnormal_vertex:u1,displacementmap_pars_vertex:h1,displacementmap_vertex:d1,emissivemap_fragment:f1,emissivemap_pars_fragment:p1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:v1,envmap_common_pars_fragment:y1,envmap_pars_fragment:x1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:I1,envmap_vertex:M1,fog_vertex:b1,fog_pars_vertex:S1,fog_fragment:T1,fog_pars_fragment:w1,gradientmap_pars_fragment:A1,lightmap_pars_fragment:E1,lights_lambert_fragment:C1,lights_lambert_pars_fragment:R1,lights_pars_begin:P1,lights_toon_fragment:L1,lights_toon_pars_fragment:D1,lights_phong_fragment:U1,lights_phong_pars_fragment:N1,lights_physical_fragment:F1,lights_physical_pars_fragment:B1,lights_fragment_begin:O1,lights_fragment_maps:z1,lights_fragment_end:k1,logdepthbuf_fragment:V1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:H1,logdepthbuf_vertex:W1,map_fragment:X1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:Z1,metalnessmap_fragment:J1,metalnessmap_pars_fragment:$1,morphinstance_vertex:K1,morphcolor_vertex:j1,morphnormal_vertex:Q1,morphtarget_pars_vertex:ev,morphtarget_vertex:tv,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:sv,normal_pars_vertex:rv,normal_vertex:ov,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:hv,opaque_fragment:dv,packing:fv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:vv,roughnessmap_fragment:yv,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:Mv,shadowmap_vertex:bv,shadowmask_pars_fragment:Sv,skinbase_vertex:Tv,skinning_pars_vertex:wv,skinning_vertex:Av,skinnormal_vertex:Ev,specularmap_fragment:Cv,specularmap_pars_fragment:Rv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Iv,transmission_fragment:Lv,transmission_pars_fragment:Dv,uv_pars_fragment:Uv,uv_pars_vertex:Nv,uv_vertex:Fv,worldpos_vertex:Bv,background_vert:Ov,background_frag:zv,backgroundCube_vert:kv,backgroundCube_frag:Vv,cube_vert:Gv,cube_frag:Hv,depth_vert:Wv,depth_frag:Xv,distanceRGBA_vert:qv,distanceRGBA_frag:Yv,equirect_vert:Zv,equirect_frag:Jv,linedashed_vert:$v,linedashed_frag:Kv,meshbasic_vert:jv,meshbasic_frag:Qv,meshlambert_vert:ey,meshlambert_frag:ty,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:oy,meshphong_frag:ay,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:uy,meshtoon_frag:hy,points_vert:dy,points_frag:fy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:vy},Be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ni={basic:{uniforms:Ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Ln([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Ln([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Ln([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Ln([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Ln([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Ln([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Ln([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Ln([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Ln([Be.common,Be.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Ln([Be.lights,Be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ni.physical={uniforms:Ln([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Tc={r:0,b:0,g:0},ar=new yi,yy=new bt;function xy(n,e,t,i,s,r,o){let a=new Ze(0),c=r===!0?0:1,l,u,d=null,m=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,P=g(y);P===null?h(a,c):P&&P.isColor&&(h(P,1),x=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){let P=g(x);P&&(P.isCubeTexture||P.mapping===jo)?(u===void 0&&(u=new Ke(new Pt(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:or(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ar.copy(x.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yy.makeRotationFromEuler(ar)),u.material.toneMapped=Ct.getTransfer(P.colorSpace)!==zt,(d!==P||m!==P.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=P,m=P.version,f=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Ke(new At(2,2),new Jt({name:"BackgroundMaterial",uniforms:or(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(P.colorSpace)!==zt,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||m!==P.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=P,m=P.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,x){y.getRGB(Tc,_h(n)),i.buffers.color.setClear(Tc.r,Tc.g,Tc.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(a,c)},render:v,addToRenderList:p,dispose:_}}function _y(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(M,L,G,W,R){let N=!1,V=d(W,G,L);r!==V&&(r=V,l(r.object)),N=f(M,W,G,R),N&&g(M,W,G,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(M,L,G,W),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,L,G){let W=G.wireframe===!0,R=i[M.id];R===void 0&&(R={},i[M.id]=R);let N=R[L.id];N===void 0&&(N={},R[L.id]=N);let V=N[W];return V===void 0&&(V=m(c()),N[W]=V),V}function m(M){let L=[],G=[],W=[];for(let R=0;R<t;R++)L[R]=0,G[R]=0,W[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:W,object:M,attributes:{},index:null}}function f(M,L,G,W){let R=r.attributes,N=L.attributes,V=0,Y=G.getAttributes();for(let z in Y)if(Y[z].location>=0){let oe=R[z],Z=N[z];if(Z===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),oe===void 0||oe.attribute!==Z||Z&&oe.data!==Z.data)return!0;V++}return r.attributesNum!==V||r.index!==W}function g(M,L,G,W){let R={},N=L.attributes,V=0,Y=G.getAttributes();for(let z in Y)if(Y[z].location>=0){let oe=N[z];oe===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));let Z={};Z.attribute=oe,oe&&oe.data&&(Z.data=oe.data),R[z]=Z,V++}r.attributes=R,r.attributesNum=V,r.index=W}function v(){let M=r.newAttributes;for(let L=0,G=M.length;L<G;L++)M[L]=0}function p(M){h(M,0)}function h(M,L){let G=r.newAttributes,W=r.enabledAttributes,R=r.attributeDivisors;G[M]=1,W[M]===0&&(n.enableVertexAttribArray(M),W[M]=1),R[M]!==L&&(n.vertexAttribDivisor(M,L),R[M]=L)}function _(){let M=r.newAttributes,L=r.enabledAttributes;for(let G=0,W=L.length;G<W;G++)L[G]!==M[G]&&(n.disableVertexAttribArray(G),L[G]=0)}function y(M,L,G,W,R,N,V){V===!0?n.vertexAttribIPointer(M,L,G,R,N):n.vertexAttribPointer(M,L,G,W,R,N)}function x(M,L,G,W){v();let R=W.attributes,N=G.getAttributes(),V=L.defaultAttributeValues;for(let Y in N){let z=N[Y];if(z.location>=0){let q=R[Y];if(q===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){let oe=q.normalized,Z=q.itemSize,ue=e.get(q);if(ue===void 0)continue;let be=ue.buffer,te=ue.type,$=ue.bytesPerElement,ne=te===n.INT||te===n.UNSIGNED_INT||q.gpuType===Wl;if(q.isInterleavedBufferAttribute){let ie=q.data,Te=ie.stride,Re=q.offset;if(ie.isInstancedInterleavedBuffer){for(let we=0;we<z.locationSize;we++)h(z.location+we,ie.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<z.locationSize;we++)p(z.location+we);n.bindBuffer(n.ARRAY_BUFFER,be);for(let we=0;we<z.locationSize;we++)y(z.location+we,Z/z.locationSize,te,oe,Te*$,(Re+Z/z.locationSize*we)*$,ne)}else{if(q.isInstancedBufferAttribute){for(let ie=0;ie<z.locationSize;ie++)h(z.location+ie,q.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ie=0;ie<z.locationSize;ie++)p(z.location+ie);n.bindBuffer(n.ARRAY_BUFFER,be);for(let ie=0;ie<z.locationSize;ie++)y(z.location+ie,Z/z.locationSize,te,oe,Z*$,Z/z.locationSize*ie*$,ne)}}else if(V!==void 0){let oe=V[Y];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(z.location,oe);break;case 3:n.vertexAttrib3fv(z.location,oe);break;case 4:n.vertexAttrib4fv(z.location,oe);break;default:n.vertexAttrib1fv(z.location,oe)}}}}_()}function P(){I();for(let M in i){let L=i[M];for(let G in L){let W=L[G];for(let R in W)u(W[R].object),delete W[R];delete L[G]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let G in L){let W=L[G];for(let R in W)u(W[R].object),delete W[R];delete L[G]}delete i[M.id]}function F(M){for(let L in i){let G=i[L];if(G[M.id]===void 0)continue;let W=G[M.id];for(let R in W)u(W[R].object),delete W[R];delete G[M.id]}}function I(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function My(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,m){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],m[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,m,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*m[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function by(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==li&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let I=F===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Vn&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==bi&&!I)}function c(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function Sy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ei,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let f=d.length!==0||m||i!==0||s;return s=m,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){t=u(d,m,0)},this.setState=function(d,m,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let _=r?0:i,y=_*4,x=h.clippingState||null;c.value=x,x=u(g,m,y,f);for(let P=0;P!==y;++P)x[P]=t[P];h.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,m,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let h=f+v*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Ty(n){let e=new WeakMap;function t(o,a){return a===Vl?o.mapping=nr:a===Gl&&(o.mapping=ir),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vl||a===Gl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Vr(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $r=4,ap=[.125,.215,.35,.446,.526,.582],ur=20,wh=new Qs,lp=new Ze,Ah=null,Eh=0,Ch=0,Rh=!1,cr=(1+Math.sqrt(5))/2,Jr=1/cr,cp=[new D(-cr,Jr,0),new D(cr,Jr,0),new D(-Jr,0,cr),new D(Jr,0,cr),new D(0,cr,-Jr),new D(0,cr,Jr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],jr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ah=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ah,Eh,Ch),this._renderer.xr.enabled=Rh,e.scissorTest=!1,wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ah=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Ui,format:li,colorSpace:Xs,depthBuffer:!1},s=up(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=up(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wy(r)),this._blurMaterial=Ay(r,e,t)}return s}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,wh)}_sceneToCubeUV(e,t,i,s){let a=new gn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(lp),u.toneMapping=cs,u.autoClear=!1;let f=new Pn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new Ke(new Pt,f),v=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(lp),v=!0);for(let h=0;h<6;h++){let _=h%3;_===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):_===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));let y=this._cubeSize;wc(s,_*y,h>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===nr||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;wc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,wh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cp[(s-r-1)%cp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ke(this._lodPlanes[s],l),m=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ur-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):ur;p>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ur}`);let h=[],_=0;for(let F=0;F<ur;++F){let I=F/v,b=Math.exp(-I*I/2);h.push(b),F===0?_+=b:F<p&&(_+=2*b)}for(let F=0;F<h.length;F++)h[F]=h[F]/_;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=h,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-i;let x=this._sizeLods[s],P=3*x*(s>y-$r?s-y+$r:0),A=4*(this._cubeSize-x);wc(t,P,A,3*x,2*x),c.setRenderTarget(t),c.render(d,wh)}};function wy(n){let e=[],t=[],i=[],s=n,r=n-$r+1+ap.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-$r?c=ap[o-n+$r-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,m=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,p=2,h=1,_=new Float32Array(v*g*f),y=new Float32Array(p*g*f),x=new Float32Array(h*g*f);for(let A=0;A<f;A++){let F=A%3*2/3-1,I=A>2?0:-1,b=[F,I,0,F+2/3,I,0,F+2/3,I+1,0,F,I,0,F+2/3,I+1,0,F,I+1,0];_.set(b,v*g*A),y.set(m,p*g*A);let M=[A,A,A,A,A,A];x.set(M,h*g*A)}let P=new St;P.setAttribute("position",new Kt(_,v)),P.setAttribute("uv",new Kt(y,p)),P.setAttribute("faceIndex",new Kt(x,h)),e.push(P),s>$r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function up(n,e,t){let i=new ni(n,e,t);return i.texture.mapping=jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Ay(n,e,t){let i=new Float32Array(ur),s=new D(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zh(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function hp(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function dp(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function Ey(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Vl||c===Gl,u=c===nr||c===ir;if(l||u){let d=e.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new jr(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new jr(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Cy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ry(n,e,t,i){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(e.remove(f),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(d){let m=d.attributes;for(let f in m)e.update(m[f],n.ARRAY_BUFFER)}function l(d){let m=[],f=d.index,g=d.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){let P=_[y+0],A=_[y+1],F=_[y+2];m.push(P,A,A,F,F,P)}}else if(g!==void 0){let _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let P=y+0,A=y+1,F=y+2;m.push(P,A,A,F,F,P)}}else return;let p=new(xh(m)?Io:Po)(m,1);p.version=v;let h=r.get(d);h&&e.remove(h),r.set(d,p)}function u(d){let m=r.get(d);if(m){let f=d.index;f!==null&&m.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Py(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,f){n.drawElements(i,f,r,m*o),t.update(f,i,1)}function l(m,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,m*o,g),t.update(f,i,g))}function u(m,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,g);let p=0;for(let h=0;h<g;h++)p+=f[h];t.update(p,i,1)}function d(m,f,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<m.length;h++)l(m[h]/o,f[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,m,0,v,0,g);let h=0;for(let _=0;_<g;_++)h+=f[_]*v[_];t.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Iy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ly(n,e,t){let i=new WeakMap,s=new Ot;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==d){let b=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,P=1;x>e.maxTextureSize&&(P=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*P*4*d),F=new Ro(A,x,P,d);F.type=bi,F.needsUpdate=!0;let I=y*4;for(let M=0;M<d;M++){let L=p[M],G=h[M],W=_[M],R=x*P*4*M;for(let N=0;N<L.count;N++){let V=N*I;f===!0&&(s.fromBufferAttribute(L,N),A[R+V+0]=s.x,A[R+V+1]=s.y,A[R+V+2]=s.z,A[R+V+3]=0),g===!0&&(s.fromBufferAttribute(G,N),A[R+V+4]=s.x,A[R+V+5]=s.y,A[R+V+6]=s.z,A[R+V+7]=0),v===!0&&(s.fromBufferAttribute(W,N),A[R+V+8]=s.x,A[R+V+9]=s.y,A[R+V+10]=s.z,A[R+V+11]=W.itemSize===4?s.w:1)}}m={count:d,texture:F,size:new _e(x,P)},i.set(a,m),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Dy(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ip=new Cn,fp=new Js(1,1),Lp=new Ro,Dp=new dl,Up=new Do,pp=[],mp=[],gp=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function Qr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Cc(n,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function Oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;yp.set(i),n.uniformMatrix2fv(this.addr,!1,yp),hn(t,i)}}function zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;vp.set(i),n.uniformMatrix3fv(this.addr,!1,vp),hn(t,i)}}function ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;gp.set(i),n.uniformMatrix4fv(this.addr,!1,gp),hn(t,i)}}function Vy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function Xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(fp.compareFunction=gh,r=fp):r=Ip,t.setTexture2D(e||r,s)}function $y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Dp,s)}function Ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Up,s)}function jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lp,s)}function Qy(n){switch(n){case 5126:return Uy;case 35664:return Ny;case 35665:return Fy;case 35666:return By;case 35674:return Oy;case 35675:return zy;case 35676:return ky;case 5124:case 35670:return Vy;case 35667:case 35671:return Gy;case 35668:case 35672:return Hy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return qy;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return jy}}function ex(n,e){n.uniform1fv(this.addr,e)}function tx(n,e){let t=Qr(e,this.size,2);n.uniform2fv(this.addr,t)}function nx(n,e){let t=Qr(e,this.size,3);n.uniform3fv(this.addr,t)}function ix(n,e){let t=Qr(e,this.size,4);n.uniform4fv(this.addr,t)}function sx(n,e){let t=Qr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rx(n,e){let t=Qr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ox(n,e){let t=Qr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ax(n,e){n.uniform1iv(this.addr,e)}function lx(n,e){n.uniform2iv(this.addr,e)}function cx(n,e){n.uniform3iv(this.addr,e)}function ux(n,e){n.uniform4iv(this.addr,e)}function hx(n,e){n.uniform1uiv(this.addr,e)}function dx(n,e){n.uniform2uiv(this.addr,e)}function fx(n,e){n.uniform3uiv(this.addr,e)}function px(n,e){n.uniform4uiv(this.addr,e)}function mx(n,e,t){let i=this.cache,s=e.length,r=Cc(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ip,r[o])}function gx(n,e,t){let i=this.cache,s=e.length,r=Cc(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Dp,r[o])}function vx(n,e,t){let i=this.cache,s=e.length,r=Cc(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Up,r[o])}function yx(n,e,t){let i=this.cache,s=e.length,r=Cc(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lp,r[o])}function xx(n){switch(n){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return ux;case 5125:return hx;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}var Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qy(t.type)}},Lh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xx(t.type)}},Dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function xp(n,e){n.seq.push(e),n.map[e.id]=e}function _x(n,e,t){let i=n.name,s=i.length;for(Ph.lastIndex=0;;){let r=Ph.exec(i),o=Ph.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xp(t,l===void 0?new Ih(a,n,e):new Lh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Dh(a),xp(t,d)),t=d}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);_x(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function _p(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Mx=37297,bx=0;function Sx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Mp=new dt;function Tx(n){Ct._getMatrix(Mp,Ct.workingColorSpace,n);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case Ao:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Sx(n.getShaderSource(e),o)}else return s}function wx(n,e){let t=Tx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ax(n,e){let t;switch(e){case Df:t="Linear";break;case Uf:t="Reinhard";break;case Nf:t="Cineon";break;case kl:t="ACESFilmic";break;case Bf:t="AgX";break;case Of:t="Neutral";break;case Ff:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new D;function Ex(){Ct.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function Rx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Px(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ra(n){return n!==""}function Sp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(n){return n.replace(Ix,Dx)}var Lx=new Map;function Dx(n,e){let t=mt[e];if(t===void 0){let i=Lx.get(e);if(i!==void 0)t=mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Uh(t)}var Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(n){return n.replace(Ux,Nx)}function Nx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Fx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===th?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function Bx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ox(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function zx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sh:e="ENVMAP_BLENDING_MULTIPLY";break;case If:e="ENVMAP_BLENDING_MIX";break;case Lf:e="ENVMAP_BLENDING_ADD";break}return e}function kx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Vx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Fx(t),l=Bx(t),u=Ox(t),d=zx(t),m=kx(t),f=Cx(t),g=Rx(r),v=s.createProgram(),p,h,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),h.length>0&&(h+=`
`)):(p=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),h=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?mt.tonemapping_pars_fragment:"",t.toneMapping!==cs?Ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,wx("linearToOutputTexel",t.outputColorSpace),Ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),o=Uh(o),o=Sp(o,t),o=Tp(o,t),a=Uh(a),a=Sp(a,t),a=Tp(a,t),o=wp(o),a=wp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=_+p+o,x=_+h+a,P=_p(s,s.VERTEX_SHADER,y),A=_p(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function F(L){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(v).trim(),W=s.getShaderInfoLog(P).trim(),R=s.getShaderInfoLog(A).trim(),N=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,A);else{let Y=bp(s,P,"vertex"),z=bp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+Y+`
`+z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||R==="")&&(V=!1);V&&(L.diagnostics={runnable:N,programLog:G,vertexShader:{log:W,prefix:p},fragmentShader:{log:R,prefix:h}})}s.deleteShader(P),s.deleteShader(A),I=new Kr(s,v),b=Px(s,v)}let I;this.getUniforms=function(){return I===void 0&&F(this),I};let b;this.getAttributes=function(){return b===void 0&&F(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Mx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}var Gx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fh(e),t.set(e,i)),i}},Fh=class{constructor(e){this.id=Gx++,this.code=e,this.usedTimes=0}};function Hx(n,e,t,i,s,r,o){let a=new zr,c=new Nh,l=new Set,u=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,L,G,W){let R=G.fog,N=W.geometry,V=b.isMeshStandardMaterial?G.environment:null,Y=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),z=Y&&Y.mapping===jo?Y.image.height:null,q=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let oe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=oe!==void 0?oe.length:0,ue=0;N.morphAttributes.position!==void 0&&(ue=1),N.morphAttributes.normal!==void 0&&(ue=2),N.morphAttributes.color!==void 0&&(ue=3);let be,te,$,ne;if(q){let ht=Ni[q];be=ht.vertexShader,te=ht.fragmentShader}else be=b.vertexShader,te=b.fragmentShader,c.update(b),$=c.getVertexShaderID(b),ne=c.getFragmentShaderID(b);let ie=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Re=W.isInstancedMesh===!0,we=W.isBatchedMesh===!0,Fe=!!b.map,he=!!b.matcap,ve=!!Y,O=!!b.aoMap,ze=!!b.lightMap,xe=!!b.bumpMap,Le=!!b.normalMap,me=!!b.displacementMap,Ge=!!b.emissiveMap,Pe=!!b.metalnessMap,U=!!b.roughnessMap,T=b.anisotropy>0,re=b.clearcoat>0,de=b.dispersion>0,ge=b.iridescence>0,fe=b.sheen>0,He=b.transmission>0,Ee=T&&!!b.anisotropyMap,De=re&&!!b.clearcoatMap,nt=re&&!!b.clearcoatNormalMap,Me=re&&!!b.clearcoatRoughnessMap,Ve=ge&&!!b.iridescenceMap,Qe=ge&&!!b.iridescenceThicknessMap,j=fe&&!!b.sheenColorMap,S=fe&&!!b.sheenRoughnessMap,B=!!b.specularMap,k=!!b.specularColorMap,K=!!b.specularIntensityMap,E=He&&!!b.transmissionMap,J=He&&!!b.thicknessMap,X=!!b.gradientMap,ee=!!b.alphaMap,ce=b.alphaTest>0,Ae=!!b.alphaHash,je=!!b.extensions,rt=cs;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(rt=n.toneMapping);let vt={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:be,fragmentShader:te,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:we,batchingColor:we&&W._colorsTexture!==null,instancing:Re,instancingColor:Re&&W.instanceColor!==null,instancingMorph:Re&&W.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Xs,alphaToCoverage:!!b.alphaToCoverage,map:Fe,matcap:he,envMap:ve,envMapMode:ve&&Y.mapping,envMapCubeUVHeight:z,aoMap:O,lightMap:ze,bumpMap:xe,normalMap:Le,displacementMap:m&&me,emissiveMap:Ge,normalMapObjectSpace:Le&&b.normalMapType===Gf,normalMapTangentSpace:Le&&b.normalMapType===mh,metalnessMap:Pe,roughnessMap:U,anisotropy:T,anisotropyMap:Ee,clearcoat:re,clearcoatMap:De,clearcoatNormalMap:nt,clearcoatRoughnessMap:Me,dispersion:de,iridescence:ge,iridescenceMap:Ve,iridescenceThicknessMap:Qe,sheen:fe,sheenColorMap:j,sheenRoughnessMap:S,specularMap:B,specularColorMap:k,specularIntensityMap:K,transmission:He,transmissionMap:E,thicknessMap:J,gradientMap:X,opaque:b.transparent===!1&&b.blending===Gs&&b.alphaToCoverage===!1,alphaMap:ee,alphaTest:ce,alphaHash:Ae,combine:b.combine,mapUv:Fe&&v(b.map.channel),aoMapUv:O&&v(b.aoMap.channel),lightMapUv:ze&&v(b.lightMap.channel),bumpMapUv:xe&&v(b.bumpMap.channel),normalMapUv:Le&&v(b.normalMap.channel),displacementMapUv:me&&v(b.displacementMap.channel),emissiveMapUv:Ge&&v(b.emissiveMap.channel),metalnessMapUv:Pe&&v(b.metalnessMap.channel),roughnessMapUv:U&&v(b.roughnessMap.channel),anisotropyMapUv:Ee&&v(b.anisotropyMap.channel),clearcoatMapUv:De&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:nt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:j&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:S&&v(b.sheenRoughnessMap.channel),specularMapUv:B&&v(b.specularMap.channel),specularColorMapUv:k&&v(b.specularColorMap.channel),specularIntensityMapUv:K&&v(b.specularIntensityMap.channel),transmissionMapUv:E&&v(b.transmissionMap.channel),thicknessMapUv:J&&v(b.thicknessMap.channel),alphaMapUv:ee&&v(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Le||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!N.attributes.uv&&(Fe||ee),fog:!!R,useFog:b.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Te,skinning:W.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Fe&&b.map.isVideoTexture===!0&&Ct.getTransfer(b.map.colorSpace)===zt,decodeVideoTextureEmissive:Ge&&b.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(b.emissiveMap.colorSpace)===zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Nt,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:je&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&b.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function h(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],L;if(M){let G=Ni[M];L=tp.clone(G.uniforms)}else L=b.uniforms;return L}function P(b,M){let L;for(let G=0,W=u.length;G<W;G++){let R=u[G];if(R.cacheKey===M){L=R,++L.usedTimes;break}}return L===void 0&&(L=new Vx(n,M,b,r),u.push(L)),L}function A(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function F(b){c.remove(b)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:F,programs:u,dispose:I}}function Wx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Xx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ep(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Cp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,m,f,g,v,p){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:m,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},n[e]=h):(h.id=d.id,h.object=d,h.geometry=m,h.material=f,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=p),e++,h}function a(d,m,f,g,v,p){let h=o(d,m,f,g,v,p);f.transmission>0?i.push(h):f.transparent===!0?s.push(h):t.push(h)}function c(d,m,f,g,v,p){let h=o(d,m,f,g,v,p);f.transmission>0?i.unshift(h):f.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,m){t.length>1&&t.sort(d||Xx),i.length>1&&i.sort(m||Ep),s.length>1&&s.sort(m||Ep)}function u(){for(let d=e,m=n.length;d<m;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function qx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Cp,n.set(i,[o])):s>=r.length?(o=new Cp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ze};break;case"SpotLight":t={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Jx=0;function $x(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kx(n){let e=new Yx,t=Zx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new bt,o=new bt;function a(l){let u=0,d=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,v=0,p=0,h=0,_=0,y=0,x=0,P=0,A=0,F=0;l.sort($x);for(let b=0,M=l.length;b<M;b++){let L=l[b],G=L.color,W=L.intensity,R=L.distance,N=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=G.r*W,d+=G.g*W,m+=G.b*W;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],W);F++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,z=t.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=L.shadow.matrix,_++}i.directional[f]=V,f++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(G).multiplyScalar(W),V.distance=R,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[v]=V;let Y=L.shadow;if(L.map&&(i.spotLightMap[P]=L.map,P++,Y.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[v]=Y.matrix,L.castShadow){let z=t.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=N,x++}v++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(G).multiplyScalar(W),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=V,p++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let Y=L.shadow,z=t.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=L.shadow.matrix,y++}i.point[g]=V,g++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(W),V.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[h]=V,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=m;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==h||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==P||I.numLightProbes!==F)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=F,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=h,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=P,I.numLightProbes=F,i.version=Jx++)}function c(l,u){let d=0,m=0,f=0,g=0,v=0,p=u.matrixWorldInverse;for(let h=0,_=l.length;h<_;h++){let y=l[h];if(y.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(y.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=i.point[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function Rp(n){let e=new Kx(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rp(n),e.set(s,[a])):r>=o.length?(a=new Rp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`;function t_(n,e,t){let i=new Wr,s=new _e,r=new _e,o=new Ot,a=new xl({depthPacking:Vf}),c=new _l,l={},u=t.maxTextureSize,d={[is]:_n,[_n]:is,[Nt]:Nt},m=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Qx,fragmentShader:e_}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ke(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let h=this.type;this.render=function(A,F,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ls),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let W=h!==Li&&this.type===Li,R=h===Li&&this.type!==Li;for(let N=0,V=A.length;N<V;N++){let Y=A[N],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let q=z.getFrameExtents();if(s.multiply(q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,z.mapSize.y=r.y)),z.map===null||W===!0||R===!0){let Z=this.type!==Li?{minFilter:zn,magFilter:zn}:{};z.map!==null&&z.map.dispose(),z.map=new ni(s.x,s.y,Z),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let oe=z.getViewportCount();for(let Z=0;Z<oe;Z++){let ue=z.getViewport(Z);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),G.viewport(o),z.updateMatrices(Y,Z),i=z.getFrustum(),x(F,I,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Li&&_(z,I),z.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(b,M,L)};function _(A,F){let I=e.update(v);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ni(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(F,null,I,m,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(F,null,I,f,v,null)}function y(A,F,I,b){let M=null,L=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?c:a,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let G=M.uuid,W=F.uuid,R=l[G];R===void 0&&(R={},l[G]=R);let N=R[W];N===void 0&&(N=M.clone(),R[W]=N,F.addEventListener("dispose",P)),M=N}if(M.visible=F.visible,M.wireframe=F.wireframe,b===Li?M.side=F.shadowSide!==null?F.shadowSide:F.side:M.side=F.shadowSide!==null?F.shadowSide:d[F.side],M.alphaMap=F.alphaMap,M.alphaTest=F.alphaTest,M.map=F.map,M.clipShadows=F.clipShadows,M.clippingPlanes=F.clippingPlanes,M.clipIntersection=F.clipIntersection,M.displacementMap=F.displacementMap,M.displacementScale=F.displacementScale,M.displacementBias=F.displacementBias,M.wireframeLinewidth=F.wireframeLinewidth,M.linewidth=F.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=n.properties.get(M);G.light=I}return M}function x(A,F,I,b,M){if(A.visible===!1)return;if(A.layers.test(F.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Li)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let W=e.update(A),R=A.material;if(Array.isArray(R)){let N=W.groups;for(let V=0,Y=N.length;V<Y;V++){let z=N[V],q=R[z.materialIndex];if(q&&q.visible){let oe=y(A,q,b,M);A.onBeforeShadow(n,A,F,I,W,oe,z),n.renderBufferDirect(I,null,W,oe,A,z),A.onAfterShadow(n,A,F,I,W,oe,z)}}}else if(R.visible){let N=y(A,R,b,M);A.onBeforeShadow(n,A,F,I,W,N,null),n.renderBufferDirect(I,null,W,N,A,null),A.onAfterShadow(n,A,F,I,W,N,null)}}let G=A.children;for(let W=0,R=G.length;W<R;W++)x(G[W],F,I,b,M)}function P(A){A.target.removeEventListener("dispose",P);for(let I in l){let b=l[I],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var n_={[Dl]:Ul,[Nl]:Ol,[Fl]:zl,[Hs]:Bl,[Ul]:Dl,[Ol]:Nl,[zl]:Fl,[Bl]:Hs};function i_(n,e){function t(){let E=!1,J=new Ot,X=null,ee=new Ot(0,0,0,0);return{setMask:function(ce){X!==ce&&!E&&(n.colorMask(ce,ce,ce,ce),X=ce)},setLocked:function(ce){E=ce},setClear:function(ce,Ae,je,rt,vt){vt===!0&&(ce*=rt,Ae*=rt,je*=rt),J.set(ce,Ae,je,rt),ee.equals(J)===!1&&(n.clearColor(ce,Ae,je,rt),ee.copy(J))},reset:function(){E=!1,X=null,ee.set(-1,0,0,0)}}}function i(){let E=!1,J=!1,X=null,ee=null,ce=null;return{setReversed:function(Ae){if(J!==Ae){let je=e.get("EXT_clip_control");J?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let rt=ce;ce=null,this.setClear(rt)}J=Ae},getReversed:function(){return J},setTest:function(Ae){Ae?ie(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(Ae){X!==Ae&&!E&&(n.depthMask(Ae),X=Ae)},setFunc:function(Ae){if(J&&(Ae=n_[Ae]),ee!==Ae){switch(Ae){case Dl:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Bl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=Ae}},setLocked:function(Ae){E=Ae},setClear:function(Ae){ce!==Ae&&(J&&(Ae=1-Ae),n.clearDepth(Ae),ce=Ae)},reset:function(){E=!1,X=null,ee=null,ce=null,J=!1}}}function s(){let E=!1,J=null,X=null,ee=null,ce=null,Ae=null,je=null,rt=null,vt=null;return{setTest:function(ht){E||(ht?ie(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(ht){J!==ht&&!E&&(n.stencilMask(ht),J=ht)},setFunc:function(ht,Gt,ct){(X!==ht||ee!==Gt||ce!==ct)&&(n.stencilFunc(ht,Gt,ct),X=ht,ee=Gt,ce=ct)},setOp:function(ht,Gt,ct){(Ae!==ht||je!==Gt||rt!==ct)&&(n.stencilOp(ht,Gt,ct),Ae=ht,je=Gt,rt=ct)},setLocked:function(ht){E=ht},setClear:function(ht){vt!==ht&&(n.clearStencil(ht),vt=ht)},reset:function(){E=!1,J=null,X=null,ee=null,ce=null,Ae=null,je=null,rt=null,vt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},m=new WeakMap,f=[],g=null,v=!1,p=null,h=null,_=null,y=null,x=null,P=null,A=null,F=new Ze(0,0,0),I=0,b=!1,M=null,L=null,G=null,W=null,R=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=Y>=2);let q=null,oe={},Z=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),be=new Ot().fromArray(Z),te=new Ot().fromArray(ue);function $(E,J,X,ee){let ce=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(E,Ae),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<X;je++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(J+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return Ae}let ne={};ne[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Hs),xe(!1),Le(eh),ie(n.CULL_FACE),O(ls);function ie(E){u[E]!==!0&&(n.enable(E),u[E]=!0)}function Te(E){u[E]!==!1&&(n.disable(E),u[E]=!1)}function Re(E,J){return d[E]!==J?(n.bindFramebuffer(E,J),d[E]=J,E===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=J),E===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=J),!0):!1}function we(E,J){let X=f,ee=!1;if(E){X=m.get(J),X===void 0&&(X=[],m.set(J,X));let ce=E.textures;if(X.length!==ce.length||X[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,je=ce.length;Ae<je;Ae++)X[Ae]=n.COLOR_ATTACHMENT0+Ae;X.length=ce.length,ee=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ee=!0);ee&&n.drawBuffers(X)}function Fe(E){return g!==E?(n.useProgram(E),g=E,!0):!1}let he={[Ts]:n.FUNC_ADD,[pf]:n.FUNC_SUBTRACT,[mf]:n.FUNC_REVERSE_SUBTRACT};he[gf]=n.MIN,he[vf]=n.MAX;let ve={[yf]:n.ZERO,[xf]:n.ONE,[_f]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[Af]:n.SRC_ALPHA_SATURATE,[Tf]:n.DST_COLOR,[bf]:n.DST_ALPHA,[Mf]:n.ONE_MINUS_SRC_COLOR,[ol]:n.ONE_MINUS_SRC_ALPHA,[wf]:n.ONE_MINUS_DST_COLOR,[Sf]:n.ONE_MINUS_DST_ALPHA,[Ef]:n.CONSTANT_COLOR,[Cf]:n.ONE_MINUS_CONSTANT_COLOR,[Rf]:n.CONSTANT_ALPHA,[Pf]:n.ONE_MINUS_CONSTANT_ALPHA};function O(E,J,X,ee,ce,Ae,je,rt,vt,ht){if(E===ls){v===!0&&(Te(n.BLEND),v=!1);return}if(v===!1&&(ie(n.BLEND),v=!0),E!==ff){if(E!==p||ht!==b){if((h!==Ts||x!==Ts)&&(n.blendEquation(n.FUNC_ADD),h=Ts,x=Ts),ht)switch(E){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.ONE,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}_=null,y=null,P=null,A=null,F.set(0,0,0),I=0,p=E,b=ht}return}ce=ce||J,Ae=Ae||X,je=je||ee,(J!==h||ce!==x)&&(n.blendEquationSeparate(he[J],he[ce]),h=J,x=ce),(X!==_||ee!==y||Ae!==P||je!==A)&&(n.blendFuncSeparate(ve[X],ve[ee],ve[Ae],ve[je]),_=X,y=ee,P=Ae,A=je),(rt.equals(F)===!1||vt!==I)&&(n.blendColor(rt.r,rt.g,rt.b,vt),F.copy(rt),I=vt),p=E,b=!1}function ze(E,J){E.side===Nt?Te(n.CULL_FACE):ie(n.CULL_FACE);let X=E.side===_n;J&&(X=!X),xe(X),E.blending===Gs&&E.transparent===!1?O(ls):O(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);let ee=E.stencilWrite;a.setTest(ee),ee&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ge(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(E){M!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),M=E)}function Le(E){E!==hf?(ie(n.CULL_FACE),E!==L&&(E===eh?n.cullFace(n.BACK):E===df?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),L=E}function me(E){E!==G&&(V&&n.lineWidth(E),G=E)}function Ge(E,J,X){E?(ie(n.POLYGON_OFFSET_FILL),(W!==J||R!==X)&&(n.polygonOffset(J,X),W=J,R=X)):Te(n.POLYGON_OFFSET_FILL)}function Pe(E){E?ie(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function U(E){E===void 0&&(E=n.TEXTURE0+N-1),q!==E&&(n.activeTexture(E),q=E)}function T(E,J,X){X===void 0&&(q===null?X=n.TEXTURE0+N-1:X=q);let ee=oe[X];ee===void 0&&(ee={type:void 0,texture:void 0},oe[X]=ee),(ee.type!==E||ee.texture!==J)&&(q!==X&&(n.activeTexture(X),q=X),n.bindTexture(E,J||ne[E]),ee.type=E,ee.texture=J)}function re(){let E=oe[q];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ge(){try{n.compressedTexImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function fe(){try{n.texSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function He(){try{n.texSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function De(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function nt(){try{n.texStorage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Me(){try{n.texStorage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ve(){try{n.texImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Qe(){try{n.texImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function j(E){be.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),be.copy(E))}function S(E){te.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),te.copy(E))}function B(E,J){let X=l.get(J);X===void 0&&(X=new WeakMap,l.set(J,X));let ee=X.get(E);ee===void 0&&(ee=n.getUniformBlockIndex(J,E.name),X.set(E,ee))}function k(E,J){let ee=l.get(J).get(E);c.get(J)!==ee&&(n.uniformBlockBinding(J,ee,E.__bindingPointIndex),c.set(J,ee))}function K(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},q=null,oe={},d={},m=new WeakMap,f=[],g=null,v=!1,p=null,h=null,_=null,y=null,x=null,P=null,A=null,F=new Ze(0,0,0),I=0,b=!1,M=null,L=null,G=null,W=null,R=null,be.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Te,bindFramebuffer:Re,drawBuffers:we,useProgram:Fe,setBlending:O,setMaterial:ze,setFlipSided:xe,setCullFace:Le,setLineWidth:me,setPolygonOffset:Ge,setScissorTest:Pe,activeTexture:U,bindTexture:T,unbindTexture:re,compressedTexImage2D:de,compressedTexImage3D:ge,texImage2D:Ve,texImage3D:Qe,updateUBOMapping:B,uniformBlockBinding:k,texStorage2D:nt,texStorage3D:Me,texSubImage2D:fe,texSubImage3D:He,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:j,viewport:S,reset:K}}function s_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,u=new WeakMap,d,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return f?new OffscreenCanvas(U,T):Or("canvas")}function v(U,T,re){let de=1,ge=Pe(U);if((ge.width>re||ge.height>re)&&(de=re/Math.max(ge.width,ge.height)),de<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let fe=Math.floor(de*ge.width),He=Math.floor(de*ge.height);d===void 0&&(d=g(fe,He));let Ee=T?g(fe,He):d;return Ee.width=fe,Ee.height=He,Ee.getContext("2d").drawImage(U,0,0,fe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+fe+"x"+He+")."),Ee}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function p(U){return U.generateMipmaps}function h(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,T,re,de,ge=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let fe=T;if(T===n.RED&&(re===n.FLOAT&&(fe=n.R32F),re===n.HALF_FLOAT&&(fe=n.R16F),re===n.UNSIGNED_BYTE&&(fe=n.R8)),T===n.RED_INTEGER&&(re===n.UNSIGNED_BYTE&&(fe=n.R8UI),re===n.UNSIGNED_SHORT&&(fe=n.R16UI),re===n.UNSIGNED_INT&&(fe=n.R32UI),re===n.BYTE&&(fe=n.R8I),re===n.SHORT&&(fe=n.R16I),re===n.INT&&(fe=n.R32I)),T===n.RG&&(re===n.FLOAT&&(fe=n.RG32F),re===n.HALF_FLOAT&&(fe=n.RG16F),re===n.UNSIGNED_BYTE&&(fe=n.RG8)),T===n.RG_INTEGER&&(re===n.UNSIGNED_BYTE&&(fe=n.RG8UI),re===n.UNSIGNED_SHORT&&(fe=n.RG16UI),re===n.UNSIGNED_INT&&(fe=n.RG32UI),re===n.BYTE&&(fe=n.RG8I),re===n.SHORT&&(fe=n.RG16I),re===n.INT&&(fe=n.RG32I)),T===n.RGB_INTEGER&&(re===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),re===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),re===n.UNSIGNED_INT&&(fe=n.RGB32UI),re===n.BYTE&&(fe=n.RGB8I),re===n.SHORT&&(fe=n.RGB16I),re===n.INT&&(fe=n.RGB32I)),T===n.RGBA_INTEGER&&(re===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),re===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),re===n.UNSIGNED_INT&&(fe=n.RGBA32UI),re===n.BYTE&&(fe=n.RGBA8I),re===n.SHORT&&(fe=n.RGBA16I),re===n.INT&&(fe=n.RGBA32I)),T===n.RGB&&re===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),T===n.RGBA){let He=ge?Ao:Ct.getTransfer(de);re===n.FLOAT&&(fe=n.RGBA32F),re===n.HALF_FLOAT&&(fe=n.RGBA16F),re===n.UNSIGNED_BYTE&&(fe=He===zt?n.SRGB8_ALPHA8:n.RGBA8),re===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),re===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function x(U,T){let re;return U?T===null||T===Di||T===sr?re=n.DEPTH24_STENCIL8:T===bi?re=n.DEPTH32F_STENCIL8:T===Zr&&(re=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===sr?re=n.DEPTH_COMPONENT24:T===bi?re=n.DEPTH_COMPONENT32F:T===Zr&&(re=n.DEPTH_COMPONENT16),re}function P(U,T){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==zn&&U.minFilter!==xn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function A(U){let T=U.target;T.removeEventListener("dispose",A),I(T),T.isVideoTexture&&u.delete(T)}function F(U){let T=U.target;T.removeEventListener("dispose",F),M(T)}function I(U){let T=i.get(U);if(T.__webglInit===void 0)return;let re=U.source,de=m.get(re);if(de){let ge=de[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&b(U),Object.keys(de).length===0&&m.delete(re)}i.remove(U)}function b(U){let T=i.get(U);n.deleteTexture(T.__webglTexture);let re=U.source,de=m.get(re);delete de[T.__cacheKey],o.memory.textures--}function M(U){let T=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let ge=0;ge<T.__webglFramebuffer[de].length;ge++)n.deleteFramebuffer(T.__webglFramebuffer[de][ge]);else n.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)n.deleteFramebuffer(T.__webglFramebuffer[de]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=U.textures;for(let de=0,ge=re.length;de<ge;de++){let fe=i.get(re[de]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(re[de])}i.remove(U)}let L=0;function G(){L=0}function W(){let U=L;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),L+=1,U}function R(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function N(U,T){let re=i.get(U);if(U.isVideoTexture&&me(U),U.isRenderTargetTexture===!1&&U.version>0&&re.__version!==U.version){let de=U.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(re,U,T);return}}t.bindTexture(n.TEXTURE_2D,re.__webglTexture,n.TEXTURE0+T)}function V(U,T){let re=i.get(U);if(U.version>0&&re.__version!==U.version){te(re,U,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,re.__webglTexture,n.TEXTURE0+T)}function Y(U,T){let re=i.get(U);if(U.version>0&&re.__version!==U.version){te(re,U,T);return}t.bindTexture(n.TEXTURE_3D,re.__webglTexture,n.TEXTURE0+T)}function z(U,T){let re=i.get(U);if(U.version>0&&re.__version!==U.version){$(re,U,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture,n.TEXTURE0+T)}let q={[ti]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},oe={[zn]:n.NEAREST,[zf]:n.NEAREST_MIPMAP_NEAREST,[Qo]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Hl]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},Z={[Hf]:n.NEVER,[Jf]:n.ALWAYS,[Wf]:n.LESS,[gh]:n.LEQUAL,[Xf]:n.EQUAL,[Zf]:n.GEQUAL,[qf]:n.GREATER,[Yf]:n.NOTEQUAL};function ue(U,T){if(T.type===bi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===xn||T.magFilter===Hl||T.magFilter===Qo||T.magFilter===Rs||T.minFilter===xn||T.minFilter===Hl||T.minFilter===Qo||T.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,q[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,q[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,q[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,oe[T.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,oe[T.minFilter]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zn||T.minFilter!==Qo&&T.minFilter!==Rs||T.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function be(U,T){let re=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",A));let de=T.source,ge=m.get(de);ge===void 0&&(ge={},m.set(de,ge));let fe=R(T);if(fe!==U.__cacheKey){ge[fe]===void 0&&(ge[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,re=!0),ge[fe].usedTimes++;let He=ge[U.__cacheKey];He!==void 0&&(ge[U.__cacheKey].usedTimes--,He.usedTimes===0&&b(T)),U.__cacheKey=fe,U.__webglTexture=ge[fe].texture}return re}function te(U,T,re){let de=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=n.TEXTURE_3D);let ge=be(U,T),fe=T.source;t.bindTexture(de,U.__webglTexture,n.TEXTURE0+re);let He=i.get(fe);if(fe.version!==He.__version||ge===!0){t.activeTexture(n.TEXTURE0+re);let Ee=Ct.getPrimaries(Ct.workingColorSpace),De=T.colorSpace===Jn?null:Ct.getPrimaries(T.colorSpace),nt=T.colorSpace===Jn||Ee===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Me=v(T.image,!1,s.maxTextureSize);Me=Ge(T,Me);let Ve=r.convert(T.format,T.colorSpace),Qe=r.convert(T.type),j=y(T.internalFormat,Ve,Qe,T.colorSpace,T.isVideoTexture);ue(de,T);let S,B=T.mipmaps,k=T.isVideoTexture!==!0,K=He.__version===void 0||ge===!0,E=fe.dataReady,J=P(T,Me);if(T.isDepthTexture)j=x(T.format===Ws,T.type),K&&(k?t.texStorage2D(n.TEXTURE_2D,1,j,Me.width,Me.height):t.texImage2D(n.TEXTURE_2D,0,j,Me.width,Me.height,0,Ve,Qe,null));else if(T.isDataTexture)if(B.length>0){k&&K&&t.texStorage2D(n.TEXTURE_2D,J,j,B[0].width,B[0].height);for(let X=0,ee=B.length;X<ee;X++)S=B[X],k?E&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,Ve,Qe,S.data):t.texImage2D(n.TEXTURE_2D,X,j,S.width,S.height,0,Ve,Qe,S.data);T.generateMipmaps=!1}else k?(K&&t.texStorage2D(n.TEXTURE_2D,J,j,Me.width,Me.height),E&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me.width,Me.height,Ve,Qe,Me.data)):t.texImage2D(n.TEXTURE_2D,0,j,Me.width,Me.height,0,Ve,Qe,Me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&K&&t.texStorage3D(n.TEXTURE_2D_ARRAY,J,j,B[0].width,B[0].height,Me.depth);for(let X=0,ee=B.length;X<ee;X++)if(S=B[X],T.format!==li)if(Ve!==null)if(k){if(E)if(T.layerUpdates.size>0){let ce=Th(S.width,S.height,T.format,T.type);for(let Ae of T.layerUpdates){let je=S.data.subarray(Ae*ce/S.data.BYTES_PER_ELEMENT,(Ae+1)*ce/S.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,Ae,S.width,S.height,1,Ve,je)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,S.width,S.height,Me.depth,Ve,S.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,j,S.width,S.height,Me.depth,0,S.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?E&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,S.width,S.height,Me.depth,Ve,Qe,S.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,j,S.width,S.height,Me.depth,0,Ve,Qe,S.data)}else{k&&K&&t.texStorage2D(n.TEXTURE_2D,J,j,B[0].width,B[0].height);for(let X=0,ee=B.length;X<ee;X++)S=B[X],T.format!==li?Ve!==null?k?E&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,Ve,S.data):t.compressedTexImage2D(n.TEXTURE_2D,X,j,S.width,S.height,0,S.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?E&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,Ve,Qe,S.data):t.texImage2D(n.TEXTURE_2D,X,j,S.width,S.height,0,Ve,Qe,S.data)}else if(T.isDataArrayTexture)if(k){if(K&&t.texStorage3D(n.TEXTURE_2D_ARRAY,J,j,Me.width,Me.height,Me.depth),E)if(T.layerUpdates.size>0){let X=Th(Me.width,Me.height,T.format,T.type);for(let ee of T.layerUpdates){let ce=Me.data.subarray(ee*X/Me.data.BYTES_PER_ELEMENT,(ee+1)*X/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,Me.width,Me.height,1,Ve,Qe,ce)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ve,Qe,Me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,Me.width,Me.height,Me.depth,0,Ve,Qe,Me.data);else if(T.isData3DTexture)k?(K&&t.texStorage3D(n.TEXTURE_3D,J,j,Me.width,Me.height,Me.depth),E&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ve,Qe,Me.data)):t.texImage3D(n.TEXTURE_3D,0,j,Me.width,Me.height,Me.depth,0,Ve,Qe,Me.data);else if(T.isFramebufferTexture){if(K)if(k)t.texStorage2D(n.TEXTURE_2D,J,j,Me.width,Me.height);else{let X=Me.width,ee=Me.height;for(let ce=0;ce<J;ce++)t.texImage2D(n.TEXTURE_2D,ce,j,X,ee,0,Ve,Qe,null),X>>=1,ee>>=1}}else if(B.length>0){if(k&&K){let X=Pe(B[0]);t.texStorage2D(n.TEXTURE_2D,J,j,X.width,X.height)}for(let X=0,ee=B.length;X<ee;X++)S=B[X],k?E&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ve,Qe,S):t.texImage2D(n.TEXTURE_2D,X,j,Ve,Qe,S);T.generateMipmaps=!1}else if(k){if(K){let X=Pe(Me);t.texStorage2D(n.TEXTURE_2D,J,j,X.width,X.height)}E&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ve,Qe,Me)}else t.texImage2D(n.TEXTURE_2D,0,j,Ve,Qe,Me);p(T)&&h(de),He.__version=fe.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function $(U,T,re){if(T.image.length!==6)return;let de=be(U,T),ge=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+re);let fe=i.get(ge);if(ge.version!==fe.__version||de===!0){t.activeTexture(n.TEXTURE0+re);let He=Ct.getPrimaries(Ct.workingColorSpace),Ee=T.colorSpace===Jn?null:Ct.getPrimaries(T.colorSpace),De=T.colorSpace===Jn||He===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let nt=T.isCompressedTexture||T.image[0].isCompressedTexture,Me=T.image[0]&&T.image[0].isDataTexture,Ve=[];for(let ee=0;ee<6;ee++)!nt&&!Me?Ve[ee]=v(T.image[ee],!0,s.maxCubemapSize):Ve[ee]=Me?T.image[ee].image:T.image[ee],Ve[ee]=Ge(T,Ve[ee]);let Qe=Ve[0],j=r.convert(T.format,T.colorSpace),S=r.convert(T.type),B=y(T.internalFormat,j,S,T.colorSpace),k=T.isVideoTexture!==!0,K=fe.__version===void 0||de===!0,E=ge.dataReady,J=P(T,Qe);ue(n.TEXTURE_CUBE_MAP,T);let X;if(nt){k&&K&&t.texStorage2D(n.TEXTURE_CUBE_MAP,J,B,Qe.width,Qe.height);for(let ee=0;ee<6;ee++){X=Ve[ee].mipmaps;for(let ce=0;ce<X.length;ce++){let Ae=X[ce];T.format!==li?j!==null?k?E&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ce,0,0,Ae.width,Ae.height,j,Ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ce,B,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ce,0,0,Ae.width,Ae.height,j,S,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ce,B,Ae.width,Ae.height,0,j,S,Ae.data)}}}else{if(X=T.mipmaps,k&&K){X.length>0&&J++;let ee=Pe(Ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,J,B,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(Me){k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ve[ee].width,Ve[ee].height,j,S,Ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,B,Ve[ee].width,Ve[ee].height,0,j,S,Ve[ee].data);for(let ce=0;ce<X.length;ce++){let je=X[ce].image[ee].image;k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ce+1,0,0,je.width,je.height,j,S,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ce+1,B,je.width,je.height,0,j,S,je.data)}}else{k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,j,S,Ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,B,j,S,Ve[ee]);for(let ce=0;ce<X.length;ce++){let Ae=X[ce];k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ce+1,0,0,j,S,Ae.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ce+1,B,j,S,Ae.image[ee])}}}p(T)&&h(n.TEXTURE_CUBE_MAP),fe.__version=ge.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ne(U,T,re,de,ge,fe){let He=r.convert(re.format,re.colorSpace),Ee=r.convert(re.type),De=y(re.internalFormat,He,Ee,re.colorSpace),nt=i.get(T),Me=i.get(re);if(Me.__renderTarget=T,!nt.__hasExternalTextures){let Ve=Math.max(1,T.width>>fe),Qe=Math.max(1,T.height>>fe);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,fe,De,Ve,Qe,T.depth,0,He,Ee,null):t.texImage2D(ge,fe,De,Ve,Qe,0,He,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ge,Me.__webglTexture,0,xe(T)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,ge,Me.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(U,T,re){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){let de=T.depthTexture,ge=de&&de.isDepthTexture?de.type:null,fe=x(T.stencilBuffer,ge),He=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=xe(T);Le(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,fe,T.width,T.height):re?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,fe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,fe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,He,n.RENDERBUFFER,U)}else{let de=T.textures;for(let ge=0;ge<de.length;ge++){let fe=de[ge],He=r.convert(fe.format,fe.colorSpace),Ee=r.convert(fe.type),De=y(fe.internalFormat,He,Ee,fe.colorSpace),nt=xe(T);re&&Le(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,De,T.width,T.height):Le(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,De,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,De,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let de=i.get(T.depthTexture);de.__renderTarget=T,(!de.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let ge=de.__webglTexture,fe=xe(T);if(T.depthTexture.format===Vs)Le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else if(T.depthTexture.format===Ws)Le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Re(U){let T=i.get(U),re=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let de=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",ge)};de.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=de}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");Te(T.__webglFramebuffer,U)}else if(re){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=n.createRenderbuffer(),ie(T.__webglDepthbuffer[de],U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ie(T.__webglDepthbuffer,U,!1);else{let de=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(U,T,re){let de=i.get(U);T!==void 0&&ne(de.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),re!==void 0&&Re(U)}function Fe(U){let T=U.texture,re=i.get(U),de=i.get(T);U.addEventListener("dispose",F);let ge=U.textures,fe=U.isWebGLCubeRenderTarget===!0,He=ge.length>1;if(He||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=T.version,o.memory.textures++),fe){re.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(T.mipmaps&&T.mipmaps.length>0){re.__webglFramebuffer[Ee]=[];for(let De=0;De<T.mipmaps.length;De++)re.__webglFramebuffer[Ee][De]=n.createFramebuffer()}else re.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){re.__webglFramebuffer=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)re.__webglFramebuffer[Ee]=n.createFramebuffer()}else re.__webglFramebuffer=n.createFramebuffer();if(He)for(let Ee=0,De=ge.length;Ee<De;Ee++){let nt=i.get(ge[Ee]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Le(U)===!1){re.__webglMultisampledFramebuffer=n.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ee=0;Ee<ge.length;Ee++){let De=ge[Ee];re.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,re.__webglColorRenderbuffer[Ee]);let nt=r.convert(De.format,De.colorSpace),Me=r.convert(De.type),Ve=y(De.internalFormat,nt,Me,De.colorSpace,U.isXRRenderTarget===!0),Qe=xe(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,Ve,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,re.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(re.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(re.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),ue(n.TEXTURE_CUBE_MAP,T);for(let Ee=0;Ee<6;Ee++)if(T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)ne(re.__webglFramebuffer[Ee][De],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,De);else ne(re.__webglFramebuffer[Ee],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);p(T)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Ee=0,De=ge.length;Ee<De;Ee++){let nt=ge[Ee],Me=i.get(nt);t.bindTexture(n.TEXTURE_2D,Me.__webglTexture),ue(n.TEXTURE_2D,nt),ne(re.__webglFramebuffer,U,nt,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),p(nt)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ee=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,de.__webglTexture),ue(Ee,T),T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)ne(re.__webglFramebuffer[De],U,T,n.COLOR_ATTACHMENT0,Ee,De);else ne(re.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,Ee,0);p(T)&&h(Ee),t.unbindTexture()}U.depthBuffer&&Re(U)}function he(U){let T=U.textures;for(let re=0,de=T.length;re<de;re++){let ge=T[re];if(p(ge)){let fe=_(U),He=i.get(ge).__webglTexture;t.bindTexture(fe,He),h(fe),t.unbindTexture()}}}let ve=[],O=[];function ze(U){if(U.samples>0){if(Le(U)===!1){let T=U.textures,re=U.width,de=U.height,ge=n.COLOR_BUFFER_BIT,fe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=i.get(U),Ee=T.length>1;if(Ee)for(let De=0;De<T.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let De=0;De<T.length;De++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,He.__webglColorRenderbuffer[De]);let nt=i.get(T[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,re,de,0,0,re,de,ge,n.NEAREST),c===!0&&(ve.length=0,O.length=0,ve.push(n.COLOR_ATTACHMENT0+De),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ve.push(fe),O.push(fe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let De=0;De<T.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,He.__webglColorRenderbuffer[De]);let nt=i.get(T[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,nt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function xe(U){return Math.min(s.maxSamples,U.samples)}function Le(U){let T=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function me(U){let T=o.render.frame;u.get(U)!==T&&(u.set(U,T),U.update())}function Ge(U,T){let re=U.colorSpace,de=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||re!==Xs&&re!==Jn&&(Ct.getTransfer(re)===zt?(de!==li||ge!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),T}function Pe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=we,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Le}function r_(n,e){function t(i,s=Jn){let r,o=Ct.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.BYTE;if(i===ah)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===Wl)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===ch)return n.ALPHA;if(i===uh)return n.RGB;if(i===li)return n.RGBA;if(i===hh)return n.LUMINANCE;if(i===dh)return n.LUMINANCE_ALPHA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===Yl)return n.RED;if(i===Zl)return n.RED_INTEGER;if(i===fh)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===jl||i===Ql||i===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===nc||i===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tc||i===nc)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ic)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===uc||i===hc||i===dc||i===fc||i===pc||i===mc||i===gc||i===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ac)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sa||i===yc||i===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===sa)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ph||i===_c||i===Mc||i===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var o_={type:"move"},oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),h=this._getHandJoint(l,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&m>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:a_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new At(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends ss{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,m=null,f=null,g=null,v=new Bh,p=t.getContextAttributes(),h=null,_=null,y=[],x=[],P=new _e,A=null,F=new gn;F.viewport=new Ot;let I=new gn;I.viewport=new Ot;let b=[F,I],M=new Pl,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let $=y[te];return $===void 0&&($=new oa,y[te]=$),$.getTargetRaySpace()},this.getControllerGrip=function(te){let $=y[te];return $===void 0&&($=new oa,y[te]=$),$.getGripSpace()},this.getHand=function(te){let $=y[te];return $===void 0&&($=new oa,y[te]=$),$.getHandSpace()};function W(te){let $=x.indexOf(te.inputSource);if($===-1)return;let ne=y[$];ne!==void 0&&(ne.update(te.inputSource,te.frame,l||o),ne.dispatchEvent({type:te.type,data:te.inputSource}))}function R(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",N);for(let te=0;te<y.length;te++){let $=x[te];$!==null&&(x[te]=null,y[te].disconnect($))}L=null,G=null,v.reset(),e.setRenderTarget(h),f=null,m=null,d=null,s=null,_=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",R),s.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ne=null,ie=null,Te=null;p.depth&&(Te=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?Ws:Vs,ie=p.stencil?sr:Di);let Re={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};d=new XRWebGLBinding(s,t),m=d.createProjectionLayer(Re),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),_=new ni(m.textureWidth,m.textureHeight,{format:li,type:Vn,depthTexture:new Js(m.textureWidth,m.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}else{let ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ni(f.framebufferWidth,f.framebufferHeight,{format:li,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(te){for(let $=0;$<te.removed.length;$++){let ne=te.removed[$],ie=x.indexOf(ne);ie>=0&&(x[ie]=null,y[ie].disconnect(ne))}for(let $=0;$<te.added.length;$++){let ne=te.added[$],ie=x.indexOf(ne);if(ie===-1){for(let Re=0;Re<y.length;Re++)if(Re>=x.length){x.push(ne),ie=Re;break}else if(x[Re]===null){x[Re]=ne,ie=Re;break}if(ie===-1)break}let Te=y[ie];Te&&Te.connect(ne)}}let V=new D,Y=new D;function z(te,$,ne){V.setFromMatrixPosition($.matrixWorld),Y.setFromMatrixPosition(ne.matrixWorld);let ie=V.distanceTo(Y),Te=$.projectionMatrix.elements,Re=ne.projectionMatrix.elements,we=Te[14]/(Te[10]-1),Fe=Te[14]/(Te[10]+1),he=(Te[9]+1)/Te[5],ve=(Te[9]-1)/Te[5],O=(Te[8]-1)/Te[0],ze=(Re[8]+1)/Re[0],xe=we*O,Le=we*ze,me=ie/(-O+ze),Ge=me*-O;if($.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ge),te.translateZ(me),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Te[10]===-1)te.projectionMatrix.copy($.projectionMatrix),te.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Pe=we+me,U=Fe+me,T=xe-Ge,re=Le+(ie-Ge),de=he*Fe/U*Pe,ge=ve*Fe/U*Pe;te.projectionMatrix.makePerspective(T,re,de,ge,Pe,U),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function q(te,$){$===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices($.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let $=te.near,ne=te.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(ne=v.depthFar)),M.near=I.near=F.near=$,M.far=I.far=F.far=ne,(L!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,G=M.far),F.layers.mask=te.layers.mask|2,I.layers.mask=te.layers.mask|4,M.layers.mask=F.layers.mask|I.layers.mask;let ie=te.parent,Te=M.cameras;q(M,ie);for(let Re=0;Re<Te.length;Re++)q(Te[Re],ie);Te.length===2?z(M,F,I):M.projectionMatrix.copy(F.projectionMatrix),oe(te,M,ie)};function oe(te,$,ne){ne===null?te.matrix.copy($.matrixWorld):(te.matrix.copy(ne.matrixWorld),te.matrix.invert(),te.matrix.multiply($.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy($.projectionMatrix),te.projectionMatrixInverse.copy($.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=qs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function(te){c=te,m!==null&&(m.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Z=null;function ue(te,$){if(u=$.getViewerPose(l||o),g=$,u!==null){let ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ie=!1;ne.length!==M.cameras.length&&(M.cameras.length=0,ie=!0);for(let Re=0;Re<ne.length;Re++){let we=ne[Re],Fe=null;if(f!==null)Fe=f.getViewport(we);else{let ve=d.getViewSubImage(m,we);Fe=ve.viewport,Re===0&&(e.setRenderTargetTextures(_,ve.colorTexture,m.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(_))}let he=b[Re];he===void 0&&(he=new gn,he.layers.enable(Re),he.viewport=new Ot,b[Re]=he),he.matrix.fromArray(we.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(we.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Re===0&&(M.matrix.copy(he.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ie===!0&&M.cameras.push(he)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let Re=d.getDepthInformation(ne[0]);Re&&Re.isValid&&Re.texture&&v.init(e,Re,s.renderState)}}for(let ne=0;ne<y.length;ne++){let ie=x[ne],Te=y[ne];ie!==null&&Te!==void 0&&Te.update(ie,$,l||o)}Z&&Z(te,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let be=new Pp;be.setAnimationLoop(ue),this.setAnimationLoop=function(te){Z=te},this.dispose=function(){}}},lr=new yi,c_=new bt;function u_(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,_h(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,_,y,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),m(p,h),h.isMeshPhysicalMaterial&&f(p,h,x)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),v(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?c(p,h,_,y):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===_n&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===_n&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let _=e.get(h),y=_.envMap,x=_.envMapRotation;y&&(p.envMap.value=y,lr.copy(x),lr.x*=-1,lr.y*=-1,lr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),p.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(lr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,_,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*_,p.scale.value=y*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function m(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,_){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===_n&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){let _=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function h_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;i.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(g(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",p));let P=y.program;i.updateUBOMapping(_,P);let A=e.render.frame;r[_.id]!==A&&(m(_),r[_.id]=A)}function u(_){let y=d();_.__bindingPointIndex=y;let x=n.createBuffer(),P=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let y=s[_.id],x=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,F=x.length;A<F;A++){let I=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,M=I.length;b<M;b++){let L=I[b];if(f(L,A,b,P)===!0){let G=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],R=0;for(let N=0;N<W.length;N++){let V=W[N],Y=v(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,G+R,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,x,P){let A=_.value,F=y+"_"+x;if(P[F]===void 0)return typeof A=="number"||typeof A=="boolean"?P[F]=A:P[F]=A.clone(),!0;{let I=P[F];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return P[F]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(_){let y=_.uniforms,x=0,P=16;for(let F=0,I=y.length;F<I;F++){let b=Array.isArray(y[F])?y[F]:[y[F]];for(let M=0,L=b.length;M<L;M++){let G=b[M],W=Array.isArray(G.value)?G.value:[G.value];for(let R=0,N=W.length;R<N;R++){let V=W[R],Y=v(V),z=x%P,q=z%Y.boundary,oe=z+q;x+=q,oe!==0&&P-oe<Y.storage&&(x+=P-oe),G.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=Y.storage}}}let A=x%P;return A>0&&(x+=P-A),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:h}}var Ec=class{constructor(e={}){let{canvas:t=$f(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,h=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=cs,this.toneMappingExposure=1;let x=this,P=!1,A=0,F=0,I=null,b=-1,M=null,L=new Ot,G=new Ot,W=null,R=new Ze(0),N=0,V=t.width,Y=t.height,z=1,q=null,oe=null,Z=new Ot(0,0,V,Y),ue=new Ot(0,0,V,Y),be=!1,te=new Wr,$=!1,ne=!1;this.transmissionResolutionScale=1;let ie=new bt,Te=new bt,Re=new D,we=new Ot,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ve(){return I===null?z:1}let O=i;function ze(w,Q){return t.getContext(w,Q)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Il}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){let Q="webgl2";if(O=ze(Q,w),O===null)throw ze(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let xe,Le,me,Ge,Pe,U,T,re,de,ge,fe,He,Ee,De,nt,Me,Ve,Qe,j,S,B,k,K,E;function J(){xe=new Cy(O),xe.init(),k=new r_(O,xe),Le=new by(O,xe,e,k),me=new i_(O,xe),Le.reverseDepthBuffer&&m&&me.buffers.depth.setReversed(!0),Ge=new Iy(O),Pe=new Wx,U=new s_(O,xe,me,Pe,Le,k,Ge),T=new Ty(x),re=new Ey(x),de=new Og(O),K=new _y(O,de),ge=new Ry(O,de,Ge,K),fe=new Dy(O,ge,de,Ge),j=new Ly(O,Le,U),Me=new Sy(Pe),He=new Hx(x,T,re,xe,Le,K,Me),Ee=new u_(x,Pe),De=new qx,nt=new jx(xe),Qe=new xy(x,T,re,me,fe,f,c),Ve=new t_(x,fe,Le),E=new h_(O,Ge,Le,me),S=new My(O,xe,Ge),B=new Py(O,xe,Ge),Ge.programs=He.programs,x.capabilities=Le,x.extensions=xe,x.properties=Pe,x.renderLists=De,x.shadowMap=Ve,x.state=me,x.info=Ge}J();let X=new Oh(x,O);this.xr=X,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(V,Y,!1))},this.getSize=function(w){return w.set(V,Y)},this.setSize=function(w,Q,ae=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,Y=Q,t.width=Math.floor(w*z),t.height=Math.floor(Q*z),ae===!0&&(t.style.width=w+"px",t.style.height=Q+"px"),this.setViewport(0,0,w,Q)},this.getDrawingBufferSize=function(w){return w.set(V*z,Y*z).floor()},this.setDrawingBufferSize=function(w,Q,ae){V=w,Y=Q,z=ae,t.width=Math.floor(w*ae),t.height=Math.floor(Q*ae),this.setViewport(0,0,w,Q)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Z)},this.setViewport=function(w,Q,ae,le){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,Q,ae,le),me.viewport(L.copy(Z).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(ue)},this.setScissor=function(w,Q,ae,le){w.isVector4?ue.set(w.x,w.y,w.z,w.w):ue.set(w,Q,ae,le),me.scissor(G.copy(ue).multiplyScalar(z).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(w){me.setScissorTest(be=w)},this.setOpaqueSort=function(w){q=w},this.setTransparentSort=function(w){oe=w},this.getClearColor=function(w){return w.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(w=!0,Q=!0,ae=!0){let le=0;if(w){let se=!1;if(I!==null){let ye=I.texture.format;se=ye===$l||ye===Jl||ye===Zl}if(se){let ye=I.texture.type,Ie=ye===Vn||ye===Di||ye===Zr||ye===sr||ye===Xl||ye===ql,ke=Qe.getClearColor(),Ye=Qe.getClearAlpha(),ot=ke.r,at=ke.g,tt=ke.b;Ie?(g[0]=ot,g[1]=at,g[2]=tt,g[3]=Ye,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=ot,v[1]=at,v[2]=tt,v[3]=Ye,O.clearBufferiv(O.COLOR,0,v))}else le|=O.COLOR_BUFFER_BIT}Q&&(le|=O.DEPTH_BUFFER_BIT),ae&&(le|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Qe.dispose(),De.dispose(),nt.dispose(),Pe.dispose(),T.dispose(),re.dispose(),fe.dispose(),K.dispose(),E.dispose(),He.dispose(),X.dispose(),X.removeEventListener("sessionstart",Lt),X.removeEventListener("sessionend",qe),Ne.stop()};function ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=Ge.autoReset,Q=Ve.enabled,ae=Ve.autoUpdate,le=Ve.needsUpdate,se=Ve.type;J(),Ge.autoReset=w,Ve.enabled=Q,Ve.autoUpdate=ae,Ve.needsUpdate=le,Ve.type=se}function Ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function je(w){let Q=w.target;Q.removeEventListener("dispose",je),rt(Q)}function rt(w){vt(w),Pe.remove(w)}function vt(w){let Q=Pe.get(w).programs;Q!==void 0&&(Q.forEach(function(ae){He.releaseProgram(ae)}),w.isShaderMaterial&&He.releaseShaderCache(w))}this.renderBufferDirect=function(w,Q,ae,le,se,ye){Q===null&&(Q=Fe);let Ie=se.isMesh&&se.matrixWorld.determinant()<0,ke=wi(w,Q,ae,le,se);me.setMaterial(le,Ie);let Ye=ae.index,ot=1;if(le.wireframe===!0){if(Ye=ge.getWireframeAttribute(ae),Ye===void 0)return;ot=2}let at=ae.drawRange,tt=ae.attributes.position,xt=at.start*ot,st=(at.start+at.count)*ot;ye!==null&&(xt=Math.max(xt,ye.start*ot),st=Math.min(st,(ye.start+ye.count)*ot)),Ye!==null?(xt=Math.max(xt,0),st=Math.min(st,Ye.count)):tt!=null&&(xt=Math.max(xt,0),st=Math.min(st,tt.count));let $t=st-xt;if($t<0||$t===1/0)return;K.setup(se,le,ke,ae,Ye);let kt,wt=S;if(Ye!==null&&(kt=de.get(Ye),wt=B,wt.setIndex(kt)),se.isMesh)le.wireframe===!0?(me.setLineWidth(le.wireframeLinewidth*ve()),wt.setMode(O.LINES)):wt.setMode(O.TRIANGLES);else if(se.isLine){let it=le.linewidth;it===void 0&&(it=1),me.setLineWidth(it*ve()),se.isLineSegments?wt.setMode(O.LINES):se.isLineLoop?wt.setMode(O.LINE_LOOP):wt.setMode(O.LINE_STRIP)}else se.isPoints?wt.setMode(O.POINTS):se.isSprite&&wt.setMode(O.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)wt.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))wt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let it=se._multiDrawStarts,fn=se._multiDrawCounts,Et=se._multiDrawCount,On=Ye?de.get(Ye).bytesPerElement:1,ms=Pe.get(le).currentProgram.getUniforms();for(let Nn=0;Nn<Et;Nn++)ms.setValue(O,"_gl_DrawID",Nn),wt.render(it[Nn]/On,fn[Nn])}else if(se.isInstancedMesh)wt.renderInstances(xt,$t,se.count);else if(ae.isInstancedBufferGeometry){let it=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,fn=Math.min(ae.instanceCount,it);wt.renderInstances(xt,$t,fn)}else wt.render(xt,$t)};function ht(w,Q,ae){w.transparent===!0&&w.side===Nt&&w.forceSinglePass===!1?(w.side=_n,w.needsUpdate=!0,qt(w,Q,ae),w.side=is,w.needsUpdate=!0,qt(w,Q,ae),w.side=Nt):qt(w,Q,ae)}this.compile=function(w,Q,ae=null){ae===null&&(ae=w),h=nt.get(ae),h.init(Q),y.push(h),ae.traverseVisible(function(se){se.isLight&&se.layers.test(Q.layers)&&(h.pushLight(se),se.castShadow&&h.pushShadow(se))}),w!==ae&&w.traverseVisible(function(se){se.isLight&&se.layers.test(Q.layers)&&(h.pushLight(se),se.castShadow&&h.pushShadow(se))}),h.setupLights();let le=new Set;return w.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let ye=se.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let ke=ye[Ie];ht(ke,ae,se),le.add(ke)}else ht(ye,ae,se),le.add(ye)}),y.pop(),h=null,le},this.compileAsync=function(w,Q,ae=null){let le=this.compile(w,Q,ae);return new Promise(se=>{function ye(){if(le.forEach(function(Ie){Pe.get(Ie).currentProgram.isReady()&&le.delete(Ie)}),le.size===0){se(w);return}setTimeout(ye,10)}xe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Gt=null;function ct(w){Gt&&Gt(w)}function Lt(){Ne.stop()}function qe(){Ne.start()}let Ne=new Pp;Ne.setAnimationLoop(ct),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(w){Gt=w,X.setAnimationLoop(w),w===null?Ne.stop():Ne.start()},X.addEventListener("sessionstart",Lt),X.addEventListener("sessionend",qe),this.render=function(w,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(Q),Q=X.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,Q,I),h=nt.get(w,y.length),h.init(Q),y.push(h),Te.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),te.setFromProjectionMatrix(Te),ne=this.localClippingEnabled,$=Me.init(this.clippingPlanes,ne),p=De.get(w,_.length),p.init(),_.push(p),X.enabled===!0&&X.isPresenting===!0){let ye=x.xr.getDepthSensingMesh();ye!==null&&We(ye,Q,-1/0,x.sortObjects)}We(w,Q,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(q,oe),he=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,he&&Qe.addToRenderList(p,w),this.info.render.frame++,$===!0&&Me.beginShadows();let ae=h.state.shadowsArray;Ve.render(ae,w,Q),$===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=p.opaque,se=p.transmissive;if(h.setupLights(),Q.isArrayCamera){let ye=Q.cameras;if(se.length>0)for(let Ie=0,ke=ye.length;Ie<ke;Ie++){let Ye=ye[Ie];yt(le,se,w,Ye)}he&&Qe.render(w);for(let Ie=0,ke=ye.length;Ie<ke;Ie++){let Ye=ye[Ie];Xe(p,w,Ye,Ye.viewport)}}else se.length>0&&yt(le,se,w,Q),he&&Qe.render(w),Xe(p,w,Q);I!==null&&F===0&&(U.updateMultisampleRenderTarget(I),U.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(x,w,Q),K.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(h=y[y.length-1],$===!0&&Me.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function We(w,Q,ae,le){if(w.visible===!1)return;if(w.layers.test(Q.layers)){if(w.isGroup)ae=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Q);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||te.intersectsSprite(w)){le&&we.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);let Ie=fe.update(w),ke=w.material;ke.visible&&p.push(w,Ie,ke,ae,we.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||te.intersectsObject(w))){let Ie=fe.update(w),ke=w.material;if(le&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),we.copy(w.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),we.copy(Ie.boundingSphere.center)),we.applyMatrix4(w.matrixWorld).applyMatrix4(Te)),Array.isArray(ke)){let Ye=Ie.groups;for(let ot=0,at=Ye.length;ot<at;ot++){let tt=Ye[ot],xt=ke[tt.materialIndex];xt&&xt.visible&&p.push(w,Ie,xt,ae,we.z,tt)}}else ke.visible&&p.push(w,Ie,ke,ae,we.z,null)}}let ye=w.children;for(let Ie=0,ke=ye.length;Ie<ke;Ie++)We(ye[Ie],Q,ae,le)}function Xe(w,Q,ae,le){let se=w.opaque,ye=w.transmissive,Ie=w.transparent;h.setupLightsView(ae),$===!0&&Me.setGlobalState(x.clippingPlanes,ae),le&&me.viewport(L.copy(le)),se.length>0&&Ft(se,Q,ae),ye.length>0&&Ft(ye,Q,ae),Ie.length>0&&Ft(Ie,Q,ae),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function yt(w,Q,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[le.id]===void 0&&(h.state.transmissionRenderTarget[le.id]=new ni(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Ui:Vn,minFilter:Rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let ye=h.state.transmissionRenderTarget[le.id],Ie=le.viewport||L;ye.setSize(Ie.z*x.transmissionResolutionScale,Ie.w*x.transmissionResolutionScale);let ke=x.getRenderTarget();x.setRenderTarget(ye),x.getClearColor(R),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),he&&Qe.render(ae);let Ye=x.toneMapping;x.toneMapping=cs;let ot=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),h.setupLightsView(le),$===!0&&Me.setGlobalState(x.clippingPlanes,le),Ft(w,ae,le),U.updateMultisampleRenderTarget(ye),U.updateRenderTargetMipmap(ye),xe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let tt=0,xt=Q.length;tt<xt;tt++){let st=Q[tt],$t=st.object,kt=st.geometry,wt=st.material,it=st.group;if(wt.side===Nt&&$t.layers.test(le.layers)){let fn=wt.side;wt.side=_n,wt.needsUpdate=!0,Tt($t,ae,le,kt,wt,it),wt.side=fn,wt.needsUpdate=!0,at=!0}}at===!0&&(U.updateMultisampleRenderTarget(ye),U.updateRenderTargetMipmap(ye))}x.setRenderTarget(ke),x.setClearColor(R,N),ot!==void 0&&(le.viewport=ot),x.toneMapping=Ye}function Ft(w,Q,ae){let le=Q.isScene===!0?Q.overrideMaterial:null;for(let se=0,ye=w.length;se<ye;se++){let Ie=w[se],ke=Ie.object,Ye=Ie.geometry,ot=le===null?Ie.material:le,at=Ie.group;ke.layers.test(ae.layers)&&Tt(ke,Q,ae,Ye,ot,at)}}function Tt(w,Q,ae,le,se,ye){w.onBeforeRender(x,Q,ae,le,se,ye),w.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),se.onBeforeRender(x,Q,ae,le,w,ye),se.transparent===!0&&se.side===Nt&&se.forceSinglePass===!1?(se.side=_n,se.needsUpdate=!0,x.renderBufferDirect(ae,Q,le,se,w,ye),se.side=is,se.needsUpdate=!0,x.renderBufferDirect(ae,Q,le,se,w,ye),se.side=Nt):x.renderBufferDirect(ae,Q,le,se,w,ye),w.onAfterRender(x,Q,ae,le,se,ye)}function qt(w,Q,ae){Q.isScene!==!0&&(Q=Fe);let le=Pe.get(w),se=h.state.lights,ye=h.state.shadowsArray,Ie=se.state.version,ke=He.getParameters(w,se.state,ye,Q,ae),Ye=He.getProgramCacheKey(ke),ot=le.programs;le.environment=w.isMeshStandardMaterial?Q.environment:null,le.fog=Q.fog,le.envMap=(w.isMeshStandardMaterial?re:T).get(w.envMap||le.environment),le.envMapRotation=le.environment!==null&&w.envMap===null?Q.environmentRotation:w.envMapRotation,ot===void 0&&(w.addEventListener("dispose",je),ot=new Map,le.programs=ot);let at=ot.get(Ye);if(at!==void 0){if(le.currentProgram===at&&le.lightsStateVersion===Ie)return Kn(w,ke),at}else ke.uniforms=He.getUniforms(w),w.onBeforeCompile(ke,x),at=He.acquireProgram(ke,Ye),ot.set(Ye,at),le.uniforms=ke.uniforms;let tt=le.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(tt.clippingPlanes=Me.uniform),Kn(w,ke),le.needsLights=Kc(w),le.lightsStateVersion=Ie,le.needsLights&&(tt.ambientLightColor.value=se.state.ambient,tt.lightProbe.value=se.state.probe,tt.directionalLights.value=se.state.directional,tt.directionalLightShadows.value=se.state.directionalShadow,tt.spotLights.value=se.state.spot,tt.spotLightShadows.value=se.state.spotShadow,tt.rectAreaLights.value=se.state.rectArea,tt.ltc_1.value=se.state.rectAreaLTC1,tt.ltc_2.value=se.state.rectAreaLTC2,tt.pointLights.value=se.state.point,tt.pointLightShadows.value=se.state.pointShadow,tt.hemisphereLights.value=se.state.hemi,tt.directionalShadowMap.value=se.state.directionalShadowMap,tt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,tt.spotShadowMap.value=se.state.spotShadowMap,tt.spotLightMatrix.value=se.state.spotLightMatrix,tt.spotLightMap.value=se.state.spotLightMap,tt.pointShadowMap.value=se.state.pointShadowMap,tt.pointShadowMatrix.value=se.state.pointShadowMatrix),le.currentProgram=at,le.uniformsList=null,at}function Yt(w){if(w.uniformsList===null){let Q=w.currentProgram.getUniforms();w.uniformsList=Kr.seqWithValue(Q.seq,w.uniforms)}return w.uniformsList}function Kn(w,Q){let ae=Pe.get(w);ae.outputColorSpace=Q.outputColorSpace,ae.batching=Q.batching,ae.batchingColor=Q.batchingColor,ae.instancing=Q.instancing,ae.instancingColor=Q.instancingColor,ae.instancingMorph=Q.instancingMorph,ae.skinning=Q.skinning,ae.morphTargets=Q.morphTargets,ae.morphNormals=Q.morphNormals,ae.morphColors=Q.morphColors,ae.morphTargetsCount=Q.morphTargetsCount,ae.numClippingPlanes=Q.numClippingPlanes,ae.numIntersection=Q.numClipIntersection,ae.vertexAlphas=Q.vertexAlphas,ae.vertexTangents=Q.vertexTangents,ae.toneMapping=Q.toneMapping}function wi(w,Q,ae,le,se){Q.isScene!==!0&&(Q=Fe),U.resetTextureUnits();let ye=Q.fog,Ie=le.isMeshStandardMaterial?Q.environment:null,ke=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Xs,Ye=(le.isMeshStandardMaterial?re:T).get(le.envMap||Ie),ot=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,at=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),tt=!!ae.morphAttributes.position,xt=!!ae.morphAttributes.normal,st=!!ae.morphAttributes.color,$t=cs;le.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&($t=x.toneMapping);let kt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,wt=kt!==void 0?kt.length:0,it=Pe.get(le),fn=h.state.lights;if($===!0&&(ne===!0||w!==M)){let yn=w===M&&le.id===b;Me.setState(le,w,yn)}let Et=!1;le.version===it.__version?(it.needsLights&&it.lightsStateVersion!==fn.state.version||it.outputColorSpace!==ke||se.isBatchedMesh&&it.batching===!1||!se.isBatchedMesh&&it.batching===!0||se.isBatchedMesh&&it.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&it.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&it.instancing===!1||!se.isInstancedMesh&&it.instancing===!0||se.isSkinnedMesh&&it.skinning===!1||!se.isSkinnedMesh&&it.skinning===!0||se.isInstancedMesh&&it.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&it.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&it.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&it.instancingMorph===!1&&se.morphTexture!==null||it.envMap!==Ye||le.fog===!0&&it.fog!==ye||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Me.numPlanes||it.numIntersection!==Me.numIntersection)||it.vertexAlphas!==ot||it.vertexTangents!==at||it.morphTargets!==tt||it.morphNormals!==xt||it.morphColors!==st||it.toneMapping!==$t||it.morphTargetsCount!==wt)&&(Et=!0):(Et=!0,it.__version=le.version);let On=it.currentProgram;Et===!0&&(On=qt(le,Q,se));let ms=!1,Nn=!1,jn=!1,gt=On.getUniforms(),bn=it.uniforms;if(me.useProgram(On.program)&&(ms=!0,Nn=!0,jn=!0),le.id!==b&&(b=le.id,Nn=!0),ms||M!==w){me.buffers.depth.getReversed()?(ie.copy(w.projectionMatrix),jf(ie),Qf(ie),gt.setValue(O,"projectionMatrix",ie)):gt.setValue(O,"projectionMatrix",w.projectionMatrix),gt.setValue(O,"viewMatrix",w.matrixWorldInverse);let Ht=gt.map.cameraPosition;Ht!==void 0&&Ht.setValue(O,Re.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&gt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&gt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Nn=!0,jn=!0)}if(se.isSkinnedMesh){gt.setOptional(O,se,"bindMatrix"),gt.setOptional(O,se,"bindMatrixInverse");let yn=se.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),gt.setValue(O,"boneTexture",yn.boneTexture,U))}se.isBatchedMesh&&(gt.setOptional(O,se,"batchingTexture"),gt.setValue(O,"batchingTexture",se._matricesTexture,U),gt.setOptional(O,se,"batchingIdTexture"),gt.setValue(O,"batchingIdTexture",se._indirectTexture,U),gt.setOptional(O,se,"batchingColorTexture"),se._colorsTexture!==null&&gt.setValue(O,"batchingColorTexture",se._colorsTexture,U));let Sn=ae.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&j.update(se,ae,On),(Nn||it.receiveShadow!==se.receiveShadow)&&(it.receiveShadow=se.receiveShadow,gt.setValue(O,"receiveShadow",se.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(bn.envMap.value=Ye,bn.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Q.environment!==null&&(bn.envMapIntensity.value=Q.environmentIntensity),Nn&&(gt.setValue(O,"toneMappingExposure",x.toneMappingExposure),it.needsLights&&Ds(bn,jn),ye&&le.fog===!0&&Ee.refreshFogUniforms(bn,ye),Ee.refreshMaterialUniforms(bn,le,z,Y,h.state.transmissionRenderTarget[w.id]),Kr.upload(O,Yt(it),bn,U)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Kr.upload(O,Yt(it),bn,U),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&gt.setValue(O,"center",se.center),gt.setValue(O,"modelViewMatrix",se.modelViewMatrix),gt.setValue(O,"normalMatrix",se.normalMatrix),gt.setValue(O,"modelMatrix",se.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let yn=le.uniformsGroups;for(let Ht=0,ga=yn.length;Ht<ga;Ht++){let fi=yn[Ht];E.update(fi,On),E.bind(fi,On)}}return On}function Ds(w,Q){w.ambientLightColor.needsUpdate=Q,w.lightProbe.needsUpdate=Q,w.directionalLights.needsUpdate=Q,w.directionalLightShadows.needsUpdate=Q,w.pointLights.needsUpdate=Q,w.pointLightShadows.needsUpdate=Q,w.spotLights.needsUpdate=Q,w.spotLightShadows.needsUpdate=Q,w.rectAreaLights.needsUpdate=Q,w.hemisphereLights.needsUpdate=Q}function Kc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,Q,ae){Pe.get(w.texture).__webglTexture=Q,Pe.get(w.depthTexture).__webglTexture=ae;let le=Pe.get(w);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Q){let ae=Pe.get(w);ae.__webglFramebuffer=Q,ae.__useDefaultFramebuffer=Q===void 0};let jc=O.createFramebuffer();this.setRenderTarget=function(w,Q=0,ae=0){I=w,A=Q,F=ae;let le=!0,se=null,ye=!1,Ie=!1;if(w){let Ye=Pe.get(w);if(Ye.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(O.FRAMEBUFFER,null),le=!1;else if(Ye.__webglFramebuffer===void 0)U.setupRenderTarget(w);else if(Ye.__hasExternalTextures)U.rebindTextures(w,Pe.get(w.texture).__webglTexture,Pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let tt=w.depthTexture;if(Ye.__boundDepthTexture!==tt){if(tt!==null&&Pe.has(tt)&&(w.width!==tt.image.width||w.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(w)}}let ot=w.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Ie=!0);let at=Pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(at[Q])?se=at[Q][ae]:se=at[Q],ye=!0):w.samples>0&&U.useMultisampledRTT(w)===!1?se=Pe.get(w).__webglMultisampledFramebuffer:Array.isArray(at)?se=at[ae]:se=at,L.copy(w.viewport),G.copy(w.scissor),W=w.scissorTest}else L.copy(Z).multiplyScalar(z).floor(),G.copy(ue).multiplyScalar(z).floor(),W=be;if(ae!==0&&(se=jc),me.bindFramebuffer(O.FRAMEBUFFER,se)&&le&&me.drawBuffers(w,se),me.viewport(L),me.scissor(G),me.setScissorTest(W),ye){let Ye=Pe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ye.__webglTexture,ae)}else if(Ie){let Ye=Pe.get(w.texture),ot=Q;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,ae,ot)}else if(w!==null&&ae!==0){let Ye=Pe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,ae)}b=-1},this.readRenderTargetPixels=function(w,Q,ae,le,se,ye,Ie){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie]),ke){me.bindFramebuffer(O.FRAMEBUFFER,ke);try{let Ye=w.texture,ot=Ye.format,at=Ye.type;if(!Le.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=w.width-le&&ae>=0&&ae<=w.height-se&&O.readPixels(Q,ae,le,se,k.convert(ot),k.convert(at),ye)}finally{let Ye=I!==null?Pe.get(I).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(w,Q,ae,le,se,ye,Ie){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie]),ke){let Ye=w.texture,ot=Ye.format,at=Ye.type;if(!Le.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=w.width-le&&ae>=0&&ae<=w.height-se){me.bindFramebuffer(O.FRAMEBUFFER,ke);let tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(Q,ae,le,se,k.convert(ot),k.convert(at),0);let xt=I!==null?Pe.get(I).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,xt);let st=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kf(O,st,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.deleteBuffer(tt),O.deleteSync(st),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,Q=null,ae=0){w.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,w=arguments[1]);let le=Math.pow(2,-ae),se=Math.floor(w.image.width*le),ye=Math.floor(w.image.height*le),Ie=Q!==null?Q.x:0,ke=Q!==null?Q.y:0;U.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,ae,0,0,Ie,ke,se,ye),me.unbindTexture()};let ma=O.createFramebuffer(),Qc=O.createFramebuffer();this.copyTextureToTexture=function(w,Q,ae=null,le=null,se=0,ye=null){w.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,w=arguments[1],Q=arguments[2],ye=arguments[3]||0,ae=null),ye===null&&(se!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=se,se=0):ye=0);let Ie,ke,Ye,ot,at,tt,xt,st,$t,kt=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(ae!==null)Ie=ae.max.x-ae.min.x,ke=ae.max.y-ae.min.y,Ye=ae.isBox3?ae.max.z-ae.min.z:1,ot=ae.min.x,at=ae.min.y,tt=ae.isBox3?ae.min.z:0;else{let Sn=Math.pow(2,-se);Ie=Math.floor(kt.width*Sn),ke=Math.floor(kt.height*Sn),w.isDataArrayTexture?Ye=kt.depth:w.isData3DTexture?Ye=Math.floor(kt.depth*Sn):Ye=1,ot=0,at=0,tt=0}le!==null?(xt=le.x,st=le.y,$t=le.z):(xt=0,st=0,$t=0);let wt=k.convert(Q.format),it=k.convert(Q.type),fn;Q.isData3DTexture?(U.setTexture3D(Q,0),fn=O.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(U.setTexture2DArray(Q,0),fn=O.TEXTURE_2D_ARRAY):(U.setTexture2D(Q,0),fn=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Q.unpackAlignment);let Et=O.getParameter(O.UNPACK_ROW_LENGTH),On=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ms=O.getParameter(O.UNPACK_SKIP_PIXELS),Nn=O.getParameter(O.UNPACK_SKIP_ROWS),jn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,kt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,kt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ot),O.pixelStorei(O.UNPACK_SKIP_ROWS,at),O.pixelStorei(O.UNPACK_SKIP_IMAGES,tt);let gt=w.isDataArrayTexture||w.isData3DTexture,bn=Q.isDataArrayTexture||Q.isData3DTexture;if(w.isDepthTexture){let Sn=Pe.get(w),yn=Pe.get(Q),Ht=Pe.get(Sn.__renderTarget),ga=Pe.get(yn.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,Ht.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,ga.__webglFramebuffer);for(let fi=0;fi<Ye;fi++)gt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(w).__webglTexture,se,tt+fi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(Q).__webglTexture,ye,$t+fi)),O.blitFramebuffer(ot,at,Ie,ke,xt,st,Ie,ke,O.DEPTH_BUFFER_BIT,O.NEAREST);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(se!==0||w.isRenderTargetTexture||Pe.has(w)){let Sn=Pe.get(w),yn=Pe.get(Q);me.bindFramebuffer(O.READ_FRAMEBUFFER,ma),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qc);for(let Ht=0;Ht<Ye;Ht++)gt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Sn.__webglTexture,se,tt+Ht):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Sn.__webglTexture,se),bn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yn.__webglTexture,ye,$t+Ht):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yn.__webglTexture,ye),se!==0?O.blitFramebuffer(ot,at,Ie,ke,xt,st,Ie,ke,O.COLOR_BUFFER_BIT,O.NEAREST):bn?O.copyTexSubImage3D(fn,ye,xt,st,$t+Ht,ot,at,Ie,ke):O.copyTexSubImage2D(fn,ye,xt,st,ot,at,Ie,ke);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else bn?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(fn,ye,xt,st,$t,Ie,ke,Ye,wt,it,kt.data):Q.isCompressedArrayTexture?O.compressedTexSubImage3D(fn,ye,xt,st,$t,Ie,ke,Ye,wt,kt.data):O.texSubImage3D(fn,ye,xt,st,$t,Ie,ke,Ye,wt,it,kt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,xt,st,Ie,ke,wt,it,kt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,xt,st,kt.width,kt.height,wt,kt.data):O.texSubImage2D(O.TEXTURE_2D,ye,xt,st,Ie,ke,wt,it,kt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Et),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,On),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ms),O.pixelStorei(O.UNPACK_SKIP_ROWS,Nn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,jn),ye===0&&Q.generateMipmaps&&O.generateMipmap(fn),me.unbindTexture()},this.copyTextureToTexture3D=function(w,Q,ae=null,le=null,se=0){return w.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,w=arguments[2],Q=arguments[3],se=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Q,ae,le,se)},this.initRenderTarget=function(w){Pe.get(w).__webglFramebuffer===void 0&&U.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?U.setTextureCube(w,0):w.isData3DTexture?U.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?U.setTexture2DArray(w,0):U.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){A=0,F=0,I=null,me.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};function Rc(){let n=document.createElement("canvas");n.width=128,n.height=64;let e=n.getContext("2d"),t=e.createImageData(n.width,n.height),i=12719;for(let r=0;r<n.height;r++)for(let o=0;o<n.width;o++){i=Math.imul(i,1664525)+1013904223>>>0;let c=202+(Math.sin(r*.97+o*.035)*16+Math.sin(r*2.7+o*.012)*12)+i%19-9,l=(r*n.width+o)*4;t.data.set([c,c,c,255],l)}e.putImageData(t,0,0);let s=new jt(n);return s.colorSpace=Jn,s.anisotropy=4,s}function Np(n,e,t,i){let s=n.extensions.has("EXT_color_buffer_float"),r=new Vr(128,{type:s?Ui:Vn,generateMipmaps:!1,minFilter:xn,magFilter:xn}),o=new kr(.055,24,r),a=new jr(n),c=i.visible,l=n.shadowMap.needsUpdate;try{return t.updateWorldMatrix(!0,!1),o.position.copy(t.localToWorld(new D(0,0,.32))),i.visible=!1,n.shadowMap.needsUpdate=!1,o.update(n,e),a.fromCubemap(r.texture)}finally{i.visible=c,n.shadowMap.needsUpdate=l,a.dispose(),r.dispose()}}function us(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new St,l=0;for(let u=0;u<n.length;++u){let d=n[u],m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let m=0;m<n.length;++m){let f=n[m].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=n[m].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Fp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let m=0;m<d;++m){let f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][m]);let g=Fp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Fp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Kt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let m=0,f=u.count;m<f;m++)for(let g=0;g<t;g++){let v=u.getComponent(m,g);a.setComponent(m+d,g,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var d_=n=>new Ze(n);function Qt(n,e=.68,t=0,i={}){return new It({color:n,roughness:e,metalness:t,...i})}function f_(n,e,t){let i=document.createElement("canvas");i.width=256,i.height=512;let s=i.getContext("2d"),r={x:30487},o=()=>(r.x=Math.imul(r.x,1664525)+1013904223>>>0)/4294967296;if(s.fillStyle=n,s.fillRect(0,0,i.width,i.height),t==="fur"||t==="coat"){if(t==="coat"){let c=s.createLinearGradient(0,0,256,0);c.addColorStop(0,"#00000000"),c.addColorStop(.08,"#592c2230"),c.addColorStop(.25,"#4e2b2073"),c.addColorStop(.4,"#592c2230"),c.addColorStop(.52,"#00000000"),c.addColorStop(.78,"#f3d9ae38"),c.addColorStop(1,"#00000000"),s.fillStyle=c,s.fillRect(0,0,256,512)}for(let c=0;c<11500;c++){let l=o()*256,u=o()*512,d=3+o()*16;s.strokeStyle=c%4?e:"#ffdfb378",s.globalAlpha=.08+o()*.18,s.lineWidth=.25+o()*1.04,s.beginPath(),s.moveTo(l,u),s.quadraticCurveTo(l-.6,u+3,l+(o()-.52)*3,u+d),s.stroke()}}else for(let c=0;c<9500;c++){s.globalAlpha=.06+o()*.17,s.fillStyle=c%3?e:"#fff1d2";let l=o()*256,u=o()*512;s.fillRect(l,u,.5+o()*(t==="brass"?6.5:2.2),.5+o()*1.6)}let a=new jt(i);return a.colorSpace=Mt,a.anisotropy=4,a}function p_(n){let e=(d,m,f)=>n?f_(d,m,f):null,t=e("#b98958","#4d301d","fur"),i=e("#af784b","#4d301d","coat"),s=e("#8b5938","#4b2c1f","fur"),r=e("#ded0b3","#795246","fur"),o=e("#e9b65b","#6f3a20","brass"),a=e("#b53e35","#6b271f","grain"),c=e("#a33833","#4b2020","grain"),l=e("#82322d","#391916","grain"),u=(d,m,f,g=0,v={})=>Qt(m?"#fff5ed":d,f,g,{...v,...m?{map:m}:{}});return{fur:u("#a6744b",t,.88),coat:u("#a6744b",i,.88),back:u("#92603c",s,.88),cream:u("#d6c6a9",r,.9),tip:Qt("#cb9e71",.76),antler:Qt("#856145",.7),hoof:Qt("#383034",.62),nose:Qt("#25181a",.43),socket:Qt("#56371e",.86),iris:Qt("#995822",.38),eye:new qo({color:"#1e1110",roughness:.14,clearcoat:1,clearcoatRoughness:.1}),catch:Qt("#fff3cf",.35,0,{emissive:"#ffe4b2",emissiveIntensity:.31}),inner:Qt("#a26354",.81),gold:u("#d39c48",o,.29,.45,{emissive:"#a75917",emissiveIntensity:.09}),patina:Qt("#815521",.52,.4),red:u("#ab322b",a,.43,.09),strap:u("#a03129",c,.55,.06),seat:u("#8c332b",l,.69),piping:Qt("#dc6e52",.57),wood:Qt("#6d3925",.69),green:Qt("#284e34",.84),pine:Qt("#426047",.89),paper:Qt("#e7c984",.75),parcelR:Qt("#a92d35",.66),parcelG:Qt("#435a3b",.72),parcelC:Qt("#bb813d",.65),berry:Qt("#a91d2b",.37),flame:Qt("#ffe1a0",.38,0,{emissive:"#ffb848",emissiveIntensity:2.04}),snow:Qt("#dde6eb",.94)}}function kh(){let n=new Map,e=new Rt,t=(u,d,m=[0,0,0],f=[0,0,0])=>{let g=u.index?u.toNonIndexed():u;e.position.set(...m),e.rotation.set(...f),e.updateMatrix(),g.applyMatrix4(e.matrix),n.has(d)||n.set(d,[]),n.get(d).push(g)},i=(u,d,m,f=[0,0,0],g=12,v=8)=>t(new sn(1,g,v).scale(...d),m,u,f),s=(u,d,m,f)=>t(new Pt(...d),m,u,f),r=(u,d,m,f,g,v=10,p)=>t(new Vt(d,m,f,v),g,u,p);function o(u,d,m=8,f=u.length*2){let g=new kn(u.map(([x,P,A])=>new D(x,P,A)),!1,"centripetal"),v=g.computeFrenetFrames(f,!1),p=[],h=[],_=[];for(let x=0;x<=f;x++){let P=x/f,A=P*(u.length-1),F=Math.min(u.length-2,Math.floor(A)),I=u[F],b=u[F+1],M=g.getPoint(P),L=ci.lerp(I[3],b[3],A-F),G=ci.lerp(I[4]??1,b[4]??1,A-F);for(let W=0;W<=m;W++){let R=W/m*Math.PI*2,N=M.clone().addScaledVector(v.normals[x],Math.cos(R)*L).addScaledVector(v.binormals[x],Math.sin(R)*L*G);if(p.push(N.x,N.y,N.z),h.push(W/m,P),x&&W){let V=x*(m+1)+W,Y=V-(m+1);_.push(Y-1,Y,V-1,Y,V,V-1)}}}let y=new St;y.setAttribute("position",new et(p,3)),y.setAttribute("uv",new et(h,2)),y.setIndex(_),y.computeVertexNormals(),t(y,d)}let a=(u,d,m,f=u.length*3,g=5)=>o(u.map(v=>[...v,d]),m,g,f),c=(u,d,m,f,g=[0,0,0])=>t(new ri(d,m,6,18),f,u,g);function l(u,d=null){for(let[m,f]of n){let g=us(f,!1);if(!g)throw Error("Impossibile unire il materiale della slitta");let v=d?new xi(g,m,d.length):new Ke(g,m);d&&d.forEach((p,h)=>{v.setMatrixAt(h,p.matrix),v.setColorAt(h,p.color)}),v.castShadow=!m.emissiveIntensity||m.emissive.getHex()===0||m.emissiveIntensity<1,v.receiveShadow=!0,u.add(v)}n.clear()}return{add:t,ell:i,box:s,cyl:r,branch:o,cord:a,hoop:c,finishTo:l}}function m_(){let n=[[-.756,1.121,.006,.008],[-.69,1.1,.196,.24],[-.56,1.1,.275,.32],[-.38,1.109,.276,.313],[-.13,1.138,.274,.267],[.11,1.145,.306,.287],[.29,1.155,.296,.336],[.45,1.158,.236,.287],[.56,1.2,.135,.194],[.62,1.25,.006,.013]],e=new kn(n.map(([l,u,d,m])=>new D(l,u,d)),!1,"centripetal"),t=new kn(n.map(([l,u,d,m])=>new D(l,u,m)),!1,"centripetal"),i=[],s=[],r=[],o=23,a=20;for(let l=0;l<=o;l++){let u=l/o,d=e.getPoint(u),m=t.getPoint(u).z;for(let f=0;f<=a;f++){let g=f/a,v=g*2*Math.PI;if(i.push(d.z*Math.cos(v),d.y+m*Math.sin(v),d.x),s.push(g,u),f&&l){let p=l*(a+1)+f,h=p-a-1;r.push(h-1,h,p-1,h,p,p-1)}}}let c=new St;return c.setAttribute("position",new et(i,3)),c.setAttribute("uv",new et(s,2)),c.setIndex(r),c.computeVertexNormals(),c}function g_(n){let e=kh(),{branch:t,cord:i,ell:s,box:r,hoop:o,cyl:a}=e;e.add(m_(),n.coat),t([[0,1.02,.37,.09],[0,1.24,.42,.265],[0,1.49,.52,.205],[0,1.7,.57,.147],[0,1.84,.62,.126],[0,1.91,.65,.025]],n.fur,14,17),s([0,1.375,.626],[.217,.439,.132],n.cream,[-.26,0,0],14,11);for(let c=-3;c<=3;c++){let l=c*.037,u=1.255+.025*Math.abs(c);t([[l,u+.22,.716,.03],[l*1.03,u+.093,.741,.034],[l*.95,u-.02,.71,.021],[l*.65,u-.11,.653,.003]],n.cream,5,6)}s([0,1.865,.65],[.182,.203,.232],n.fur,[.05,0,0],15,10),s([0,1.793,.82],[.148,.108,.216],n.cream,[-.1,0,0],14,8),s([0,1.804,.909],[.128,.08,.147],n.fur,[.18,0,0]),s([0,1.815,1.006],[.096,.054,.062],n.nose,[.17,0,0]),i([[-.074,1.76,.956],[0,1.752,.997],[.074,1.76,.956]],.007,n.socket,9),s([0,1.12,-.743],[.104,.108,.24],n.back,[-.81,0,0]),s([0,1.042,-.765],[.09,.072,.149],n.cream,[-.65,0,0]);for(let c of[-1,1]){let l=.37+c*.04,u=-.44-c*.085;t([[c*.155,1.142,l,.029],[c*.174,.979,l,.121],[c*.172,.73,l+.036,.076],[c*.155,.5,l-.02,.056],[c*.164,.25,l-.041,.043],[c*.175,.1,l+.014,.049]],n.fur,8,13),t([[c*.174,.12,l+.015,.056],[c*.17,.21,l-.035,.05],[c*.165,.29,l-.043,.039]],n.cream,8,7),t([[c*.18,1.19,u+.06,.043],[c*.173,1.014,u,.14],[c*.178,.74,u+.128,.117],[c*.198,.54,u-.071,.062],[c*.2,.4,u-.203,.051],[c*.196,.23,u-.193,.04],[c*.186,.11,u-.137,.057]],n.fur,8,14),t([[c*.186,.11,u-.14,.063],[c*.195,.21,u-.171,.047],[c*.198,.29,u-.203,.037]],n.cream,8,7);for(let f of[l+.03,u-.121])s([c*.176-.03,.073,f],[.033,.073,.082],n.hoof,[.1,0,0],8,5),s([c*.176+.029,.073,f],[.033,.073,.082],n.hoof,[.1,0,0],8,5);s([c*.233,1.954,.621],[.146,.053,.085],n.fur,[.12,0,c*.44],12,7),s([c*.244,1.96,.663],[.108,.039,.037],n.inner,[.12,0,c*.44],10,6),s([c*.144,1.885,.785],[.06,.064,.061],n.socket),s([c*.167,1.887,.796],[.038,.052,.049],n.iris),s([c*.186,1.894,.806],[.024,.037,.033],n.eye),s([c*.198,1.912,.823],[.006,.01,.008],n.catch,[0,0,0],6,4);let d=f=>f.map(([g,v,p,h])=>[g*c,v,p,h]);t(d([[.115,1.996,.577,.046],[.185,2.13,.53,.051],[.313,2.26,.482,.043],[.472,2.33,.429,.04],[.615,2.42,.373,.031],[.69,2.57,.344,.024],[.71,2.7,.303,.009],[.68,2.77,.27,.0015]]),n.antler,8,16);for(let f of[[[.224,2.175,.52,.032],[.207,2.26,.57,.026],[.15,2.38,.67,.019],[.135,2.53,.653,.009],[.157,2.57,.644,.0015]],[[.366,2.286,.462,.035],[.356,2.45,.49,.029],[.392,2.56,.459,.021],[.383,2.73,.416,.012],[.349,2.79,.396,.002]],[[.51,2.35,.416,.034],[.53,2.49,.402,.026],[.524,2.63,.37,.014],[.55,2.7,.354,.002]],[[.628,2.435,.369,.025],[.736,2.52,.367,.017],[.788,2.63,.338,.008],[.79,2.68,.321,.002]],[[.155,2.49,.657,.01],[.073,2.515,.693,.009],[.045,2.56,.695,.002]],[[.39,2.562,.46,.017],[.449,2.65,.477,.011],[.457,2.72,.47,.002]]])t(d(f),n.antler,6,f.length+2);i([[c*.116,1.81,.949],[c*.162,1.81,.855],[c*.193,1.894,.742],[c*.124,2.013,.65]],.016,n.strap,12),i([[c*.145,1.81,.872],[c*.179,1.76,.82],[c*.161,1.72,.701],[c*.122,1.77,.589]],.014,n.strap,12),o([c*.178,1.795,.858],.03,.006,n.gold,[0,Math.PI*.37,0]);let m=[[c*.09,1.01,.7],[c*.171,1.11,.729],[c*.236,1.258,.648],[c*.245,1.4,.532],[c*.134,1.485,.385],[0,1.488,.322]];t(m.map(f=>[...f,.029,.83]),n.strap,6,14),i([[c*.27,1.225,.396],[c*.328,1.142,.12],[c*.323,1.102,-.219],[c*.29,1.075,-.488],[c*.183,1.079,-.64]],.023,n.strap,13),i([[c*.01,1.465,-.24],[c*.2,1.393,-.24],[c*.315,1.188,-.23],[c*.28,.974,-.237],[c*.19,.865,-.233],[0,.855,-.231]],.025,n.strap,13),o([c*.323,1.119,-.23],.047,.008,n.gold,[0,Math.PI*.5,0]),s([c*.311,1.27,.376],[.016,.053,.054],n.patina,[0,0,0],9,6),o([c*.329,1.27,.376],.05,.007,n.gold,[0,Math.PI*.5,0]);for(let f=0;f<4;f++){let[g,v,p]=m[f];s([g+c*.014,v+.003,p+.022],[.019,.019,.016],n.gold,[0,0,0],6,4)}}return i([[-.128,2.001,.64],[0,2.041,.665],[.128,2.001,.64]],.014,n.strap),i([[-.09,1.081,.709],[0,1.04,.73],[.09,1.081,.709]],.018,n.strap),s([0,1.026,.76],[.054,.058,.036],n.patina),s([0,.97,.775],[.058,.064,.054],n.gold,[0,0,0],10,7),i([[-.035,.959,.818],[0,.951,.83],[.035,.959,.818]],.004,n.socket),e}function v_(n){let e=kh(),{add:t,branch:i,cord:s,ell:r,box:o,hoop:a,cyl:c}=e,l=new Xt;l.moveTo(-1.43,.57),l.bezierCurveTo(-1.6,.64,-1.62,1.27,-1.71,1.32),l.bezierCurveTo(-1.49,1.53,-1.02,1.52,-.8,1.31),l.bezierCurveTo(-.6,1.1,-.61,.71,-.19,.67),l.bezierCurveTo(.12,.637,.6,.66,.85,.77),l.bezierCurveTo(1.02,.87,.94,1.08,1.03,1.22),l.bezierCurveTo(1.14,1.41,1.5,1.36,1.54,1.16),l.bezierCurveTo(1.53,.91,1.25,1.04,1.29,1.19),l.bezierCurveTo(1.38,1.19,1.39,1.18,1.38,1.16),l.bezierCurveTo(1.41,.84,1.31,.61,1.24,.53),l.bezierCurveTo(.95,.33,.23,.36,-.43,.37),l.bezierCurveTo(-.98,.37,-1.28,.405,-1.43,.57),l.closePath();let u=new cn(l,{depth:.052,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:1,curveSegments:9}),d=l.getPoints(8).map(g=>[g.x,g.y]),m=(g,v,p,h)=>{for(let _=0;_<6;_++){let y=_/6*Math.PI*2,x=Math.cos(y),P=Math.sin(y),A=v+P*h,F=p+x*h,I=g*.743;s([[I,p,v],[I,F,A]],.009,n.gold,1,5);for(let b of[-1,1]){let M=y+b*.66;s([[I,p+x*h*.62,v+P*h*.62],[I,p+x*h*.62-Math.cos(M)*h*.28,v+P*h*.62-Math.sin(M)*h*.28]],.007,n.gold,1,5)}}};for(let g of[-1,1]){let v=g*.69;t(u.clone().rotateY(-Math.PI/2),n.red,[v+.032,0,0]),s(d.map(([_,y])=>[g*.731,y,_]),.027,n.gold,98,6);let p=d.map(([_,y])=>[g*.735,(y-.76)*.92+.76,_*.954]);s(p,.009,n.patina,92,5);let h=[[v,.165,-1.65,.023],[v,.104,-1.77,.042],[v,.05,-1.66,.056],[v,.045,-1.35,.06],[v,.047,-.75,.06],[v,.045,0,.059],[v,.049,.79,.063],[v,.075,1.4,.064],[v,.218,1.64,.062],[v,.466,1.69,.06],[v,.675,1.61,.056],[v,.822,1.43,.046],[v,1.025,1.4,.042],[v,1.196,1.41,.038],[v,1.243,1.3,.036],[v,1.207,1.22,.033],[v,1.138,1.23,.022]];i(h,n.gold,9,49),s(h.slice(1,11).map(([_,y,x])=>[_+g*.026,y-.026,x]),.014,n.patina,24,5);for(let _ of[-1.12,-.42,.47,1.02])i([[v,.072,_-.18,.031],[v,.2,_-.09,.055],[v,.4,_+.1,.044],[v,.55,_+.12,.028]],n.gold,8,10);for(let _ of[.48,.54])s([[g*.747,_-.018,.92],[g*.748,_,0],[g*.748,_+.015,-1.26]],.01,n.gold,13,5);m(g,-1.1,.99,.237),m(g,.978,.815,.117);for(let _=0;_<9;_++){let y=-.7+_*.18;r([g*.749,.505,y],[.013,.017,.017],n.gold,[0,0,0],6,4)}for(let _=0;_<15;_++){let y=-1.52+_*.046;_%5!==1&&r([g*.7,1.466-(_/15)**2*.122,y],[.038,.021+_%4*.005,.047],n.snow,[0,0,0],7,5)}for(let _ of[1.32,-1.52]){let y=_>0?1.14:1.43,x=g*.78;s([[v,y-.25,_],[x,y-.04,_],[x,y+.14,_]],.022,n.patina),c([x,y+.12,_],.081,.072,.034,n.gold,6),c([x,y+.213,_],.113,.079,.157,n.flame,6),c([x,y+.31,_],.048,.126,.069,n.patina,6),r([x,y+.371,_],[.041,.047,.041],n.gold,[0,0,0],9,6);for(let P=0;P<6;P++){let A=P*Math.PI/3,F=Math.sin(A),I=Math.cos(A);s([[x+F*.078,y+.132,_+I*.078],[x+F*.113,y+.287,_+I*.113]],.01,n.patina,1,5)}}}o([0,.407,-.036],[1.33,.12,2.72],n.wood);for(let g=-3;g<=3;g++)o([g*.18,.498,.34],[.17,.029,1.77],n.wood);for(let g of[-1.373,1.211]){o([0,.683,g],[1.331,.405,.092],n.red,[g<0?-.21:.18,0,0]),s([[-.64,.83,g],[0,.86,g+(g>0?.043:-.04)],[.64,.83,g]],.026,n.gold,16,6);for(let v=0;v<24;v++){let p=v/24*Math.PI*2,h=.225,_=Math.cos(p)*h,y=.697+Math.sin(p)*h,x=g+(g<0?-.07:.066);r([_,y,x],[.059,.063,.029],v%3?n.green:n.pine,[0,0,p],8,5),v%4===0&&r([_,y+.01,x+(g<0?-.034:.034)],[.024,.022,.021],n.berry,[0,0,0],7,5)}for(let v of[-1,1])r([v*.079,.922,g+(g<0?-.088:.092)],[.08,.046,.023],n.parcelR,[0,0,v*.32],9,6)}r([0,.599,-.461],[.612,.142,.535],n.seat,[.035,0,0],22,11),r([0,1.031,-.918],[.606,.399,.153],n.seat,[-.23,0,0],21,13);for(let g=0;g<4;g++)for(let v=-3;v<=3;v++){let p=v*.159+(g%2?.054:0),h=.785+g*.15;if(Math.abs(p)>.54||g===3&&Math.abs(p)>.5)continue;let _=-.82-(h-1)*.2-(Math.abs(p)*.2)**2;r([p,h,_],[.105,.091,.052],n.seat,[-.14,0,.58],8,6),r([p-.056,h-.049,_+.036],[.014,.016,.011],n.piping,[0,0,0],7,5)}s([[-.59,.66,-.83],[-.61,.93,-.9],[-.59,1.21,-.978],[-.39,1.416,-1.01],[0,1.453,-1.03],[.39,1.416,-1.01],[.59,1.21,-.978],[.61,.93,-.9],[.59,.66,-.83]],.018,n.piping,33,6);let f=[[-.42,.985,-1.19,.31,.35,.3,.15,n.parcelR],[.24,1.05,-1.23,.42,.48,.32,-.13,n.parcelG],[-.04,.91,-1.33,.31,.28,.33,.22,n.parcelC],[.46,1.29,-1.203,.26,.23,.3,.36,n.parcelR],[-.33,1.29,-1.29,.34,.23,.28,-.38,n.parcelG],[.067,1.29,-1.45,.33,.22,.27,.15,n.parcelC]];for(let[g,v,p,h,_,y,x,P]of f){let A=Math.cos(x),F=Math.sin(x),I=(M,L,G)=>[g+M*A+G*F,v+L,p-M*F+G*A],b=[0,x,0];o([g,v,p],[h,_,y],P,b),o(I(0,_*.5+.002,0),[h+.01,.009,y*.17],n.paper,b),o(I(0,_*.5+.006,0),[h*.14,.009,y+.012],n.paper,b);for(let M of[-1,1])o(I(0,0,M*y*.503),[h*.14,_+.004,.007],n.paper,b),o(I(M*h*.503,0,0),[.007,_+.004,y*.17],n.paper,b),a(I(M*.046,_*.5+.04,0),.044,.009,n.berry,[0,x,M*.38])}r([-.17,1.455,-1.39],[.118,.16,.093],n.parcelC),r([-.17,1.627,-1.36],[.12,.1,.084],n.parcelC);for(let g of[-.26,-.084])r([g,1.7,-1.37],[.05,.051,.035],n.parcelC),r([g,1.696,-1.34],[.028,.028,.013],n.paper),r([-.17+(g+.17)*.53,1.647,-1.288],[.013,.015,.009],n.eye,[0,0,0],7,5);return r([-.17,1.607,-1.285],[.046,.028,.029],n.paper),r([-.17,1.611,-1.256],[.016,.009,.009],n.nose,[0,0,0],7,5),e}function y_(n,e){let t=[],i=new Rt;for(let a of e){for(let l of[-.184,.184])for(let u of[-.59,.41])t.push([new D(l,0,u).applyMatrix4(a.matrix),.29,.35,.32]);let c=new D(0,0,0).applyMatrix4(a.matrix);t.push([c,1.04,1.65,.145])}for(let a of[-1,1])t.push([new D(a*.69,0,-.045),.28,3.54,.34]);let s=new Jt({transparent:!0,depthWrite:!1,vertexShader:`
 varying vec2 p;varying float shade;
 attribute float opacityPart;
 void main(){p=uv;shade=opacityPart;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 p;varying float shade;
 void main(){
  vec2 q=(p-.5)*2.;float a=(1.-smoothstep(.06,1.,dot(q,q)))*shade;
  gl_FragColor=vec4(.047,.063,.098,a);
 }
 `}),r=new At(1,1);r.setAttribute("opacityPart",new In(new Float32Array(t.map(a=>a[3])),1));let o=new xi(r,s,t.length);t.forEach(([a,c,l],u)=>{i.position.set(a.x,u<40?-.024:.018,a.z),i.rotation.set(-Math.PI/2,0,0),i.scale.set(c,l,1),i.updateMatrix(),o.setMatrixAt(u,i.matrix)}),o.name="Ombre di contatto degli zoccoli e dei pattini",o.renderOrder=2,n.add(o)}function Bp(n){return{target:[7.85,1.47,6.7],yaw:-.34,pitch:n?.17:.2,distance:n?21:12.3}}function Op(n,{textures:e=!0}={}){let t=new ut;t.name="Tiro di Babbo Natale",t.position.set(3.9,-.028,3.86),t.rotation.y=.99,n.add(t);let i=p_(e),s=new ut;s.name="Slitta di Babbo Natale",t.add(s),v_(i).finishTo(s);let r=[],o=kh();for(let c=0;c<4;c++)for(let l of[-1,1]){let u=c*2+(l>0?1:0),d=l*.72,m=2.92+c*2.08+(l<0?.035:-.045),f=new Rt;f.position.set(d,0,m),f.rotation.y=.055*Math.sin(u*1.92);let g=[1,.95,.99,.96,.96,.92,.99,.965][u];f.scale.setScalar(g),f.updateMatrix(),r.push({matrix:f.matrix.clone(),color:d_(["#ffffff","#ede2da","#fae8d5","#e2dfd4","#fff0e3","#e5dbd2","#fff7ef","#eadbc8"][u])})}let a=new ut;a.name="Otto renne in quattro coppie",t.add(a),g_(i).finishTo(a,r);for(let c of[-1,1])for(let l=0;l<4;l++){let u=2.92+l*2.08,d=l?u-2.08+.39:1.23;o.cord([[c*(l?.78:.49),l?1.22:.97,d],[c*1.04,l?1.025:.82,(d+u-.43)/2],[c*1,1.115,u-.46]],.022,i.strap,13,6),o.cord([[c*(l?.8:.55),l?1.3:1.09,d],[c*1.05,l?1.11:.93,(d+u-.47)/2],[c*1.01,1.165,u-.43]],.009,i.patina,12,5)}return o.finishTo(t),e&&y_(t,r),t.userData.reindeer=8,t}var x_={legno:[.026,1],pietra:[.065,1],mattone:[.043,1],ardesia:[.032,1],neve:[.018,1],smalto:[.013,1]},Vh=new WeakMap;function hs(n){if(Vh.has(n))return Vh.get(n);let e=new _i,t=new Map,i=new Map,s=(r,o=1,a=o)=>{let c=[r,o,a].join(":");if(t.has(c))return t.get(c);let l=(g,v)=>{let p=r+g;if(!i.has(p)){let _=e.load(n("materiali/"+p+".webp"));_.colorSpace=v?Mt:Jn,_.anisotropy=v?4:2,_.wrapS=_.wrapT=ti,i.set(p,_)}let h=i.get(p).clone();return h.repeat.set(o,a),h},u=l("-superficie",!1),[d,m]=x_[r],f={map:l("",!0),bumpMap:u,bumpScale:d,roughnessMap:u,roughness:m};return t.set(c,f),f};return Vh.set(n,s),s}function zp(n,e=t=>t){let t=new ut;t.name="Botteghe e vicoli",t.userData.focusVolumes=[],t.userData.alleyWalls=[],t.rotation.y=-Math.PI*.25,n.add(t),n.background=new Ze("#172d42"),n.fog=new Ys("#23364c",.031);let i=34145,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function r(R){let N=document.createElement("canvas");N.width=N.height=256,R(N.getContext("2d"));let V=new jt(N);return V.colorSpace=Mt,V.wrapS=V.wrapT=ti,V.anisotropy=4,V}let o=hs(e),a=o("mattone",1.55,1.48),c=(R,N={})=>new It({color:R,roughness:.89,...N}),l={brick:[c("#b7a09c",{...a}),c("#926871",{...a}),c("#b39e9c",{...a}),c("#928ca1",{...a})],snow:c("#d4e5f6",{...o("neve",12,12)}),road:c("#a1a1aa",{...o("pietra",5,32),metalness:.06}),walkway:c("#aeb6c1",{...o("pietra",2.2,32)}),trim:c("#4d5364"),metal:c("#263640",{roughness:.53,metalness:.22}),wood:c("#829388",{...o("legno",1.2,1.2)}),roof:c("#5e6f84",{...o("ardesia",1.6,1.65)}),lintel:c("#777a80"),dark:c("#273548"),berry:c("#901e30"),spruce:c("#2a544c"),frost:c("#8aaaaf")},u=[];["#d7a162","#febf71","#b58554","#66819a","#ffce83"].forEach((R,N)=>{let V=r(Y=>{Y.fillStyle=R,Y.fillRect(0,0,256,256);let z=Y.createRadialGradient(131,187,17,131,165,182);if(z.addColorStop(0,"#ffecb8"),z.addColorStop(.65,R),z.addColorStop(1,"#513139"),Y.fillStyle=z,Y.fillRect(0,0,256,256),N!==3){Y.fillStyle="#935f482e";for(let q=0;q<6;q++){let oe=11+s()*40;Y.fillRect(0,189+q*8,256,oe)}for(let q=0;q<21;q++){let oe=s()*256;Y.fillStyle=q%2?"#773a2b30":"#fff0c04d",Y.fillRect(oe,0,5+s()*13,256)}}});u.push(new It({map:V,emissive:R,emissiveMap:V,emissiveIntensity:N===3?.21:.7,roughness:.9}))});let m=new Map,f=new Rt;function g(R,N,V,Y,z,q=0,oe=0,Z=0){f.position.set(V,Y,z),f.rotation.set(q,oe,Z),f.updateMatrix();let ue=R.index?R.toNonIndexed():R.clone();ue.applyMatrix4(f.matrix),m.has(N)||m.set(N,[]),m.get(N).push(ue)}function v(R,N,V,Y,z,q,oe,Z=0,ue=0,be=0){g(new Pt(Y,z,q),oe,R,N,V,Z,ue,be)}function p(R,N,V,Y,z,q,oe,Z=9){let ue=new sn(1,Z,5);ue.scale(Y,z,q),g(ue,oe,R,N,V)}function h(R,N,V,Y,z,q,oe,Z=10,ue=0){g(new Vt(Y,z,q,Z),oe,R,N,V,0,0,ue)}v(-2.8,-.185,0,9.3,.15,85,l.road),v(2.94,-.119,0,7.8,.22,85,l.walkway),v(-6.88,-.11,0,2.6,.16,85,l.walkway);for(let R=41;R>-43;R-=.62){let N=.075+s()*.12;v(-.95,-.064,R,.19,.19,.601,l.lintel,0,(s()-.5)*.045,0),p(-.85+s()*.17,.011,R,.14+s()*.11,N*.39,.27+s()*.24,l.snow),v(-5.57,-.055,R,.17,.16,.6,l.trim),s()>.28&&p(-5.64+s()*.04,.009,R,.19,N*.49,.35+s()*.26,l.snow),s()>.86&&p(-4+s()*3.2,-.105,R,.13+s()*.32,.025,.19+s()*.28,l.snow),s()>.32&&p(6.32-s()*.27,.015,R,.31+s()*.32,.07+s()*.034,.29+s()*.43,l.snow)}function _(R,N,V,Y,z,q,oe){let Z=N-R*.042;v(Z,Y,V,.075,q+.18,z+.18,l.trim),v(Z-R*.043,Y,V,.012,q,z,u[oe]);for(let ue of[-q*.5,q*.5])v(Z-R*.087,Y+ue,V,.096,.065,z+.12,l.wood);for(let ue of[-z*.5,0,z*.5])v(Z-R*.087,Y,V+ue,.096,q,.052,l.wood);v(Z-R*.093,Y+.09,V,.104,.045,z,l.wood),v(Z-R*.12,Y-q*.52,V,.29,.098,z+.24,l.lintel),p(Z-R*.17,Y-q*.459,V,.138,.027,z*.55,l.snow)}function y(R,N,V,Y,z){let q=R===1?6.75:-8.05,oe=3.45+s()*1.4,Z=q+R*oe*.5,ue=Y*.5;if(v(Z,ue,N,oe,Y,V,l.brick[z%4]),t.userData.focusVolumes.push(new vn(new D(Z-oe*.5,0,N-V*.5),new D(Z+oe*.5,Y,N+V*.5))),v(Z,Y+.012,N,oe+.17,.2,V+.22,l.lintel),z%4===0){let te=q-R*.28;for(let $ of[-.26,.26]){let ne=N+V*$;v(te,2.38,ne,.42,2.8,.93,l.brick[(z+1)%4]),v(te-R*.17,3.8,ne,.75,.19,1.02,l.lintel),_(R,te-R*.2,ne,2.9,.55,.72,1)}}else if(z%4===1){let te=N-V*.25;v(q-R*.13,Y+.61,te,.55,1.27,V*.34,l.brick[2]),v(q+R*.31,Y+1.26,te,.97,.14,V*.43,l.roof,0,0,R*.14),_(R,q-R*.41,te,Y+.54,.5,.61,2)}else if(z%4===2)for(let te of[2.26,3.89])te<Y-.4&&v(q-R*.17,te,N,.44,.17,V*.95,l.trim);v(Z,.35,N,oe+.11,.65,V+.1,l.trim);for(let te of[-1,1]){let $=.48*te,ne=.6,ie=oe*.25;v(Z+ie*te,Y+ne,N,oe*.63,.16,V+.48,l.roof,0,0,-$),v(Z+(ie+.12)*te,Y+ne-.08,N,oe*.63,.07,V+.52,l.snow,0,0,-$),v(Z+te*oe*.47,Y+.12,N,.13,.1,V+.55,l.snow),v(Z+te*oe*.22,Y+1.34,N+(s()-.5)*V*.44,.62,1.25,.68,l.brick[1])}for(let te=2.65;te<Y-.4;te+=1.76){v(Z,te-1,N,oe+.09,.08,V+.12,l.lintel);for(let $ of[-.31,0,.31])_(R,q,N+$*V,te,.6+s()*.16,.88+s()*.19,s()>.54?1:[0,2,3,4][Math.floor(s()*4)])}if(z%3===0){v(q-R*.08,1.02,N,.18,2.03,V*.84,l.wood);for(let te of[-1,1])_(R,q-R*.19,N+te*V*.22,.98,V*.31,1.22,te>0?1:4);v(q-R*.24,2.11,N,.41,.19,V*.92,l.trim),v(q-R*.29,2.29,N,.41,.08,V*.96,l.snow)}else{v(q-R*.052,1.02,N+.23,.11,1.9,.85,l.dark),v(q-R*.124,1.03,N+.23,.044,1.78,.74,l.wood),p(q-R*.165,.94,N+.48,.027,.039,.037,l.berry);for(let te of[-.31,.31])_(R,q,N+te*V,1.31,.59,.79,te>0?1:2)}for(let te of[-1,1]){v(q-R*.042,Y*.5,N+te*V*.489,.14,Y,.19,l.trim);for(let $=0;$<Math.floor(Y/.29);$++)v(q-R*.084,.2+$*.29,N+te*V*.445,.14,.12,.19+$%2*.08,l.lintel)}let be=N+V*.38;h(q-R*.13,Y*.44,be,.036,.034,Y*.87,l.metal,7);for(let te=0;te<5;te++){let $=.68+te*.84;if($>=Y)break;v(q-R*.095,$,be,.15,.043,.09,l.metal)}for(let te=0;te<3;te++)v(q-R*(.21+te*.17),.042+(2-te)*.045,N+.2,.26,.07+(2-te)*.09,.92,l.lintel);for(let te=0;te<8;te++)p(q-R*(.29+s()*.26),.017,N+.5+s()*.68,.12+s()*.17,.018+s()*.04,.07+s()*.14,l.snow,6)}let x=[];for(let R of[-1,1])for(let N=0,V=40;N<19&&V>-38;N++){let Y=3.45+s()*2.2;if(R===1&&V>1.2&&V-Y<1.2){let z=V-1.2;z>.65&&y(R,V-z*.5,z,4.7,N),V=-6.46;continue}if(R===1&&V<=1.2&&V>-6.46){V=-6.46;continue}if(N===(R<0?8:9)||N===(R<0?5:12)){let z=N>8?2.45:3.05;x.push({s:R,z:V-z*.5,arch:R<0&&N===8}),V-=z}y(R,V-Y*.5,Y,3.8+s()*2.75,N+(R<0?1:0)),V-=Y+.1}let P=(R,N,V,Y,z,q)=>t.userData.alleyWalls.push(new vn(new D(R-Y/2,N-z/2,V-q/2),new D(R+Y/2,N+z/2,V+q/2)));for(let{s:R,z:N,arch:V}of x){let Y=R>0?6.75:-8.05;v(Y+R*3.2,-.16,N,6.65,.18,2.42,l.walkway),v(Y+R*6.2,-.16,N+.95,3.65,.18,4.35,l.walkway);for(let q of[-1,1])v(Y+R*3.44,1.73,N+q*1.27,6.98,3.49,.18,l.brick[2]),P(Y+R*3.44,1.73,N+q*1.27,6.98,3.49,.18),v(Y+R*5.3,1.22,N+q*1.17,3.11,2.43,.3,l.brick[1]);if(V){for(let q=0;q<17;q++){let oe=q/16*Math.PI,Z=1.37;v(Y+R*.014,1.54+Math.sin(oe)*Z,N+Math.cos(oe)*Z,.45,.36,.25,l.brick[q%4],-oe,0,0)}v(Y+R*.01,3.11,N,.55,.2,3.11,l.lintel)}let z=Y+R*7.28;v(z,1.6,N-1.05,.2,3.2,2.02,l.brick[2]),P(z,1.6,N-1.05,.2,3.2,2.02),v(z-R*.144,1.37,N-.95,.1,.95,.43,u[0]);for(let q=0;q<7;q++)p(Y+R*(q*.81+.25),-.015,N+(q%2?1:-1)*.92,.17,.025,.27,l.snow)}let A=document.createElement("canvas");A.width=A.height=128;let F=A.getContext("2d"),I=F.createRadialGradient(64,64,0,64,64,63);I.addColorStop(0,"rgba(255,215,132,.83)"),I.addColorStop(.19,"rgba(255,180,83,.44)"),I.addColorStop(.52,"rgba(255,159,61,.13)"),I.addColorStop(1,"rgba(255,139,51,0)"),F.fillStyle=I,F.fillRect(0,0,128,128);let b=new jt(A);b.colorSpace=Mt;let M=r(R=>{let N=R.createRadialGradient(128,128,1,128,128,124);N.addColorStop(0,"rgba(239,149,55,.52)"),N.addColorStop(.45,"rgba(210,123,59,.20)"),N.addColorStop(1,"rgba(254,165,76,0)"),R.fillStyle=N,R.fillRect(0,0,256,256)}),L=new Pn({map:M,transparent:!0,opacity:.73,depthWrite:!1,blending:Mi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function G(R,N,V){h(R,.095,N,.15,.23,.26,l.metal),h(R,.44,N,.1,.138,.56,l.metal),h(R,1.66,N,.045,.086,2.02,l.metal),h(R,2.66,N,.105,.055,.12,l.metal),h(R,2.82,N,.205,.135,.17,l.metal);let Y=new It({color:"#ffde9e",emissive:"#ffb357",emissiveIntensity:1.75,roughness:.6});h(R,3.07,N,.19,.12,.43,Y,4),h(R,3.34,N,.025,.23,.18,l.metal,4),p(R,3.47,N,.048,.095,.047,l.metal);for(let oe of[-1,1])for(let Z of[-1,1])v(R+oe*.115,3.08,N+Z*.115,.027,.47,.027,l.metal,0,0,oe*.14);let z=new No(new Hr({map:b,color:"#ffca81",transparent:!0,opacity:.63,depthWrite:!1,blending:Mi}));z.position.set(R,3.08,N),z.scale.setScalar(V?2.45:1.85),t.add(z);let q=new Ke(new At(V?5.8:4.8,4.2),L);if(q.position.set(R-.5,.015,N),q.rotation.x=-Math.PI/2,t.add(q),V){let oe=new ai("#ffbb78",18,6,2);oe.position.set(R-.58,3.12,N+.47),t.add(oe)}if(V){let oe=new ri(.24,.064,7,19);g(oe,l.spruce,R-.053,2.11,N+.095);for(let Z=0;Z<28;Z++){let ue=Z*2.399,be=.22+s()*.04;p(R+Math.cos(ue)*be-.033,2.11+Math.sin(ue)*be,N+.14,.033,.024,.027,Z%3?l.spruce:l.berry,6)}v(R-.046,1.955,N+.17,.17,.095,.055,l.berry,0,0,.36),v(R+.047,1.955,N+.17,.17,.095,.055,l.berry,0,0,-.36)}}for(let{s:R,z:N}of x)G((R<0?-8.05:6.75)+R*4.4,N+.54,!1);G(3.43,-.4,!0),G(5.95,9.3,!1),G(-6.55,20.2,!1),G(5.93,31.2,!1),G(-5.34,-10.65,!1),G(1.54,-20.4,!1),G(-5.25,-29.4,!1);for(let R=-7;R>-36;R-=9)for(let N=0;N<3;N++){let V=(N%2?5.84:-6.8)+(s()-.5)*.2,Y=.29+s()*.19,z=R+N*.51,q=.65+s()*.5;h(V,.22,z,.21,.17,.4,l.brick[1],8);for(let oe=0;oe<3;oe++){let Z=.29-oe*.065;g(new ii(Z,q*.62,8),oe===2?l.frost:l.spruce,V,Y+.31+oe*q*.23,z)}}let W=[-7.64,-5.62,-.91,6.58];for(let R=0;R<205;R++){let N=s()*64-32,V=W[R%4]+(s()-.5)*.37;p(V,.014,N,.13+s()*.21,.014+s()*.035,.085+s()*.36,l.snow,7)}for(let[R,N]of m){let V=us(N);if(V){let Y=new Ke(V,R);Y.receiveShadow=[l.road,l.walkway].includes(R),t.add(Y)}N.forEach(Y=>Y.dispose())}return t}var Pc=[[.470703,.97434],[.477783,.975073],[.512939,.958944],[.524658,.945748],[.539795,.912023],[.554443,.90176],[.567139,.887097],[.573242,.871701],[.578125,.845308],[.584717,.824047],[.61792,.835777],[.629639,.835777],[.639404,.829912],[.659424,.796188],[.673096,.78739],[.680908,.777126],[.692383,.748534],[.702393,.711144],[.707764,.702346],[.736084,.715543],[.751221,.714076],[.764404,.702346],[.795166,.71261],[.814697,.708211],[.829834,.690616],[.841309,.664956],[.844238,.648827],[.844238,.6239],[.842773,.61217],[.837891,.597507],[.842529,.583578],[.862061,.595308],[.876709,.596774],[.892334,.58651],[.905518,.570381],[.933838,.561584],[.949951,.543988],[.958008,.524194],[.961426,.505132],[.962402,.481672],[.960449,.459677],[.958252,.454545],[.953857,.454545],[.949951,.461877],[.945312,.447947],[.945312,.235337],[.942627,.231672],[.922607,.231672],[.914795,.225806],[.886963,.181818],[.865967,.168622],[.851318,.130499],[.830811,.108504],[.80249,.108504],[.787354,.118768],[.763916,.146628],[.759033,.131965],[.756592,.131965],[.751221,.148094],[.746582,.134164],[.746582,.118035],[.744141,.098974],[.738525,.08651],[.733154,.083578],[.725098,.093109],[.723633,.116569],[.726807,.1261],[.732666,.120235],[.737305,.134164],[.736328,.141496],[.725342,.170088],[.712158,.187683],[.700928,.195015],[.685303,.193548],[.680664,.176686],[.688477,.128299],[.688477,.107771],[.682373,.090909],[.669678,.082111],[.656494,.085044],[.642334,.102639],[.63916,.115103],[.63623,.157625],[.631104,.171554],[.616455,.152493],[.607422,.1239],[.608398,.119501],[.604492,.107771],[.605469,.104839],[.602783,.107038],[.596436,.08651],[.591553,.096774],[.588623,.087977],[.58667,.092375],[.583252,.087977],[.579346,.092375],[.574707,.078446],[.576172,.074047],[.576172,.06085],[.57251,.049853],[.570557,.052786],[.569092,.048387],[.564697,.058651],[.562256,.05132],[.552979,.076246],[.550537,.070381],[.543701,.082111],[.538574,.066716],[.54126,.046921],[.529053,.057185],[.518799,.021994],[.51123,.079912],[.506592,.093842],[.486572,.093842],[.481934,.079912],[.473877,.020528],[.464111,.055718],[.451904,.048387],[.455078,.066716],[.450439,.080645],[.44458,.070381],[.441162,.073314],[.438721,.065982],[.436768,.068915],[.43335,.058651],[.431885,.061584],[.427002,.049853],[.424072,.058651],[.419678,.048387],[.410645,.069648],[.413086,.079912],[.408447,.093842],[.401611,.083578],[.395752,.101173],[.388916,.08651],[.380127,.11437],[.376953,.116569],[.379395,.1239],[.376465,.132698],[.377441,.141496],[.372314,.156891],[.361084,.171554],[.356445,.157625],[.354004,.120968],[.350342,.104106],[.334229,.085044],[.318604,.083578],[.305908,.096774],[.302734,.115103],[.303223,.125367],[.313477,.179619],[.307861,.195015],[.299072,.195015],[.286377,.187683],[.272217,.168622],[.262207,.141496],[.26123,.137097],[.265869,.123167],[.27124,.1261],[.272949,.122434],[.273926,.103372],[.27124,.089443],[.261963,.085044],[.254395,.097507],[.251953,.11217],[.251465,.131232],[.246826,.145161],[.23999,.127566],[.232666,.146628],[.212646,.121701],[.193604,.108504],[.164795,.108504],[.151611,.120235],[.144287,.131965],[.129639,.170088],[.108154,.186217],[.084717,.22434],[.075928,.231672],[.055908,.231672],[.054688,.235337],[.055176,.449413],[.050537,.463343],[.046631,.456012],[.041748,.456012],[.039551,.461144],[.038086,.480205],[.038574,.497801],[.041992,.516862],[.052979,.542522],[.07251,.565982],[.102783,.577713],[.12085,.59824],[.128662,.602639],[.138428,.602639],[.155518,.589443],[.160156,.603372],[.154297,.622434],[.154297,.660557],[.1604,.686217],[.174561,.708211],[.185791,.714076],[.201904,.709677],[.220459,.714076],[.23999,.70088],[.253662,.714076],[.262451,.715543],[.281982,.703812],[.291504,.72654],[.298584,.756598],[.30835,.77566],[.320557,.791789],[.338623,.803519],[.356201,.834311],[.366455,.841642],[.382568,.844575],[.392822,.83871],[.403076,.819648],[.408691,.83651],[.411621,.854106],[.424805,.88783],[.431152,.915689],[.439209,.938416],[.452393,.960411]];function kp(n,e=i=>i,{standalone:t=!1}={}){let i=new ut;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,n.add(i);let s=34145,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function o(j,S=1,B=1){let k=new _i().load(e(j));return k.colorSpace=Mt,k.wrapS=k.wrapT=ti,k.repeat.set(S,B),k.anisotropy=4,k}let a=(j,S={})=>new It({color:j,roughness:.78,...S}),c=hs(e),l=c("legno",1.25,1.2),u=c("mattone",1.55,1.28),d=a("#b68f7f",{...u}),m=a("#633a39",{...l}),f=a("#728679",{...l}),g=a("#222333"),v=a("#cda26a",{metalness:.4,roughness:.43}),p=a("#bccddd",c("neve",1.75,1.75)),h=a("#b3aa9b",{...c("pietra",1.3,1.1),bumpScale:.029}),_=a("#264c48"),y=a("#9e3341"),x=a("#cda25b"),P=a("#f1d7ab"),A=a("#3c5371"),F=a("#ffce80",{emissive:"#ffb45c",emissiveIntensity:.85}),I=a("#472d27",{...l}),b=a("#294e3d"),M=a("#a5493c",{...l,roughness:.43,emissive:"#5c251d",emissiveIntensity:.31}),L=a("#823528",{...l}),G=a("#935a29",{...l,metalness:.21,roughness:.48}),W=a("#901c24",{side:Nt}),R=a("#ffce88",{emissive:"#ffc779",emissiveIntensity:1.75,side:Nt}),N=new Map,V=new Rt;function Y(j,S,B=0,k=0,K=0,E=0,J=0,X=0){if(!S)throw new Error("Facciata senza materiale: "+j.type);V.position.set(B,k,K),V.rotation.set(E,J,X),V.updateMatrix();let ee=j.index?j.toNonIndexed():j.clone();ee.applyMatrix4(V.matrix),N.has(S)||N.set(S,[]),N.get(S).push(ee)}let z=(j,S,B,k,K,E,J,X=0,ee=0,ce=0)=>Y(new Pt(k,K,E),J,j,S,B,X,ee,ce),q=(j,S,B,k,K,E,J=10,X=0,ee=0)=>Y(new Vt(k*.87,k,K,J),E,j,S,B,X,0,ee),oe=(j,S,B,k,K,E,J)=>{let X=new sn(1,10,7);X.scale(k,K,E),Y(X,J,j,S,B)},Z=(j,S,B)=>Y(new os(new kn(j.map(k=>new D(...k))),Math.max(7,j.length*3),S,6),B);if(t?(z(0,1.98,-2.16,7.2,3.98,4.32,L),z(0,.27,-2.15,7.25,.55,4.34,d),z(0,2.7,.025,7.22,.13,.16,_),z(0,3.89,.025,7.34,.16,.27,_)):(z(0,2.4,-1.23,7.56,4.81,2.46,d),z(0,2.64,.035,7.64,.2,.25,_),z(0,4.69,.035,7.78,.23,.39,h)),t||z(.51,5.02,-1.28,7.32,.42,2.66,g,.07,0,.032),!t)for(let j of[-2.9,2.65])z(j,5.27,-1.5,.68,.94,.71,d),z(j,5.79,-1.5,.79,.11,.8,h),z(j+.12,5.95,-1.51,.19,.28,.18,m);if(!t)for(let j of[-2.24,2.24]){let S=j<0;z(j,1.46,.06,2.91,2.04,.58,f),z(j,1.47,.365,2.69,1.78,.029,S?_:m),z(j,2.29,.5,2.88,.113,.47,v),z(j,.58,.52,2.92,.17,.48,f),S||z(j,1.4,.54,2.74,.092,.4,I),z(j,.61,.57,2.73,.091,.47,I);for(let B of[.7,.71])for(let k of[-1.34,1.34])z(j+k,1.48,B,.087,1.8,.032,f);if(z(j,2.34,.73,2.78,.094,.052,v),z(j,.63,.73,2.78,.087,.052,v),!S)for(let B of[.83,1.58])for(let k=0;k<5;k++){let K=j-1.1+k*.52;(k+(B>1?1:0))%3===0?(z(K,B+.1,.6,.25,.24,.21,k%2?y:_),z(K,B+.1,.715,.034,.24,.017,x),z(K,B+.1,.716,.254,.029,.016,x)):(k+(B>1?1:0))%3===1?(q(K,B+.034,.6,.14,.08,A),oe(K,B+.18,.6,.09,.16,.069,P),oe(K+.01,B+.35,.62,.076,.087,.072,P),oe(K+.01,B+.41,.62,.1,.04,.082,y),oe(K-.11,B+.21,.58,.045,.089,.056,y),oe(K+.1,B+.21,.59,.041,.086,.055,y)):(z(K,B+.052,.6,.34,.087,.17,y),q(K-.1,B+.03,.715,.063,.029,g,13,Math.PI/2),q(K+.11,B+.03,.715,.063,.029,g,13,Math.PI/2),q(K+.06,B+.125,.6,.084,.33,_,13,0,Math.PI/2),q(K+.137,B+.209,.6,.036,.105,x),z(K-.098,B+.172,.6,.129,.15,.15,A))}for(let B of[2.41,.57])z(j,B,.7,2.94,.054,.44,p);for(let B=0;B<3;B++){let k=j-1.14+B*1.14;z(k,4.08,.046,.68,.83,.19,_),z(k,4.08,.15,.54,.7,.02,F),z(k,4.08,.17,.047,.72,.03,g),z(k,4.06,.17,.56,.052,.03,g),z(k,3.65,.18,.78,.07,.29,h)}z(j,.29,.46,2.9,.43,.2,_);for(let B of[-.91,0,.91])z(j+B,.291,.573,.8,.33,.052,m),z(j+B,.291,.606,.7,.26,.025,L);if(!S){for(let k of[1.15,1.74])z(j,k,.833,2.73,.025,.034,_);for(let k of[-.54,.54])z(j+k,1.47,.833,.024,1.79,.035,_);let B=a("#e8b26a",{transparent:!0,opacity:.08,metalness:.34,depthWrite:!1,roughness:.26});z(j,1.49,.847,2.67,1.7,.015,B)}}z(0,1.27,.2,1.42,2.52,.4,g),z(0,1.2,.377,1.214,2.34,.056,M);function ue(j,S,B,k){let K=new Xt;return K.moveTo(-j,S),K.lineTo(j,S),K.lineTo(j,B),K.quadraticCurveTo(0,B+k*2,-j,B),K.closePath(),K}Y(new si(ue(.601,.14,2.12,.28),20),M,0,0,.423),Y(new si(ue(.483,1.12,2.008,.24),20),F,0,0,.434);let be=[];for(let j of[-1,1])z(j*.681,1.28,.42,.125,2.46,.375,_),z(j*.61,1.3,.53,.035,2.36,.063,v),z(j*.325,.549,.459,.386,.74,.065,L),z(j*.325,.549,.496,.3,.64,.029,M),z(j*.159,1.626,.448,.038,1.01,.04,M),z(j*.533,.4,.581,.13,.28,.09,_);for(let j of[1.32,1.76,1.994])z(0,j,.452,.985,.034,.041,M);for(let j=0;j<=20;j++){let S=j/20,B=.615*(1-2*S);be.push([B,2.109+.294*(1-(B/.615)**2),.55])}Z(be,.053,M),Z(be.map(([j,S,B])=>[j*.99,S-.043,B+.031]),.013,v),oe(.487,.96,.53,.052,.054,.041,v),oe(.487,.963,.593,.033,.036,.034,v);for(let j=0;j<3;j++)z(0,.044+j*.052,.99-j*.137,1.53,.078,.28,h),z(0,.083+j*.052,.99-j*.137,1.58,.013,.283,p);if(!t){let S=1.25876953125,B=new Xt;Pc.forEach(([E,J],X)=>{let ee=(E-.5)*3.78,ce=(J-.5)*S;X?B.lineTo(ee,ce):B.moveTo(ee,ce)}),B.closePath();let k=new cn(B,{depth:.116,steps:1,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1});Y(k,G,0,3.1,.925);let K=o("insegna-santa-hd.webp");K.wrapS=K.wrapT=Ci,Y(new At(3.78,S),a("#fff8eb",{map:K,emissiveMap:K,emissive:"#ffe9cb",emissiveIntensity:.42,alphaTest:.16}),0,3.1,1.061);for(let E of[-1.12,1.12])z(E,3.14,.47,.19,.33,.86,g)}if(!t)for(let j of[-2.46,2.46]){z(j,2.59,.6,2.53,.055,.79,L,-.51),z(j,2.616,.597,2.53+.018,.025,.79,p,-.51);for(let k=0;k<10;k++){let K=j+2.53*(k/9-.5);z(K,2.605,.604,.019,.027,.79,m,-.51),oe(K,2.481,.931,.141,.064,.021,L),oe(K,2.507,.928,.093+.06*r(),.019+.019*r(),.042,p)}}let te=[],$=[],ne=new Ze,ie=new D,Te=new D,Re=new D;function we(j,S,B,k=.15){for(let E=0;E<21;E++){let J=2.399963*E+r(),X=(.3+r()*.8)*k,ee=(r()-.55)*k*.7;ie.set(j+Math.cos(J)*X*.28,S+ee*.2,B+Math.sin(J)*X*.28),Te.set(j+Math.cos(J)*X,S+ee,B+Math.sin(J)*X),Re.set(ie.x+.014*Math.sin(J),ie.y-.02,ie.z-.014*Math.cos(J)),te.push(...ie,...Te,...Re),ne.setHSL(.229+r()*.077,.25+r()*.26,.16+r()*.16),$.push(ne.r,ne.g,ne.b,ne.r*.8,ne.g*.8,ne.b*.8,ne.r*.68,ne.g*.68,ne.b*.68)}}let Fe=[];function he(j,S,B,k=.026){oe(j,S,B,k,k*1.14,k,F),Fe.push([j,S,B,k])}if(!t)for(let j of[-2.47,2.47])for(let S=0;S<30;S++){let B=j+(S/29-.5)*2.59,k=2.422-.08*Math.sin(S/29*Math.PI);we(B,k,.864+.04*r(),.134),S%3===0&&he(B,k-(S%2?.048:.015),.944),S%7===1&&oe(B,k+.042,.857,.051,.03,.047,p)}for(let j of[-.708,.708])for(let S=0;S<16;S++){let B=.83+S*.09;we(j,B,.668,.092),S%4===0&&he(j,B,.773,.021)}for(let j=0;j<38;j++){let S=j/38*Math.PI*2,B=.299*Math.cos(S),k=1.71+.339*Math.sin(S);we(B,k,.527+.029*r(),.124),j%3===0&&oe(B,k,.627,.027,.025,.023,y),j%7===0&&oe(B,k+.045,.583,.049,.018,.042,p)}for(let j of[-1,1]){let S=new Xt;S.moveTo(0,0),S.bezierCurveTo(j*.082,.075,j*.19,.09,j*.169,-.002),S.bezierCurveTo(j*.141,-.087,j*.055,-.046,0,0),S.closePath();let B=new Xt;B.moveTo(0,0),B.lineTo(j*.11,-.198),B.lineTo(j*.138,-.171),B.lineTo(j*.187,-.215),B.lineTo(j*.068,.01),B.closePath(),Y(new cn(S,{depth:.027,bevelEnabled:!0,bevelSize:.007,bevelThickness:.007,bevelSegments:1}),W,0,1.82,.655),Y(new si(B),W,0,1.817,.668)}oe(0,1.82,.695,.051,.047,.034,W);let ve=new St;ve.setAttribute("position",new et(te,3)),ve.setAttribute("color",new et($,3)),ve.computeVertexNormals(),i.add(new Ke(ve,a("#ffffff",{vertexColors:!0,side:Nt})));let O=[];for(let j of[-.778,.778]){z(j,2.48,.57,.13,.24,.065,g),Z([[j,2.49,.62],[j,2.54,.706],[j,2.49,.81],[j,2.43,.83]],.014,g),q(j,2.42,.81,.185,.1,g,4,0,Math.PI*.015),oe(j,2.478,.81,.083,.045,.086,p),q(j,2.448,.81,.13,.082,p,4);let k=new Ke(new Vt(.128,.087,.234,4,1,!0,Math.PI/4),R);k.position.set(j,2.11+.15,.81),t&&(k.userData.noShadow=!0),i.add(k),q(j,2.11+.024,.81,.112,.06,g,4),oe(j,2.11-.025,.81,.038,.045,.036,g);for(let K of[-1,1])for(let E of[-1,1])Z([[j+K*.065,2.11+.039,.81+E*.067],[j+K*.093,2.11+.271,.81+E*.093]],.01,g),Z([[j+K*.066,2.11+.085,.81+E*.067],[j-K*.092,2.11+.234,.81+E*.093]],.005,g);if(t)O.push(["porta "+(j<0?"sinistra":"destra"),[j,2.11+.15,.81],[0,0,1],!0]);else{let K=new ai("#ffad65",2.1,3.05,1.8);K.position.set(j,2.11+.15,1.01),i.add(K)}Fe.push([j,2.11+.16,.81,t?.044:.076])}if(!t)for(let j of[-3.3,3.3]){q(j,.185,.89,.24,.33,h,13),q(j,.346,.89,.252,.035,m,13);for(let S=0;S<6;S++){let B=.397-S*.051,k=.51+S*.144;Y(new ii(B,.42,12),b,j,k,.91,0,S*.34),Y(new ii(B*.83,.192,12),p,j,k+.095,.908,0,S*.34+.19)}for(let S=0;S<12;S++){let B=S*2.39,k=.319-S*.019,K=.57+S*.056,E=j+Math.sin(B)*k,J=.92+Math.cos(B)*k;S%3===0?oe(E,K,J,.032,.03,.033,y):he(E,K,J,.019)}}let ze=new ut;ze.position.set(-2.24,1.49,t?1.043:.75),i.add(ze);let xe=new ut;xe.position.set(2.24,1.41,.816),i.add(xe);let Le=a("#33493c",{roughness:.92,emissive:"#233e35",emissiveIntensity:.75});if(t||z(-2.24,1.49,.719,2.67,1.74,.022,Le),t||z(-1.04,.008,1.13,.72,.061,.74,h),!t){let j=new ai("#ffc38a",10.7,7.3,1.84);j.position.set(-.45,2,1.34),i.add(j)}let me=new Pn({color:"#fff0af",transparent:!0,opacity:.38,depthWrite:!1,blending:Mi}),Ge=document.createElement("canvas");Ge.width=Ge.height=64;let Pe=Ge.getContext("2d"),U=Pe.createRadialGradient(32,32,1,32,32,31);U.addColorStop(0,"#fff5babb"),U.addColorStop(.24,"#edc4865a"),U.addColorStop(1,"#edc48600"),Pe.fillStyle=U,Pe.fillRect(0,0,64,64);let T=new jt(Ge);T.colorSpace=Mt,me.map=T;let re=new er().copy(new At(1,1)),de=[],ge=[],fe=[];for(let[j,S,B,k]of Fe)de.push(j,S,B+.014),ge.push(k*7.9),fe.push(k>.06?.72:.51);re.instanceCount=Fe.length,re.setAttribute("lampOrigin",new In(new Float32Array(de),3)),re.setAttribute("lampScale",new In(new Float32Array(ge),1)),re.setAttribute("lampAlpha",new In(new Float32Array(fe),1));let He=new Ke(re,new Jt({uniforms:{tGlow:{value:T},color:{value:new Ze("#ffca77")}},vertexShader:`attribute vec3 lampOrigin;attribute float lampScale,lampAlpha;varying vec2 vUv;varying float vA;
    void main(){vUv=uv;vA=lampAlpha;vec4 p=modelViewMatrix*vec4(lampOrigin,1.);p.xy+=position.xy*lampScale;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform sampler2D tGlow;uniform vec3 color;varying vec2 vUv;varying float vA;
    void main(){float a=texture2D(tGlow,vUv).a;gl_FragColor=vec4(color,a*vA);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,blending:Mi}));He.frustumCulled=!1,i.add(He);let Ee=new Ke(new At(7.5,4.2),me);Ee.position.set(-.3,.018,2.02),Ee.rotation.x=-Math.PI*.5,t||i.add(Ee);let De=new ut;De.position.set(2.42,.876,.74),i.add(De);function nt(j,S,B,k,K){let E=new Ke(j,S);return E.position.set(B,k,K),De.add(E),E}nt(new Pt(.37,.067,.19),y,0,0,0),nt(new Pt(.15,.16,.17),_,-.074,.095,0),nt(new Pt(.079,.065,.016),P,-.069,.124,.091);let Me=nt(new Vt(.062,.062,.27,12),x,.055,.077,0);Me.rotation.z=Math.PI*.5,nt(new Vt(.029,.025,.085,10),g,.153,.159,0);let Ve=[];for(let j of[-.11,.105]){let S=nt(new Vt(.06,.06,.044,12),g,j,-.023,.102);S.rotation.x=Math.PI*.5,Ve.push(S)}t&&(De.visible=!1);function Qe(j){De.position.x=2.3+Math.sin(j*.00105)*.58;for(let S of Ve)S.rotation.y=j*.018}for(let[j,S]of N){let B=us(S);if(B){let k=new Ke(B,j);k.receiveShadow=j.transparent!==!0,k.castShadow=[m,M,L,_,h,G,g].includes(j),i.add(k)}S.forEach(k=>k.dispose())}return{root:i,glass:ze,rightGlass:xe,animate:Qe,porchFixtures:O,door:new D(0,1.43,.67),toy:new D(2.17,1.45,.78)}}function M_(n,e,t,i,s=4){let r=e*t,o=Math.min(s,r<=95e4?4:r<=22e5?2:0);if(o<2)return 0;try{let a=n.getInternalformatParameter(n.RENDERBUFFER,i,n.SAMPLES),c=n.getInternalformatParameter(n.RENDERBUFFER,n.DEPTH_COMPONENT24,n.SAMPLES);return[4,2].find(l=>l<=o&&a.includes(l)&&c.includes(l))??0}catch{return 0}}function Vp(n,e,{quietHorizon:t=!1,edgeSmoothing:i=!0,sampleBudget:s=4,compact:r=!1}={}){let o=null,a=0,c=new Zs,l=new Qs(-1,1,1,-1,0,1),u=new Jt({defines:r?{OPTICAL_TAPS:6,MIST_TAPS:4}:{OPTICAL_TAPS:9,MIST_TAPS:7},depthTest:!1,depthWrite:!1,uniforms:{radiance:{value:null},depthTex:{value:null},pixel:{value:new _e},opticalPixel:{value:new _e},focus:{value:6},near:{value:e.near},far:{value:e.far},intensity:{value:1},invProj:{value:new bt},camWorld:{value:new bt},fogAnchor:{value:new D},fogColor:{value:new Ze("#4c6177")},clock:{value:0},edgeAA:{value:0},quietHorizon:{value:t?1:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
   vec3 atmosphere=fogColor;
   if(raw<.999999){
     vec4 w=invProj*vec4(v*2.-1.,raw*2.-1.,1.);
     vec3 world=(camWorld*vec4(w.xyz/w.w,1.)).xyz;
     fog=hazeAt(world,d);
     if(quietHorizon>.5){
       float radius=length(world.xz);
       float distant=smoothstep(14.,42.,radius);
       float relief=smoothstep(.15,7.8,world.y);
       float outerFog=mix(.88,.16,relief);
       atmosphere=mix(fogColor,vec3(.026,.043,.075),distant*.88);
       fog=mix(fog,outerFog,distant);
       fog*=1.-smoothstep(84.,105.,length(world));
     }
   }
   // Keep the approved optical kernel and motion; use a tighter focus band
   // so nearby differences in depth become visible sooner.
   float coc=cocAt(d)*intensity;
   vec3 col=texture2D(radiance,v).rgb;
   if(edgeAA>.5&&coc<.25&&fog<.60)col=mix(col,smoothEdge(v,col),1.-smoothstep(.09,.25,coc));
   if(coc>.046){
    vec3 sum=col;float w=1.0;float r= .57+coc*6.9;
    if(quietHorizon>.5)r*=1.-.33*smoothstep(20.,34.,d)*smoothstep(6.,12.,focus);
    for(int j=0;j<OPTICAL_TAPS;j++){float k=float(j)+.5;float t=k*2.399963;vec2 p=v+vec2(cos(t),sin(t))*sqrt(k/float(OPTICAL_TAPS))*opticalPixel*r;
    float dz=zAt(p);float pc=cocAt(dz);
    float depthWeight=exp(-abs(dz-d)*.09);
    if(quietHorizon>.5)depthWeight=mix(depthWeight,.78,smoothstep(25.,45.,min(d,dz)));
    float ok=smoothstep(.035,.18,pc)*depthWeight;sum+=texture2D(radiance,p).rgb*ok;w+=ok;}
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
   if(raw<.999999) col=mix(col,atmosphere,fog);
   else if(quietHorizon>.5){
     vec4 farRay=invProj*vec4(v*2.-1.,1.,1.);
     vec3 shaft=normalize((camWorld*vec4(normalize(farRay.xyz/farRay.w),0.)).xyz);
     col=mix(fogColor,col,smoothstep(0.,.44,max(0.,shaft.y)));
   }else col=mix(col,fogColor,.32);
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`});c.add(new Ke(new At(2,2),u));let d=new _e;return{resize(m=1){n.getDrawingBufferSize(d);let f=Math.round(d.x),g=Math.round(d.y);if(!f||!g||(u.uniforms.opticalPixel.value.set(m/f,m/g),o&&o.width===f&&o.height===g))return;o&&o.dispose();let v=n.extensions.has("EXT_color_buffer_float"),p=n.getContext();a=i?M_(p,f,g,v?p.RGBA16F:p.RGBA8,s):0,u.uniforms.edgeAA.value=i&&a===0?1:0,o=new ni(f,g,{type:v?Ui:Vn,samples:a,resolveDepthBuffer:!0,depthBuffer:!0,stencilBuffer:!1,minFilter:xn,magFilter:xn}),o.depthTexture=new Js(f,g,Di),u.uniforms.radiance.value=o.texture,u.uniforms.depthTex.value=o.depthTexture,u.uniforms.pixel.value.set(1/f,1/g)},draw(m,f,g=1,v,p=0){if(!o||g===0){n.render(m,e);return}u.uniforms.focus.value=f,u.uniforms.intensity.value=g,u.uniforms.invProj.value.copy(e.projectionMatrixInverse),u.uniforms.camWorld.value.copy(e.matrixWorld),v&&u.uniforms.fogAnchor.value.copy(v),u.uniforms.clock.value=p,n.setRenderTarget(o),n.render(m,e),n.setRenderTarget(null);let h={triangles:n.info.render.triangles,calls:n.info.render.calls,renderPixels:o.width*o.height,antialias:i?a?"MSAA "+a+"\xD7":"FXAA":"no"};return n.render(c,l),h}}}function Ic(n,e){let t=Math.min(1152/n,384/e);return[Math.max(1,Math.round(n*t)),Math.max(1,Math.round(e*t))]}function Lc(n,e,t,i,s,r){let o=l=>"bold "+l+'px Georgia, "Times New Roman", serif';n.font=o(s);let a=n.measureText(e).width||1,c=Math.min(s,Math.floor(s*r/a));return c!==s&&(n.font=o(Math.max(1,c))),n.fillText(e,t,i),c}var b_="#d9ad66";function hr(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.lineTo(e+i-r,t),n.quadraticCurveTo(e+i,t,e+i,t+r),n.lineTo(e+i,t+s-r),n.quadraticCurveTo(e+i,t+s,e+i-r,t+s),n.lineTo(e+r,t+s),n.quadraticCurveTo(e,t+s,e,t+s-r),n.lineTo(e,t+r),n.quadraticCurveTo(e,t,e+r,t),n.closePath()}function Gp(n,e,t,i){n.save(),n.translate(e,t),n.beginPath(),n.moveTo(0,-i),n.lineTo(i*.18,-i*.22),n.lineTo(i*.7,0),n.lineTo(i*.18,i*.22),n.lineTo(0,i),n.lineTo(-i*.18,i*.22),n.lineTo(-i*.7,0),n.lineTo(-i*.18,-i*.22),n.closePath(),n.fillStyle=b_,n.fill(),n.restore()}function Dc(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i,s),n.strokeStyle="#a78049",n.lineWidth=1.5,n.beginPath(),n.moveTo(-2,3),n.quadraticCurveTo(13,-6,38,10),n.stroke();for(let r=0;r<5;r++){let o=r*6.4,a=r*1.35-2;for(let c of[-1,1])n.save(),n.translate(o,a),n.rotate(c*(.55+r*.055)),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(4,-5,9,-3),n.lineTo(15,-3),n.quadraticCurveTo(12,1,16,2),n.lineTo(13,5),n.quadraticCurveTo(9,8,0,0),n.fillStyle=(r+c)%2?"#4c7350":"#35583e",n.fill(),n.strokeStyle="#8c9b60",n.lineWidth=.48,n.beginPath(),n.moveTo(1,1),n.lineTo(13,3),n.stroke(),n.restore()}for(let[r,o,a]of[[5,1,4],[12,3,3.8],[8,7,3.7]])n.fillStyle="#ab3939",n.beginPath(),n.arc(r,o,a,0,2*Math.PI),n.fill(),n.fillStyle="#e99c76",n.beginPath(),n.arc(r-1,o-1,1.08,0,2*Math.PI),n.fill();n.restore()}function Gh(n,e,t){n.save(),n.scale(e/704,t/456),hr(n,12,9,680,438,20),n.lineWidth=4,n.strokeStyle="#694737",n.stroke(),hr(n,16,13,672,430,15),n.lineWidth=1.6,n.strokeStyle="#c3975c",n.stroke(),hr(n,22,18,660,420,12),n.lineWidth=.9,n.strokeStyle="#906943a8",n.stroke(),n.restore()}function Hp(n,e,t){n.save(),hr(n,10,7,e-20,t-14,22),n.clip();let i=n.createRadialGradient(e*.5,t*.3,22,e*.5,t*.47,e*.68);i.addColorStop(0,"#274637"),i.addColorStop(.58,"#1c3229"),i.addColorStop(1,"#111f1b"),n.fillStyle=i,n.fillRect(0,0,e,t);let s=90319,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<1100;o++){let a=r()*e,c=r()*t;n.fillStyle=o%2?"rgba(234,216,169,.035)":"rgba(5,13,9,.092)",n.fillRect(a,c,1+r()*2,1+r()*10)}for(let o=1;o<13;o++){let a=17+(e-34)*o/13;n.fillStyle="rgba(6,23,17,.16)",n.fillRect(a,8,1,t-16),n.fillStyle="rgba(121,155,122,.048)",n.fillRect(a+1.5,8,1,t-16)}n.restore(),Gh(n,e,t),Dc(n,26,32,1,1),Dc(n,e-26,32,-1,1),Dc(n,26,t-31,1,-1),Dc(n,e-26,t-31,-1,-1);for(let o of[32,e-32])for(let a of[106,151,241,316,394])Gp(n,o,a,3.8);n.strokeStyle="#d5ad706f",n.lineWidth=1.2;for(let o of[-1,1])n.beginPath(),n.moveTo(e/2+o*15,76),n.lineTo(e/2+o*208,76),n.stroke();Gp(n,e/2,76,6.6),n.font="600 13px Georgia",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#e4c695",n.fillText("S A N T A  C L A U S  T O Y S",e/2,20)}function Wp(n,e){for(let t of[-1,1]){n.save(),n.translate(t===1?73:e-73,74),n.scale(t,1);for(let[i,s]of[[-.4,1],[-.12,.92],[.2,.84],[1.8,.7],[1.52,.68]]){n.save(),n.rotate(i),n.scale(s,s),n.strokeStyle="#286836",n.lineWidth=3,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(43,-11,123,3),n.stroke();for(let r=1;r<=16;r++){let o=r*7,a=-(8*Math.sin(r/16*Math.PI));for(let c of[-1,1])n.strokeStyle=r%3?"#237039":"#30613a",n.lineWidth=r%3?2.5:3.7,n.beginPath(),n.moveTo(o,a),n.quadraticCurveTo(o+7,a+c*9,o+16,a+c*(15-Math.abs(r-8)*.67)),n.stroke()}for(let[r,o,a]of[[48,-7,4.2],[58,1,3.8],[72,-4,4.2],[90,5,3.4]])n.fillStyle="#d11423",n.beginPath(),n.arc(r,o,a,0,7),n.fill();n.restore()}n.strokeStyle="#ed1824",n.lineWidth=5.5,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-3,-8,-25,-49,-8,-46),n.bezierCurveTo(12,-44,10,-22,0,0),n.bezierCurveTo(-31,-22,-55,-11,-49,2),n.bezierCurveTo(-43,19,-23,14,0,0),n.bezierCurveTo(31,-22,41,20,90,8),n.moveTo(0,0),n.bezierCurveTo(-18,37,6,47,-10,79),n.bezierCurveTo(-16,96,-18,108,-8,120),n.stroke(),n.restore()}}var Gn=n=>document.getElementById(n),Mn=1584,Si=1110,Nc=2.45,Wh=Nc*Si/Mn,Fc="#f0d1a0",S_=new Set(["parent-back","parent-demo-action","parent-demo-day"]),Xp={"replay-story":1284,sound:1382,"parent-back":1480},Uc=new Set(["Viola","Roby"]),T_=[["Viola",320,467,392,220,"Viola"],["Roby",774,467,392,220,"Roby"],["actions",276,802,391,140,"Buone azioni"],["letter",792,802,545,140,"La mia letterina"],["gifts",1308,802,390,140,"Pacchi"],["start",431,1024,700,91,"Cartolina di Babbo Natale"],["adult",1034,1024,392,91,"Area Genitori"],["replay-story",1330,1024,88,88,""],["sound",1452,1024,88,88,""],["parent-back",1480,1018,88,88,""],["parent-demo-action",565,929,163,50,"+1 azione"],["parent-demo-day",1030,929,242,50,"Simula il 25/12"]];function qp(n,e,t){let i=t/2,s=Math.max(0,(e-t)/2);return n.absarc(s,0,i,-Math.PI/2,Math.PI/2,!1),n.absarc(-s,0,i,Math.PI/2,Math.PI*1.5,!1),n.closePath(),n}function Yp(n,e,t=0){let i=qp(new Xt,n,e);return t>0&&i.holes.push(qp(new $s,n-t*2,e-t*2)),i}var Hh=(n,e)=>[(n/Mn-.5)*Nc,(.5-e/Si)*Wh];function Zp(n,e,t){return new cn(n,{depth:e,bevelEnabled:!0,bevelSegments:5,bevelThickness:t,bevelSize:t,curveSegments:26,steps:1})}function Jp(n,e){let t=new It({color:n,roughness:e,emissive:n,emissiveIntensity:.48});return t.customProgramCacheKey=()=>"register-enamel-surface-v1",t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 enamelUV; varying vec2 vEnamel;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEnamel=enamelUV;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vEnamel;`).replace("#include <color_fragment>",`#include <color_fragment>
    vec2 enamelPoint=(vEnamel-vec2(.51,.57))*vec2(1.38,1.08);
    float enamelGloss=1.-smoothstep(.06,.69,length(enamelPoint));
    diffuseColor.rgb=diffuseColor.rgb*(.85+.22*enamelGloss)+vec3(.037,.035,.025)*enamelGloss;`)},t}function w_(n,e,t){let i=n.attributes.position,s=new Float32Array(i.count*2);for(let r=0;r<i.count;r++)s[r*2]=i.getX(r)/e+.5,s[r*2+1]=i.getY(r)/t+.5;return n.setAttribute("enamelUV",new Kt(s,2))}function $p(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new jt(t);return i.colorSpace=Mt,i.anisotropy=6,[t.getContext("2d"),i]}function Kp(n,e=.3){return new It({map:n,transparent:!0,depthWrite:!1,roughness:.8,emissiveMap:n,emissive:"#ffe4b2",emissiveIntensity:e})}function A_(n,e,t,i){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.closePath(),n.fill()}function E_(n,e,t){if(n.lineWidth=28,n.lineCap="round",n.lineJoin="round",n.strokeStyle=Fc,n.fillStyle=Fc,e==="sound"){n.beginPath(),n.moveTo(202,313),n.lineTo(202,186),n.lineTo(322,158),n.lineTo(322,285),n.stroke();for(let[r,o]of[[177,314],[296,287]])n.beginPath(),n.ellipse(r,o,39,26,-.33,0,Math.PI*2),n.fill();t&&(n.strokeStyle="#c08367",n.lineWidth=14,n.beginPath(),n.moveTo(143,373),n.lineTo(367,143),n.stroke())}else e==="replay-story"?(n.beginPath(),n.arc(256,256,82,-Math.PI*.73,Math.PI*.96,!1),n.stroke(),n.beginPath(),n.moveTo(142,140),n.lineTo(145,243),n.lineTo(249,194),n.closePath(),n.fill()):e==="parent-back"?(n.beginPath(),n.moveTo(248,168),n.lineTo(162,168),n.lineTo(162,343),n.lineTo(248,343),n.stroke(),n.beginPath(),n.moveTo(216,256),n.lineTo(354,256),n.moveTo(302,208),n.lineTo(356,256),n.lineTo(302,305),n.stroke()):(n.beginPath(),n.moveTo(219,159),n.lineTo(346,254),n.lineTo(219,349),n.closePath(),n.fill())}function jp(n,{demo:e=!1}={}){let t=new ut;t.name="Comandi della vetrina",t.position.set(-.023,.058,0),n.add(t);let i=Jp("#32674c",.52),s=Jp("#843344",.42),r=new It({color:"#ca9e66",metalness:.4,roughness:.52}),o=r.clone();o.color.set("#e5b983"),o.emissive.set("#ab5b28"),o.emissiveIntensity=.36;let[a,c]=$p(Mn,Si),l=new Ke(new At(Nc,Wh),Kp(c,.65));l.position.z=.036,l.userData.print=!0,t.add(l);let u=new Map,d=null,m=null,f=null;for(let[v,p,h,_,y,x]of T_){let P=_===y,A=new ut,F=new ut,[I,b]=Hh(p,h),M=_*Nc/Mn,L=y*Wh/Si,G=Uc.has(v)?.022:.01;A.position.set(I,b,.045),t.add(A),A.add(F),F.position.z=.031;let W=new Ke(Zp(Yp(M,L,G),.029,.0037),r);W.position.z=.01,A.add(W);let R=M-G*1.95,N=L-G*1.95,V=new Ke(w_(Zp(Yp(R,N),.025,.003),R,N),i);V.userData.command=v,F.add(V);let Y=R*(P?.94:.99),z=N*(P?.94:.91),[q,oe]=$p(...P?[384,384]:Ic(Y,z)),Z=new Ke(new At(Y,z),Kp(oe,.51));Z.position.z=.029,F.add(Z),u.set(v,{button:A,cap:F,top:V,frame:W,ink:q,map:oe,w:_,h:y,title:x,circular:P,x:p,y:h})}function g(){let v=Gn("Viola")?.getAttribute("aria-pressed")==="true"?"Viola":Gn("Roby")?.getAttribute("aria-pressed")==="true"?"Roby":null,p=Math.min(10,Number(Gn("score")?.textContent)||0),h=Gn("count")?.textContent.trim()||"0",_=(Gn("next")?.textContent||"").trim()||(v?"Leggi la posta e porta la tua letterina":"Scegli Viola o Roby"),y=Gn("boardFace")?.dataset.santaNext,x=Gn("boardFace")?.dataset.panel==="parents",P=Gn("boardFace")?.dataset.simulation==="true",A=Gn("parent-demo-day")?.getAttribute("aria-pressed")==="true",F=Gn("sound")?.getAttribute("aria-pressed")==="true",I=!!Gn("letter")?.textContent.includes("spedita"),b=[x,P,A,v,p,h,_,F,I,y].join("|");if(f===b)return;f=b,d=v,a.clearRect(0,0,Mn,Si),a.save(),hr(a,22,17,Mn-44,Si-34,50),a.clip();let M=a.createRadialGradient(Mn*.5,Si*.64,130,Mn*.5,Si*.62,Mn*.67);if(M.addColorStop(0,"#5a7063"),M.addColorStop(.52,"#3b5142"),M.addColorStop(1,"#243b2c"),a.fillStyle=M,a.fillRect(0,0,Mn,Si),v){let G=v==="Viola"?320:774,W=467,R=a.createRadialGradient(G,W,34,G,W,318);R.addColorStop(0,"#ffc18157"),R.addColorStop(.53,"#e6b88431"),R.addColorStop(1,"#ffd39200"),a.fillStyle=R,a.fillRect(0,0,Mn,Si)}a.restore(),Gh(a,Mn,Si),Wp(a,Mn),a.textAlign="center",a.textBaseline="middle",a.fillStyle=Fc,a.font='bold 54px "Cooper Black",Georgia,serif',a.fillText("SANTA CLAUS TOYS",Mn/2,79),a.font='bold 139px "Cooper Black",Georgia,serif',a.fillText("La Posta della Vigilia",Mn/2,213,1385),a.strokeStyle="#e6bf8e",a.lineWidth=5;{hr(a,1058,321,395,292,35),a.stroke(),a.font="italic 900 190px Georgia,serif",a.fillText(v?String(p):"\u2013",1255,434,336),a.font="bold 51px Georgia,serif",a.fillText("Buone Azioni",1255,554,342);let G=x&&P?A?"Simulazione \xB7 25 dicembre":"Simulazione \xB7 "+_:_,W=53;for(a.font="bold "+W+"px Georgia,serif";W>28&&a.measureText(G).width>720;)a.font="bold "+--W+"px Georgia,serif";a.fillText(G,Mn/2,676);for(let[R,N]of[[213,410],[1174,1371]])a.beginPath(),a.moveTo(R,673),a.lineTo(N,673),a.stroke()}let L=x?[[191,432],[1157,1349]]:[[445,738],[846,1139]];for(let[G,W]of L)a.beginPath(),a.moveTo(G,927),a.lineTo(W,927),a.stroke();A_(a,Mn/2,927,25),c.needsUpdate=!0;for(let[G,W]of u){let R=Gn(G);if(W.button.visible=!S_.has(G)||x&&!!R&&!R.hidden,!W.button.visible)continue;if(Object.hasOwn(Xp,G)){let[z,q]=x?Hh(Xp[G],1018):Hh(W.x,W.y);W.button.position.x=z,W.button.position.y=q}W.top.material=G==="start"||G===d||G==="parent-demo-day"&&A?s:i,W.frame.material=G===y?o:r;let N=W.ink,V=N.canvas.width,Y=N.canvas.height;if(N.clearRect(0,0,V,Y),W.circular)N.save(),N.scale(V/512,Y/512),E_(N,G,G==="sound"&&!F),N.restore();else{let z=G==="gifts"?"Pacchi \u2022 "+(v?h:"\u2013"):G==="letter"&&I?"Lettera spedita":G==="parent-demo-day"&&A?"Prima di Natale":W.title;if(N.fillStyle=Fc,N.textAlign="center",N.textBaseline="middle",Lc(N,z,V/2,Y*.54,Math.round(Y*(Uc.has(G)?.49:.59)),V*(Uc.has(G)?.7:.87)),Uc.has(G))for(let q of[V*.111,V*.889]){let oe=Y*.53,Z=Y*.049;N.fillStyle="#e5c494",N.beginPath(),N.arc(q,oe,Z,0,Math.PI*2),N.fill(),N.strokeStyle="#9f794c",N.lineWidth=Z*.27,N.beginPath(),N.moveTo(q-Z*.43,oe-Z*.68),N.lineTo(q+Z*.36,oe+Z*.68),N.stroke()}}W.map.needsUpdate=!0}}return{group:t,refresh:g,setBrassReflection(v){v&&(r.color.set("#cc9e68"),r.metalness=.94,r.roughness=.29,r.roughnessMap??=Rc(),r.envMap=v,r.envMapIntensity=1.42,r.needsUpdate=!0,o.metalness=r.metalness,o.roughness=r.roughness,o.roughnessMap=r.roughnessMap,o.envMap=v,o.envMapIntensity=1.42,o.needsUpdate=!0)},brassIntensityForTest(v){r.envMapIntensity=v},press(v){m=u.has(v)?v:null},fire(v){let p=u.get(v);p?.button.visible&&(p.cap.position.z=.012,Gn(v)?.click())},tick(v){for(let[p,h]of u){let _=p===m?.009:.031;h.cap.position.z+=(_-h.cap.position.z)*Math.min(1,v*22)}},hits(){return[...u.values()].filter(v=>v.button.visible&&!Gn(v.top.userData.command)?.disabled).map(v=>v.top)},state(){return{visible:[...u].filter(([,v])=>v.button.visible).map(([v])=>v),pressed:m,selected:d,brass:!!r.envMap}}}}var aa=new D;function ui(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;aa.copy(e),aa[i]=0,aa.normalize();let l=.5*o/(o+a),u=1-aa.angleTo(n)/c;return Math.sign(aa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var dr=class extends Pt{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,c=new D,l=new D(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,f=u.length/6,g=new D,v=.5/s;for(let p=0,h=0;p<u.length;p+=3,h+=2)switch(a.fromArray(u,p),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[p+0]=l.x*Math.sign(a.x)+c.x*r,u[p+1]=l.y*Math.sign(a.y)+c.y*r,u[p+2]=l.z*Math.sign(a.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/f)){case 0:g.set(1,0,0),m[h+0]=ui(g,c,"z","y",r,i),m[h+1]=1-ui(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),m[h+0]=1-ui(g,c,"z","y",r,i),m[h+1]=1-ui(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),m[h+0]=1-ui(g,c,"x","z",r,e),m[h+1]=ui(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),m[h+0]=1-ui(g,c,"x","z",r,e),m[h+1]=1-ui(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),m[h+0]=1-ui(g,c,"x","y",r,e),m[h+1]=1-ui(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),m[h+0]=ui(g,c,"x","y",r,e),m[h+1]=1-ui(g,c,"y","x",r,t);break}}};var Fi=n=>document.getElementById(n);function Qp(n,{demo:e=!1,christmas:t=!1}={}){if(t)return jp(n,{demo:e});let i=new ut;i.name="Comandi della vetrina",n.add(i);let s=704,r=456,o=2.76,a=1.81,c={oak:"#5a3226",red:"#903c32",green:"#294036",cream:"#ffe7b0"},l=new It({color:t?"#c7934f":"#8a6743",metalness:.26,roughness:.65}),u=new It({color:t?"#304d3a":c.oak,metalness:.07,roughness:.67}),d=new It({color:t?"#6c2e28":"#bf8850",metalness:.1,roughness:.59}),m=new It({color:"#712a27",metalness:.1,roughness:.52}),f=document.createElement("canvas");f.width=s,f.height=r;let g=f.getContext("2d"),v=new jt(f);v.colorSpace=Mt,v.anisotropy=4;let p=new Ke(new At(o,a),new It({map:v,transparent:!0,alphaTest:.17,depthWrite:!0,roughness:.88,emissive:"#ffe4b2",emissiveMap:v,emissiveIntensity:.23}));p.position.z=.036,i.add(p),p.userData.print=!0;let h=new Map,_=null,y="",x=[["start",352,111,414,53,"Lettera di Babbo Natale"],["Viola",180,177,150,49,"Viola"],["Roby",353,177,150,49,"Roby"],["actions",161,290,182,50,"Buone azioni"],["letter",351,290,182,50,"La mia letterina"],["gifts",546,290,172,50,"Pacchi"],["sound",125,369,62,47,"\u266B"],["adult",260,369,180,47,"Area adulti"]],P=[["start",352,111,414,53,"Apri la lettera di Babbo Natale"],["Viola",180,177,142,47,"Viola"],["Roby",347,177,142,47,"Roby"],["actions",167,282,150,50,"Buone azioni"],["letter",351,282,174,50,"La mia letterina"],["gifts",533,282,145,50,"Pacchi"],["sound",128,372,59,39,"\u266B"],["adult",260,372,164,39,"Area adulti"]],A=(I,b)=>[(I/s-.5)*o,(.5-b/r)*a];for(let[I,b,M,L,G,W]of t?P:x){let R=new ut,[N,V]=A(b,M);R.position.set(N,V,.045),i.add(R);let Y=L*o/s,z=G*a/r,q=new Ke(new dr(Y+.026,z+.02,.05,2,.021),l);q.position.z=.011,R.add(q);let oe=new ut;oe.position.z=.063,R.add(oe);let Z=new Ke(new dr(Y,z,.07,2,.024),t&&I==="start"?m:u);Z.userData.command=I,oe.add(Z);let ue=document.createElement("canvas"),be=Y*.947,te=z*.84;[ue.width,ue.height]=Ic(be,te);let $=ue.getContext("2d"),ne=new jt(ue);ne.colorSpace=Mt,ne.anisotropy=4;let ie=new Ke(new At(be,te),new It({map:ne,transparent:!0,alphaTest:.13,emissiveMap:ne,emissive:"#fff1cc",emissiveIntensity:.3,roughness:.78}));ie.position.z=.037,ie.userData.command=I,oe.add(ie),h.set(I,{button:R,top:Z,front:ie,cap:oe,pc:$,map:ne,paper:ue,title:W})}function F(){let I=!!Fi("start"),b=!I,M=b?e:!Fi("profiles")?.hidden,L=b||Fi("Viola")?.getAttribute("aria-pressed")==="true",G=Fi("score")?.textContent.trim()||"0",W=Fi("count")?.textContent.trim()||"0",R=Fi("sound")?.getAttribute("aria-pressed")==="true",N=(Fi("next")?.textContent||"").trim(),V=[M,L,G,W,R,N,Fi("letter")?.textContent].join("~");if(V===y)return;y=V,g.clearRect(0,0,s,r),t&&Hp(g,s,r),g.textAlign="center",g.textBaseline="middle",g.fillStyle=c.cream,g.font=t?"bold 49px Georgia":"bold 54px Georgia",g.fillText("La Posta della Vigilia",s/2,t?48:44,t?568:s),t||(g.strokeStyle="#e3bd7b8a",g.lineWidth=1.4,g.beginPath(),g.moveTo(80,76),g.lineTo(s-80,76),g.stroke()),t&&(g.strokeStyle="#c0995c64",g.lineWidth=1.3,g.beginPath(),g.moveTo(94,322),g.lineTo(s-94,322),g.stroke(),g.font="14px Georgia",g.fillStyle="#ddc28f",g.fillText("PER I GRANDI",s/2,338),g.fillStyle=c.cream),M?(g.font="bold 35px Georgia",g.textAlign="left",g.fillText(G,462,172),g.font="21px Georgia",g.fillText("buone azioni",462,209),g.textAlign="center",g.font="24px Georgia",g.fillText(N||"Leggi la posta e porta la tua letterina",s/2,231)):t?(g.font="italic 36px Georgia",g.fillText("Per Viola e Roby",s/2,139)):(g.font="italic 31px Georgia",g.fillText("Per Viola e Roby",s/2,205),g.font="22px Georgia",g.fillText("Prima tappa: apri la lettera di Babbo Natale.",s/2,250)),v.needsUpdate=!0;let Y=new Set(["Viola","Roby","actions","letter","gifts"]);for(let[z,q]of h){q.button.visible=!Y.has(z)||M,t&&z==="start"&&(q.button.position.y=A(352,M?111:205)[1]),(z==="Viola"||z==="Roby")&&(q.top.material=z==="Viola"&&L||z==="Roby"&&!L?d:u);let oe=t&&z==="start"?M?"Lettera di Babbo Natale":q.title:z==="gifts"?"Pacchi \xB7 "+W:z==="letter"&&Fi("letter")?.textContent.includes("spedita")?"Lettera spedita":z==="sound"?R?"\u266B On":"\u266B Off":q.title,Z=q.paper.width,ue=q.paper.height;q.pc.clearRect(0,0,Z,ue),q.pc.textBaseline="middle",q.pc.textAlign="center",q.pc.fillStyle="#ffedbd",Lc(q.pc,oe,Z/2,ue*.52,Math.round(ue*.58),Z*.89),q.map.needsUpdate=!0}}return{group:i,refresh:F,setBrassReflection(I){!t||!I||(l.color.set("#cc9e68"),l.metalness=.94,l.roughness=.29,l.roughnessMap??=Rc(),l.envMap=I,l.envMapIntensity=1.42,l.needsUpdate=!0)},brassIntensityForTest(I){l.envMapIntensity=I},press(I){_=h.has(I)?I:null},fire(I){let b=h.get(I);b?.button.visible&&(b.cap.position.z=.035,Fi(I)?.click())},tick(I){for(let[b,M]of h){let L=b===_?.028:.063;M.cap.position.z+=(L-M.cap.position.z)*Math.min(1,I*22)}},hits(){let I=[];for(let b of h.values())b.button.visible&&I.push(b.top,b.front);return I},state(){return{visible:[...h].filter(([,I])=>I.button.visible).map(([I])=>I),pressed:_,brass:!!l.envMap}}}}function em(n,{town:e,shop:t,mailbox:i,envelope:s,parcels:r,ui:o,isVisible:a,nestedShop:c=!1}){let l=new tr,u=new _e,d=new ws,m=new bt,f=new D,g=new D,v=new D,p=new D,h=new ei(new D(0,1,0),.096),_=[],y=[];i.traverse(Z=>{Z.isMesh&&Z.material?.transparent!==!0&&_.push(Z)});let x=Z=>Z.isMesh&&Z.material?.visible!==!1&&Z.material?.transparent!==!0;for(let Z of t.children)x(Z)&&y.push(Z);if(c){for(let Z of t.children)if(!(!Z.isGroup||Z===i))for(let ue of Z.children)ue!==o?.group&&x(ue)&&y.push(ue)}let P=t.getObjectByName("Tiro di Babbo Natale"),A=[];if(P){A.push(new vn(new D(-.84,.06,-1.7),new D(.84,1.78,1.4)));for(let Z=0;Z<4;Z++)for(let ue of[-1,1]){let be=ue*.72,te=2.92+Z*2.08;A.push(new vn(new D(be-.33,.09,te-.7),new D(be+.33,2.1,te+.96)))}}let F=P?P.matrixWorld.clone().invert():null,I=e.userData.focusVolumes||[],b=[];s.traverse(Z=>{Z.isMesh&&b.push(Z)}),r.traverse(Z=>{Z.isMesh&&b.push(Z)});let M=(Z,ue)=>(Z.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:ue}),L=new D(1/0,0,0),G=new Rn,W=new _e,R=-1/0,N=0,V=!1,Y=!1,z=0,q=null;function oe(Z,ue){u.set(Z,ue),l.setFromCamera(u,n),l.far=54;let be=l.intersectObjects([..._,...y,...o?.hits()||[]],!1).find(ne=>a(ne.object)),te=be?_.includes(be.object)?"cassetta":be.object.userData.command?"vetrina":"negozio":null,$=be?.distance??1/0;if(be&&p.copy(be.point),F){d.copy(l.ray).applyMatrix4(F);for(let ne of A){if(!d.intersectBox(ne,f))continue;g.copy(f).applyMatrix4(P.matrixWorld);let ie=l.ray.origin.distanceTo(g);ie>.8&&ie<$&&($=ie,p.copy(g),te="slitta")}}d.copy(l.ray).applyMatrix4(m);for(let ne of I){if(!d.intersectBox(ne,f))continue;g.copy(f).applyMatrix4(e.matrixWorld);let ie=l.ray.origin.distanceTo(g);ie>.8&&ie<$&&($=ie,p.copy(g),te="vicolo")}if((!te||te==="vicolo")&&l.ray.direction.y<-.31&&l.ray.intersectPlane(h,f)){let ne=l.ray.origin.distanceTo(f);ne>.8&&ne<$&&($=ne,p.copy(f),te="selciato")}return te?(v.copy(p).applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:te}):null}return{cue(Z,ue,be,te){z=te+750,W.set(ue,be),R=-1/0},get(Z,ue,be){if(be){let ie=be==="gift"&&r.visible,Te=ie?r:s.visible?s:i;if(Te.getWorldPosition(f),f.project(n),f.z<1&&f.z>-1&&Math.abs(f.x)<.8&&Math.abs(f.y)<.78)return V=!0,M(Te,ie?"regalo":s.visible?"busta":"cassetta")}V&&(R=-1/0,V=!1);let te=Z<z,$=Y&&!te;Y=te;let ne=L.distanceToSquared(n.position)>9e-4||G.angleTo(n.quaternion)>.0055||Math.abs(ue-N)>.013;if(!q||$||Z-R>138&&(ne||te)){R=Z,L.copy(n.position),G.copy(n.quaternion),N=ue,m.copy(e.matrixWorld).invert();let ie=te?oe(W.x,W.y):oe(0,.028);(!ie||ie.kind==="selciato")&&(ie=oe(0,.24)??ie),ie||(t.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),ie={distance:C_(-v.z,2.8,25),kind:"scorcio"}),q=ie}return q}}}function C_(n,e,t){return Math.max(e,Math.min(t,n))}function nm(n,e,t=!1){return Number.isFinite(n)&&n<(t?5.85:5.35)+(e?.72:0)}var tm=22;function Bi(n,e,t=!1,i,s=1){if(!n||n.dataset.visible===String(e)||(n.dataset.visible=String(e),!e)||(i?.(),t))return;let r=n.querySelector(".santa-dust");if(r){if(!r.firstChild)for(let o=0;o<tm;o++)r.append(document.createElement("i"));for(let[o,a]of Array.from(r.children).entries()){let c=o/(tm-1),l=(c-.5)*211*s,u=Math.sin(c*Math.PI)*(-31*s)+Math.sin(o*2.39)*15,d=(c-.5)*27+Math.sin(o*1.7)*10,m=.35+o*37%11*.082,f=.38+o*29%7*.09;a.getAnimations?.().forEach(g=>g.cancel()),a.animate?.([{opacity:0,transform:`translate(${l*.41}px, 9px) scale(.16)`},{offset:.24,opacity:f,transform:`translate(${l*.83}px, ${u*.54}px) scale(${m})`},{offset:.68,opacity:f*.71,transform:`translate(${l}px, ${u}px) scale(${m*.8})`},{opacity:0,transform:`translate(${l+d}px, ${u-15-o%5}px) scale(.17)`}],{delay:o*73%460,duration:1390+o*41%650,easing:"cubic-bezier(.15,.55,.31,1)"})}}}var fr=9.35;function la(n=1.8,e=n<.92){let s=new D(-3.94732,1.31081,1.76755),r=Math.min(1,Math.max(0,(1.18-n)/.63)),o=2.36415*(e?1.13+.31*r:1),a=new D(Math.cos(-.85668),0,-Math.sin(-.85668)),c=new D(Math.sin(-.85668)*Math.cos(-.14192),Math.sin(-.14192),Math.cos(-.85668)*Math.cos(-.14192)).multiplyScalar(o).add(s);return e&&(s.addScaledVector(a,.13*r),s.y+=.15*r,c.addScaledVector(a,.13*r),c.y+=.15*r),{eye:c,target:s,focusAt:new D(-4.24,1.065,1.95)}}var Ps=[[0,[14.2,1.51,13.24],[5,1.55,4.6],[11.43,1.32,8.9]],[3.95,[5.29,2.36,19.1],[2.65,2.58,1.28],[0,2.38,.8]],[5.42,[-5.07,2.55,15.55],[1.23,2.72,.88],[-1.25,2,.8]],[7.06,[-7.87,1.91,8.24],[-2.35,1.81,1.28],[-3.24,1.26,1.56]],[9.35,...Object.values(la(2,!1)).map(n=>n.toArray())]],im=(n,e,t)=>{if(n<1||n>=Ps.length-1)return 0;let i=Ps[n-1],s=Ps[n],r=Ps[n+1],o=s[0]-i[0],a=r[0]-s[0],c=(s[e][t]-i[e][t])/o,l=(r[e][t]-s[e][t])/a;return c*l<=0?0:3*(a+o)/((2*a+o)/c+(a+2*o)/l)};function sm(n,e=1.8,t=e<.92){let i=Ps.findIndex((y,x)=>x>0&&y[0]>=n)-1;i<0&&(i=n<=0?0:Ps.length-2);let s=Ps[i],r=Ps[i+1],o=r[0]-s[0],a=Math.max(0,Math.min(1,(n-s[0])/o)),c=a*a,l=a*c,u=y=>new D(...s[y].map((x,P)=>(2*l-3*c+1)*x+(l-2*c+a)*o*im(i,y,P)+(-2*l+3*c)*r[y][P]+(l-c)*o*im(i+1,y,P))),d=u(1),m=u(2),f=u(3),g=Math.min(1,Math.max(0,(1.18-e)/.63)),v=Math.max(0,Math.min(1,(n-7.06)/(fr-7.06))),p=v*v*(3-2*v),h=1+.24*g;d.sub(m).multiplyScalar(h).add(m);let _=Math.max(0,1-n/3.95);if(g>0){let y=_*_*(3-2*_);m.x+=y*g*1.35,m.y+=.12*y*g}if(t){let y=la(e,!0),x=la(2,!1);d.addScaledVector(y.eye.sub(x.eye.clone().sub(x.target).multiplyScalar(h).add(x.target)),p),m.addScaledVector(y.target.sub(x.target),p)}return{eye:d,target:m,focusAt:f}}function rm(n,e,{kind:t,floor:i,front:s,boutique:r,mobile:o,aspect:a=1.8}){if(n.updateWorldMatrix(!0,!1),r){let l=e.worldToLocal(n.localToWorld(new D(.3317,i+.353,s+.109))),u=o?2.7*Math.max(1.05,.64/Math.max(.32,a)):2.7;return{target:l,yaw:-.85,pitch:.3284,distance:u}}let c=e.worldToLocal(n.localToWorld(new D(t==="gift"?-.23:-.09,i+.2,s+.45)));return c.y+=.13,{target:c,yaw:r?.13:.09,pitch:.32,distance:o?2.75:2.55}}function Xh(n){let e=Math.min(1,Math.max(0,n));return e*e*e*(10+e*(-15+6*e))}function om(n,e,t,i){return i?Math.min(t,1.25,Math.sqrt(105e4/(n*e))):Math.min(t,n<760?1.32:1.55)}var am=["x","z","y"],lm=.002;function cm(n,e){let t=n.matrixWorld.clone().invert(),i=t.clone().multiply(e.matrixWorld),s=(u,d)=>new vn(new D(...u),new D(...d)).applyMatrix4(i),r=e.userData.boutique,o=[...n.userData.focusVolumes,...n.userData.alleyWalls||[],r?s([-3.72,0,-4.47],[3.72,3.98,.02]):s([-3.78,0,-2.46],[3.78,4.81,0]),s([-3.7,.44,0],[-.77,2.52,.83]),s([.77,.44,0],[3.7,2.52,.83]),s([-.76,0,0],[.76,2.42,.67]),s([-3.73,2.42,.2],[-1.18,2.77,.96]),s([1.18,2.42,.2],[3.73,2.77,.96]),s([-1.65,2.48,.65],[1.68,3.72,1.065]),...r?Array.from({length:9},(u,d)=>{let m=-4.68+d*.567,f=m+.567;return s([-4.04,3.84,m],[4.04,5.98-.76*Math.abs((m+f)*.5+2.13)+.18,f])}):[s([-3.66,4.79,-2.61],[3.66,5.23,.06])]].map(u=>u.clone().expandByScalar(.2)),a=new D,c=new D,l=new D;return function(d,m,f){c.copy(m).applyMatrix4(t),a.copy(d||m).applyMatrix4(t),a.y=Math.max(.22,a.y),c.y=Math.max(.22,c.y),l.subVectors(c,a);let g=Math.abs(l.x)>=Math.abs(l.z)?am:["z","x","y"];for(let v of g){let p=c[v];for(let h of o)am.every(_=>_===v||a[_]>h.min[_]&&a[_]<h.max[_])&&(p>a[v]&&a[v]<=h.min[v]&&p>h.min[v]&&(p=h.min[v]-lm),p<a[v]&&a[v]>=h.max[v]&&p<h.max[v]&&(p=h.max[v]+lm));a[v]=p}return f.copy(a).applyMatrix4(n.matrixWorld)}}function um(n,e,t,i,{quality:s=18}={}){let r=new D(2.46,2.38,1.92),o=r.clone().multiplyScalar(.5),a=new D(.42,o.y,.12),c=new Jt({defines:{SMOKE_STEPS:s},uniforms:{eye:{value:new D},halfBox:{value:o},chimneyOffset:{value:a},time:{value:1.75}},transparent:!0,depthWrite:!1,depthTest:!0,side:Nt,forceSinglePass:!0,vertexShader:`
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
  `}),l=new Ke(new Pt(r.x,r.y,r.z),c);return l.name="Fumo volumetrico \xB7 comignolo",l.position.set(e+a.x,t+a.y,i+a.z),l.onBeforeRender=(u,d,m)=>{let f=c.uniforms.eye.value;m.getWorldPosition(f),l.worldToLocal(f),c.uniformsNeedUpdate=!0},n.add(l),{update(u){c.uniforms.time.value=u*.001},mesh:l}}var Bc=["#ffbd68","#ff554c","#65d8a1","#83bfff"];function hm(n,e,t,{mobile:i=!1}={}){let s=[],r=[],o=[];for(let[l,u,d,m=!1]of e){let f=l.startsWith("porta"),g=l.startsWith("retro"),v=new $o("#ffc380",f?17:g?22:14,4.35,Math.PI*.365,.75,2);v.name="Lanterna \xB7 "+l,v.position.set(...u),v.target.position.set(u[0]+d[0]*.37,.37,u[2]+d[2]*.37),v.castShadow=!0;let p=v.shadow,h=i?384:512;p.mapSize.set(h,h),p.camera.near=.23,p.camera.far=4.35,p.bias=-18e-5,p.normalBias=.011,p.intensity=.93,p.autoUpdate=!1,p.needsUpdate=!0,n.add(v,v.target),s.push(v),m&&r.push(v)}let a=new Set,c=[[-2.65,3.8,.43],[0,3.8,.43],[2.65,3.8,.43],[-2.53,3.8,-4.65],[.15,3.8,-4.65],[2.54,3.8,-4.65],[-3.97,4.72,-1.7],[3.97,4.72,-1.7],[.17,4.78,.047]];for(let[l,u,d]of c){let m=null,f=.9;for(let y of t){if(a.has(y)||y[4]<0)continue;let x=Math.hypot(y[0]-l,y[1]-u,y[2]-d);x<f&&(m=y,f=x)}if(!m)continue;a.add(m);let[g,v,p,,h]=m,_=new ai(Bc[h],h===0?1:1.04,1.26,2);_.name="Riflesso di un lume della ghirlanda",_.position.set(g,v,p),n.add(_),o.push(_)}return{lanterns:s,accents:o,invalidateFlap(){for(let l of r)l.shadow.needsUpdate=!0}}}function dm({box:n,ball:e,line:t,cone:i,put:s,light:r,lantern:o,stock:a,rnd:c}){let{darkBrass:l,gold:u,fir:d,fir2:m,holly:f,white:g,canvas:v,lanternGlass:p,red:h,green:_}=a,y=new Xt;y.moveTo(0,0),y.lineTo(.035,.025),y.lineTo(.04,.05),y.lineTo(.066,.065),y.lineTo(.069,.089),y.lineTo(.098,.112),y.lineTo(.074,.115),y.lineTo(.071,.138),y.lineTo(.041,.125),y.lineTo(.029,.143),y.lineTo(.011,.117),y.lineTo(-.015,.116),y.lineTo(-.008,.078),y.lineTo(-.03,.07),y.lineTo(-.013,.044),y.closePath();function x(A,F,I,b=1){for(let M=0;M<3;M++){let L=(M-1)*1.05,G=M===1?m:d,W=new cn(y,{depth:.006,bevelEnabled:!1});W.scale(b,b,b),s(W,G,A+(M-1)*.025*b,F,I,0,0,L)}for(let[M,L]of[[-.025,0],[.025,-.006],[.003,.036]])e(A+M*b,F+L*b,I+.029*b,.022*b,.021*b,.021*b,f,6)}function P(A,F,I,b=1,M=0){for(let L of[-1,1]){let G=new Xt;G.moveTo(0,0),G.bezierCurveTo(L*.056,.015,L*.174,.1,L*.199,.054),G.bezierCurveTo(L*.231,0,L*.193,-.061,L*.151,-.047),G.bezierCurveTo(L*.103,-.041,L*.039,-.013,0,0),G.closePath();let W=new cn(G,{depth:.016,bevelEnabled:!0,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:6});W.scale(b,b,b),s(W,v,A,F,I,0,M,L*-.14);let R=new Xt;R.moveTo(0,0),R.lineTo(L*.032,-.114),R.lineTo(L*.086,-.202),R.lineTo(L*.105,-.161),R.lineTo(L*.15,-.164),R.quadraticCurveTo(L*.105,-.068,L*.072,.012),R.closePath();let N=new cn(R,{depth:.008,bevelEnabled:!1,curveSegments:5});N.scale(b,b,b),s(N,h,A,F-.007*b,I-.01*b,0,M,L*.16)}e(A,F,I+.018*b,.046*b,.039*b,.036*b,f,7)}P(0,4.85,.163,.96),x(-.99,4.658,.105,.76),x(.99,4.658,.105,.76);for(let A of[-1,1]){let F=A*3.48;A>0&&(P(F,.39,1.158,.62,A*.11),x(3.7,.57,1.05,.72),x(3.32,.53,1.15,.59)),x(A*3.41,2.38,1.015,.72),x(A*1.3,2.39,.988,.71);for(let L=0;L<5;L++){let G=A*(2.92+L*.14),W=3.78-Math.abs(Math.sin(L*.52))*.083;L===2&&P(G,W-.019,.558,.53),(L===0||L===4)&&x(G,W,.533,.65)}for(let[L,G]of[[4.13,.36],[4.13,-4.6],[5.91,-2.14]]){let W=A*(L>5?3.94:3.74);s(new Vt(.098,.114,.066,8),l,W,L,G),e(W,L+.066,G,.079,.062,.079,u,7),i(W,L+.15,G,.061,.118,u),e(W,L+.208,G,.023,.024,.023,u,6)}n(A*.78,2.46,.651,.121,.205,.048,l),e(A*.78,2.531,.681,.019,.019,.012,u,6),t([[A*.78,2.533,.676],[A*.78,2.585,.755],[A*.78,2.56,.822],[A*.78,2.493,.825]],l,.016);let I=A*3.87,b=1.98,M=.861;n(A*3.66,b+.278,.53,.141,.182,.056,l),t([[A*3.64,b+.31,.55],[A*3.7,b+.44,.64],[A*3.84,b+.397,.83],[I,b+.278,M]],l,.019),t([[A*3.66,b+.225,.58],[A*3.73,b+.26,.73],[A*3.82,b+.298,.833]],l,.013),i(I,b+.177,M,.137,.085,l),e(I,b+.219,M,.065,.028,.068,g,6),s(new Vt(.103,.07,.193,4,1,!1,Math.PI*.25),p,I,b+.041,M),s(new Vt(.077,.09,.053,4,1,!1,Math.PI*.25),l,I,b-.073,M),e(I,b-.106,M,.028,.035,.028,u,6);for(let L of[-1,1])for(let G of[-1,1])t([[I+L*.056,b-.054,M+G*.056],[I+L*.074,b+.128,M+G*.074]],l,.009);o("angolo "+(A<0?"sinistro":"destro"),[I,b+.041,M],[0,0,1])}x(-.485,2.273,.652,.53),x(.485,2.273,.652,.53);for(let A=0;A<9;A++){let F=.19+A*.109,I=2.103+.042*Math.sin(A/8*Math.PI);e(F,I,-4.62-c()*.021,.082,.043,.058,A%2?d:m,6),A%3===0&&r(F+.028,I+.007,-4.684,.018)}n(.52,1.96,-4.571,.22,.076,.019,_)}var ca=["#985342","#9b5745","#a35545","#a5604a","#914c3b","#ae6350"];function fm(n,e){let t=new ut;t.name="Bottega isolata",t.rotation.y=-Math.PI*.25,t.userData.focusVolumes=[],t.userData.alleyWalls=[],n.add(t),n.background=new Ze("#142232"),n.fog=new Ys("#27394d",.041);let i=new ut;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,t.add(i);let s=hs(e),r=s("neve",16,16),o=new Ke(new At(200,200),new It({color:"#a9bdd3",...r}));o.rotation.x=-Math.PI*.5,o.position.set(0,-.055,0),o.receiveShadow=!0,i.add(o);let a=new ut;a.position.set(0,0,1.08),i.add(a);let c=new Xt;for(let h=0;h<78;h++){let _=h/78*Math.PI*2,y=1+.031*Math.sin(h*.9)+.023*Math.sin(h*.31),x=Math.cos(_)*5.35*y,P=Math.sin(_)*3.15*y;h?c.lineTo(x,P):c.moveTo(x,P)}c.closePath();let l=new si(c),u=l.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,u.getX(h)/10+.5,u.getY(h)/7+.5);let d=new Ke(l,new It({color:"#756e68",...s("pietra",3.3,3.8),metalness:.03}));d.position.y=-.018,d.rotation.x=-Math.PI*.5,d.receiveShadow=!0,a.add(d);let m=431,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,g=new It({color:"#bdcde0",...s("neve",1.8,1.8)}),v=new xi(new sn(1,10,6),g,124),p=new Rt;for(let h=0;h<v.count;h++){let _=h/124*6.283+(f()-.5)*.045,y=.96+f()*.12;p.position.set(Math.cos(_)*5.35*y,-.028,Math.sin(_)*3.15*y),p.rotation.set(0,_-.5,0),p.scale.set(.28+f()*.39,.014+f()*.035,.21+f()*.34),p.updateMatrix(),v.setMatrixAt(h,p.matrix)}return v.receiveShadow=!0,a.add(v),t}function pm(n,e){let t=n.root;t.userData.boutique=!0;let i=62879,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(S,B=1,k=1)=>{let K=new _i().load(e(S));return K.colorSpace=Mt,K.anisotropy=4,(B!==1||k!==1)&&(K.wrapS=K.wrapT=ti,K.repeat.set(B,k)),K},o=hs(e),a=o("legno",1.25,1.1),c=(S,B={})=>new It({color:S,roughness:.77,...B}),l={plank:ca.map(S=>c(S,{...a,emissive:"#713126",emissiveIntensity:.2})),dark:c("#684334",{...a}),red:c("#a94e37",{...a,emissive:"#52251d",emissiveIntensity:.17}),green:c("#527064",{map:r("legno.webp",1.7,1.7)}),gold:c("#c99653",{metalness:.29,roughness:.42}),stone:c("#a19689",{...o("pietra",1.3,1.2),bumpScale:.031}),mortar:c("#574c4a"),slate:c("#626071",{...o("ardesia",3.1,2.4)}),white:c("#d4dfef",{...o("neve",3.5,3.8)}),shadeSnow:c("#bccddd",o("neve",1.7,1.4)),fir:c("#374a35",{roughness:.93}),fir2:c("#526148",{roughness:.91}),holly:c("#9e2924",{roughness:.66}),lanternGlass:c("#ffce8b",{emissive:"#ffac55",emissiveIntensity:1.54,roughness:.52}),darkBrass:c("#493b37",{metalness:.31,roughness:.61}),canvas:c("#9a2c30",{roughness:.93,...a}),pane:c("#ffc078",{emissive:"#ffa43d",emissiveIntensity:1.04,roughness:.52})},u=new as("#ffddc3",.37);u.position.set(6.7,7.8,10.3),u.target.position.set(0,3.2,-1.2),t.add(u,u.target);let d=new as("#a9c5ed",.64);d.position.set(-5.3,9,-7.2),d.target.position.set(0,2.1,-2),t.add(d,d.target);let m=new Ko("#d4c7c9",.14);t.add(m);let f=new Map,g=new Rt;function v(S,B,k=0,K=0,E=0,J=0,X=0,ee=0){let ce=S.index?S.toNonIndexed():S;g.position.set(k,K,E),g.rotation.set(J,X,ee),g.updateMatrix(),ce.applyMatrix4(g.matrix),f.has(B)||f.set(B,[]),f.get(B).push(ce)}let p=(S,B,k,K,E,J,X,ee=0,ce=0,Ae=0)=>v(new Pt(K,E,J),X,S,B,k,ee,ce,Ae),h=(S,B,k,K,E,J,X,ee=8)=>v(new sn(1,ee,5).scale(K,E,J),X,S,B,k),_=(S,B,k,K,E,J,X=0)=>v(new ii(K,E,9),J,S,B,k,0,0,X),y=(S,B,k=.026)=>v(new os(new kn(S.map(K=>new D(...K))),Math.max(4,S.length*2),k,5,!1),B);function x(S){let B=S[0].length,k=[],K=[],E=[];for(let X=0;X<S.length;X++)for(let ee=0;ee<B;ee++)if(k.push(...S[X][ee]),K.push(ee/(B-1),1-X/(S.length-1)),ee&&X){let ce=X*B+ee;E.push(ce-B-1,ce-1,ce,ce-B-1,ce,ce-B)}let J=new St;return J.setAttribute("position",new et(k,3)),J.setAttribute("uv",new et(K,2)),J.setIndex(E),J.computeVertexNormals(),J}for(let S of[-1,1]){for(let B=0;B<25;B++){let k=-.08-B*.168;p(S*3.607,2.05,k,.034,3.23,.155,l.plank[Math.floor(s()*ca.length)])}for(let B of[-.08,-1.3,-3.35,-4.2])p(S*3.654,2.14,B,.11,3.69,.122,l.green);for(let B of[.57,2.88,3.84])p(S*3.658,B,-2.1,.14,.12,4.31,l.green);for(let B=0;B<3;B++)for(let k=0;k<13;k++){let K=-.18-k*.322+(B%2?.06:0),E=.095+B*.165;p(S*3.637+s()*.02*S,E,K,.105,.13+s()*.034,.219+s()*.046,l.stone,0,.03*(s()-.5),0)}}for(let S of[-1,1])for(let B=0;B<16;B++){let k=.81+B*.17;p(S*k,2.85,.024,.153,2.05,.043,l.plank[B%ca.length])}for(let S=0;S<44;S++)p(-3.52+S*.163,2.02,-4.341,.152,3.28,.034,l.plank[Math.floor(s()*ca.length)]);for(let S of[.59,2.77,3.86])p(0,S,-4.38,7.23,.11,.15,l.green);for(let S of[-3.52,3.52])p(S,2.08,-4.37,.13,3.7,.127,l.green);for(let S=0;S<3;S++)for(let B=0;B<22;B++)p(-3.5+B*.323+S%2*.058,.1+S*.159,-4.368,.236+s()*.044,.119+s()*.037,.103,l.stone,0,.1*(s()-.5),0);let P=l.white.clone();P.side=Nt;let A=l.slate.clone();A.side=Nt;function F(S){let B=[],k=[];for(let E=0;E<=18;E++){let J=E/18,X=5.81-1.91*Math.pow(J,.94),ee=-2.13+S*2.5*J,ce=[],Ae=[];for(let je=0;je<=36;je++){let rt=je/36,vt=(rt-.5)*8.06,ht=.048*Math.sin(rt*19+J*5)+.028*Math.cos(rt*46+J*8);ce.push([vt,X+.042*Math.cos(rt*6)+ht*.31,ee]);let Gt=.08*Math.sin(rt*20)+.053*Math.cos(rt*51),ct=.055+.026*Math.sin(rt*26+J*17)+.019*Math.cos(rt*53+J*31)+.03*(1-J);Ae.push([vt*.994,X+ct+.05+ht,ee+S*(J>.79?Gt*Math.pow(J,4):0)])}B.push(ce),k.push(Ae)}v(x(B),A),v(x(k),P);for(let E=0;E<140;E++){let J=(s()-.5)*7.87,X=.05+s()*.94,ee=-2.13+S*(2.49*X),ce=5.81-1.91*Math.pow(X,.94);Math.sin(J*5.6+X*13)+Math.sin(J*12.7-X*18)>1.02?p(J,ce+.067,ee,.18+s()*.23,.026,.13+s()*.15,l.slate,S*.65,0,(s()-.5)*.1):E%3===0&&h(J,ce+.09,ee,.15+s()*.13,.033+s()*.037,.1+s()*.15,l.white)}for(let E=0;E<51;E++){let J=-3.94+E*.158,X=-2.13+S*(2.52+.044*Math.sin(E*.74));h(J,3.94+s()*.066,X,.105+s()*.12,.07+s()*.07,.18+s()*.047,l.white,6)}p(0,3.875,-2.13+S*2.43,8.05,.155,.14,l.green)}F(1),F(-1),y([[-3.97,5.91,-2.13],[0,5.94,-2.13],[3.97,5.91,-2.13]],l.white,.092);function I(S,B,k,K=.09){let E=new Xt;S.forEach(([X,ee],ce)=>ce?E.lineTo(X,ee):E.moveTo(X,ee)),E.closePath();let J=new cn(E,{depth:K,bevelEnabled:!1});v(J,B,0,0,k)}for(let S of[-1,1]){let K=x([[[S*3.65,3.88,.33],[S*3.65,5.8,-2.13],[S*3.65,3.88,-4.61]],[[S*3.65,3.88,.33],[S*3.65,3.88,-2.13],[S*3.65,3.88,-4.61]]]),E=l.red.clone();E.side=Nt,v(K,E);for(let J=0;J<22;J++){let X=.2-J*.211,ee=5.71-.75*Math.abs(X+2.13),ce=3.9;ee>ce&&p(S*3.667,(ee+ce)*.5,X,.04,ee-ce,.184,l.plank[J%6])}for(let J of[-1,1]){let X=J===1?.36:-4.65;y([[S*3.88,3.91,X],[S*3.9,5.86,-2.13]],l.green,.091),y([[S*3.9,4.01,X],[S*3.93,5.96,-2.13]],l.white,.095)}}let b=l.red.clone();b.side=Nt;let M=c("#ffe2bc",{map:r("bottega/abbaino.webp"),emissiveMap:r("bottega/abbaino.webp"),emissive:"#ffd69c",emissiveIntensity:.43});function L(S,B,k=!1){let K=B?1:-1,E=B?-.34:-3.86,J=k?1.31:.65,X=k?6.24:5.82,ee=B?3.96:4.08,ce=X-(k?.47:.58),Ae=(ct,Lt,qe)=>[S+ct,Lt,E+K*qe];I([[S-J,ee],[S+J,ee],[S+J,ce],[S,X],[S-J,ce]],l.red,B?E-.14:E-.06,.23);let je=B?-.77:.71,rt=E+K*.148,vt=E-K*(Math.abs(je)+.065),ht=ct=>X-.53*Math.pow(Math.abs(ct)/(J+.15),1.06)+(k?.125*Math.sin(Math.abs(ct)/(J+.15)*Math.PI):0);for(let ct of[-1,1]){let Lt=S+ct*(J-.045),qe=ht(ct*(J-.045))-.018,Ne=B?ee-.066:ee-.08,We=new St;We.setAttribute("position",new et([Lt,Ne,rt,Lt,qe,rt,Lt,qe-.36,vt,Lt,Ne,vt],3)),We.setAttribute("uv",new et([0,0,0,1,1,1,1,0],2)),We.setIndex([0,1,2,0,2,3]),We.computeVertexNormals(),v(We,b);for(let Xe=0;Xe<7;Xe++){let yt=Xe/6,Ft=rt+(vt-rt)*yt,Tt=qe-.36*yt;p(Lt+ct*.011,(Ne+Tt)*.5,Ft,.04,Tt-Ne,.132,l.plank[(Xe+3)%ca.length])}y([[Lt,qe,rt],[Lt,qe-.36,vt]],l.green,.034),p(Lt+ct*.009,(Ne+qe)*.5,rt,.074,qe-Ne,.1,l.green)}I([[S-J+.035,ee-.052],[S+J-.035,ee-.052],[S+J-.035,ce-.37],[S,X-.39],[S-J+.035,ce-.37]],l.red,vt-.035,.076),p(S,ee-.06,(rt+vt)*.5,2*J-.06,.11,Math.abs(rt-vt)+.031,l.dark);for(let ct=0;ct<Math.ceil(J*13);ct++){let Lt=-J+.06+ct*.146;if(Lt>J-.015)continue;let qe=ce+(X-ce)*(1-Math.abs(Lt)/J);qe>ee&&p(S+Lt,(qe+ee)/2,E+K*.104,.139,qe-ee,.038,l.plank[ct%6])}for(let ct of[-1,1]){let Lt=[],qe=[];for(let We=0;We<=7;We++){let Xe=We/7,yt=[],Ft=[];for(let Tt=0;Tt<=14;Tt++){let qt=Tt/14,Yt=ct*qt*(J+.15),Kn=X-.53*Math.pow(qt,1.06)+(k?.125*Math.sin(qt*Math.PI):0)-.36*Xe,wi=E+K*(.22-Xe*(Math.abs(je)+.28));yt.push([S+Yt,Kn,wi]),Ft.push([S+Yt,Kn+.087+.022*Math.sin(qt*41+Xe*15),wi])}Lt.push(yt),qe.push(Ft)}v(x(Lt),A),v(x(qe),P);let Ne=Array.from({length:9},(We,Xe)=>{let yt=Xe/8;return Ae(ct*yt*(J+.15),X-.53*Math.pow(yt,1.06)+(k?.125*Math.sin(yt*Math.PI):0),.237)});y(Ne,l.green,.075),y(Ne.map(([We,Xe,yt])=>[We,Xe+.071,yt+K*.019]),l.white,.06)}let Gt=E+K*.117;if(!k){let ct=4.78+(B?.17:0),Lt=new Ke(new At(.71,.81),M);Lt.position.set(S,ct,Gt+K*.075),Lt.rotation.y=B?0:Math.PI,t.add(Lt),p(S,ct,Gt,.88,.95,.077,l.green),p(S,ct-.477,Gt+K*.065,1.03,.092,.28,l.green),p(S,ct-.422,Gt+K*.065,1.05,.048,.29,l.white);for(let qe of[-.39,0,.39])p(S+qe,ct,Gt+K*.128,.038,.86,.06,l.red);for(let qe of[-.33,-.095,.148,.36])p(S,ct+qe,Gt+K*.13,.775,.034,.06,l.red)}_(S,X+.16,E,.079,.173,l.gold),h(S,X+.082,E,.105,.05,.083,l.gold)}L(-2.39,!0),L(0,!0,!0),L(2.39,!0),L(-1.64,!1),L(1.48,!1);let G=2.16,W=-3.37;p(G,5.74,W,.65,1.94,.72,l.mortar);for(let S=0;S<10;S++)for(let B=0;B<3;B++){let k=4.88+S*.175,K=G+(B-1)*.198+S%2*.028,E=W+(B-1)*.215;for(let J of[-1,1])p(K,k,W+J*.368,.179,.137,.072,l.stone,0,0,(s()-.5)*.06),p(G+J*.331,k,E,.078,.139,.186,l.stone,0,(s()-.5)*.07,0)}p(G,6.65,W,.81,.157,.875,l.stone),p(G,6.76,W,.83,.079,.89,l.white),v(new Vt(.206,.24,.25,15),l.red,G,6.93,W),v(new ri(.205,.063,7,18),l.red,G,7.067,W,Math.PI*.5);let R=[r("bottega/vetrina-sinistra.webp"),r("bottega/vetrina-destra.webp")];function N(S,B){let k=new ut;t.add(k);let K=c("#56382a"),E=c("#ffe0a2",{map:R[B],emissiveMap:R[B],emissive:"#ffc479",emissiveIntensity:.39,roughness:.45,side:Nt}),J=S,X=2.55,ee=.54,ce=2.37,Ae=Ne=>.78+.306*Math.sin(Math.PI*Ne),je=new Ke(x(Array.from({length:8},(Ne,We)=>Array.from({length:22},(Xe,yt)=>{let Ft=yt/21;return[J+(Ft-.5)*X,ce-We/7*(ce-ee),Ae(Ft)]}))),E);k.add(je);let rt=new It({color:"#43564b",metalness:.13,roughness:.65}),vt=[];function ht(Ne,We,Xe,yt,Ft,Tt){let qt=new Pt(yt,Ft,Tt);qt.translate(Ne,We,Xe),vt.push(qt.toNonIndexed())}for(let Ne=0;Ne<=4;Ne++){let We=Ne/4;ht(J+(We-.5)*X,(ee+ce)*.5,Ae(We)+.025,Ne%2===0?.052:.041,ce-ee,.043)}for(let Ne of[ee,ee+.43,ee+.91,ee+1.35,ce])for(let We=0;We<21;We++){let Xe=We/21,yt=(We+1)/21,Ft=J+(Xe-.5)*X,Tt=J+(yt-.5)*X,qt=Ae(Xe)+.032,Yt=Ae(yt)+.032,Kn=new Pt(Math.hypot(Tt-Ft,Yt-qt)+.004,Ne===ee||Ne===ce?.077:.04,.05);Kn.rotateY(-Math.atan2(Yt-qt,Tt-Ft)),Kn.translate((Ft+Tt)/2,Ne,(qt+Yt)/2),vt.push(Kn.toNonIndexed())}let Gt=new Ke(us(vt),rt);k.add(Gt),vt.forEach(Ne=>Ne.dispose());for(let Ne=0;Ne<11;Ne++){let We=Ne/10,Xe=Ae(We);p(J+(We-.5)*X,.3,Xe,.228,.5,.092,l.red,0,-Math.atan(.34*Math.cos(We*Math.PI)),0),p(J+(We-.5)*X,.56,Xe+.013,.229,.074,.24,l.green),h(J+(We-.5)*X,.604,Xe+.038,.18,.043,.15,l.white)}let ct=[],Lt=[];for(let Ne=0;Ne<=9;Ne++){let We=Ne/9,Xe=[],yt=[];for(let Ft=0;Ft<=42;Ft++){let Tt=Ft/42,qt=Math.sin(Tt*Math.PI),Yt=[J+(Tt-.5)*(2.64+.18*We),2.838-.382*We+.054*qt-.015*Math.cos(Tt*10*2*Math.PI),.17+We*(.65+.37*qt)];Xe.push(Yt),yt.push([Yt[0],Yt[1]+.045+.023*Math.sin(Tt*37+We*18),Yt[2]-(We>.6?.08*Math.sin(Tt*29)**2:0)])}ct.push(Xe),Lt.push(yt)}let qe=l.canvas.clone();qe.side=Nt,v(x(ct),qe),v(x(Lt.slice(0,9)),P);for(let Ne=0;Ne<11;Ne++){let We=Ne/10;h(J+(We-.5)*2.82,2.456+.062*Math.sin(We*Math.PI),.835+.365*Math.sin(We*Math.PI),.137,.09,.037,l.canvas),Ne%2===0&&be(J+(We-.5)*2.62,2.418+.055*Math.sin(We*Math.PI),.813+.34*Math.sin(We*Math.PI),.025)}for(let Ne of[-1,1]){let We=J+Ne*X/2,Xe=.391;p(We,.297,Xe,.082,.585,.792,l.red),p(We,1.477,Xe,.074,1.891,.789,l.green),p(We,2.411,Xe,.088,.132,.804,l.green);let yt=new Ke(new At(.589,1.666),E);yt.rotation.y=Ne*Math.PI/2,yt.position.set(We+Ne*.043,1.465,.409),t.add(yt);for(let Yt of[.102,.425,.735])p(We+Ne*.046,1.452,Yt,.105,1.813,.052,l.green);for(let Yt of[.555,.975,1.422,1.889,2.376])p(We+Ne*.054,Yt,.416,.105,.052,.748,l.green);p(We+Ne*.052,.582,.416,.136,.096,.79,l.green),p(We+Ne*.055,.64,.416,.144,.034,.8,l.white);let Ft=new St,Tt=J+Ne*1.322,qt=J+Ne*1.413;Ft.setAttribute("position",new et([Tt,2.823,.17,qt,2.442,.817,Tt,2.406,.17],3)),Ft.setAttribute("uv",new et([0,1,1,0,0,0],2)),Ft.computeVertexNormals(),v(Ft,qe),y([[Tt,2.821,.175],[qt,2.446,.822]],l.red,.032)}return p(J,.045,.434,2.55,.09,.897,l.stone),p(J,2.389,.422,2.57,.101,.868,l.dark),k}let V=[],Y=[],z=new Ze;function q(S,B,k,K,E,J,X){h(S,B,k,K*.57,E*.65,J*.66,X,6);for(let ee=0;ee<31;ee++){let ce=ee*2.399963+s()*.41,Ae=(s()-.5)*Math.PI,je=.73+s()*.63,rt=Math.cos(ce)*Math.cos(Ae),vt=Math.sin(Ae),ht=Math.sin(ce)*Math.cos(Ae),Gt=S+rt*K*je,ct=B+vt*E*je,Lt=k+ht*J*je,qe=S+rt*K*.3,Ne=B+vt*E*.29,We=k+ht*J*.3,Xe=.009+s()*.007;V.push(qe+ht*Xe,Ne+(ee%2?Xe:-Xe),We-rt*Xe,Gt,ct,Lt,qe-ht*Xe,Ne-(ee%2?Xe:-Xe),We+rt*Xe),z.setHSL(.204+s()*.09,.23+s()*.29,.16+s()*.19),Y.push(z.r*.73,z.g*.73,z.b*.73,z.r,z.g,z.b,z.r*.62,z.g*.62,z.b*.62)}}let oe=[],Z=[...n.porchFixtures],ue=Bc.map(S=>c(S,{emissive:S,emissiveIntensity:1.72,roughness:.5}));function be(S,B,k,K=.031){let E=(oe.length+Math.floor(oe.length/7))%4;h(S,B,k,K,K*1.1,K,ue[E],6),oe.push([S,B,k,K,E])}function te(S,B,k){Z.push([S,B,k]),oe.push([...B,.047,-1])}let $=N(-2.24,0);N(2.24,1);function ne(S,B,k,K){let E=r(S<0?"bottega/fianco-sinistro.webp":"bottega/fianco-destro.webp"),J=c("#ffe6c8",{map:E,emissiveMap:E,emissive:"#ffcb88",emissiveIntensity:.49}),X=new Ke(new At(k-.13,K-.14),J);X.rotation.y=S*Math.PI*.5,X.position.set(S*3.774,1.66,B),t.add(X),p(S*3.681,1.67,B,.158,K+.16,k+.22,l.dark);for(let ee of[-1,1]){p(S*3.73,1.67,B+ee*(k*.5+.047),.238,K+.11,.12,l.green);for(let ce of[-1,1])p(S*3.722,1.67+ce*(K*.5+.035),B+ee*k*.18,.218,.088,k*.39,l.green)}for(let ee of[-.52,0,.52])p(S*3.807,1.67,B+ee*k,.086,K+.01,.048,l.green);for(let ee of[-.51,-.14,.2,.51])p(S*3.812,1.67+ee*K,B,.092,.051,k+.062,l.green);p(S*3.847,1.63-K/2,B,.33,.09,k+.24,l.green),p(S*3.847,1.697-K/2,B,.36,.045,k+.28,l.white),p(S*3.783,1.76+K/2,B,.28,.11,k+.22,l.green),p(S*3.79,1.834+K/2,B,.29,.055,k+.24,l.white)}ne(-1,-2.18,1.72,2.06),ne(1,-2.32,1.71,2.01);let ie=-4.425;p(.6,1.01,ie,1.12,1.91,.145,l.dark),p(.6,1,ie-.086,.93,1.82,.044,l.green);for(let S=0;S<6;S++)p(1.02-.168*S,1,ie-.12,.151,1.78,.045,l.plank[(S+2)%6]);for(let S of[1.17,.045])p(S,1.05,ie-.09,.105,2.01,.172,l.green);for(let S of[.14,1.89])p(.6,S,ie-.14,1.06,.105,.1,l.green);p(.6,1,ie-.148,.063,1.99,.049,l.green,0,0,-.46),p(.6,2.024,ie-.1,1.18,.069,.29,l.white),h(.255,.95,ie-.2,.043,.044,.035,l.gold),p(-2.03,1.81,ie,.82,1.08,.14,l.green);let Te=new Ke(new At(.63,.91),M);Te.rotation.y=Math.PI,Te.position.set(-2.03,1.81,ie-.088),t.add(Te);for(let S of[-1.73,-2.03,-2.34])p(S,1.82,ie-.12,.046,.99,.052,l.green);for(let S of[1.39,1.74,2.09,2.27])p(-2.03,S,ie-.12,.69,.038,.05,l.green);function Re(S,B,k){let K=(E,J,X)=>[S+E*Math.cos(k)+X*Math.sin(k),J,B-E*Math.sin(k)+X*Math.cos(k)];for(let E of[-.21,.21])y([K(E,.035,0),K(E,1.487,.38)],l.dark,.044);for(let E=0;E<7;E++){let J=.16+E*.18,X=.38*J/1.49;y([K(-.213,J,X),K(.213,J,X)],l.plank[E%6],.027)}}Re(2.52,-4.98,0),Re(4.05,-3.55,-Math.PI*.5);function we(S,B,k=.47){p(S,.5*k,B,k,k,k,l.dark);for(let K of[-.43,.43])for(let E of[-.43,.43])p(S+K*k,.5*k,B+E*k,.078,k,.065,l.plank[3]);p(S,.5*k,B-.51*k,.045,k*1.2,.049,l.plank[2],0,0,.68),p(S,.5*k,B+.51*k,.045,k*1.2,.049,l.plank[2],0,0,-.68),h(S,.52*k,B,k*.53,.052,k*.53,l.white)}we(-1.48,-4.88,.56),we(-2.08,-4.93,.44),we(-3.52,-5.01,.37);function Fe(S,B){let k=Array.from({length:9},(K,E)=>new _e(.17+.047*Math.sin(E/8*Math.PI),E/8*.58));v(new Go(k,12),l.plank[2],S,.035,B);for(let[K,E]of[[.13,.205],[.5,.205],[.605,.171]])v(new ri(E,.024,5,14),l.darkBrass,S,K,B,Math.PI*.5);h(S,.628,B,.181,.036,.187,l.white)}Fe(1.91,-4.91),Fe(3.91,-2.97);function he(S,B,k,K){let E=K[2]<0,J=K[0],X=K[2];p(S-J*.24,B+.22,k-X*.24,E?.12:.033,.22,E?.033:.12,l.darkBrass),y([[S-J*.24,B+.3,k-X*.24],[S-J*.1,B+.38,k-X*.1],[S,B+.29,k],[S,B+.255,k]],l.darkBrass,.016),_(S,B+.21,k,.142,.107,l.darkBrass),h(S,B+.255,k,.071,.042,.074,l.white),v(new Vt(.116,.083,.234,4,1,!1,Math.PI/4),l.lanternGlass,S,B+.015,k);for(let ee of[-1,1])for(let ce of[-1,1])y([[S+ee*.06,B-.086,k+ce*.063],[S+ee*.085,B+.127,k+ce*.087]],l.darkBrass,.011);p(S,B-.117,k,.148,.037,.15,l.darkBrass),te(E?"retro":J<0?"fianco sinistro":"fianco destro",[S,B+.015,k],K)}he(-3.92,1.99,-.75,[-1,0,0]),he(3.92,1.99,-.88,[1,0,0]),he(1.55,1.93,-4.71,[0,0,-1]);function ve(S,B,k,K=!0){K&&(v(new Vt(.216*k,.156*k,.301*k,12),l.stone,S,.146*k,B),h(S,.28*k,B,.198*k,.049*k,.2*k,l.white));for(let E=0;E<6;E++){let J=(.4-.05*E)*k,X=(.3+.138*E+(K?.215:0))*k;_(S,X,B,J,.38*k,E%2?l.fir2:l.fir,(E%2-.5)*.09);for(let ee=0;ee<7;ee++){let ce=ee*2.39+E,Ae=(.56+s()*.35)*J;h(S+Math.cos(ce)*Ae,X-.083*k+s()*.036,B+Math.sin(ce)*Ae,.093*k,.045*k,.091*k,l.white,6),K&&ee%3===0&&E<5&&be(S+Math.cos(ce)*J,X-.083*k,B+Math.sin(ce)*J,.015*k)}}}ve(3.51,1.14,1.04),ve(-3.81,-4.48,1.01,!1),ve(3.81,-4.44,1.18,!1),ve(-3.92,-.42,.78,!1);for(let S of[-1,1])for(let B=0;B<72;B++){let k=-3.83+B*.107,K=S===1?.32:-4.55,E=3.8-.1*Math.abs(Math.sin(B*.17));if(q(k,E+(s()-.5)*.097,K+s()*.07,.15,.11+s()*.038,.13,B%3?l.fir:l.fir2),B%4===0&&be(k,E-s()*.068,K+S*.1,.023+s()*.009),B%7===0&&h(k+.028,E+.06,K+S*.092,.077,.037,.064,l.white,6),B%9===0)for(let J=0;J<3;J++)h(k+J*.027,E+.012,K+S*.111,.024,.023,.023,l.holly,6)}for(let S of[-1,1])for(let B=0;B<33;B++){let k=-.08-B*.127,K=3.93+.68*(2.11-Math.abs(k+2.13));q(S*3.88,K,k,.145,.12,.15,B%2?l.fir:l.fir2),B%4===0&&be(S*3.986,K-.035,k,.022)}for(let S=0;S<26;S++){let B=S/25,k=(B-.5)*2.76,K=6.01-.67*Math.pow(Math.abs(k)/1.52,1.27);q(k,K,-.172,.142,.112,.129,S%3?l.fir:l.fir2),S%3===0&&be(k,K-.047,-.053,.026)}for(let S=0;S<31;S++){let B=S/30,k=(B-.5)*2.87,K=4.32+.51*Math.sin(B*Math.PI);if(q(k,K,-.063,.148,.115,.149,S%2?l.fir:l.fir2),S%3===0&&be(k,K-.07,.047,.021+s()*.013),S%7===0)for(let E=0;E<3;E++)h(k+E*.027,K,.076,.026,.027,.025,l.holly,6)}let O=3.78,ze=O*682/2048,xe=new Xt;Pc.forEach(([S,B],k)=>k?xe.lineTo((S-.5)*O,(B-.5)*ze):xe.moveTo((S-.5)*O,(B-.5)*ze)),xe.closePath();let Le=3.42,me=1.21;v(new cn(xe,{depth:.133,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1}),c("#6f4127",{...a,metalness:.17}),0,Le,me-.149);let Ge=r("insegna-santa-hd.webp");v(new At(O,ze),c("#fff5e0",{map:Ge,emissiveMap:Ge,emissive:"#ffdb9c",emissiveIntensity:.46,alphaTest:.16}),0,Le,me+.003);for(let S of[-1.12,1.11])y([[S,Le+.12,.105],[S,Le+.3,.41],[S,Le+.23,.75],[S,Le+.075,me-.039]],l.darkBrass,.034),y([[S,Le-.25,.105],[S,Le-.12,.43],[S,Le-.105,.74],[S,Le-.17,me-.048]],l.darkBrass,.028),p(S,Le,.092,.13,.48,.12,l.green);dm({box:p,ball:h,line:y,cone:_,put:v,light:be,lantern:te,stock:l,rnd:s});let Pe=new St;Pe.setAttribute("position",new et(V,3)),Pe.setAttribute("color",new et(Y,3)),Pe.computeVertexNormals();let U=new Ke(Pe,c("#ffffff",{vertexColors:!0,side:Nt,roughness:.98}));U.receiveShadow=!0,t.add(U);let T=hm(t,Z,oe,{mobile:innerWidth<760}),re=document.createElement("canvas");re.width=re.height=42;let de=re.getContext("2d"),ge=de.createRadialGradient(21,21,0,21,21,21);ge.addColorStop(0,"rgba(255,255,255,0.88)"),ge.addColorStop(.24,"rgba(255,255,255,.55)"),ge.addColorStop(.52,"rgba(255,255,255,.14)"),ge.addColorStop(1,"rgba(255,255,255,0)"),de.fillStyle=ge,de.fillRect(0,0,42,42);let fe=new jt(re);fe.colorSpace=Mt;let He=new er().copy(new At(1,1));He.instanceCount=oe.length,He.setAttribute("srcPos",new In(new Float32Array(oe.flatMap(S=>S.slice(0,3))),3)),He.setAttribute("srcSize",new In(new Float32Array(oe.map(S=>S[3]*(S[4]<0?7.4:5.7))),1)),He.setAttribute("srcColor",new In(new Float32Array(oe.flatMap(S=>new Ze(S[4]<0?"#ffc078":Bc[S[4]]).toArray())),3));let Ee=new Ke(He,new Jt({uniforms:{glow:{value:fe}},vertexShader:"attribute vec3 srcPos,srcColor;attribute float srcSize;varying vec2 p;varying vec3 c;void main(){p=uv;c=srcColor;vec4 v=modelViewMatrix*vec4(srcPos,1.);v.xy+=position.xy*srcSize;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform sampler2D glow;varying vec2 p;varying vec3 c;
 void main(){gl_FragColor=vec4(c,texture2D(glow,p).a*.73);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,transparent:!0,blending:Mi,depthWrite:!1}));Ee.frustumCulled=!1,t.add(Ee);for(let[S,B]of f){let k=us(B);if(k){let K=new Ke(k,S);K.receiveShadow=!0,K.castShadow=S!==l.lanternGlass&&!ue.includes(S),K.castShadow||(K.userData.noShadow=!0),t.add(K)}B.forEach(K=>K.dispose())}let De=c("#34493b",{...a,roughness:.72,emissive:"#192f23",emissiveIntensity:.25}),nt=new Ke(new dr(2.63,1.78,.44,3,.026),De);nt.name="Scocca opaca del registro",nt.position.z=-.202,nt.receiveShadow=!0,n.glass.add(nt),nt.visible=!1;let Me=new Ke(new At(2.48,1.76),new Pn({visible:!1}));Me.position.z=.058,Me.userData.command="boutique-panel",n.glass.add(Me);function Ve(S){$.visible=!S,nt.visible=S}let Qe=um(t,G,7.105,W,{quality:innerWidth<760?14:18}),j=n.animate;return n.animate=S=>{j?.(S),Qe.update(S)},n.boutique={menu:Ve,panelHit:Me,lighting:T,name:"Santa Claus Toys \xB7 Bottega isolata"},n}var R_=Math.PI*2,mm=ci.clamp,Oc=ci.lerp,ha=ci.smoothstep;function P_(n){let e=Math.imul(n^1367130551,73244475);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967295}function ua(n,e,t=0){let i=Math.floor(n),s=Math.floor(e),r=ha(n-i,0,1),o=ha(e-s,0,1),a=(c,l)=>P_(c*9187+l*17597+t*35731);return Oc(Oc(a(i,s),a(i+1,s),r),Oc(a(i,s+1),a(i+1,s+1),r),o)}var I_=[{radius:33,width:14,height:6,amount:.7,seed:3},{radius:48,width:25,height:14,amount:1,seed:12},{radius:68,width:25,height:19,amount:.94,seed:24}];function gm(n){let e=new ut;e.name="Orizzonte alpino \xB7 tre crinali e aurora";let t=[],i=[],s=[],r=new Ze("#121d36"),o=new Ze("#293856"),a=new Ze("#95addb"),c=new Ze("#34465e"),l=288,u=18,d=0;for(let{radius:p,width:h,height:_,amount:y,seed:x}of I_){let P=F=>p+Math.sin(F*3+x)*2.1+Math.cos(F*7-x*.2)*1.44,A=(F,I)=>{let b=Math.hypot(F,I),M=Math.atan2(I,F),L=(b-P(M))/h,G=1-Math.abs(L)*2;if(G<=0)return-.49;let W=1-Math.abs(ua(F*.105,I*.105,x)*2-1),R=1-Math.abs(ua(F*.23,I*.23,x+20)*2-1),N=ua(F*.52,I*.52,x+6),V=.54+.22*Math.sin(M*(x===12?8:6)+x)+.14*Math.sin(M*15-1.6)+.14*Math.sin(M*23+x*.5)+.085*Math.sin(M*51+x),Y=Math.pow(mm(V,.23,1),1.32);return-.49+_*Math.pow(G,1.65)*Y*(.53+.46*W+.16*R)+N*.83*G};for(let F=0;F<=u;F++)for(let I=0;I<=l;I++){let b=I/l*R_,M=P(b)+h*(F/u-.5),L=M*Math.cos(b),G=M*Math.sin(b),W=A(L,G);t.push(L,W,G);let R=(A(L+.28,G)-A(L-.28,G))/.56,N=(A(L,G+.28)-A(L,G-.28))/.56,V=1/Math.hypot(1,R,N),Y=mm((-.53*R+.39+.63*N)*V*.63+.51,.12,1),z=ua(L*.31,G*.55,x+17),q=ua(L*.86,G*.86,x+22),oe=ha(W,.7,Math.max(3,_*.36))*ha(V+z*.41,.36,1.07),Z=r.clone().lerp(o,.28+Y*.42).lerp(a,oe*Y*Oc(.57,1.02,q)*y);if(Z.lerp(c,.47*(1-ha(W,.1,3.8))+(x===24?.13:0)),i.push(Z.r,Z.g,Z.b),F&&I){let ue=d+F*(l+1)+I;s.push(ue-l-2,ue-l-1,ue,ue-l-2,ue,ue-1)}}d+=(u+1)*(l+1)}let m=new St;m.setIndex(s),m.setAttribute("position",new et(t,3)),m.setAttribute("color",new et(i,3));let f=new Ke(m,new Pn({vertexColors:!0,side:Nt,fog:!1}));f.name="Massicci innevati a distanza reale",e.add(f);let g=new Jt({side:_n,depthWrite:!0,uniforms:{time:{value:0},night:{value:new Ze("#070e28")},low:{value:new Ze("#2a3c58")},green:{value:new Ze("#0b5845")},mint:{value:new Ze("#1e7858")}},vertexShader:"varying vec3 dome;void main(){dome=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 uniform float time;
 uniform vec3 night,low,green,mint;
 varying vec3 dome;
 float hash2(vec2 a){vec3 b=fract(a.xyx*vec3(.1031,.11369,.13787));b+=dot(b,b.yzx+19.19);return fract((b.x+b.y)*b.z);}
 float starField(vec2 p){
   vec2 id=floor(p),f=fract(p);float n=hash2(id);
   vec2 pos=.20+.60*vec2(hash2(id+23.4),hash2(id+81.1));
   float r=length(f-pos);
   return (1.-smoothstep(.006,.074,r))*smoothstep(.942,.998,n);
 }
 void main(){
   vec3 d=normalize(dome);
   float a=atan(d.z,d.x);
   float y=d.y;
   vec3 color=mix(low,night,smoothstep(-.06,.40,y));
   float band=.351+.040*sin(a*3.0+.45)+.025*sin(a*6.0-.65)+.012*sin(a*11.0+time*.12);
   float off=y-band;
   float cloud=exp(-off*off*80.);
   float pleats=.53+.24*sin(a*37.+2.8*sin(a*10.)+1.6*y+time*.14)+.13*sin(a*79.-y*22.+time*.10)+.10*sin(a*16.-time*.23);
   float pleatStrength=mix(1.,pleats,smoothstep(-.04,.10,off));
   float taper=.54+.29*sin(a*2.0+1.1)+.14*sin(a*5.0-1.8);
   float curtain=smoothstep(-.055,.019,off)*exp(-max(0.,off)*8.0);
   float mirror=(off+.065)*10.;float reflection=exp(-mirror*mirror);
   color+=green*cloud*(.22+taper*.61)+mint*curtain*pleatStrength*(.19+taper*.69)+green*reflection*.17;
   vec2 s=vec2((a+3.14159265)*65.,y*100.);
   color+=vec3(.28,.39,.61)*starField(s)*smoothstep(.06,.27,y)*(1.-.52*cloud);
   gl_FragColor=vec4(color,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`}),v=new Ke(new sn(110,40,22),g);return v.name="Volta notturna e aurora verde",e.add(v),n.add(e),p=>{g.uniforms.time.value=p}}function vm(n,{asset:e=v=>v,still:t=!1,portrait:i=!1,opened:s=!1,fixtureUI:r=!1,cinema:o=!1,boutique:a=!1,boutiqueUI:c=!1,sleighTour:l=!1,intro:u=!1,openingShot:d=!1,registerEnabled:m=!1,onMagic:f=()=>{},testSkipDraw:g=!1}={}){let v=t||matchMedia("(prefers-reduced-motion: reduce)").matches,p=!t&&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1),h=new Zs,_=new gn(43,1,.1,a?155:85),y=new Ec({alpha:!0,antialias:!p,powerPreference:"high-performance"});y.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.32:1.55)),y.toneMapping=kl,y.toneMappingExposure=1.145,y.shadowMap.enabled=!0,y.shadowMap.type=Ll,y.shadowMap.autoUpdate=!1,y.shadowMap.needsUpdate=!0,y.outputColorSpace=Mt,y.domElement.setAttribute("aria-hidden","true"),n.append(y.domElement);let x=a?fm(h,e):zp(h,e),P=kp(x,e,{standalone:a}),A=Vp(y,_,{quietHorizon:a,sampleBudget:p?0:4,compact:p}),F=a?gm(h):null;a&&pm(P,e);let I=a?Op(P.root):null;h.updateMatrixWorld(!0);let b=!t||r?Qp(P.glass,{demo:r,christmas:a}):null;b?.refresh();let M=!1,L=!1,G=null;function W(){if(!b||!a||L)return;L=!0;let C=()=>{try{G=Np(y,h,P.glass,b.group),b.setBrassReflection(G.texture)}catch(H){console.warn("Riflessi del pannello non disponibili",H)}Tt=!0};t?C():typeof requestIdleCallback=="function"?requestIdleCallback(C,{timeout:850}):setTimeout(C,240)}let R=!a||r||c||m,N=null,V=document.getElementById("register-magic");function Y(C){P.boutique&&(M=C,P.boutique.menu(C),b&&(b.group.visible=C))}a&&Y(c);let z=new D(0,1.05,.05),q=new D,oe=new D,Z=!1,ue=1,be=1,te=0,$=-.13,ne=$,ie=.17,Te=ie,Re=1,we=1,Fe=6,he={triangles:0,calls:0},ve=null,O=new WeakMap,ze=document.querySelector("#boardFace"),xe=document.querySelector("#windowGifts"),Le=document.querySelector("#doorKnob"),me=document.querySelector("#stage"),Ge=document.querySelector("#read-envelope"),Pe=document.querySelector("#mailbox");function U(){let C=me?.getBoundingClientRect(),H=C?C.top+C.height*.5:be*.66;te=Z?-be*.04:be*.035}let T=P.root.getWorldQuaternion(new Rn).invert(),re=cm(x,P.root),de=new D,ge=new D,fe=new D,He=new D,Ee=new D,De=new D,nt=new D,Me=new D,Ve=new D,Qe=new D,j=new D,S=!1,B=!0,k=0,K=null,E=u&&a&&!t&&!v&&!l?0:null,J=!1,X=document.getElementById("opening"),ee=document.getElementById("opening-title"),ce=()=>{let C=(Z?Math.max(8.6,6.28*be/ue):7.6)*Re,H=Math.cos(ie),pe=Math.sin(ie),Se=Math.sin($),Ue=Math.cos($),$e=(Z?-.82:-.46)+Ee.x,lt=(Z?.84:.77)+Ee.z,Dt=(Z?1.54:1.75)+Ee.y;z.set($e,Dt,lt).applyMatrix4(P.root.matrixWorld),ge.set(Se*H,pe,Ue*H),de.set($e+ge.x*C,Dt+ge.y*C,lt+ge.z*C).applyMatrix4(P.root.matrixWorld),re(S?_.position:null,de,_.position),S=!0,fe.copy(ge).transformDirection(P.root.matrixWorld).negate(),_.up.set(-Se*pe,H,-Ue*pe).transformDirection(P.root.matrixWorld),_.lookAt(He.copy(_.position).add(fe)),_.setViewOffset(ue,be,0,te,ue,be),_.updateMatrixWorld()},Ae=()=>{let C=n.getBoundingClientRect();ve=C,ue=Math.max(1,C.width),be=Math.max(1,C.height);let H=om(ue,be,devicePixelRatio,p);H!==k&&(k=H,y.setPixelRatio(H)),y.setSize(ue,be),A.resize(H/Math.min(devicePixelRatio,ue<760?1.32:1.55)),Z=ue<760||ue/be<.92||i,_.fov=o?Z?57:47:Z?55:42,_.updateProjectionMatrix(),U(),E!==null?(B=!1,lo(E,!0)):B&&(o||a)?(B=!1,a&&d&&!l?(Fe=lo(fr,!0),J=!0):lu()):(B=!1,ce())};new ResizeObserver(Ae).observe(n),!t&&me&&new ResizeObserver(()=>{U(),ce()}).observe(me);function je(C,H,pe=30,Se=30){if(!C)return;let Ue=ve||n.getBoundingClientRect(),$e=Ue.left+(H.x*.5+.5)*Ue.width,lt=Ue.top+(.5-H.y*.5)*Ue.height,Dt=Math.round(Math.min(Ue.right-Se,Math.max(Ue.left+pe,$e))),Ce=Math.round(Math.min(Ue.bottom-43,Math.max(Ue.top+43,lt))),ft=O.get(C);(!ft||ft[0]!==Dt||ft[1]!==Ce)&&(O.set(C,[Dt,Ce]),C.style.setProperty("--pin-x",Dt+"px"),C.style.setProperty("--pin-y",Ce+"px"))}let rt=[[-1.31,.85],[1.31,.85],[1.31,-.85],[-1.31,-.85]],vt=[[-1.17,.23],[1.17,.23],[1.17,-.23],[-1.17,-.23]],ht=[[-.28,.205],[.28,.205],[.28,-.205],[-.28,-.205]];Ae();function Gt(C,H,pe,Se,Ue,$e){let lt=new D(0,0,1).transformDirection(C.matrixWorld),Dt=_.position.clone().sub(C.getWorldPosition(new D));if(lt.dot(Dt)<.095)return H&&H.style.visibility!=="hidden"&&(H.style.visibility="hidden"),null;let Ce=pe.map(([Ns,g0])=>(q.set(Ns,g0,Se).applyMatrix4(C.matrixWorld).project(_),[(q.x*.5+.5)*ue,(.5-q.y*.5)*be]));if(!H)return Ce;let[[ft,Ut],[ln,wn],[Yi,Zi],[Ei,tn]]=Ce,vs=ln-Yi,wd=Ei-Yi,Ad=ft-ln+Yi-Ei,Ed=wn-Zi,Cd=tn-Zi,Rd=Ut-wn+Zi-tn,du=vs*Cd-wd*Ed;if(Math.abs(du)<.002||Math.max(...Ce.map(Ns=>Ns[0]))<0||Math.min(...Ce.map(Ns=>Ns[0]))>ue)return H.style.visibility="hidden",Ce;let fu=(Ad*Cd-wd*Rd)/du,pu=(vs*Rd-Ad*Ed)/du,d0=ln-ft+fu*ln,f0=wn-Ut+fu*wn,p0=Ei-ft+pu*Ei,m0=tn-Ut+pu*tn,Pd="matrix3d("+[d0/Ue,f0/Ue,0,fu/Ue,p0/$e,m0/$e,0,pu/$e,0,0,1,0,ft,Ut,0,1].map(Ns=>Ns.toFixed(7)).join(",")+")";return H.style.transform!==Pd&&(H.style.transform=Pd),H.style.visibility!=="visible"&&(H.style.visibility="visible"),Ce}let ct=()=>Gt(P.glass,null,rt,.065,440,290),Lt=341,qe=()=>(Lt=Math.imul(Lt,1664525)+1013904223>>>0)/4294967296,Ne=(C,H=.55,pe=0,Se={})=>new It({color:C,roughness:H,metalness:pe,...Se}),We=(C,H=.012,pe,Se)=>Xe(new os(new kn(C.map(Ue=>new D(...Ue))),Math.max(10,C.length*2),H,5,!1),pe,0,0,0,Se),Xe=(C,H,pe=0,Se=0,Ue=0,$e=w)=>{let lt=new Ke(C,H);return lt.position.set(pe,Se,Ue),$e.add(lt),lt},yt=C=>{let H=document.createElement("canvas");H.width=H.height=512,C(H.getContext("2d"));let pe=new jt(H);return pe.colorSpace=Mt,pe.anisotropy=Math.min(8,y.capabilities.getMaxAnisotropy()),pe},Ft=C=>{let H=new _i().load(e(C),()=>{Tt=!0});return H.colorSpace=Mt,H.anisotropy=Math.min(8,y.capabilities.getMaxAnisotropy()),H},Tt=!0,qt=yt(C=>{C.fillStyle="#be2223",C.fillRect(0,0,512,512);let H=C.createLinearGradient(0,0,512,0);H.addColorStop(0,"#2d111a"),H.addColorStop(.045,"#6b151b"),H.addColorStop(.12,"#b02123"),H.addColorStop(.53,"#bf2729"),H.addColorStop(.88,"#b32325"),H.addColorStop(.976,"#6d211e"),H.addColorStop(1,"#35141b"),C.fillStyle=H,C.fillRect(0,0,512,512);for(let pe=0;pe<6500;pe++){let Se=qe()*512,Ue=qe()*512,$e=Math.min(Se,512-Se),lt=$e<55&&qe()>$e/58;C.fillStyle=lt?"#29182099":pe%3?"#3e131032":"#ffd09d30",C.fillRect(Se,Ue,1+qe()*(lt?4:2),1+qe()*2)}for(let pe=0;pe<180;pe++){let Se=qe()*512,Ue=qe()*512;C.strokeStyle=pe%2?"#ffd3a62d":"#50152166",C.lineWidth=.35+qe()*.65,C.beginPath(),C.moveTo(Se,Ue),C.lineTo(Se+qe()*12,Ue+1+qe()*4),C.stroke()}}),Yt=hs(e)("smalto",1,1),Kn=Ne("#fff1e0",.38,.22,{...Yt,map:qt}),wi=Ne("#591821",.55,.29),Ds=Ne("#b7282f",.36,.19,Yt),Kc=Ne("#29171d",.87,.08,{side:Nt}),jc=Ne("#f9efce",.48),ma=Ne("#a81d27",.28),Qc=Ne("#493126",.9),w=new ut;w.scale.setScalar(.37),w.position.set(a?-4.24:-1.04,.031,a?1.77:1.67),P.root.add(w);let Q=new ut;w.add(Q),h.updateMatrixWorld(!0);let ae=.74,le=.83,se=.68,ye=2.14,Ie=1.1,ke=[[-ae,0],[ae,0],[ae,le],...Array.from({length:31},(C,H)=>{let pe=(H+1)*Math.PI/31;return[ae*Math.cos(pe),le+se*Math.sin(pe)]}),[-ae,0]];function Ye(C=1){let H=new Xt;return ke.forEach(([pe,Se],Ue)=>Ue?H.lineTo(pe*C,Se*C):H.moveTo(pe*C,Se*C)),H.closePath(),H}function ot(C,H,pe=0){let Se=[],Ue=[],$e=[],lt=ke.slice(1,-1);lt.push(ke.at(-1));for(let Ce=0;Ce<lt.length;Ce++){let[ft,Ut]=lt[Ce];if(Se.push(ft*C,Ut+pe,-Ie,ft*C,Ut+pe,Ie),Ue.push(0,Ce/(lt.length-1),1,Ce/(lt.length-1)),Ce){let ln=Ce*2;$e.push(ln-2,ln-1,ln,ln-1,ln+1,ln)}}let Dt=new St;Dt.setAttribute("position",new et(Se,3)),Dt.setAttribute("uv",new et(Ue,2)),Dt.setIndex($e),Dt.computeVertexNormals(),Xe(Dt,H,0,ye,0,Q)}Kn.side=Nt,ot(1,Kn),ot(.97,Kc,-.019),Xe(new Pt(1.48,.06,2.2),Ds,0,ye-.035,0,Q);let at=Xe(new si(Ye()),wi,0,ye,-Ie,Q);at.rotation.y=Math.PI,wi.side=Nt;for(let C of[-Ie,Ie])We(ke.slice(1).map(([H,pe])=>[H,ye+pe,C]),.027,wi,Q);let tt=Ft("letters.png"),xt=new It({map:tt,transparent:!0,alphaTest:.03,depthWrite:!1,roughness:.65,metalness:0,emissive:"#ffe4b2",emissiveIntensity:.07});for(let C of[-1,1]){let H=Xe(new At(1.44,.89),xt,C*(ae+.005),ye+.525,.12,Q);H.rotation.y=C*Math.PI/2,H.name=C===1?"Scritta lato destro":"Scritta lato sinistro"}let st=new ut;st.position.set(0,ye-.013,Ie+.015),Q.add(st),st.rotation.x=s?Math.PI*.5:.035;let $t=new cn(Ye(),{depth:.026,bevelEnabled:!0,bevelThickness:.009,bevelSize:.014,bevelSegments:1,curveSegments:2}),kt=Xe($t,Ds,0,0,0,st);kt.userData.command="mailbox",We(ke.map(([C,H])=>[C,H,.032]),.014,wi,st);for(let C of[-.49,.49]){let H=Xe(new Vt(.045,.045,.18,12),wi,C,ye-.035,Ie+.025,Q);H.rotation.z=Math.PI/2}let wt=yt(C=>{C.fillStyle="#f8edd0",C.fillRect(0,0,512,512),C.fillStyle="#b42225";for(let H=-1;H<10;H++){let pe=H*100;C.beginPath(),C.moveTo(0,pe),C.lineTo(512,pe+100),C.lineTo(512,pe+150),C.lineTo(0,pe+50),C.closePath(),C.fill()}for(let H=0;H<8e3;H++)C.fillStyle=H%2?"#5c261e27":"#ffce9127",C.fillRect(qe()*512,qe()*512,1+qe()*2,1+qe()*2)});Xe(new Vt(.159,.153,2.15,44),Ne("#fff3da",.44,.14,{...Yt,map:wt}),0,1.08,-.13),Xe(new Vt(.165,.173,.115,32),Ds,0,2.12,-.13),Xe(new Vt(.82,.847,.047,48),Ds,0,.085,-.14).scale.set(1,1,1.12);let fn=Xe(new ri(.098,.021,8,24),Ds,0,ye+le+se+.094,-.12,Q),Et=[],On=[];for(let C=0;C<=31;C++){let H=C/31;for(let[pe,Se]of[[0,Et],[Math.PI,On]])Se.push([.092*Math.sin(H*3.1)+.018*Math.cos(H*34+pe),ye+le+se+.108-.087*H+.019*Math.sin(H*34+pe),-.12+.51*H])}We(Et,.016,ma,Q),We(On,.016,jc,Q);let ms=yt(C=>{C.fillStyle="#b31c22",C.fillRect(0,0,512,512),C.strokeStyle="#fff0d3",C.lineWidth=44;for(let H=-2;H<9;H++)C.beginPath(),C.moveTo(0,H*115),C.lineTo(512,H*115+235),C.stroke();for(let H=0;H<3500;H++)C.fillStyle=H%2?"#361d1d25":"#ffdbb935",C.fillRect(qe()*512,qe()*512,1+qe()*3,1+qe()*2)}),Nn=Ne("#fff1dc",.36,.2,{...Yt,map:ms,side:Nt}),jn=new ut;jn.position.set(-ae-.027,ye+.3,-.87),jn.rotation.y=-Math.PI/2,Q.add(jn);let gt=new Xt;gt.moveTo(-.088,0),gt.lineTo(.089,0),gt.lineTo(.089,1.38),gt.quadraticCurveTo(.089,1.44,.175,1.44),gt.lineTo(.34,1.44),gt.quadraticCurveTo(.41,1.44,.41,1.52),gt.lineTo(.41,1.68),gt.quadraticCurveTo(.404,1.75,.34,1.75),gt.lineTo(-.015,1.75),gt.quadraticCurveTo(-.09,1.75,-.09,1.67),gt.closePath();let bn=new si(gt,16),Sn=bn.getAttribute("position"),yn=bn.getAttribute("uv");for(let C=0;C<Sn.count;C++)yn.setXY(C,(Sn.getX(C)+.09)/.5,Sn.getY(C)/1.75);Xe(bn,Nn,0,0,0,jn);let Ht=new Rt,ga=[],fi=new xi(new ii(.045,.28,4),Ne("#355340",.9),106);w.add(fi);for(let C=0;C<106;C++){let H=qe()*Math.PI*2,pe=Math.sqrt(qe())*.64;Ht.position.set(Math.cos(H)*pe,.12+qe()*.17,-.03+Math.sin(H)*pe),Ht.rotation.set(.65+qe()*1.7,H,-.2-qe()*1.1),Ht.scale.setScalar(.6+qe()*.61),Ht.updateMatrix(),fi.setMatrixAt(C,Ht.matrix),fi.setColorAt(C,new Ze().setHSL(.27+qe()*.1,.23+qe()*.28,.2+qe()*.21))}let ro=new ut;ro.position.set(-.34,.265,.32),ro.rotation.set(.75,0,.43),w.add(ro),Xe(new sn(.19,12,10),Ne("#453127",.95),0,0,0,ro).scale.y=1.6;let eu=new xi(new sn(.074,7,5),Ne("#6a5041",.84),45);ro.add(eu);for(let C=0;C<45;C++){let H=C*2.399,pe=C/44,Se=Math.sin((pe*.94+.04)*Math.PI)*.17;Ht.position.set(Math.cos(H)*Se,(pe-.46)*.51,Math.sin(H)*Se),Ht.rotation.set(.62,H,H),Ht.scale.set(.73+qe()*.3,.47,.95+qe()*.4),Ht.updateMatrix(),eu.setMatrixAt(C,Ht.matrix),eu.setColorAt(C,new Ze(C%6===0?"#dfdbcd":"#825944"))}for(let[C,H,pe]of[[-.36,.52,.38],[-.12,.62,.48],[.34,.29,.12]])We([[C*.52,.14,pe*.53],[C*.87,H*.7,pe*.72],[C,H,pe]],.012,Qc,w),Xe(new sn(.095,17,11),ma,C,H,pe);let Ym=yt(C=>{C.fillStyle="#c2cdc7",C.fillRect(0,0,512,512);for(let H=0;H<4e3;H++){let pe=qe()*512,Se=qe()*512;C.fillStyle=H%3?"#fbf8dc6c":"#566d7855",C.fillRect(pe,Se,1+qe()*4,1+qe()*4)}});Xe(new sn(1,34,11),Ne("#aebfcb",.97,0,{map:Ym}),0,-.043,-.16).scale.set(.87,.111,.93);let Zm=yt(C=>{let H=C.createRadialGradient(256,256,2,256,256,251);H.addColorStop(0,"rgba(9,17,21,.75)"),H.addColorStop(.5,"rgba(11,17,20,.43)"),H.addColorStop(1,"rgba(11,17,20,0)"),C.fillStyle=H,C.fillRect(0,0,512,512)}),Jm=Xe(new At(3,2.8),new Pn({map:Zm,transparent:!0,depthWrite:!1}),.25,-.081,.12);Jm.rotation.x=-Math.PI/2;let $m=new Zo("#a8c6ed","#63505b",.92);h.add($m);let Tn=new as("#ffcc95",2.73);Tn.position.set(-5.4,5.7,3.13).applyMatrix4(P.root.matrixWorld),Tn.target.position.set(.13,.96,1.48).applyMatrix4(P.root.matrixWorld),h.add(Tn,Tn.target),Tn.castShadow=!0,Tn.shadow.mapSize.set(innerWidth<760?1024:1536,innerWidth<760?1024:1536),Tn.shadow.camera.left=-5.3,Tn.shadow.camera.right=5.3,Tn.shadow.camera.top=5,Tn.shadow.camera.bottom=-4.4,Tn.shadow.camera.far=16,Tn.shadow.normalBias=.013,Tn.shadow.bias=-15e-5,Tn.shadow.radius=2.8,Tn.shadow.intensity=.84,P.root.traverse(C=>{C.isMesh&&C.material.isMeshStandardMaterial&&!C.material.transparent&&(C.receiveShadow=!0,C.parent===P.root&&!C.userData.noShadow&&(C.castShadow=!0))}),w.traverse(C=>{C.isMesh&&C.material.transparent!==!0&&(C.castShadow=!0,C.receiveShadow=!0)});let sd=new as("#9fc5ff",.82);sd.position.set(4.4,5.5,-2.1).applyMatrix4(P.root.matrixWorld),h.add(sd);let va=new ai("#ffad65",0,3.2,1.8);va.position.set(0,ye+.59,Ie+.15),Q.add(va);let _t=new ut,Km=Ne("#f3d9aa",.86),jm=Ne("#8d292b",.62);Q.add(_t),Xe(new Pt(.82,.55,.033),Km,0,0,0,_t);let rd=Ne("#af905f",.8);We([[-.4,.26,.022],[0,-.1,.026],[.4,.26,.022]],.009,rd,_t),We([[-.4,-.26,.021],[-.013,.028,.022],[.4,-.26,.021]],.007,rd,_t),Xe(new sn(.072,12,8),jm,0,-.08,.026,_t).scale.z=.28;let Qm=yt(C=>{C.fillStyle="#efe2be",C.fillRect(0,0,512,512),C.strokeStyle="#993628",C.lineWidth=7,C.strokeRect(22,18,468,464),C.fillStyle="#72392e",C.textAlign="center",C.font="italic 65px Georgia",C.fillText("Polo Nord",255,268),C.font="42px Georgia",C.fillText("\u2726",254,155)}),e0=Xe(new At(.76,.49),new It({map:Qm,roughness:.79}),0,0,-.021,_t);e0.rotation.y=Math.PI,_t.visible=!1;let t0=[..._t.children],ya=new ut;_t.add(ya);let od=Ft("cartolina-fronte-42.webp"),n0=Ne("#fff5df",.83,0,{map:od,emissive:"#ffedcd",emissiveMap:od,emissiveIntensity:.13}),oo=Ne("#d7ba88",.84);Xe(new Pt(.83*1198/1313,.83,.018),[oo,oo,oo,oo,n0,oo],0,0,.006,ya);function xa(C){ya.visible=C;for(let H of t0)H.visible=!C}xa(!1);let an=new ut;Q.add(an),an.position.set(-.31,ye+.145,Ie+.68),an.scale.setScalar(.001);let i0=[Ne("#902b36",.78),Ne("#3b6558",.8),Ne("#9f6b3b",.73)],ao=Ne("#edb962",.43,.2),ad=[];for(let C=0;C<3;C++){let H=new ut;an.add(H);let pe=.43-C*.08,Se=.28-C*.045,Ue=.43-C*.09;H.position.set(C*.13,C===0?0:C===1?.203:.414,-.056*C),H.rotation.y=(C-1)*.26,Xe(new Pt(pe,Se,Ue),i0[C],0,0,0,H),Xe(new Pt(pe+.007,.032,.069),ao,0,Se*.5+.003,0,H),Xe(new Pt(.061,.032,Ue+.007),ao,0,Se*.5+.004,0,H),Xe(new Pt(.062,Se+.014,.008),ao,0,0,Ue*.5+.003,H),Xe(new Pt(.009,Se+.014,.069),ao,-pe*.5-.004,0,0,H);for(let $e of[-1,1])We([[0,Se*.5+.027,0],[$e*.07,Se*.5+.079,-.014],[$e*.11,Se*.5+.063,.007],[0,Se*.5+.024,.01]],.012,ao,H);H.visible=!1,ad.push(H)}let eM=Xe(new Pt(.53,.37,.45),new Pn({visible:!1,transparent:!0}),.005,.06,.008,an),_a=0,Ma=new St,ld=[],tu={value:0};for(let C=0;C<94;C++)ld.push((qe()-.5)*12,qe()*7-1,(qe()-.5)*7);Ma.setAttribute("position",new et(ld,3));let cd=new Xr({color:"#fff5dd",size:.04,opacity:.61,transparent:!0,depthWrite:!1}),nu=new Float32Array(Ma.attributes.position.count);for(let C=0;C<nu.length;C++)nu[C]=C;Ma.setAttribute("flakeIndex",new Kt(nu,1)),cd.onBeforeCompile=C=>{C.uniforms.snowTime=tu,C.vertexShader=`uniform float snowTime; attribute float flakeIndex;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   float f=flakeIndex, speed=.23+mod(f,8.)*.035;
   transformed.y=6.4-mod(6.4-position.y+snowTime*speed,7.3);
   transformed.x=mod(position.x+6.+.07*snowTime+.20*sin(snowTime*.75+f),12.)-6.;`)};let ud=new Fo(Ma,cd);ud.frustumCulled=!1,t||h.add(ud);let Ai=s?Math.PI*.5:.035,gs=0,Wn=0,ba=0,pn=null,en=null,tM=0,Sa=NaN,iu=0,su=C=>C*C*(3-2*C),Ta=null;function lo(C,H=!1){let pe=C>=fr?la(ue/be,Z):sm(C,ue/be,Z),Se=pe.eye.clone().sub(pe.target),Ue=Math.atan2(Se.x,Se.z),$e=ru(pe.target.x,pe.target.y,pe.target.z,Ue,Math.atan2(Se.y,Math.hypot(Se.x,Se.z)),Se.length());return H&&(S=!1),ne=$=$e.yaw,Te=ie=$e.pitch,we=Re=$e.zoom,De.copy($e.pan),Ee.copy($e.pan),ce(),-pe.focusAt.applyMatrix4(P.root.matrixWorld).applyMatrix4(_.matrixWorldInverse).z}function wa(C=!1){E!==null&&(E=null,C||(Fe=lo(fr),J=!0),X&&(X.hidden=!0,X.dataset.active="false"),ee&&(ee.dataset.visible="false"),Tt=!0)}E!==null&&X&&(X.hidden=!1,X.dataset.active="true",document.getElementById("skip-opening")?.addEventListener("click",()=>wa()),window.addEventListener("keydown",C=>{C.key==="Escape"&&E!==null&&(C.preventDefault(),wa())}));function ru(C,H,pe,Se,Ue,$e){return{yaw:Se,pitch:Ue,zoom:$e/(Z?Math.max(8.6,6.28*be/ue):7.6),pan:new D(C-(Z?-.82:-.46),H-(Z?1.54:1.75),pe-(Z?.84:.77))}}function ou(C,H){let pe=(Se,Ue)=>Ue+Math.atan2(Math.sin(Se-Ue),Math.cos(Se-Ue));ne=pe(C.yaw,$),Te=pe(C.pitch,ie),we=C.zoom,De.copy(C.pan),J=!1,K={from:{yaw:$,pitch:ie,zoom:Re,pan:Ee.clone()},time:0,duration:H}}function s0(C="guide"){Ta={yaw:ne,pitch:Te,zoom:we,pan:De.clone()};let H=rm(w,P.root,{kind:C,floor:ye,front:Ie,boutique:a,mobile:Z,aspect:ue/be});ou(ru(H.target.x,H.target.y,H.target.z,H.yaw,H.pitch,H.distance),1.1)}function hd(){if(!Ta)return;let C=Ta;if(Ta=null,o||a){if(!R)return;N===null&&Y(!0),cu();return}ou(C,1.1)}function r0(C,H){if(pn)return pn.promise;if(en)return Promise.resolve();xa(C==="guide"),s0(C),C==="guide"&&(_t.position.set(-.04,ye+.127,Ie-.52),_t.rotation.set(-1.28,.022,-.055),_t.scale.setScalar(.96),_t.visible=!0);let pe,Se=new Promise(Ue=>pe=Ue);return pn={kind:C,elapsed:0,promise:Se,resolve:pe,signal:H,launched:!1},n.dataset.sequence="opening",y.shadowMap.needsUpdate=!0,Ai=Math.PI*.5,gs=.86,Se}function dd(C){_t.visible=!0;let H=su(C);_t.position.set(-.03-.075*H,ye+.018+.09*Math.sin(Math.PI*H)+.31*(1-H),Ie-.53+1.01*H),_t.rotation.set(-Math.PI*.5+.76*(1-H),.07*H,-.1*H),_t.scale.setScalar(.94)}function o0(C){if(!pn)return;let H=pn;H.elapsed+=C;let pe=v?.1:H.kind==="guide"&&a?1.1:.78,Se=v?.13:.88,Ue=v?.06:.1;if(H.elapsed<pe){n.dataset.sequence="opening";return}if(H.launched||(H.launched=!0,H.signal?.()),H.kind==="guide"){pn=null,en="guide",n.dataset.sequence="waiting",H.resolve();return}if(H.elapsed<pe+Se){if(n.dataset.sequence="delivery",H.kind!=="gift"||_a<1)dd(Math.max(0,(H.elapsed-pe)/Se));else{let $e=su((H.elapsed-pe)/Se);an.position.set(-.24,ye+.151+.095*Math.sin(Math.PI*$e),Ie-.39+.97*$e)}return}n.dataset.sequence="arrived",H.kind==="gift"&&_a>0?an.position.set(-.24,ye+.151,Ie+.58):dd(1),H.elapsed>=pe+Se+Ue&&(pn=null,en=H.kind,n.dataset.sequence="waiting",H.resolve())}function au(C){K=null,ne+=C}function a0(){if(I&&l){let lt=Bp(Z),Dt=Z?Math.max(lt.distance,8.2*be/ue):lt.distance;return{yaw:lt.yaw,pitch:lt.pitch,zoom:Dt/(Z?Math.max(8.6,6.28*be/ue):7.6),pan:new D(lt.target[0]-(Z?-.82:-.46),lt.target[1]-(Z?1.54:1.75),lt.target[2]-(Z?.84:.77))}}if(a&&!o){let lt=Z?Math.max(8.6,6.28*be/ue):7.6,Dt=Z?Math.max(14.2,7.77*be/ue+2.1):13.18;return{yaw:Z?-.22:-.39,pitch:.16,zoom:Dt/lt,pan:new D((Z?-.72:.1)-(Z?-.82:-.46),(Z?3.12:2.86)-(Z?1.54:1.75),-.82-(Z?.84:.77))}}if(!o)return{yaw:-.13,pitch:.17,zoom:1,pan:new D};let[C,H,pe]=Z?[-3.13,1.41,4.94]:[-4.12,1.38,4.02],[Se,Ue,$e]=Z?[-.5,1.69,1.54]:[-.32,1.7,1.52];return{yaw:Math.atan2(C-Se,pe-$e),pitch:Math.atan2(H-Ue,Math.hypot(C-Se,pe-$e)),zoom:Math.hypot(C-Se,H-Ue,pe-$e)/(Z?Math.max(8.6,6.28*be/ue):7.6),pan:new D(Se-(Z?-.82:-.46),Ue-(Z?1.54:1.75),$e-(Z?.84:.77))}}function lu(){wa(!0),J=!1;let C=a0();K=null,S=!1,ne=$=C.yaw,Te=ie=C.pitch,we=Re=C.zoom,De.copy(C.pan),Ee.copy(C.pan),ce()}function cu(C=null){let[H,pe,Se]=[C?.x??(a?-2.35:-2.23),1.55,.91],Ue=C?.yaw??(a?-.36:.06);ou(ru(H,pe,Se,Ue,C?.pitch??(a?.18:.14),C?.radius??(Z?a?Math.max(5.36,2.4*be/ue+.96):4.95:a?4:3.6)),.95)}function Aa(C,H){if(!Number.isFinite(C)||!Number.isFinite(H))return;K=null;let pe=2*Math.tan(_.fov*Math.PI/360)*_.position.distanceTo(z)/be;nt.setFromMatrixColumn(_.matrixWorld,0),Me.setFromMatrixColumn(_.matrixWorld,1),Ve.copy(nt).multiplyScalar(-C*pe).addScaledVector(Me,H*pe),Qe.copy(_.position).add(Ve),re(_.position,Qe,j),De.add(Ve.subVectors(j,_.position).applyQuaternion(T))}let yr=new tr,fd=new _e,pd=[];w.traverse(C=>{C.isMesh&&C!==kt&&C.parent!==_t&&C.parent!==an&&C.material?.transparent!==!0&&pd.push(C)});let l0=x.children.filter(C=>C.isMesh&&C.material?.transparent!==!0);function Ea(C){for(let H=C;H;H=H.parent)if(!H.visible)return!1;return!0}let md=em(_,{town:x,shop:P.root,mailbox:w,envelope:_t,parcels:an,ui:b,isVisible:Ea,nestedShop:a}),uu=new D(0,0,1.07).applyMatrix4(P.root.matrixWorld),gd="negozio",Ca=[];_t.traverse(C=>{C.isMesh&&Ca.push(C)}),an.traverse(C=>{C.isMesh&&Ca.push(C)});function Ra(C,H){let pe=ve||n.getBoundingClientRect();fd.set((C-pe.left)/pe.width*2-1,-((H-pe.top)/pe.height)*2+1),h.updateMatrixWorld(!0),yr.setFromCamera(fd,_),yr.far=_.far;let Se=b?.group.visible?b.hits():[];P.boutique&&R&&!en&&!pn&&Se.push(P.boutique.panelHit),en?(Se.push(...Ca.filter(Ea)),en==="gift"&&Se.push(kt)):pn||Se.push(kt);let Ue=yr.intersectObjects(Se,!1),$e=Ue.find(Dt=>Ea(Dt.object));if(!$e)return null;yr.far=$e.distance-.007;let lt=yr.intersectObjects([...pd,...l0],!1).some(Dt=>Ea(Dt.object));return yr.far=_.far,lt?null:en&&(Ca.includes($e.object)||en==="gift"&&$e.object===kt)?"read-envelope":$e.object.userData.command||null}let Us=document.querySelector("#santa-cue"),Xn=new D,vd=new D(1/0,0,0),yd=new Rn,xd=-1/0,_d="",Md=0,bd=0,Pa=!1;function c0(C){if(!Us)return;if(E!==null){Bi(Us,!1);return}let H=Us.dataset.anchor||"",pe=[H,M,!!pn,en,!!Wn].join("/");if(pe===_d&&ue===Md&&be===bd&&(C-xd<120||vd.distanceToSquared(_.position)<1e-4&&yd.angleTo(_.quaternion)<.001))return;xd=C,_d=pe,vd.copy(_.position),yd.copy(_.quaternion),Md=ue,bd=be;let Se;(H==="mailbox"||H==="register")&&!pn&&!en&&!Wn?(st.localToWorld(Xn.set(0,.64,.04)),Se="mailbox"):H==="delivery"&&en&&((_t.visible?_t:an).getWorldPosition(Xn),Se="read-envelope",en==="gift"&&!_t.visible&&st.localToWorld(Xn.set(0,.64,.04)));let Ue=!1;if(Se?Pa=nm(_.position.distanceTo(Xn),Pa,Z):Pa=!1,Se&&Pa){let $e=ve||n.getBoundingClientRect();Xn.project(_);let lt=$e.left+(Xn.x*.5+.5)*$e.width,Dt=$e.top+(.5-Xn.y*.5)*$e.height;Ue=Math.abs(Xn.x)<.985&&Math.abs(Xn.y)<.96&&Xn.z>-1&&Xn.z<1&&Ra(lt,Dt)===Se,Ue&&(Xn.y-=14*2/$e.height,je(Us,Xn,Math.min(96,ue*.48),Math.min(96,ue*.48)))}Ue&&Us.dataset.position!=="anchored"&&(Us.dataset.position="anchored"),Bi(Us,Ue,v,f)}if(me&&!t){let C=new Map,H=!1,pe=0,Se=0,Ue=0,$e=null,lt=null;me.addEventListener("click",Ce=>{if(!Ce.isTrusted||!lt)return;let ft=lt;if(lt=null,Math.hypot(Ce.clientX-ft.x,Ce.clientY-ft.y)>12)return;Ce.preventDefault(),Ce.stopImmediatePropagation();let Ut=ve||n.getBoundingClientRect();md.cue(ft.action,(ft.x-Ut.left)/Ut.width*2-1,-((ft.y-Ut.top)/Ut.height)*2+1,performance.now()),ft.action==="mailbox"||ft.action==="read-envelope"?document.getElementById(ft.action)?.click():ft.action==="boutique-panel"?(Y(!M),M&&cu()):b?.fire(ft.action)},!0),me.style.touchAction="none",me.addEventListener("touchmove",Ce=>{Ce.cancelable&&Ce.preventDefault()},{passive:!1}),me.addEventListener("contextmenu",Ce=>{Ce.button===2&&Ce.pointerType!=="touch"&&Ce.preventDefault()}),me.addEventListener("pointerdown",Ce=>{if(E!==null||(J=!1,Ce.button<0||Ce.button>2||C.size>=2))return;let ft=Ce.shiftKey||Ce.button===1||Ce.button===2;if((Ce.pointerType==="touch"||Ce.button>0)&&Ce.preventDefault(),me.setPointerCapture?.(Ce.pointerId),C.set(Ce.pointerId,{x:Ce.clientX,y:Ce.clientY,x0:Ce.clientX,y0:Ce.clientY,pan:ft}),C.size===1)lt=null,H=!1,pe=0,$e=ft?null:Ra(Ce.clientX,Ce.clientY),b?.press($e);else if(C.size===2){H=!0,$e=null,b?.press(null);let Ut=Array.from(C.values());pe=Math.hypot(Ut[0].x-Ut[1].x,Ut[0].y-Ut[1].y),Se=(Ut[0].x+Ut[1].x)*.5,Ue=(Ut[0].y+Ut[1].y)*.5;for(let ln of C.keys())me.setPointerCapture?.(ln)}me.classList.add("orbit-grab")}),me.addEventListener("pointermove",Ce=>{let ft=C.get(Ce.pointerId);if(!ft)return;let Ut=Ce.clientX-ft.x,ln=Ce.clientY-ft.y;if(ft.x=Ce.clientX,ft.y=Ce.clientY,C.size>1){let wn=Array.from(C.values()),Yi=Math.hypot(wn[0].x-wn[1].x,wn[0].y-wn[1].y),Zi=(wn[0].x+wn[1].x)*.5,Ei=(wn[0].y+wn[1].y)*.5;pe>12&&Yi>12&&(Aa(Zi-Se,Ei-Ue),we=co(we*pe/Yi,.29,2.38)),Se=Zi,Ue=Ei,pe=Yi;return}!H&&Math.hypot(ft.x-ft.x0,ft.y-ft.y0)>7&&(H=!0,b?.press(null),me.setPointerCapture?.(Ce.pointerId)),H&&(K=null,ft.pan||Ce.shiftKey?Aa(Ut,ln):(au(-Ut*.0086),Te+=ln*.006))});let Dt=Ce=>{let ft=C.delete(Ce.pointerId);if(b?.press(null),ft&&$e&&!H&&!C.size&&Ce.type==="pointerup"){let Ut=Ra(Ce.clientX,Ce.clientY);Ut&&Ut===$e&&(lt={action:Ut,x:Ce.clientX,y:Ce.clientY})}C.size||($e=null,me.classList.remove("orbit-grab"))};me.addEventListener("pointerup",Dt),me.addEventListener("pointercancel",Dt),me.addEventListener("lostpointercapture",Dt),me.addEventListener("wheel",Ce=>{Ce.preventDefault(),E===null&&(J=!1,K=null,we=co(we*Math.exp(Ce.deltaY*.0012),.29,2.38))},{passive:!1}),me.tabIndex=0,me.addEventListener("keydown",Ce=>{E===null&&((Ce.key.startsWith("Arrow")||Ce.key==="+"||Ce.key==="-")&&(J=!1),Ce.shiftKey&&Ce.key.startsWith("Arrow")?(Aa(Ce.key==="ArrowLeft"?36:Ce.key==="ArrowRight"?-36:0,Ce.key==="ArrowUp"?36:Ce.key==="ArrowDown"?-36:0),Ce.preventDefault()):Ce.key.startsWith("Arrow")?(Ce.key==="ArrowUp"||Ce.key==="ArrowDown"?Te+=Ce.key==="ArrowUp"?-.16:.16:au(Ce.key==="ArrowLeft"?-.2:.2),Ce.preventDefault()):Ce.key==="+"||Ce.key==="-"?(we=co(we*(Ce.key==="+"?.82:1.22),.29,2.38),Ce.preventDefault()):Ce.key==="Home"&&lu())})}function co(C,H,pe){return Math.max(H,Math.min(pe,C))}let hu=new D;function Sd(C){return C.project(_),[(C.x*.5+.5)*ue,(.5-C.y*.5)*be]}function u0(){return ke.filter((C,H)=>H<ke.length-1).map(([C,H])=>(hu.set(C,H,.032).applyMatrix4(st.matrixWorld).project(_),[(hu.x*.5+.5)*ue,(.5-hu.y*.5)*be]))}function nM(C){C.set(-.12,2.95,.06).applyMatrix4(w.matrixWorld).project(_)}function Td(){if(!en||((_t.visible?_t:an).getWorldPosition(q),q.project(_),q.z>1||q.z<-1))return null;let H=ve||n.getBoundingClientRect();return[H.left+(q.x*.5+.5)*H.width,H.top+(.5-q.y*.5)*H.height]}let h0=C=>{let H=Math.min(.1,(C-ba)/1e3||.016);if(document.hidden)return;if(E!==null){E=Math.min(fr,E+H),ba=C;let tn=lo(E);if(ee){let vs=String(E>1.02&&E<4.62);ee.dataset.visible!==vs&&(ee.dataset.visible=vs)}Fe+=(tn-Fe)*Math.min(1,H*4.4),P.animate?.(C),F?.(C/1e3),tu.value+=H,he=A.draw(h,Fe,.9,uu,C/1e3)??he,E===fr&&wa();return}let pe=N!==null||K||pn||Wn>0||Math.abs(st.rotation.x-Ai)>.025||Math.abs(Te-ie)+Math.abs(ne-$)+Math.abs(we-Re)>.001||Ee.distanceToSquared(De)>1e-6;if(!Tt&&C-ba<(pe&&!v?14:31))return;ba=C,st.rotation.x+=(Ai-st.rotation.x)*Math.min(1,H*(v?18:9)),jn.rotation.z=-co(st.rotation.x/(Math.PI*.5),0,1)*1.43,(!Number.isFinite(Sa)||Math.abs(Sa-st.rotation.x)>.035&&C-iu>102&&Math.abs(Ai-st.rotation.x)<.035||Math.abs(Sa-st.rotation.x)>.17&&C-iu>112)&&(y.shadowMap.needsUpdate=!0,P.boutique?.lighting.invalidateFlap(),Sa=st.rotation.x,iu=C);let Se=!!K,Ue=v?1:1-Math.exp(-H*9),$e=$,lt=ie,Dt=Re,Ce=Ee;if(K){let tn=K;tn.time+=H;let vs=v?1:Math.min(1,tn.time/tn.duration);Ue=Xh(vs),$e=tn.from.yaw,lt=tn.from.pitch,Dt=tn.from.zoom,Ce=tn.from.pan,vs===1&&(K=null)}let ft=ci.lerp($e,ne,Ue),Ut=ci.lerp(lt,Te,Ue),ln=ci.lerp(Dt,we,Ue),wn=Se||Ee.distanceToSquared(De)>1e-8;wn&&Ee.lerpVectors(Ce,De,Ue),(wn||Math.abs(ft-$)+Math.abs(Ut-ie)+Math.abs(ln-Re)>1e-4)&&($=ft,ie=Ut,Re=ln,ce()),o0(H),en&&(_t.visible?_t.getWorldPosition(q):an.getWorldPosition(q),q.project(_),je(Ge,q,70,70)),N!==null&&(N+=H,V&&P.boutique&&(P.boutique.panelHit.getWorldPosition(q),q.project(_),q.y+=.13,je(V,q,70,70),N>.32&&N<2.38&&Bi(V,!0,v,f,1.6)),N>=.67&&!M&&Y(!0),b&&M&&b.group.scale.setScalar(.971+.029*Xh((N-.67)/.88)),N>2.42&&(Bi(V,!1,v),N=null,b&&b.group.scale.setScalar(1))),b&&(b.refresh(),b.tick(H));let Yi=st.rotation.x>1.3&&_a>0&&(pn?.kind==="gift"&&pn.launched||en==="gift")?1:0,Zi=an.scale.x+(Yi-an.scale.x)*Math.min(1,H*7);if(an.visible=Zi>.012,an.scale.setScalar(Math.max(.001,Zi)),gs>0?(gs=Math.max(0,gs-H*.72),va.intensity=8*gs):va.intensity=st.rotation.x>1.3?.13:0,Wn>0&&!pn&&!en){Wn+=H*.78;let tn=su(Math.min(1,Wn));_t.visible=Wn<1,_t.position.set(-.1+.12*tn,ye+.018+Math.sin(tn*Math.PI)*.16,Ie+.49-1*tn),_t.rotation.set(-Math.PI*.5+.7*tn,0,-.1*(1-tn)),_t.scale.setScalar(.94),Wn>=1&&(Wn=0,Ai=.035,hd())}c0(C),v||(tu.value+=H);let Ei=J?{kind:"cassetta",distance:-w.localToWorld(q.set(0,ye+.64,.44)).applyMatrix4(_.matrixWorldInverse).z}:md.get(C,Re,pn?.kind||en||(Wn?"letter":null));gd=Ei.kind,Fe+=(Ei.distance-Fe)*Math.min(1,H*(v?18:3.75)),v||(P.animate?.(C),F?.(C/1e3)),he=A.draw(h,Fe,.87,uu,v?0:C/1e3)??{calls:y.info.render.calls,triangles:y.info.render.triangles},Tt=!1,b?.group.visible&&(!p||!pe)&&W()};return E!==null&&(Fe=lo(0,!0)),g||y.setAnimationLoop(h0),{...t?{freezeFrame(){y.setAnimationLoop(null)},frameRegisterForTest(C=null){cu(C),C&&($=ne,ie=Te,Re=we,Ee.copy(De),S=!1,ce(),h.updateMatrixWorld(!0))},brassForTest(C){b?.brassIntensityForTest(C),A.draw(h,Fe,.87,uu,0)},setLanternTest({shadows:C=!0,lights:H=!0,decor:pe=!0}={}){let Se=P.boutique?.lighting;if(Se){for(let Ue of Se.lanterns)Ue.userData.intensity??=Ue.intensity,Ue.intensity=H?Ue.userData.intensity:0,Ue.shadow.intensity=C?.93:0;for(let Ue of Se.accents)Ue.userData.intensity??=Ue.intensity,Ue.intensity=pe?Ue.userData.intensity:0;Tt=!0}}}:{},...r?{hitForPx:Ra,pressForTest(C){b?.press(C)},facePointsForTest(C){let H=b?.hits().find($e=>$e.userData.command===C&&!$e.material.transparent);if(!H)return[];H.geometry.computeBoundingBox();let pe=H.geometry.boundingBox,Se=(pe.max.x-pe.min.x)*.37,Ue=(pe.max.y-pe.min.y)*.28;return[[0,0],[-Se,-Ue],[-Se,Ue],[Se,-Ue],[Se,Ue]].map(([$e,lt])=>Sd(H.localToWorld(new D($e,lt,pe.max.z))))},pointForTest(C){let H=b?.hits().find(pe=>pe.userData.command===C);return H?Sd(H.getWorldPosition(new D)):null},zForTest(C){return b?.hits().find(H=>H.userData.command===C)?.parent.position.z}}:{},unlockRegister(){R||(R=!0,v?(Y(!0),f()):N=0,Tt=!0)},toggleEmpty(){!pn&&!en&&!Wn&&(_t.visible=!1,Ai=Ai>1?.035:Math.PI*.5,y.shadowMap.needsUpdate=!0,Tt=!0)},setGifts(C){_a=C,ad.forEach((H,pe)=>H.visible=pe<Math.min(C,3))},invite:r0,rotate:au,reset(){lu()},panBy:Aa,zoomBy(C){we=co(we*C,.29,2.38)},deliveryAnchor:Td,read(){en=null,_t.visible=!1,xa(!1),n.dataset.sequence="idle"},send(){xa(!1),Ai=Math.PI*.5,Wn=.001,gs=1},ping(){gs=.82},open(){Ai=Math.PI*.5,gs=.8},close(){!Wn&&!pn&&!en&&(Ai=.035,y.shadowMap.needsUpdate=!0,hd())},stats(){return{...he,focus:Fe,focused:gd,stage:n.dataset.sequence||"idle",yaw:$,pitch:ie,eye:_.position.toArray(),shopEye:P.root.worldToLocal(_.position.clone()).toArray(),zoom:Re,pan:Ee.toArray(),mailbox:{scale:w.scale.x,at:w.position.toArray()},flag:jn.rotation.z,flap:st.rotation.x,letter:_t.visible?_t.position.toArray():null,deliveryAnchor:Td(),guide:ya.visible,cinema:o,boutique:a,shopMenu:M,townBuildings:x.userData.focusVolumes.length,shadowSize:Tn.shadow.mapSize.x,tray:an.visible?an.position.toArray():null,board:ct(),flapShape:u0(),ui:b?.state(),reindeer:I?.userData.reindeer??0,lanterns:P.boutique?.lighting.lanterns.length??0,decorLights:P.boutique?.lighting.accents.length??0,aligned:w.getWorldQuaternion(new Rn).angleTo(P.root.getWorldQuaternion(new Rn))}}}}var qh=new Map,ds,xm,ym=-1/0;function L_(){try{ds??=new(window.AudioContext||window.webkitAudioContext),ds.state==="suspended"&&ds.resume().catch(()=>{}),xm??=fetch("audio/magia.m4a").then(n=>{if(!n.ok)throw Error("audio");return n.arrayBuffer()}).then(n=>ds.decodeAudioData(n)).catch(()=>null)}catch{}}function kc(){if(!zc)return;let n=performance.now();if(!(n-ym<1e3)){if(ym=n,!ds||ds.state!=="running"){hi("magia");return}xm?.then(e=>{if(!zc||!e)return;let t=ds.createBufferSource(),i=ds.createGain();t.buffer=e,i.gain.value=.68,t.connect(i).connect(ds.destination),t.start()})}}var D_={magia:.58,sportello:.63,busta:.62,lettera:.69,nastro:.61,strappo0:.65,strappo1:.65,strappo2:.65,campana:.53,vento:.46},zc=!1,U_=0;function Vc(n){if(zc=n,n)L_(),hi("vento");else for(let e of qh.values())for(let t of e)t.pause(),t.currentTime=0}function hi(n){if(zc){n==="strappo"&&(n="strappo"+U_++%3);try{let e=qh.get(n);e||(e=[],qh.set(n,e));let t=e.find(i=>i.paused||i.ended);if(!t){if(e.length>1)return;t=new Audio("audio/"+n+".m4a"),t.preload="auto",t.loop=n==="vento",t.volume=D_[n]??.55,e.push(t)}t.currentTime=0,t.play().catch(()=>{})}catch{}}}var eo=(n,e,t)=>Math.max(e,Math.min(n,t)),Yh=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[c,l]=t[r];a>e!=l>e&&n<(c-o)*(e-a)/(l-a)+o&&(i=!i)}return i};function N_(n,e){let t=[["#e9c769","#f8e3a9","#c59b49"],["#f5eacb","#bc201c","#426b4c"],["#9b3b40","#d09186","#572632"]][e%3];if(n.fillStyle=t[0],n.fillRect(0,0,420,540),e%3===0)for(let o=-3;o<420;o+=21)n.fillStyle=t[1],n.fillRect(o,0,9,540),n.fillStyle="#ffedb9a2",n.fillRect(o+10,0,2,540),n.fillStyle="#ad772d50",n.fillRect(o+16,0,2,540);let i=e%3===1?97:45;for(let o=20;o<540;o+=i)for(let a=16;a<420;a+=i*1.03){let c=a+o%3*8,l=o;if(n.save(),n.translate(c,l),e%3===1)n.rotate(Math.sin(a*o)*.86),n.fillStyle=t[1],n.beginPath(),n.arc(-13,15,12,0,7),n.arc(17,11,11,0,7),n.fill(),n.strokeStyle=t[2],n.lineWidth=2.7,n.beginPath(),n.moveTo(-13,7),n.quadraticCurveTo(-7,-8,11,-22),n.quadraticCurveTo(20,-12,17,5),n.stroke(),n.fillStyle="#ff6761",n.beginPath(),n.arc(-16,10,3.8,0,7),n.arc(14,7,3.3,0,7),n.fill();else if(e%3===2)n.strokeStyle=t[1],n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-21,-15,-15,-22,0,-3),n.bezierCurveTo(13,-22,20,-16,0,0),n.lineTo(7,13),n.moveTo(0,0),n.lineTo(-8,11),n.stroke();else{n.strokeStyle="#ffebae87",n.lineWidth=1.5,n.beginPath();for(let u=0;u<5;u++){let d=u*2.513,m=Math.sin(d)*4.7,f=Math.cos(d)*4.7;u?n.lineTo(m,f):n.moveTo(m,f)}n.closePath(),n.stroke()}n.restore()}let s=7123;for(let o=0;o<10300;o++){s=Math.imul(s,1664525)+1013904223>>>0;let a=s%420,c=(s>>>14)%540;n.fillStyle=o%2?"#ffffff30":"#48292839",n.fillRect(a,c,o%3===0?2:1,o%3===0?2:1)}let r=n.createRadialGradient(174,151,35,211,228,330);r.addColorStop(0,"#fff4d014"),r.addColorStop(1,"#481b1f3a"),n.fillStyle=r,n.fillRect(0,0,420,540)}var Gc=(n,e)=>{n.beginPath();for(let t=0;t<e.length;t++){let[i,s]=e[t];t?n.lineTo(i*420,s*540):n.moveTo(i*420,s*540)}n.closePath()},F_=n=>1-(1-n)**3,Hc=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),Is=(n,e,t)=>n+(e-n)*t;function B_(n){let[e,t,i]=n%3===2?["#172748","#414e71","#121b2c"]:["#771e25","#d9504c","#5e191f"],s="M211 -20 Q219 103 210 253 Q215 400 213 550",r="M-12 272 Q157 269 219 258 T440 263",o="M211 259C183 232 159 203 174 200C197 190 205 232 211 259C239 208 266 195 278 209C283 230 254 248 214 259M208 267C201 301 161 331 156 370M215 263Q247 294 255 354";return'<svg viewBox="0 0 420 540" preserveAspectRatio="none" style="overflow:visible" aria-hidden="true"><defs><linearGradient id="silk'+n+'"><stop stop-color="'+e+'"/><stop offset=".45" stop-color="'+t+'"/><stop offset="1" stop-color="'+i+'"/></linearGradient></defs><g data-bound><path d="'+s+r+o+'" fill="none" stroke="#351c2b85" stroke-width="14" stroke-linecap="round"/><path d="'+s+r+o+'" fill="none" stroke="url(#silk'+n+')" stroke-width="9" stroke-linecap="round"/><circle fill="'+t+'" cx="211" cy="260" r="7"/></g><path data-loose d="" fill="none" stroke="url(#silk'+n+')" stroke-width="11" stroke-linecap="round" style="filter:drop-shadow(0 3px 1px #351c2b75)"/></svg>'}function Zh(n,e,t){let i=[],s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[Math.max(0,r-1)],c=n[Math.min(r+1,n.length-1)],l=c[0]-a[0],u=(c[1]-a[1])*540/420,d=Math.hypot(l,u)||1,m=-u/d,f=l/d*420/540,g=.79+.17*Math.sin(r*2.85+e*.53)+.14*Math.sin(r*5.61+e*1.72),v=Math.min(1,.27+r*.32,.28+(n.length-1-r)*.37),p=t*g*v;i.push([o[0]+m*p,o[1]+f*p]),s.unshift([o[0]-m*p*(.91+.22*Math.sin(r*4.22+e)),o[1]-f*p*(.91+.22*Math.sin(r*4.22+e))])}return[...i,...s]}function O_(n,e,t){let i=Math.max(2,Math.ceil(Hc(n,e)/.028));return Array.from({length:i+1},(s,r)=>{let o=r/i,a=Math.sin(Math.PI*o)*.014;return[Is(n[0],e[0],o)+Math.sin(r*2.31+t)*a,Is(n[1],e[1],o)+Math.sin(r*1.47+t)*a]})}function _m({host:n,gift:e,pack:t,reveal:i,onChange:s,onSound:r,onOpen:o}){let a=document.createElement("div");a.className="unbox-paper",a.innerHTML='<div class="paper-face"><div id="reveal" class="underwrap"></div><canvas class="wrap-canvas" width="420" height="540" aria-label="Carta del regalo da strappare"></canvas><div class="fiber"></div><div class="silk">'+B_(t)+'</div></div><div class="scrap-field" aria-hidden="true"></div>';let c=a.querySelector("#reveal");i!=null&&c.replaceChildren(i),i instanceof HTMLImageElement&&(a.style.aspectRatio=String(eo(i.naturalWidth/i.naturalHeight,.72,1.35)),c.classList.add("underwrap-photo")),n.replaceChildren(a);let l=a.querySelector("canvas"),u=l.getContext("2d"),d=a.querySelector(".silk"),m=a.querySelector(".scrap-field"),f=d.querySelector("[data-bound]"),g=d.querySelector("[data-loose]");l.style.filter="none";let v=document.createElement("canvas"),p=174;v.width=420+p*2,v.height=540+p*2,v.setAttribute("aria-hidden","true"),Object.assign(v.style,{pointerEvents:"none",position:"absolute",width:v.width/420*100+"%",height:v.height/540*100+"%",left:-p/420*100+"%",top:-p/540*100+"%",zIndex:3}),l.parentElement.append(v);let h=v.getContext("2d"),_=document.createElement("canvas");_.width=420,_.height=540,N_(_.getContext("2d"),Math.max(0,t-1));let y=_.toDataURL("image/webp",.78);e.scraps??=[];let x=matchMedia("(prefers-reduced-motion: reduce)").matches,P=null,A=e.scraps.length,F=0,I=0;function b($){$.length<3||(Gc(u,$),u.globalCompositeOperation="destination-out",u.fill(),u.globalCompositeOperation="source-over")}function M($=null){if(u.clearRect(0,0,420,540),!e.opened){u.drawImage(_,0,0),u.strokeStyle="#ffefd0",u.lineWidth=4.5;for(let ne of e.scraps)Gc(u,ne),u.stroke();$&&(Gc(u,$),u.stroke());for(let ne of e.scraps)b(ne);$&&b($)}}function L(){let $=0;for(let ne=0;ne<20;ne++)for(let ie=0;ie<15;ie++)e.scraps.some(Te=>Yh((ie+.5)/15,(ne+.5)/20,Te))&&$++;return $/300}function G(){let $=L();!e.opened&&$>.9&&(e.opened=!0,M(),o()),a.dataset.phase=e.opened?"done":e.ribbon?"paper":"ribbon",a.dataset.progress=String(e.opened?1:$),c.setAttribute("aria-hidden",String(!e.opened&&$===0)),s(e.opened?100:Math.round($*100),e.opened,e.ribbon)}function W($,ne,ie,Te=!0){if($.length<3)return;m.childElementCount>15&&m.firstElementChild.remove();let Re=document.createElement("i"),we=$.reduce((me,Ge)=>me+Ge[0],0)/$.length,Fe=$.reduce((me,Ge)=>me+Ge[1],0)/$.length,he=(ie?.[0]??we)>.53?1:(ie?.[0]??we)<.47?-1:ne%2?1:-1;Re.style.clipPath="polygon("+$.map(([me,Ge])=>(me*100).toFixed(3)+"% "+(Ge*100).toFixed(3)+"%").join(",")+")",Object.assign(Re.style,{backgroundImage:"url("+y+")",filter:"drop-shadow(1px 3px 2px #331e1c85)",animation:"none",transformOrigin:we*100+"% "+Fe*100+"%"});let ve=(he>0?1.13:-.13)-we,O=eo(.24+ne%6*.2,0,1.12)-Fe,ze=(23+ne%4*19)*he,xe=ie?"translate("+(ie[0]-we)*55+"%,"+(ie[1]-Fe)*55+"%) rotate("+ze*.44+"deg) scale(.92)":"translate(0,0)",Le="translate("+ve*100+"%,"+O*100+"%) rotate("+ze+"deg) scale(.72,.58)";Re.style.transform=Le,m.append(Re),!x&&Te&&Re.animate([{transform:xe,opacity:.95},{transform:Le,opacity:.93}],{duration:432+ne%3*54,easing:"cubic-bezier(.16,.71,.29,1)",fill:"forwards"})}function R(){h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,v.width,v.height)}function N($,ne){if(R(),!ne||ne.length<3||!$?.moved)return;let ie=$.start,Te=$.last,Re=ne.reduce((Pe,U)=>Pe+U[0],0)/ne.length*420,we=ne.reduce((Pe,U)=>Pe+U[1],0)/ne.length*540,Fe=(Te[0]-ie[0])*420,he=(Te[1]-ie[1])*540,ve=Math.hypot(Fe,he)||1,O=Math.atan2(he,Fe),ze=Math.min(1,ve/170),xe=18+52*ze,Le=Fe/ve*(xe+ve*.2),me=he/ve*(xe+ve*.2)-11;h.save(),h.translate(p+Re+Le,p+we+me),h.rotate(O),h.scale(-(.42+.24*ze),.88+.1*ze),h.rotate(-O),h.translate(-Re,-we),Gc(h,ne),h.shadowColor="#36241491",h.shadowBlur=15,h.shadowOffsetX=4,h.shadowOffsetY=9;let Ge=h.createLinearGradient(Re-55,we-65,Re+58,we+78);Ge.addColorStop(0,"#c8ac75"),Ge.addColorStop(.21,"#eee0bc"),Ge.addColorStop(.6,"#fffae7"),Ge.addColorStop(.86,"#e3cf9f"),Ge.addColorStop(1,"#c1a676"),h.fillStyle=Ge,h.fill(),h.shadowBlur=0,h.shadowColor="transparent",h.strokeStyle="#fff6d8",h.lineWidth=2,h.stroke(),h.clip(),h.globalAlpha=.13,h.drawImage(_,0,0),h.globalAlpha=.13,h.strokeStyle="#9f8c65",h.lineWidth=1;for(let Pe=-1;Pe<30;Pe++){let U=Pe*19;h.beginPath(),h.moveTo(0,U),h.quadraticCurveTo(Re*.74,U-10,420,U+9),h.stroke()}h.restore()}function V($){let ne=l.getBoundingClientRect();return[eo(($.clientX-ne.left)/ne.width,-.26,1.26),eo(($.clientY-ne.top)/ne.height,-.22,1.22)]}function Y($){return $[0]>=-.035&&$[0]<=1.035&&$[1]>=-.035&&$[1]<=1.035&&!e.scraps.some(ne=>Yh($[0],$[1],ne))}function z($=1,ne=[-.14,1.14]){let ie=1-$,Te=Is(ne[0]*420,-63,$),Re=Is(ne[1]*540,576,$),we=Is(210,5,$),Fe=Is(260,545,$);f.style.opacity=String(Math.max(0,1-$*2.6)),g.style.opacity=String(.84+.16*ie),g.setAttribute("d","M"+(we+21*ie)+" "+(Fe-123*ie)+" Q"+(we+(Te-we)*.39+58*ie)+" "+(Fe+(Re-Fe)*.28)+" "+Te+" "+Re)}function q($){if(e.ribbon||e.opened)return;if(e.ribbon=!0,r("nastro"),G(),x){z();return}let ne=performance.now();function ie(Te){let Re=eo((Te-ne)/520,0,1);z(F_(Re),$),Re<1&&a.isConnected&&(I=requestAnimationFrame(ie))}cancelAnimationFrame(I),I=requestAnimationFrame(ie)}function oe(){F||(F=requestAnimationFrame(()=>{if(F=0,!P||!e.ribbon||!P.moved)return;let $=Zh(P.points,A,P.width);M($),N(P,$)}))}function Z($){if(e.opened||P||$.button>0)return;let ne=V($);!e.ribbon&&Math.abs(ne[0]-.51)>.15&&Math.abs(ne[1]-.49)>.12||($.preventDefault(),P={id:$.pointerId,start:ne,last:ne,points:[ne],moved:!1,elapsed:0,width:.104+Math.sin(A*2.42)*.024,hasPaper:e.ribbon&&Y(ne)},a.setPointerCapture?.($.pointerId))}function ue($){let ne=P;if(!ne||$.pointerId!==ne.id)return;let ie=V($),Te=Hc(ne.start,ie);if(!e.ribbon){ne.last=ie,ne.moved=Te>.035,ne.moved&&z(eo(Te*1.65,0,.62),ie),Te>.22&&(q(ie),P=null);return}if(!ne.hasPaper){if(!Y(ie))return;ne.hasPaper=!0,ne.start=ne.last=ie,ne.points=[ie];return}if(Te<.048&&!ne.moved)return;let Re=Hc(ne.last,ie);if(Re<.018)return;ne.moved||(ne.moved=!0,r("strappo"));let we=Math.ceil(Re/.034);for(let Fe=1;Fe<=we;Fe++)ne.points.push([Is(ne.last[0],ie[0],Fe/we),Is(ne.last[1],ie[1],Fe/we)]);ne.points.length>145&&(ne.points=ne.points.filter((Fe,he)=>he%2===0)),ne.last=ie,oe()}function be($,ne){$.length<5||(e.scraps.push($),W($,A++,ne),M(),G())}function te($){let ne=P;if(!(!ne||$.pointerId!==ne.id)){if(P=null,cancelAnimationFrame(F),F=0,R(),!e.ribbon){ne.moved&&Hc(ne.start,ne.last)>.11?q(ne.last):(f.style.opacity="1",g.setAttribute("d",""));return}ne.moved?be(Zh(ne.points,A,ne.width),ne.last):M()}}return a.addEventListener("pointerdown",Z),a.addEventListener("pointermove",ue),a.addEventListener("pointerup",te),a.addEventListener("pointercancel",te),a.addEventListener("lostpointercapture",te),e.ribbon&&z(),e.scraps.slice(-12).forEach(($,ne)=>W($,Math.max(0,A-12)+ne,null,!1)),M(),G(),{step(){if(e.opened)return;if(!e.ribbon){q([.51,.49]);return}let $=.075,ne=-1;for(let Te=0;Te<20;Te++){let Re=.025+Te*.05,we=0;for(let Fe=.025;Fe<1;Fe+=.05)e.scraps.some(he=>Yh(Fe,Re,he))||we++;we>ne&&(ne=we,$=Re)}let ie=O_([-.15,$],[1.14,$+Math.sin(A)*.023],A);r("strappo"),be(Zh(ie,A,.137),[1.05,$])}}}function Mm({guideRead:n,selected:e,name:t,score:i,sent:s,gifts:r,opened:o,christmas:a,actionsOpen:c}){if(!n)return{anchor:"mailbox",button:"start",scene:"Viola e Roby, toccate la cassetta: c\u2019\xE8 una cartolina per voi!",short:"Gira la mia cartolina"};if(!e)return{anchor:"register",button:null,scene:"Viola e Roby, ora scegliete il vostro nome per continuare.",short:"Scegli Viola o Roby"};let l=(d,m)=>({anchor:d?"register":"",button:d,scene:d?"Viola e Roby, continuate la vostra avventura di Natale!":"",short:m}),u=d=>d+(d===1?" azione":" azioni");return i>=3&&!s?l("letter","\xC8 ora di scrivere la tua letterina!"):r>o?a?l("gifts","Scegli un pacco da scartare!"):c&&i<10?l("actions","Pacchi il 25 dicembre. Un\u2019altra azione?"):l("gifts","I pacchi si aprono il 25 dicembre"):c?i<3?l("actions","Letterina: ancora "+u(3-i)):i<5?l("actions","Primo pacco: ancora "+u(5-i)):l(i<10?"actions":null,i<10?"Ogni gentilezza fa arrivare un pacco":"Dieci gentilezze! Buon Natale, "+t+"!"):l(null,r?"Buon Natale, "+t+"!":"Le buone azioni sono finite. Buon Natale!")}function bm(n,e=!1){let t=new URL(n);return t.searchParams.delete("regia"),t.searchParams.delete("slitta"),t.searchParams.set("bottega","1"),t.searchParams.set("intro","1"),e&&t.searchParams.set("prova","1"),t.hash="",t.href}function Jh({boutique:n,demo:e,sleighTour:t,cinema:i,requested:s,reduced:r,seen:o}){return!n||t||i||s==="0"||r?!1:s==="1"||!e&&!o}var da=n=>n.postcardRevision===1;function Sm(n,e=!0,t=da(n)){return e&&!t?"postcard":"empty"}var Tm=n=>{n.postcardRevision=1,n.guideRead=!0};var wm=()=>'<div class="postcard-space"><div class="postcard-turn" data-face="back" data-arrival="true"><div class="postcard-front" aria-hidden="true"><img src="cartolina-fronte-42.webp" alt="Illustrazione originale della cartolina di Babbo Natale"></div><div class="postcard-back"><div class="postcard-hand"><p>Cari Viola e Roby,</p><p>Ogni vostra buona azione accende una luce al Polo Nord. Ditelo a un grande: la segner\xE0 per voi.</p><p>A tre azioni, imbucate la letterina. Alla quinta arriva il primo pacco, poi uno per azione fino alla decima. Si aprono il 25 dicembre!</p><p class="postcard-sign">Con affetto, Babbo Natale</p></div><div class="postcard-route"><img src="francobollo-polo-nord.svg" alt="Francobollo delle Poste del Polo Nord con un abete nella neve"><span class="postmark" aria-hidden="true">POLO NORD<br>25 XII</span><p>A Viola<br>e Roby</p><i></i><i></i><i></i></div></div></div></div><div class="postcard-tools"><button id="turn-postcard" class="quiet" type="button" aria-pressed="false" disabled>\u21BB &nbsp; Mostra il fronte</button></div>';function Am(n,e=!1){let t=n.querySelector(".postcard-turn"),i=n.querySelector("#turn-postcard");if(!t||!i)return;let s=t.querySelector(".postcard-front"),r=t.querySelector(".postcard-back");function o(){t.dataset.arrival="false",i.disabled=!1}e?o():(t.addEventListener("animationend",o,{once:!0}),setTimeout(o,1360)),i.addEventListener("click",()=>{let a=t.dataset.face!=="front";t.dataset.face=a?"front":"back",s.setAttribute("aria-hidden",String(!a)),r.setAttribute("aria-hidden",String(a)),i.setAttribute("aria-pressed",String(a)),i.textContent=a?"\u21BB  Mostra il messaggio":"\u21BB  Mostra il fronte"})}var pr=["Finire i compiti prima di andare a danza aerea","Non alzare la mano quando i miei compagnetti dimenticano qualcosa","Fare i miei esercizi","Aiutare mamma a sparecchiare la tavola","Sistemare la casa ogni giorno","Terminare il quadretto a punto croce durante le vacanze di Natale","Pulire i giochi del giardino visto che c\u2019\xE8 una bella giornata","Annaffiare le piante di casa","Aiutare mio fratello quando \xE8 in difficolt\xE0","Completare i regali di Natale per la mia famiglia"],fs=pr.length,Wc="propositi-2026",$h=(n,e)=>Math.min(fs,(n.previousActionCredit?.[e]??0)+n.actionIds.filter(t=>n.kids[e].done.includes(t)).length);function Em(n,e){if(n.actionRevision===Wc)return n;let t=Array.isArray(n.archivedActions)?n.archivedActions:[],i=n.actions.map((r,o)=>({label:r,id:n.actionIds[o]})),s=Math.max(-1,...[...i,...t].map(r=>Number.isSafeInteger(r?.id)?r.id:-1),...e.flatMap(r=>n.kids[r].done.filter(Number.isSafeInteger)));return n.previousActionCredit=Object.fromEntries(e.map(r=>[r,$h(n,r)])),n.archivedActions=[...t,...i],n.actions=[...pr],n.actionIds=pr.map((r,o)=>s+o+1),n.actionRevision=Wc,n}var Je=n=>document.querySelector(n),Ti=["Viola","Roby"],z_="Europe/Rome",jh=new URLSearchParams(location.search),rn=Je("#modal"),$c=Je("#body"),ps=jh.get("prova")==="1",Im=!1,dn=!0,Lm=dn&&jh.get("slitta")==="1",Dm=ps?"posta-della-vigilia-prova-v2":"posta-della-vigilia-v1",Um=ps?sessionStorage:localStorage,k_=()=>({version:1,actionRevision:Wc,seen:!1,guideRead:!1,who:Ti[0],actions:[...pr],actionIds:pr.map((n,e)=>e),pin:null,sound:!0,kids:Object.fromEntries(Ti.map(n=>[n,{done:[],earned:0,letter:"",sent:!1,gifts:{}}]))});function V_(n){let e=new Set,t=Array.isArray(n.actionIds)?n.actionIds:[],i=n.actions.flatMap((c,l)=>{let u=Number.isSafeInteger(t[l])&&t[l]>=0?t[l]:l;return typeof c!="string"||!c.trim()||e.has(u)?[]:(e.add(u),[{label:c,id:u,order:l}])}),s=c=>Ti.reduce((l,u)=>l+Number(n.kids[u]?.done?.includes(c)??!1),0),r=Math.max(-1,...i.map(c=>c.id),...Array.isArray(n.archivedActions)?n.archivedActions.map(c=>Number.isSafeInteger(c?.id)?c.id:-1):[]),o=[...i].sort((c,l)=>s(l.id)-s(c.id)||c.order-l.order),a=o.slice(0,fs).sort((c,l)=>c.order-l.order);o.length>fs&&(n.archivedActions=[...Array.isArray(n.archivedActions)?n.archivedActions:[],...o.slice(fs).map(({id:c,label:l})=>({id:c,label:l}))]);for(let c=a.length;c<fs;c++)a.push({label:pr[c],id:r+c+1});return n.actions=a.map(c=>c.label),n.actionIds=a.map(c=>c.id),n}var Oe=k_(),so=!1,Ls=null,Oi=!1,ki=!1,zi=!1,Kh="",Un=null,Dn=0,Cm,qc=!0;try{let n=Um.getItem(Dm);if(n){let e=JSON.parse(n);e.version===1&&e.kids&&Array.isArray(e.actions)&&Ti.includes(e.who)&&(Oe=Em(V_(e),Ti),Oe.guideRead??=Oe.seen,ki=ps&&!!e.demoDay)}}catch{qc=!1}var Nm=()=>{let n=new Intl.DateTimeFormat("it-IT",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:z_}).formatToParts(new Date);return["year","month","day"].map(e=>n.find(t=>t.type===e).value).join("-")},mr=()=>ps||Ls!==null,Fm="2026-12-25",Yc=()=>mr()?ki:Nm()>=Fm,to=()=>mr()||Nm()<=Fm;function Vi(n){let e=Je("#toast");e.textContent=n,e.classList.add("shown"),clearTimeout(Cm),Cm=setTimeout(()=>e.classList.remove("shown"),3100)}function di(){if(Ls)return!0;try{return ps&&(Oe.demoDay=ki),Um.setItem(Dm,JSON.stringify(Oe)),qc=!0,!0}catch{return qc=!1,Vi("Questo browser non riesce a salvare i progressi."),!1}}var Gi=(n=Oe.who)=>Oe.kids[n],Hn=(n=Oe.who)=>$h(Oe,n),Hi=(n=Oe.who)=>Math.max(0,Hn(n)-4),io=n=>String(n??"").replace(/[<>&"']/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[e]),G_=n=>'<p class="kicker">'+n+"</p>";function Bm(){let n=Oe.who,e=Hi(),t=Gi();return Mm({guideRead:dn?Xi:Oe.guideRead,selected:Oe.seen,name:n,score:Hn(),sent:t.sent,gifts:e,opened:Array.from({length:e},(i,s)=>t.gifts[s+1]?.opened).filter(Boolean).length,christmas:Yc(),actionsOpen:to()})}var Om=!1;try{Om=sessionStorage.getItem("vigilia-intro-33")==="seen"}catch{}var zm={boutique:dn,demo:ps,sleighTour:Lm,cinema:Im,requested:jh.get("intro"),seen:Om},Qh=Jh({...zm,reduced:!1}),no=null,Xi=dn&&da(Oe)&&!Qh,Xc=!1;function gr(){let n=Je("#santa-cue");if(!n)return;let e=Bm(),t=rn.open||zi?"":no?"delivery":e.anchor,i=t?no==="package"?"Tocca il pacco sullo sportello.":no==="postcard"?"Viola e Roby, toccate la cartolina sullo sportello.":no?"Tocca la busta per aprirla.":e.scene:"",s=n.querySelector("span"),r=s.textContent;n.dataset.anchor!==t&&(n.dataset.anchor=t),i||Bi(n,!1),document.body.classList.contains("no-webgl")&&n.dataset.anchor!=="delivery"&&Bi(n,!1),i&&r!==i&&(s.textContent=i,r&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(s.getAnimations?.().forEach(o=>o.cancel()),s.animate?.([{opacity:.32,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],{duration:270,easing:"cubic-bezier(.22,.7,.21,1)"})))}function $n(){document.body.classList.toggle("post-seen",Oe.seen),document.body.classList.toggle("first-post-opened",!dn||Xi),Je("#boardFace").inert=dn&&!Xi;let n=Oe.who,e=Hn(),t=Hi();Je("#profiles").hidden=!dn&&!Oe.seen,Ti.forEach(s=>Je("#"+s).setAttribute("aria-pressed",String(Oe.seen&&s===n))),Je("#score").textContent=Oe.seen?e:"\u2013",Je("#count").textContent=Oe.seen?t:"\u2013",Je("#stars").textContent="\u2605".repeat(Math.min(5,e))+"\u2606".repeat(Math.max(0,5-e));let i=Bm();Je("#next").textContent=i.short,Je("#boardFace").dataset.santaNext=i.button??"",Je("#letter").textContent=Gi().sent?"Lettera spedita":"La mia letterina",Un?.setGifts(t),Je("#sound").setAttribute("aria-pressed",String(Oe.sound)),Je("#sound").setAttribute("aria-label",(Oe.sound?"Disattiva":"Attiva")+" suono"),so&&Z_(),gr()}function Wi(n,e,t){Kh=n,Dn++,rn.dataset.view=n,$c.innerHTML=G_(n==="adult"?"Area riservata \xB7 Ufficio dei grandi":"Ufficio postale \xB7 Polo Nord")+'<h2 id="modal-title">'+e+"</h2>"+t,rn.open||rn.showModal(),rn.scrollTop=0,rn.scrollLeft=0,gr()}function on(n,e){Je(n).addEventListener("click",e)}on("#close",()=>rn.close());rn.addEventListener("close",()=>{Kh==="postcard"&&dn&&!Xi&&da(Oe)&&(Xi=!0,$n(),Un?.unlockRegister(),Un||(Bi(Je("#flat-register-magic"),!0,matchMedia("(prefers-reduced-motion: reduce)").matches,kc,1.35),document.body.classList.add("first-register-reveal"))),Kh="",delete rn.dataset.view,Dn++,Oi=!1,Un?.close(),document.body.classList.remove("flap-open","flap-opening"),gr()});window.addEventListener("pagehide",()=>Oi=!1);var pa=(n=0)=>{n&&hi("campana")};on("#sound",()=>{Oe.sound=!Oe.sound,Vc(Oe.sound),di(),$n(),Oe.sound&&hi("campana")});Oe.sound&&document.addEventListener("pointerup",function n(e){e.target.closest("#sound")||(document.removeEventListener("pointerup",n),Oe.sound&&Vc(!0))},{passive:!0});function km(){da(Oe)||(Tm(Oe),di());let e=wm()+'<div class="form-row santa-choose"><button id="beginV" class="cta">Sono Viola</button><button id="beginR" class="cta">Sono Roby</button></div>'+'<details class="settings"><summary>Le 10 buone azioni</summary><ol class="actions-list">'+Oe.actions.map(t=>"<li>"+io(t)+"</li>").join("")+"</ol></details>";$n(),Wi("postcard","Una cartolina da Babbo Natale",e),Am($c,matchMedia("(prefers-reduced-motion: reduce)").matches);for(let[t,i]of[["#beginV","Viola"],["#beginR","Roby"]])on(t,()=>{Oe.seen=!0,Oe.who=i,di(),$n(),rn.close(),pa(1)})}var qi=null;function vr(n,e="letter"){if(zi||qi||rn.open||dn&&!Xi&&e!=="guide")return;Xc=!1,zi=!0,gr();let t=Je("#delivery"),i=Je("#stage"),s=Je("#read-envelope");hi("sportello");let r=()=>new Promise(o=>{let a=matchMedia("(prefers-reduced-motion: reduce)").matches;t.classList.remove("flying","waiting","gift","postcard"),t.offsetWidth,t.classList.toggle("gift",e==="gift"),t.classList.toggle("postcard",e==="guide"),i.classList.add("arrival"),document.body.classList.add("flap-opening"),setTimeout(()=>{document.body.classList.add("flap-open"),e!=="guide"&&hi("busta")},a?68:415),e!=="guide"&&t.classList.add("flying"),setTimeout(()=>{t.classList.remove("flying"),t.classList.add("waiting"),i.classList.remove("arrival"),o()},a?272:e==="guide"?850:1480)});(Un?.invite(e,()=>{e!=="guide"&&hi("busta")})??r()).then(()=>{zi=!1,qi=n,no=e==="gift"&&Hi()>0?"package":e==="guide"?"postcard":"envelope";let o=e==="gift"?"Guarda i pacchi":e==="guide"?"Gira la cartolina di Babbo Natale":"Apri la busta";s.setAttribute("aria-label",o),s.querySelector("span").textContent=o,s.hidden=!1,gr()}).catch(()=>{zi=!1,gr()})}function Vm(n){let e=qi,t=Je("#read-envelope").getBoundingClientRect(),i=Un?.deliveryAnchor();if(qi=null,no=null,gr(),Je("#read-envelope").hidden=!0,Je("#delivery").classList.remove("waiting","flying","gift","postcard"),Un?.read(),n&&e){hi("lettera");let s=(i?.[0]??t.left+t.width*.5)-window.innerWidth*.5,r=(i?.[1]??t.top+t.height*.5)-window.innerHeight*.5;rn.style.setProperty("--letter-dx",s+"px"),rn.style.setProperty("--letter-dy",r+"px"),e()}else Un?.close(),document.body.classList.remove("flap-open","flap-opening")}on("#read-envelope",()=>Vm(!0));document.addEventListener("keydown",n=>{n.key==="Escape"&&qi&&Vm(!1)});on("#start",()=>vr(km,"guide"));for(let n of Ti)on("#"+n,()=>{Oe.who=n,Oe.seen=!0,di(),$n(),pa()});var ed=n=>()=>{if(!Oe.seen){Vi("Scegli Viola o Roby sul pannello.");return}n()},Gm=n=>Oe.previousActionCredit?.[n]?'<p class="adult-note">Nel totale ci sono anche '+Oe.previousActionCredit[n]+" azioni della lista precedente.</p>":"";function td(){let n=Oe.who;Wi("actions","Le buone azioni di "+n,'<p class="status">'+Hn()+" su 10 confermate.</p>"+Gm(n)+'<p class="santa-whisper"><b>Babbo Natale:</b> scegli una gentilezza dalla lista. Quando l\u2019hai fatta, raccontala a un grande: la segner\xE0 lui o lei.</p><ul class="actions-list">'+Oe.actions.map((e,t)=>"<li>"+(Gi().done.includes(Oe.actionIds[t])?"\u2605":"\u2606")+" &nbsp; "+io(e)+"</li>").join("")+"</ul>")}on("#actions",ed(()=>vr(td)));function nd(){let n=Oe.who,e=Gi();if(Hn()<3&&!e.sent){Wi("locked","La cassetta \xE8 ancora chiusa","<p>Fai brillare <b>3 buone azioni</b> per poter imbucare la tua letterina. Ne hai "+Hn()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),on("#todolist",td);return}if(e.sent){Wi("letter","\xC8 partita per il Polo Nord",'<p class="status">\u2726 &nbsp; Lettera di '+n+' imbucata.</p><p style="white-space:pre-wrap">'+io(e.letter)+'</p><p class="script">Con affetto, '+n+'</p><p class="adult-note">La letterina resta qui nel gioco, non viene inviata online.</p>');return}Wi("letter","Caro Babbo Natale\u2026",'<form id="compose"><label for="message">Che cosa vorresti trovare sotto l\u2019albero, '+n+'?</label><textarea id="message" maxlength="1600" required placeholder="Quest\u2019anno per Natale mi piacerebbe\u2026">'+io(e.letter)+'</textarea><p class="script">Con affetto, '+n+'</p><button class="cta" type="submit">\u2709 &nbsp; Imbuca la letterina</button></form>'),Je("#message").addEventListener("input",t=>{e.letter=t.target.value,di()}),Je("#compose").onsubmit=t=>{t.preventDefault();let i=Je("#message").value.trim();if(!i){Je("#message").focus();return}if(Hn(n)<3){nd();return}e.letter=i,e.sent=!0,di(),rn.close(),Un?.send(),hi("busta"),Vi("La letterina di "+n+" \xE8 stata imbucata!"),$n()}}on("#letter",ed(()=>vr(nd)));function Zc(){let n=Oe.who,e=Hi();Wi("presents","I pacchi di "+n,e?"<p>"+(Yc()?"\xC8 Natale! Puoi togliere il nastro e strappare la carta di ciascun pacco.":"La cassetta li custodisce fino al 25 dicembre. Niente sbirciatine!")+'</p><div class="presents">'+Array.from({length:e},(t,i)=>'<button class="giftcard" data-pack="'+(i+1)+'"><span class="tinygift" aria-hidden="true">\u2726</span><strong>Pacco '+(i+1)+"</strong><small>"+(Gi().gifts[i+1]?.opened?"Scartato":Yc()?"Da scartare":"Sigillato \xB7 25 dic")+"</small></button>").join("")+"</div>":"<p>Il primo pacco arriva alla <b>quinta buona azione</b>. Per ora ne hai "+Hn()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),e?$c.querySelectorAll("[data-pack]").forEach(t=>t.onclick=()=>q_(n,+t.dataset.pack)):on("#todolist",td)}on("#gifts",ed(()=>vr(Zc,"gift")));on("#mailbox",()=>{if(!(zi||qi||rn.open)){if(Sm(Oe,dn,Xi)==="postcard"||!dn&&!Oe.guideRead){vr(km,"guide");return}if(!dn){Hi()>0?vr(Zc,"gift"):vr(nd);return}Xc=!Xc,hi("sportello"),Un?Un.toggleEmpty():document.body.classList.toggle("flap-open",Xc)}});var H_;function W_(){return H_??=new Promise((n,e)=>{let t=indexedDB.open(ps?"posta-della-vigilia-foto-prova-v2":"posta-della-vigilia-foto",1);t.onupgradeneeded=()=>t.result.createObjectStore("photos"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function fa(n,e,t){if(Ls)return;let i=await W_();return new Promise((s,r)=>{let o=i.transaction("photos",n==="get"?"readonly":"readwrite"),a=o.objectStore("photos"),c=n==="get"?a.get(e):n==="put"?a.put(t,e):a.delete(e);o.oncomplete=()=>s(c.result),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Hm={"Roby-1":"doni/pacco-invernale-01.jpg","Viola-1":"doni/pacco-invernale-02.jpg"};function Wm(n,e){return dn&&e===void 0?Hm[n]:void 0}async function X_(n,e){let t=await fa("get",n).catch(()=>{}),i=Wm(n,t),s=t instanceof Blob?URL.createObjectURL(t):null,r=s||i||(mr()?"trenino.svg":"");if(!r)return{content:"Una sorpresa ti aspetta!"};let o=new Image;o.alt="Il regalo di "+e,o.draggable=!1,o.src=r;try{return await o.decode(),{content:o,release:()=>{s&&URL.revokeObjectURL(s)}}}catch{return s&&URL.revokeObjectURL(s),{content:"Non riesco a caricare la foto del regalo."}}}async function q_(n,e){if(e<1||e>Hi(n)||!Yc()){Wi("xmas","Solo il 25 dicembre",'<p>Questo pacco non si pu\xF2 ancora scartare. Torna il giorno di Natale!</p><button id="back-presents" class="cta">Torna ai pacchi</button>'),on("#back-presents",Zc);return}let t=Gi(n).gifts[e]??={ribbon:!1,pieces:[],opened:!1};Wi("gift","Pacco "+e+" per "+n,'<div class="packing-counter"><div id="packing-wrap"></div></div><p class="center" id="gift-status" aria-live="polite">Babbo Natale sta preparando il pacco\u2026</p><div class="form-row"><button id="step-gift" class="cta" disabled>Sf\xECla il nastro</button><button id="back-presents" class="quiet">Torna ai pacchi</button></div>');let i=Dn,s=Je("#packing-wrap"),r=Je("#step-gift"),o=Je("#gift-status");on("#back-presents",Zc);let a=await X_(n+"-"+e,n);if(i!==Dn||!s.isConnected||!rn.open){a.release?.();return}let c=_m({host:s,gift:t,pack:e,reveal:a.content,onChange(l,u,d){r.hidden=u,r.textContent=d?"Strappa un lembo":"Sf\xECla il nastro",o.textContent=u?"Buon Natale, "+n+"!":d?"Babbo Natale: prendi un lembo di carta e tira. "+l+"% scartato.":"Babbo Natale: tira il nastro in diagonale.",di(),u&&$n()},onSound:hi,onOpen(){Un?.ping(),pa(2)}});a.release?.(),r.onclick=()=>c.step(),r.disabled=!1}async function Rm(n,e){let t=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e+"|"+n));return Array.from(new Uint8Array(t),i=>i.toString(16).padStart(2,"0")).join("")}function Y_(){Oi=!1;let n=!Oe.pin;Wi("adult",n?"Scegli il PIN dei grandi":"Entra nell\u2019area adulti","<p>"+(n?"Imposta un PIN di 4\u20138 cifre per separare i comandi dei grandi dal gioco.":"Inserisci il PIN per confermare le buone azioni e preparare i doni.")+'</p><form id="auth"><label for="pin">PIN</label><input id="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required autocomplete="off"><button type="submit" class="cta">'+(n?"Imposta PIN":"Entra")+'</button><p id="pin-msg" role="status"></p></form><p class="adult-note">Le lettere, le immagini e i progressi restano in questo browser. Usa lo stesso dispositivo e browser quando giocate. Il PIN evita modifiche accidentali, non \xE8 un account separato.</p>'),Je("#auth").onsubmit=async e=>{e.preventDefault();let t=Dn,i=Je("#pin").value,s=Je("#pin-msg");try{if(n){let r=crypto.randomUUID(),o=await Rm(i,r);if(t!==Dn)return;if(Oe.pin={salt:r,hash:o},!di()){Oe.pin=null,s.textContent="Salvataggio non disponibile.";return}}else if(await Rm(i,Oe.pin.salt)!==Oe.pin.hash){t===Dn&&(s.textContent="PIN non corretto.");return}if(t!==Dn)return;Oi=!0,Jc(Oe.who)}catch{t===Dn&&(s.textContent="Non riesco a salvare il PIN in questo browser.")}}}function Xm(){if(rn.open||qi||zi||!so)return!1;if(!ps&&!Ls){Ls=Oe,Oe=structuredClone(Oe),Oe.pin=null,ki=!1;for(let n of Ti)Oe.kids[n].gifts={}}return!0}function qm(){if(!Ls)return;let n=Oe.sound;Oe=Ls,Ls=null,ki=!1,n!==Oe.sound&&Vc(Oe.sound)}function id(n){if(!dn||!Xi||rn.open||qi||zi)return;so=n,n||qm();let e=Je("#boardFace");e.dataset.panel=n?"parents":"kids",e.setAttribute("aria-label",n?"Pannello Genitori":"Pannello Bambini"),Je("#parent-back").hidden=!n,Je("#parent-sim-board").hidden=!n,$n(),Je(n?"#parent-demo-action":"#adult").focus({preventScroll:!0})}function Z_(){Je("#boardFace").dataset.simulation=String(mr()),Je("#parent-demo-action").disabled=Oe.seen&&Hn()>=fs,Je("#parent-demo-day").setAttribute("aria-pressed",String(mr()&&ki)),Je("#parent-demo-day").textContent=mr()&&ki?"Prima di Natale":"Simula il 25/12"}function Pm(){ps?(Oi=!0,Jc(Oe.who)):Y_()}on("#adult",()=>{if(!dn){Pm();return}if(!so){id(!0);return}rn.open||qi||zi||(qm(),$n(),Pm())});on("#parent-back",()=>id(!1));on("#parent-demo-action",()=>{if(!so)return;if(!Oe.seen){Vi("Scegli Viola o Roby per simulare una buona azione.");return}if(!Xm())return;let n=Oe.who,e=Gi(n),t=Oe.actionIds.findIndex(s=>!e.done.includes(s));if(t<0||Hn(n)>=fs)return;e.done.push(Oe.actionIds[t]),di(),$n();let i=Hn(n);Vi(i===3?n+" pu\xF2 imbucare la letterina nella prova.":i>=5?"Prova: "+n+" ha conquistato il pacco "+Hi(n)+"!":"Buona azione simulata: "+i),i>=5&&(Un?.ping(),pa(1))});on("#parent-demo-day",()=>{Xm()&&(ki=!ki,di(),$n(),Vi(ki?"Nella prova \xE8 il 25 dicembre.":"Nella prova non \xE8 ancora Natale."))});function J_(){let n=bm(location.href);n===location.href?location.reload():location.replace(n)}on("#replay-story",J_);document.addEventListener("keydown",n=>{n.key==="Escape"&&so&&!rn.open&&!qi&&!zi&&(n.preventDefault(),id(!1))});function Jc(n){if(!Oi)return;let e=Gi(n),t=fs-4,i=Hi(n),s=Oe.actions.map((u,d)=>({label:u,i:d})).filter(({i:u})=>Ti.every(d=>!Gi(d).done.includes(Oe.actionIds[u]))),r=s.length&&to()?'<form id="extra"><label for="action-slot">Scegli una gentilezza non ancora confermata</label><select id="action-slot">'+s.map(({label:u,i:d})=>'<option value="'+d+'">'+(d+1)+". "+io(u)+"</option>").join("")+'</select><label for="new-action">Testo della buona azione (vale per entrambi)</label><input id="new-action" maxlength="100" required><button type="submit" class="quiet">Salva modifica</button></form>':'<p class="adult-note">La lista contiene sempre 10 azioni. Le azioni gi\xE0 confermate non si modificano.</p>';Wi("adult","Il registro di "+n,'<div class="form-row">'+Ti.map(u=>'<button class="'+(u===n?"cta":"quiet")+'" data-admin="'+u+'">'+u+"</button>").join("")+'</div><p class="status" id="parent-stats">'+Hn(n)+" azioni confermate \xB7 "+i+" pacchi conquistati</p>"+Gm(n)+(to()?"":"<p>La raccolta delle buone azioni \xE8 terminata a Natale.</p>")+'<ul class="actions-list" id="checklist">'+Oe.actions.map((u,d)=>'<li><label><input type="checkbox" data-index="'+d+'" '+(e.done.includes(Oe.actionIds[d])?"checked ":"")+(to()?"":"disabled")+">"+io(u)+"</label></li>").join("")+'</ul><details class="settings"><summary>Personalizza i doni</summary><p class="adult-note">Carica o sostituisci una foto anche prima che il pacco sia conquistato. Comparir\xE0 solo una volta scartato a Natale.</p><label for="gift-id">Pacco per '+n+'</label><select id="gift-id">'+Array.from({length:t},(u,d)=>'<option value="'+(d+1)+'">Pacco '+(d+1)+" \xB7 "+(d+5)+" azioni</option>").join("")+'</select><label class="upload" for="upload">Immagine del regalo</label><input id="upload" type="file" accept="image/*"><button id="remove-photo" class="quiet">Rimuovi foto</button><p id="upload-msg" role="status"></p></details><details class="settings"><summary>Personalizza le buone azioni</summary>'+r+'</details><p class="adult-note">Progressi e foto sono salvati solo su questo browser. Nessun contenuto viene spedito al Polo Nord o pubblicato.</p>');let o=Dn;$c.querySelectorAll("[data-admin]").forEach(u=>u.onclick=()=>Jc(u.dataset.admin)),Je("#checklist").onchange=u=>{if(!Oi||!to()||u.target.dataset.index===void 0)return;let d=Oe.actionIds[+u.target.dataset.index];if(d===void 0)return;let m=Hi(n),f=e.done.includes(d);u.target.checked&&!f&&e.done.push(d),!u.target.checked&&f&&(e.done=e.done.filter(v=>v!==d));let g=Hi(n);g>m&&(Un?.ping(),pa(1),Vi(n+" ha conquistato il pacco "+g+"!")),Hn(n)===3&&u.target.checked&&!f&&Vi(n+" pu\xF2 imbucare la sua letterina."),di(),$n(),Je("#parent-stats").textContent=Hn(n)+" azioni confermate \xB7 "+g+" pacchi conquistati"};let a=()=>n+"-"+Je("#gift-id").value;async function c(){let u=a();try{let d=await fa("get",u);o===Dn&&u===a()&&(Je("#upload-msg").textContent=d?"Foto presente.":Wm(u,d)?"Foto del regalo gi\xE0 pronta.":"Nessuna foto ancora caricata.")}catch{o===Dn&&(Je("#upload-msg").textContent="Foto non accessibili su questo browser.")}}Je("#gift-id").onchange=c,c(),Je("#upload").onchange=async u=>{let d=u.target.files[0];if(!d||!Oi)return;let m=a();try{if(d.size>28e6)throw Error("size");let f=await $_(d);await fa("put",m,f),o===Dn&&(m===a()&&(Je("#upload-msg").textContent="Foto salvata per il pacco "+m.split("-").at(-1)+"."),u.target.value="")}catch{o===Dn&&(Je("#upload-msg").textContent="Non riesco a leggere questa immagine. Prova con un JPG o PNG sotto 28 MB.")}},on("#remove-photo",async()=>{if(!Oi)return;let u=a();try{dn&&Hm[u]&&!mr()?await fa("put",u,!1):await fa("delete",u),o===Dn&&c()}catch{o===Dn&&(Je("#upload-msg").textContent="Non sono riuscito a rimuovere la foto.")}});let l=Je("#extra");if(l){let u=Je("#action-slot"),d=Je("#new-action"),m=()=>{d.value=Oe.actions[+u.value]??""};u.onchange=m,m(),l.onsubmit=f=>{if(f.preventDefault(),!Oi||!to())return;let g=+u.value,v=Oe.actionIds[g],p=d.value.trim();!p||v===void 0||Ti.some(h=>Gi(h).done.includes(v))||(Oe.actions[g]=p,di(),Jc(n),Vi("Buona azione aggiornata."))}}}async function $_(n){let e=URL.createObjectURL(n);try{let t=new Image;t.src=e,await t.decode();let i=720/Math.max(t.naturalWidth,t.naturalHeight),s=Math.min(1,i),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t.naturalWidth*s)),r.height=Math.max(1,Math.round(t.naturalHeight*s));let o=r.getContext("2d");return o.fillStyle="#ffefd5",o.fillRect(0,0,r.width,r.height),o.drawImage(t,0,0,r.width,r.height),await new Promise((a,c)=>r.toBlob(l=>l?a(l):c(Error("image")),"image/jpeg",.87))}finally{URL.revokeObjectURL(e)}}function K_(){fetch(dn?"layout-bottega.json?v=24":"layout.json?v=11").then(n=>n.ok?n.json():Promise.reject()).then(n=>{function e(){let t=window.innerWidth,i=window.innerHeight,s=n[t<760||t/i<.92?"-mobile":"desktop"];if(!s?.board)return;let r=s.w,o=s.h,a=m=>m.map(([f,g])=>[f*t/r,g*i/o]);function c(m,f,g,v){if(!f)return;let[[p,h],[_,y],[x,P],[A,F]]=a(f),I=_-x,b=A-x,M=p-_+x-A,L=y-P,G=F-P,W=h-y+P-F,R=I*G-b*L;if(!R)return;let N=(M*G-b*W)/R,V=(I*W-M*L)/R;Je(m).style.transform="matrix3d("+[(_-p+N*_)/g,(y-h+N*y)/g,0,N/g,(A-p+V*A)/v,(F-h+V*F)/v,0,V/v,0,0,1,0,p,h,0,1].join(",")+")"}c("#boardFace",s.board,440,290);let l=Je("#santa-cue"),u=(m,f,g)=>{!l||l.dataset.anchor!==m||(l.style.setProperty("--pin-x",Math.max(91,Math.min(t-91,f))+"px"),l.style.setProperty("--pin-y",Math.max(90,Math.min(i-85,g))+"px"),l.dataset.position="anchored")};function d(){let m=document.body.classList.contains("flap-open"),f=s[m?"flapOpen":"flapShape"];if(!f?.length)return;let g=a(f),v=g.map(I=>I[0]),p=g.map(I=>I[1]),h=Math.min(...v),_=Math.max(...v),y=Math.min(...p),x=Math.max(...p),P=Je("#mailbox");Object.assign(P.style,{left:h+"px",top:y+"px",width:_-h+"px",height:x-y+"px",transform:"none",clipPath:"polygon("+g.map(I=>[I[0]-h,I[1]-y].map(b=>b.toFixed(2)+"px").join(" ")).join(",")+")"});let A=(h+_)*.5,F=(y+x)*.5;Je("#read-envelope").style.left=A+"px",Je("#read-envelope").style.top=F+"px",Je("#delivery").style.left=A+"px",Je("#delivery").style.top=F+"px",u("mailbox",A,F),u("delivery",A,F),Bi(l,m&&l?.dataset.anchor==="delivery",matchMedia("(prefers-reduced-motion: reduce)").matches,kc)}document.body.classList.add("aligned-flat"),document.body.classList.toggle("fallback-portrait",s===n["-mobile"]),d(),window.flatFlap&&window.flatFlap.disconnect(),window.flatFlap=new MutationObserver(d),window.flatFlap.observe(document.body,{attributes:!0,attributeFilter:["class"]}),l&&window.flatFlap.observe(l,{attributes:!0,attributeFilter:["data-anchor"]})}e(),window.addEventListener("resize",e,{passive:!0})}).catch(()=>{})}dn&&document.body.classList.add("boutique-mode");var j_=Jh({...zm,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches});try{Un=vm(Je("#canvas"),{cinema:Im,boutique:dn,sleighTour:Lm,intro:j_,openingShot:Qh||!Xi,registerEnabled:Xi,onMagic:kc,asset:n=>/^bottega\/(vetrina|fianco)-(sinistra|destra|sinistro|destro)\.webp$/.test(n)?n+"?v=26":n}),window.sceneStats=()=>Un.stats(),document.body.classList.add("physical-ui"),document.documentElement.classList.add("scene-viewport")}catch{document.body.classList.add("no-webgl"),K_()}if(Qh)try{sessionStorage.setItem("vigilia-intro-33","seen")}catch{}$n();qc||Vi("La memoria di questo browser non \xE8 disponibile.");})();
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
