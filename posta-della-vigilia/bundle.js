(()=>{var Cl="172";var lf=0,$u=1,cf=2;var Ku=1,Rl=2,Li=3,is=0,Bn=1,Bt=2,ls=0,Hs=1,Mi=2,ju=3,Qu=4,uf=5,Ts=100,hf=101,df=102,ff=103,pf=104,mf=200,gf=201,vf=202,yf=203,nl=204,il=205,xf=206,_f=207,Mf=208,bf=209,Sf=210,Tf=211,wf=212,Af=213,Ef=214,Pl=0,Il=1,Ll=2,Ws=3,Dl=4,Ul=5,Nl=6,Fl=7,eh=0,Cf=1,Rf=2,cs=0,Pf=1,If=2,Lf=3,Bl=4,Df=5,Uf=6,Nf=7;var th=300,ir=301,sr=302,Ol=303,zl=304,Ko=306,ii=1e3,Ci=1001,sl=1002,zn=1003,Ff=1004;var jo=1005;var Mn=1006,kl=1007;var Rs=1008;var Gn=1009,nh=1010,ih=1011,Jr=1012,Vl=1013,Di=1014,bi=1015,Ui=1016,Gl=1017,Hl=1018,rr=1020,sh=35902,rh=1021,oh=1022,ui=1023,ah=1024,lh=1025,Gs=1026,Xs=1027,Wl=1028,Xl=1029,ch=1030,ql=1031;var Yl=1033,Qo=33776,ea=33777,ta=33778,na=33779,Zl=35840,Jl=35841,$l=35842,Kl=35843,jl=36196,Ql=37492,ec=37496,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,uc=37817,hc=37818,dc=37819,fc=37820,pc=37821,ia=36492,mc=36494,gc=36495,uh=36283,vc=36284,yc=36285,xc=36286;var To=2300,rl=2301,tl=2302,Bu=2400,Ou=2401,zu=2402;var Bf=3200,Of=3201;var hh=0,zf=1,Qn="",_t="srgb",qs="srgb-linear",wo="linear",Ft="srgb";var Vs=7680;var ku=519,kf=512,Vf=513,Gf=514,dh=515,Hf=516,Wf=517,Xf=518,qf=519,ol=35044;var fh="300 es",Ri=2e3,Ao=2001,ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,_o=Math.PI/180,Ys=180/Math.PI;function Pi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function ph(n,e){return(n%e+e)%e}function h0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function d0(n,e,t){return n!==e?(t-n)/(e-n):0}function Mo(n,e,t){return(1-t)*n+t*e}function f0(n,e,t,i){return Mo(n,e,1-Math.exp(-t*i))}function p0(n,e=1){return e-Math.abs(ph(n,e*2)-e)}function m0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function g0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function v0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function y0(n,e){return n+Math.random()*(e-n)}function x0(n){return n*(.5-Math.random())}function _0(n){n!==void 0&&(Cd=n);let e=Cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function M0(n){return n*_o}function b0(n){return n*Ys}function S0(n){return(n&n-1)===0&&n!==0}function T0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function w0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function A0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),m=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*m,a*l);break;case"YZY":n.set(c*m,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*m,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ps={DEG2RAD:_o,RAD2DEG:Ys,generateUUID:Pi,clamp:mt,euclideanModulo:ph,mapLinear:h0,inverseLerp:d0,lerp:Mo,damp:f0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:v0,randFloat:y0,randFloatSpread:x0,seededRandom:_0,degToRad:M0,radToDeg:b0,isPowerOfTwo:S0,ceilPowerOfTwo:T0,floorPowerOfTwo:w0,setQuaternionFromProperEuler:A0,normalize:Ut,denormalize:vi},be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],m=i[2],d=i[5],g=i[8],v=s[0],p=s[3],f=s[6],_=s[1],y=s[4],x=s[7],I=s[2],A=s[5],V=s[8];return r[0]=o*v+a*_+c*I,r[3]=o*p+a*y+c*A,r[6]=o*f+a*x+c*V,r[1]=l*v+u*_+h*I,r[4]=l*p+u*y+h*A,r[7]=l*f+u*x+h*V,r[2]=m*v+d*_+g*I,r[5]=m*p+d*y+g*A,r[8]=m*f+d*x+g*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,m=a*c-u*r,d=l*r-o*c,g=t*h+i*m+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=m*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hu.makeScale(e,t)),this}rotate(e){return this.premultiply(hu.makeRotation(-e)),this}translate(e,t){return this.premultiply(hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hu=new dt;function mh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yf(){let n=zr("canvas");return n.style.display="block",n}var Rd={};function or(n){n in Rd||(Rd[n]=!0,console.warn(n))}function Zf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Jf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $f(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Pd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let n={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?wo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qs]:{primaries:e,whitePoint:i,transfer:wo,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),n}var wt=E0();function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,al=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_r===void 0&&(_r=zr("canvas")),_r.width=e.width,_r.height=e.height;let i=_r.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ts(t[i]/255)*255):t[i]=ts(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},C0=0,Eo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function du(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var R0=0,Cn=class n extends ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ci,s=Ci,r=Mn,o=Rs,a=ui,c=Gn,l=n.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Pi(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=th;Cn.DEFAULT_ANISOTROPY=1;var Nt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],m=c[1],d=c[5],g=c[9],v=c[2],p=c[6],f=c[10];if(Math.abs(u-m)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(d+1)/2,I=(f+1)/2,A=(u+m)/4,V=(h+v)/4,R=(g+p)/4;return y>x&&y>I?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=V/i):x>I?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=R/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=V/r,s=R/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(m-u)*(m-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(h-v)/_,this.z=(m-u)/_,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends ss{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Eo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Co=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],m=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=m,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==m||l!==d||u!==g){let p=1-a,f=c*m+l*d+u*g+h*v,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let I=Math.sqrt(y),A=Math.atan2(I,f*_);p=Math.sin(p*A)/I,a=Math.sin(a*A)/I}let x=a*_;if(c=c*p+m*x,l=l*p+d*x,u=u*p+g*x,h=h*p+v*x,p===1-a){let I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],m=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*m,e[t+1]=c*g+u*m+l*h-a*d,e[t+2]=l*g+u*d+a*m-c*h,e[t+3]=u*g-a*h-c*m-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),m=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=m*u*h+l*d*g,this._y=l*d*h-m*u*g,this._z=l*u*g+m*d*h,this._w=l*u*h-m*d*g;break;case"YXZ":this._x=m*u*h+l*d*g,this._y=l*d*h-m*u*g,this._z=l*u*g-m*d*h,this._w=l*u*h+m*d*g;break;case"ZXY":this._x=m*u*h-l*d*g,this._y=l*d*h+m*u*g,this._z=l*u*g+m*d*h,this._w=l*u*h-m*d*g;break;case"ZYX":this._x=m*u*h-l*d*g,this._y=l*d*h+m*u*g,this._z=l*u*g-m*d*h,this._w=l*u*h+m*d*g;break;case"YZX":this._x=m*u*h+l*d*g,this._y=l*d*h+m*u*g,this._z=l*u*g-m*d*h,this._w=l*u*h-m*d*g;break;case"XZY":this._x=m*u*h-l*d*g,this._y=l*d*h-m*u*g,this._z=l*u*g+m*d*h,this._w=l*u*h+m*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],m=i+a+h;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,m=Math.sin(t*u)/l;return this._w=o*h+this._w*m,this._x=i*h+this._x*m,this._y=s*h+this._y*m,this._z=r*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new L,Ld=new Rn,xn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),Ra.subVectors(this.max,co),Mr.subVectors(e.a,co),br.subVectors(e.b,co),Sr.subVectors(e.c,co),ys.subVectors(br,Mr),xs.subVectors(Sr,br),Bs.subVectors(Mr,Sr);let t=[0,-ys.z,ys.y,0,-xs.z,xs.y,0,-Bs.z,Bs.y,ys.z,0,-ys.x,xs.z,0,-xs.x,Bs.z,0,-Bs.x,-ys.y,ys.x,0,-xs.y,xs.x,0,-Bs.y,Bs.x,0];return!pu(t,Mr,br,Sr,Ra)||(t=[1,0,0,0,1,0,0,0,1],!pu(t,Mr,br,Sr,Ra))?!1:(Pa.crossVectors(ys,xs),t=[Pa.x,Pa.y,Pa.z],pu(t,Mr,br,Sr,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],pi=new L,Ca=new xn,Mr=new L,br=new L,Sr=new L,ys=new L,xs=new L,Bs=new L,co=new L,Ra=new L,Pa=new L,Os=new L;function pu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Os.fromArray(n,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=e.dot(Os),l=t.dot(Os),u=i.dot(Os);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var P0=new xn,uo=new L,mu=new L,rs=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):P0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(uo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(mu)),this.expandByPoint(uo.copy(e.center).sub(mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new L,gu=new L,Ia=new L,_s=new L,vu=new L,La=new L,yu=new L,ws=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gu.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(gu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ia),a=_s.dot(this.direction),c=-_s.dot(Ia),l=_s.lengthSq(),u=Math.abs(1-o*o),h,m,d,g;if(u>0)if(h=o*c-a,m=o*a-c,g=r*u,h>=0)if(m>=-g)if(m<=g){let v=1/u;h*=v,m*=v,d=h*(h+o*m+2*a)+m*(o*h+m+2*c)+l}else m=r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*c)+l;else m=-r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*c)+l;else m<=-g?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+m*(m+2*c)+l):m<=g?(h=0,m=Math.min(Math.max(-r,-c),r),d=m*(m+2*c)+l):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+m*(m+2*c)+l);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gu).addScaledVector(Ia,m),d}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-m.z)*h,c=(e.max.z-m.z)*h):(a=(e.max.z-m.z)*h,c=(e.min.z-m.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,r){vu.subVectors(t,e),La.subVectors(i,e),yu.crossVectors(vu,La);let o=this.direction.dot(yu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,e);let c=a*this.direction.dot(La.crossVectors(_s,La));if(c<0)return null;let l=a*this.direction.dot(vu.cross(_s));if(l<0||c+l>o)return null;let u=-a*_s.dot(yu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,m,d,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,m,d,g,v,p)}set(e,t,i,s,r,o,a,c,l,u,h,m,d,g,v,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=m,f[3]=d,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let m=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=m-v*l,t[9]=-a*c,t[2]=v-m*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let m=c*u,d=c*h,g=l*u,v=l*h;t[0]=m+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*u,d=c*h,g=l*u,v=l*h;t[0]=m-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=m*l+v,t[1]=c*h,t[5]=v*l+m,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-m*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=m-v*h}else if(e.order==="XZY"){let m=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=m*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,L0)}lookAt(e,t,i){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ms.crossVectors(i,$n),Ms.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ms.crossVectors(i,$n)),Ms.normalize(),Da.crossVectors($n,Ms),s[0]=Ms.x,s[4]=Da.x,s[8]=$n.x,s[1]=Ms.y,s[5]=Da.y,s[9]=$n.y,s[2]=Ms.z,s[6]=Da.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],m=i[9],d=i[13],g=i[2],v=i[6],p=i[10],f=i[14],_=i[3],y=i[7],x=i[11],I=i[15],A=s[0],V=s[4],R=s[8],b=s[12],M=s[1],U=s[5],q=s[9],W=s[13],E=s[2],B=s[6],G=s[10],Y=s[14],D=s[3],j=s[7],$=s[11],Q=s[15];return r[0]=o*A+a*M+c*E+l*D,r[4]=o*V+a*U+c*B+l*j,r[8]=o*R+a*q+c*G+l*$,r[12]=o*b+a*W+c*Y+l*Q,r[1]=u*A+h*M+m*E+d*D,r[5]=u*V+h*U+m*B+d*j,r[9]=u*R+h*q+m*G+d*$,r[13]=u*b+h*W+m*Y+d*Q,r[2]=g*A+v*M+p*E+f*D,r[6]=g*V+v*U+p*B+f*j,r[10]=g*R+v*q+p*G+f*$,r[14]=g*b+v*W+p*Y+f*Q,r[3]=_*A+y*M+x*E+I*D,r[7]=_*V+y*U+x*B+I*j,r[11]=_*R+y*q+x*G+I*$,r[15]=_*b+y*W+x*Y+I*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],m=e[10],d=e[14],g=e[3],v=e[7],p=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*a*m+i*l*m+s*a*d-i*c*d)+v*(+t*c*d-t*l*m+r*o*m-s*o*d+s*l*u-r*c*u)+p*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+f*(-s*a*u-t*c*h+t*a*m+s*o*h-i*o*m+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],m=e[10],d=e[11],g=e[12],v=e[13],p=e[14],f=e[15],_=h*p*l-v*m*l+v*c*d-a*p*d-h*c*f+a*m*f,y=g*m*l-u*p*l-g*c*d+o*p*d+u*c*f-o*m*f,x=u*v*l-g*h*l+g*a*d-o*v*d-u*a*f+o*h*f,I=g*h*c-u*v*c-g*a*m+o*v*m+u*a*p-o*h*p,A=t*_+i*y+s*x+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/A;return e[0]=_*V,e[1]=(v*m*r-h*p*r-v*s*d+i*p*d+h*s*f-i*m*f)*V,e[2]=(a*p*r-v*c*r+v*s*l-i*p*l-a*s*f+i*c*f)*V,e[3]=(h*c*r-a*m*r-h*s*l+i*m*l+a*s*d-i*c*d)*V,e[4]=y*V,e[5]=(u*p*r-g*m*r+g*s*d-t*p*d-u*s*f+t*m*f)*V,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*f-t*c*f)*V,e[7]=(o*m*r-u*c*r+u*s*l-t*m*l-o*s*d+t*c*d)*V,e[8]=x*V,e[9]=(g*h*r-u*v*r-g*i*d+t*v*d+u*i*f-t*h*f)*V,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*f+t*a*f)*V,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*V,e[12]=I*V,e[13]=(u*v*s-g*h*s+g*i*m-t*v*m-u*i*p+t*h*p)*V,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*p-t*a*p)*V,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*m+t*a*m)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,m=r*l,d=r*u,g=r*h,v=o*u,p=o*h,f=a*h,_=c*l,y=c*u,x=c*h,I=i.x,A=i.y,V=i.z;return s[0]=(1-(v+f))*I,s[1]=(d+x)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(m+f))*A,s[6]=(p+_)*A,s[7]=0,s[8]=(g+y)*V,s[9]=(p-_)*V,s[10]=(1-(m+v))*V,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let l=1/r,u=1/o,h=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ri){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),d,g;if(a===Ri)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ao)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ri){let c=this.elements,l=1/(t-e),u=1/(i-s),h=1/(o-r),m=(t+e)*l,d=(i+s)*u,g,v;if(a===Ri)g=(o+r)*h,v=-2*h;else if(a===Ao)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new L,mi=new Mt,I0=new L(0,0,0),L0=new L(1,1,1),Ms=new L,Da=new L,$n=new L,Dd=new Mt,Ud=new Rn,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],m=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D0=0,Nd=new L,wr=new Rn,Ki=new Mt,Ua=new L,ho=new L,U0=new L,N0=new Rn,Fd=new L(1,0,0),Bd=new L(0,1,0),Od=new L(0,0,1),zd={type:"added"},F0={type:"removed"},Ar={type:"childadded",child:null},xu={type:"childremoved",child:null},At=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new yi,i=new Rn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new dt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Fd,e)}rotateY(e){return this.rotateOnAxis(Bd,e)}rotateZ(e){return this.rotateOnAxis(Od,e)}translateOnAxis(e,t){return Nd.copy(e).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fd,e)}translateY(e){return this.translateOnAxis(Bd,e)}translateZ(e){return this.translateOnAxis(Od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ua.copy(e):Ua.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ho,Ua,this.up):Ki.lookAt(Ua,ho,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Ki),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),xu.child=e,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,U0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,N0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),m=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new L(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new L,ji=new L,_u=new L,Qi=new L,Er=new L,Cr=new L,kd=new L,Mu=new L,bu=new L,Su=new L,Tu=new Nt,wu=new Nt,Au=new Nt,es=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),ji.subVectors(i,t),_u.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(ji),c=gi.dot(_u),l=ji.dot(ji),u=ji.dot(_u),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let m=1/h,d=(l*c-a*u)*m,g=(o*u-a*c)*m;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Tu.setScalar(0),wu.setScalar(0),Au.setScalar(0),Tu.fromBufferAttribute(e,t),wu.fromBufferAttribute(e,i),Au.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Tu,r.x),o.addScaledVector(wu,r.y),o.addScaledVector(Au,r.z),o}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),ji.subVectors(e,t),gi.cross(ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),gi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Cr.subVectors(r,i),Mu.subVectors(e,i);let c=Er.dot(Mu),l=Cr.dot(Mu);if(c<=0&&l<=0)return t.copy(i);bu.subVectors(e,s);let u=Er.dot(bu),h=Cr.dot(bu);if(u>=0&&h<=u)return t.copy(s);let m=c*h-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Er,o);Su.subVectors(e,r);let d=Er.dot(Su),g=Cr.dot(Su);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Cr,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return kd.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(kd,a);let f=1/(p+v+m);return o=v*f,a=m*f,t.copy(i).addScaledVector(Er,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Eu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=ph(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Eu(o,r,e+1/3),this.g=Eu(o,r,e),this.b=Eu(o,r,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=_t){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=Kf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return wt.fromWorkingColorSpace(En.copy(this),e),Math.round(mt(En.r*255,0,255))*65536+Math.round(mt(En.g*255,0,255))*256+Math.round(mt(En.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=_t){wt.fromWorkingColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Na);let i=Mo(bs.h,Na.h,t),s=Mo(bs.s,Na.s,t),r=Mo(bs.l,Na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ze;Ze.NAMES=Kf;var B0=0,Ii=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Hs,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==il&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kn=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var rn=new L,Fa=new be,$t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ol,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ol&&(e.usage=this.usage),e}};var Ro=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Po=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},O0=0,ti=new Mt,Cu=new At,Rr=new L,Kn=new xn,fo=new xn,vn=new L,Et=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mh(e)?Po:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Cu.lookAt(e),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(Kn.min,fo.min),Kn.expandByPoint(vn),vn.addVectors(Kn.max,fo.max),Kn.expandByPoint(vn)):(Kn.expandByPoint(fo.min),Kn.expandByPoint(fo.max))}Kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vn.fromBufferAttribute(a,l),c&&(Rr.fromBufferAttribute(e,l),vn.add(Rr)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new L,c[R]=new L;let l=new L,u=new L,h=new L,m=new be,d=new be,g=new be,v=new L,p=new L;function f(R,b,M){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),m.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(m),g.sub(m);let U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(U),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(U),a[R].add(v),a[b].add(v),a[M].add(v),c[R].add(p),c[b].add(p),c[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,b=_.length;R<b;++R){let M=_[R],U=M.start,q=M.count;for(let W=U,E=U+q;W<E;W+=3)f(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let y=new L,x=new L,I=new L,A=new L;function V(R){I.fromBufferAttribute(s,R),A.copy(I);let b=a[R];y.copy(b),y.sub(I.multiplyScalar(I.dot(b))).normalize(),x.crossVectors(A,b);let U=x.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,U)}for(let R=0,b=_.length;R<b;++R){let M=_[R],U=M.start,q=M.count;for(let W=U,E=U+q;W<E;W+=3)V(e.getX(W+0)),V(e.getX(W+1)),V(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let m=0,d=e.count;m<d;m+=3){let g=e.getX(m+0),v=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,d=t.count;m<d;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,m=new l.constructor(c.length*u),d=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let f=0;f<u;f++)m[g++]=l[d++]}return new $t(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let m=l[u],d=e(m,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,m=l.length;h<m;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let m=0,d=h.length;m<d;m++)u.push(h[m].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new Mt,zs=new ws,Ba=new rs,Gd=new L,Oa=new L,za=new L,ka=new L,Ru=new L,Va=new L,Hd=new L,Ga=new L,Ke=class extends At{constructor(e=new Et,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Ru.fromBufferAttribute(h,e),o?Va.addScaledVector(Ru,u):Va.addScaledVector(Ru.sub(t),u))}t.add(Va)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Ba.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ba,Gd)===null||zs.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Vd),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],f=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,I=y;x<I;x+=3){let A=a.getX(x),V=a.getX(x+1),R=a.getX(x+2);s=Ha(this,f,e,i,l,u,h,A,V,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,f=v;p<f;p+=3){let _=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);s=Ha(this,o,e,i,l,u,h,_,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],f=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,I=y;x<I;x+=3){let A=x,V=x+1,R=x+2;s=Ha(this,f,e,i,l,u,h,A,V,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,f=v;p<f;p+=3){let _=p,y=p+1,x=p+2;s=Ha(this,o,e,i,l,u,h,_,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function z0(n,e,t,i,s,r,o,a){let c;if(e.side===Bn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===is,a),c===null)return null;Ga.copy(a),Ga.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ga);return l<t.near||l>t.far?null:{distance:l,point:Ga.clone(),object:n}}function Ha(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Oa),n.getVertexPosition(c,za),n.getVertexPosition(l,ka);let u=z0(n,e,t,i,Oa,za,ka,Hd);if(u){let h=new L;es.getBarycoord(Hd,Oa,za,ka,h),s&&(u.uv=es.getInterpolatedAttribute(s,a,c,l,h,new be)),r&&(u.uv1=es.getInterpolatedAttribute(r,a,c,l,h,new be)),o&&(u.normal=es.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new L,materialIndex:0};es.getNormal(Oa,za,ka,m.normal),u.face=m,u.barycoord=h}return u}var Ct=class n extends Et{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],m=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function g(v,p,f,_,y,x,I,A,V,R,b){let M=x/V,U=I/R,q=x/2,W=I/2,E=A/2,B=V+1,G=R+1,Y=0,D=0,j=new L;for(let $=0;$<G;$++){let Q=$*U-W;for(let fe=0;fe<B;fe++){let le=fe*M-q;j[v]=le*_,j[p]=Q*y,j[f]=E,l.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[f]=A>0?1:-1,u.push(j.x,j.y,j.z),h.push(fe/V),h.push(1-$/R),Y+=1}}for(let $=0;$<R;$++)for(let Q=0;Q<V;Q++){let fe=m+Q+B*$,le=m+Q+B*($+1),O=m+(Q+1)+B*($+1),re=m+(Q+1)+B*$;c.push(fe,le,re),c.push(le,O,re),D+=6}a.addGroup(d,D,b),d+=D,m+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function In(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function k0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var jf={clone:ar,merge:In},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=k0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Io=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new L,Wd=new be,Xd=new be,yn=class extends Io{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Ir=1,Vr=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Pr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new yn(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let o=new yn(Pr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new yn(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let c=new yn(Pr,Ir,e,t);c.layers=this.layers,this.add(c);let l=new yn(Pr,Ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,m,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Lo=class extends Cn{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ir,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Lo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:ls});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=Mn),new Vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Zs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Js=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Do=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ol,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new L,Hr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wr=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,po=new L,Dr=new L,Ur=new L,Nr=new be,mo=new be,Qf=new Mt,Wa=new L,go=new L,Xa=new L,qd=new be,Pu=new be,Yd=new be,Uo=class extends At{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Do(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Hr(i,3,0,!1)),Lr.setAttribute("uv",new Hr(i,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),Qf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Ur.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;qa(Wa.set(-.5,-.5,0),Ur,o,Dr,s,r),qa(go.set(.5,-.5,0),Ur,o,Dr,s,r),qa(Xa.set(.5,.5,0),Ur,o,Dr,s,r),qd.set(0,0),Pu.set(1,0),Yd.set(1,1);let a=e.ray.intersectTriangle(Wa,go,Xa,!1,po);if(a===null&&(qa(go.set(-.5,.5,0),Ur,o,Dr,s,r),Pu.set(0,1),a=e.ray.intersectTriangle(Wa,Xa,go,!1,po),a===null))return;let c=e.ray.origin.distanceTo(po);c<e.near||c>e.far||t.push({distance:c,point:po.clone(),uv:es.getInterpolation(po,Wa,go,Xa,qd,Pu,Yd,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function qa(n,e,t,i,s,r){Nr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(mo.x=r*Nr.x-s*Nr.y,mo.y=s*Nr.x+r*Nr.y):mo.copy(Nr),n.copy(e),n.x+=mo.x,n.y+=mo.y,n.applyMatrix4(Qf)}var ul=class extends Cn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=zn,u=zn,h,m){super(null,o,a,c,l,u,s,r,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new Mt,Zd=new Mt,Ya=[],Jd=new xn,H0=new Mt,vo=new Ke,yo=new rs,xi=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),Jd.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),yo.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(i),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Zd.multiplyMatrices(i,Fr),vo.matrixWorld=Zd,vo.raycast(e,Ya);for(let o=0,a=Ya.length;o<a;o++){let c=Ya[o];c.instanceId=r,c.object=this,t.push(c)}Ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(s*this.count),s,this.count,Wl,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Iu=new L,W0=new L,X0=new dt,ni=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Iu.subVectors(i,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Iu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||X0.getNormalMatrix(e),s=this.coplanarPoint(Iu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new rs,Za=new L,Xr=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],m=s[7],d=s[8],g=s[9],v=s[10],p=s[11],f=s[12],_=s[13],y=s[14],x=s[15];if(i[0].setComponents(c-r,m-l,p-d,x-f).normalize(),i[1].setComponents(c+r,m+l,p+d,x+f).normalize(),i[2].setComponents(c+o,m+u,p+g,x+_).normalize(),i[3].setComponents(c-o,m-u,p-g,x-_).normalize(),i[4].setComponents(c-a,m-h,p-v,x-y).normalize(),t===Ri)i[5].setComponents(c+a,m+h,p+v,x+y).normalize();else if(t===Ao)i[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qr=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$d=new Mt,Vu=new ws,Ja=new rs,$a=new L,No=class extends At{constructor(e=new Et,t=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;$d.copy(s).invert(),Vu.copy(e.ray).applyMatrix4($d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let m=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=m,v=d;g<v;g++){let p=l.getX(g);$a.fromBufferAttribute(h,p),Kd($a,p,c,s,e,t,this)}}else{let m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=m,v=d;g<v;g++)$a.fromBufferAttribute(h,g),Kd($a,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kd(n,e,t,i,s,r,o){let a=Vu.distanceSqToPoint(n);if(a<t){let c=new L;Vu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}};var jt=class extends Cn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends Cn{constructor(e,t,i,s,r,o,a,c,l,u=Gs){if(u!==Gs&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Gs&&(i=Di),i===void 0&&u===Xs&&(i=rr),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zn,this.minFilter=c!==void 0?c:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,d=(o-u)/m;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new be:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,c=new Mt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends jn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=c-this.aX,d=l-this.aY;c=m*u-d*h+this.aX,l=m*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends Yr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;m*=u,d*=u,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ka=new L,Lu=new vh,Du=new vh,Uu=new vh,Vn=class extends jn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ka.subVectors(s[0],s[1]).add(s[0]),l=Ka);let h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Lu.initNonuniformCatmullRom(l.x,h.x,m.x,u.x,g,v,p),Du.initNonuniformCatmullRom(l.y,h.y,m.y,u.y,g,v,p),Uu.initNonuniformCatmullRom(l.z,h.z,m.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Lu.initCatmullRom(l.x,h.x,m.x,u.x,this.tension),Du.initCatmullRom(l.y,h.y,m.y,u.y,this.tension),Uu.initCatmullRom(l.z,h.z,m.z,u.z,this.tension));return i.set(Lu.calc(c),Du.calc(c),Uu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function q0(n,e){let t=1-n;return t*t*e}function Y0(n,e){return 2*(1-n)*n*e}function Z0(n,e){return n*n*e}function bo(n,e,t,i){return q0(n,e)+Y0(n,t)+Z0(n,i)}function J0(n,e){let t=1-n;return t*t*t*e}function $0(n,e){let t=1-n;return 3*t*t*n*e}function K0(n,e){return 3*(1-n)*n*n*e}function j0(n,e){return n*n*n*e}function So(n,e,t,i,s){return J0(n,e)+$0(n,t)+K0(n,i)+j0(n,s)}var Fo=class extends jn{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(So(e,s.x,r.x,o.x,a.x),So(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends jn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(So(e,s.x,r.x,o.x,a.x),So(e,s.y,r.y,o.y,a.y),So(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends jn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends jn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends jn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(bo(e,s.x,r.x,o.x),bo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends jn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(bo(e,s.x,r.x,o.x),bo(e,s.y,r.y,o.y),bo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(jd(a,c.x,l.x,u.x,h.x),jd(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Vn,CubicBezierCurve:Fo,CubicBezierCurve3:dl,EllipseCurve:Yr,LineCurve:Bo,LineCurve3:fl,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:zo,SplineCurve:ko}),ml=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new pl[s.type]().fromJSON(s))}return this}},Ks=class extends ml{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Bo(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Oo(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Fo(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ko(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Yr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vo=class n extends Et{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,m=new be,d=new L,g=new L,v=new L,p=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-p,d.z=f*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-p,d.z=f*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=t;_++){let y=i+_*u*s,x=Math.sin(y),I=Math.cos(y);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*x,h.y=e[A].y,h.z=e[A].x*I,o.push(h.x,h.y,h.z),m.x=_/t,m.y=A/(e.length-1),a.push(m.x,m.y);let V=c[3*A+0]*x,R=c[3*A+1],b=c[3*A+0]*I;l.push(V,R,b)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,I=x,A=x+e.length,V=x+e.length+1,R=x+1;r.push(I,A,R),r.push(V,R,A)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class n extends Et{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],m=[],d=[],g=0,v=[],p=i/2,f=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(m,3)),this.setAttribute("uv",new st(d,2));function _(){let x=new L,I=new L,A=0,V=(t-e)/i;for(let R=0;R<=r;R++){let b=[],M=R/r,U=M*(t-e)+e;for(let q=0;q<=s;q++){let W=q/s,E=W*c+a,B=Math.sin(E),G=Math.cos(E);I.x=U*B,I.y=-M*i+p,I.z=U*G,h.push(I.x,I.y,I.z),x.set(B,V,G).normalize(),m.push(x.x,x.y,x.z),d.push(W,1-M),b.push(g++)}v.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=v[b][R],U=v[b+1][R],q=v[b+1][R+1],W=v[b][R+1];(e>0||b!==0)&&(u.push(M,U,W),A+=3),(t>0||b!==r-1)&&(u.push(U,q,W),A+=3)}l.addGroup(f,A,0),f+=A}function y(x){let I=g,A=new be,V=new L,R=0,b=x===!0?e:t,M=x===!0?1:-1;for(let q=1;q<=s;q++)h.push(0,p*M,0),m.push(0,M,0),d.push(.5,.5),g++;let U=g;for(let q=0;q<=s;q++){let E=q/s*c+a,B=Math.cos(E),G=Math.sin(E);V.x=b*G,V.y=p*M,V.z=b*B,h.push(V.x,V.y,V.z),m.push(0,M,0),A.x=B*.5+.5,A.y=G*.5*M+.5,d.push(A.x,A.y),g++}for(let q=0;q<s;q++){let W=I+q,E=U+q;x===!0?u.push(E,E+1,W):u.push(E+1,E,W),R+=3}l.addGroup(f,R,x===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ri=class n extends Vt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qt=class extends Ks{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ks().fromJSON(s))}return this}},Q0={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ep(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,m,d;if(i&&(r=sg(n,e,r,t)),n.length>80*t){a=l=n[0],c=u=n[1];for(let g=t;g<s;g+=t)h=n[g],m=n[g+1],h<a&&(a=h),m<c&&(c=m),h>l&&(l=h),m>u&&(u=m);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Go(r,o,t,a,c,d,0),o}};function ep(n,e,t,i,s){let r,o;if(s===mg(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Qd(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Qd(r,n[r],n[r+1],o);return o&&_c(o,o.next)&&(Wo(o),o=o.next),o}function js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_c(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Go(n,e,t,i,s,r,o){if(!n)return;!o&&r&&cg(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?tg(n,i,s,r):eg(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Wo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=ng(js(n),e,t),Go(n,e,t,i,s,r,2)):o===2&&ig(n,e,t,i,s,r):Go(js(n),e,t,i,s,r,1);break}}}function eg(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,m=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=m&&g.y>=h&&g.y<=d&&Br(s,a,r,c,o,l,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,m=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<m?u:m:h<m?h:m,v=a>c?a>l?a:l:c>l?c:l,p=u>h?u>m?u:m:h>m?h:m,f=Gu(d,g,e,t,i),_=Gu(v,p,e,t,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=f&&x&&x.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Br(a,u,c,h,l,m,y.x,y.y)&&Zt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Br(a,u,c,h,l,m,x.x,x.y)&&Zt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Br(a,u,c,h,l,m,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Br(a,u,c,h,l,m,x.x,x.y)&&Zt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ng(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!_c(s,r)&&tp(s,i,i.next,r)&&Ho(s,r)&&Ho(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Wo(i),Wo(i.next),i=n=r),i=i.next}while(i!==n);return js(i)}function ig(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dg(o,a)){let c=np(o,a);o=js(o,o.next),c=js(c,c.next),Go(o,e,t,i,s,r,0),Go(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function sg(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=ep(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(hg(l));for(s.sort(rg),r=0;r<s.length;r++)t=og(s[r],t);return t}function rg(n,e){return n.x-e.x}function og(n,e){let t=ag(n,e);if(!t)return e;let i=np(t,n);return js(i,i.next),js(t,t.next)}function ag(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let m=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Br(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Ho(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&lg(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function lg(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function cg(n,e,t,i){let s=n;do s.z===0&&(s.z=Gu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ug(s)}function ug(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function Gu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Br(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function dg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fg(n,e)&&(Ho(n,e)&&Ho(e,n)&&pg(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||_c(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _c(n,e){return n.x===e.x&&n.y===e.y}function tp(n,e,t,i){let s=Qa(Zt(n,e,t)),r=Qa(Zt(n,e,i)),o=Qa(Zt(t,i,n)),a=Qa(Zt(t,i,e));return!!(s!==r&&o!==a||s===0&&ja(n,t,e)||r===0&&ja(n,i,e)||o===0&&ja(t,n,i)||a===0&&ja(t,e,i))}function ja(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qa(n){return n>0?1:n<0?-1:0}function fg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&tp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ho(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function pg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function np(n,e){let t=new Hu(n.i,n.x,n.y),i=new Hu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Qd(n,e,t,i){let s=new Hu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ns=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ef(e),tf(i,e);let o=e.length;t.forEach(ef);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,tf(i,t[c]);let a=Q0.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ef(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function tf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var hn=class n extends Et{constructor(e=new qt([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:gg,y,x=!1,I,A,V,R;f&&(y=f.getSpacedPoints(u),x=!0,m=!1,I=f.computeFrenetFrames(u,!1),A=new L,V=new L,R=new L),m||(p=0,d=0,g=0,v=0);let b=a.extractPoints(l),M=b.shape,U=b.holes;if(!ns.isClockWise(M)){M=M.reverse();for(let de=0,_e=U.length;de<_e;de++){let k=U[de];ns.isClockWise(k)&&(U[de]=k.reverse())}}let W=ns.triangulateShape(M,U),E=M;for(let de=0,_e=U.length;de<_e;de++){let k=U[de];M=M.concat(k)}function B(de,_e,k){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(_e,k)}let G=M.length,Y=W.length;function D(de,_e,k){let ze,ye,ge,Me=de.x-_e.x,Xe=de.y-_e.y,Le=k.x-de.x,N=k.y-de.y,T=Me*Me+Xe*Xe,ie=Me*N-Xe*Le;if(Math.abs(ie)>Number.EPSILON){let ue=Math.sqrt(T),ve=Math.sqrt(Le*Le+N*N),pe=_e.x-Xe/ue,De=_e.y+Me/ue,Re=k.x-N/ve,Fe=k.y+Le/ve,et=((Re-pe)*N-(Fe-De)*Le)/(Me*N-Xe*Le);ze=pe+Me*et-de.x,ye=De+Xe*et-de.y;let Se=ze*ze+ye*ye;if(Se<=2)return new be(ze,ye);ge=Math.sqrt(Se/2)}else{let ue=!1;Me>Number.EPSILON?Le>Number.EPSILON&&(ue=!0):Me<-Number.EPSILON?Le<-Number.EPSILON&&(ue=!0):Math.sign(Xe)===Math.sign(N)&&(ue=!0),ue?(ze=-Xe,ye=Me,ge=Math.sqrt(T)):(ze=Me,ye=Xe,ge=Math.sqrt(T/2))}return new be(ze/ge,ye/ge)}let j=[];for(let de=0,_e=E.length,k=_e-1,ze=de+1;de<_e;de++,k++,ze++)k===_e&&(k=0),ze===_e&&(ze=0),j[de]=D(E[de],E[k],E[ze]);let $=[],Q,fe=j.concat();for(let de=0,_e=U.length;de<_e;de++){let k=U[de];Q=[];for(let ze=0,ye=k.length,ge=ye-1,Me=ze+1;ze<ye;ze++,ge++,Me++)ge===ye&&(ge=0),Me===ye&&(Me=0),Q[ze]=D(k[ze],k[ge],k[Me]);$.push(Q),fe=fe.concat(Q)}for(let de=0;de<p;de++){let _e=de/p,k=d*Math.cos(_e*Math.PI/2),ze=g*Math.sin(_e*Math.PI/2)+v;for(let ye=0,ge=E.length;ye<ge;ye++){let Me=B(E[ye],j[ye],ze);se(Me.x,Me.y,-k)}for(let ye=0,ge=U.length;ye<ge;ye++){let Me=U[ye];Q=$[ye];for(let Xe=0,Le=Me.length;Xe<Le;Xe++){let N=B(Me[Xe],Q[Xe],ze);se(N.x,N.y,-k)}}}let le=g+v;for(let de=0;de<G;de++){let _e=m?B(M[de],fe[de],le):M[de];x?(V.copy(I.normals[0]).multiplyScalar(_e.x),A.copy(I.binormals[0]).multiplyScalar(_e.y),R.copy(y[0]).add(V).add(A),se(R.x,R.y,R.z)):se(_e.x,_e.y,0)}for(let de=1;de<=u;de++)for(let _e=0;_e<G;_e++){let k=m?B(M[_e],fe[_e],le):M[_e];x?(V.copy(I.normals[de]).multiplyScalar(k.x),A.copy(I.binormals[de]).multiplyScalar(k.y),R.copy(y[de]).add(V).add(A),se(R.x,R.y,R.z)):se(k.x,k.y,h/u*de)}for(let de=p-1;de>=0;de--){let _e=de/p,k=d*Math.cos(_e*Math.PI/2),ze=g*Math.sin(_e*Math.PI/2)+v;for(let ye=0,ge=E.length;ye<ge;ye++){let Me=B(E[ye],j[ye],ze);se(Me.x,Me.y,h+k)}for(let ye=0,ge=U.length;ye<ge;ye++){let Me=U[ye];Q=$[ye];for(let Xe=0,Le=Me.length;Xe<Le;Xe++){let N=B(Me[Xe],Q[Xe],ze);x?se(N.x,N.y+y[u-1].y,y[u-1].x+k):se(N.x,N.y,h+k)}}}O(),re();function O(){let de=s.length/3;if(m){let _e=0,k=G*_e;for(let ze=0;ze<Y;ze++){let ye=W[ze];Te(ye[2]+k,ye[1]+k,ye[0]+k)}_e=u+p*2,k=G*_e;for(let ze=0;ze<Y;ze++){let ye=W[ze];Te(ye[0]+k,ye[1]+k,ye[2]+k)}}else{for(let _e=0;_e<Y;_e++){let k=W[_e];Te(k[2],k[1],k[0])}for(let _e=0;_e<Y;_e++){let k=W[_e];Te(k[0]+G*u,k[1]+G*u,k[2]+G*u)}}i.addGroup(de,s.length/3-de,0)}function re(){let de=s.length/3,_e=0;ce(E,_e),_e+=E.length;for(let k=0,ze=U.length;k<ze;k++){let ye=U[k];ce(ye,_e),_e+=ye.length}i.addGroup(de,s.length/3-de,1)}function ce(de,_e){let k=de.length;for(;--k>=0;){let ze=k,ye=k-1;ye<0&&(ye=de.length-1);for(let ge=0,Me=u+p*2;ge<Me;ge++){let Xe=G*ge,Le=G*(ge+1),N=_e+ze+Xe,T=_e+ye+Xe,ie=_e+ye+Le,ue=_e+ze+Le;Ce(N,T,ie,ue)}}}function se(de,_e,k){c.push(de),c.push(_e),c.push(k)}function Te(de,_e,k){Ne(de),Ne(_e),Ne(k);let ze=s.length/3,ye=_.generateTopUV(i,s,ze-3,ze-2,ze-1);je(ye[0]),je(ye[1]),je(ye[2])}function Ce(de,_e,k,ze){Ne(de),Ne(_e),Ne(ze),Ne(_e),Ne(k),Ne(ze);let ye=s.length/3,ge=_.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);je(ge[0]),je(ge[1]),je(ge[3]),je(ge[1]),je(ge[2]),je(ge[3])}function Ne(de){s.push(c[de*3+0]),s.push(c[de*3+1]),s.push(c[de*3+2])}function je(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return vg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pl[s.type]().fromJSON(s)),new n(i,e.options)}},gg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new be(r,o),new be(a,c),new be(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],m=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],f=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-h),new be(m,1-g),new be(v,1-f)]:[new be(a,1-c),new be(u,1-h),new be(d,1-g),new be(p,1-f)]}};function vg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bt=class n extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,m=t/c,d=[],g=[],v=[],p=[];for(let f=0;f<u;f++){let _=f*m-o;for(let y=0;y<l;y++){let x=y*h-r;g.push(x,-_,0),v.push(0,0,1),p.push(y/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let y=_+l*f,x=_+l*(f+1),I=_+1+l*(f+1),A=_+1+l*f;d.push(y,x,A),d.push(x,I,A)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var oi=class n extends Et{constructor(e=new qt([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(o,2));function l(u){let h=s.length/3,m=u.extractPoints(t),d=m.shape,g=m.holes;ns.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,f=g.length;p<f;p++){let _=g[p];ns.isClockWise(_)===!0&&(g[p]=_.reverse())}let v=ns.triangulateShape(d,g);for(let p=0,f=g.length;p<f;p++){let _=g[p];d=d.concat(_)}for(let p=0,f=d.length;p<f;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,f=v.length;p<f;p++){let _=v[p],y=_[0]+h,x=_[1]+h,I=_[2]+h;i.push(y,x,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function yg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var _n=class n extends Et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,m=new L,d=[],g=[],v=[],p=[];for(let f=0;f<=i;f++){let _=[],y=f/i,x=0;f===0&&o===0?x=.5/t:f===i&&c===Math.PI&&(x=-.5/t);for(let I=0;I<=t;I++){let A=I/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),m.copy(h).normalize(),v.push(m.x,m.y,m.z),p.push(A+x,1-y),_.push(l++)}u.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let y=u[f][_+1],x=u[f][_],I=u[f+1][_],A=u[f+1][_+1];(f!==0||o>0)&&d.push(y,x,A),(f!==i-1||c<Math.PI)&&d.push(x,I,A)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ai=class n extends Et{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,h=new L,m=new L;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let v=g/s*r,p=d/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(h,u).normalize(),c.push(m.x,m.y,m.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(v,p,_),o.push(p,f,_)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var os=class n extends Et{constructor(e=new zo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new be,u=new L,h=[],m=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(m,3)),this.setAttribute("uv",new st(d,2));function v(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),_(),f()}function p(y){u=e.getPointAt(y/t,u);let x=o.normals[y],I=o.binormals[y];for(let A=0;A<=s;A++){let V=A/s*Math.PI*2,R=Math.sin(V),b=-Math.cos(V);c.x=b*x.x+R*I.x,c.y=b*x.y+R*I.y,c.z=b*x.z+R*I.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let I=(s+1)*(y-1)+(x-1),A=(s+1)*y+(x-1),V=(s+1)*y+x,R=(s+1)*(y-1)+x;g.push(I,A,R),g.push(A,V,R)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)l.x=y/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new pl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Rt=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xo=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gl=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function el(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ou:r=e,a=2*t-i;break;case zu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:o=e,c=2*i-t;break;case zu:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,f=-m*p+2*m*v-m*g,_=(1+m)*p+(-1.5-2*m)*v+(-.5+m)*g+1,y=(-1-d)*p+(1.5+d)*v+.5*g,x=d*p-d*v;for(let I=0;I!==a;++I)r[I]=f*o[u+I]+_*o[l+I]+y*o[c+I]+x*o[h+I];return r}},xl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*h+o[c+m]*u;return r}},_l=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case To:t=this.InterpolantFactoryMethodDiscrete;break;case rl:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&xg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,m=h-i,d=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[m+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,m=o*i;for(let d=0;d!==i;++d)t[m+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=rl;var As=class extends li{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=To;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends li{};Ml.prototype.ValueTypeName="color";var bl=class extends li{};bl.prototype.ValueTypeName="number";var Sl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},qo=class extends li{InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends li{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=To;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends li{};Tl.prototype.ValueTypeName="vector";var Wu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=l.length;h<m;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},ip=new wl,Zr=class{constructor(e){this.manager=e!==void 0?e:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Al=class extends Zr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Wu.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=zr("img");function c(){u(),Wu.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var _i=class extends Zr{constructor(e){super(e)}load(e,t,i,s){let r=new Cn,o=new Al(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Cs=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yo=class extends Cs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nu=new Mt,nf=new L,sf=new L,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sf),t.updateMatrixWorld(),Nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xu=class extends Zo{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jo=class extends Cs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},rf=new Mt,xo=new L,Fu=new L,qu=class extends Zo{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),i.position.copy(xo),Fu.copy(i.position),Fu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Fu),i.updateMatrixWorld(),s.makeTranslation(-xo.x,-xo.y,-xo.z),rf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rf)}},ci=class extends Cs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},er=class extends Io{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yu=class extends Zo{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$o=class extends Cs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var tr=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var El=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var yh="\\[\\]\\.:\\/",_g=new RegExp("["+yh+"]","g"),xh="[^"+yh+"]",Mg="[^"+yh.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",xh),Sg=/(WCOD+)?/.source.replace("WCOD",Mg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Ag=new RegExp("^"+bg+Sg+Tg+wg+"$"),Eg=["material","materials","bones","map"],Zu=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(e){let t=Ag.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Eg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Zu;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y_=new Float32Array(1);var of=new Mt,nr=class{constructor(e,t,i=0,s=1/0){this.ray=new ws(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return of.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(of),this}intersectObject(e,t=!0,i=[]){return Ju(e,this,i,t),i.sort(af),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ju(e[s],this,i,t);return i.sort(af),i}};function af(n,e){return n.distance-e.distance}function Ju(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ju(r[o],e,t,!0)}}function _h(n,e,t,i){let s=Cg(i);switch(t){case rh:return n*e;case ah:return n*e;case lh:return n*e*2;case Wl:return n*e/s.components*s.byteLength;case Xl:return n*e/s.components*s.byteLength;case ch:return n*e*2/s.components*s.byteLength;case ql:return n*e*2/s.components*s.byteLength;case oh:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case Yl:return n*e*4/s.components*s.byteLength;case Qo:case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:case Kl:return Math.max(n,16)*Math.max(e,8)/4;case Zl:case $l:return Math.max(n,8)*Math.max(e,8)/2;case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ia:case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uh:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cg(n){switch(n){case Gn:case nh:return{byteLength:1,components:1};case Jr:case ih:case Ui:return{byteLength:2,components:1};case Gl:case Hl:return{byteLength:2,components:4};case Di:case Vl:case bi:return{byteLength:4,components:1};case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);function Ep(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Lg(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let m=0;for(let d=1;d<h.length;d++){let g=h[m],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++m,h[m]=v)}h.length=m+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Dg=`#ifdef USE_ALPHAHASH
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
}`,gt={alphahash_fragment:Dg,alphahash_pars_fragment:Ug,alphamap_fragment:Ng,alphamap_pars_fragment:Fg,alphatest_fragment:Bg,alphatest_pars_fragment:Og,aomap_fragment:zg,aomap_pars_fragment:kg,batching_pars_vertex:Vg,batching_vertex:Gg,begin_vertex:Hg,beginnormal_vertex:Wg,bsdfs:Xg,iridescence_fragment:qg,bumpmap_pars_fragment:Yg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Kg,color_fragment:jg,color_pars_fragment:Qg,color_pars_vertex:e1,color_vertex:t1,common:n1,cube_uv_reflection_fragment:i1,defaultnormal_vertex:s1,displacementmap_pars_vertex:r1,displacementmap_vertex:o1,emissivemap_fragment:a1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:u1,envmap_fragment:h1,envmap_common_pars_fragment:d1,envmap_pars_fragment:f1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:w1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:v1,fog_fragment:y1,fog_pars_fragment:x1,gradientmap_pars_fragment:_1,lightmap_pars_fragment:M1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:S1,lights_pars_begin:T1,lights_toon_fragment:A1,lights_toon_pars_fragment:E1,lights_phong_fragment:C1,lights_phong_pars_fragment:R1,lights_physical_fragment:P1,lights_physical_pars_fragment:I1,lights_fragment_begin:L1,lights_fragment_maps:D1,lights_fragment_end:U1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:O1,map_fragment:z1,map_pars_fragment:k1,map_particle_fragment:V1,map_particle_pars_fragment:G1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:W1,morphinstance_vertex:X1,morphcolor_vertex:q1,morphnormal_vertex:Y1,morphtarget_pars_vertex:Z1,morphtarget_vertex:J1,normal_fragment_begin:$1,normal_fragment_maps:K1,normal_pars_fragment:j1,normal_pars_vertex:Q1,normal_vertex:ev,normalmap_pars_fragment:tv,clearcoat_normal_fragment_begin:nv,clearcoat_normal_fragment_maps:iv,clearcoat_pars_fragment:sv,iridescence_pars_fragment:rv,opaque_fragment:ov,packing:av,premultiplied_alpha_fragment:lv,project_vertex:cv,dithering_fragment:uv,dithering_pars_fragment:hv,roughnessmap_fragment:dv,roughnessmap_pars_fragment:fv,shadowmap_pars_fragment:pv,shadowmap_pars_vertex:mv,shadowmap_vertex:gv,shadowmask_pars_fragment:vv,skinbase_vertex:yv,skinning_pars_vertex:xv,skinning_vertex:_v,skinnormal_vertex:Mv,specularmap_fragment:bv,specularmap_pars_fragment:Sv,tonemapping_fragment:Tv,tonemapping_pars_fragment:wv,transmission_fragment:Av,transmission_pars_fragment:Ev,uv_pars_fragment:Cv,uv_pars_vertex:Rv,uv_vertex:Pv,worldpos_vertex:Iv,background_vert:Lv,background_frag:Dv,backgroundCube_vert:Uv,backgroundCube_frag:Nv,cube_vert:Fv,cube_frag:Bv,depth_vert:Ov,depth_frag:zv,distanceRGBA_vert:kv,distanceRGBA_frag:Vv,equirect_vert:Gv,equirect_frag:Hv,linedashed_vert:Wv,linedashed_frag:Xv,meshbasic_vert:qv,meshbasic_frag:Yv,meshlambert_vert:Zv,meshlambert_frag:Jv,meshmatcap_vert:$v,meshmatcap_frag:Kv,meshnormal_vert:jv,meshnormal_frag:Qv,meshphong_vert:ey,meshphong_frag:ty,meshphysical_vert:ny,meshphysical_frag:iy,meshtoon_vert:sy,meshtoon_frag:ry,points_vert:oy,points_frag:ay,shadow_vert:ly,shadow_frag:cy,sprite_vert:uy,sprite_frag:hy},Be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ni={basic:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:In([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:In([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:In([Be.points,Be.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:In([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:In([Be.common,Be.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:In([Be.sprite,Be.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:In([Be.common,Be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:In([Be.lights,Be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ni.physical={uniforms:In([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Mc={r:0,b:0,g:0},lr=new yi,dy=new Mt;function fy(n,e,t,i,s,r,o){let a=new Ze(0),c=r===!0?0:1,l,u,h=null,m=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,I=g(y);I===null?f(a,c):I&&I.isColor&&(f(I,1),x=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){let I=g(x);I&&(I.isCubeTexture||I.mapping===Ko)?(u===void 0&&(u=new Ke(new Ct(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:ar(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,V,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),lr.copy(x.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dy.makeRotationFromEuler(lr)),u.material.toneMapped=wt.getTransfer(I.colorSpace)!==Ft,(h!==I||m!==I.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=I,m=I.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Ke(new bt(2,2),new Kt({name:"BackgroundMaterial",uniforms:ar(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=wt.getTransfer(I.colorSpace)!==Ft,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||m!==I.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=I,m=I.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,x){y.getRGB(Mc,gh(n)),i.buffers.color.setClear(Mc.r,Mc.g,Mc.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:v,addToRenderList:p,dispose:_}}function py(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(M,U,q,W,E){let B=!1,G=h(W,q,U);r!==G&&(r=G,l(r.object)),B=d(M,W,q,E),B&&g(M,W,q,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(M,U,q,W),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,U,q){let W=q.wireframe===!0,E=i[M.id];E===void 0&&(E={},i[M.id]=E);let B=E[U.id];B===void 0&&(B={},E[U.id]=B);let G=B[W];return G===void 0&&(G=m(c()),B[W]=G),G}function m(M){let U=[],q=[],W=[];for(let E=0;E<t;E++)U[E]=0,q[E]=0,W[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:q,attributeDivisors:W,object:M,attributes:{},index:null}}function d(M,U,q,W){let E=r.attributes,B=U.attributes,G=0,Y=q.getAttributes();for(let D in Y)if(Y[D].location>=0){let $=E[D],Q=B[D];if(Q===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;G++}return r.attributesNum!==G||r.index!==W}function g(M,U,q,W){let E={},B=U.attributes,G=0,Y=q.getAttributes();for(let D in Y)if(Y[D].location>=0){let $=B[D];$===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),E[D]=Q,G++}r.attributes=E,r.attributesNum=G,r.index=W}function v(){let M=r.newAttributes;for(let U=0,q=M.length;U<q;U++)M[U]=0}function p(M){f(M,0)}function f(M,U){let q=r.newAttributes,W=r.enabledAttributes,E=r.attributeDivisors;q[M]=1,W[M]===0&&(n.enableVertexAttribArray(M),W[M]=1),E[M]!==U&&(n.vertexAttribDivisor(M,U),E[M]=U)}function _(){let M=r.newAttributes,U=r.enabledAttributes;for(let q=0,W=U.length;q<W;q++)U[q]!==M[q]&&(n.disableVertexAttribArray(q),U[q]=0)}function y(M,U,q,W,E,B,G){G===!0?n.vertexAttribIPointer(M,U,q,E,B):n.vertexAttribPointer(M,U,q,W,E,B)}function x(M,U,q,W){v();let E=W.attributes,B=q.getAttributes(),G=U.defaultAttributeValues;for(let Y in B){let D=B[Y];if(D.location>=0){let j=E[Y];if(j===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let $=j.normalized,Q=j.itemSize,fe=e.get(j);if(fe===void 0)continue;let le=fe.buffer,O=fe.type,re=fe.bytesPerElement,ce=O===n.INT||O===n.UNSIGNED_INT||j.gpuType===Vl;if(j.isInterleavedBufferAttribute){let se=j.data,Te=se.stride,Ce=j.offset;if(se.isInstancedInterleavedBuffer){for(let Ne=0;Ne<D.locationSize;Ne++)f(D.location+Ne,se.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ne=0;Ne<D.locationSize;Ne++)p(D.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,le);for(let Ne=0;Ne<D.locationSize;Ne++)y(D.location+Ne,Q/D.locationSize,O,$,Te*re,(Ce+Q/D.locationSize*Ne)*re,ce)}else{if(j.isInstancedBufferAttribute){for(let se=0;se<D.locationSize;se++)f(D.location+se,j.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<D.locationSize;se++)p(D.location+se);n.bindBuffer(n.ARRAY_BUFFER,le);for(let se=0;se<D.locationSize;se++)y(D.location+se,Q/D.locationSize,O,$,Q*re,Q/D.locationSize*se*re,ce)}}else if(G!==void 0){let $=G[Y];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(D.location,$);break;case 3:n.vertexAttrib3fv(D.location,$);break;case 4:n.vertexAttrib4fv(D.location,$);break;default:n.vertexAttrib1fv(D.location,$)}}}}_()}function I(){R();for(let M in i){let U=i[M];for(let q in U){let W=U[q];for(let E in W)u(W[E].object),delete W[E];delete U[q]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let U=i[M.id];for(let q in U){let W=U[q];for(let E in W)u(W[E].object),delete W[E];delete U[q]}delete i[M.id]}function V(M){for(let U in i){let q=i[U];if(q[M.id]===void 0)continue;let W=q[M.id];for(let E in W)u(W[E].object),delete W[E];delete q[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:V,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function my(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function c(l,u,h,m){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],m[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,m,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*m[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let V=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(V){return!(V!==ui&&i.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(V){let R=V===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(V!==Gn&&i.convert(V)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==bi&&!R)}function c(V){if(V==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:I,maxSamples:A}}function vy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let d=h.length!==0||m||i!==0||s;return s=m,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){t=u(h,m,0)},this.setState=function(h,m,d){let g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let _=r?0:i,y=_*4,x=f.clippingState||null;c.value=x,x=u(g,m,y,d);for(let I=0;I!==y;++I)x[I]=t[I];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,m,d,g){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let f=d+v*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,x=d;y!==v;++y,x+=4)o.copy(h[y]).applyMatrix4(_,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function yy(n){let e=new WeakMap;function t(o,a){return a===Ol?o.mapping=ir:a===zl&&(o.mapping=sr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===zl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gr(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Kr=4,sp=[.125,.215,.35,.446,.526,.582],hr=20,Mh=new er,rp=new Ze,bh=null,Sh=0,Th=0,wh=!1,ur=(1+Math.sqrt(5))/2,$r=1/ur,op=[new L(-ur,$r,0),new L(ur,$r,0),new L(-$r,0,ur),new L($r,0,ur),new L(0,ur,-$r),new L(0,ur,$r),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Qr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){bh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,Sh,Th),this._renderer.xr.enabled=wh,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Ui,format:ui,colorSpace:qs,depthBuffer:!1},s=ap(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ap(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xy(r)),this._blurMaterial=_y(r,e,t)}return s}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Mh)}_sceneToCubeUV(e,t,i,s){let a=new yn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,m=u.toneMapping;u.getClearColor(rp),u.toneMapping=cs,u.autoClear=!1;let d=new kn({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),g=new Ke(new Ct,d),v=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,v=!0):(d.color.copy(rp),v=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):_===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let y=this._cubeSize;bc(s,_*y,f>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ir||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;bc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Mh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=op[(s-r-1)%op.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ke(this._lodPlanes[s],l),m=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hr-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):hr;p>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hr}`);let f=[],_=0;for(let V=0;V<hr;++V){let R=V/v,b=Math.exp(-R*R/2);f.push(b),V===0?_+=b:V<p&&(_+=2*b)}for(let V=0;V<f.length;V++)f[V]=f[V]/_;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-i;let x=this._sizeLods[s],I=3*x*(s>y-Kr?s-y+Kr:0),A=4*(this._cubeSize-x);bc(t,I,A,3*x,2*x),c.setRenderTarget(t),c.render(h,Mh)}};function xy(n){let e=[],t=[],i=[],s=n,r=n-Kr+1+sp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Kr?c=sp[o-n+Kr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,m=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,p=2,f=1,_=new Float32Array(v*g*d),y=new Float32Array(p*g*d),x=new Float32Array(f*g*d);for(let A=0;A<d;A++){let V=A%3*2/3-1,R=A>2?0:-1,b=[V,R,0,V+2/3,R,0,V+2/3,R+1,0,V,R,0,V+2/3,R+1,0,V,R+1,0];_.set(b,v*g*A),y.set(m,p*g*A);let M=[A,A,A,A,A,A];x.set(M,f*g*A)}let I=new Et;I.setAttribute("position",new $t(_,v)),I.setAttribute("uv",new $t(y,p)),I.setAttribute("faceIndex",new $t(x,f)),e.push(I),s>Kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ap(n,e,t){let i=new si(n,e,t);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function _y(n,e,t){let i=new Float32Array(hr),s=new L(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function lp(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function cp(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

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
	`}function My(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ol||c===zl,u=c===ir||c===sr;if(l||u){let h=e.get(a),m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Qr(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Qr(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function by(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&or("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sy(n,e,t,i){let s={},r=new WeakMap;function o(h){let m=h.target;m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(e.remove(d),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(h){let m=h.attributes;for(let d in m)e.update(m[d],n.ARRAY_BUFFER)}function l(h){let m=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){let I=_[y+0],A=_[y+1],V=_[y+2];m.push(I,A,A,V,V,I)}}else if(g!==void 0){let _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let I=y+0,A=y+1,V=y+2;m.push(I,A,A,V,V,I)}}else return;let p=new(mh(m)?Po:Ro)(m,1);p.version=v;let f=r.get(h);f&&e.remove(f),r.set(h,p)}function u(h){let m=r.get(h);if(m){let d=h.index;d!==null&&m.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Ty(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){n.drawElements(i,d,r,m*o),t.update(d,i,1)}function l(m,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,m*o,g),t.update(d,i,g))}function u(m,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,g);let p=0;for(let f=0;f<g;f++)p+=d[f];t.update(p,i,1)}function h(m,d,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)l(m[f]/o,d[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,m,0,v,0,g);let f=0;for(let _=0;_<g;_++)f+=d[_]*v[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ay(n,e,t){let i=new WeakMap,s=new Nt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==h){let b=function(){V.dispose(),i.delete(a),a.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,I=1;x>e.maxTextureSize&&(I=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*I*4*h),V=new Co(A,x,I,h);V.type=bi,V.needsUpdate=!0;let R=y*4;for(let M=0;M<h;M++){let U=p[M],q=f[M],W=_[M],E=x*I*4*M;for(let B=0;B<U.count;B++){let G=B*R;d===!0&&(s.fromBufferAttribute(U,B),A[E+G+0]=s.x,A[E+G+1]=s.y,A[E+G+2]=s.z,A[E+G+3]=0),g===!0&&(s.fromBufferAttribute(q,B),A[E+G+4]=s.x,A[E+G+5]=s.y,A[E+G+6]=s.z,A[E+G+7]=0),v===!0&&(s.fromBufferAttribute(W,B),A[E+G+8]=s.x,A[E+G+9]=s.y,A[E+G+10]=s.z,A[E+G+11]=W.itemSize===4?s.w:1)}}m={count:h,texture:V,size:new be(x,I)},i.set(a,m),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Ey(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Cp=new Cn,up=new $s(1,1),Rp=new Co,Pp=new cl,Ip=new Lo,hp=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=hp[s];if(r===void 0&&(r=new Float32Array(s),hp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wc(n,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function Py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function Ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;mp.set(i),n.uniformMatrix2fv(this.addr,!1,mp),fn(t,i)}}function Dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),fn(t,i)}}function Uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;fp.set(i),n.uniformMatrix4fv(this.addr,!1,fp),fn(t,i)}}function Ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function Hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(up.compareFunction=dh,r=up):r=Cp,t.setTexture2D(e||r,s)}function Wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pp,s)}function Xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ip,s)}function qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rp,s)}function Yy(n){switch(n){case 5126:return Cy;case 35664:return Ry;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Uy;case 5124:case 35670:return Ny;case 35667:case 35671:return Fy;case 35668:case 35672:return By;case 35669:case 35673:return Oy;case 5125:return zy;case 36294:return ky;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}function Zy(n,e){n.uniform1fv(this.addr,e)}function Jy(n,e){let t=eo(e,this.size,2);n.uniform2fv(this.addr,t)}function $y(n,e){let t=eo(e,this.size,3);n.uniform3fv(this.addr,t)}function Ky(n,e){let t=eo(e,this.size,4);n.uniform4fv(this.addr,t)}function jy(n,e){let t=eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qy(n,e){let t=eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ex(n,e){let t=eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tx(n,e){n.uniform1iv(this.addr,e)}function nx(n,e){n.uniform2iv(this.addr,e)}function ix(n,e){n.uniform3iv(this.addr,e)}function sx(n,e){n.uniform4iv(this.addr,e)}function rx(n,e){n.uniform1uiv(this.addr,e)}function ox(n,e){n.uniform2uiv(this.addr,e)}function ax(n,e){n.uniform3uiv(this.addr,e)}function lx(n,e){n.uniform4uiv(this.addr,e)}function cx(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Cp,r[o])}function ux(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pp,r[o])}function hx(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ip,r[o])}function dx(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rp,r[o])}function fx(n){switch(n){case 5126:return Zy;case 35664:return Jy;case 35665:return $y;case 35666:return Ky;case 35674:return jy;case 35675:return Qy;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return dx}}var Eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yy(t.type)}},Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function gp(n,e){n.seq.push(e),n.map[e.id]=e}function px(n,e,t){let i=n.name,s=i.length;for(Ah.lastIndex=0;;){let r=Ah.exec(i),o=Ah.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){gp(t,l===void 0?new Eh(a,n,e):new Ch(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Rh(a),gp(t,h)),t=h}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);px(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function vp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var mx=37297,gx=0;function vx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var yp=new dt;function yx(n){wt._getMatrix(yp,wt.workingColorSpace,n);let e=`mat3( ${yp.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case wo:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+vx(n.getShaderSource(e),o)}else return s}function xx(n,e){let t=yx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _x(n,e){let t;switch(e){case Pf:t="Linear";break;case If:t="Reinhard";break;case Lf:t="Cineon";break;case Bl:t="ACESFilmic";break;case Uf:t="AgX";break;case Nf:t="Neutral";break;case Df:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new L;function Mx(){wt.getLuminanceCoefficients(Sc);let n=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function Sx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function sa(n){return n!==""}function _p(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(wx,Ex)}var Ax=new Map;function Ex(n,e){let t=gt[e];if(t===void 0){let i=Ax.get(e);if(i!==void 0)t=gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ph(t)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(n){return n.replace(Cx,Rx)}function Rx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Px(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ku?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Rl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function Ix(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case Ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case sr:e="ENVMAP_MODE_REFRACTION";break}return e}function Dx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case eh:e="ENVMAP_BLENDING_MULTIPLY";break;case Cf:e="ENVMAP_BLENDING_MIX";break;case Rf:e="ENVMAP_BLENDING_ADD";break}return e}function Ux(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Nx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Px(t),l=Ix(t),u=Lx(t),h=Dx(t),m=Ux(t),d=bx(t),g=Sx(r),v=s.createProgram(),p,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),f.length>0&&(f+=`
`)):(p=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),f=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?gt.tonemapping_pars_fragment:"",t.toneMapping!==cs?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,xx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=Ph(o),o=_p(o,t),o=Mp(o,t),a=Ph(a),a=_p(a,t),a=Mp(a,t),o=bp(o),a=bp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=_+p+o,x=_+f+a,I=vp(s,s.VERTEX_SHADER,y),A=vp(s,s.FRAGMENT_SHADER,x);s.attachShader(v,I),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function V(U){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(v).trim(),W=s.getShaderInfoLog(I).trim(),E=s.getShaderInfoLog(A).trim(),B=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,A);else{let Y=xp(s,I,"vertex"),D=xp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+q+`
`+Y+`
`+D)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||E==="")&&(G=!1);G&&(U.diagnostics={runnable:B,programLog:q,vertexShader:{log:W,prefix:p},fragmentShader:{log:E,prefix:f}})}s.deleteShader(I),s.deleteShader(A),R=new jr(s,v),b=Tx(s,v)}let R;this.getUniforms=function(){return R===void 0&&V(this),R};let b;this.getAttributes=function(){return b===void 0&&V(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,mx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=A,this}var Fx=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lh(e),t.set(e,i)),i}},Lh=class{constructor(e){this.id=Fx++,this.code=e,this.usedTimes=0}};function Bx(n,e,t,i,s,r,o){let a=new kr,c=new Ih,l=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,U,q,W){let E=q.fog,B=W.geometry,G=b.isMeshStandardMaterial?q.environment:null,Y=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),D=Y&&Y.mapping===Ko?Y.image.height:null,j=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Q=$!==void 0?$.length:0,fe=0;B.morphAttributes.position!==void 0&&(fe=1),B.morphAttributes.normal!==void 0&&(fe=2),B.morphAttributes.color!==void 0&&(fe=3);let le,O,re,ce;if(j){let ht=Ni[j];le=ht.vertexShader,O=ht.fragmentShader}else le=b.vertexShader,O=b.fragmentShader,c.update(b),re=c.getVertexShaderID(b),ce=c.getFragmentShaderID(b);let se=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Ce=W.isInstancedMesh===!0,Ne=W.isBatchedMesh===!0,je=!!b.map,de=!!b.matcap,_e=!!Y,k=!!b.aoMap,ze=!!b.lightMap,ye=!!b.bumpMap,ge=!!b.normalMap,Me=!!b.displacementMap,Xe=!!b.emissiveMap,Le=!!b.metalnessMap,N=!!b.roughnessMap,T=b.anisotropy>0,ie=b.clearcoat>0,ue=b.dispersion>0,ve=b.iridescence>0,pe=b.sheen>0,De=b.transmission>0,Re=T&&!!b.anisotropyMap,Fe=ie&&!!b.clearcoatMap,et=ie&&!!b.clearcoatNormalMap,Se=ie&&!!b.clearcoatRoughnessMap,ke=ve&&!!b.iridescenceMap,Je=ve&&!!b.iridescenceThicknessMap,K=pe&&!!b.sheenColorMap,S=pe&&!!b.sheenRoughnessMap,F=!!b.specularMap,z=!!b.specularColorMap,Z=!!b.specularIntensityMap,P=De&&!!b.transmissionMap,J=De&&!!b.thicknessMap,X=!!b.gradientMap,ee=!!b.alphaMap,he=b.alphaTest>0,Ae=!!b.alphaHash,$e=!!b.extensions,rt=cs;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(rt=n.toneMapping);let vt={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:O,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:ce,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ne,batchingColor:Ne&&W._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&W.instanceColor!==null,instancingMorph:Ce&&W.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:qs,alphaToCoverage:!!b.alphaToCoverage,map:je,matcap:de,envMap:_e,envMapMode:_e&&Y.mapping,envMapCubeUVHeight:D,aoMap:k,lightMap:ze,bumpMap:ye,normalMap:ge,displacementMap:m&&Me,emissiveMap:Xe,normalMapObjectSpace:ge&&b.normalMapType===zf,normalMapTangentSpace:ge&&b.normalMapType===hh,metalnessMap:Le,roughnessMap:N,anisotropy:T,anisotropyMap:Re,clearcoat:ie,clearcoatMap:Fe,clearcoatNormalMap:et,clearcoatRoughnessMap:Se,dispersion:ue,iridescence:ve,iridescenceMap:ke,iridescenceThicknessMap:Je,sheen:pe,sheenColorMap:K,sheenRoughnessMap:S,specularMap:F,specularColorMap:z,specularIntensityMap:Z,transmission:De,transmissionMap:P,thicknessMap:J,gradientMap:X,opaque:b.transparent===!1&&b.blending===Hs&&b.alphaToCoverage===!1,alphaMap:ee,alphaTest:he,alphaHash:Ae,combine:b.combine,mapUv:je&&v(b.map.channel),aoMapUv:k&&v(b.aoMap.channel),lightMapUv:ze&&v(b.lightMap.channel),bumpMapUv:ye&&v(b.bumpMap.channel),normalMapUv:ge&&v(b.normalMap.channel),displacementMapUv:Me&&v(b.displacementMap.channel),emissiveMapUv:Xe&&v(b.emissiveMap.channel),metalnessMapUv:Le&&v(b.metalnessMap.channel),roughnessMapUv:N&&v(b.roughnessMap.channel),anisotropyMapUv:Re&&v(b.anisotropyMap.channel),clearcoatMapUv:Fe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:K&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:S&&v(b.sheenRoughnessMap.channel),specularMapUv:F&&v(b.specularMap.channel),specularColorMapUv:z&&v(b.specularColorMap.channel),specularIntensityMapUv:Z&&v(b.specularIntensityMap.channel),transmissionMapUv:P&&v(b.transmissionMap.channel),thicknessMapUv:J&&v(b.thicknessMap.channel),alphaMapUv:ee&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ge||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!B.attributes.uv&&(je||ee),fog:!!E,useFog:b.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Te,skinning:W.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:je&&b.map.isVideoTexture===!0&&wt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:Xe&&b.emissiveMap.isVideoTexture===!0&&wt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bt,flipSided:b.side===Bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$e&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&b.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let U in b.defines)M.push(U),M.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],U;if(M){let q=Ni[M];U=jf.clone(q.uniforms)}else U=b.uniforms;return U}function I(b,M){let U;for(let q=0,W=u.length;q<W;q++){let E=u[q];if(E.cacheKey===M){U=E,++U.usedTimes;break}}return U===void 0&&(U=new Nx(n,M,b,r),u.push(U)),U}function A(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function V(b){c.remove(b)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:I,releaseProgram:A,releaseShaderCache:V,programs:u,dispose:R}}function Ox(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Tp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,m,d,g,v,p){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:m,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},n[e]=f):(f.id=h.id,f.object=h,f.geometry=m,f.material=d,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=p),e++,f}function a(h,m,d,g,v,p){let f=o(h,m,d,g,v,p);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function c(h,m,d,g,v,p){let f=o(h,m,d,g,v,p);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,m){t.length>1&&t.sort(h||zx),i.length>1&&i.sort(m||Tp),s.length>1&&s.sort(m||Tp)}function u(){for(let h=e,m=n.length;h<m;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function kx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new wp,n.set(i,[o])):s>=r.length?(o=new wp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ze};break;case"SpotLight":t={position:new L,direction:new L,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Gx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hx=0;function Wx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xx(n){let e=new Vx,t=Gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new Mt,o=new Mt;function a(l){let u=0,h=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,v=0,p=0,f=0,_=0,y=0,x=0,I=0,A=0,V=0;l.sort(Wx);for(let b=0,M=l.length;b<M;b++){let U=l[b],q=U.color,W=U.intensity,E=U.distance,B=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=q.r*W,h+=q.g*W,m+=q.b*W;else if(U.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(U.sh.coefficients[G],W);V++}else if(U.isDirectionalLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,D=t.get(U);D.shadowIntensity=Y.intensity,D.shadowBias=Y.bias,D.shadowNormalBias=Y.normalBias,D.shadowRadius=Y.radius,D.shadowMapSize=Y.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=U.shadow.matrix,_++}i.directional[d]=G,d++}else if(U.isSpotLight){let G=e.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy(q).multiplyScalar(W),G.distance=E,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,i.spot[v]=G;let Y=U.shadow;if(U.map&&(i.spotLightMap[I]=U.map,I++,Y.updateMatrices(U),U.castShadow&&A++),i.spotLightMatrix[v]=Y.matrix,U.castShadow){let D=t.get(U);D.shadowIntensity=Y.intensity,D.shadowBias=Y.bias,D.shadowNormalBias=Y.normalBias,D.shadowRadius=Y.radius,D.shadowMapSize=Y.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=B,x++}v++}else if(U.isRectAreaLight){let G=e.get(U);G.color.copy(q).multiplyScalar(W),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),i.rectArea[p]=G,p++}else if(U.isPointLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),G.distance=U.distance,G.decay=U.decay,U.castShadow){let Y=U.shadow,D=t.get(U);D.shadowIntensity=Y.intensity,D.shadowBias=Y.bias,D.shadowNormalBias=Y.normalBias,D.shadowRadius=Y.radius,D.shadowMapSize=Y.mapSize,D.shadowCameraNear=Y.camera.near,D.shadowCameraFar=Y.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=U.shadow.matrix,y++}i.point[g]=G,g++}else if(U.isHemisphereLight){let G=e.get(U);G.skyColor.copy(U.color).multiplyScalar(W),G.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[f]=G,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==f||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==I||R.numLightProbes!==V)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=V,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=f,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=I,R.numLightProbes=V,i.version=Hx++)}function c(l,u){let h=0,m=0,d=0,g=0,v=0,p=u.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let y=l[f];if(y.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),h++}else if(y.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=i.point[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function Ap(n){let e=new Xx(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function qx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ap(n),e.set(s,[a])):r>=o.length?(a=new Ap(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Yx=`void main() {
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
}`;function Jx(n,e,t){let i=new Xr,s=new be,r=new be,o=new Nt,a=new gl({depthPacking:Of}),c=new vl,l={},u=t.maxTextureSize,h={[is]:Bn,[Bn]:is,[Bt]:Bt},m=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Yx,fragmentShader:Zx}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ke(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let f=this.type;this.render=function(A,V,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),q=n.state;q.setBlending(ls),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let W=f!==Li&&this.type===Li,E=f===Li&&this.type!==Li;for(let B=0,G=A.length;B<G;B++){let Y=A[B],D=Y.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let j=D.getFrameExtents();if(s.multiply(j),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,D.mapSize.y=r.y)),D.map===null||W===!0||E===!0){let Q=this.type!==Li?{minFilter:zn,magFilter:zn}:{};D.map!==null&&D.map.dispose(),D.map=new si(s.x,s.y,Q),D.map.texture.name=Y.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let $=D.getViewportCount();for(let Q=0;Q<$;Q++){let fe=D.getViewport(Q);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),q.viewport(o),D.updateMatrices(Y,Q),i=D.getFrustum(),x(V,R,D.camera,Y,this.type)}D.isPointLightShadow!==!0&&this.type===Li&&_(D,R),D.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(b,M,U)};function _(A,V){let R=e.update(v);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new si(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(V,null,R,m,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(V,null,R,d,v,null)}function y(A,V,R,b){let M=null,U=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)M=U;else if(M=R.isPointLight===!0?c:a,n.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0){let q=M.uuid,W=V.uuid,E=l[q];E===void 0&&(E={},l[q]=E);let B=E[W];B===void 0&&(B=M.clone(),E[W]=B,V.addEventListener("dispose",I)),M=B}if(M.visible=V.visible,M.wireframe=V.wireframe,b===Li?M.side=V.shadowSide!==null?V.shadowSide:V.side:M.side=V.shadowSide!==null?V.shadowSide:h[V.side],M.alphaMap=V.alphaMap,M.alphaTest=V.alphaTest,M.map=V.map,M.clipShadows=V.clipShadows,M.clippingPlanes=V.clippingPlanes,M.clipIntersection=V.clipIntersection,M.displacementMap=V.displacementMap,M.displacementScale=V.displacementScale,M.displacementBias=V.displacementBias,M.wireframeLinewidth=V.wireframeLinewidth,M.linewidth=V.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let q=n.properties.get(M);q.light=R}return M}function x(A,V,R,b,M){if(A.visible===!1)return;if(A.layers.test(V.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Li)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let W=e.update(A),E=A.material;if(Array.isArray(E)){let B=W.groups;for(let G=0,Y=B.length;G<Y;G++){let D=B[G],j=E[D.materialIndex];if(j&&j.visible){let $=y(A,j,b,M);A.onBeforeShadow(n,A,V,R,W,$,D),n.renderBufferDirect(R,null,W,$,A,D),A.onAfterShadow(n,A,V,R,W,$,D)}}}else if(E.visible){let B=y(A,E,b,M);A.onBeforeShadow(n,A,V,R,W,B,null),n.renderBufferDirect(R,null,W,B,A,null),A.onAfterShadow(n,A,V,R,W,B,null)}}let q=A.children;for(let W=0,E=q.length;W<E;W++)x(q[W],V,R,b,M)}function I(A){A.target.removeEventListener("dispose",I);for(let R in l){let b=l[R],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var $x={[Pl]:Il,[Ll]:Nl,[Dl]:Fl,[Ws]:Ul,[Il]:Pl,[Nl]:Ll,[Fl]:Dl,[Ul]:Ws};function Kx(n,e){function t(){let P=!1,J=new Nt,X=null,ee=new Nt(0,0,0,0);return{setMask:function(he){X!==he&&!P&&(n.colorMask(he,he,he,he),X=he)},setLocked:function(he){P=he},setClear:function(he,Ae,$e,rt,vt){vt===!0&&(he*=rt,Ae*=rt,$e*=rt),J.set(he,Ae,$e,rt),ee.equals(J)===!1&&(n.clearColor(he,Ae,$e,rt),ee.copy(J))},reset:function(){P=!1,X=null,ee.set(-1,0,0,0)}}}function i(){let P=!1,J=!1,X=null,ee=null,he=null;return{setReversed:function(Ae){if(J!==Ae){let $e=e.get("EXT_clip_control");J?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let rt=he;he=null,this.setClear(rt)}J=Ae},getReversed:function(){return J},setTest:function(Ae){Ae?se(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(Ae){X!==Ae&&!P&&(n.depthMask(Ae),X=Ae)},setFunc:function(Ae){if(J&&(Ae=$x[Ae]),ee!==Ae){switch(Ae){case Pl:n.depthFunc(n.NEVER);break;case Il:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case Dl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Nl:n.depthFunc(n.GREATER);break;case Fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=Ae}},setLocked:function(Ae){P=Ae},setClear:function(Ae){he!==Ae&&(J&&(Ae=1-Ae),n.clearDepth(Ae),he=Ae)},reset:function(){P=!1,X=null,ee=null,he=null,J=!1}}}function s(){let P=!1,J=null,X=null,ee=null,he=null,Ae=null,$e=null,rt=null,vt=null;return{setTest:function(ht){P||(ht?se(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(ht){J!==ht&&!P&&(n.stencilMask(ht),J=ht)},setFunc:function(ht,Gt,ct){(X!==ht||ee!==Gt||he!==ct)&&(n.stencilFunc(ht,Gt,ct),X=ht,ee=Gt,he=ct)},setOp:function(ht,Gt,ct){(Ae!==ht||$e!==Gt||rt!==ct)&&(n.stencilOp(ht,Gt,ct),Ae=ht,$e=Gt,rt=ct)},setLocked:function(ht){P=ht},setClear:function(ht){vt!==ht&&(n.clearStencil(ht),vt=ht)},reset:function(){P=!1,J=null,X=null,ee=null,he=null,Ae=null,$e=null,rt=null,vt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},m=new WeakMap,d=[],g=null,v=!1,p=null,f=null,_=null,y=null,x=null,I=null,A=null,V=new Ze(0,0,0),R=0,b=!1,M=null,U=null,q=null,W=null,E=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Y=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=Y>=1):D.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=Y>=2);let j=null,$={},Q=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),le=new Nt().fromArray(Q),O=new Nt().fromArray(fe);function re(P,J,X,ee){let he=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(P,Ae),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<X;$e++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(J+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return Ae}let ce={};ce[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(Ws),ye(!1),ge($u),se(n.CULL_FACE),k(ls);function se(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Te(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Ce(P,J){return h[P]!==J?(n.bindFramebuffer(P,J),h[P]=J,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=J),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=J),!0):!1}function Ne(P,J){let X=d,ee=!1;if(P){X=m.get(J),X===void 0&&(X=[],m.set(J,X));let he=P.textures;if(X.length!==he.length||X[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,$e=he.length;Ae<$e;Ae++)X[Ae]=n.COLOR_ATTACHMENT0+Ae;X.length=he.length,ee=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ee=!0);ee&&n.drawBuffers(X)}function je(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let de={[Ts]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[df]:n.FUNC_REVERSE_SUBTRACT};de[ff]=n.MIN,de[pf]=n.MAX;let _e={[mf]:n.ZERO,[gf]:n.ONE,[vf]:n.SRC_COLOR,[nl]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[Mf]:n.DST_COLOR,[xf]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[il]:n.ONE_MINUS_SRC_ALPHA,[bf]:n.ONE_MINUS_DST_COLOR,[_f]:n.ONE_MINUS_DST_ALPHA,[Tf]:n.CONSTANT_COLOR,[wf]:n.ONE_MINUS_CONSTANT_COLOR,[Af]:n.CONSTANT_ALPHA,[Ef]:n.ONE_MINUS_CONSTANT_ALPHA};function k(P,J,X,ee,he,Ae,$e,rt,vt,ht){if(P===ls){v===!0&&(Te(n.BLEND),v=!1);return}if(v===!1&&(se(n.BLEND),v=!0),P!==uf){if(P!==p||ht!==b){if((f!==Ts||x!==Ts)&&(n.blendEquation(n.FUNC_ADD),f=Ts,x=Ts),ht)switch(P){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.ONE,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}_=null,y=null,I=null,A=null,V.set(0,0,0),R=0,p=P,b=ht}return}he=he||J,Ae=Ae||X,$e=$e||ee,(J!==f||he!==x)&&(n.blendEquationSeparate(de[J],de[he]),f=J,x=he),(X!==_||ee!==y||Ae!==I||$e!==A)&&(n.blendFuncSeparate(_e[X],_e[ee],_e[Ae],_e[$e]),_=X,y=ee,I=Ae,A=$e),(rt.equals(V)===!1||vt!==R)&&(n.blendColor(rt.r,rt.g,rt.b,vt),V.copy(rt),R=vt),p=P,b=!1}function ze(P,J){P.side===Bt?Te(n.CULL_FACE):se(n.CULL_FACE);let X=P.side===Bn;J&&(X=!X),ye(X),P.blending===Hs&&P.transparent===!1?k(ls):k(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ee=P.stencilWrite;a.setTest(ee),ee&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Xe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(P){M!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),M=P)}function ge(P){P!==lf?(se(n.CULL_FACE),P!==U&&(P===$u?n.cullFace(n.BACK):P===cf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),U=P}function Me(P){P!==q&&(G&&n.lineWidth(P),q=P)}function Xe(P,J,X){P?(se(n.POLYGON_OFFSET_FILL),(W!==J||E!==X)&&(n.polygonOffset(J,X),W=J,E=X)):Te(n.POLYGON_OFFSET_FILL)}function Le(P){P?se(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function N(P){P===void 0&&(P=n.TEXTURE0+B-1),j!==P&&(n.activeTexture(P),j=P)}function T(P,J,X){X===void 0&&(j===null?X=n.TEXTURE0+B-1:X=j);let ee=$[X];ee===void 0&&(ee={type:void 0,texture:void 0},$[X]=ee),(ee.type!==P||ee.texture!==J)&&(j!==X&&(n.activeTexture(X),j=X),n.bindTexture(P,J||ce[P]),ee.type=P,ee.texture=J)}function ie(){let P=$[j];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Fe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function et(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Se(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ke(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Je(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(P){le.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),le.copy(P))}function S(P){O.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),O.copy(P))}function F(P,J){let X=l.get(J);X===void 0&&(X=new WeakMap,l.set(J,X));let ee=X.get(P);ee===void 0&&(ee=n.getUniformBlockIndex(J,P.name),X.set(P,ee))}function z(P,J){let ee=l.get(J).get(P);c.get(J)!==ee&&(n.uniformBlockBinding(J,ee,P.__bindingPointIndex),c.set(J,ee))}function Z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,$={},h={},m=new WeakMap,d=[],g=null,v=!1,p=null,f=null,_=null,y=null,x=null,I=null,A=null,V=new Ze(0,0,0),R=0,b=!1,M=null,U=null,q=null,W=null,E=null,le.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Te,bindFramebuffer:Ce,drawBuffers:Ne,useProgram:je,setBlending:k,setMaterial:ze,setFlipSided:ye,setCullFace:ge,setLineWidth:Me,setPolygonOffset:Xe,setScissorTest:Le,activeTexture:N,bindTexture:T,unbindTexture:ie,compressedTexImage2D:ue,compressedTexImage3D:ve,texImage2D:ke,texImage3D:Je,updateUBOMapping:F,uniformBlockBinding:z,texStorage2D:et,texStorage3D:Se,texSubImage2D:pe,texSubImage3D:De,compressedTexSubImage2D:Re,compressedTexSubImage3D:Fe,scissor:K,viewport:S,reset:Z}}function jx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,u=new WeakMap,h,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,T){return d?new OffscreenCanvas(N,T):zr("canvas")}function v(N,T,ie){let ue=1,ve=Le(N);if((ve.width>ie||ve.height>ie)&&(ue=ie/Math.max(ve.width,ve.height)),ue<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let pe=Math.floor(ue*ve.width),De=Math.floor(ue*ve.height);h===void 0&&(h=g(pe,De));let Re=T?g(pe,De):h;return Re.width=pe,Re.height=De,Re.getContext("2d").drawImage(N,0,0,pe,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+pe+"x"+De+")."),Re}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),N;return N}function p(N){return N.generateMipmaps}function f(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,T,ie,ue,ve=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pe=T;if(T===n.RED&&(ie===n.FLOAT&&(pe=n.R32F),ie===n.HALF_FLOAT&&(pe=n.R16F),ie===n.UNSIGNED_BYTE&&(pe=n.R8)),T===n.RED_INTEGER&&(ie===n.UNSIGNED_BYTE&&(pe=n.R8UI),ie===n.UNSIGNED_SHORT&&(pe=n.R16UI),ie===n.UNSIGNED_INT&&(pe=n.R32UI),ie===n.BYTE&&(pe=n.R8I),ie===n.SHORT&&(pe=n.R16I),ie===n.INT&&(pe=n.R32I)),T===n.RG&&(ie===n.FLOAT&&(pe=n.RG32F),ie===n.HALF_FLOAT&&(pe=n.RG16F),ie===n.UNSIGNED_BYTE&&(pe=n.RG8)),T===n.RG_INTEGER&&(ie===n.UNSIGNED_BYTE&&(pe=n.RG8UI),ie===n.UNSIGNED_SHORT&&(pe=n.RG16UI),ie===n.UNSIGNED_INT&&(pe=n.RG32UI),ie===n.BYTE&&(pe=n.RG8I),ie===n.SHORT&&(pe=n.RG16I),ie===n.INT&&(pe=n.RG32I)),T===n.RGB_INTEGER&&(ie===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),ie===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),ie===n.UNSIGNED_INT&&(pe=n.RGB32UI),ie===n.BYTE&&(pe=n.RGB8I),ie===n.SHORT&&(pe=n.RGB16I),ie===n.INT&&(pe=n.RGB32I)),T===n.RGBA_INTEGER&&(ie===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),ie===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),ie===n.UNSIGNED_INT&&(pe=n.RGBA32UI),ie===n.BYTE&&(pe=n.RGBA8I),ie===n.SHORT&&(pe=n.RGBA16I),ie===n.INT&&(pe=n.RGBA32I)),T===n.RGB&&ie===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),T===n.RGBA){let De=ve?wo:wt.getTransfer(ue);ie===n.FLOAT&&(pe=n.RGBA32F),ie===n.HALF_FLOAT&&(pe=n.RGBA16F),ie===n.UNSIGNED_BYTE&&(pe=De===Ft?n.SRGB8_ALPHA8:n.RGBA8),ie===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),ie===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function x(N,T){let ie;return N?T===null||T===Di||T===rr?ie=n.DEPTH24_STENCIL8:T===bi?ie=n.DEPTH32F_STENCIL8:T===Jr&&(ie=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===rr?ie=n.DEPTH_COMPONENT24:T===bi?ie=n.DEPTH_COMPONENT32F:T===Jr&&(ie=n.DEPTH_COMPONENT16),ie}function I(N,T){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==zn&&N.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function A(N){let T=N.target;T.removeEventListener("dispose",A),R(T),T.isVideoTexture&&u.delete(T)}function V(N){let T=N.target;T.removeEventListener("dispose",V),M(T)}function R(N){let T=i.get(N);if(T.__webglInit===void 0)return;let ie=N.source,ue=m.get(ie);if(ue){let ve=ue[T.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&b(N),Object.keys(ue).length===0&&m.delete(ie)}i.remove(N)}function b(N){let T=i.get(N);n.deleteTexture(T.__webglTexture);let ie=N.source,ue=m.get(ie);delete ue[T.__cacheKey],o.memory.textures--}function M(N){let T=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let ve=0;ve<T.__webglFramebuffer[ue].length;ve++)n.deleteFramebuffer(T.__webglFramebuffer[ue][ve]);else n.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[ue]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ie=N.textures;for(let ue=0,ve=ie.length;ue<ve;ue++){let pe=i.get(ie[ue]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(ie[ue])}i.remove(N)}let U=0;function q(){U=0}function W(){let N=U;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),U+=1,N}function E(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function B(N,T){let ie=i.get(N);if(N.isVideoTexture&&Me(N),N.isRenderTargetTexture===!1&&N.version>0&&ie.__version!==N.version){let ue=N.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(ie,N,T);return}}t.bindTexture(n.TEXTURE_2D,ie.__webglTexture,n.TEXTURE0+T)}function G(N,T){let ie=i.get(N);if(N.version>0&&ie.__version!==N.version){O(ie,N,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ie.__webglTexture,n.TEXTURE0+T)}function Y(N,T){let ie=i.get(N);if(N.version>0&&ie.__version!==N.version){O(ie,N,T);return}t.bindTexture(n.TEXTURE_3D,ie.__webglTexture,n.TEXTURE0+T)}function D(N,T){let ie=i.get(N);if(N.version>0&&ie.__version!==N.version){re(ie,N,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture,n.TEXTURE0+T)}let j={[ii]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},$={[zn]:n.NEAREST,[Ff]:n.NEAREST_MIPMAP_NEAREST,[jo]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},Q={[kf]:n.NEVER,[qf]:n.ALWAYS,[Vf]:n.LESS,[dh]:n.LEQUAL,[Gf]:n.EQUAL,[Xf]:n.GEQUAL,[Hf]:n.GREATER,[Wf]:n.NOTEQUAL};function fe(N,T){if(T.type===bi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===kl||T.magFilter===jo||T.magFilter===Rs||T.minFilter===Mn||T.minFilter===kl||T.minFilter===jo||T.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,j[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,j[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,j[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,$[T.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,$[T.minFilter]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zn||T.minFilter!==jo&&T.minFilter!==Rs||T.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function le(N,T){let ie=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",A));let ue=T.source,ve=m.get(ue);ve===void 0&&(ve={},m.set(ue,ve));let pe=E(T);if(pe!==N.__cacheKey){ve[pe]===void 0&&(ve[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),ve[pe].usedTimes++;let De=ve[N.__cacheKey];De!==void 0&&(ve[N.__cacheKey].usedTimes--,De.usedTimes===0&&b(T)),N.__cacheKey=pe,N.__webglTexture=ve[pe].texture}return ie}function O(N,T,ie){let ue=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=n.TEXTURE_3D);let ve=le(N,T),pe=T.source;t.bindTexture(ue,N.__webglTexture,n.TEXTURE0+ie);let De=i.get(pe);if(pe.version!==De.__version||ve===!0){t.activeTexture(n.TEXTURE0+ie);let Re=wt.getPrimaries(wt.workingColorSpace),Fe=T.colorSpace===Qn?null:wt.getPrimaries(T.colorSpace),et=T.colorSpace===Qn||Re===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Se=v(T.image,!1,s.maxTextureSize);Se=Xe(T,Se);let ke=r.convert(T.format,T.colorSpace),Je=r.convert(T.type),K=y(T.internalFormat,ke,Je,T.colorSpace,T.isVideoTexture);fe(ue,T);let S,F=T.mipmaps,z=T.isVideoTexture!==!0,Z=De.__version===void 0||ve===!0,P=pe.dataReady,J=I(T,Se);if(T.isDepthTexture)K=x(T.format===Xs,T.type),Z&&(z?t.texStorage2D(n.TEXTURE_2D,1,K,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,K,Se.width,Se.height,0,ke,Je,null));else if(T.isDataTexture)if(F.length>0){z&&Z&&t.texStorage2D(n.TEXTURE_2D,J,K,F[0].width,F[0].height);for(let X=0,ee=F.length;X<ee;X++)S=F[X],z?P&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,ke,Je,S.data):t.texImage2D(n.TEXTURE_2D,X,K,S.width,S.height,0,ke,Je,S.data);T.generateMipmaps=!1}else z?(Z&&t.texStorage2D(n.TEXTURE_2D,J,K,Se.width,Se.height),P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se.width,Se.height,ke,Je,Se.data)):t.texImage2D(n.TEXTURE_2D,0,K,Se.width,Se.height,0,ke,Je,Se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,J,K,F[0].width,F[0].height,Se.depth);for(let X=0,ee=F.length;X<ee;X++)if(S=F[X],T.format!==ui)if(ke!==null)if(z){if(P)if(T.layerUpdates.size>0){let he=_h(S.width,S.height,T.format,T.type);for(let Ae of T.layerUpdates){let $e=S.data.subarray(Ae*he/S.data.BYTES_PER_ELEMENT,(Ae+1)*he/S.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,Ae,S.width,S.height,1,ke,$e)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,S.width,S.height,Se.depth,ke,S.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,K,S.width,S.height,Se.depth,0,S.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?P&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,S.width,S.height,Se.depth,ke,Je,S.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,K,S.width,S.height,Se.depth,0,ke,Je,S.data)}else{z&&Z&&t.texStorage2D(n.TEXTURE_2D,J,K,F[0].width,F[0].height);for(let X=0,ee=F.length;X<ee;X++)S=F[X],T.format!==ui?ke!==null?z?P&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,ke,S.data):t.compressedTexImage2D(n.TEXTURE_2D,X,K,S.width,S.height,0,S.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?P&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,ke,Je,S.data):t.texImage2D(n.TEXTURE_2D,X,K,S.width,S.height,0,ke,Je,S.data)}else if(T.isDataArrayTexture)if(z){if(Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,J,K,Se.width,Se.height,Se.depth),P)if(T.layerUpdates.size>0){let X=_h(Se.width,Se.height,T.format,T.type);for(let ee of T.layerUpdates){let he=Se.data.subarray(ee*X/Se.data.BYTES_PER_ELEMENT,(ee+1)*X/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,Se.width,Se.height,1,ke,Je,he)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,ke,Je,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,Se.width,Se.height,Se.depth,0,ke,Je,Se.data);else if(T.isData3DTexture)z?(Z&&t.texStorage3D(n.TEXTURE_3D,J,K,Se.width,Se.height,Se.depth),P&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,ke,Je,Se.data)):t.texImage3D(n.TEXTURE_3D,0,K,Se.width,Se.height,Se.depth,0,ke,Je,Se.data);else if(T.isFramebufferTexture){if(Z)if(z)t.texStorage2D(n.TEXTURE_2D,J,K,Se.width,Se.height);else{let X=Se.width,ee=Se.height;for(let he=0;he<J;he++)t.texImage2D(n.TEXTURE_2D,he,K,X,ee,0,ke,Je,null),X>>=1,ee>>=1}}else if(F.length>0){if(z&&Z){let X=Le(F[0]);t.texStorage2D(n.TEXTURE_2D,J,K,X.width,X.height)}for(let X=0,ee=F.length;X<ee;X++)S=F[X],z?P&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ke,Je,S):t.texImage2D(n.TEXTURE_2D,X,K,ke,Je,S);T.generateMipmaps=!1}else if(z){if(Z){let X=Le(Se);t.texStorage2D(n.TEXTURE_2D,J,K,X.width,X.height)}P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke,Je,Se)}else t.texImage2D(n.TEXTURE_2D,0,K,ke,Je,Se);p(T)&&f(ue),De.__version=pe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function re(N,T,ie){if(T.image.length!==6)return;let ue=le(N,T),ve=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+ie);let pe=i.get(ve);if(ve.version!==pe.__version||ue===!0){t.activeTexture(n.TEXTURE0+ie);let De=wt.getPrimaries(wt.workingColorSpace),Re=T.colorSpace===Qn?null:wt.getPrimaries(T.colorSpace),Fe=T.colorSpace===Qn||De===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let et=T.isCompressedTexture||T.image[0].isCompressedTexture,Se=T.image[0]&&T.image[0].isDataTexture,ke=[];for(let ee=0;ee<6;ee++)!et&&!Se?ke[ee]=v(T.image[ee],!0,s.maxCubemapSize):ke[ee]=Se?T.image[ee].image:T.image[ee],ke[ee]=Xe(T,ke[ee]);let Je=ke[0],K=r.convert(T.format,T.colorSpace),S=r.convert(T.type),F=y(T.internalFormat,K,S,T.colorSpace),z=T.isVideoTexture!==!0,Z=pe.__version===void 0||ue===!0,P=ve.dataReady,J=I(T,Je);fe(n.TEXTURE_CUBE_MAP,T);let X;if(et){z&&Z&&t.texStorage2D(n.TEXTURE_CUBE_MAP,J,F,Je.width,Je.height);for(let ee=0;ee<6;ee++){X=ke[ee].mipmaps;for(let he=0;he<X.length;he++){let Ae=X[he];T.format!==ui?K!==null?z?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,0,0,Ae.width,Ae.height,K,Ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,F,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,0,0,Ae.width,Ae.height,K,S,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,F,Ae.width,Ae.height,0,K,S,Ae.data)}}}else{if(X=T.mipmaps,z&&Z){X.length>0&&J++;let ee=Le(ke[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,J,F,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(Se){z?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke[ee].width,ke[ee].height,K,S,ke[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,F,ke[ee].width,ke[ee].height,0,K,S,ke[ee].data);for(let he=0;he<X.length;he++){let $e=X[he].image[ee].image;z?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,0,0,$e.width,$e.height,K,S,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,F,$e.width,$e.height,0,K,S,$e.data)}}else{z?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,K,S,ke[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,F,K,S,ke[ee]);for(let he=0;he<X.length;he++){let Ae=X[he];z?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,0,0,K,S,Ae.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,F,K,S,Ae.image[ee])}}}p(T)&&f(n.TEXTURE_CUBE_MAP),pe.__version=ve.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ce(N,T,ie,ue,ve,pe){let De=r.convert(ie.format,ie.colorSpace),Re=r.convert(ie.type),Fe=y(ie.internalFormat,De,Re,ie.colorSpace),et=i.get(T),Se=i.get(ie);if(Se.__renderTarget=T,!et.__hasExternalTextures){let ke=Math.max(1,T.width>>pe),Je=Math.max(1,T.height>>pe);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,pe,Fe,ke,Je,T.depth,0,De,Re,null):t.texImage2D(ve,pe,Fe,ke,Je,0,De,Re,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ge(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ve,Se.__webglTexture,0,ye(T)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,ve,Se.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(N,T,ie){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){let ue=T.depthTexture,ve=ue&&ue.isDepthTexture?ue.type:null,pe=x(T.stencilBuffer,ve),De=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=ye(T);ge(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,pe,T.width,T.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,pe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,N)}else{let ue=T.textures;for(let ve=0;ve<ue.length;ve++){let pe=ue[ve],De=r.convert(pe.format,pe.colorSpace),Re=r.convert(pe.type),Fe=y(pe.internalFormat,De,Re,pe.colorSpace),et=ye(T);ie&&ge(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Fe,T.width,T.height):ge(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,Fe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ue=i.get(T.depthTexture);ue.__renderTarget=T,(!ue.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let ve=ue.__webglTexture,pe=ye(T);if(T.depthTexture.format===Gs)ge(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(T.depthTexture.format===Xs)ge(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Ce(N){let T=i.get(N),ie=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let ue=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){let ve=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",ve)};ue.addEventListener("dispose",ve),T.__depthDisposeCallback=ve}T.__boundDepthTexture=ue}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");Te(T.__webglFramebuffer,N)}else if(ie){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=n.createRenderbuffer(),se(T.__webglDepthbuffer[ue],N,!1);else{let ve=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),se(T.__webglDepthbuffer,N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(N,T,ie){let ue=i.get(N);T!==void 0&&ce(ue.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ie!==void 0&&Ce(N)}function je(N){let T=N.texture,ie=i.get(N),ue=i.get(T);N.addEventListener("dispose",V);let ve=N.textures,pe=N.isWebGLCubeRenderTarget===!0,De=ve.length>1;if(De||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=T.version,o.memory.textures++),pe){ie.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer[Re]=[];for(let Fe=0;Fe<T.mipmaps.length;Fe++)ie.__webglFramebuffer[Re][Fe]=n.createFramebuffer()}else ie.__webglFramebuffer[Re]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Re=0;Re<T.mipmaps.length;Re++)ie.__webglFramebuffer[Re]=n.createFramebuffer()}else ie.__webglFramebuffer=n.createFramebuffer();if(De)for(let Re=0,Fe=ve.length;Re<Fe;Re++){let et=i.get(ve[Re]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ge(N)===!1){ie.__webglMultisampledFramebuffer=n.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Re=0;Re<ve.length;Re++){let Fe=ve[Re];ie.__webglColorRenderbuffer[Re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ie.__webglColorRenderbuffer[Re]);let et=r.convert(Fe.format,Fe.colorSpace),Se=r.convert(Fe.type),ke=y(Fe.internalFormat,et,Se,Fe.colorSpace,N.isXRRenderTarget===!0),Je=ye(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,ke,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Re])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(ie.__webglDepthRenderbuffer=n.createRenderbuffer(),se(ie.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),fe(n.TEXTURE_CUBE_MAP,T);for(let Re=0;Re<6;Re++)if(T.mipmaps&&T.mipmaps.length>0)for(let Fe=0;Fe<T.mipmaps.length;Fe++)ce(ie.__webglFramebuffer[Re][Fe],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Fe);else ce(ie.__webglFramebuffer[Re],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);p(T)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Re=0,Fe=ve.length;Re<Fe;Re++){let et=ve[Re],Se=i.get(et);t.bindTexture(n.TEXTURE_2D,Se.__webglTexture),fe(n.TEXTURE_2D,et),ce(ie.__webglFramebuffer,N,et,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,0),p(et)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Re=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Re=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,ue.__webglTexture),fe(Re,T),T.mipmaps&&T.mipmaps.length>0)for(let Fe=0;Fe<T.mipmaps.length;Fe++)ce(ie.__webglFramebuffer[Fe],N,T,n.COLOR_ATTACHMENT0,Re,Fe);else ce(ie.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,Re,0);p(T)&&f(Re),t.unbindTexture()}N.depthBuffer&&Ce(N)}function de(N){let T=N.textures;for(let ie=0,ue=T.length;ie<ue;ie++){let ve=T[ie];if(p(ve)){let pe=_(N),De=i.get(ve).__webglTexture;t.bindTexture(pe,De),f(pe),t.unbindTexture()}}}let _e=[],k=[];function ze(N){if(N.samples>0){if(ge(N)===!1){let T=N.textures,ie=N.width,ue=N.height,ve=n.COLOR_BUFFER_BIT,pe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(N),Re=T.length>1;if(Re)for(let Fe=0;Fe<T.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Fe=0;Fe<T.length;Fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),Re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Fe]);let et=i.get(T[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,ie,ue,0,0,ie,ue,ve,n.NEAREST),c===!0&&(_e.length=0,k.length=0,_e.push(n.COLOR_ATTACHMENT0+Fe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(_e.push(pe),k.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Re)for(let Fe=0;Fe<T.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,De.__webglColorRenderbuffer[Fe]);let et=i.get(T[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ye(N){return Math.min(s.maxSamples,N.samples)}function ge(N){let T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Me(N){let T=o.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Xe(N,T){let ie=N.colorSpace,ue=N.format,ve=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ie!==qs&&ie!==Qn&&(wt.getTransfer(ie)===Ft?(ue!==ui||ve!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),T}function Le(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=q,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=D,this.rebindTextures=Ne,this.setupRenderTarget=je,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ge}function Qx(n,e){function t(i,s=Qn){let r,o=wt.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===rh)return n.ALPHA;if(i===oh)return n.RGB;if(i===ui)return n.RGBA;if(i===ah)return n.LUMINANCE;if(i===lh)return n.LUMINANCE_ALPHA;if(i===Gs)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===Wl)return n.RED;if(i===Xl)return n.RED_INTEGER;if(i===ch)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Yl)return n.RGBA_INTEGER;if(i===Qo||i===ea||i===ta||i===na)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===Jl||i===$l||i===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Ql||i===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Ql)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===uc||i===hc||i===dc||i===fc||i===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===mc||i===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ia)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uh||i===vc||i===yc||i===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var e_={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),f=this._getHandJoint(l,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],m=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&m>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},t_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends ss{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,m=null,d=null,g=null,v=new Dh,p=t.getContextAttributes(),f=null,_=null,y=[],x=[],I=new be,A=null,V=new yn;V.viewport=new Nt;let R=new yn;R.viewport=new Nt;let b=[V,R],M=new El,U=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let re=y[O];return re===void 0&&(re=new ra,y[O]=re),re.getTargetRaySpace()},this.getControllerGrip=function(O){let re=y[O];return re===void 0&&(re=new ra,y[O]=re),re.getGripSpace()},this.getHand=function(O){let re=y[O];return re===void 0&&(re=new ra,y[O]=re),re.getHandSpace()};function W(O){let re=x.indexOf(O.inputSource);if(re===-1)return;let ce=y[re];ce!==void 0&&(ce.update(O.inputSource,O.frame,l||o),ce.dispatchEvent({type:O.type,data:O.inputSource}))}function E(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",B);for(let O=0;O<y.length;O++){let re=x[O];re!==null&&(x[O]=null,y[O].disconnect(re))}U=null,q=null,v.reset(),e.setRenderTarget(f),d=null,m=null,h=null,s=null,_=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",E),s.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ce=null,se=null,Te=null;p.depth&&(Te=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=p.stencil?Xs:Gs,se=p.stencil?rr:Di);let Ce={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=new XRWebGLBinding(s,t),m=h.createProjectionLayer(Ce),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),_=new si(m.textureWidth,m.textureHeight,{format:ui,type:Gn,depthTexture:new $s(m.textureWidth,m.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}else{let ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new si(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(O){for(let re=0;re<O.removed.length;re++){let ce=O.removed[re],se=x.indexOf(ce);se>=0&&(x[se]=null,y[se].disconnect(ce))}for(let re=0;re<O.added.length;re++){let ce=O.added[re],se=x.indexOf(ce);if(se===-1){for(let Ce=0;Ce<y.length;Ce++)if(Ce>=x.length){x.push(ce),se=Ce;break}else if(x[Ce]===null){x[Ce]=ce,se=Ce;break}if(se===-1)break}let Te=y[se];Te&&Te.connect(ce)}}let G=new L,Y=new L;function D(O,re,ce){G.setFromMatrixPosition(re.matrixWorld),Y.setFromMatrixPosition(ce.matrixWorld);let se=G.distanceTo(Y),Te=re.projectionMatrix.elements,Ce=ce.projectionMatrix.elements,Ne=Te[14]/(Te[10]-1),je=Te[14]/(Te[10]+1),de=(Te[9]+1)/Te[5],_e=(Te[9]-1)/Te[5],k=(Te[8]-1)/Te[0],ze=(Ce[8]+1)/Ce[0],ye=Ne*k,ge=Ne*ze,Me=se/(-k+ze),Xe=Me*-k;if(re.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Xe),O.translateZ(Me),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Te[10]===-1)O.projectionMatrix.copy(re.projectionMatrix),O.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Le=Ne+Me,N=je+Me,T=ye-Xe,ie=ge+(se-Xe),ue=de*je/N*Le,ve=_e*je/N*Le;O.projectionMatrix.makePerspective(T,ie,ue,ve,Le,N),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function j(O,re){re===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(re.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let re=O.near,ce=O.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),M.near=R.near=V.near=re,M.far=R.far=V.far=ce,(U!==M.near||q!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),U=M.near,q=M.far),V.layers.mask=O.layers.mask|2,R.layers.mask=O.layers.mask|4,M.layers.mask=V.layers.mask|R.layers.mask;let se=O.parent,Te=M.cameras;j(M,se);for(let Ce=0;Ce<Te.length;Ce++)j(Te[Ce],se);Te.length===2?D(M,V,R):M.projectionMatrix.copy(V.projectionMatrix),$(O,M,se)};function $(O,re,ce){ce===null?O.matrix.copy(re.matrixWorld):(O.matrix.copy(ce.matrixWorld),O.matrix.invert(),O.matrix.multiply(re.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(re.projectionMatrix),O.projectionMatrixInverse.copy(re.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ys*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(m===null&&d===null))return c},this.setFoveation=function(O){c=O,m!==null&&(m.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Q=null;function fe(O,re){if(u=re.getViewerPose(l||o),g=re,u!==null){let ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let se=!1;ce.length!==M.cameras.length&&(M.cameras.length=0,se=!0);for(let Ce=0;Ce<ce.length;Ce++){let Ne=ce[Ce],je=null;if(d!==null)je=d.getViewport(Ne);else{let _e=h.getViewSubImage(m,Ne);je=_e.viewport,Ce===0&&(e.setRenderTargetTextures(_,_e.colorTexture,m.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(_))}let de=b[Ce];de===void 0&&(de=new yn,de.layers.enable(Ce),de.viewport=new Nt,b[Ce]=de),de.matrix.fromArray(Ne.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Ne.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(je.x,je.y,je.width,je.height),Ce===0&&(M.matrix.copy(de.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),se===!0&&M.cameras.push(de)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let Ce=h.getDepthInformation(ce[0]);Ce&&Ce.isValid&&Ce.texture&&v.init(e,Ce,s.renderState)}}for(let ce=0;ce<y.length;ce++){let se=x[ce],Te=y[ce];se!==null&&Te!==void 0&&Te.update(se,re,l||o)}Q&&Q(O,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let le=new Ep;le.setAnimationLoop(fe),this.setAnimationLoop=function(O){Q=O},this.dispose=function(){}}},cr=new yi,i_=new Mt;function s_(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,gh(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&d(p,f,x)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,_,y):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Bn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Bn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=e.get(f),y=_.envMap,x=_.envMapRotation;y&&(p.envMap.value=y,cr.copy(x),cr.x*=-1,cr.y*=-1,cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),p.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(cr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,_,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=y*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,_){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let _=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;i.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(g(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",p));let I=y.program;i.updateUBOMapping(_,I);let A=e.render.frame;r[_.id]!==A&&(m(_),r[_.id]=A)}function u(_){let y=h();_.__bindingPointIndex=y;let x=n.createBuffer(),I=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let y=s[_.id],x=_.uniforms,I=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,V=x.length;A<V;A++){let R=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,M=R.length;b<M;b++){let U=R[b];if(d(U,A,b,I)===!0){let q=U.__offset,W=Array.isArray(U.value)?U.value:[U.value],E=0;for(let B=0;B<W.length;B++){let G=W[B],Y=v(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,q+E,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,E),E+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,x,I){let A=_.value,V=y+"_"+x;if(I[V]===void 0)return typeof A=="number"||typeof A=="boolean"?I[V]=A:I[V]=A.clone(),!0;{let R=I[V];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return I[V]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(_){let y=_.uniforms,x=0,I=16;for(let V=0,R=y.length;V<R;V++){let b=Array.isArray(y[V])?y[V]:[y[V]];for(let M=0,U=b.length;M<U;M++){let q=b[M],W=Array.isArray(q.value)?q.value:[q.value];for(let E=0,B=W.length;E<B;E++){let G=W[E],Y=v(G),D=x%I,j=D%Y.boundary,$=D+j;x+=j,$!==0&&I-$<Y.storage&&(x+=I-$),q.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=x,x+=Y.storage}}}let A=x%I;return A>0&&(x+=I-A),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Tc=class{constructor(e={}){let{canvas:t=Yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,f=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=cs,this.toneMappingExposure=1;let x=this,I=!1,A=0,V=0,R=null,b=-1,M=null,U=new Nt,q=new Nt,W=null,E=new Ze(0),B=0,G=t.width,Y=t.height,D=1,j=null,$=null,Q=new Nt(0,0,G,Y),fe=new Nt(0,0,G,Y),le=!1,O=new Xr,re=!1,ce=!1;this.transmissionResolutionScale=1;let se=new Mt,Te=new Mt,Ce=new L,Ne=new Nt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function _e(){return R===null?D:1}let k=i;function ze(w,ne){return t.getContext(w,ne)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cl}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),k===null){let ne="webgl2";if(k=ze(ne,w),k===null)throw ze(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ye,ge,Me,Xe,Le,N,T,ie,ue,ve,pe,De,Re,Fe,et,Se,ke,Je,K,S,F,z,Z,P;function J(){ye=new by(k),ye.init(),z=new Qx(k,ye),ge=new gy(k,ye,e,z),Me=new Kx(k,ye),ge.reverseDepthBuffer&&m&&Me.buffers.depth.setReversed(!0),Xe=new wy(k),Le=new Ox,N=new jx(k,ye,Me,Le,ge,z,Xe),T=new yy(x),ie=new My(x),ue=new Lg(k),Z=new py(k,ue),ve=new Sy(k,ue,Xe,Z),pe=new Ey(k,ve,ue,Xe),K=new Ay(k,ge,N),Se=new vy(Le),De=new Bx(x,T,ie,ye,ge,Z,Se),Re=new s_(x,Le),Fe=new kx,et=new qx(ye),Je=new fy(x,T,ie,Me,pe,d,c),ke=new Jx(x,pe,ge),P=new r_(k,Xe,ge,Me),S=new my(k,ye,Xe),F=new Ty(k,ye,Xe),Xe.programs=De.programs,x.capabilities=ge,x.extensions=ye,x.properties=Le,x.renderLists=Fe,x.shadowMap=ke,x.state=Me,x.info=Xe}J();let X=new Uh(x,k);this.xr=X,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=ye.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ye.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(G,Y,!1))},this.getSize=function(w){return w.set(G,Y)},this.setSize=function(w,ne,oe=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,Y=ne,t.width=Math.floor(w*D),t.height=Math.floor(ne*D),oe===!0&&(t.style.width=w+"px",t.style.height=ne+"px"),this.setViewport(0,0,w,ne)},this.getDrawingBufferSize=function(w){return w.set(G*D,Y*D).floor()},this.setDrawingBufferSize=function(w,ne,oe){G=w,Y=ne,D=oe,t.width=Math.floor(w*oe),t.height=Math.floor(ne*oe),this.setViewport(0,0,w,ne)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(Q)},this.setViewport=function(w,ne,oe,ae){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,ne,oe,ae),Me.viewport(U.copy(Q).multiplyScalar(D).round())},this.getScissor=function(w){return w.copy(fe)},this.setScissor=function(w,ne,oe,ae){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,ne,oe,ae),Me.scissor(q.copy(fe).multiplyScalar(D).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){Me.setScissorTest(le=w)},this.setOpaqueSort=function(w){j=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(w=!0,ne=!0,oe=!0){let ae=0;if(w){let te=!1;if(R!==null){let xe=R.texture.format;te=xe===Yl||xe===ql||xe===Xl}if(te){let xe=R.texture.type,Ue=xe===Gn||xe===Di||xe===Jr||xe===rr||xe===Gl||xe===Hl,Ge=Je.getClearColor(),We=Je.getClearAlpha(),at=Ge.r,lt=Ge.g,Qe=Ge.b;Ue?(g[0]=at,g[1]=lt,g[2]=Qe,g[3]=We,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=at,v[1]=lt,v[2]=Qe,v[3]=We,k.clearBufferiv(k.COLOR,0,v))}else ae|=k.COLOR_BUFFER_BIT}ne&&(ae|=k.DEPTH_BUFFER_BIT),oe&&(ae|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Je.dispose(),Fe.dispose(),et.dispose(),Le.dispose(),T.dispose(),ie.dispose(),pe.dispose(),Z.dispose(),P.dispose(),De.dispose(),X.dispose(),X.removeEventListener("sessionstart",He),X.removeEventListener("sessionend",tt),Ve.stop()};function ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=Xe.autoReset,ne=ke.enabled,oe=ke.autoUpdate,ae=ke.needsUpdate,te=ke.type;J(),Xe.autoReset=w,ke.enabled=ne,ke.autoUpdate=oe,ke.needsUpdate=ae,ke.type=te}function Ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $e(w){let ne=w.target;ne.removeEventListener("dispose",$e),rt(ne)}function rt(w){vt(w),Le.remove(w)}function vt(w){let ne=Le.get(w).programs;ne!==void 0&&(ne.forEach(function(oe){De.releaseProgram(oe)}),w.isShaderMaterial&&De.releaseShaderCache(w))}this.renderBufferDirect=function(w,ne,oe,ae,te,xe){ne===null&&(ne=je);let Ue=te.isMesh&&te.matrixWorld.determinant()<0,Ge=wi(w,ne,oe,ae,te);Me.setMaterial(ae,Ue);let We=oe.index,at=1;if(ae.wireframe===!0){if(We=ve.getWireframeAttribute(oe),We===void 0)return;at=2}let lt=oe.drawRange,Qe=oe.attributes.position,nt=lt.start*at,Pt=(lt.start+lt.count)*at;xe!==null&&(nt=Math.max(nt,xe.start*at),Pt=Math.min(Pt,(xe.start+xe.count)*at)),We!==null?(nt=Math.max(nt,0),Pt=Math.min(Pt,We.count)):Qe!=null&&(nt=Math.max(nt,0),Pt=Math.min(Pt,Qe.count));let Ht=Pt-nt;if(Ht<0||Ht===1/0)return;Z.setup(te,ae,Ge,oe,We);let Yt,St=S;if(We!==null&&(Yt=ue.get(We),St=F,St.setIndex(Yt)),te.isMesh)ae.wireframe===!0?(Me.setLineWidth(ae.wireframeLinewidth*_e()),St.setMode(k.LINES)):St.setMode(k.TRIANGLES);else if(te.isLine){let it=ae.linewidth;it===void 0&&(it=1),Me.setLineWidth(it*_e()),te.isLineSegments?St.setMode(k.LINES):te.isLineLoop?St.setMode(k.LINE_LOOP):St.setMode(k.LINE_STRIP)}else te.isPoints?St.setMode(k.POINTS):te.isSprite&&St.setMode(k.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)St.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))St.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let it=te._multiDrawStarts,en=te._multiDrawCounts,Tt=te._multiDrawCount,qn=We?ue.get(We).bytesPerElement:1,ms=Le.get(ae).currentProgram.getUniforms();for(let tn=0;tn<Tt;tn++)ms.setValue(k,"_gl_DrawID",tn),St.render(it[tn]/qn,en[tn])}else if(te.isInstancedMesh)St.renderInstances(nt,Ht,te.count);else if(oe.isInstancedBufferGeometry){let it=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,en=Math.min(oe.instanceCount,it);St.renderInstances(nt,Ht,en)}else St.render(nt,Ht)};function ht(w,ne,oe){w.transparent===!0&&w.side===Bt&&w.forceSinglePass===!1?(w.side=Bn,w.needsUpdate=!0,kt(w,ne,oe),w.side=is,w.needsUpdate=!0,kt(w,ne,oe),w.side=Bt):kt(w,ne,oe)}this.compile=function(w,ne,oe=null){oe===null&&(oe=w),f=et.get(oe),f.init(ne),y.push(f),oe.traverseVisible(function(te){te.isLight&&te.layers.test(ne.layers)&&(f.pushLight(te),te.castShadow&&f.pushShadow(te))}),w!==oe&&w.traverseVisible(function(te){te.isLight&&te.layers.test(ne.layers)&&(f.pushLight(te),te.castShadow&&f.pushShadow(te))}),f.setupLights();let ae=new Set;return w.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let xe=te.material;if(xe)if(Array.isArray(xe))for(let Ue=0;Ue<xe.length;Ue++){let Ge=xe[Ue];ht(Ge,oe,te),ae.add(Ge)}else ht(xe,oe,te),ae.add(xe)}),y.pop(),f=null,ae},this.compileAsync=function(w,ne,oe=null){let ae=this.compile(w,ne,oe);return new Promise(te=>{function xe(){if(ae.forEach(function(Ue){Le.get(Ue).currentProgram.isReady()&&ae.delete(Ue)}),ae.size===0){te(w);return}setTimeout(xe,10)}ye.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Gt=null;function ct(w){Gt&&Gt(w)}function He(){Ve.stop()}function tt(){Ve.start()}let Ve=new Ep;Ve.setAnimationLoop(ct),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(w){Gt=w,X.setAnimationLoop(w),w===null?Ve.stop():Ve.start()},X.addEventListener("sessionstart",He),X.addEventListener("sessionend",tt),this.render=function(w,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(ne),ne=X.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,ne,R),f=et.get(w,y.length),f.init(ne),y.push(f),Te.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),O.setFromProjectionMatrix(Te),ce=this.localClippingEnabled,re=Se.init(this.clippingPlanes,ce),p=Fe.get(w,_.length),p.init(),_.push(p),X.enabled===!0&&X.isPresenting===!0){let xe=x.xr.getDepthSensingMesh();xe!==null&&Pe(xe,ne,-1/0,x.sortObjects)}Pe(w,ne,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(j,$),de=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,de&&Je.addToRenderList(p,w),this.info.render.frame++,re===!0&&Se.beginShadows();let oe=f.state.shadowsArray;ke.render(oe,w,ne),re===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=p.opaque,te=p.transmissive;if(f.setupLights(),ne.isArrayCamera){let xe=ne.cameras;if(te.length>0)for(let Ue=0,Ge=xe.length;Ue<Ge;Ue++){let We=xe[Ue];It(ae,te,w,We)}de&&Je.render(w);for(let Ue=0,Ge=xe.length;Ue<Ge;Ue++){let We=xe[Ue];ot(p,w,We,We.viewport)}}else te.length>0&&It(ae,te,w,ne),de&&Je.render(w),ot(p,w,ne);R!==null&&V===0&&(N.updateMultisampleRenderTarget(R),N.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,ne),Z.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],re===!0&&Se.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Pe(w,ne,oe,ae){if(w.visible===!1)return;if(w.layers.test(ne.layers)){if(w.isGroup)oe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(ne);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||O.intersectsSprite(w)){ae&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);let Ue=pe.update(w),Ge=w.material;Ge.visible&&p.push(w,Ue,Ge,oe,Ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||O.intersectsObject(w))){let Ue=pe.update(w),Ge=w.material;if(ae&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ne.copy(Ue.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(Te)),Array.isArray(Ge)){let We=Ue.groups;for(let at=0,lt=We.length;at<lt;at++){let Qe=We[at],nt=Ge[Qe.materialIndex];nt&&nt.visible&&p.push(w,Ue,nt,oe,Ne.z,Qe)}}else Ge.visible&&p.push(w,Ue,Ge,oe,Ne.z,null)}}let xe=w.children;for(let Ue=0,Ge=xe.length;Ue<Ge;Ue++)Pe(xe[Ue],ne,oe,ae)}function ot(w,ne,oe,ae){let te=w.opaque,xe=w.transmissive,Ue=w.transparent;f.setupLightsView(oe),re===!0&&Se.setGlobalState(x.clippingPlanes,oe),ae&&Me.viewport(U.copy(ae)),te.length>0&&yt(te,ne,oe),xe.length>0&&yt(xe,ne,oe),Ue.length>0&&yt(Ue,ne,oe),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function It(w,ne,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ae.id]===void 0&&(f.state.transmissionRenderTarget[ae.id]=new si(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?Ui:Gn,minFilter:Rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let xe=f.state.transmissionRenderTarget[ae.id],Ue=ae.viewport||U;xe.setSize(Ue.z*x.transmissionResolutionScale,Ue.w*x.transmissionResolutionScale);let Ge=x.getRenderTarget();x.setRenderTarget(xe),x.getClearColor(E),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),de&&Je.render(oe);let We=x.toneMapping;x.toneMapping=cs;let at=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),f.setupLightsView(ae),re===!0&&Se.setGlobalState(x.clippingPlanes,ae),yt(w,oe,ae),N.updateMultisampleRenderTarget(xe),N.updateRenderTargetMipmap(xe),ye.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Qe=0,nt=ne.length;Qe<nt;Qe++){let Pt=ne[Qe],Ht=Pt.object,Yt=Pt.geometry,St=Pt.material,it=Pt.group;if(St.side===Bt&&Ht.layers.test(ae.layers)){let en=St.side;St.side=Bn,St.needsUpdate=!0,zt(Ht,oe,ae,Yt,St,it),St.side=en,St.needsUpdate=!0,lt=!0}}lt===!0&&(N.updateMultisampleRenderTarget(xe),N.updateRenderTargetMipmap(xe))}x.setRenderTarget(Ge),x.setClearColor(E,B),at!==void 0&&(ae.viewport=at),x.toneMapping=We}function yt(w,ne,oe){let ae=ne.isScene===!0?ne.overrideMaterial:null;for(let te=0,xe=w.length;te<xe;te++){let Ue=w[te],Ge=Ue.object,We=Ue.geometry,at=ae===null?Ue.material:ae,lt=Ue.group;Ge.layers.test(oe.layers)&&zt(Ge,ne,oe,We,at,lt)}}function zt(w,ne,oe,ae,te,xe){w.onBeforeRender(x,ne,oe,ae,te,xe),w.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),te.onBeforeRender(x,ne,oe,ae,w,xe),te.transparent===!0&&te.side===Bt&&te.forceSinglePass===!1?(te.side=Bn,te.needsUpdate=!0,x.renderBufferDirect(oe,ne,ae,te,w,xe),te.side=is,te.needsUpdate=!0,x.renderBufferDirect(oe,ne,ae,te,w,xe),te.side=Bt):x.renderBufferDirect(oe,ne,ae,te,w,xe),w.onAfterRender(x,ne,oe,ae,te,xe)}function kt(w,ne,oe){ne.isScene!==!0&&(ne=je);let ae=Le.get(w),te=f.state.lights,xe=f.state.shadowsArray,Ue=te.state.version,Ge=De.getParameters(w,te.state,xe,ne,oe),We=De.getProgramCacheKey(Ge),at=ae.programs;ae.environment=w.isMeshStandardMaterial?ne.environment:null,ae.fog=ne.fog,ae.envMap=(w.isMeshStandardMaterial?ie:T).get(w.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&w.envMap===null?ne.environmentRotation:w.envMapRotation,at===void 0&&(w.addEventListener("dispose",$e),at=new Map,ae.programs=at);let lt=at.get(We);if(lt!==void 0){if(ae.currentProgram===lt&&ae.lightsStateVersion===Ue)return Un(w,Ge),lt}else Ge.uniforms=De.getUniforms(w),w.onBeforeCompile(Ge,x),lt=De.acquireProgram(Ge,We),at.set(We,lt),ae.uniforms=Ge.uniforms;let Qe=ae.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Qe.clippingPlanes=Se.uniform),Un(w,Ge),ae.needsLights=Zc(w),ae.lightsStateVersion=Ue,ae.needsLights&&(Qe.ambientLightColor.value=te.state.ambient,Qe.lightProbe.value=te.state.probe,Qe.directionalLights.value=te.state.directional,Qe.directionalLightShadows.value=te.state.directionalShadow,Qe.spotLights.value=te.state.spot,Qe.spotLightShadows.value=te.state.spotShadow,Qe.rectAreaLights.value=te.state.rectArea,Qe.ltc_1.value=te.state.rectAreaLTC1,Qe.ltc_2.value=te.state.rectAreaLTC2,Qe.pointLights.value=te.state.point,Qe.pointLightShadows.value=te.state.pointShadow,Qe.hemisphereLights.value=te.state.hemi,Qe.directionalShadowMap.value=te.state.directionalShadowMap,Qe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Qe.spotShadowMap.value=te.state.spotShadowMap,Qe.spotLightMatrix.value=te.state.spotLightMatrix,Qe.spotLightMap.value=te.state.spotLightMap,Qe.pointShadowMap.value=te.state.pointShadowMap,Qe.pointShadowMatrix.value=te.state.pointShadowMatrix),ae.currentProgram=lt,ae.uniformsList=null,lt}function Jt(w){if(w.uniformsList===null){let ne=w.currentProgram.getUniforms();w.uniformsList=jr.seqWithValue(ne.seq,w.uniforms)}return w.uniformsList}function Un(w,ne){let oe=Le.get(w);oe.outputColorSpace=ne.outputColorSpace,oe.batching=ne.batching,oe.batchingColor=ne.batchingColor,oe.instancing=ne.instancing,oe.instancingColor=ne.instancingColor,oe.instancingMorph=ne.instancingMorph,oe.skinning=ne.skinning,oe.morphTargets=ne.morphTargets,oe.morphNormals=ne.morphNormals,oe.morphColors=ne.morphColors,oe.morphTargetsCount=ne.morphTargetsCount,oe.numClippingPlanes=ne.numClippingPlanes,oe.numIntersection=ne.numClipIntersection,oe.vertexAlphas=ne.vertexAlphas,oe.vertexTangents=ne.vertexTangents,oe.toneMapping=ne.toneMapping}function wi(w,ne,oe,ae,te){ne.isScene!==!0&&(ne=je),N.resetTextureUnits();let xe=ne.fog,Ue=ae.isMeshStandardMaterial?ne.environment:null,Ge=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:qs,We=(ae.isMeshStandardMaterial?ie:T).get(ae.envMap||Ue),at=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,lt=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Qe=!!oe.morphAttributes.position,nt=!!oe.morphAttributes.normal,Pt=!!oe.morphAttributes.color,Ht=cs;ae.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=x.toneMapping);let Yt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,St=Yt!==void 0?Yt.length:0,it=Le.get(ae),en=f.state.lights;if(re===!0&&(ce===!0||w!==M)){let Wt=w===M&&ae.id===b;Se.setState(ae,w,Wt)}let Tt=!1;ae.version===it.__version?(it.needsLights&&it.lightsStateVersion!==en.state.version||it.outputColorSpace!==Ge||te.isBatchedMesh&&it.batching===!1||!te.isBatchedMesh&&it.batching===!0||te.isBatchedMesh&&it.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&it.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&it.instancing===!1||!te.isInstancedMesh&&it.instancing===!0||te.isSkinnedMesh&&it.skinning===!1||!te.isSkinnedMesh&&it.skinning===!0||te.isInstancedMesh&&it.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&it.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&it.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&it.instancingMorph===!1&&te.morphTexture!==null||it.envMap!==We||ae.fog===!0&&it.fog!==xe||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Se.numPlanes||it.numIntersection!==Se.numIntersection)||it.vertexAlphas!==at||it.vertexTangents!==lt||it.morphTargets!==Qe||it.morphNormals!==nt||it.morphColors!==Pt||it.toneMapping!==Ht||it.morphTargetsCount!==St)&&(Tt=!0):(Tt=!0,it.__version=ae.version);let qn=it.currentProgram;Tt===!0&&(qn=kt(ae,ne,te));let ms=!1,tn=!1,mn=!1,Ot=qn.getUniforms(),Sn=it.uniforms;if(Me.useProgram(qn.program)&&(ms=!0,tn=!0,mn=!0),ae.id!==b&&(b=ae.id,tn=!0),ms||M!==w){Me.buffers.depth.getReversed()?(se.copy(w.projectionMatrix),Jf(se),$f(se),Ot.setValue(k,"projectionMatrix",se)):Ot.setValue(k,"projectionMatrix",w.projectionMatrix),Ot.setValue(k,"viewMatrix",w.matrixWorldInverse);let Nn=Ot.map.cameraPosition;Nn!==void 0&&Nn.setValue(k,Ce.setFromMatrixPosition(w.matrixWorld)),ge.logarithmicDepthBuffer&&Ot.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ot.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,tn=!0,mn=!0)}if(te.isSkinnedMesh){Ot.setOptional(k,te,"bindMatrix"),Ot.setOptional(k,te,"bindMatrixInverse");let Wt=te.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Ot.setValue(k,"boneTexture",Wt.boneTexture,N))}te.isBatchedMesh&&(Ot.setOptional(k,te,"batchingTexture"),Ot.setValue(k,"batchingTexture",te._matricesTexture,N),Ot.setOptional(k,te,"batchingIdTexture"),Ot.setValue(k,"batchingIdTexture",te._indirectTexture,N),Ot.setOptional(k,te,"batchingColorTexture"),te._colorsTexture!==null&&Ot.setValue(k,"batchingColorTexture",te._colorsTexture,N));let On=oe.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&K.update(te,oe,qn),(tn||it.receiveShadow!==te.receiveShadow)&&(it.receiveShadow=te.receiveShadow,Ot.setValue(k,"receiveShadow",te.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Sn.envMap.value=We,Sn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&ne.environment!==null&&(Sn.envMapIntensity.value=ne.environmentIntensity),tn&&(Ot.setValue(k,"toneMappingExposure",x.toneMappingExposure),it.needsLights&&Yc(Sn,mn),xe&&ae.fog===!0&&Re.refreshFogUniforms(Sn,xe),Re.refreshMaterialUniforms(Sn,ae,D,Y,f.state.transmissionRenderTarget[w.id]),jr.upload(k,Jt(it),Sn,N)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(jr.upload(k,Jt(it),Sn,N),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ot.setValue(k,"center",te.center),Ot.setValue(k,"modelViewMatrix",te.modelViewMatrix),Ot.setValue(k,"normalMatrix",te.normalMatrix),Ot.setValue(k,"modelMatrix",te.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Wt=ae.uniformsGroups;for(let Nn=0,Us=Wt.length;Nn<Us;Nn++){let Yn=Wt[Nn];P.update(Yn,qn),P.bind(Yn,qn)}}return qn}function Yc(w,ne){w.ambientLightColor.needsUpdate=ne,w.lightProbe.needsUpdate=ne,w.directionalLights.needsUpdate=ne,w.directionalLightShadows.needsUpdate=ne,w.pointLights.needsUpdate=ne,w.pointLightShadows.needsUpdate=ne,w.spotLights.needsUpdate=ne,w.spotLightShadows.needsUpdate=ne,w.rectAreaLights.needsUpdate=ne,w.hemisphereLights.needsUpdate=ne}function Zc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,ne,oe){Le.get(w.texture).__webglTexture=ne,Le.get(w.depthTexture).__webglTexture=oe;let ae=Le.get(w);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,ne){let oe=Le.get(w);oe.__webglFramebuffer=ne,oe.__useDefaultFramebuffer=ne===void 0};let fa=k.createFramebuffer();this.setRenderTarget=function(w,ne=0,oe=0){R=w,A=ne,V=oe;let ae=!0,te=null,xe=!1,Ue=!1;if(w){let We=Le.get(w);if(We.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(k.FRAMEBUFFER,null),ae=!1;else if(We.__webglFramebuffer===void 0)N.setupRenderTarget(w);else if(We.__hasExternalTextures)N.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qe=w.depthTexture;if(We.__boundDepthTexture!==Qe){if(Qe!==null&&Le.has(Qe)&&(w.width!==Qe.image.width||w.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(w)}}let at=w.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ue=!0);let lt=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(lt[ne])?te=lt[ne][oe]:te=lt[ne],xe=!0):w.samples>0&&N.useMultisampledRTT(w)===!1?te=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(lt)?te=lt[oe]:te=lt,U.copy(w.viewport),q.copy(w.scissor),W=w.scissorTest}else U.copy(Q).multiplyScalar(D).floor(),q.copy(fe).multiplyScalar(D).floor(),W=le;if(oe!==0&&(te=fa),Me.bindFramebuffer(k.FRAMEBUFFER,te)&&ae&&Me.drawBuffers(w,te),Me.viewport(U),Me.scissor(q),Me.setScissorTest(W),xe){let We=Le.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ne,We.__webglTexture,oe)}else if(Ue){let We=Le.get(w.texture),at=ne;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.__webglTexture,oe,at)}else if(w!==null&&oe!==0){let We=Le.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,We.__webglTexture,oe)}b=-1},this.readRenderTargetPixels=function(w,ne,oe,ae,te,xe,Ue){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ge=Ge[Ue]),Ge){Me.bindFramebuffer(k.FRAMEBUFFER,Ge);try{let We=w.texture,at=We.format,lt=We.type;if(!ge.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=w.width-ae&&oe>=0&&oe<=w.height-te&&k.readPixels(ne,oe,ae,te,z.convert(at),z.convert(lt),xe)}finally{let We=R!==null?Le.get(R).__webglFramebuffer:null;Me.bindFramebuffer(k.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,ne,oe,ae,te,xe,Ue){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ge=Ge[Ue]),Ge){let We=w.texture,at=We.format,lt=We.type;if(!ge.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ne>=0&&ne<=w.width-ae&&oe>=0&&oe<=w.height-te){Me.bindFramebuffer(k.FRAMEBUFFER,Ge);let Qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.bufferData(k.PIXEL_PACK_BUFFER,xe.byteLength,k.STREAM_READ),k.readPixels(ne,oe,ae,te,z.convert(at),z.convert(lt),0);let nt=R!==null?Le.get(R).__webglFramebuffer:null;Me.bindFramebuffer(k.FRAMEBUFFER,nt);let Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Zf(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,xe),k.deleteBuffer(Qe),k.deleteSync(Pt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,ne=null,oe=0){w.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ne=arguments[0]||null,w=arguments[1]);let ae=Math.pow(2,-oe),te=Math.floor(w.image.width*ae),xe=Math.floor(w.image.height*ae),Ue=ne!==null?ne.x:0,Ge=ne!==null?ne.y:0;N.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,oe,0,0,Ue,Ge,te,xe),Me.unbindTexture()};let Jc=k.createFramebuffer(),ln=k.createFramebuffer();this.copyTextureToTexture=function(w,ne,oe=null,ae=null,te=0,xe=null){w.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,w=arguments[1],ne=arguments[2],xe=arguments[3]||0,oe=null),xe===null&&(te!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=te,te=0):xe=0);let Ue,Ge,We,at,lt,Qe,nt,Pt,Ht,Yt=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(oe!==null)Ue=oe.max.x-oe.min.x,Ge=oe.max.y-oe.min.y,We=oe.isBox3?oe.max.z-oe.min.z:1,at=oe.min.x,lt=oe.min.y,Qe=oe.isBox3?oe.min.z:0;else{let On=Math.pow(2,-te);Ue=Math.floor(Yt.width*On),Ge=Math.floor(Yt.height*On),w.isDataArrayTexture?We=Yt.depth:w.isData3DTexture?We=Math.floor(Yt.depth*On):We=1,at=0,lt=0,Qe=0}ae!==null?(nt=ae.x,Pt=ae.y,Ht=ae.z):(nt=0,Pt=0,Ht=0);let St=z.convert(ne.format),it=z.convert(ne.type),en;ne.isData3DTexture?(N.setTexture3D(ne,0),en=k.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(N.setTexture2DArray(ne,0),en=k.TEXTURE_2D_ARRAY):(N.setTexture2D(ne,0),en=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ne.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ne.unpackAlignment);let Tt=k.getParameter(k.UNPACK_ROW_LENGTH),qn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ms=k.getParameter(k.UNPACK_SKIP_PIXELS),tn=k.getParameter(k.UNPACK_SKIP_ROWS),mn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Yt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Yt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,at),k.pixelStorei(k.UNPACK_SKIP_ROWS,lt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Qe);let Ot=w.isDataArrayTexture||w.isData3DTexture,Sn=ne.isDataArrayTexture||ne.isData3DTexture;if(w.isDepthTexture){let On=Le.get(w),Wt=Le.get(ne),Nn=Le.get(On.__renderTarget),Us=Le.get(Wt.__renderTarget);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,Us.__webglFramebuffer);for(let Yn=0;Yn<We;Yn++)Ot&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,te,Qe+Yn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(ne).__webglTexture,xe,Ht+Yn)),k.blitFramebuffer(at,lt,Ue,Ge,nt,Pt,Ue,Ge,k.DEPTH_BUFFER_BIT,k.NEAREST);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(te!==0||w.isRenderTargetTexture||Le.has(w)){let On=Le.get(w),Wt=Le.get(ne);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Jc),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,ln);for(let Nn=0;Nn<We;Nn++)Ot?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,On.__webglTexture,te,Qe+Nn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,On.__webglTexture,te),Sn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.__webglTexture,xe,Ht+Nn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Wt.__webglTexture,xe),te!==0?k.blitFramebuffer(at,lt,Ue,Ge,nt,Pt,Ue,Ge,k.COLOR_BUFFER_BIT,k.NEAREST):Sn?k.copyTexSubImage3D(en,xe,nt,Pt,Ht+Nn,at,lt,Ue,Ge):k.copyTexSubImage2D(en,xe,nt,Pt,at,lt,Ue,Ge);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Sn?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(en,xe,nt,Pt,Ht,Ue,Ge,We,St,it,Yt.data):ne.isCompressedArrayTexture?k.compressedTexSubImage3D(en,xe,nt,Pt,Ht,Ue,Ge,We,St,Yt.data):k.texSubImage3D(en,xe,nt,Pt,Ht,Ue,Ge,We,St,it,Yt):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,xe,nt,Pt,Ue,Ge,St,it,Yt.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,xe,nt,Pt,Yt.width,Yt.height,St,Yt.data):k.texSubImage2D(k.TEXTURE_2D,xe,nt,Pt,Ue,Ge,St,it,Yt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Tt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,qn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ms),k.pixelStorei(k.UNPACK_SKIP_ROWS,tn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,mn),xe===0&&ne.generateMipmaps&&k.generateMipmap(en),Me.unbindTexture()},this.copyTextureToTexture3D=function(w,ne,oe=null,ae=null,te=0){return w.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,w=arguments[2],ne=arguments[3],te=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,ne,oe,ae,te)},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&N.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?N.setTextureCube(w,0):w.isData3DTexture?N.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?N.setTexture2DArray(w,0):N.setTexture2D(w,0),Me.unbindTexture()},this.resetState=function(){A=0,V=0,R=null,Me.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};function Ac(){let n=document.createElement("canvas");n.width=128,n.height=64;let e=n.getContext("2d"),t=e.createImageData(n.width,n.height),i=12719;for(let r=0;r<n.height;r++)for(let o=0;o<n.width;o++){i=Math.imul(i,1664525)+1013904223>>>0;let c=202+(Math.sin(r*.97+o*.035)*16+Math.sin(r*2.7+o*.012)*12)+i%19-9,l=(r*n.width+o)*4;t.data.set([c,c,c,255],l)}e.putImageData(t,0,0);let s=new jt(n);return s.colorSpace=Qn,s.anisotropy=4,s}function Lp(n,e,t,i){let s=n.extensions.has("EXT_color_buffer_float"),r=new Gr(128,{type:s?Ui:Gn,generateMipmaps:!1,minFilter:Mn,magFilter:Mn}),o=new Vr(.055,24,r),a=new Qr(n),c=i.visible,l=n.shadowMap.needsUpdate;try{return t.updateWorldMatrix(!0,!1),o.position.copy(t.localToWorld(new L(0,0,.32))),i.visible=!1,n.shadowMap.needsUpdate=!1,o.update(n,e),a.fromCubemap(r.texture)}finally{i.visible=c,n.shadowMap.needsUpdate=l,a.dispose(),r.dispose()}}function us(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Et,l=0;for(let u=0;u<n.length;++u){let h=n[u],m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let m=0;m<n.length;++m){let d=n[m].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[m].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Dp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let m=0;m<h;++m){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][m]);let g=Dp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Dp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new $t(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let m=0,d=u.count;m<d;m++)for(let g=0;g<t;g++){let v=u.getComponent(m,g);a.setComponent(m+h,g,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var o_=n=>new Ze(n);function Qt(n,e=.68,t=0,i={}){return new Rt({color:n,roughness:e,metalness:t,...i})}function a_(n,e,t){let i=document.createElement("canvas");i.width=256,i.height=512;let s=i.getContext("2d"),r={x:30487},o=()=>(r.x=Math.imul(r.x,1664525)+1013904223>>>0)/4294967296;if(s.fillStyle=n,s.fillRect(0,0,i.width,i.height),t==="fur"||t==="coat"){if(t==="coat"){let c=s.createLinearGradient(0,0,256,0);c.addColorStop(0,"#00000000"),c.addColorStop(.08,"#592c2230"),c.addColorStop(.25,"#4e2b2073"),c.addColorStop(.4,"#592c2230"),c.addColorStop(.52,"#00000000"),c.addColorStop(.78,"#f3d9ae38"),c.addColorStop(1,"#00000000"),s.fillStyle=c,s.fillRect(0,0,256,512)}for(let c=0;c<11500;c++){let l=o()*256,u=o()*512,h=3+o()*16;s.strokeStyle=c%4?e:"#ffdfb378",s.globalAlpha=.08+o()*.18,s.lineWidth=.25+o()*1.04,s.beginPath(),s.moveTo(l,u),s.quadraticCurveTo(l-.6,u+3,l+(o()-.52)*3,u+h),s.stroke()}}else for(let c=0;c<9500;c++){s.globalAlpha=.06+o()*.17,s.fillStyle=c%3?e:"#fff1d2";let l=o()*256,u=o()*512;s.fillRect(l,u,.5+o()*(t==="brass"?6.5:2.2),.5+o()*1.6)}let a=new jt(i);return a.colorSpace=_t,a.anisotropy=4,a}function l_(n){let e=(h,m,d)=>n?a_(h,m,d):null,t=e("#b98958","#4d301d","fur"),i=e("#af784b","#4d301d","coat"),s=e("#8b5938","#4b2c1f","fur"),r=e("#ded0b3","#795246","fur"),o=e("#e9b65b","#6f3a20","brass"),a=e("#b53e35","#6b271f","grain"),c=e("#a33833","#4b2020","grain"),l=e("#82322d","#391916","grain"),u=(h,m,d,g=0,v={})=>Qt(m?"#fff5ed":h,d,g,{...v,...m?{map:m}:{}});return{fur:u("#a6744b",t,.88),coat:u("#a6744b",i,.88),back:u("#92603c",s,.88),cream:u("#d6c6a9",r,.9),tip:Qt("#cb9e71",.76),antler:Qt("#856145",.7),hoof:Qt("#383034",.62),nose:Qt("#25181a",.43),socket:Qt("#56371e",.86),iris:Qt("#995822",.38),eye:new Xo({color:"#1e1110",roughness:.14,clearcoat:1,clearcoatRoughness:.1}),catch:Qt("#fff3cf",.35,0,{emissive:"#ffe4b2",emissiveIntensity:.31}),inner:Qt("#a26354",.81),gold:u("#d39c48",o,.29,.45,{emissive:"#a75917",emissiveIntensity:.09}),patina:Qt("#815521",.52,.4),red:u("#ab322b",a,.43,.09),strap:u("#a03129",c,.55,.06),seat:u("#8c332b",l,.69),piping:Qt("#dc6e52",.57),wood:Qt("#6d3925",.69),green:Qt("#284e34",.84),pine:Qt("#426047",.89),paper:Qt("#e7c984",.75),parcelR:Qt("#a92d35",.66),parcelG:Qt("#435a3b",.72),parcelC:Qt("#bb813d",.65),berry:Qt("#a91d2b",.37),flame:Qt("#ffe1a0",.38,0,{emissive:"#ffb848",emissiveIntensity:2.04}),snow:Qt("#dde6eb",.94)}}function Fh(){let n=new Map,e=new At,t=(u,h,m=[0,0,0],d=[0,0,0])=>{let g=u.index?u.toNonIndexed():u;e.position.set(...m),e.rotation.set(...d),e.updateMatrix(),g.applyMatrix4(e.matrix),n.has(h)||n.set(h,[]),n.get(h).push(g)},i=(u,h,m,d=[0,0,0],g=12,v=8)=>t(new _n(1,g,v).scale(...h),m,u,d),s=(u,h,m,d)=>t(new Ct(...h),m,u,d),r=(u,h,m,d,g,v=10,p)=>t(new Vt(h,m,d,v),g,u,p);function o(u,h,m=8,d=u.length*2){let g=new Vn(u.map(([x,I,A])=>new L(x,I,A)),!1,"centripetal"),v=g.computeFrenetFrames(d,!1),p=[],f=[],_=[];for(let x=0;x<=d;x++){let I=x/d,A=I*(u.length-1),V=Math.min(u.length-2,Math.floor(A)),R=u[V],b=u[V+1],M=g.getPoint(I),U=Ps.lerp(R[3],b[3],A-V),q=Ps.lerp(R[4]??1,b[4]??1,A-V);for(let W=0;W<=m;W++){let E=W/m*Math.PI*2,B=M.clone().addScaledVector(v.normals[x],Math.cos(E)*U).addScaledVector(v.binormals[x],Math.sin(E)*U*q);if(p.push(B.x,B.y,B.z),f.push(W/m,I),x&&W){let G=x*(m+1)+W,Y=G-(m+1);_.push(Y-1,Y,G-1,Y,G,G-1)}}}let y=new Et;y.setAttribute("position",new st(p,3)),y.setAttribute("uv",new st(f,2)),y.setIndex(_),y.computeVertexNormals(),t(y,h)}let a=(u,h,m,d=u.length*3,g=5)=>o(u.map(v=>[...v,h]),m,g,d),c=(u,h,m,d,g=[0,0,0])=>t(new ai(h,m,6,18),d,u,g);function l(u,h=null){for(let[m,d]of n){let g=us(d,!1);if(!g)throw Error("Impossibile unire il materiale della slitta");let v=h?new xi(g,m,h.length):new Ke(g,m);h&&h.forEach((p,f)=>{v.setMatrixAt(f,p.matrix),v.setColorAt(f,p.color)}),v.castShadow=!m.emissiveIntensity||m.emissive.getHex()===0||m.emissiveIntensity<1,v.receiveShadow=!0,u.add(v)}n.clear()}return{add:t,ell:i,box:s,cyl:r,branch:o,cord:a,hoop:c,finishTo:l}}function c_(){let n=[[-.756,1.121,.006,.008],[-.69,1.1,.196,.24],[-.56,1.1,.275,.32],[-.38,1.109,.276,.313],[-.13,1.138,.274,.267],[.11,1.145,.306,.287],[.29,1.155,.296,.336],[.45,1.158,.236,.287],[.56,1.2,.135,.194],[.62,1.25,.006,.013]],e=new Vn(n.map(([l,u,h,m])=>new L(l,u,h)),!1,"centripetal"),t=new Vn(n.map(([l,u,h,m])=>new L(l,u,m)),!1,"centripetal"),i=[],s=[],r=[],o=23,a=20;for(let l=0;l<=o;l++){let u=l/o,h=e.getPoint(u),m=t.getPoint(u).z;for(let d=0;d<=a;d++){let g=d/a,v=g*2*Math.PI;if(i.push(h.z*Math.cos(v),h.y+m*Math.sin(v),h.x),s.push(g,u),d&&l){let p=l*(a+1)+d,f=p-a-1;r.push(f-1,f,p-1,f,p,p-1)}}}let c=new Et;return c.setAttribute("position",new st(i,3)),c.setAttribute("uv",new st(s,2)),c.setIndex(r),c.computeVertexNormals(),c}function u_(n){let e=Fh(),{branch:t,cord:i,ell:s,box:r,hoop:o,cyl:a}=e;e.add(c_(),n.coat),t([[0,1.02,.37,.09],[0,1.24,.42,.265],[0,1.49,.52,.205],[0,1.7,.57,.147],[0,1.84,.62,.126],[0,1.91,.65,.025]],n.fur,14,17),s([0,1.375,.626],[.217,.439,.132],n.cream,[-.26,0,0],14,11);for(let c=-3;c<=3;c++){let l=c*.037,u=1.255+.025*Math.abs(c);t([[l,u+.22,.716,.03],[l*1.03,u+.093,.741,.034],[l*.95,u-.02,.71,.021],[l*.65,u-.11,.653,.003]],n.cream,5,6)}s([0,1.865,.65],[.182,.203,.232],n.fur,[.05,0,0],15,10),s([0,1.793,.82],[.148,.108,.216],n.cream,[-.1,0,0],14,8),s([0,1.804,.909],[.128,.08,.147],n.fur,[.18,0,0]),s([0,1.815,1.006],[.096,.054,.062],n.nose,[.17,0,0]),i([[-.074,1.76,.956],[0,1.752,.997],[.074,1.76,.956]],.007,n.socket,9),s([0,1.12,-.743],[.104,.108,.24],n.back,[-.81,0,0]),s([0,1.042,-.765],[.09,.072,.149],n.cream,[-.65,0,0]);for(let c of[-1,1]){let l=.37+c*.04,u=-.44-c*.085;t([[c*.155,1.142,l,.029],[c*.174,.979,l,.121],[c*.172,.73,l+.036,.076],[c*.155,.5,l-.02,.056],[c*.164,.25,l-.041,.043],[c*.175,.1,l+.014,.049]],n.fur,8,13),t([[c*.174,.12,l+.015,.056],[c*.17,.21,l-.035,.05],[c*.165,.29,l-.043,.039]],n.cream,8,7),t([[c*.18,1.19,u+.06,.043],[c*.173,1.014,u,.14],[c*.178,.74,u+.128,.117],[c*.198,.54,u-.071,.062],[c*.2,.4,u-.203,.051],[c*.196,.23,u-.193,.04],[c*.186,.11,u-.137,.057]],n.fur,8,14),t([[c*.186,.11,u-.14,.063],[c*.195,.21,u-.171,.047],[c*.198,.29,u-.203,.037]],n.cream,8,7);for(let d of[l+.03,u-.121])s([c*.176-.03,.073,d],[.033,.073,.082],n.hoof,[.1,0,0],8,5),s([c*.176+.029,.073,d],[.033,.073,.082],n.hoof,[.1,0,0],8,5);s([c*.233,1.954,.621],[.146,.053,.085],n.fur,[.12,0,c*.44],12,7),s([c*.244,1.96,.663],[.108,.039,.037],n.inner,[.12,0,c*.44],10,6),s([c*.144,1.885,.785],[.06,.064,.061],n.socket),s([c*.167,1.887,.796],[.038,.052,.049],n.iris),s([c*.186,1.894,.806],[.024,.037,.033],n.eye),s([c*.198,1.912,.823],[.006,.01,.008],n.catch,[0,0,0],6,4);let h=d=>d.map(([g,v,p,f])=>[g*c,v,p,f]);t(h([[.115,1.996,.577,.046],[.185,2.13,.53,.051],[.313,2.26,.482,.043],[.472,2.33,.429,.04],[.615,2.42,.373,.031],[.69,2.57,.344,.024],[.71,2.7,.303,.009],[.68,2.77,.27,.0015]]),n.antler,8,16);for(let d of[[[.224,2.175,.52,.032],[.207,2.26,.57,.026],[.15,2.38,.67,.019],[.135,2.53,.653,.009],[.157,2.57,.644,.0015]],[[.366,2.286,.462,.035],[.356,2.45,.49,.029],[.392,2.56,.459,.021],[.383,2.73,.416,.012],[.349,2.79,.396,.002]],[[.51,2.35,.416,.034],[.53,2.49,.402,.026],[.524,2.63,.37,.014],[.55,2.7,.354,.002]],[[.628,2.435,.369,.025],[.736,2.52,.367,.017],[.788,2.63,.338,.008],[.79,2.68,.321,.002]],[[.155,2.49,.657,.01],[.073,2.515,.693,.009],[.045,2.56,.695,.002]],[[.39,2.562,.46,.017],[.449,2.65,.477,.011],[.457,2.72,.47,.002]]])t(h(d),n.antler,6,d.length+2);i([[c*.116,1.81,.949],[c*.162,1.81,.855],[c*.193,1.894,.742],[c*.124,2.013,.65]],.016,n.strap,12),i([[c*.145,1.81,.872],[c*.179,1.76,.82],[c*.161,1.72,.701],[c*.122,1.77,.589]],.014,n.strap,12),o([c*.178,1.795,.858],.03,.006,n.gold,[0,Math.PI*.37,0]);let m=[[c*.09,1.01,.7],[c*.171,1.11,.729],[c*.236,1.258,.648],[c*.245,1.4,.532],[c*.134,1.485,.385],[0,1.488,.322]];t(m.map(d=>[...d,.029,.83]),n.strap,6,14),i([[c*.27,1.225,.396],[c*.328,1.142,.12],[c*.323,1.102,-.219],[c*.29,1.075,-.488],[c*.183,1.079,-.64]],.023,n.strap,13),i([[c*.01,1.465,-.24],[c*.2,1.393,-.24],[c*.315,1.188,-.23],[c*.28,.974,-.237],[c*.19,.865,-.233],[0,.855,-.231]],.025,n.strap,13),o([c*.323,1.119,-.23],.047,.008,n.gold,[0,Math.PI*.5,0]),s([c*.311,1.27,.376],[.016,.053,.054],n.patina,[0,0,0],9,6),o([c*.329,1.27,.376],.05,.007,n.gold,[0,Math.PI*.5,0]);for(let d=0;d<4;d++){let[g,v,p]=m[d];s([g+c*.014,v+.003,p+.022],[.019,.019,.016],n.gold,[0,0,0],6,4)}}return i([[-.128,2.001,.64],[0,2.041,.665],[.128,2.001,.64]],.014,n.strap),i([[-.09,1.081,.709],[0,1.04,.73],[.09,1.081,.709]],.018,n.strap),s([0,1.026,.76],[.054,.058,.036],n.patina),s([0,.97,.775],[.058,.064,.054],n.gold,[0,0,0],10,7),i([[-.035,.959,.818],[0,.951,.83],[.035,.959,.818]],.004,n.socket),e}function h_(n){let e=Fh(),{add:t,branch:i,cord:s,ell:r,box:o,hoop:a,cyl:c}=e,l=new qt;l.moveTo(-1.43,.57),l.bezierCurveTo(-1.6,.64,-1.62,1.27,-1.71,1.32),l.bezierCurveTo(-1.49,1.53,-1.02,1.52,-.8,1.31),l.bezierCurveTo(-.6,1.1,-.61,.71,-.19,.67),l.bezierCurveTo(.12,.637,.6,.66,.85,.77),l.bezierCurveTo(1.02,.87,.94,1.08,1.03,1.22),l.bezierCurveTo(1.14,1.41,1.5,1.36,1.54,1.16),l.bezierCurveTo(1.53,.91,1.25,1.04,1.29,1.19),l.bezierCurveTo(1.38,1.19,1.39,1.18,1.38,1.16),l.bezierCurveTo(1.41,.84,1.31,.61,1.24,.53),l.bezierCurveTo(.95,.33,.23,.36,-.43,.37),l.bezierCurveTo(-.98,.37,-1.28,.405,-1.43,.57),l.closePath();let u=new hn(l,{depth:.052,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:1,curveSegments:9}),h=l.getPoints(8).map(g=>[g.x,g.y]),m=(g,v,p,f)=>{for(let _=0;_<6;_++){let y=_/6*Math.PI*2,x=Math.cos(y),I=Math.sin(y),A=v+I*f,V=p+x*f,R=g*.743;s([[R,p,v],[R,V,A]],.009,n.gold,1,5);for(let b of[-1,1]){let M=y+b*.66;s([[R,p+x*f*.62,v+I*f*.62],[R,p+x*f*.62-Math.cos(M)*f*.28,v+I*f*.62-Math.sin(M)*f*.28]],.007,n.gold,1,5)}}};for(let g of[-1,1]){let v=g*.69;t(u.clone().rotateY(-Math.PI/2),n.red,[v+.032,0,0]),s(h.map(([_,y])=>[g*.731,y,_]),.027,n.gold,98,6);let p=h.map(([_,y])=>[g*.735,(y-.76)*.92+.76,_*.954]);s(p,.009,n.patina,92,5);let f=[[v,.165,-1.65,.023],[v,.104,-1.77,.042],[v,.05,-1.66,.056],[v,.045,-1.35,.06],[v,.047,-.75,.06],[v,.045,0,.059],[v,.049,.79,.063],[v,.075,1.4,.064],[v,.218,1.64,.062],[v,.466,1.69,.06],[v,.675,1.61,.056],[v,.822,1.43,.046],[v,1.025,1.4,.042],[v,1.196,1.41,.038],[v,1.243,1.3,.036],[v,1.207,1.22,.033],[v,1.138,1.23,.022]];i(f,n.gold,9,49),s(f.slice(1,11).map(([_,y,x])=>[_+g*.026,y-.026,x]),.014,n.patina,24,5);for(let _ of[-1.12,-.42,.47,1.02])i([[v,.072,_-.18,.031],[v,.2,_-.09,.055],[v,.4,_+.1,.044],[v,.55,_+.12,.028]],n.gold,8,10);for(let _ of[.48,.54])s([[g*.747,_-.018,.92],[g*.748,_,0],[g*.748,_+.015,-1.26]],.01,n.gold,13,5);m(g,-1.1,.99,.237),m(g,.978,.815,.117);for(let _=0;_<9;_++){let y=-.7+_*.18;r([g*.749,.505,y],[.013,.017,.017],n.gold,[0,0,0],6,4)}for(let _=0;_<15;_++){let y=-1.52+_*.046;_%5!==1&&r([g*.7,1.466-(_/15)**2*.122,y],[.038,.021+_%4*.005,.047],n.snow,[0,0,0],7,5)}for(let _ of[1.32,-1.52]){let y=_>0?1.14:1.43,x=g*.78;s([[v,y-.25,_],[x,y-.04,_],[x,y+.14,_]],.022,n.patina),c([x,y+.12,_],.081,.072,.034,n.gold,6),c([x,y+.213,_],.113,.079,.157,n.flame,6),c([x,y+.31,_],.048,.126,.069,n.patina,6),r([x,y+.371,_],[.041,.047,.041],n.gold,[0,0,0],9,6);for(let I=0;I<6;I++){let A=I*Math.PI/3,V=Math.sin(A),R=Math.cos(A);s([[x+V*.078,y+.132,_+R*.078],[x+V*.113,y+.287,_+R*.113]],.01,n.patina,1,5)}}}o([0,.407,-.036],[1.33,.12,2.72],n.wood);for(let g=-3;g<=3;g++)o([g*.18,.498,.34],[.17,.029,1.77],n.wood);for(let g of[-1.373,1.211]){o([0,.683,g],[1.331,.405,.092],n.red,[g<0?-.21:.18,0,0]),s([[-.64,.83,g],[0,.86,g+(g>0?.043:-.04)],[.64,.83,g]],.026,n.gold,16,6);for(let v=0;v<24;v++){let p=v/24*Math.PI*2,f=.225,_=Math.cos(p)*f,y=.697+Math.sin(p)*f,x=g+(g<0?-.07:.066);r([_,y,x],[.059,.063,.029],v%3?n.green:n.pine,[0,0,p],8,5),v%4===0&&r([_,y+.01,x+(g<0?-.034:.034)],[.024,.022,.021],n.berry,[0,0,0],7,5)}for(let v of[-1,1])r([v*.079,.922,g+(g<0?-.088:.092)],[.08,.046,.023],n.parcelR,[0,0,v*.32],9,6)}r([0,.599,-.461],[.612,.142,.535],n.seat,[.035,0,0],22,11),r([0,1.031,-.918],[.606,.399,.153],n.seat,[-.23,0,0],21,13);for(let g=0;g<4;g++)for(let v=-3;v<=3;v++){let p=v*.159+(g%2?.054:0),f=.785+g*.15;if(Math.abs(p)>.54||g===3&&Math.abs(p)>.5)continue;let _=-.82-(f-1)*.2-(Math.abs(p)*.2)**2;r([p,f,_],[.105,.091,.052],n.seat,[-.14,0,.58],8,6),r([p-.056,f-.049,_+.036],[.014,.016,.011],n.piping,[0,0,0],7,5)}s([[-.59,.66,-.83],[-.61,.93,-.9],[-.59,1.21,-.978],[-.39,1.416,-1.01],[0,1.453,-1.03],[.39,1.416,-1.01],[.59,1.21,-.978],[.61,.93,-.9],[.59,.66,-.83]],.018,n.piping,33,6);let d=[[-.42,.985,-1.19,.31,.35,.3,.15,n.parcelR],[.24,1.05,-1.23,.42,.48,.32,-.13,n.parcelG],[-.04,.91,-1.33,.31,.28,.33,.22,n.parcelC],[.46,1.29,-1.203,.26,.23,.3,.36,n.parcelR],[-.33,1.29,-1.29,.34,.23,.28,-.38,n.parcelG],[.067,1.29,-1.45,.33,.22,.27,.15,n.parcelC]];for(let[g,v,p,f,_,y,x,I]of d){let A=Math.cos(x),V=Math.sin(x),R=(M,U,q)=>[g+M*A+q*V,v+U,p-M*V+q*A],b=[0,x,0];o([g,v,p],[f,_,y],I,b),o(R(0,_*.5+.002,0),[f+.01,.009,y*.17],n.paper,b),o(R(0,_*.5+.006,0),[f*.14,.009,y+.012],n.paper,b);for(let M of[-1,1])o(R(0,0,M*y*.503),[f*.14,_+.004,.007],n.paper,b),o(R(M*f*.503,0,0),[.007,_+.004,y*.17],n.paper,b),a(R(M*.046,_*.5+.04,0),.044,.009,n.berry,[0,x,M*.38])}r([-.17,1.455,-1.39],[.118,.16,.093],n.parcelC),r([-.17,1.627,-1.36],[.12,.1,.084],n.parcelC);for(let g of[-.26,-.084])r([g,1.7,-1.37],[.05,.051,.035],n.parcelC),r([g,1.696,-1.34],[.028,.028,.013],n.paper),r([-.17+(g+.17)*.53,1.647,-1.288],[.013,.015,.009],n.eye,[0,0,0],7,5);return r([-.17,1.607,-1.285],[.046,.028,.029],n.paper),r([-.17,1.611,-1.256],[.016,.009,.009],n.nose,[0,0,0],7,5),e}function d_(n,e){let t=[],i=new At;for(let a of e){for(let l of[-.184,.184])for(let u of[-.59,.41])t.push([new L(l,0,u).applyMatrix4(a.matrix),.29,.35,.32]);let c=new L(0,0,0).applyMatrix4(a.matrix);t.push([c,1.04,1.65,.145])}for(let a of[-1,1])t.push([new L(a*.69,0,-.045),.28,3.54,.34]);let s=new Kt({transparent:!0,depthWrite:!1,vertexShader:`
 varying vec2 p;varying float shade;
 attribute float opacityPart;
 void main(){p=uv;shade=opacityPart;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 p;varying float shade;
 void main(){
  vec2 q=(p-.5)*2.;float a=(1.-smoothstep(.06,1.,dot(q,q)))*shade;
  gl_FragColor=vec4(.047,.063,.098,a);
 }
 `}),r=new bt(1,1);r.setAttribute("opacityPart",new Pn(new Float32Array(t.map(a=>a[3])),1));let o=new xi(r,s,t.length);t.forEach(([a,c,l],u)=>{i.position.set(a.x,u<40?-.024:.018,a.z),i.rotation.set(-Math.PI/2,0,0),i.scale.set(c,l,1),i.updateMatrix(),o.setMatrixAt(u,i.matrix)}),o.name="Ombre di contatto degli zoccoli e dei pattini",o.renderOrder=2,n.add(o)}function Up(n){return{target:[7.85,1.47,6.7],yaw:-.34,pitch:n?.17:.2,distance:n?21:12.3}}function Np(n,{textures:e=!0}={}){let t=new pt;t.name="Tiro di Babbo Natale",t.position.set(3.9,-.028,3.86),t.rotation.y=.99,n.add(t);let i=l_(e),s=new pt;s.name="Slitta di Babbo Natale",t.add(s),h_(i).finishTo(s);let r=[],o=Fh();for(let c=0;c<4;c++)for(let l of[-1,1]){let u=c*2+(l>0?1:0),h=l*.72,m=2.92+c*2.08+(l<0?.035:-.045),d=new At;d.position.set(h,0,m),d.rotation.y=.055*Math.sin(u*1.92);let g=[1,.95,.99,.96,.96,.92,.99,.965][u];d.scale.setScalar(g),d.updateMatrix(),r.push({matrix:d.matrix.clone(),color:o_(["#ffffff","#ede2da","#fae8d5","#e2dfd4","#fff0e3","#e5dbd2","#fff7ef","#eadbc8"][u])})}let a=new pt;a.name="Otto renne in quattro coppie",t.add(a),u_(i).finishTo(a,r);for(let c of[-1,1])for(let l=0;l<4;l++){let u=2.92+l*2.08,h=l?u-2.08+.39:1.23;o.cord([[c*(l?.78:.49),l?1.22:.97,h],[c*1.04,l?1.025:.82,(h+u-.43)/2],[c*1,1.115,u-.46]],.022,i.strap,13,6),o.cord([[c*(l?.8:.55),l?1.3:1.09,h],[c*1.05,l?1.11:.93,(h+u-.47)/2],[c*1.01,1.165,u-.43]],.009,i.patina,12,5)}return o.finishTo(t),e&&d_(t,r),t.userData.reindeer=8,t}var f_={legno:[.026,1],pietra:[.065,1],mattone:[.043,1],ardesia:[.032,1],neve:[.018,1],smalto:[.013,1]},Bh=new WeakMap;function hs(n){if(Bh.has(n))return Bh.get(n);let e=new _i,t=new Map,i=new Map,s=(r,o=1,a=o)=>{let c=[r,o,a].join(":");if(t.has(c))return t.get(c);let l=(g,v)=>{let p=r+g;if(!i.has(p)){let _=e.load(n("materiali/"+p+".webp"));_.colorSpace=v?_t:Qn,_.anisotropy=v?4:2,_.wrapS=_.wrapT=ii,i.set(p,_)}let f=i.get(p).clone();return f.repeat.set(o,a),f},u=l("-superficie",!1),[h,m]=f_[r],d={map:l("",!0),bumpMap:u,bumpScale:h,roughnessMap:u,roughness:m};return t.set(c,d),d};return Bh.set(n,s),s}function Fp(n,e=t=>t){let t=new pt;t.name="Botteghe e vicoli",t.userData.focusVolumes=[],t.userData.alleyWalls=[],t.rotation.y=-Math.PI*.25,n.add(t),n.background=new Ze("#172d42"),n.fog=new Zs("#23364c",.031);let i=34145,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function r(E){let B=document.createElement("canvas");B.width=B.height=256,E(B.getContext("2d"));let G=new jt(B);return G.colorSpace=_t,G.wrapS=G.wrapT=ii,G.anisotropy=4,G}let o=hs(e),a=o("mattone",1.55,1.48),c=(E,B={})=>new Rt({color:E,roughness:.89,...B}),l={brick:[c("#b7a09c",{...a}),c("#926871",{...a}),c("#b39e9c",{...a}),c("#928ca1",{...a})],snow:c("#d4e5f6",{...o("neve",12,12)}),road:c("#a1a1aa",{...o("pietra",5,32),metalness:.06}),walkway:c("#aeb6c1",{...o("pietra",2.2,32)}),trim:c("#4d5364"),metal:c("#263640",{roughness:.53,metalness:.22}),wood:c("#829388",{...o("legno",1.2,1.2)}),roof:c("#5e6f84",{...o("ardesia",1.6,1.65)}),lintel:c("#777a80"),dark:c("#273548"),berry:c("#901e30"),spruce:c("#2a544c"),frost:c("#8aaaaf")},u=[];["#d7a162","#febf71","#b58554","#66819a","#ffce83"].forEach((E,B)=>{let G=r(Y=>{Y.fillStyle=E,Y.fillRect(0,0,256,256);let D=Y.createRadialGradient(131,187,17,131,165,182);if(D.addColorStop(0,"#ffecb8"),D.addColorStop(.65,E),D.addColorStop(1,"#513139"),Y.fillStyle=D,Y.fillRect(0,0,256,256),B!==3){Y.fillStyle="#935f482e";for(let j=0;j<6;j++){let $=11+s()*40;Y.fillRect(0,189+j*8,256,$)}for(let j=0;j<21;j++){let $=s()*256;Y.fillStyle=j%2?"#773a2b30":"#fff0c04d",Y.fillRect($,0,5+s()*13,256)}}});u.push(new Rt({map:G,emissive:E,emissiveMap:G,emissiveIntensity:B===3?.21:.7,roughness:.9}))});let m=new Map,d=new At;function g(E,B,G,Y,D,j=0,$=0,Q=0){d.position.set(G,Y,D),d.rotation.set(j,$,Q),d.updateMatrix();let fe=E.index?E.toNonIndexed():E.clone();fe.applyMatrix4(d.matrix),m.has(B)||m.set(B,[]),m.get(B).push(fe)}function v(E,B,G,Y,D,j,$,Q=0,fe=0,le=0){g(new Ct(Y,D,j),$,E,B,G,Q,fe,le)}function p(E,B,G,Y,D,j,$,Q=9){let fe=new _n(1,Q,5);fe.scale(Y,D,j),g(fe,$,E,B,G)}function f(E,B,G,Y,D,j,$,Q=10,fe=0){g(new Vt(Y,D,j,Q),$,E,B,G,0,0,fe)}v(-2.8,-.185,0,9.3,.15,85,l.road),v(2.94,-.119,0,7.8,.22,85,l.walkway),v(-6.88,-.11,0,2.6,.16,85,l.walkway);for(let E=41;E>-43;E-=.62){let B=.075+s()*.12;v(-.95,-.064,E,.19,.19,.601,l.lintel,0,(s()-.5)*.045,0),p(-.85+s()*.17,.011,E,.14+s()*.11,B*.39,.27+s()*.24,l.snow),v(-5.57,-.055,E,.17,.16,.6,l.trim),s()>.28&&p(-5.64+s()*.04,.009,E,.19,B*.49,.35+s()*.26,l.snow),s()>.86&&p(-4+s()*3.2,-.105,E,.13+s()*.32,.025,.19+s()*.28,l.snow),s()>.32&&p(6.32-s()*.27,.015,E,.31+s()*.32,.07+s()*.034,.29+s()*.43,l.snow)}function _(E,B,G,Y,D,j,$){let Q=B-E*.042;v(Q,Y,G,.075,j+.18,D+.18,l.trim),v(Q-E*.043,Y,G,.012,j,D,u[$]);for(let fe of[-j*.5,j*.5])v(Q-E*.087,Y+fe,G,.096,.065,D+.12,l.wood);for(let fe of[-D*.5,0,D*.5])v(Q-E*.087,Y,G+fe,.096,j,.052,l.wood);v(Q-E*.093,Y+.09,G,.104,.045,D,l.wood),v(Q-E*.12,Y-j*.52,G,.29,.098,D+.24,l.lintel),p(Q-E*.17,Y-j*.459,G,.138,.027,D*.55,l.snow)}function y(E,B,G,Y,D){let j=E===1?6.75:-8.05,$=3.45+s()*1.4,Q=j+E*$*.5,fe=Y*.5;if(v(Q,fe,B,$,Y,G,l.brick[D%4]),t.userData.focusVolumes.push(new xn(new L(Q-$*.5,0,B-G*.5),new L(Q+$*.5,Y,B+G*.5))),v(Q,Y+.012,B,$+.17,.2,G+.22,l.lintel),D%4===0){let O=j-E*.28;for(let re of[-.26,.26]){let ce=B+G*re;v(O,2.38,ce,.42,2.8,.93,l.brick[(D+1)%4]),v(O-E*.17,3.8,ce,.75,.19,1.02,l.lintel),_(E,O-E*.2,ce,2.9,.55,.72,1)}}else if(D%4===1){let O=B-G*.25;v(j-E*.13,Y+.61,O,.55,1.27,G*.34,l.brick[2]),v(j+E*.31,Y+1.26,O,.97,.14,G*.43,l.roof,0,0,E*.14),_(E,j-E*.41,O,Y+.54,.5,.61,2)}else if(D%4===2)for(let O of[2.26,3.89])O<Y-.4&&v(j-E*.17,O,B,.44,.17,G*.95,l.trim);v(Q,.35,B,$+.11,.65,G+.1,l.trim);for(let O of[-1,1]){let re=.48*O,ce=.6,se=$*.25;v(Q+se*O,Y+ce,B,$*.63,.16,G+.48,l.roof,0,0,-re),v(Q+(se+.12)*O,Y+ce-.08,B,$*.63,.07,G+.52,l.snow,0,0,-re),v(Q+O*$*.47,Y+.12,B,.13,.1,G+.55,l.snow),v(Q+O*$*.22,Y+1.34,B+(s()-.5)*G*.44,.62,1.25,.68,l.brick[1])}for(let O=2.65;O<Y-.4;O+=1.76){v(Q,O-1,B,$+.09,.08,G+.12,l.lintel);for(let re of[-.31,0,.31])_(E,j,B+re*G,O,.6+s()*.16,.88+s()*.19,s()>.54?1:[0,2,3,4][Math.floor(s()*4)])}if(D%3===0){v(j-E*.08,1.02,B,.18,2.03,G*.84,l.wood);for(let O of[-1,1])_(E,j-E*.19,B+O*G*.22,.98,G*.31,1.22,O>0?1:4);v(j-E*.24,2.11,B,.41,.19,G*.92,l.trim),v(j-E*.29,2.29,B,.41,.08,G*.96,l.snow)}else{v(j-E*.052,1.02,B+.23,.11,1.9,.85,l.dark),v(j-E*.124,1.03,B+.23,.044,1.78,.74,l.wood),p(j-E*.165,.94,B+.48,.027,.039,.037,l.berry);for(let O of[-.31,.31])_(E,j,B+O*G,1.31,.59,.79,O>0?1:2)}for(let O of[-1,1]){v(j-E*.042,Y*.5,B+O*G*.489,.14,Y,.19,l.trim);for(let re=0;re<Math.floor(Y/.29);re++)v(j-E*.084,.2+re*.29,B+O*G*.445,.14,.12,.19+re%2*.08,l.lintel)}let le=B+G*.38;f(j-E*.13,Y*.44,le,.036,.034,Y*.87,l.metal,7);for(let O=0;O<5;O++){let re=.68+O*.84;if(re>=Y)break;v(j-E*.095,re,le,.15,.043,.09,l.metal)}for(let O=0;O<3;O++)v(j-E*(.21+O*.17),.042+(2-O)*.045,B+.2,.26,.07+(2-O)*.09,.92,l.lintel);for(let O=0;O<8;O++)p(j-E*(.29+s()*.26),.017,B+.5+s()*.68,.12+s()*.17,.018+s()*.04,.07+s()*.14,l.snow,6)}let x=[];for(let E of[-1,1])for(let B=0,G=40;B<19&&G>-38;B++){let Y=3.45+s()*2.2;if(E===1&&G>1.2&&G-Y<1.2){let D=G-1.2;D>.65&&y(E,G-D*.5,D,4.7,B),G=-6.46;continue}if(E===1&&G<=1.2&&G>-6.46){G=-6.46;continue}if(B===(E<0?8:9)||B===(E<0?5:12)){let D=B>8?2.45:3.05;x.push({s:E,z:G-D*.5,arch:E<0&&B===8}),G-=D}y(E,G-Y*.5,Y,3.8+s()*2.75,B+(E<0?1:0)),G-=Y+.1}let I=(E,B,G,Y,D,j)=>t.userData.alleyWalls.push(new xn(new L(E-Y/2,B-D/2,G-j/2),new L(E+Y/2,B+D/2,G+j/2)));for(let{s:E,z:B,arch:G}of x){let Y=E>0?6.75:-8.05;v(Y+E*3.2,-.16,B,6.65,.18,2.42,l.walkway),v(Y+E*6.2,-.16,B+.95,3.65,.18,4.35,l.walkway);for(let j of[-1,1])v(Y+E*3.44,1.73,B+j*1.27,6.98,3.49,.18,l.brick[2]),I(Y+E*3.44,1.73,B+j*1.27,6.98,3.49,.18),v(Y+E*5.3,1.22,B+j*1.17,3.11,2.43,.3,l.brick[1]);if(G){for(let j=0;j<17;j++){let $=j/16*Math.PI,Q=1.37;v(Y+E*.014,1.54+Math.sin($)*Q,B+Math.cos($)*Q,.45,.36,.25,l.brick[j%4],-$,0,0)}v(Y+E*.01,3.11,B,.55,.2,3.11,l.lintel)}let D=Y+E*7.28;v(D,1.6,B-1.05,.2,3.2,2.02,l.brick[2]),I(D,1.6,B-1.05,.2,3.2,2.02),v(D-E*.144,1.37,B-.95,.1,.95,.43,u[0]);for(let j=0;j<7;j++)p(Y+E*(j*.81+.25),-.015,B+(j%2?1:-1)*.92,.17,.025,.27,l.snow)}let A=document.createElement("canvas");A.width=A.height=128;let V=A.getContext("2d"),R=V.createRadialGradient(64,64,0,64,64,63);R.addColorStop(0,"rgba(255,215,132,.83)"),R.addColorStop(.19,"rgba(255,180,83,.44)"),R.addColorStop(.52,"rgba(255,159,61,.13)"),R.addColorStop(1,"rgba(255,139,51,0)"),V.fillStyle=R,V.fillRect(0,0,128,128);let b=new jt(A);b.colorSpace=_t;let M=r(E=>{let B=E.createRadialGradient(128,128,1,128,128,124);B.addColorStop(0,"rgba(239,149,55,.52)"),B.addColorStop(.45,"rgba(210,123,59,.20)"),B.addColorStop(1,"rgba(254,165,76,0)"),E.fillStyle=B,E.fillRect(0,0,256,256)}),U=new kn({map:M,transparent:!0,opacity:.73,depthWrite:!1,blending:Mi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function q(E,B,G){f(E,.095,B,.15,.23,.26,l.metal),f(E,.44,B,.1,.138,.56,l.metal),f(E,1.66,B,.045,.086,2.02,l.metal),f(E,2.66,B,.105,.055,.12,l.metal),f(E,2.82,B,.205,.135,.17,l.metal);let Y=new Rt({color:"#ffde9e",emissive:"#ffb357",emissiveIntensity:1.75,roughness:.6});f(E,3.07,B,.19,.12,.43,Y,4),f(E,3.34,B,.025,.23,.18,l.metal,4),p(E,3.47,B,.048,.095,.047,l.metal);for(let $ of[-1,1])for(let Q of[-1,1])v(E+$*.115,3.08,B+Q*.115,.027,.47,.027,l.metal,0,0,$*.14);let D=new Uo(new Wr({map:b,color:"#ffca81",transparent:!0,opacity:.63,depthWrite:!1,blending:Mi}));D.position.set(E,3.08,B),D.scale.setScalar(G?2.45:1.85),t.add(D);let j=new Ke(new bt(G?5.8:4.8,4.2),U);if(j.position.set(E-.5,.015,B),j.rotation.x=-Math.PI/2,t.add(j),G){let $=new ci("#ffbb78",18,6,2);$.position.set(E-.58,3.12,B+.47),t.add($)}if(G){let $=new ai(.24,.064,7,19);g($,l.spruce,E-.053,2.11,B+.095);for(let Q=0;Q<28;Q++){let fe=Q*2.399,le=.22+s()*.04;p(E+Math.cos(fe)*le-.033,2.11+Math.sin(fe)*le,B+.14,.033,.024,.027,Q%3?l.spruce:l.berry,6)}v(E-.046,1.955,B+.17,.17,.095,.055,l.berry,0,0,.36),v(E+.047,1.955,B+.17,.17,.095,.055,l.berry,0,0,-.36)}}for(let{s:E,z:B}of x)q((E<0?-8.05:6.75)+E*4.4,B+.54,!1);q(3.43,-.4,!0),q(5.95,9.3,!1),q(-6.55,20.2,!1),q(5.93,31.2,!1),q(-5.34,-10.65,!1),q(1.54,-20.4,!1),q(-5.25,-29.4,!1);for(let E=-7;E>-36;E-=9)for(let B=0;B<3;B++){let G=(B%2?5.84:-6.8)+(s()-.5)*.2,Y=.29+s()*.19,D=E+B*.51,j=.65+s()*.5;f(G,.22,D,.21,.17,.4,l.brick[1],8);for(let $=0;$<3;$++){let Q=.29-$*.065;g(new ri(Q,j*.62,8),$===2?l.frost:l.spruce,G,Y+.31+$*j*.23,D)}}let W=[-7.64,-5.62,-.91,6.58];for(let E=0;E<205;E++){let B=s()*64-32,G=W[E%4]+(s()-.5)*.37;p(G,.014,B,.13+s()*.21,.014+s()*.035,.085+s()*.36,l.snow,7)}for(let[E,B]of m){let G=us(B);if(G){let Y=new Ke(G,E);Y.receiveShadow=[l.road,l.walkway].includes(E),t.add(Y)}B.forEach(Y=>Y.dispose())}return t}var Ec=[[.470703,.97434],[.477783,.975073],[.512939,.958944],[.524658,.945748],[.539795,.912023],[.554443,.90176],[.567139,.887097],[.573242,.871701],[.578125,.845308],[.584717,.824047],[.61792,.835777],[.629639,.835777],[.639404,.829912],[.659424,.796188],[.673096,.78739],[.680908,.777126],[.692383,.748534],[.702393,.711144],[.707764,.702346],[.736084,.715543],[.751221,.714076],[.764404,.702346],[.795166,.71261],[.814697,.708211],[.829834,.690616],[.841309,.664956],[.844238,.648827],[.844238,.6239],[.842773,.61217],[.837891,.597507],[.842529,.583578],[.862061,.595308],[.876709,.596774],[.892334,.58651],[.905518,.570381],[.933838,.561584],[.949951,.543988],[.958008,.524194],[.961426,.505132],[.962402,.481672],[.960449,.459677],[.958252,.454545],[.953857,.454545],[.949951,.461877],[.945312,.447947],[.945312,.235337],[.942627,.231672],[.922607,.231672],[.914795,.225806],[.886963,.181818],[.865967,.168622],[.851318,.130499],[.830811,.108504],[.80249,.108504],[.787354,.118768],[.763916,.146628],[.759033,.131965],[.756592,.131965],[.751221,.148094],[.746582,.134164],[.746582,.118035],[.744141,.098974],[.738525,.08651],[.733154,.083578],[.725098,.093109],[.723633,.116569],[.726807,.1261],[.732666,.120235],[.737305,.134164],[.736328,.141496],[.725342,.170088],[.712158,.187683],[.700928,.195015],[.685303,.193548],[.680664,.176686],[.688477,.128299],[.688477,.107771],[.682373,.090909],[.669678,.082111],[.656494,.085044],[.642334,.102639],[.63916,.115103],[.63623,.157625],[.631104,.171554],[.616455,.152493],[.607422,.1239],[.608398,.119501],[.604492,.107771],[.605469,.104839],[.602783,.107038],[.596436,.08651],[.591553,.096774],[.588623,.087977],[.58667,.092375],[.583252,.087977],[.579346,.092375],[.574707,.078446],[.576172,.074047],[.576172,.06085],[.57251,.049853],[.570557,.052786],[.569092,.048387],[.564697,.058651],[.562256,.05132],[.552979,.076246],[.550537,.070381],[.543701,.082111],[.538574,.066716],[.54126,.046921],[.529053,.057185],[.518799,.021994],[.51123,.079912],[.506592,.093842],[.486572,.093842],[.481934,.079912],[.473877,.020528],[.464111,.055718],[.451904,.048387],[.455078,.066716],[.450439,.080645],[.44458,.070381],[.441162,.073314],[.438721,.065982],[.436768,.068915],[.43335,.058651],[.431885,.061584],[.427002,.049853],[.424072,.058651],[.419678,.048387],[.410645,.069648],[.413086,.079912],[.408447,.093842],[.401611,.083578],[.395752,.101173],[.388916,.08651],[.380127,.11437],[.376953,.116569],[.379395,.1239],[.376465,.132698],[.377441,.141496],[.372314,.156891],[.361084,.171554],[.356445,.157625],[.354004,.120968],[.350342,.104106],[.334229,.085044],[.318604,.083578],[.305908,.096774],[.302734,.115103],[.303223,.125367],[.313477,.179619],[.307861,.195015],[.299072,.195015],[.286377,.187683],[.272217,.168622],[.262207,.141496],[.26123,.137097],[.265869,.123167],[.27124,.1261],[.272949,.122434],[.273926,.103372],[.27124,.089443],[.261963,.085044],[.254395,.097507],[.251953,.11217],[.251465,.131232],[.246826,.145161],[.23999,.127566],[.232666,.146628],[.212646,.121701],[.193604,.108504],[.164795,.108504],[.151611,.120235],[.144287,.131965],[.129639,.170088],[.108154,.186217],[.084717,.22434],[.075928,.231672],[.055908,.231672],[.054688,.235337],[.055176,.449413],[.050537,.463343],[.046631,.456012],[.041748,.456012],[.039551,.461144],[.038086,.480205],[.038574,.497801],[.041992,.516862],[.052979,.542522],[.07251,.565982],[.102783,.577713],[.12085,.59824],[.128662,.602639],[.138428,.602639],[.155518,.589443],[.160156,.603372],[.154297,.622434],[.154297,.660557],[.1604,.686217],[.174561,.708211],[.185791,.714076],[.201904,.709677],[.220459,.714076],[.23999,.70088],[.253662,.714076],[.262451,.715543],[.281982,.703812],[.291504,.72654],[.298584,.756598],[.30835,.77566],[.320557,.791789],[.338623,.803519],[.356201,.834311],[.366455,.841642],[.382568,.844575],[.392822,.83871],[.403076,.819648],[.408691,.83651],[.411621,.854106],[.424805,.88783],[.431152,.915689],[.439209,.938416],[.452393,.960411]];function Bp(n,e=i=>i,{standalone:t=!1}={}){let i=new pt;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,n.add(i);let s=34145,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function o(K,S=1,F=1){let z=new _i().load(e(K));return z.colorSpace=_t,z.wrapS=z.wrapT=ii,z.repeat.set(S,F),z.anisotropy=4,z}let a=(K,S={})=>new Rt({color:K,roughness:.78,...S}),c=hs(e),l=c("legno",1.25,1.2),u=c("mattone",1.55,1.28),h=a("#b68f7f",{...u}),m=a("#633a39",{...l}),d=a("#728679",{...l}),g=a("#222333"),v=a("#cda26a",{metalness:.4,roughness:.43}),p=a("#bccddd",c("neve",1.75,1.75)),f=a("#b3aa9b",{...c("pietra",1.3,1.1),bumpScale:.029}),_=a("#264c48"),y=a("#9e3341"),x=a("#cda25b"),I=a("#f1d7ab"),A=a("#3c5371"),V=a("#ffce80",{emissive:"#ffb45c",emissiveIntensity:.85}),R=a("#472d27",{...l}),b=a("#294e3d"),M=a("#a5493c",{...l,roughness:.43,emissive:"#5c251d",emissiveIntensity:.31}),U=a("#823528",{...l}),q=a("#935a29",{...l,metalness:.21,roughness:.48}),W=a("#901c24",{side:Bt}),E=a("#ffce88",{emissive:"#ffc779",emissiveIntensity:1.75,side:Bt}),B=new Map,G=new At;function Y(K,S,F=0,z=0,Z=0,P=0,J=0,X=0){if(!S)throw new Error("Facciata senza materiale: "+K.type);G.position.set(F,z,Z),G.rotation.set(P,J,X),G.updateMatrix();let ee=K.index?K.toNonIndexed():K.clone();ee.applyMatrix4(G.matrix),B.has(S)||B.set(S,[]),B.get(S).push(ee)}let D=(K,S,F,z,Z,P,J,X=0,ee=0,he=0)=>Y(new Ct(z,Z,P),J,K,S,F,X,ee,he),j=(K,S,F,z,Z,P,J=10,X=0,ee=0)=>Y(new Vt(z*.87,z,Z,J),P,K,S,F,X,0,ee),$=(K,S,F,z,Z,P,J)=>{let X=new _n(1,10,7);X.scale(z,Z,P),Y(X,J,K,S,F)},Q=(K,S,F)=>Y(new os(new Vn(K.map(z=>new L(...z))),Math.max(7,K.length*3),S,6),F);if(t?(D(0,1.98,-2.16,7.2,3.98,4.32,U),D(0,.27,-2.15,7.25,.55,4.34,h),D(0,2.7,.025,7.22,.13,.16,_),D(0,3.89,.025,7.34,.16,.27,_)):(D(0,2.4,-1.23,7.56,4.81,2.46,h),D(0,2.64,.035,7.64,.2,.25,_),D(0,4.69,.035,7.78,.23,.39,f)),t||D(.51,5.02,-1.28,7.32,.42,2.66,g,.07,0,.032),!t)for(let K of[-2.9,2.65])D(K,5.27,-1.5,.68,.94,.71,h),D(K,5.79,-1.5,.79,.11,.8,f),D(K+.12,5.95,-1.51,.19,.28,.18,m);if(!t)for(let K of[-2.24,2.24]){let S=K<0;D(K,1.46,.06,2.91,2.04,.58,d),D(K,1.47,.365,2.69,1.78,.029,S?_:m),D(K,2.29,.5,2.88,.113,.47,v),D(K,.58,.52,2.92,.17,.48,d),S||D(K,1.4,.54,2.74,.092,.4,R),D(K,.61,.57,2.73,.091,.47,R);for(let F of[.7,.71])for(let z of[-1.34,1.34])D(K+z,1.48,F,.087,1.8,.032,d);if(D(K,2.34,.73,2.78,.094,.052,v),D(K,.63,.73,2.78,.087,.052,v),!S)for(let F of[.83,1.58])for(let z=0;z<5;z++){let Z=K-1.1+z*.52;(z+(F>1?1:0))%3===0?(D(Z,F+.1,.6,.25,.24,.21,z%2?y:_),D(Z,F+.1,.715,.034,.24,.017,x),D(Z,F+.1,.716,.254,.029,.016,x)):(z+(F>1?1:0))%3===1?(j(Z,F+.034,.6,.14,.08,A),$(Z,F+.18,.6,.09,.16,.069,I),$(Z+.01,F+.35,.62,.076,.087,.072,I),$(Z+.01,F+.41,.62,.1,.04,.082,y),$(Z-.11,F+.21,.58,.045,.089,.056,y),$(Z+.1,F+.21,.59,.041,.086,.055,y)):(D(Z,F+.052,.6,.34,.087,.17,y),j(Z-.1,F+.03,.715,.063,.029,g,13,Math.PI/2),j(Z+.11,F+.03,.715,.063,.029,g,13,Math.PI/2),j(Z+.06,F+.125,.6,.084,.33,_,13,0,Math.PI/2),j(Z+.137,F+.209,.6,.036,.105,x),D(Z-.098,F+.172,.6,.129,.15,.15,A))}for(let F of[2.41,.57])D(K,F,.7,2.94,.054,.44,p);for(let F=0;F<3;F++){let z=K-1.14+F*1.14;D(z,4.08,.046,.68,.83,.19,_),D(z,4.08,.15,.54,.7,.02,V),D(z,4.08,.17,.047,.72,.03,g),D(z,4.06,.17,.56,.052,.03,g),D(z,3.65,.18,.78,.07,.29,f)}D(K,.29,.46,2.9,.43,.2,_);for(let F of[-.91,0,.91])D(K+F,.291,.573,.8,.33,.052,m),D(K+F,.291,.606,.7,.26,.025,U);if(!S){for(let z of[1.15,1.74])D(K,z,.833,2.73,.025,.034,_);for(let z of[-.54,.54])D(K+z,1.47,.833,.024,1.79,.035,_);let F=a("#e8b26a",{transparent:!0,opacity:.08,metalness:.34,depthWrite:!1,roughness:.26});D(K,1.49,.847,2.67,1.7,.015,F)}}D(0,1.27,.2,1.42,2.52,.4,g),D(0,1.2,.377,1.214,2.34,.056,M);function fe(K,S,F,z){let Z=new qt;return Z.moveTo(-K,S),Z.lineTo(K,S),Z.lineTo(K,F),Z.quadraticCurveTo(0,F+z*2,-K,F),Z.closePath(),Z}Y(new oi(fe(.601,.14,2.12,.28),20),M,0,0,.423),Y(new oi(fe(.483,1.12,2.008,.24),20),V,0,0,.434);let le=[];for(let K of[-1,1])D(K*.681,1.28,.42,.125,2.46,.375,_),D(K*.61,1.3,.53,.035,2.36,.063,v),D(K*.325,.549,.459,.386,.74,.065,U),D(K*.325,.549,.496,.3,.64,.029,M),D(K*.159,1.626,.448,.038,1.01,.04,M),D(K*.533,.4,.581,.13,.28,.09,_);for(let K of[1.32,1.76,1.994])D(0,K,.452,.985,.034,.041,M);for(let K=0;K<=20;K++){let S=K/20,F=.615*(1-2*S);le.push([F,2.109+.294*(1-(F/.615)**2),.55])}Q(le,.053,M),Q(le.map(([K,S,F])=>[K*.99,S-.043,F+.031]),.013,v),$(.487,.96,.53,.052,.054,.041,v),$(.487,.963,.593,.033,.036,.034,v);for(let K=0;K<3;K++)D(0,.044+K*.052,.99-K*.137,1.53,.078,.28,f),D(0,.083+K*.052,.99-K*.137,1.58,.013,.283,p);if(!t){let S=1.25876953125,F=new qt;Ec.forEach(([P,J],X)=>{let ee=(P-.5)*3.78,he=(J-.5)*S;X?F.lineTo(ee,he):F.moveTo(ee,he)}),F.closePath();let z=new hn(F,{depth:.116,steps:1,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1});Y(z,q,0,3.1,.925);let Z=o("insegna-santa-hd.webp");Z.wrapS=Z.wrapT=Ci,Y(new bt(3.78,S),a("#fff8eb",{map:Z,emissiveMap:Z,emissive:"#ffe9cb",emissiveIntensity:.42,alphaTest:.16}),0,3.1,1.061);for(let P of[-1.12,1.12])D(P,3.14,.47,.19,.33,.86,g)}if(!t)for(let K of[-2.46,2.46]){D(K,2.59,.6,2.53,.055,.79,U,-.51),D(K,2.616,.597,2.53+.018,.025,.79,p,-.51);for(let z=0;z<10;z++){let Z=K+2.53*(z/9-.5);D(Z,2.605,.604,.019,.027,.79,m,-.51),$(Z,2.481,.931,.141,.064,.021,U),$(Z,2.507,.928,.093+.06*r(),.019+.019*r(),.042,p)}}let O=[],re=[],ce=new Ze,se=new L,Te=new L,Ce=new L;function Ne(K,S,F,z=.15){for(let P=0;P<21;P++){let J=2.399963*P+r(),X=(.3+r()*.8)*z,ee=(r()-.55)*z*.7;se.set(K+Math.cos(J)*X*.28,S+ee*.2,F+Math.sin(J)*X*.28),Te.set(K+Math.cos(J)*X,S+ee,F+Math.sin(J)*X),Ce.set(se.x+.014*Math.sin(J),se.y-.02,se.z-.014*Math.cos(J)),O.push(...se,...Te,...Ce),ce.setHSL(.229+r()*.077,.25+r()*.26,.16+r()*.16),re.push(ce.r,ce.g,ce.b,ce.r*.8,ce.g*.8,ce.b*.8,ce.r*.68,ce.g*.68,ce.b*.68)}}let je=[];function de(K,S,F,z=.026){$(K,S,F,z,z*1.14,z,V),je.push([K,S,F,z])}if(!t)for(let K of[-2.47,2.47])for(let S=0;S<30;S++){let F=K+(S/29-.5)*2.59,z=2.422-.08*Math.sin(S/29*Math.PI);Ne(F,z,.864+.04*r(),.134),S%3===0&&de(F,z-(S%2?.048:.015),.944),S%7===1&&$(F,z+.042,.857,.051,.03,.047,p)}for(let K of[-.708,.708])for(let S=0;S<16;S++){let F=.83+S*.09;Ne(K,F,.668,.092),S%4===0&&de(K,F,.773,.021)}for(let K=0;K<38;K++){let S=K/38*Math.PI*2,F=.299*Math.cos(S),z=1.71+.339*Math.sin(S);Ne(F,z,.527+.029*r(),.124),K%3===0&&$(F,z,.627,.027,.025,.023,y),K%7===0&&$(F,z+.045,.583,.049,.018,.042,p)}for(let K of[-1,1]){let S=new qt;S.moveTo(0,0),S.bezierCurveTo(K*.082,.075,K*.19,.09,K*.169,-.002),S.bezierCurveTo(K*.141,-.087,K*.055,-.046,0,0),S.closePath();let F=new qt;F.moveTo(0,0),F.lineTo(K*.11,-.198),F.lineTo(K*.138,-.171),F.lineTo(K*.187,-.215),F.lineTo(K*.068,.01),F.closePath(),Y(new hn(S,{depth:.027,bevelEnabled:!0,bevelSize:.007,bevelThickness:.007,bevelSegments:1}),W,0,1.82,.655),Y(new oi(F),W,0,1.817,.668)}$(0,1.82,.695,.051,.047,.034,W);let _e=new Et;_e.setAttribute("position",new st(O,3)),_e.setAttribute("color",new st(re,3)),_e.computeVertexNormals(),i.add(new Ke(_e,a("#ffffff",{vertexColors:!0,side:Bt})));let k=[];for(let K of[-.778,.778]){D(K,2.48,.57,.13,.24,.065,g),Q([[K,2.49,.62],[K,2.54,.706],[K,2.49,.81],[K,2.43,.83]],.014,g),j(K,2.42,.81,.185,.1,g,4,0,Math.PI*.015),$(K,2.478,.81,.083,.045,.086,p),j(K,2.448,.81,.13,.082,p,4);let z=new Ke(new Vt(.128,.087,.234,4,1,!0,Math.PI/4),E);z.position.set(K,2.11+.15,.81),t&&(z.userData.noShadow=!0),i.add(z),j(K,2.11+.024,.81,.112,.06,g,4),$(K,2.11-.025,.81,.038,.045,.036,g);for(let Z of[-1,1])for(let P of[-1,1])Q([[K+Z*.065,2.11+.039,.81+P*.067],[K+Z*.093,2.11+.271,.81+P*.093]],.01,g),Q([[K+Z*.066,2.11+.085,.81+P*.067],[K-Z*.092,2.11+.234,.81+P*.093]],.005,g);if(t)k.push(["porta "+(K<0?"sinistra":"destra"),[K,2.11+.15,.81],[0,0,1],!0]);else{let Z=new ci("#ffad65",2.1,3.05,1.8);Z.position.set(K,2.11+.15,1.01),i.add(Z)}je.push([K,2.11+.16,.81,t?.044:.076])}if(!t)for(let K of[-3.3,3.3]){j(K,.185,.89,.24,.33,f,13),j(K,.346,.89,.252,.035,m,13);for(let S=0;S<6;S++){let F=.397-S*.051,z=.51+S*.144;Y(new ri(F,.42,12),b,K,z,.91,0,S*.34),Y(new ri(F*.83,.192,12),p,K,z+.095,.908,0,S*.34+.19)}for(let S=0;S<12;S++){let F=S*2.39,z=.319-S*.019,Z=.57+S*.056,P=K+Math.sin(F)*z,J=.92+Math.cos(F)*z;S%3===0?$(P,Z,J,.032,.03,.033,y):de(P,Z,J,.019)}}let ze=new pt;ze.position.set(-2.24,1.49,t?1.043:.75),i.add(ze);let ye=new pt;ye.position.set(2.24,1.41,.816),i.add(ye);let ge=a("#33493c",{roughness:.92,emissive:"#233e35",emissiveIntensity:.75});if(t||D(-2.24,1.49,.719,2.67,1.74,.022,ge),t||D(-1.04,.008,1.13,.72,.061,.74,f),!t){let K=new ci("#ffc38a",10.7,7.3,1.84);K.position.set(-.45,2,1.34),i.add(K)}let Me=new kn({color:"#fff0af",transparent:!0,opacity:.38,depthWrite:!1,blending:Mi}),Xe=document.createElement("canvas");Xe.width=Xe.height=64;let Le=Xe.getContext("2d"),N=Le.createRadialGradient(32,32,1,32,32,31);N.addColorStop(0,"#fff5babb"),N.addColorStop(.24,"#edc4865a"),N.addColorStop(1,"#edc48600"),Le.fillStyle=N,Le.fillRect(0,0,64,64);let T=new jt(Xe);T.colorSpace=_t,Me.map=T;let ie=new tr().copy(new bt(1,1)),ue=[],ve=[],pe=[];for(let[K,S,F,z]of je)ue.push(K,S,F+.014),ve.push(z*7.9),pe.push(z>.06?.72:.51);ie.instanceCount=je.length,ie.setAttribute("lampOrigin",new Pn(new Float32Array(ue),3)),ie.setAttribute("lampScale",new Pn(new Float32Array(ve),1)),ie.setAttribute("lampAlpha",new Pn(new Float32Array(pe),1));let De=new Ke(ie,new Kt({uniforms:{tGlow:{value:T},color:{value:new Ze("#ffca77")}},vertexShader:`attribute vec3 lampOrigin;attribute float lampScale,lampAlpha;varying vec2 vUv;varying float vA;
    void main(){vUv=uv;vA=lampAlpha;vec4 p=modelViewMatrix*vec4(lampOrigin,1.);p.xy+=position.xy*lampScale;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform sampler2D tGlow;uniform vec3 color;varying vec2 vUv;varying float vA;
    void main(){float a=texture2D(tGlow,vUv).a;gl_FragColor=vec4(color,a*vA);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,blending:Mi}));De.frustumCulled=!1,i.add(De);let Re=new Ke(new bt(7.5,4.2),Me);Re.position.set(-.3,.018,2.02),Re.rotation.x=-Math.PI*.5,t||i.add(Re);let Fe=new pt;Fe.position.set(2.42,.876,.74),i.add(Fe);function et(K,S,F,z,Z){let P=new Ke(K,S);return P.position.set(F,z,Z),Fe.add(P),P}et(new Ct(.37,.067,.19),y,0,0,0),et(new Ct(.15,.16,.17),_,-.074,.095,0),et(new Ct(.079,.065,.016),I,-.069,.124,.091);let Se=et(new Vt(.062,.062,.27,12),x,.055,.077,0);Se.rotation.z=Math.PI*.5,et(new Vt(.029,.025,.085,10),g,.153,.159,0);let ke=[];for(let K of[-.11,.105]){let S=et(new Vt(.06,.06,.044,12),g,K,-.023,.102);S.rotation.x=Math.PI*.5,ke.push(S)}t&&(Fe.visible=!1);function Je(K){Fe.position.x=2.3+Math.sin(K*.00105)*.58;for(let S of ke)S.rotation.y=K*.018}for(let[K,S]of B){let F=us(S);if(F){let z=new Ke(F,K);z.receiveShadow=K.transparent!==!0,z.castShadow=[m,M,U,_,f,q,g].includes(K),i.add(z)}S.forEach(z=>z.dispose())}return{root:i,glass:ze,rightGlass:ye,animate:Je,porchFixtures:k,door:new L(0,1.43,.67),toy:new L(2.17,1.45,.78)}}function m_(n,e,t,i,s=4){let r=e*t,o=Math.min(s,r<=95e4?4:r<=22e5?2:0);if(o<2)return 0;try{let a=n.getInternalformatParameter(n.RENDERBUFFER,i,n.SAMPLES),c=n.getInternalformatParameter(n.RENDERBUFFER,n.DEPTH_COMPONENT24,n.SAMPLES);return[4,2].find(l=>l<=o&&a.includes(l)&&c.includes(l))??0}catch{return 0}}function Op(n,e,{quietHorizon:t=!1,edgeSmoothing:i=!0,sampleBudget:s=4,compact:r=!1}={}){let o=null,a=0,c=new Js,l=new er(-1,1,1,-1,0,1),u=new Kt({defines:r?{OPTICAL_TAPS:6,MIST_TAPS:4}:{OPTICAL_TAPS:9,MIST_TAPS:7},depthTest:!1,depthWrite:!1,uniforms:{radiance:{value:null},depthTex:{value:null},pixel:{value:new be},opticalPixel:{value:new be},focus:{value:6},near:{value:e.near},far:{value:e.far},intensity:{value:1},invProj:{value:new Mt},camWorld:{value:new Mt},fogAnchor:{value:new L},fogColor:{value:new Ze("#4c6177")},clock:{value:0},edgeAA:{value:0},quietHorizon:{value:t?1:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});c.add(new Ke(new bt(2,2),u));let h=new be;return{resize(m=1){n.getDrawingBufferSize(h);let d=Math.round(h.x),g=Math.round(h.y);if(!d||!g||(u.uniforms.opticalPixel.value.set(m/d,m/g),o&&o.width===d&&o.height===g))return;o&&o.dispose();let v=n.extensions.has("EXT_color_buffer_float"),p=n.getContext();a=i?m_(p,d,g,v?p.RGBA16F:p.RGBA8,s):0,u.uniforms.edgeAA.value=i&&a===0?1:0,o=new si(d,g,{type:v?Ui:Gn,samples:a,resolveDepthBuffer:!0,depthBuffer:!0,stencilBuffer:!1,minFilter:Mn,magFilter:Mn}),o.depthTexture=new $s(d,g,Di),u.uniforms.radiance.value=o.texture,u.uniforms.depthTex.value=o.depthTexture,u.uniforms.pixel.value.set(1/d,1/g)},draw(m,d,g=1,v,p=0){if(!o||g===0){n.render(m,e);return}u.uniforms.focus.value=d,u.uniforms.intensity.value=g,u.uniforms.invProj.value.copy(e.projectionMatrixInverse),u.uniforms.camWorld.value.copy(e.matrixWorld),v&&u.uniforms.fogAnchor.value.copy(v),u.uniforms.clock.value=p,n.setRenderTarget(o),n.render(m,e),n.setRenderTarget(null);let f={triangles:n.info.render.triangles,calls:n.info.render.calls,renderPixels:o.width*o.height,antialias:i?a?"MSAA "+a+"\xD7":"FXAA":"no"};return n.render(c,l),f}}}function Cc(n,e){let t=Math.min(1152/n,384/e);return[Math.max(1,Math.round(n*t)),Math.max(1,Math.round(e*t))]}function Rc(n,e,t,i,s,r){let o=l=>"bold "+l+'px Georgia, "Times New Roman", serif';n.font=o(s);let a=n.measureText(e).width||1,c=Math.min(s,Math.floor(s*r/a));return c!==s&&(n.font=o(Math.max(1,c))),n.fillText(e,t,i),c}var g_="#d9ad66";function dr(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.lineTo(e+i-r,t),n.quadraticCurveTo(e+i,t,e+i,t+r),n.lineTo(e+i,t+s-r),n.quadraticCurveTo(e+i,t+s,e+i-r,t+s),n.lineTo(e+r,t+s),n.quadraticCurveTo(e,t+s,e,t+s-r),n.lineTo(e,t+r),n.quadraticCurveTo(e,t,e+r,t),n.closePath()}function zp(n,e,t,i){n.save(),n.translate(e,t),n.beginPath(),n.moveTo(0,-i),n.lineTo(i*.18,-i*.22),n.lineTo(i*.7,0),n.lineTo(i*.18,i*.22),n.lineTo(0,i),n.lineTo(-i*.18,i*.22),n.lineTo(-i*.7,0),n.lineTo(-i*.18,-i*.22),n.closePath(),n.fillStyle=g_,n.fill(),n.restore()}function Pc(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i,s),n.strokeStyle="#a78049",n.lineWidth=1.5,n.beginPath(),n.moveTo(-2,3),n.quadraticCurveTo(13,-6,38,10),n.stroke();for(let r=0;r<5;r++){let o=r*6.4,a=r*1.35-2;for(let c of[-1,1])n.save(),n.translate(o,a),n.rotate(c*(.55+r*.055)),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(4,-5,9,-3),n.lineTo(15,-3),n.quadraticCurveTo(12,1,16,2),n.lineTo(13,5),n.quadraticCurveTo(9,8,0,0),n.fillStyle=(r+c)%2?"#4c7350":"#35583e",n.fill(),n.strokeStyle="#8c9b60",n.lineWidth=.48,n.beginPath(),n.moveTo(1,1),n.lineTo(13,3),n.stroke(),n.restore()}for(let[r,o,a]of[[5,1,4],[12,3,3.8],[8,7,3.7]])n.fillStyle="#ab3939",n.beginPath(),n.arc(r,o,a,0,2*Math.PI),n.fill(),n.fillStyle="#e99c76",n.beginPath(),n.arc(r-1,o-1,1.08,0,2*Math.PI),n.fill();n.restore()}function Oh(n,e,t){n.save(),n.scale(e/704,t/456),dr(n,12,9,680,438,20),n.lineWidth=4,n.strokeStyle="#694737",n.stroke(),dr(n,16,13,672,430,15),n.lineWidth=1.6,n.strokeStyle="#c3975c",n.stroke(),dr(n,22,18,660,420,12),n.lineWidth=.9,n.strokeStyle="#906943a8",n.stroke(),n.restore()}function kp(n,e,t){n.save(),dr(n,10,7,e-20,t-14,22),n.clip();let i=n.createRadialGradient(e*.5,t*.3,22,e*.5,t*.47,e*.68);i.addColorStop(0,"#274637"),i.addColorStop(.58,"#1c3229"),i.addColorStop(1,"#111f1b"),n.fillStyle=i,n.fillRect(0,0,e,t);let s=90319,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<1100;o++){let a=r()*e,c=r()*t;n.fillStyle=o%2?"rgba(234,216,169,.035)":"rgba(5,13,9,.092)",n.fillRect(a,c,1+r()*2,1+r()*10)}for(let o=1;o<13;o++){let a=17+(e-34)*o/13;n.fillStyle="rgba(6,23,17,.16)",n.fillRect(a,8,1,t-16),n.fillStyle="rgba(121,155,122,.048)",n.fillRect(a+1.5,8,1,t-16)}n.restore(),Oh(n,e,t),Pc(n,26,32,1,1),Pc(n,e-26,32,-1,1),Pc(n,26,t-31,1,-1),Pc(n,e-26,t-31,-1,-1);for(let o of[32,e-32])for(let a of[106,151,241,316,394])zp(n,o,a,3.8);n.strokeStyle="#d5ad706f",n.lineWidth=1.2;for(let o of[-1,1])n.beginPath(),n.moveTo(e/2+o*15,76),n.lineTo(e/2+o*208,76),n.stroke();zp(n,e/2,76,6.6),n.font="600 13px Georgia",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#e4c695",n.fillText("S A N T A  C L A U S  T O Y S",e/2,20)}function Vp(n,e){for(let t of[-1,1]){n.save(),n.translate(t===1?73:e-73,74),n.scale(t,1);for(let[i,s]of[[-.4,1],[-.12,.92],[.2,.84],[1.8,.7],[1.52,.68]]){n.save(),n.rotate(i),n.scale(s,s),n.strokeStyle="#286836",n.lineWidth=3,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(43,-11,123,3),n.stroke();for(let r=1;r<=16;r++){let o=r*7,a=-(8*Math.sin(r/16*Math.PI));for(let c of[-1,1])n.strokeStyle=r%3?"#237039":"#30613a",n.lineWidth=r%3?2.5:3.7,n.beginPath(),n.moveTo(o,a),n.quadraticCurveTo(o+7,a+c*9,o+16,a+c*(15-Math.abs(r-8)*.67)),n.stroke()}for(let[r,o,a]of[[48,-7,4.2],[58,1,3.8],[72,-4,4.2],[90,5,3.4]])n.fillStyle="#d11423",n.beginPath(),n.arc(r,o,a,0,7),n.fill();n.restore()}n.strokeStyle="#ed1824",n.lineWidth=5.5,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-3,-8,-25,-49,-8,-46),n.bezierCurveTo(12,-44,10,-22,0,0),n.bezierCurveTo(-31,-22,-55,-11,-49,2),n.bezierCurveTo(-43,19,-23,14,0,0),n.bezierCurveTo(31,-22,41,20,90,8),n.moveTo(0,0),n.bezierCurveTo(-18,37,6,47,-10,79),n.bezierCurveTo(-16,96,-18,108,-8,120),n.stroke(),n.restore()}}var Wn=n=>document.getElementById(n),bn=1584,Si=1110,Lc=2.45,kh=Lc*Si/bn,Dc="#f0d1a0",v_=new Set(["parent-back","parent-demo-action","parent-demo-day"]),Gp={"replay-story":1284,sound:1382,"parent-back":1480},Ic=new Set(["Viola","Roby"]),y_=[["Viola",320,467,392,220,"Viola"],["Roby",774,467,392,220,"Roby"],["actions",276,802,391,140,"Buone azioni"],["letter",792,802,545,140,"La mia letterina"],["gifts",1308,802,390,140,"Pacchi"],["start",431,1024,700,91,"Cartolina di Babbo Natale"],["adult",1034,1024,392,91,"Area Genitori"],["replay-story",1330,1024,88,88,""],["sound",1452,1024,88,88,""],["parent-back",1480,1018,88,88,""],["parent-demo-action",565,929,163,50,"+1 azione"],["parent-demo-day",1030,929,242,50,"Simula il 25/12"]];function Hp(n,e,t){let i=t/2,s=Math.max(0,(e-t)/2);return n.absarc(s,0,i,-Math.PI/2,Math.PI/2,!1),n.absarc(-s,0,i,Math.PI/2,Math.PI*1.5,!1),n.closePath(),n}function Wp(n,e,t=0){let i=Hp(new qt,n,e);return t>0&&i.holes.push(Hp(new Ks,n-t*2,e-t*2)),i}var zh=(n,e)=>[(n/bn-.5)*Lc,(.5-e/Si)*kh];function Xp(n,e,t){return new hn(n,{depth:e,bevelEnabled:!0,bevelSegments:5,bevelThickness:t,bevelSize:t,curveSegments:26,steps:1})}function qp(n,e){let t=new Rt({color:n,roughness:e,emissive:n,emissiveIntensity:.48});return t.customProgramCacheKey=()=>"register-enamel-surface-v1",t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 enamelUV; varying vec2 vEnamel;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEnamel=enamelUV;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vEnamel;`).replace("#include <color_fragment>",`#include <color_fragment>
    vec2 enamelPoint=(vEnamel-vec2(.51,.57))*vec2(1.38,1.08);
    float enamelGloss=1.-smoothstep(.06,.69,length(enamelPoint));
    diffuseColor.rgb=diffuseColor.rgb*(.85+.22*enamelGloss)+vec3(.037,.035,.025)*enamelGloss;`)},t}function x_(n,e,t){let i=n.attributes.position,s=new Float32Array(i.count*2);for(let r=0;r<i.count;r++)s[r*2]=i.getX(r)/e+.5,s[r*2+1]=i.getY(r)/t+.5;return n.setAttribute("enamelUV",new $t(s,2))}function Yp(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new jt(t);return i.colorSpace=_t,i.anisotropy=6,[t.getContext("2d"),i]}function Zp(n,e=.3){return new Rt({map:n,transparent:!0,depthWrite:!1,roughness:.8,emissiveMap:n,emissive:"#ffe4b2",emissiveIntensity:e})}function __(n,e,t,i){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.closePath(),n.fill()}function M_(n,e,t){if(n.lineWidth=28,n.lineCap="round",n.lineJoin="round",n.strokeStyle=Dc,n.fillStyle=Dc,e==="sound"){n.beginPath(),n.moveTo(202,313),n.lineTo(202,186),n.lineTo(322,158),n.lineTo(322,285),n.stroke();for(let[r,o]of[[177,314],[296,287]])n.beginPath(),n.ellipse(r,o,39,26,-.33,0,Math.PI*2),n.fill();t&&(n.strokeStyle="#c08367",n.lineWidth=14,n.beginPath(),n.moveTo(143,373),n.lineTo(367,143),n.stroke())}else e==="replay-story"?(n.beginPath(),n.arc(256,256,82,-Math.PI*.73,Math.PI*.96,!1),n.stroke(),n.beginPath(),n.moveTo(142,140),n.lineTo(145,243),n.lineTo(249,194),n.closePath(),n.fill()):e==="parent-back"?(n.beginPath(),n.moveTo(248,168),n.lineTo(162,168),n.lineTo(162,343),n.lineTo(248,343),n.stroke(),n.beginPath(),n.moveTo(216,256),n.lineTo(354,256),n.moveTo(302,208),n.lineTo(356,256),n.lineTo(302,305),n.stroke()):(n.beginPath(),n.moveTo(219,159),n.lineTo(346,254),n.lineTo(219,349),n.closePath(),n.fill())}function Jp(n,{demo:e=!1}={}){let t=new pt;t.name="Comandi della vetrina",t.position.set(-.023,.058,0),n.add(t);let i=qp("#32674c",.52),s=qp("#843344",.42),r=new Rt({color:"#ca9e66",metalness:.4,roughness:.52}),o=r.clone();o.color.set("#e5b983"),o.emissive.set("#ab5b28"),o.emissiveIntensity=.36;let[a,c]=Yp(bn,Si),l=new Ke(new bt(Lc,kh),Zp(c,.65));l.position.z=.036,l.userData.print=!0,t.add(l);let u=new Map,h=null,m=null,d=null;for(let[v,p,f,_,y,x]of y_){let I=_===y,A=new pt,V=new pt,[R,b]=zh(p,f),M=_*Lc/bn,U=y*kh/Si,q=Ic.has(v)?.022:.01;A.position.set(R,b,.045),t.add(A),A.add(V),V.position.z=.031;let W=new Ke(Xp(Wp(M,U,q),.029,.0037),r);W.position.z=.01,A.add(W);let E=M-q*1.95,B=U-q*1.95,G=new Ke(x_(Xp(Wp(E,B),.025,.003),E,B),i);G.userData.command=v,V.add(G);let Y=E*(I?.94:.99),D=B*(I?.94:.91),[j,$]=Yp(...I?[384,384]:Cc(Y,D)),Q=new Ke(new bt(Y,D),Zp($,.51));Q.position.z=.029,V.add(Q),u.set(v,{button:A,cap:V,top:G,frame:W,ink:j,map:$,w:_,h:y,title:x,circular:I,x:p,y:f})}function g(){let v=Wn("Viola")?.getAttribute("aria-pressed")==="true"?"Viola":Wn("Roby")?.getAttribute("aria-pressed")==="true"?"Roby":null,p=Math.min(10,Number(Wn("score")?.textContent)||0),f=Wn("count")?.textContent.trim()||"0",_=(Wn("next")?.textContent||"").trim()||(v?"Leggi la posta e porta la tua letterina":"Scegli Viola o Roby"),y=Wn("boardFace")?.dataset.santaNext,x=Wn("boardFace")?.dataset.panel==="parents",I=Wn("boardFace")?.dataset.simulation==="true",A=Wn("parent-demo-day")?.getAttribute("aria-pressed")==="true",V=Wn("sound")?.getAttribute("aria-pressed")==="true",R=!!Wn("letter")?.textContent.includes("spedita"),b=[x,I,A,v,p,f,_,V,R,y].join("|");if(d===b)return;d=b,h=v,a.clearRect(0,0,bn,Si),a.save(),dr(a,22,17,bn-44,Si-34,50),a.clip();let M=a.createRadialGradient(bn*.5,Si*.64,130,bn*.5,Si*.62,bn*.67);if(M.addColorStop(0,"#5a7063"),M.addColorStop(.52,"#3b5142"),M.addColorStop(1,"#243b2c"),a.fillStyle=M,a.fillRect(0,0,bn,Si),v){let q=v==="Viola"?320:774,W=467,E=a.createRadialGradient(q,W,34,q,W,318);E.addColorStop(0,"#ffc18157"),E.addColorStop(.53,"#e6b88431"),E.addColorStop(1,"#ffd39200"),a.fillStyle=E,a.fillRect(0,0,bn,Si)}a.restore(),Oh(a,bn,Si),Vp(a,bn),a.textAlign="center",a.textBaseline="middle",a.fillStyle=Dc,a.font='bold 54px "Cooper Black",Georgia,serif',a.fillText("SANTA CLAUS TOYS",bn/2,79),a.font='bold 139px "Cooper Black",Georgia,serif',a.fillText("La Posta della Vigilia",bn/2,213,1385),a.strokeStyle="#e6bf8e",a.lineWidth=5;{dr(a,1058,321,395,292,35),a.stroke(),a.font="italic 900 190px Georgia,serif",a.fillText(v?String(p):"\u2013",1255,434,336),a.font="bold 51px Georgia,serif",a.fillText("Buone Azioni",1255,554,342);let q=x&&I?A?"Simulazione \xB7 25 dicembre":"Simulazione \xB7 "+_:_,W=53;for(a.font="bold "+W+"px Georgia,serif";W>28&&a.measureText(q).width>720;)a.font="bold "+--W+"px Georgia,serif";a.fillText(q,bn/2,676);for(let[E,B]of[[213,410],[1174,1371]])a.beginPath(),a.moveTo(E,673),a.lineTo(B,673),a.stroke()}let U=x?[[191,432],[1157,1349]]:[[445,738],[846,1139]];for(let[q,W]of U)a.beginPath(),a.moveTo(q,927),a.lineTo(W,927),a.stroke();__(a,bn/2,927,25),c.needsUpdate=!0;for(let[q,W]of u){let E=Wn(q);if(W.button.visible=!v_.has(q)||x&&!!E&&!E.hidden,!W.button.visible)continue;if(Object.hasOwn(Gp,q)){let[D,j]=x?zh(Gp[q],1018):zh(W.x,W.y);W.button.position.x=D,W.button.position.y=j}W.top.material=q==="start"||q===h||q==="parent-demo-day"&&A?s:i,W.frame.material=q===y?o:r;let B=W.ink,G=B.canvas.width,Y=B.canvas.height;if(B.clearRect(0,0,G,Y),W.circular)B.save(),B.scale(G/512,Y/512),M_(B,q,q==="sound"&&!V),B.restore();else{let D=q==="gifts"?"Pacchi \u2022 "+(v?f:"\u2013"):q==="letter"&&R?"Lettera spedita":q==="parent-demo-day"&&A?"Prima di Natale":W.title;if(B.fillStyle=Dc,B.textAlign="center",B.textBaseline="middle",Rc(B,D,G/2,Y*.54,Math.round(Y*(Ic.has(q)?.49:.59)),G*(Ic.has(q)?.7:.87)),Ic.has(q))for(let j of[G*.111,G*.889]){let $=Y*.53,Q=Y*.049;B.fillStyle="#e5c494",B.beginPath(),B.arc(j,$,Q,0,Math.PI*2),B.fill(),B.strokeStyle="#9f794c",B.lineWidth=Q*.27,B.beginPath(),B.moveTo(j-Q*.43,$-Q*.68),B.lineTo(j+Q*.36,$+Q*.68),B.stroke()}}W.map.needsUpdate=!0}}return{group:t,refresh:g,setBrassReflection(v){v&&(r.color.set("#cc9e68"),r.metalness=.94,r.roughness=.29,r.roughnessMap??=Ac(),r.envMap=v,r.envMapIntensity=1.42,r.needsUpdate=!0,o.metalness=r.metalness,o.roughness=r.roughness,o.roughnessMap=r.roughnessMap,o.envMap=v,o.envMapIntensity=1.42,o.needsUpdate=!0)},brassIntensityForTest(v){r.envMapIntensity=v},press(v){m=u.has(v)?v:null},fire(v){let p=u.get(v);p?.button.visible&&(p.cap.position.z=.012,Wn(v)?.click())},tick(v){for(let[p,f]of u){let _=p===m?.009:.031;f.cap.position.z+=(_-f.cap.position.z)*Math.min(1,v*22)}},hits(){return[...u.values()].filter(v=>v.button.visible&&!Wn(v.top.userData.command)?.disabled).map(v=>v.top)},state(){return{visible:[...u].filter(([,v])=>v.button.visible).map(([v])=>v),pressed:m,selected:h,brass:!!r.envMap}}}}var oa=new L;function hi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;oa.copy(e),oa[i]=0,oa.normalize();let l=.5*o/(o+a),u=1-oa.angleTo(n)/c;return Math.sign(oa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var fr=class extends Ct{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,c=new L,l=new L(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,m=this.attributes.uv.array,d=u.length/6,g=new L,v=.5/s;for(let p=0,f=0;p<u.length;p+=3,f+=2)switch(a.fromArray(u,p),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[p+0]=l.x*Math.sign(a.x)+c.x*r,u[p+1]=l.y*Math.sign(a.y)+c.y*r,u[p+2]=l.z*Math.sign(a.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/d)){case 0:g.set(1,0,0),m[f+0]=hi(g,c,"z","y",r,i),m[f+1]=1-hi(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),m[f+0]=1-hi(g,c,"z","y",r,i),m[f+1]=1-hi(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),m[f+0]=1-hi(g,c,"x","z",r,e),m[f+1]=hi(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),m[f+0]=1-hi(g,c,"x","z",r,e),m[f+1]=1-hi(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),m[f+0]=1-hi(g,c,"x","y",r,e),m[f+1]=1-hi(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),m[f+0]=hi(g,c,"x","y",r,e),m[f+1]=1-hi(g,c,"y","x",r,t);break}}};var Fi=n=>document.getElementById(n);function $p(n,{demo:e=!1,christmas:t=!1}={}){if(t)return Jp(n,{demo:e});let i=new pt;i.name="Comandi della vetrina",n.add(i);let s=704,r=456,o=2.76,a=1.81,c={oak:"#5a3226",red:"#903c32",green:"#294036",cream:"#ffe7b0"},l=new Rt({color:t?"#c7934f":"#8a6743",metalness:.26,roughness:.65}),u=new Rt({color:t?"#304d3a":c.oak,metalness:.07,roughness:.67}),h=new Rt({color:t?"#6c2e28":"#bf8850",metalness:.1,roughness:.59}),m=new Rt({color:"#712a27",metalness:.1,roughness:.52}),d=document.createElement("canvas");d.width=s,d.height=r;let g=d.getContext("2d"),v=new jt(d);v.colorSpace=_t,v.anisotropy=4;let p=new Ke(new bt(o,a),new Rt({map:v,transparent:!0,alphaTest:.17,depthWrite:!0,roughness:.88,emissive:"#ffe4b2",emissiveMap:v,emissiveIntensity:.23}));p.position.z=.036,i.add(p),p.userData.print=!0;let f=new Map,_=null,y="",x=[["start",352,111,414,53,"Lettera di Babbo Natale"],["Viola",180,177,150,49,"Viola"],["Roby",353,177,150,49,"Roby"],["actions",161,290,182,50,"Buone azioni"],["letter",351,290,182,50,"La mia letterina"],["gifts",546,290,172,50,"Pacchi"],["sound",125,369,62,47,"\u266B"],["adult",260,369,180,47,"Area adulti"]],I=[["start",352,111,414,53,"Apri la lettera di Babbo Natale"],["Viola",180,177,142,47,"Viola"],["Roby",347,177,142,47,"Roby"],["actions",167,282,150,50,"Buone azioni"],["letter",351,282,174,50,"La mia letterina"],["gifts",533,282,145,50,"Pacchi"],["sound",128,372,59,39,"\u266B"],["adult",260,372,164,39,"Area adulti"]],A=(R,b)=>[(R/s-.5)*o,(.5-b/r)*a];for(let[R,b,M,U,q,W]of t?I:x){let E=new pt,[B,G]=A(b,M);E.position.set(B,G,.045),i.add(E);let Y=U*o/s,D=q*a/r,j=new Ke(new fr(Y+.026,D+.02,.05,2,.021),l);j.position.z=.011,E.add(j);let $=new pt;$.position.z=.063,E.add($);let Q=new Ke(new fr(Y,D,.07,2,.024),t&&R==="start"?m:u);Q.userData.command=R,$.add(Q);let fe=document.createElement("canvas"),le=Y*.947,O=D*.84;[fe.width,fe.height]=Cc(le,O);let re=fe.getContext("2d"),ce=new jt(fe);ce.colorSpace=_t,ce.anisotropy=4;let se=new Ke(new bt(le,O),new Rt({map:ce,transparent:!0,alphaTest:.13,emissiveMap:ce,emissive:"#fff1cc",emissiveIntensity:.3,roughness:.78}));se.position.z=.037,se.userData.command=R,$.add(se),f.set(R,{button:E,top:Q,front:se,cap:$,pc:re,map:ce,paper:fe,title:W})}function V(){let R=!!Fi("start"),b=!R,M=b?e:!Fi("profiles")?.hidden,U=b||Fi("Viola")?.getAttribute("aria-pressed")==="true",q=Fi("score")?.textContent.trim()||"0",W=Fi("count")?.textContent.trim()||"0",E=Fi("sound")?.getAttribute("aria-pressed")==="true",B=(Fi("next")?.textContent||"").trim(),G=[M,U,q,W,E,B,Fi("letter")?.textContent].join("~");if(G===y)return;y=G,g.clearRect(0,0,s,r),t&&kp(g,s,r),g.textAlign="center",g.textBaseline="middle",g.fillStyle=c.cream,g.font=t?"bold 49px Georgia":"bold 54px Georgia",g.fillText("La Posta della Vigilia",s/2,t?48:44,t?568:s),t||(g.strokeStyle="#e3bd7b8a",g.lineWidth=1.4,g.beginPath(),g.moveTo(80,76),g.lineTo(s-80,76),g.stroke()),t&&(g.strokeStyle="#c0995c64",g.lineWidth=1.3,g.beginPath(),g.moveTo(94,322),g.lineTo(s-94,322),g.stroke(),g.font="14px Georgia",g.fillStyle="#ddc28f",g.fillText("PER I GRANDI",s/2,338),g.fillStyle=c.cream),M?(g.font="bold 35px Georgia",g.textAlign="left",g.fillText(q,462,172),g.font="21px Georgia",g.fillText("buone azioni",462,209),g.textAlign="center",g.font="24px Georgia",g.fillText(B||"Leggi la posta e porta la tua letterina",s/2,231)):t?(g.font="italic 36px Georgia",g.fillText("Per Viola e Roby",s/2,139)):(g.font="italic 31px Georgia",g.fillText("Per Viola e Roby",s/2,205),g.font="22px Georgia",g.fillText("Prima tappa: apri la lettera di Babbo Natale.",s/2,250)),v.needsUpdate=!0;let Y=new Set(["Viola","Roby","actions","letter","gifts"]);for(let[D,j]of f){j.button.visible=!Y.has(D)||M,t&&D==="start"&&(j.button.position.y=A(352,M?111:205)[1]),(D==="Viola"||D==="Roby")&&(j.top.material=D==="Viola"&&U||D==="Roby"&&!U?h:u);let $=t&&D==="start"?M?"Lettera di Babbo Natale":j.title:D==="gifts"?"Pacchi \xB7 "+W:D==="letter"&&Fi("letter")?.textContent.includes("spedita")?"Lettera spedita":D==="sound"?E?"\u266B On":"\u266B Off":j.title,Q=j.paper.width,fe=j.paper.height;j.pc.clearRect(0,0,Q,fe),j.pc.textBaseline="middle",j.pc.textAlign="center",j.pc.fillStyle="#ffedbd",Rc(j.pc,$,Q/2,fe*.52,Math.round(fe*.58),Q*.89),j.map.needsUpdate=!0}}return{group:i,refresh:V,setBrassReflection(R){!t||!R||(l.color.set("#cc9e68"),l.metalness=.94,l.roughness=.29,l.roughnessMap??=Ac(),l.envMap=R,l.envMapIntensity=1.42,l.needsUpdate=!0)},brassIntensityForTest(R){l.envMapIntensity=R},press(R){_=f.has(R)?R:null},fire(R){let b=f.get(R);b?.button.visible&&(b.cap.position.z=.035,Fi(R)?.click())},tick(R){for(let[b,M]of f){let U=b===_?.028:.063;M.cap.position.z+=(U-M.cap.position.z)*Math.min(1,R*22)}},hits(){let R=[];for(let b of f.values())b.button.visible&&R.push(b.top,b.front);return R},state(){return{visible:[...f].filter(([,R])=>R.button.visible).map(([R])=>R),pressed:_,brass:!!l.envMap}}}}function Kp(n,{town:e,shop:t,mailbox:i,envelope:s,parcels:r,ui:o,isVisible:a,nestedShop:c=!1}){let l=new nr,u=new be,h=new ws,m=new Mt,d=new L,g=new L,v=new L,p=new L,f=new ni(new L(0,1,0),.096),_=[],y=[];i.traverse(Q=>{Q.isMesh&&Q.material?.transparent!==!0&&_.push(Q)});let x=Q=>Q.isMesh&&Q.material?.visible!==!1&&Q.material?.transparent!==!0;for(let Q of t.children)x(Q)&&y.push(Q);if(c){for(let Q of t.children)if(!(!Q.isGroup||Q===i))for(let fe of Q.children)fe!==o?.group&&x(fe)&&y.push(fe)}let I=t.getObjectByName("Tiro di Babbo Natale"),A=[];if(I){A.push(new xn(new L(-.84,.06,-1.7),new L(.84,1.78,1.4)));for(let Q=0;Q<4;Q++)for(let fe of[-1,1]){let le=fe*.72,O=2.92+Q*2.08;A.push(new xn(new L(le-.33,.09,O-.7),new L(le+.33,2.1,O+.96)))}}let V=I?I.matrixWorld.clone().invert():null,R=e.userData.focusVolumes||[],b=[];s.traverse(Q=>{Q.isMesh&&b.push(Q)}),r.traverse(Q=>{Q.isMesh&&b.push(Q)});let M=(Q,fe)=>(Q.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:fe}),U=new L(1/0,0,0),q=new Rn,W=new be,E=-1/0,B=0,G=!1,Y=!1,D=0,j=null;function $(Q,fe){u.set(Q,fe),l.setFromCamera(u,n),l.far=54;let le=l.intersectObjects([..._,...y,...o?.hits()||[]],!1).find(ce=>a(ce.object)),O=le?_.includes(le.object)?"cassetta":le.object.userData.command?"vetrina":"negozio":null,re=le?.distance??1/0;if(le&&p.copy(le.point),V){h.copy(l.ray).applyMatrix4(V);for(let ce of A){if(!h.intersectBox(ce,d))continue;g.copy(d).applyMatrix4(I.matrixWorld);let se=l.ray.origin.distanceTo(g);se>.8&&se<re&&(re=se,p.copy(g),O="slitta")}}h.copy(l.ray).applyMatrix4(m);for(let ce of R){if(!h.intersectBox(ce,d))continue;g.copy(d).applyMatrix4(e.matrixWorld);let se=l.ray.origin.distanceTo(g);se>.8&&se<re&&(re=se,p.copy(g),O="vicolo")}if((!O||O==="vicolo")&&l.ray.direction.y<-.31&&l.ray.intersectPlane(f,d)){let ce=l.ray.origin.distanceTo(d);ce>.8&&ce<re&&(re=ce,p.copy(d),O="selciato")}return O?(v.copy(p).applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:O}):null}return{cue(Q,fe,le,O){D=O+750,W.set(fe,le),E=-1/0},get(Q,fe,le){if(le){let se=le==="gift"&&r.visible,Te=se?r:s.visible?s:i;if(Te.getWorldPosition(d),d.project(n),d.z<1&&d.z>-1&&Math.abs(d.x)<.8&&Math.abs(d.y)<.78)return G=!0,M(Te,se?"regalo":s.visible?"busta":"cassetta")}G&&(E=-1/0,G=!1);let O=Q<D,re=Y&&!O;Y=O;let ce=U.distanceToSquared(n.position)>9e-4||q.angleTo(n.quaternion)>.0055||Math.abs(fe-B)>.013;if(!j||re||Q-E>138&&(ce||O)){E=Q,U.copy(n.position),q.copy(n.quaternion),B=fe,m.copy(e.matrixWorld).invert();let se=O?$(W.x,W.y):$(0,.028);(!se||se.kind==="selciato")&&(se=$(0,.24)??se),se||(t.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),se={distance:b_(-v.z,2.8,25),kind:"scorcio"}),j=se}return j}}}function b_(n,e,t){return Math.max(e,Math.min(t,n))}function Qp(n,e,t=!1){return Number.isFinite(n)&&n<(t?5.85:5.35)+(e?.72:0)}var jp=22;function Bi(n,e,t=!1,i,s=1){if(!n||n.dataset.visible===String(e)||(n.dataset.visible=String(e),!e)||(i?.(),t))return;let r=n.querySelector(".santa-dust");if(r){if(!r.firstChild)for(let o=0;o<jp;o++)r.append(document.createElement("i"));for(let[o,a]of Array.from(r.children).entries()){let c=o/(jp-1),l=(c-.5)*211*s,u=Math.sin(c*Math.PI)*(-31*s)+Math.sin(o*2.39)*15,h=(c-.5)*27+Math.sin(o*1.7)*10,m=.35+o*37%11*.082,d=.38+o*29%7*.09;a.getAnimations?.().forEach(g=>g.cancel()),a.animate?.([{opacity:0,transform:`translate(${l*.41}px, 9px) scale(.16)`},{offset:.24,opacity:d,transform:`translate(${l*.83}px, ${u*.54}px) scale(${m})`},{offset:.68,opacity:d*.71,transform:`translate(${l}px, ${u}px) scale(${m*.8})`},{opacity:0,transform:`translate(${l+h}px, ${u-15-o%5}px) scale(.17)`}],{delay:o*73%460,duration:1390+o*41%650,easing:"cubic-bezier(.15,.55,.31,1)"})}}}var pr=9.35;function aa(n=1.8,e=n<.92){let s=new L(-3.94732,1.31081,1.76755),r=Math.min(1,Math.max(0,(1.18-n)/.63)),o=2.36415*(e?1.13+.31*r:1),a=new L(Math.cos(-.85668),0,-Math.sin(-.85668)),c=new L(Math.sin(-.85668)*Math.cos(-.14192),Math.sin(-.14192),Math.cos(-.85668)*Math.cos(-.14192)).multiplyScalar(o).add(s);return e&&(s.addScaledVector(a,.13*r),s.y+=.15*r,c.addScaledVector(a,.13*r),c.y+=.15*r),{eye:c,target:s,focusAt:new L(-4.24,1.065,1.95)}}var Is=[[0,[14.2,1.51,13.24],[5,1.55,4.6],[11.43,1.32,8.9]],[3.95,[5.29,2.36,19.1],[2.65,2.58,1.28],[0,2.38,.8]],[5.42,[-5.07,2.55,15.55],[1.23,2.72,.88],[-1.25,2,.8]],[7.06,[-7.87,1.91,8.24],[-2.35,1.81,1.28],[-3.24,1.26,1.56]],[9.35,...Object.values(aa(2,!1)).map(n=>n.toArray())]],em=(n,e,t)=>{if(n<1||n>=Is.length-1)return 0;let i=Is[n-1],s=Is[n],r=Is[n+1],o=s[0]-i[0],a=r[0]-s[0],c=(s[e][t]-i[e][t])/o,l=(r[e][t]-s[e][t])/a;return c*l<=0?0:3*(a+o)/((2*a+o)/c+(a+2*o)/l)};function tm(n,e=1.8,t=e<.92){let i=Is.findIndex((y,x)=>x>0&&y[0]>=n)-1;i<0&&(i=n<=0?0:Is.length-2);let s=Is[i],r=Is[i+1],o=r[0]-s[0],a=Math.max(0,Math.min(1,(n-s[0])/o)),c=a*a,l=a*c,u=y=>new L(...s[y].map((x,I)=>(2*l-3*c+1)*x+(l-2*c+a)*o*em(i,y,I)+(-2*l+3*c)*r[y][I]+(l-c)*o*em(i+1,y,I))),h=u(1),m=u(2),d=u(3),g=Math.min(1,Math.max(0,(1.18-e)/.63)),v=Math.max(0,Math.min(1,(n-7.06)/(pr-7.06))),p=v*v*(3-2*v),f=1+.24*g;h.sub(m).multiplyScalar(f).add(m);let _=Math.max(0,1-n/3.95);if(g>0){let y=_*_*(3-2*_);m.x+=y*g*1.35,m.y+=.12*y*g}if(t){let y=aa(e,!0),x=aa(2,!1);h.addScaledVector(y.eye.sub(x.eye.clone().sub(x.target).multiplyScalar(f).add(x.target)),p),m.addScaledVector(y.target.sub(x.target),p)}return{eye:h,target:m,focusAt:d}}function nm(n,e,{kind:t,floor:i,front:s,boutique:r,mobile:o,aspect:a=1.8}){if(n.updateWorldMatrix(!0,!1),r){let l=e.worldToLocal(n.localToWorld(new L(.3317,i+.353,s+.109))),u=o?2.7*Math.max(1.05,.64/Math.max(.32,a)):2.7;return{target:l,yaw:-.85,pitch:.3284,distance:u}}let c=e.worldToLocal(n.localToWorld(new L(t==="gift"?-.23:-.09,i+.2,s+.45)));return c.y+=.13,{target:c,yaw:r?.13:.09,pitch:.32,distance:o?2.75:2.55}}function Vh(n){let e=Math.min(1,Math.max(0,n));return e*e*e*(10+e*(-15+6*e))}function im(n,e,t,i){return i?Math.min(t,1.25,Math.sqrt(105e4/(n*e))):Math.min(t,n<760?1.32:1.55)}var sm=["x","z","y"],rm=.002;function om(n,e){let t=n.matrixWorld.clone().invert(),i=t.clone().multiply(e.matrixWorld),s=(u,h)=>new xn(new L(...u),new L(...h)).applyMatrix4(i),r=e.userData.boutique,o=[...n.userData.focusVolumes,...n.userData.alleyWalls||[],r?s([-3.72,0,-4.47],[3.72,3.98,.02]):s([-3.78,0,-2.46],[3.78,4.81,0]),s([-3.7,.44,0],[-.77,2.52,.83]),s([.77,.44,0],[3.7,2.52,.83]),s([-.76,0,0],[.76,2.42,.67]),s([-3.73,2.42,.2],[-1.18,2.77,.96]),s([1.18,2.42,.2],[3.73,2.77,.96]),s([-1.65,2.48,.65],[1.68,3.72,1.065]),...r?Array.from({length:9},(u,h)=>{let m=-4.68+h*.567,d=m+.567;return s([-4.04,3.84,m],[4.04,5.98-.76*Math.abs((m+d)*.5+2.13)+.18,d])}):[s([-3.66,4.79,-2.61],[3.66,5.23,.06])]].map(u=>u.clone().expandByScalar(.2)),a=new L,c=new L,l=new L;return function(h,m,d){c.copy(m).applyMatrix4(t),a.copy(h||m).applyMatrix4(t),a.y=Math.max(.22,a.y),c.y=Math.max(.22,c.y),l.subVectors(c,a);let g=Math.abs(l.x)>=Math.abs(l.z)?sm:["z","x","y"];for(let v of g){let p=c[v];for(let f of o)sm.every(_=>_===v||a[_]>f.min[_]&&a[_]<f.max[_])&&(p>a[v]&&a[v]<=f.min[v]&&p>f.min[v]&&(p=f.min[v]-rm),p<a[v]&&a[v]>=f.max[v]&&p<f.max[v]&&(p=f.max[v]+rm));a[v]=p}return d.copy(a).applyMatrix4(n.matrixWorld)}}function am(n,e,t,i,{quality:s=18}={}){let r=new L(2.46,2.38,1.92),o=r.clone().multiplyScalar(.5),a=new L(.42,o.y,.12),c=new Kt({defines:{SMOKE_STEPS:s},uniforms:{eye:{value:new L},halfBox:{value:o},chimneyOffset:{value:a},time:{value:1.75}},transparent:!0,depthWrite:!1,depthTest:!0,side:Bt,forceSinglePass:!0,vertexShader:`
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
  `}),l=new Ke(new Ct(r.x,r.y,r.z),c);return l.name="Fumo volumetrico \xB7 comignolo",l.position.set(e+a.x,t+a.y,i+a.z),l.onBeforeRender=(u,h,m)=>{let d=c.uniforms.eye.value;m.getWorldPosition(d),l.worldToLocal(d),c.uniformsNeedUpdate=!0},n.add(l),{update(u){c.uniforms.time.value=u*.001},mesh:l}}var Uc=["#ffbd68","#ff554c","#65d8a1","#83bfff"];function lm(n,e,t,{mobile:i=!1}={}){let s=[],r=[],o=[];for(let[l,u,h,m=!1]of e){let d=l.startsWith("porta"),g=l.startsWith("retro"),v=new Jo("#ffc380",d?17:g?22:14,4.35,Math.PI*.365,.75,2);v.name="Lanterna \xB7 "+l,v.position.set(...u),v.target.position.set(u[0]+h[0]*.37,.37,u[2]+h[2]*.37),v.castShadow=!0;let p=v.shadow,f=i?384:512;p.mapSize.set(f,f),p.camera.near=.23,p.camera.far=4.35,p.bias=-18e-5,p.normalBias=.011,p.intensity=.93,p.autoUpdate=!1,p.needsUpdate=!0,n.add(v,v.target),s.push(v),m&&r.push(v)}let a=new Set,c=[[-2.65,3.8,.43],[0,3.8,.43],[2.65,3.8,.43],[-2.53,3.8,-4.65],[.15,3.8,-4.65],[2.54,3.8,-4.65],[-3.97,4.72,-1.7],[3.97,4.72,-1.7],[.17,4.78,.047]];for(let[l,u,h]of c){let m=null,d=.9;for(let y of t){if(a.has(y)||y[4]<0)continue;let x=Math.hypot(y[0]-l,y[1]-u,y[2]-h);x<d&&(m=y,d=x)}if(!m)continue;a.add(m);let[g,v,p,,f]=m,_=new ci(Uc[f],f===0?1:1.04,1.26,2);_.name="Riflesso di un lume della ghirlanda",_.position.set(g,v,p),n.add(_),o.push(_)}return{lanterns:s,accents:o,invalidateFlap(){for(let l of r)l.shadow.needsUpdate=!0}}}function cm({box:n,ball:e,line:t,cone:i,put:s,light:r,lantern:o,stock:a,rnd:c}){let{darkBrass:l,gold:u,fir:h,fir2:m,holly:d,white:g,canvas:v,lanternGlass:p,red:f,green:_}=a,y=new qt;y.moveTo(0,0),y.lineTo(.035,.025),y.lineTo(.04,.05),y.lineTo(.066,.065),y.lineTo(.069,.089),y.lineTo(.098,.112),y.lineTo(.074,.115),y.lineTo(.071,.138),y.lineTo(.041,.125),y.lineTo(.029,.143),y.lineTo(.011,.117),y.lineTo(-.015,.116),y.lineTo(-.008,.078),y.lineTo(-.03,.07),y.lineTo(-.013,.044),y.closePath();function x(A,V,R,b=1){for(let M=0;M<3;M++){let U=(M-1)*1.05,q=M===1?m:h,W=new hn(y,{depth:.006,bevelEnabled:!1});W.scale(b,b,b),s(W,q,A+(M-1)*.025*b,V,R,0,0,U)}for(let[M,U]of[[-.025,0],[.025,-.006],[.003,.036]])e(A+M*b,V+U*b,R+.029*b,.022*b,.021*b,.021*b,d,6)}function I(A,V,R,b=1,M=0){for(let U of[-1,1]){let q=new qt;q.moveTo(0,0),q.bezierCurveTo(U*.056,.015,U*.174,.1,U*.199,.054),q.bezierCurveTo(U*.231,0,U*.193,-.061,U*.151,-.047),q.bezierCurveTo(U*.103,-.041,U*.039,-.013,0,0),q.closePath();let W=new hn(q,{depth:.016,bevelEnabled:!0,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:6});W.scale(b,b,b),s(W,v,A,V,R,0,M,U*-.14);let E=new qt;E.moveTo(0,0),E.lineTo(U*.032,-.114),E.lineTo(U*.086,-.202),E.lineTo(U*.105,-.161),E.lineTo(U*.15,-.164),E.quadraticCurveTo(U*.105,-.068,U*.072,.012),E.closePath();let B=new hn(E,{depth:.008,bevelEnabled:!1,curveSegments:5});B.scale(b,b,b),s(B,f,A,V-.007*b,R-.01*b,0,M,U*.16)}e(A,V,R+.018*b,.046*b,.039*b,.036*b,d,7)}I(0,4.85,.163,.96),x(-.99,4.658,.105,.76),x(.99,4.658,.105,.76);for(let A of[-1,1]){let V=A*3.48;A>0&&(I(V,.39,1.158,.62,A*.11),x(3.7,.57,1.05,.72),x(3.32,.53,1.15,.59)),x(A*3.41,2.38,1.015,.72),x(A*1.3,2.39,.988,.71);for(let U=0;U<5;U++){let q=A*(2.92+U*.14),W=3.78-Math.abs(Math.sin(U*.52))*.083;U===2&&I(q,W-.019,.558,.53),(U===0||U===4)&&x(q,W,.533,.65)}for(let[U,q]of[[4.13,.36],[4.13,-4.6],[5.91,-2.14]]){let W=A*(U>5?3.94:3.74);s(new Vt(.098,.114,.066,8),l,W,U,q),e(W,U+.066,q,.079,.062,.079,u,7),i(W,U+.15,q,.061,.118,u),e(W,U+.208,q,.023,.024,.023,u,6)}n(A*.78,2.46,.651,.121,.205,.048,l),e(A*.78,2.531,.681,.019,.019,.012,u,6),t([[A*.78,2.533,.676],[A*.78,2.585,.755],[A*.78,2.56,.822],[A*.78,2.493,.825]],l,.016);let R=A*3.87,b=1.98,M=.861;n(A*3.66,b+.278,.53,.141,.182,.056,l),t([[A*3.64,b+.31,.55],[A*3.7,b+.44,.64],[A*3.84,b+.397,.83],[R,b+.278,M]],l,.019),t([[A*3.66,b+.225,.58],[A*3.73,b+.26,.73],[A*3.82,b+.298,.833]],l,.013),i(R,b+.177,M,.137,.085,l),e(R,b+.219,M,.065,.028,.068,g,6),s(new Vt(.103,.07,.193,4,1,!1,Math.PI*.25),p,R,b+.041,M),s(new Vt(.077,.09,.053,4,1,!1,Math.PI*.25),l,R,b-.073,M),e(R,b-.106,M,.028,.035,.028,u,6);for(let U of[-1,1])for(let q of[-1,1])t([[R+U*.056,b-.054,M+q*.056],[R+U*.074,b+.128,M+q*.074]],l,.009);o("angolo "+(A<0?"sinistro":"destro"),[R,b+.041,M],[0,0,1])}x(-.485,2.273,.652,.53),x(.485,2.273,.652,.53);for(let A=0;A<9;A++){let V=.19+A*.109,R=2.103+.042*Math.sin(A/8*Math.PI);e(V,R,-4.62-c()*.021,.082,.043,.058,A%2?h:m,6),A%3===0&&r(V+.028,R+.007,-4.684,.018)}n(.52,1.96,-4.571,.22,.076,.019,_)}var la=["#985342","#9b5745","#a35545","#a5604a","#914c3b","#ae6350"];function um(n,e){let t=new pt;t.name="Bottega isolata",t.rotation.y=-Math.PI*.25,t.userData.focusVolumes=[],t.userData.alleyWalls=[],n.add(t),n.background=new Ze("#142232"),n.fog=new Zs("#27394d",.041);let i=new pt;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,t.add(i);let s=hs(e),r=s("neve",16,16),o=new Ke(new bt(200,200),new Rt({color:"#a9bdd3",...r}));o.rotation.x=-Math.PI*.5,o.position.set(0,-.055,0),o.receiveShadow=!0,i.add(o);let a=new pt;a.position.set(0,0,1.08),i.add(a);let c=new qt;for(let f=0;f<78;f++){let _=f/78*Math.PI*2,y=1+.031*Math.sin(f*.9)+.023*Math.sin(f*.31),x=Math.cos(_)*5.35*y,I=Math.sin(_)*3.15*y;f?c.lineTo(x,I):c.moveTo(x,I)}c.closePath();let l=new oi(c),u=l.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,u.getX(f)/10+.5,u.getY(f)/7+.5);let h=new Ke(l,new Rt({color:"#756e68",...s("pietra",3.3,3.8),metalness:.03}));h.position.y=-.018,h.rotation.x=-Math.PI*.5,h.receiveShadow=!0,a.add(h);let m=431,d=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,g=new Rt({color:"#bdcde0",...s("neve",1.8,1.8)}),v=new xi(new _n(1,10,6),g,124),p=new At;for(let f=0;f<v.count;f++){let _=f/124*6.283+(d()-.5)*.045,y=.96+d()*.12;p.position.set(Math.cos(_)*5.35*y,-.028,Math.sin(_)*3.15*y),p.rotation.set(0,_-.5,0),p.scale.set(.28+d()*.39,.014+d()*.035,.21+d()*.34),p.updateMatrix(),v.setMatrixAt(f,p.matrix)}return v.receiveShadow=!0,a.add(v),t}function hm(n,e){let t=n.root;t.userData.boutique=!0;let i=62879,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(S,F=1,z=1)=>{let Z=new _i().load(e(S));return Z.colorSpace=_t,Z.anisotropy=4,(F!==1||z!==1)&&(Z.wrapS=Z.wrapT=ii,Z.repeat.set(F,z)),Z},o=hs(e),a=o("legno",1.25,1.1),c=(S,F={})=>new Rt({color:S,roughness:.77,...F}),l={plank:la.map(S=>c(S,{...a,emissive:"#713126",emissiveIntensity:.2})),dark:c("#684334",{...a}),red:c("#a94e37",{...a,emissive:"#52251d",emissiveIntensity:.17}),green:c("#527064",{map:r("legno.webp",1.7,1.7)}),gold:c("#c99653",{metalness:.29,roughness:.42}),stone:c("#a19689",{...o("pietra",1.3,1.2),bumpScale:.031}),mortar:c("#574c4a"),slate:c("#626071",{...o("ardesia",3.1,2.4)}),white:c("#d4dfef",{...o("neve",3.5,3.8)}),shadeSnow:c("#bccddd",o("neve",1.7,1.4)),fir:c("#374a35",{roughness:.93}),fir2:c("#526148",{roughness:.91}),holly:c("#9e2924",{roughness:.66}),lanternGlass:c("#ffce8b",{emissive:"#ffac55",emissiveIntensity:1.54,roughness:.52}),darkBrass:c("#493b37",{metalness:.31,roughness:.61}),canvas:c("#9a2c30",{roughness:.93,...a}),pane:c("#ffc078",{emissive:"#ffa43d",emissiveIntensity:1.04,roughness:.52})},u=new as("#ffddc3",.37);u.position.set(6.7,7.8,10.3),u.target.position.set(0,3.2,-1.2),t.add(u,u.target);let h=new as("#a9c5ed",.64);h.position.set(-5.3,9,-7.2),h.target.position.set(0,2.1,-2),t.add(h,h.target);let m=new $o("#d4c7c9",.14);t.add(m);let d=new Map,g=new At;function v(S,F,z=0,Z=0,P=0,J=0,X=0,ee=0){let he=S.index?S.toNonIndexed():S;g.position.set(z,Z,P),g.rotation.set(J,X,ee),g.updateMatrix(),he.applyMatrix4(g.matrix),d.has(F)||d.set(F,[]),d.get(F).push(he)}let p=(S,F,z,Z,P,J,X,ee=0,he=0,Ae=0)=>v(new Ct(Z,P,J),X,S,F,z,ee,he,Ae),f=(S,F,z,Z,P,J,X,ee=8)=>v(new _n(1,ee,5).scale(Z,P,J),X,S,F,z),_=(S,F,z,Z,P,J,X=0)=>v(new ri(Z,P,9),J,S,F,z,0,0,X),y=(S,F,z=.026)=>v(new os(new Vn(S.map(Z=>new L(...Z))),Math.max(4,S.length*2),z,5,!1),F);function x(S){let F=S[0].length,z=[],Z=[],P=[];for(let X=0;X<S.length;X++)for(let ee=0;ee<F;ee++)if(z.push(...S[X][ee]),Z.push(ee/(F-1),1-X/(S.length-1)),ee&&X){let he=X*F+ee;P.push(he-F-1,he-1,he,he-F-1,he,he-F)}let J=new Et;return J.setAttribute("position",new st(z,3)),J.setAttribute("uv",new st(Z,2)),J.setIndex(P),J.computeVertexNormals(),J}for(let S of[-1,1]){for(let F=0;F<25;F++){let z=-.08-F*.168;p(S*3.607,2.05,z,.034,3.23,.155,l.plank[Math.floor(s()*la.length)])}for(let F of[-.08,-1.3,-3.35,-4.2])p(S*3.654,2.14,F,.11,3.69,.122,l.green);for(let F of[.57,2.88,3.84])p(S*3.658,F,-2.1,.14,.12,4.31,l.green);for(let F=0;F<3;F++)for(let z=0;z<13;z++){let Z=-.18-z*.322+(F%2?.06:0),P=.095+F*.165;p(S*3.637+s()*.02*S,P,Z,.105,.13+s()*.034,.219+s()*.046,l.stone,0,.03*(s()-.5),0)}}for(let S of[-1,1])for(let F=0;F<16;F++){let z=.81+F*.17;p(S*z,2.85,.024,.153,2.05,.043,l.plank[F%la.length])}for(let S=0;S<44;S++)p(-3.52+S*.163,2.02,-4.341,.152,3.28,.034,l.plank[Math.floor(s()*la.length)]);for(let S of[.59,2.77,3.86])p(0,S,-4.38,7.23,.11,.15,l.green);for(let S of[-3.52,3.52])p(S,2.08,-4.37,.13,3.7,.127,l.green);for(let S=0;S<3;S++)for(let F=0;F<22;F++)p(-3.5+F*.323+S%2*.058,.1+S*.159,-4.368,.236+s()*.044,.119+s()*.037,.103,l.stone,0,.1*(s()-.5),0);let I=l.white.clone();I.side=Bt;let A=l.slate.clone();A.side=Bt;function V(S){let F=[],z=[];for(let P=0;P<=18;P++){let J=P/18,X=5.81-1.91*Math.pow(J,.94),ee=-2.13+S*2.5*J,he=[],Ae=[];for(let $e=0;$e<=36;$e++){let rt=$e/36,vt=(rt-.5)*8.06,ht=.048*Math.sin(rt*19+J*5)+.028*Math.cos(rt*46+J*8);he.push([vt,X+.042*Math.cos(rt*6)+ht*.31,ee]);let Gt=.08*Math.sin(rt*20)+.053*Math.cos(rt*51),ct=.055+.026*Math.sin(rt*26+J*17)+.019*Math.cos(rt*53+J*31)+.03*(1-J);Ae.push([vt*.994,X+ct+.05+ht,ee+S*(J>.79?Gt*Math.pow(J,4):0)])}F.push(he),z.push(Ae)}v(x(F),A),v(x(z),I);for(let P=0;P<140;P++){let J=(s()-.5)*7.87,X=.05+s()*.94,ee=-2.13+S*(2.49*X),he=5.81-1.91*Math.pow(X,.94);Math.sin(J*5.6+X*13)+Math.sin(J*12.7-X*18)>1.02?p(J,he+.067,ee,.18+s()*.23,.026,.13+s()*.15,l.slate,S*.65,0,(s()-.5)*.1):P%3===0&&f(J,he+.09,ee,.15+s()*.13,.033+s()*.037,.1+s()*.15,l.white)}for(let P=0;P<51;P++){let J=-3.94+P*.158,X=-2.13+S*(2.52+.044*Math.sin(P*.74));f(J,3.94+s()*.066,X,.105+s()*.12,.07+s()*.07,.18+s()*.047,l.white,6)}p(0,3.875,-2.13+S*2.43,8.05,.155,.14,l.green)}V(1),V(-1),y([[-3.97,5.91,-2.13],[0,5.94,-2.13],[3.97,5.91,-2.13]],l.white,.092);function R(S,F,z,Z=.09){let P=new qt;S.forEach(([X,ee],he)=>he?P.lineTo(X,ee):P.moveTo(X,ee)),P.closePath();let J=new hn(P,{depth:Z,bevelEnabled:!1});v(J,F,0,0,z)}for(let S of[-1,1]){let Z=x([[[S*3.65,3.88,.33],[S*3.65,5.8,-2.13],[S*3.65,3.88,-4.61]],[[S*3.65,3.88,.33],[S*3.65,3.88,-2.13],[S*3.65,3.88,-4.61]]]),P=l.red.clone();P.side=Bt,v(Z,P);for(let J=0;J<22;J++){let X=.2-J*.211,ee=5.71-.75*Math.abs(X+2.13),he=3.9;ee>he&&p(S*3.667,(ee+he)*.5,X,.04,ee-he,.184,l.plank[J%6])}for(let J of[-1,1]){let X=J===1?.36:-4.65;y([[S*3.88,3.91,X],[S*3.9,5.86,-2.13]],l.green,.091),y([[S*3.9,4.01,X],[S*3.93,5.96,-2.13]],l.white,.095)}}let b=l.red.clone();b.side=Bt;let M=c("#ffe2bc",{map:r("bottega/abbaino.webp"),emissiveMap:r("bottega/abbaino.webp"),emissive:"#ffd69c",emissiveIntensity:.43});function U(S,F,z=!1){let Z=F?1:-1,P=F?-.34:-3.86,J=z?1.31:.65,X=z?6.24:5.82,ee=F?3.96:4.08,he=X-(z?.47:.58),Ae=(ct,He,tt)=>[S+ct,He,P+Z*tt];R([[S-J,ee],[S+J,ee],[S+J,he],[S,X],[S-J,he]],l.red,F?P-.14:P-.06,.23);let $e=F?-.77:.71,rt=P+Z*.148,vt=P-Z*(Math.abs($e)+.065),ht=ct=>X-.53*Math.pow(Math.abs(ct)/(J+.15),1.06)+(z?.125*Math.sin(Math.abs(ct)/(J+.15)*Math.PI):0);for(let ct of[-1,1]){let He=S+ct*(J-.045),tt=ht(ct*(J-.045))-.018,Ve=F?ee-.066:ee-.08,Pe=new Et;Pe.setAttribute("position",new st([He,Ve,rt,He,tt,rt,He,tt-.36,vt,He,Ve,vt],3)),Pe.setAttribute("uv",new st([0,0,0,1,1,1,1,0],2)),Pe.setIndex([0,1,2,0,2,3]),Pe.computeVertexNormals(),v(Pe,b);for(let ot=0;ot<7;ot++){let It=ot/6,yt=rt+(vt-rt)*It,zt=tt-.36*It;p(He+ct*.011,(Ve+zt)*.5,yt,.04,zt-Ve,.132,l.plank[(ot+3)%la.length])}y([[He,tt,rt],[He,tt-.36,vt]],l.green,.034),p(He+ct*.009,(Ve+tt)*.5,rt,.074,tt-Ve,.1,l.green)}R([[S-J+.035,ee-.052],[S+J-.035,ee-.052],[S+J-.035,he-.37],[S,X-.39],[S-J+.035,he-.37]],l.red,vt-.035,.076),p(S,ee-.06,(rt+vt)*.5,2*J-.06,.11,Math.abs(rt-vt)+.031,l.dark);for(let ct=0;ct<Math.ceil(J*13);ct++){let He=-J+.06+ct*.146;if(He>J-.015)continue;let tt=he+(X-he)*(1-Math.abs(He)/J);tt>ee&&p(S+He,(tt+ee)/2,P+Z*.104,.139,tt-ee,.038,l.plank[ct%6])}for(let ct of[-1,1]){let He=[],tt=[];for(let Pe=0;Pe<=7;Pe++){let ot=Pe/7,It=[],yt=[];for(let zt=0;zt<=14;zt++){let kt=zt/14,Jt=ct*kt*(J+.15),Un=X-.53*Math.pow(kt,1.06)+(z?.125*Math.sin(kt*Math.PI):0)-.36*ot,wi=P+Z*(.22-ot*(Math.abs($e)+.28));It.push([S+Jt,Un,wi]),yt.push([S+Jt,Un+.087+.022*Math.sin(kt*41+ot*15),wi])}He.push(It),tt.push(yt)}v(x(He),A),v(x(tt),I);let Ve=Array.from({length:9},(Pe,ot)=>{let It=ot/8;return Ae(ct*It*(J+.15),X-.53*Math.pow(It,1.06)+(z?.125*Math.sin(It*Math.PI):0),.237)});y(Ve,l.green,.075),y(Ve.map(([Pe,ot,It])=>[Pe,ot+.071,It+Z*.019]),l.white,.06)}let Gt=P+Z*.117;if(!z){let ct=4.78+(F?.17:0),He=new Ke(new bt(.71,.81),M);He.position.set(S,ct,Gt+Z*.075),He.rotation.y=F?0:Math.PI,t.add(He),p(S,ct,Gt,.88,.95,.077,l.green),p(S,ct-.477,Gt+Z*.065,1.03,.092,.28,l.green),p(S,ct-.422,Gt+Z*.065,1.05,.048,.29,l.white);for(let tt of[-.39,0,.39])p(S+tt,ct,Gt+Z*.128,.038,.86,.06,l.red);for(let tt of[-.33,-.095,.148,.36])p(S,ct+tt,Gt+Z*.13,.775,.034,.06,l.red)}_(S,X+.16,P,.079,.173,l.gold),f(S,X+.082,P,.105,.05,.083,l.gold)}U(-2.39,!0),U(0,!0,!0),U(2.39,!0),U(-1.64,!1),U(1.48,!1);let q=2.16,W=-3.37;p(q,5.74,W,.65,1.94,.72,l.mortar);for(let S=0;S<10;S++)for(let F=0;F<3;F++){let z=4.88+S*.175,Z=q+(F-1)*.198+S%2*.028,P=W+(F-1)*.215;for(let J of[-1,1])p(Z,z,W+J*.368,.179,.137,.072,l.stone,0,0,(s()-.5)*.06),p(q+J*.331,z,P,.078,.139,.186,l.stone,0,(s()-.5)*.07,0)}p(q,6.65,W,.81,.157,.875,l.stone),p(q,6.76,W,.83,.079,.89,l.white),v(new Vt(.206,.24,.25,15),l.red,q,6.93,W),v(new ai(.205,.063,7,18),l.red,q,7.067,W,Math.PI*.5);let E=[r("bottega/vetrina-sinistra.webp"),r("bottega/vetrina-destra.webp")];function B(S,F){let z=new pt;t.add(z);let Z=c("#56382a"),P=c("#ffe0a2",{map:E[F],emissiveMap:E[F],emissive:"#ffc479",emissiveIntensity:.39,roughness:.45,side:Bt}),J=S,X=2.55,ee=.54,he=2.37,Ae=Ve=>.78+.306*Math.sin(Math.PI*Ve),$e=new Ke(x(Array.from({length:8},(Ve,Pe)=>Array.from({length:22},(ot,It)=>{let yt=It/21;return[J+(yt-.5)*X,he-Pe/7*(he-ee),Ae(yt)]}))),P);z.add($e);let rt=new Rt({color:"#43564b",metalness:.13,roughness:.65}),vt=[];function ht(Ve,Pe,ot,It,yt,zt){let kt=new Ct(It,yt,zt);kt.translate(Ve,Pe,ot),vt.push(kt.toNonIndexed())}for(let Ve=0;Ve<=4;Ve++){let Pe=Ve/4;ht(J+(Pe-.5)*X,(ee+he)*.5,Ae(Pe)+.025,Ve%2===0?.052:.041,he-ee,.043)}for(let Ve of[ee,ee+.43,ee+.91,ee+1.35,he])for(let Pe=0;Pe<21;Pe++){let ot=Pe/21,It=(Pe+1)/21,yt=J+(ot-.5)*X,zt=J+(It-.5)*X,kt=Ae(ot)+.032,Jt=Ae(It)+.032,Un=new Ct(Math.hypot(zt-yt,Jt-kt)+.004,Ve===ee||Ve===he?.077:.04,.05);Un.rotateY(-Math.atan2(Jt-kt,zt-yt)),Un.translate((yt+zt)/2,Ve,(kt+Jt)/2),vt.push(Un.toNonIndexed())}let Gt=new Ke(us(vt),rt);z.add(Gt),vt.forEach(Ve=>Ve.dispose());for(let Ve=0;Ve<11;Ve++){let Pe=Ve/10,ot=Ae(Pe);p(J+(Pe-.5)*X,.3,ot,.228,.5,.092,l.red,0,-Math.atan(.34*Math.cos(Pe*Math.PI)),0),p(J+(Pe-.5)*X,.56,ot+.013,.229,.074,.24,l.green),f(J+(Pe-.5)*X,.604,ot+.038,.18,.043,.15,l.white)}let ct=[],He=[];for(let Ve=0;Ve<=9;Ve++){let Pe=Ve/9,ot=[],It=[];for(let yt=0;yt<=42;yt++){let zt=yt/42,kt=Math.sin(zt*Math.PI),Jt=[J+(zt-.5)*(2.64+.18*Pe),2.838-.382*Pe+.054*kt-.015*Math.cos(zt*10*2*Math.PI),.17+Pe*(.65+.37*kt)];ot.push(Jt),It.push([Jt[0],Jt[1]+.045+.023*Math.sin(zt*37+Pe*18),Jt[2]-(Pe>.6?.08*Math.sin(zt*29)**2:0)])}ct.push(ot),He.push(It)}let tt=l.canvas.clone();tt.side=Bt,v(x(ct),tt),v(x(He.slice(0,9)),I);for(let Ve=0;Ve<11;Ve++){let Pe=Ve/10;f(J+(Pe-.5)*2.82,2.456+.062*Math.sin(Pe*Math.PI),.835+.365*Math.sin(Pe*Math.PI),.137,.09,.037,l.canvas),Ve%2===0&&le(J+(Pe-.5)*2.62,2.418+.055*Math.sin(Pe*Math.PI),.813+.34*Math.sin(Pe*Math.PI),.025)}for(let Ve of[-1,1]){let Pe=J+Ve*X/2,ot=.391;p(Pe,.297,ot,.082,.585,.792,l.red),p(Pe,1.477,ot,.074,1.891,.789,l.green),p(Pe,2.411,ot,.088,.132,.804,l.green);let It=new Ke(new bt(.589,1.666),P);It.rotation.y=Ve*Math.PI/2,It.position.set(Pe+Ve*.043,1.465,.409),t.add(It);for(let Jt of[.102,.425,.735])p(Pe+Ve*.046,1.452,Jt,.105,1.813,.052,l.green);for(let Jt of[.555,.975,1.422,1.889,2.376])p(Pe+Ve*.054,Jt,.416,.105,.052,.748,l.green);p(Pe+Ve*.052,.582,.416,.136,.096,.79,l.green),p(Pe+Ve*.055,.64,.416,.144,.034,.8,l.white);let yt=new Et,zt=J+Ve*1.322,kt=J+Ve*1.413;yt.setAttribute("position",new st([zt,2.823,.17,kt,2.442,.817,zt,2.406,.17],3)),yt.setAttribute("uv",new st([0,1,1,0,0,0],2)),yt.computeVertexNormals(),v(yt,tt),y([[zt,2.821,.175],[kt,2.446,.822]],l.red,.032)}return p(J,.045,.434,2.55,.09,.897,l.stone),p(J,2.389,.422,2.57,.101,.868,l.dark),z}let G=[],Y=[],D=new Ze;function j(S,F,z,Z,P,J,X){f(S,F,z,Z*.57,P*.65,J*.66,X,6);for(let ee=0;ee<31;ee++){let he=ee*2.399963+s()*.41,Ae=(s()-.5)*Math.PI,$e=.73+s()*.63,rt=Math.cos(he)*Math.cos(Ae),vt=Math.sin(Ae),ht=Math.sin(he)*Math.cos(Ae),Gt=S+rt*Z*$e,ct=F+vt*P*$e,He=z+ht*J*$e,tt=S+rt*Z*.3,Ve=F+vt*P*.29,Pe=z+ht*J*.3,ot=.009+s()*.007;G.push(tt+ht*ot,Ve+(ee%2?ot:-ot),Pe-rt*ot,Gt,ct,He,tt-ht*ot,Ve-(ee%2?ot:-ot),Pe+rt*ot),D.setHSL(.204+s()*.09,.23+s()*.29,.16+s()*.19),Y.push(D.r*.73,D.g*.73,D.b*.73,D.r,D.g,D.b,D.r*.62,D.g*.62,D.b*.62)}}let $=[],Q=[...n.porchFixtures],fe=Uc.map(S=>c(S,{emissive:S,emissiveIntensity:1.72,roughness:.5}));function le(S,F,z,Z=.031){let P=($.length+Math.floor($.length/7))%4;f(S,F,z,Z,Z*1.1,Z,fe[P],6),$.push([S,F,z,Z,P])}function O(S,F,z){Q.push([S,F,z]),$.push([...F,.047,-1])}let re=B(-2.24,0);B(2.24,1);function ce(S,F,z,Z){let P=r(S<0?"bottega/fianco-sinistro.webp":"bottega/fianco-destro.webp"),J=c("#ffe6c8",{map:P,emissiveMap:P,emissive:"#ffcb88",emissiveIntensity:.49}),X=new Ke(new bt(z-.13,Z-.14),J);X.rotation.y=S*Math.PI*.5,X.position.set(S*3.774,1.66,F),t.add(X),p(S*3.681,1.67,F,.158,Z+.16,z+.22,l.dark);for(let ee of[-1,1]){p(S*3.73,1.67,F+ee*(z*.5+.047),.238,Z+.11,.12,l.green);for(let he of[-1,1])p(S*3.722,1.67+he*(Z*.5+.035),F+ee*z*.18,.218,.088,z*.39,l.green)}for(let ee of[-.52,0,.52])p(S*3.807,1.67,F+ee*z,.086,Z+.01,.048,l.green);for(let ee of[-.51,-.14,.2,.51])p(S*3.812,1.67+ee*Z,F,.092,.051,z+.062,l.green);p(S*3.847,1.63-Z/2,F,.33,.09,z+.24,l.green),p(S*3.847,1.697-Z/2,F,.36,.045,z+.28,l.white),p(S*3.783,1.76+Z/2,F,.28,.11,z+.22,l.green),p(S*3.79,1.834+Z/2,F,.29,.055,z+.24,l.white)}ce(-1,-2.18,1.72,2.06),ce(1,-2.32,1.71,2.01);let se=-4.425;p(.6,1.01,se,1.12,1.91,.145,l.dark),p(.6,1,se-.086,.93,1.82,.044,l.green);for(let S=0;S<6;S++)p(1.02-.168*S,1,se-.12,.151,1.78,.045,l.plank[(S+2)%6]);for(let S of[1.17,.045])p(S,1.05,se-.09,.105,2.01,.172,l.green);for(let S of[.14,1.89])p(.6,S,se-.14,1.06,.105,.1,l.green);p(.6,1,se-.148,.063,1.99,.049,l.green,0,0,-.46),p(.6,2.024,se-.1,1.18,.069,.29,l.white),f(.255,.95,se-.2,.043,.044,.035,l.gold),p(-2.03,1.81,se,.82,1.08,.14,l.green);let Te=new Ke(new bt(.63,.91),M);Te.rotation.y=Math.PI,Te.position.set(-2.03,1.81,se-.088),t.add(Te);for(let S of[-1.73,-2.03,-2.34])p(S,1.82,se-.12,.046,.99,.052,l.green);for(let S of[1.39,1.74,2.09,2.27])p(-2.03,S,se-.12,.69,.038,.05,l.green);function Ce(S,F,z){let Z=(P,J,X)=>[S+P*Math.cos(z)+X*Math.sin(z),J,F-P*Math.sin(z)+X*Math.cos(z)];for(let P of[-.21,.21])y([Z(P,.035,0),Z(P,1.487,.38)],l.dark,.044);for(let P=0;P<7;P++){let J=.16+P*.18,X=.38*J/1.49;y([Z(-.213,J,X),Z(.213,J,X)],l.plank[P%6],.027)}}Ce(2.52,-4.98,0),Ce(4.05,-3.55,-Math.PI*.5);function Ne(S,F,z=.47){p(S,.5*z,F,z,z,z,l.dark);for(let Z of[-.43,.43])for(let P of[-.43,.43])p(S+Z*z,.5*z,F+P*z,.078,z,.065,l.plank[3]);p(S,.5*z,F-.51*z,.045,z*1.2,.049,l.plank[2],0,0,.68),p(S,.5*z,F+.51*z,.045,z*1.2,.049,l.plank[2],0,0,-.68),f(S,.52*z,F,z*.53,.052,z*.53,l.white)}Ne(-1.48,-4.88,.56),Ne(-2.08,-4.93,.44),Ne(-3.52,-5.01,.37);function je(S,F){let z=Array.from({length:9},(Z,P)=>new be(.17+.047*Math.sin(P/8*Math.PI),P/8*.58));v(new Vo(z,12),l.plank[2],S,.035,F);for(let[Z,P]of[[.13,.205],[.5,.205],[.605,.171]])v(new ai(P,.024,5,14),l.darkBrass,S,Z,F,Math.PI*.5);f(S,.628,F,.181,.036,.187,l.white)}je(1.91,-4.91),je(3.91,-2.97);function de(S,F,z,Z){let P=Z[2]<0,J=Z[0],X=Z[2];p(S-J*.24,F+.22,z-X*.24,P?.12:.033,.22,P?.033:.12,l.darkBrass),y([[S-J*.24,F+.3,z-X*.24],[S-J*.1,F+.38,z-X*.1],[S,F+.29,z],[S,F+.255,z]],l.darkBrass,.016),_(S,F+.21,z,.142,.107,l.darkBrass),f(S,F+.255,z,.071,.042,.074,l.white),v(new Vt(.116,.083,.234,4,1,!1,Math.PI/4),l.lanternGlass,S,F+.015,z);for(let ee of[-1,1])for(let he of[-1,1])y([[S+ee*.06,F-.086,z+he*.063],[S+ee*.085,F+.127,z+he*.087]],l.darkBrass,.011);p(S,F-.117,z,.148,.037,.15,l.darkBrass),O(P?"retro":J<0?"fianco sinistro":"fianco destro",[S,F+.015,z],Z)}de(-3.92,1.99,-.75,[-1,0,0]),de(3.92,1.99,-.88,[1,0,0]),de(1.55,1.93,-4.71,[0,0,-1]);function _e(S,F,z,Z=!0){Z&&(v(new Vt(.216*z,.156*z,.301*z,12),l.stone,S,.146*z,F),f(S,.28*z,F,.198*z,.049*z,.2*z,l.white));for(let P=0;P<6;P++){let J=(.4-.05*P)*z,X=(.3+.138*P+(Z?.215:0))*z;_(S,X,F,J,.38*z,P%2?l.fir2:l.fir,(P%2-.5)*.09);for(let ee=0;ee<7;ee++){let he=ee*2.39+P,Ae=(.56+s()*.35)*J;f(S+Math.cos(he)*Ae,X-.083*z+s()*.036,F+Math.sin(he)*Ae,.093*z,.045*z,.091*z,l.white,6),Z&&ee%3===0&&P<5&&le(S+Math.cos(he)*J,X-.083*z,F+Math.sin(he)*J,.015*z)}}}_e(3.51,1.14,1.04),_e(-3.81,-4.48,1.01,!1),_e(3.81,-4.44,1.18,!1),_e(-3.92,-.42,.78,!1);for(let S of[-1,1])for(let F=0;F<72;F++){let z=-3.83+F*.107,Z=S===1?.32:-4.55,P=3.8-.1*Math.abs(Math.sin(F*.17));if(j(z,P+(s()-.5)*.097,Z+s()*.07,.15,.11+s()*.038,.13,F%3?l.fir:l.fir2),F%4===0&&le(z,P-s()*.068,Z+S*.1,.023+s()*.009),F%7===0&&f(z+.028,P+.06,Z+S*.092,.077,.037,.064,l.white,6),F%9===0)for(let J=0;J<3;J++)f(z+J*.027,P+.012,Z+S*.111,.024,.023,.023,l.holly,6)}for(let S of[-1,1])for(let F=0;F<33;F++){let z=-.08-F*.127,Z=3.93+.68*(2.11-Math.abs(z+2.13));j(S*3.88,Z,z,.145,.12,.15,F%2?l.fir:l.fir2),F%4===0&&le(S*3.986,Z-.035,z,.022)}for(let S=0;S<26;S++){let F=S/25,z=(F-.5)*2.76,Z=6.01-.67*Math.pow(Math.abs(z)/1.52,1.27);j(z,Z,-.172,.142,.112,.129,S%3?l.fir:l.fir2),S%3===0&&le(z,Z-.047,-.053,.026)}for(let S=0;S<31;S++){let F=S/30,z=(F-.5)*2.87,Z=4.32+.51*Math.sin(F*Math.PI);if(j(z,Z,-.063,.148,.115,.149,S%2?l.fir:l.fir2),S%3===0&&le(z,Z-.07,.047,.021+s()*.013),S%7===0)for(let P=0;P<3;P++)f(z+P*.027,Z,.076,.026,.027,.025,l.holly,6)}let k=3.78,ze=k*682/2048,ye=new qt;Ec.forEach(([S,F],z)=>z?ye.lineTo((S-.5)*k,(F-.5)*ze):ye.moveTo((S-.5)*k,(F-.5)*ze)),ye.closePath();let ge=3.42,Me=1.21;v(new hn(ye,{depth:.133,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1}),c("#6f4127",{...a,metalness:.17}),0,ge,Me-.149);let Xe=r("insegna-santa-hd.webp");v(new bt(k,ze),c("#fff5e0",{map:Xe,emissiveMap:Xe,emissive:"#ffdb9c",emissiveIntensity:.46,alphaTest:.16}),0,ge,Me+.003);for(let S of[-1.12,1.11])y([[S,ge+.12,.105],[S,ge+.3,.41],[S,ge+.23,.75],[S,ge+.075,Me-.039]],l.darkBrass,.034),y([[S,ge-.25,.105],[S,ge-.12,.43],[S,ge-.105,.74],[S,ge-.17,Me-.048]],l.darkBrass,.028),p(S,ge,.092,.13,.48,.12,l.green);cm({box:p,ball:f,line:y,cone:_,put:v,light:le,lantern:O,stock:l,rnd:s});let Le=new Et;Le.setAttribute("position",new st(G,3)),Le.setAttribute("color",new st(Y,3)),Le.computeVertexNormals();let N=new Ke(Le,c("#ffffff",{vertexColors:!0,side:Bt,roughness:.98}));N.receiveShadow=!0,t.add(N);let T=lm(t,Q,$,{mobile:innerWidth<760}),ie=document.createElement("canvas");ie.width=ie.height=42;let ue=ie.getContext("2d"),ve=ue.createRadialGradient(21,21,0,21,21,21);ve.addColorStop(0,"rgba(255,255,255,0.88)"),ve.addColorStop(.24,"rgba(255,255,255,.55)"),ve.addColorStop(.52,"rgba(255,255,255,.14)"),ve.addColorStop(1,"rgba(255,255,255,0)"),ue.fillStyle=ve,ue.fillRect(0,0,42,42);let pe=new jt(ie);pe.colorSpace=_t;let De=new tr().copy(new bt(1,1));De.instanceCount=$.length,De.setAttribute("srcPos",new Pn(new Float32Array($.flatMap(S=>S.slice(0,3))),3)),De.setAttribute("srcSize",new Pn(new Float32Array($.map(S=>S[3]*(S[4]<0?7.4:5.7))),1)),De.setAttribute("srcColor",new Pn(new Float32Array($.flatMap(S=>new Ze(S[4]<0?"#ffc078":Uc[S[4]]).toArray())),3));let Re=new Ke(De,new Kt({uniforms:{glow:{value:pe}},vertexShader:"attribute vec3 srcPos,srcColor;attribute float srcSize;varying vec2 p;varying vec3 c;void main(){p=uv;c=srcColor;vec4 v=modelViewMatrix*vec4(srcPos,1.);v.xy+=position.xy*srcSize;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform sampler2D glow;varying vec2 p;varying vec3 c;
 void main(){gl_FragColor=vec4(c,texture2D(glow,p).a*.73);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,transparent:!0,blending:Mi,depthWrite:!1}));Re.frustumCulled=!1,t.add(Re);for(let[S,F]of d){let z=us(F);if(z){let Z=new Ke(z,S);Z.receiveShadow=!0,Z.castShadow=S!==l.lanternGlass&&!fe.includes(S),Z.castShadow||(Z.userData.noShadow=!0),t.add(Z)}F.forEach(Z=>Z.dispose())}let Fe=c("#34493b",{...a,roughness:.72,emissive:"#192f23",emissiveIntensity:.25}),et=new Ke(new fr(2.63,1.78,.44,3,.026),Fe);et.name="Scocca opaca del registro",et.position.z=-.202,et.receiveShadow=!0,n.glass.add(et),et.visible=!1;let Se=new Ke(new bt(2.48,1.76),new kn({visible:!1}));Se.position.z=.058,Se.userData.command="boutique-panel",n.glass.add(Se);function ke(S){re.visible=!S,et.visible=S}let Je=am(t,q,7.105,W,{quality:innerWidth<760?14:18}),K=n.animate;return n.animate=S=>{K?.(S),Je.update(S)},n.boutique={menu:ke,panelHit:Se,lighting:T,name:"Santa Claus Toys \xB7 Bottega isolata"},n}function dm(n,{asset:e=v=>v,still:t=!1,portrait:i=!1,opened:s=!1,fixtureUI:r=!1,cinema:o=!1,boutique:a=!1,boutiqueUI:c=!1,sleighTour:l=!1,intro:u=!1,openingShot:h=!1,registerEnabled:m=!1,onMagic:d=()=>{},testSkipDraw:g=!1}={}){let v=t||matchMedia("(prefers-reduced-motion: reduce)").matches,p=!t&&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1),f=new Js,_=new yn(43,1,.1,85),y=new Tc({alpha:!0,antialias:!p,powerPreference:"high-performance"});y.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.32:1.55)),y.toneMapping=Bl,y.toneMappingExposure=1.145,y.shadowMap.enabled=!0,y.shadowMap.type=Rl,y.shadowMap.autoUpdate=!1,y.shadowMap.needsUpdate=!0,y.outputColorSpace=_t,y.domElement.setAttribute("aria-hidden","true"),n.append(y.domElement);let x=a?um(f,e):Fp(f,e),I=Bp(x,e,{standalone:a}),A=Op(y,_,{quietHorizon:a,sampleBudget:p?0:4,compact:p});a&&hm(I,e);let V=a?Np(I.root):null;f.updateMatrixWorld(!0);let R=!t||r?$p(I.glass,{demo:r,christmas:a}):null;R?.refresh();let b=!1,M=!1,U=null;function q(){if(!R||!a||M)return;M=!0;let C=()=>{try{U=Lp(y,f,I.glass,R.group),R.setBrassReflection(U.texture)}catch(H){console.warn("Riflessi del pannello non disponibili",H)}yt=!0};t?C():typeof requestIdleCallback=="function"?requestIdleCallback(C,{timeout:850}):setTimeout(C,240)}let W=!a||r||c||m,E=null,B=document.getElementById("register-magic");function G(C){I.boutique&&(b=C,I.boutique.menu(C),R&&(R.group.visible=C))}a&&G(c);let Y=new L(0,1.05,.05),D=new L,j=new L,$=!1,Q=1,fe=1,le=0,O=-.13,re=O,ce=.17,se=ce,Te=1,Ce=1,Ne=6,je={triangles:0,calls:0},de=null,_e=new WeakMap,k=document.querySelector("#boardFace"),ze=document.querySelector("#windowGifts"),ye=document.querySelector("#doorKnob"),ge=document.querySelector("#stage"),Me=document.querySelector("#read-envelope"),Xe=document.querySelector("#mailbox");function Le(){let C=ge?.getBoundingClientRect(),H=C?C.top+C.height*.5:fe*.66;le=$?-fe*.04:fe*.035}let N=I.root.getWorldQuaternion(new Rn).invert(),T=om(x,I.root),ie=new L,ue=new L,ve=new L,pe=new L,De=new L,Re=new L,Fe=new L,et=new L,Se=new L,ke=new L,Je=new L,K=!1,S=!0,F=0,z=null,Z=u&&a&&!t&&!v&&!l?0:null,P=!1,J=document.getElementById("opening"),X=document.getElementById("opening-title"),ee=()=>{let C=($?Math.max(8.6,6.28*fe/Q):7.6)*Te,H=Math.cos(ce),me=Math.sin(ce),we=Math.sin(O),Ie=Math.cos(O),Ye=($?-.82:-.46)+De.x,ut=($?.84:.77)+De.z,Lt=($?1.54:1.75)+De.y;Y.set(Ye,Lt,ut).applyMatrix4(I.root.matrixWorld),ue.set(we*H,me,Ie*H),ie.set(Ye+ue.x*C,Lt+ue.y*C,ut+ue.z*C).applyMatrix4(I.root.matrixWorld),T(K?_.position:null,ie,_.position),K=!0,ve.copy(ue).transformDirection(I.root.matrixWorld).negate(),_.up.set(-we*me,H,-Ie*me).transformDirection(I.root.matrixWorld),_.lookAt(pe.copy(_.position).add(ve)),_.setViewOffset(Q,fe,0,le,Q,fe),_.updateMatrixWorld()},he=()=>{let C=n.getBoundingClientRect();de=C,Q=Math.max(1,C.width),fe=Math.max(1,C.height);let H=im(Q,fe,devicePixelRatio,p);H!==F&&(F=H,y.setPixelRatio(H)),y.setSize(Q,fe),A.resize(H/Math.min(devicePixelRatio,Q<760?1.32:1.55)),$=Q<760||Q/fe<.92||i,_.fov=o?$?57:47:$?55:42,_.updateProjectionMatrix(),Le(),Z!==null?(S=!1,ao(Z,!0)):S&&(o||a)?(S=!1,a&&h&&!l?(Ne=ao(pr,!0),P=!0):su()):(S=!1,ee())};new ResizeObserver(he).observe(n),!t&&ge&&new ResizeObserver(()=>{Le(),ee()}).observe(ge);function Ae(C,H,me=30,we=30){if(!C)return;let Ie=de||n.getBoundingClientRect(),Ye=Ie.left+(H.x*.5+.5)*Ie.width,ut=Ie.top+(.5-H.y*.5)*Ie.height,Lt=Math.round(Math.min(Ie.right-we,Math.max(Ie.left+me,Ye))),Ee=Math.round(Math.min(Ie.bottom-43,Math.max(Ie.top+43,ut))),ft=_e.get(C);(!ft||ft[0]!==Lt||ft[1]!==Ee)&&(_e.set(C,[Lt,Ee]),C.style.setProperty("--pin-x",Lt+"px"),C.style.setProperty("--pin-y",Ee+"px"))}let $e=[[-1.31,.85],[1.31,.85],[1.31,-.85],[-1.31,-.85]],rt=[[-1.17,.23],[1.17,.23],[1.17,-.23],[-1.17,-.23]],vt=[[-.28,.205],[.28,.205],[.28,-.205],[-.28,-.205]];he();function ht(C,H,me,we,Ie,Ye){let ut=new L(0,0,1).transformDirection(C.matrixWorld),Lt=_.position.clone().sub(C.getWorldPosition(new L));if(ut.dot(Lt)<.095)return H&&H.style.visibility!=="hidden"&&(H.style.visibility="hidden"),null;let Ee=me.map(([Fs,u0])=>(D.set(Fs,u0,we).applyMatrix4(C.matrixWorld).project(_),[(D.x*.5+.5)*Q,(.5-D.y*.5)*fe]));if(!H)return Ee;let[[ft,Dt],[un,wn],[Yi,Zi],[Ei,sn]]=Ee,vs=un-Yi,bd=Ei-Yi,Sd=ft-un+Yi-Ei,Td=wn-Zi,wd=sn-Zi,Ad=Dt-wn+Zi-sn,lu=vs*wd-bd*Td;if(Math.abs(lu)<.002||Math.max(...Ee.map(Fs=>Fs[0]))<0||Math.min(...Ee.map(Fs=>Fs[0]))>Q)return H.style.visibility="hidden",Ee;let cu=(Sd*wd-bd*Ad)/lu,uu=(vs*Ad-Sd*Td)/lu,o0=un-ft+cu*un,a0=wn-Dt+cu*wn,l0=Ei-ft+uu*Ei,c0=sn-Dt+uu*sn,Ed="matrix3d("+[o0/Ie,a0/Ie,0,cu/Ie,l0/Ye,c0/Ye,0,uu/Ye,0,0,1,0,ft,Dt,0,1].map(Fs=>Fs.toFixed(7)).join(",")+")";return H.style.transform!==Ed&&(H.style.transform=Ed),H.style.visibility!=="visible"&&(H.style.visibility="visible"),Ee}let Gt=()=>ht(I.glass,null,$e,.065,440,290),ct=341,He=()=>(ct=Math.imul(ct,1664525)+1013904223>>>0)/4294967296,tt=(C,H=.55,me=0,we={})=>new Rt({color:C,roughness:H,metalness:me,...we}),Ve=(C,H=.012,me,we)=>Pe(new os(new Vn(C.map(Ie=>new L(...Ie))),Math.max(10,C.length*2),H,5,!1),me,0,0,0,we),Pe=(C,H,me=0,we=0,Ie=0,Ye=ln)=>{let ut=new Ke(C,H);return ut.position.set(me,we,Ie),Ye.add(ut),ut},ot=C=>{let H=document.createElement("canvas");H.width=H.height=512,C(H.getContext("2d"));let me=new jt(H);return me.colorSpace=_t,me.anisotropy=Math.min(8,y.capabilities.getMaxAnisotropy()),me},It=C=>{let H=new _i().load(e(C),()=>{yt=!0});return H.colorSpace=_t,H.anisotropy=Math.min(8,y.capabilities.getMaxAnisotropy()),H},yt=!0,zt=ot(C=>{C.fillStyle="#be2223",C.fillRect(0,0,512,512);let H=C.createLinearGradient(0,0,512,0);H.addColorStop(0,"#2d111a"),H.addColorStop(.045,"#6b151b"),H.addColorStop(.12,"#b02123"),H.addColorStop(.53,"#bf2729"),H.addColorStop(.88,"#b32325"),H.addColorStop(.976,"#6d211e"),H.addColorStop(1,"#35141b"),C.fillStyle=H,C.fillRect(0,0,512,512);for(let me=0;me<6500;me++){let we=He()*512,Ie=He()*512,Ye=Math.min(we,512-we),ut=Ye<55&&He()>Ye/58;C.fillStyle=ut?"#29182099":me%3?"#3e131032":"#ffd09d30",C.fillRect(we,Ie,1+He()*(ut?4:2),1+He()*2)}for(let me=0;me<180;me++){let we=He()*512,Ie=He()*512;C.strokeStyle=me%2?"#ffd3a62d":"#50152166",C.lineWidth=.35+He()*.65,C.beginPath(),C.moveTo(we,Ie),C.lineTo(we+He()*12,Ie+1+He()*4),C.stroke()}}),kt=hs(e)("smalto",1,1),Jt=tt("#fff1e0",.38,.22,{...kt,map:zt}),Un=tt("#591821",.55,.29),wi=tt("#b7282f",.36,.19,kt),Yc=tt("#29171d",.87,.08,{side:Bt}),Zc=tt("#f9efce",.48),fa=tt("#a81d27",.28),Jc=tt("#493126",.9),ln=new pt;ln.scale.setScalar(.37),ln.position.set(a?-4.24:-1.04,.031,a?1.77:1.67),I.root.add(ln);let w=new pt;ln.add(w),f.updateMatrixWorld(!0);let ne=.74,oe=.83,ae=.68,te=2.14,xe=1.1,Ue=[[-ne,0],[ne,0],[ne,oe],...Array.from({length:31},(C,H)=>{let me=(H+1)*Math.PI/31;return[ne*Math.cos(me),oe+ae*Math.sin(me)]}),[-ne,0]];function Ge(C=1){let H=new qt;return Ue.forEach(([me,we],Ie)=>Ie?H.lineTo(me*C,we*C):H.moveTo(me*C,we*C)),H.closePath(),H}function We(C,H,me=0){let we=[],Ie=[],Ye=[],ut=Ue.slice(1,-1);ut.push(Ue.at(-1));for(let Ee=0;Ee<ut.length;Ee++){let[ft,Dt]=ut[Ee];if(we.push(ft*C,Dt+me,-xe,ft*C,Dt+me,xe),Ie.push(0,Ee/(ut.length-1),1,Ee/(ut.length-1)),Ee){let un=Ee*2;Ye.push(un-2,un-1,un,un-1,un+1,un)}}let Lt=new Et;Lt.setAttribute("position",new st(we,3)),Lt.setAttribute("uv",new st(Ie,2)),Lt.setIndex(Ye),Lt.computeVertexNormals(),Pe(Lt,H,0,te,0,w)}Jt.side=Bt,We(1,Jt),We(.97,Yc,-.019),Pe(new Ct(1.48,.06,2.2),wi,0,te-.035,0,w);let at=Pe(new oi(Ge()),Un,0,te,-xe,w);at.rotation.y=Math.PI,Un.side=Bt;for(let C of[-xe,xe])Ve(Ue.slice(1).map(([H,me])=>[H,te+me,C]),.027,Un,w);let lt=It("letters.png"),Qe=new Rt({map:lt,transparent:!0,alphaTest:.03,depthWrite:!1,roughness:.65,metalness:0,emissive:"#ffe4b2",emissiveIntensity:.07});for(let C of[-1,1]){let H=Pe(new bt(1.44,.89),Qe,C*(ne+.005),te+.525,.12,w);H.rotation.y=C*Math.PI/2,H.name=C===1?"Scritta lato destro":"Scritta lato sinistro"}let nt=new pt;nt.position.set(0,te-.013,xe+.015),w.add(nt),nt.rotation.x=s?Math.PI*.5:.035;let Pt=new hn(Ge(),{depth:.026,bevelEnabled:!0,bevelThickness:.009,bevelSize:.014,bevelSegments:1,curveSegments:2}),Ht=Pe(Pt,wi,0,0,0,nt);Ht.userData.command="mailbox",Ve(Ue.map(([C,H])=>[C,H,.032]),.014,Un,nt);for(let C of[-.49,.49]){let H=Pe(new Vt(.045,.045,.18,12),Un,C,te-.035,xe+.025,w);H.rotation.z=Math.PI/2}let Yt=ot(C=>{C.fillStyle="#f8edd0",C.fillRect(0,0,512,512),C.fillStyle="#b42225";for(let H=-1;H<10;H++){let me=H*100;C.beginPath(),C.moveTo(0,me),C.lineTo(512,me+100),C.lineTo(512,me+150),C.lineTo(0,me+50),C.closePath(),C.fill()}for(let H=0;H<8e3;H++)C.fillStyle=H%2?"#5c261e27":"#ffce9127",C.fillRect(He()*512,He()*512,1+He()*2,1+He()*2)});Pe(new Vt(.159,.153,2.15,44),tt("#fff3da",.44,.14,{...kt,map:Yt}),0,1.08,-.13),Pe(new Vt(.165,.173,.115,32),wi,0,2.12,-.13),Pe(new Vt(.82,.847,.047,48),wi,0,.085,-.14).scale.set(1,1,1.12);let it=Pe(new ai(.098,.021,8,24),wi,0,te+oe+ae+.094,-.12,w),en=[],Tt=[];for(let C=0;C<=31;C++){let H=C/31;for(let[me,we]of[[0,en],[Math.PI,Tt]])we.push([.092*Math.sin(H*3.1)+.018*Math.cos(H*34+me),te+oe+ae+.108-.087*H+.019*Math.sin(H*34+me),-.12+.51*H])}Ve(en,.016,fa,w),Ve(Tt,.016,Zc,w);let qn=ot(C=>{C.fillStyle="#b31c22",C.fillRect(0,0,512,512),C.strokeStyle="#fff0d3",C.lineWidth=44;for(let H=-2;H<9;H++)C.beginPath(),C.moveTo(0,H*115),C.lineTo(512,H*115+235),C.stroke();for(let H=0;H<3500;H++)C.fillStyle=H%2?"#361d1d25":"#ffdbb935",C.fillRect(He()*512,He()*512,1+He()*3,1+He()*2)}),ms=tt("#fff1dc",.36,.2,{...kt,map:qn,side:Bt}),tn=new pt;tn.position.set(-ne-.027,te+.3,-.87),tn.rotation.y=-Math.PI/2,w.add(tn);let mn=new qt;mn.moveTo(-.088,0),mn.lineTo(.089,0),mn.lineTo(.089,1.38),mn.quadraticCurveTo(.089,1.44,.175,1.44),mn.lineTo(.34,1.44),mn.quadraticCurveTo(.41,1.44,.41,1.52),mn.lineTo(.41,1.68),mn.quadraticCurveTo(.404,1.75,.34,1.75),mn.lineTo(-.015,1.75),mn.quadraticCurveTo(-.09,1.75,-.09,1.67),mn.closePath();let Ot=new oi(mn,16),Sn=Ot.getAttribute("position"),On=Ot.getAttribute("uv");for(let C=0;C<Sn.count;C++)On.setXY(C,(Sn.getX(C)+.09)/.5,Sn.getY(C)/1.75);Pe(Ot,ms,0,0,0,tn);let Wt=new At,Nn=[],Us=new xi(new ri(.045,.28,4),tt("#355340",.9),106);ln.add(Us);for(let C=0;C<106;C++){let H=He()*Math.PI*2,me=Math.sqrt(He())*.64;Wt.position.set(Math.cos(H)*me,.12+He()*.17,-.03+Math.sin(H)*me),Wt.rotation.set(.65+He()*1.7,H,-.2-He()*1.1),Wt.scale.setScalar(.6+He()*.61),Wt.updateMatrix(),Us.setMatrixAt(C,Wt.matrix),Us.setColorAt(C,new Ze().setHSL(.27+He()*.1,.23+He()*.28,.2+He()*.21))}let Yn=new pt;Yn.position.set(-.34,.265,.32),Yn.rotation.set(.75,0,.43),ln.add(Yn),Pe(new _n(.19,12,10),tt("#453127",.95),0,0,0,Yn).scale.y=1.6;let $c=new xi(new _n(.074,7,5),tt("#6a5041",.84),45);Yn.add($c);for(let C=0;C<45;C++){let H=C*2.399,me=C/44,we=Math.sin((me*.94+.04)*Math.PI)*.17;Wt.position.set(Math.cos(H)*we,(me-.46)*.51,Math.sin(H)*we),Wt.rotation.set(.62,H,H),Wt.scale.set(.73+He()*.3,.47,.95+He()*.4),Wt.updateMatrix(),$c.setMatrixAt(C,Wt.matrix),$c.setColorAt(C,new Ze(C%6===0?"#dfdbcd":"#825944"))}for(let[C,H,me]of[[-.36,.52,.38],[-.12,.62,.48],[.34,.29,.12]])Ve([[C*.52,.14,me*.53],[C*.87,H*.7,me*.72],[C,H,me]],.012,Jc,ln),Pe(new _n(.095,17,11),fa,C,H,me);let Vm=ot(C=>{C.fillStyle="#c2cdc7",C.fillRect(0,0,512,512);for(let H=0;H<4e3;H++){let me=He()*512,we=He()*512;C.fillStyle=H%3?"#fbf8dc6c":"#566d7855",C.fillRect(me,we,1+He()*4,1+He()*4)}});Pe(new _n(1,34,11),tt("#aebfcb",.97,0,{map:Vm}),0,-.043,-.16).scale.set(.87,.111,.93);let Gm=ot(C=>{let H=C.createRadialGradient(256,256,2,256,256,251);H.addColorStop(0,"rgba(9,17,21,.75)"),H.addColorStop(.5,"rgba(11,17,20,.43)"),H.addColorStop(1,"rgba(11,17,20,0)"),C.fillStyle=H,C.fillRect(0,0,512,512)}),Hm=Pe(new bt(3,2.8),new kn({map:Gm,transparent:!0,depthWrite:!1}),.25,-.081,.12);Hm.rotation.x=-Math.PI/2;let Wm=new Yo("#a8c6ed","#63505b",.92);f.add(Wm);let Tn=new as("#ffcc95",2.73);Tn.position.set(-5.4,5.7,3.13).applyMatrix4(I.root.matrixWorld),Tn.target.position.set(.13,.96,1.48).applyMatrix4(I.root.matrixWorld),f.add(Tn,Tn.target),Tn.castShadow=!0,Tn.shadow.mapSize.set(innerWidth<760?1024:1536,innerWidth<760?1024:1536),Tn.shadow.camera.left=-5.3,Tn.shadow.camera.right=5.3,Tn.shadow.camera.top=5,Tn.shadow.camera.bottom=-4.4,Tn.shadow.camera.far=16,Tn.shadow.normalBias=.013,Tn.shadow.bias=-15e-5,Tn.shadow.radius=2.8,Tn.shadow.intensity=.84,I.root.traverse(C=>{C.isMesh&&C.material.isMeshStandardMaterial&&!C.material.transparent&&(C.receiveShadow=!0,C.parent===I.root&&!C.userData.noShadow&&(C.castShadow=!0))}),ln.traverse(C=>{C.isMesh&&C.material.transparent!==!0&&(C.castShadow=!0,C.receiveShadow=!0)});let td=new as("#9fc5ff",.82);td.position.set(4.4,5.5,-2.1).applyMatrix4(I.root.matrixWorld),f.add(td);let pa=new ci("#ffad65",0,3.2,1.8);pa.position.set(0,te+.59,xe+.15),w.add(pa);let xt=new pt,Xm=tt("#f3d9aa",.86),qm=tt("#8d292b",.62);w.add(xt),Pe(new Ct(.82,.55,.033),Xm,0,0,0,xt);let nd=tt("#af905f",.8);Ve([[-.4,.26,.022],[0,-.1,.026],[.4,.26,.022]],.009,nd,xt),Ve([[-.4,-.26,.021],[-.013,.028,.022],[.4,-.26,.021]],.007,nd,xt),Pe(new _n(.072,12,8),qm,0,-.08,.026,xt).scale.z=.28;let Ym=ot(C=>{C.fillStyle="#efe2be",C.fillRect(0,0,512,512),C.strokeStyle="#993628",C.lineWidth=7,C.strokeRect(22,18,468,464),C.fillStyle="#72392e",C.textAlign="center",C.font="italic 65px Georgia",C.fillText("Polo Nord",255,268),C.font="42px Georgia",C.fillText("\u2726",254,155)}),Zm=Pe(new bt(.76,.49),new Rt({map:Ym,roughness:.79}),0,0,-.021,xt);Zm.rotation.y=Math.PI,xt.visible=!1;let Jm=[...xt.children],ma=new pt;xt.add(ma);let id=It("cartolina-fronte-42.webp"),$m=tt("#fff5df",.83,0,{map:id,emissive:"#ffedcd",emissiveMap:id,emissiveIntensity:.13}),ro=tt("#d7ba88",.84);Pe(new Ct(.83*1198/1313,.83,.018),[ro,ro,ro,ro,$m,ro],0,0,.006,ma);function ga(C){ma.visible=C;for(let H of Jm)H.visible=!C}ga(!1);let cn=new pt;w.add(cn),cn.position.set(-.31,te+.145,xe+.68),cn.scale.setScalar(.001);let Km=[tt("#902b36",.78),tt("#3b6558",.8),tt("#9f6b3b",.73)],oo=tt("#edb962",.43,.2),sd=[];for(let C=0;C<3;C++){let H=new pt;cn.add(H);let me=.43-C*.08,we=.28-C*.045,Ie=.43-C*.09;H.position.set(C*.13,C===0?0:C===1?.203:.414,-.056*C),H.rotation.y=(C-1)*.26,Pe(new Ct(me,we,Ie),Km[C],0,0,0,H),Pe(new Ct(me+.007,.032,.069),oo,0,we*.5+.003,0,H),Pe(new Ct(.061,.032,Ie+.007),oo,0,we*.5+.004,0,H),Pe(new Ct(.062,we+.014,.008),oo,0,0,Ie*.5+.003,H),Pe(new Ct(.009,we+.014,.069),oo,-me*.5-.004,0,0,H);for(let Ye of[-1,1])Ve([[0,we*.5+.027,0],[Ye*.07,we*.5+.079,-.014],[Ye*.11,we*.5+.063,.007],[0,we*.5+.024,.01]],.012,oo,H);H.visible=!1,sd.push(H)}let W_=Pe(new Ct(.53,.37,.45),new kn({visible:!1,transparent:!0}),.005,.06,.008,cn),va=0,ya=new Et,rd=[],Kc={value:0};for(let C=0;C<94;C++)rd.push((He()-.5)*12,He()*7-1,(He()-.5)*7);ya.setAttribute("position",new st(rd,3));let od=new qr({color:"#fff5dd",size:.04,opacity:.61,transparent:!0,depthWrite:!1}),jc=new Float32Array(ya.attributes.position.count);for(let C=0;C<jc.length;C++)jc[C]=C;ya.setAttribute("flakeIndex",new $t(jc,1)),od.onBeforeCompile=C=>{C.uniforms.snowTime=Kc,C.vertexShader=`uniform float snowTime; attribute float flakeIndex;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   float f=flakeIndex, speed=.23+mod(f,8.)*.035;
   transformed.y=6.4-mod(6.4-position.y+snowTime*speed,7.3);
   transformed.x=mod(position.x+6.+.07*snowTime+.20*sin(snowTime*.75+f),12.)-6.;`)};let ad=new No(ya,od);ad.frustumCulled=!1,t||f.add(ad);let Ai=s?Math.PI*.5:.035,gs=0,Zn=0,xa=0,gn=null,nn=null,X_=0,_a=NaN,Qc=0,eu=C=>C*C*(3-2*C),Ma=null;function ao(C,H=!1){let me=C>=pr?aa(Q/fe,$):tm(C,Q/fe,$),we=me.eye.clone().sub(me.target),Ie=Math.atan2(we.x,we.z),Ye=tu(me.target.x,me.target.y,me.target.z,Ie,Math.atan2(we.y,Math.hypot(we.x,we.z)),we.length());return H&&(K=!1),re=O=Ye.yaw,se=ce=Ye.pitch,Ce=Te=Ye.zoom,Re.copy(Ye.pan),De.copy(Ye.pan),ee(),-me.focusAt.applyMatrix4(I.root.matrixWorld).applyMatrix4(_.matrixWorldInverse).z}function ba(C=!1){Z!==null&&(Z=null,C||(Ne=ao(pr),P=!0),J&&(J.hidden=!0,J.dataset.active="false"),X&&(X.dataset.visible="false"),yt=!0)}Z!==null&&J&&(J.hidden=!1,J.dataset.active="true",document.getElementById("skip-opening")?.addEventListener("click",()=>ba()),window.addEventListener("keydown",C=>{C.key==="Escape"&&Z!==null&&(C.preventDefault(),ba())}));function tu(C,H,me,we,Ie,Ye){return{yaw:we,pitch:Ie,zoom:Ye/($?Math.max(8.6,6.28*fe/Q):7.6),pan:new L(C-($?-.82:-.46),H-($?1.54:1.75),me-($?.84:.77))}}function nu(C,H){let me=(we,Ie)=>Ie+Math.atan2(Math.sin(we-Ie),Math.cos(we-Ie));re=me(C.yaw,O),se=me(C.pitch,ce),Ce=C.zoom,Re.copy(C.pan),P=!1,z={from:{yaw:O,pitch:ce,zoom:Te,pan:De.clone()},time:0,duration:H}}function jm(C="guide"){Ma={yaw:re,pitch:se,zoom:Ce,pan:Re.clone()};let H=nm(ln,I.root,{kind:C,floor:te,front:xe,boutique:a,mobile:$,aspect:Q/fe});nu(tu(H.target.x,H.target.y,H.target.z,H.yaw,H.pitch,H.distance),1.1)}function ld(){if(!Ma)return;let C=Ma;if(Ma=null,o||a){if(!W)return;E===null&&G(!0),ru();return}nu(C,1.1)}function Qm(C,H){if(gn)return gn.promise;if(nn)return Promise.resolve();ga(C==="guide"),jm(C),C==="guide"&&(xt.position.set(-.04,te+.127,xe-.52),xt.rotation.set(-1.28,.022,-.055),xt.scale.setScalar(.96),xt.visible=!0);let me,we=new Promise(Ie=>me=Ie);return gn={kind:C,elapsed:0,promise:we,resolve:me,signal:H,launched:!1},n.dataset.sequence="opening",y.shadowMap.needsUpdate=!0,Ai=Math.PI*.5,gs=.86,we}function cd(C){xt.visible=!0;let H=eu(C);xt.position.set(-.03-.075*H,te+.018+.09*Math.sin(Math.PI*H)+.31*(1-H),xe-.53+1.01*H),xt.rotation.set(-Math.PI*.5+.76*(1-H),.07*H,-.1*H),xt.scale.setScalar(.94)}function e0(C){if(!gn)return;let H=gn;H.elapsed+=C;let me=v?.1:H.kind==="guide"&&a?1.1:.78,we=v?.13:.88,Ie=v?.06:.1;if(H.elapsed<me){n.dataset.sequence="opening";return}if(H.launched||(H.launched=!0,H.signal?.()),H.kind==="guide"){gn=null,nn="guide",n.dataset.sequence="waiting",H.resolve();return}if(H.elapsed<me+we){if(n.dataset.sequence="delivery",H.kind!=="gift"||va<1)cd(Math.max(0,(H.elapsed-me)/we));else{let Ye=eu((H.elapsed-me)/we);cn.position.set(-.24,te+.151+.095*Math.sin(Math.PI*Ye),xe-.39+.97*Ye)}return}n.dataset.sequence="arrived",H.kind==="gift"&&va>0?cn.position.set(-.24,te+.151,xe+.58):cd(1),H.elapsed>=me+we+Ie&&(gn=null,nn=H.kind,n.dataset.sequence="waiting",H.resolve())}function iu(C){z=null,re+=C}function t0(){if(V&&l){let ut=Up($),Lt=$?Math.max(ut.distance,8.2*fe/Q):ut.distance;return{yaw:ut.yaw,pitch:ut.pitch,zoom:Lt/($?Math.max(8.6,6.28*fe/Q):7.6),pan:new L(ut.target[0]-($?-.82:-.46),ut.target[1]-($?1.54:1.75),ut.target[2]-($?.84:.77))}}if(a&&!o){let ut=$?Math.max(8.6,6.28*fe/Q):7.6,Lt=$?Math.max(14.2,7.77*fe/Q+2.1):13.18;return{yaw:$?-.22:-.39,pitch:.16,zoom:Lt/ut,pan:new L(($?-.72:.1)-($?-.82:-.46),($?3.12:2.86)-($?1.54:1.75),-.82-($?.84:.77))}}if(!o)return{yaw:-.13,pitch:.17,zoom:1,pan:new L};let[C,H,me]=$?[-3.13,1.41,4.94]:[-4.12,1.38,4.02],[we,Ie,Ye]=$?[-.5,1.69,1.54]:[-.32,1.7,1.52];return{yaw:Math.atan2(C-we,me-Ye),pitch:Math.atan2(H-Ie,Math.hypot(C-we,me-Ye)),zoom:Math.hypot(C-we,H-Ie,me-Ye)/($?Math.max(8.6,6.28*fe/Q):7.6),pan:new L(we-($?-.82:-.46),Ie-($?1.54:1.75),Ye-($?.84:.77))}}function su(){ba(!0),P=!1;let C=t0();z=null,K=!1,re=O=C.yaw,se=ce=C.pitch,Ce=Te=C.zoom,Re.copy(C.pan),De.copy(C.pan),ee()}function ru(C=null){let[H,me,we]=[C?.x??(a?-2.35:-2.23),1.55,.91],Ie=C?.yaw??(a?-.36:.06);nu(tu(H,me,we,Ie,C?.pitch??(a?.18:.14),C?.radius??($?a?Math.max(5.36,2.4*fe/Q+.96):4.95:a?4:3.6)),.95)}function Sa(C,H){if(!Number.isFinite(C)||!Number.isFinite(H))return;z=null;let me=2*Math.tan(_.fov*Math.PI/360)*_.position.distanceTo(Y)/fe;Fe.setFromMatrixColumn(_.matrixWorld,0),et.setFromMatrixColumn(_.matrixWorld,1),Se.copy(Fe).multiplyScalar(-C*me).addScaledVector(et,H*me),ke.copy(_.position).add(Se),T(_.position,ke,Je),Re.add(Se.subVectors(Je,_.position).applyQuaternion(N))}let xr=new nr,ud=new be,hd=[];ln.traverse(C=>{C.isMesh&&C!==Ht&&C.parent!==xt&&C.parent!==cn&&C.material?.transparent!==!0&&hd.push(C)});let n0=x.children.filter(C=>C.isMesh&&C.material?.transparent!==!0);function Ta(C){for(let H=C;H;H=H.parent)if(!H.visible)return!1;return!0}let dd=Kp(_,{town:x,shop:I.root,mailbox:ln,envelope:xt,parcels:cn,ui:R,isVisible:Ta,nestedShop:a}),ou=new L(0,0,1.07).applyMatrix4(I.root.matrixWorld),fd="negozio",wa=[];xt.traverse(C=>{C.isMesh&&wa.push(C)}),cn.traverse(C=>{C.isMesh&&wa.push(C)});function Aa(C,H){let me=de||n.getBoundingClientRect();ud.set((C-me.left)/me.width*2-1,-((H-me.top)/me.height)*2+1),f.updateMatrixWorld(!0),xr.setFromCamera(ud,_),xr.far=_.far;let we=R?.group.visible?R.hits():[];I.boutique&&W&&!nn&&!gn&&we.push(I.boutique.panelHit),nn?(we.push(...wa.filter(Ta)),nn==="gift"&&we.push(Ht)):gn||we.push(Ht);let Ie=xr.intersectObjects(we,!1),Ye=Ie.find(Lt=>Ta(Lt.object));if(!Ye)return null;xr.far=Ye.distance-.007;let ut=xr.intersectObjects([...hd,...n0],!1).some(Lt=>Ta(Lt.object));return xr.far=_.far,ut?null:nn&&(wa.includes(Ye.object)||nn==="gift"&&Ye.object===Ht)?"read-envelope":Ye.object.userData.command||null}let Ns=document.querySelector("#santa-cue"),Jn=new L,pd=new L(1/0,0,0),md=new Rn,gd=-1/0,vd="",yd=0,xd=0,Ea=!1;function i0(C){if(!Ns)return;if(Z!==null){Bi(Ns,!1);return}let H=Ns.dataset.anchor||"",me=[H,b,!!gn,nn,!!Zn].join("/");if(me===vd&&Q===yd&&fe===xd&&(C-gd<120||pd.distanceToSquared(_.position)<1e-4&&md.angleTo(_.quaternion)<.001))return;gd=C,vd=me,pd.copy(_.position),md.copy(_.quaternion),yd=Q,xd=fe;let we;(H==="mailbox"||H==="register")&&!gn&&!nn&&!Zn?(nt.localToWorld(Jn.set(0,.64,.04)),we="mailbox"):H==="delivery"&&nn&&((xt.visible?xt:cn).getWorldPosition(Jn),we="read-envelope",nn==="gift"&&!xt.visible&&nt.localToWorld(Jn.set(0,.64,.04)));let Ie=!1;if(we?Ea=Qp(_.position.distanceTo(Jn),Ea,$):Ea=!1,we&&Ea){let Ye=de||n.getBoundingClientRect();Jn.project(_);let ut=Ye.left+(Jn.x*.5+.5)*Ye.width,Lt=Ye.top+(.5-Jn.y*.5)*Ye.height;Ie=Math.abs(Jn.x)<.985&&Math.abs(Jn.y)<.96&&Jn.z>-1&&Jn.z<1&&Aa(ut,Lt)===we,Ie&&(Jn.y-=14*2/Ye.height,Ae(Ns,Jn,Math.min(96,Q*.48),Math.min(96,Q*.48)))}Ie&&Ns.dataset.position!=="anchored"&&(Ns.dataset.position="anchored"),Bi(Ns,Ie,v,d)}if(ge&&!t){let C=new Map,H=!1,me=0,we=0,Ie=0,Ye=null,ut=null;ge.addEventListener("click",Ee=>{if(!Ee.isTrusted||!ut)return;let ft=ut;if(ut=null,Math.hypot(Ee.clientX-ft.x,Ee.clientY-ft.y)>12)return;Ee.preventDefault(),Ee.stopImmediatePropagation();let Dt=de||n.getBoundingClientRect();dd.cue(ft.action,(ft.x-Dt.left)/Dt.width*2-1,-((ft.y-Dt.top)/Dt.height)*2+1,performance.now()),ft.action==="mailbox"||ft.action==="read-envelope"?document.getElementById(ft.action)?.click():ft.action==="boutique-panel"?(G(!b),b&&ru()):R?.fire(ft.action)},!0),ge.style.touchAction="none",ge.addEventListener("touchmove",Ee=>{Ee.cancelable&&Ee.preventDefault()},{passive:!1}),ge.addEventListener("contextmenu",Ee=>{Ee.button===2&&Ee.pointerType!=="touch"&&Ee.preventDefault()}),ge.addEventListener("pointerdown",Ee=>{if(Z!==null||(P=!1,Ee.button<0||Ee.button>2||C.size>=2))return;let ft=Ee.shiftKey||Ee.button===1||Ee.button===2;if((Ee.pointerType==="touch"||Ee.button>0)&&Ee.preventDefault(),ge.setPointerCapture?.(Ee.pointerId),C.set(Ee.pointerId,{x:Ee.clientX,y:Ee.clientY,x0:Ee.clientX,y0:Ee.clientY,pan:ft}),C.size===1)ut=null,H=!1,me=0,Ye=ft?null:Aa(Ee.clientX,Ee.clientY),R?.press(Ye);else if(C.size===2){H=!0,Ye=null,R?.press(null);let Dt=Array.from(C.values());me=Math.hypot(Dt[0].x-Dt[1].x,Dt[0].y-Dt[1].y),we=(Dt[0].x+Dt[1].x)*.5,Ie=(Dt[0].y+Dt[1].y)*.5;for(let un of C.keys())ge.setPointerCapture?.(un)}ge.classList.add("orbit-grab")}),ge.addEventListener("pointermove",Ee=>{let ft=C.get(Ee.pointerId);if(!ft)return;let Dt=Ee.clientX-ft.x,un=Ee.clientY-ft.y;if(ft.x=Ee.clientX,ft.y=Ee.clientY,C.size>1){let wn=Array.from(C.values()),Yi=Math.hypot(wn[0].x-wn[1].x,wn[0].y-wn[1].y),Zi=(wn[0].x+wn[1].x)*.5,Ei=(wn[0].y+wn[1].y)*.5;me>12&&Yi>12&&(Sa(Zi-we,Ei-Ie),Ce=lo(Ce*me/Yi,.29,2.38)),we=Zi,Ie=Ei,me=Yi;return}!H&&Math.hypot(ft.x-ft.x0,ft.y-ft.y0)>7&&(H=!0,R?.press(null),ge.setPointerCapture?.(Ee.pointerId)),H&&(z=null,ft.pan||Ee.shiftKey?Sa(Dt,un):(iu(-Dt*.0086),se+=un*.006))});let Lt=Ee=>{let ft=C.delete(Ee.pointerId);if(R?.press(null),ft&&Ye&&!H&&!C.size&&Ee.type==="pointerup"){let Dt=Aa(Ee.clientX,Ee.clientY);Dt&&Dt===Ye&&(ut={action:Dt,x:Ee.clientX,y:Ee.clientY})}C.size||(Ye=null,ge.classList.remove("orbit-grab"))};ge.addEventListener("pointerup",Lt),ge.addEventListener("pointercancel",Lt),ge.addEventListener("lostpointercapture",Lt),ge.addEventListener("wheel",Ee=>{Ee.preventDefault(),Z===null&&(P=!1,z=null,Ce=lo(Ce*Math.exp(Ee.deltaY*.0012),.29,2.38))},{passive:!1}),ge.tabIndex=0,ge.addEventListener("keydown",Ee=>{Z===null&&((Ee.key.startsWith("Arrow")||Ee.key==="+"||Ee.key==="-")&&(P=!1),Ee.shiftKey&&Ee.key.startsWith("Arrow")?(Sa(Ee.key==="ArrowLeft"?36:Ee.key==="ArrowRight"?-36:0,Ee.key==="ArrowUp"?36:Ee.key==="ArrowDown"?-36:0),Ee.preventDefault()):Ee.key.startsWith("Arrow")?(Ee.key==="ArrowUp"||Ee.key==="ArrowDown"?se+=Ee.key==="ArrowUp"?-.16:.16:iu(Ee.key==="ArrowLeft"?-.2:.2),Ee.preventDefault()):Ee.key==="+"||Ee.key==="-"?(Ce=lo(Ce*(Ee.key==="+"?.82:1.22),.29,2.38),Ee.preventDefault()):Ee.key==="Home"&&su())})}function lo(C,H,me){return Math.max(H,Math.min(me,C))}let au=new L;function _d(C){return C.project(_),[(C.x*.5+.5)*Q,(.5-C.y*.5)*fe]}function s0(){return Ue.filter((C,H)=>H<Ue.length-1).map(([C,H])=>(au.set(C,H,.032).applyMatrix4(nt.matrixWorld).project(_),[(au.x*.5+.5)*Q,(.5-au.y*.5)*fe]))}function q_(C){C.set(-.12,2.95,.06).applyMatrix4(ln.matrixWorld).project(_)}function Md(){if(!nn||((xt.visible?xt:cn).getWorldPosition(D),D.project(_),D.z>1||D.z<-1))return null;let H=de||n.getBoundingClientRect();return[H.left+(D.x*.5+.5)*H.width,H.top+(.5-D.y*.5)*H.height]}let r0=C=>{let H=Math.min(.1,(C-xa)/1e3||.016);if(document.hidden)return;if(Z!==null){Z=Math.min(pr,Z+H),xa=C;let sn=ao(Z);if(X){let vs=String(Z>1.02&&Z<4.62);X.dataset.visible!==vs&&(X.dataset.visible=vs)}Ne+=(sn-Ne)*Math.min(1,H*4.4),I.animate?.(C),Kc.value+=H,je=A.draw(f,Ne,.9,ou,C/1e3)??je,Z===pr&&ba();return}let me=E!==null||z||gn||Zn>0||Math.abs(nt.rotation.x-Ai)>.025||Math.abs(se-ce)+Math.abs(re-O)+Math.abs(Ce-Te)>.001||De.distanceToSquared(Re)>1e-6;if(!yt&&C-xa<(me&&!v?14:31))return;xa=C,nt.rotation.x+=(Ai-nt.rotation.x)*Math.min(1,H*(v?18:9)),tn.rotation.z=-lo(nt.rotation.x/(Math.PI*.5),0,1)*1.43,(!Number.isFinite(_a)||Math.abs(_a-nt.rotation.x)>.035&&C-Qc>102&&Math.abs(Ai-nt.rotation.x)<.035||Math.abs(_a-nt.rotation.x)>.17&&C-Qc>112)&&(y.shadowMap.needsUpdate=!0,I.boutique?.lighting.invalidateFlap(),_a=nt.rotation.x,Qc=C);let we=!!z,Ie=v?1:1-Math.exp(-H*9),Ye=O,ut=ce,Lt=Te,Ee=De;if(z){let sn=z;sn.time+=H;let vs=v?1:Math.min(1,sn.time/sn.duration);Ie=Vh(vs),Ye=sn.from.yaw,ut=sn.from.pitch,Lt=sn.from.zoom,Ee=sn.from.pan,vs===1&&(z=null)}let ft=Ps.lerp(Ye,re,Ie),Dt=Ps.lerp(ut,se,Ie),un=Ps.lerp(Lt,Ce,Ie),wn=we||De.distanceToSquared(Re)>1e-8;wn&&De.lerpVectors(Ee,Re,Ie),(wn||Math.abs(ft-O)+Math.abs(Dt-ce)+Math.abs(un-Te)>1e-4)&&(O=ft,ce=Dt,Te=un,ee()),e0(H),nn&&(xt.visible?xt.getWorldPosition(D):cn.getWorldPosition(D),D.project(_),Ae(Me,D,70,70)),E!==null&&(E+=H,B&&I.boutique&&(I.boutique.panelHit.getWorldPosition(D),D.project(_),D.y+=.13,Ae(B,D,70,70),E>.32&&E<2.38&&Bi(B,!0,v,d,1.6)),E>=.67&&!b&&G(!0),R&&b&&R.group.scale.setScalar(.971+.029*Vh((E-.67)/.88)),E>2.42&&(Bi(B,!1,v),E=null,R&&R.group.scale.setScalar(1))),R&&(R.refresh(),R.tick(H));let Yi=nt.rotation.x>1.3&&va>0&&(gn?.kind==="gift"&&gn.launched||nn==="gift")?1:0,Zi=cn.scale.x+(Yi-cn.scale.x)*Math.min(1,H*7);if(cn.visible=Zi>.012,cn.scale.setScalar(Math.max(.001,Zi)),gs>0?(gs=Math.max(0,gs-H*.72),pa.intensity=8*gs):pa.intensity=nt.rotation.x>1.3?.13:0,Zn>0&&!gn&&!nn){Zn+=H*.78;let sn=eu(Math.min(1,Zn));xt.visible=Zn<1,xt.position.set(-.1+.12*sn,te+.018+Math.sin(sn*Math.PI)*.16,xe+.49-1*sn),xt.rotation.set(-Math.PI*.5+.7*sn,0,-.1*(1-sn)),xt.scale.setScalar(.94),Zn>=1&&(Zn=0,Ai=.035,ld())}i0(C),v||(Kc.value+=H);let Ei=P?{kind:"cassetta",distance:-ln.localToWorld(D.set(0,te+.64,.44)).applyMatrix4(_.matrixWorldInverse).z}:dd.get(C,Te,gn?.kind||nn||(Zn?"letter":null));fd=Ei.kind,Ne+=(Ei.distance-Ne)*Math.min(1,H*(v?18:3.75)),v||I.animate?.(C),je=A.draw(f,Ne,.87,ou,v?0:C/1e3)??{calls:y.info.render.calls,triangles:y.info.render.triangles},yt=!1,R?.group.visible&&(!p||!me)&&q()};return Z!==null&&(Ne=ao(0,!0)),g||y.setAnimationLoop(r0),{...t?{freezeFrame(){y.setAnimationLoop(null)},frameRegisterForTest(C=null){ru(C),C&&(O=re,ce=se,Te=Ce,De.copy(Re),K=!1,ee(),f.updateMatrixWorld(!0))},brassForTest(C){R?.brassIntensityForTest(C),A.draw(f,Ne,.87,ou,0)},setLanternTest({shadows:C=!0,lights:H=!0,decor:me=!0}={}){let we=I.boutique?.lighting;if(we){for(let Ie of we.lanterns)Ie.userData.intensity??=Ie.intensity,Ie.intensity=H?Ie.userData.intensity:0,Ie.shadow.intensity=C?.93:0;for(let Ie of we.accents)Ie.userData.intensity??=Ie.intensity,Ie.intensity=me?Ie.userData.intensity:0;yt=!0}}}:{},...r?{hitForPx:Aa,pressForTest(C){R?.press(C)},facePointsForTest(C){let H=R?.hits().find(Ye=>Ye.userData.command===C&&!Ye.material.transparent);if(!H)return[];H.geometry.computeBoundingBox();let me=H.geometry.boundingBox,we=(me.max.x-me.min.x)*.37,Ie=(me.max.y-me.min.y)*.28;return[[0,0],[-we,-Ie],[-we,Ie],[we,-Ie],[we,Ie]].map(([Ye,ut])=>_d(H.localToWorld(new L(Ye,ut,me.max.z))))},pointForTest(C){let H=R?.hits().find(me=>me.userData.command===C);return H?_d(H.getWorldPosition(new L)):null},zForTest(C){return R?.hits().find(H=>H.userData.command===C)?.parent.position.z}}:{},unlockRegister(){W||(W=!0,v?(G(!0),d()):E=0,yt=!0)},toggleEmpty(){!gn&&!nn&&!Zn&&(xt.visible=!1,Ai=Ai>1?.035:Math.PI*.5,y.shadowMap.needsUpdate=!0,yt=!0)},setGifts(C){va=C,sd.forEach((H,me)=>H.visible=me<Math.min(C,3))},invite:Qm,rotate:iu,reset(){su()},panBy:Sa,zoomBy(C){Ce=lo(Ce*C,.29,2.38)},deliveryAnchor:Md,read(){nn=null,xt.visible=!1,ga(!1),n.dataset.sequence="idle"},send(){ga(!1),Ai=Math.PI*.5,Zn=.001,gs=1},ping(){gs=.82},open(){Ai=Math.PI*.5,gs=.8},close(){!Zn&&!gn&&!nn&&(Ai=.035,y.shadowMap.needsUpdate=!0,ld())},stats(){return{...je,focus:Ne,focused:fd,stage:n.dataset.sequence||"idle",yaw:O,pitch:ce,eye:_.position.toArray(),shopEye:I.root.worldToLocal(_.position.clone()).toArray(),zoom:Te,pan:De.toArray(),mailbox:{scale:ln.scale.x,at:ln.position.toArray()},flag:tn.rotation.z,flap:nt.rotation.x,letter:xt.visible?xt.position.toArray():null,deliveryAnchor:Md(),guide:ma.visible,cinema:o,boutique:a,shopMenu:b,townBuildings:x.userData.focusVolumes.length,shadowSize:Tn.shadow.mapSize.x,tray:cn.visible?cn.position.toArray():null,board:Gt(),flapShape:s0(),ui:R?.state(),reindeer:V?.userData.reindeer??0,lanterns:I.boutique?.lighting.lanterns.length??0,decorLights:I.boutique?.lighting.accents.length??0,aligned:ln.getWorldQuaternion(new Rn).angleTo(I.root.getWorldQuaternion(new Rn))}}}}var Gh=new Map,ds,pm,fm=-1/0;function S_(){try{ds??=new(window.AudioContext||window.webkitAudioContext),ds.state==="suspended"&&ds.resume().catch(()=>{}),pm??=fetch("audio/magia.m4a").then(n=>{if(!n.ok)throw Error("audio");return n.arrayBuffer()}).then(n=>ds.decodeAudioData(n)).catch(()=>null)}catch{}}function Fc(){if(!Nc)return;let n=performance.now();if(!(n-fm<1e3)){if(fm=n,!ds||ds.state!=="running"){di("magia");return}pm?.then(e=>{if(!Nc||!e)return;let t=ds.createBufferSource(),i=ds.createGain();t.buffer=e,i.gain.value=.68,t.connect(i).connect(ds.destination),t.start()})}}var T_={magia:.58,sportello:.63,busta:.62,lettera:.69,nastro:.61,strappo0:.65,strappo1:.65,strappo2:.65,campana:.53,vento:.46},Nc=!1,w_=0;function Bc(n){if(Nc=n,n)S_(),di("vento");else for(let e of Gh.values())for(let t of e)t.pause(),t.currentTime=0}function di(n){if(Nc){n==="strappo"&&(n="strappo"+w_++%3);try{let e=Gh.get(n);e||(e=[],Gh.set(n,e));let t=e.find(i=>i.paused||i.ended);if(!t){if(e.length>1)return;t=new Audio("audio/"+n+".m4a"),t.preload="auto",t.loop=n==="vento",t.volume=T_[n]??.55,e.push(t)}t.currentTime=0,t.play().catch(()=>{})}catch{}}}var ca=(n,e,t)=>Math.max(e,Math.min(n,t)),Hh=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[c,l]=t[r];a>e!=l>e&&n<(c-o)*(e-a)/(l-a)+o&&(i=!i)}return i};function A_(n,e){let t=[["#e9c769","#f8e3a9","#c59b49"],["#f5eacb","#bc201c","#426b4c"],["#9b3b40","#d09186","#572632"]][e%3];if(n.fillStyle=t[0],n.fillRect(0,0,420,540),e%3===0)for(let o=-3;o<420;o+=21)n.fillStyle=t[1],n.fillRect(o,0,9,540),n.fillStyle="#ffedb9a2",n.fillRect(o+10,0,2,540),n.fillStyle="#ad772d50",n.fillRect(o+16,0,2,540);let i=e%3===1?97:45;for(let o=20;o<540;o+=i)for(let a=16;a<420;a+=i*1.03){let c=a+o%3*8,l=o;if(n.save(),n.translate(c,l),e%3===1)n.rotate(Math.sin(a*o)*.86),n.fillStyle=t[1],n.beginPath(),n.arc(-13,15,12,0,7),n.arc(17,11,11,0,7),n.fill(),n.strokeStyle=t[2],n.lineWidth=2.7,n.beginPath(),n.moveTo(-13,7),n.quadraticCurveTo(-7,-8,11,-22),n.quadraticCurveTo(20,-12,17,5),n.stroke(),n.fillStyle="#ff6761",n.beginPath(),n.arc(-16,10,3.8,0,7),n.arc(14,7,3.3,0,7),n.fill();else if(e%3===2)n.strokeStyle=t[1],n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-21,-15,-15,-22,0,-3),n.bezierCurveTo(13,-22,20,-16,0,0),n.lineTo(7,13),n.moveTo(0,0),n.lineTo(-8,11),n.stroke();else{n.strokeStyle="#ffebae87",n.lineWidth=1.5,n.beginPath();for(let u=0;u<5;u++){let h=u*2.513,m=Math.sin(h)*4.7,d=Math.cos(h)*4.7;u?n.lineTo(m,d):n.moveTo(m,d)}n.closePath(),n.stroke()}n.restore()}let s=7123;for(let o=0;o<10300;o++){s=Math.imul(s,1664525)+1013904223>>>0;let a=s%420,c=(s>>>14)%540;n.fillStyle=o%2?"#ffffff30":"#48292839",n.fillRect(a,c,o%3===0?2:1,o%3===0?2:1)}let r=n.createRadialGradient(174,151,35,211,228,330);r.addColorStop(0,"#fff4d014"),r.addColorStop(1,"#481b1f3a"),n.fillStyle=r,n.fillRect(0,0,420,540)}var Oc=(n,e)=>{n.beginPath();for(let t=0;t<e.length;t++){let[i,s]=e[t];t?n.lineTo(i*420,s*540):n.moveTo(i*420,s*540)}n.closePath()},E_=n=>1-(1-n)**3,zc=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),Ls=(n,e,t)=>n+(e-n)*t;function C_(n){let[e,t,i]=n%3===2?["#172748","#414e71","#121b2c"]:["#771e25","#d9504c","#5e191f"],s="M211 -20 Q219 103 210 253 Q215 400 213 550",r="M-12 272 Q157 269 219 258 T440 263",o="M211 259C183 232 159 203 174 200C197 190 205 232 211 259C239 208 266 195 278 209C283 230 254 248 214 259M208 267C201 301 161 331 156 370M215 263Q247 294 255 354";return'<svg viewBox="0 0 420 540" preserveAspectRatio="none" style="overflow:visible" aria-hidden="true"><defs><linearGradient id="silk'+n+'"><stop stop-color="'+e+'"/><stop offset=".45" stop-color="'+t+'"/><stop offset="1" stop-color="'+i+'"/></linearGradient></defs><g data-bound><path d="'+s+r+o+'" fill="none" stroke="#351c2b85" stroke-width="14" stroke-linecap="round"/><path d="'+s+r+o+'" fill="none" stroke="url(#silk'+n+')" stroke-width="9" stroke-linecap="round"/><circle fill="'+t+'" cx="211" cy="260" r="7"/></g><path data-loose d="" fill="none" stroke="url(#silk'+n+')" stroke-width="11" stroke-linecap="round" style="filter:drop-shadow(0 3px 1px #351c2b75)"/></svg>'}function Wh(n,e,t){let i=[],s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[Math.max(0,r-1)],c=n[Math.min(r+1,n.length-1)],l=c[0]-a[0],u=(c[1]-a[1])*540/420,h=Math.hypot(l,u)||1,m=-u/h,d=l/h*420/540,g=.79+.17*Math.sin(r*2.85+e*.53)+.14*Math.sin(r*5.61+e*1.72),v=Math.min(1,.27+r*.32,.28+(n.length-1-r)*.37),p=t*g*v;i.push([o[0]+m*p,o[1]+d*p]),s.unshift([o[0]-m*p*(.91+.22*Math.sin(r*4.22+e)),o[1]-d*p*(.91+.22*Math.sin(r*4.22+e))])}return[...i,...s]}function R_(n,e,t){let i=Math.max(2,Math.ceil(zc(n,e)/.028));return Array.from({length:i+1},(s,r)=>{let o=r/i,a=Math.sin(Math.PI*o)*.014;return[Ls(n[0],e[0],o)+Math.sin(r*2.31+t)*a,Ls(n[1],e[1],o)+Math.sin(r*1.47+t)*a]})}function mm({host:n,gift:e,pack:t,onChange:i,onSound:s,onOpen:r}){let o=document.createElement("div");o.className="unbox-paper",o.innerHTML='<div class="paper-face"><div id="reveal" class="underwrap"></div><canvas class="wrap-canvas" width="420" height="540" aria-label="Carta del regalo da strappare"></canvas><div class="fiber"></div><div class="silk">'+C_(t)+'</div></div><div class="scrap-field" aria-hidden="true"></div>',n.replaceChildren(o);let a=o.querySelector("canvas"),c=a.getContext("2d"),l=o.querySelector(".silk"),u=o.querySelector(".scrap-field"),h=l.querySelector("[data-bound]"),m=l.querySelector("[data-loose]");a.style.filter="none";let d=document.createElement("canvas"),g=174;d.width=420+g*2,d.height=540+g*2,d.setAttribute("aria-hidden","true"),Object.assign(d.style,{pointerEvents:"none",position:"absolute",width:d.width/420*100+"%",height:d.height/540*100+"%",left:-g/420*100+"%",top:-g/540*100+"%",zIndex:3}),a.parentElement.append(d);let v=d.getContext("2d"),p=document.createElement("canvas");p.width=420,p.height=540,A_(p.getContext("2d"),Math.max(0,t-1));let f=p.toDataURL("image/webp",.78);e.scraps??=[];let _=matchMedia("(prefers-reduced-motion: reduce)").matches,y=null,x=e.scraps.length,I=0,A=0;function V(le){le.length<3||(Oc(c,le),c.globalCompositeOperation="destination-out",c.fill(),c.globalCompositeOperation="source-over")}function R(le=null){if(c.clearRect(0,0,420,540),!e.opened){c.drawImage(p,0,0),c.strokeStyle="#ffefd0",c.lineWidth=4.5;for(let O of e.scraps)Oc(c,O),c.stroke();le&&(Oc(c,le),c.stroke());for(let O of e.scraps)V(O);le&&V(le)}}function b(){let le=0;for(let O=0;O<20;O++)for(let re=0;re<15;re++)e.scraps.some(ce=>Hh((re+.5)/15,(O+.5)/20,ce))&&le++;return le/300}function M(){let le=b();!e.opened&&le>.9&&(e.opened=!0,R(),r()),o.dataset.phase=e.opened?"done":e.ribbon?"paper":"ribbon",o.dataset.progress=String(e.opened?1:le),i(e.opened?100:Math.round(le*100),e.opened,e.ribbon)}function U(le,O,re,ce=!0){if(le.length<3)return;u.childElementCount>15&&u.firstElementChild.remove();let se=document.createElement("i"),Te=le.reduce((ye,ge)=>ye+ge[0],0)/le.length,Ce=le.reduce((ye,ge)=>ye+ge[1],0)/le.length,Ne=(re?.[0]??Te)>.53?1:(re?.[0]??Te)<.47?-1:O%2?1:-1;se.style.clipPath="polygon("+le.map(([ye,ge])=>(ye*100).toFixed(3)+"% "+(ge*100).toFixed(3)+"%").join(",")+")",Object.assign(se.style,{backgroundImage:"url("+f+")",filter:"drop-shadow(1px 3px 2px #331e1c85)",animation:"none",transformOrigin:Te*100+"% "+Ce*100+"%"});let je=(Ne>0?1.13:-.13)-Te,de=ca(.24+O%6*.2,0,1.12)-Ce,_e=(23+O%4*19)*Ne,k=re?"translate("+(re[0]-Te)*55+"%,"+(re[1]-Ce)*55+"%) rotate("+_e*.44+"deg) scale(.92)":"translate(0,0)",ze="translate("+je*100+"%,"+de*100+"%) rotate("+_e+"deg) scale(.72,.58)";se.style.transform=ze,u.append(se),!_&&ce&&se.animate([{transform:k,opacity:.95},{transform:ze,opacity:.93}],{duration:432+O%3*54,easing:"cubic-bezier(.16,.71,.29,1)",fill:"forwards"})}function q(){v.setTransform(1,0,0,1,0,0),v.clearRect(0,0,d.width,d.height)}function W(le,O){if(q(),!O||O.length<3||!le?.moved)return;let re=le.start,ce=le.last,se=O.reduce((Me,Xe)=>Me+Xe[0],0)/O.length*420,Te=O.reduce((Me,Xe)=>Me+Xe[1],0)/O.length*540,Ce=(ce[0]-re[0])*420,Ne=(ce[1]-re[1])*540,je=Math.hypot(Ce,Ne)||1,de=Math.atan2(Ne,Ce),_e=Math.min(1,je/170),k=18+52*_e,ze=Ce/je*(k+je*.2),ye=Ne/je*(k+je*.2)-11;v.save(),v.translate(g+se+ze,g+Te+ye),v.rotate(de),v.scale(-(.42+.24*_e),.88+.1*_e),v.rotate(-de),v.translate(-se,-Te),Oc(v,O),v.shadowColor="#36241491",v.shadowBlur=15,v.shadowOffsetX=4,v.shadowOffsetY=9;let ge=v.createLinearGradient(se-55,Te-65,se+58,Te+78);ge.addColorStop(0,"#c8ac75"),ge.addColorStop(.21,"#eee0bc"),ge.addColorStop(.6,"#fffae7"),ge.addColorStop(.86,"#e3cf9f"),ge.addColorStop(1,"#c1a676"),v.fillStyle=ge,v.fill(),v.shadowBlur=0,v.shadowColor="transparent",v.strokeStyle="#fff6d8",v.lineWidth=2,v.stroke(),v.clip(),v.globalAlpha=.13,v.drawImage(p,0,0),v.globalAlpha=.13,v.strokeStyle="#9f8c65",v.lineWidth=1;for(let Me=-1;Me<30;Me++){let Xe=Me*19;v.beginPath(),v.moveTo(0,Xe),v.quadraticCurveTo(se*.74,Xe-10,420,Xe+9),v.stroke()}v.restore()}function E(le){let O=a.getBoundingClientRect();return[ca((le.clientX-O.left)/O.width,-.26,1.26),ca((le.clientY-O.top)/O.height,-.22,1.22)]}function B(le){return le[0]>=-.035&&le[0]<=1.035&&le[1]>=-.035&&le[1]<=1.035&&!e.scraps.some(O=>Hh(le[0],le[1],O))}function G(le=1,O=[-.14,1.14]){let re=1-le,ce=Ls(O[0]*420,-63,le),se=Ls(O[1]*540,576,le),Te=Ls(210,5,le),Ce=Ls(260,545,le);h.style.opacity=String(Math.max(0,1-le*2.6)),m.style.opacity=String(.84+.16*re),m.setAttribute("d","M"+(Te+21*re)+" "+(Ce-123*re)+" Q"+(Te+(ce-Te)*.39+58*re)+" "+(Ce+(se-Ce)*.28)+" "+ce+" "+se)}function Y(le){if(e.ribbon||e.opened)return;if(e.ribbon=!0,s("nastro"),M(),_){G();return}let O=performance.now();function re(ce){let se=ca((ce-O)/520,0,1);G(E_(se),le),se<1&&o.isConnected&&(A=requestAnimationFrame(re))}cancelAnimationFrame(A),A=requestAnimationFrame(re)}function D(){I||(I=requestAnimationFrame(()=>{if(I=0,!y||!e.ribbon||!y.moved)return;let le=Wh(y.points,x,y.width);R(le),W(y,le)}))}function j(le){if(e.opened||y||le.button>0)return;let O=E(le);!e.ribbon&&Math.abs(O[0]-.51)>.15&&Math.abs(O[1]-.49)>.12||(le.preventDefault(),y={id:le.pointerId,start:O,last:O,points:[O],moved:!1,elapsed:0,width:.104+Math.sin(x*2.42)*.024,hasPaper:e.ribbon&&B(O)},o.setPointerCapture?.(le.pointerId))}function $(le){let O=y;if(!O||le.pointerId!==O.id)return;let re=E(le),ce=zc(O.start,re);if(!e.ribbon){O.last=re,O.moved=ce>.035,O.moved&&G(ca(ce*1.65,0,.62),re),ce>.22&&(Y(re),y=null);return}if(!O.hasPaper){if(!B(re))return;O.hasPaper=!0,O.start=O.last=re,O.points=[re];return}if(ce<.048&&!O.moved)return;let se=zc(O.last,re);if(se<.018)return;O.moved||(O.moved=!0,s("strappo"));let Te=Math.ceil(se/.034);for(let Ce=1;Ce<=Te;Ce++)O.points.push([Ls(O.last[0],re[0],Ce/Te),Ls(O.last[1],re[1],Ce/Te)]);O.points.length>145&&(O.points=O.points.filter((Ce,Ne)=>Ne%2===0)),O.last=re,D()}function Q(le,O){le.length<5||(e.scraps.push(le),U(le,x++,O),R(),M())}function fe(le){let O=y;if(!(!O||le.pointerId!==O.id)){if(y=null,cancelAnimationFrame(I),I=0,q(),!e.ribbon){O.moved&&zc(O.start,O.last)>.11?Y(O.last):(h.style.opacity="1",m.setAttribute("d",""));return}O.moved?Q(Wh(O.points,x,O.width),O.last):R()}}return o.addEventListener("pointerdown",j),o.addEventListener("pointermove",$),o.addEventListener("pointerup",fe),o.addEventListener("pointercancel",fe),o.addEventListener("lostpointercapture",fe),e.ribbon&&G(),e.scraps.slice(-12).forEach((le,O)=>U(le,Math.max(0,x-12)+O,null,!1)),R(),M(),{step(){if(e.opened)return;if(!e.ribbon){Y([.51,.49]);return}let le=.075,O=-1;for(let ce=0;ce<20;ce++){let se=.025+ce*.05,Te=0;for(let Ce=.025;Ce<1;Ce+=.05)e.scraps.some(Ne=>Hh(Ce,se,Ne))||Te++;Te>O&&(O=Te,le=se)}let re=R_([-.15,le],[1.14,le+Math.sin(x)*.023],x);s("strappo"),Q(Wh(re,x,.137),[1.05,le])}}}function gm({guideRead:n,selected:e,name:t,score:i,sent:s,gifts:r,opened:o,christmas:a,actionsOpen:c}){if(!n)return{anchor:"mailbox",button:"start",scene:"Viola e Roby, toccate la cassetta: c\u2019\xE8 una cartolina per voi!",short:"Gira la mia cartolina"};if(!e)return{anchor:"register",button:null,scene:"Viola e Roby, ora scegliete il vostro nome per continuare.",short:"Scegli Viola o Roby"};let l=(h,m)=>({anchor:h?"register":"",button:h,scene:h?"Viola e Roby, continuate la vostra avventura di Natale!":"",short:m}),u=h=>h+(h===1?" azione":" azioni");return i>=3&&!s?l("letter","\xC8 ora di scrivere la tua letterina!"):r>o?a?l("gifts","Scegli un pacco da scartare!"):c&&i<10?l("actions","Pacchi il 25 dicembre. Un\u2019altra azione?"):l("gifts","I pacchi si aprono il 25 dicembre"):c?i<3?l("actions","Letterina: ancora "+u(3-i)):i<5?l("actions","Primo pacco: ancora "+u(5-i)):l(i<10?"actions":null,i<10?"Ogni gentilezza fa arrivare un pacco":"Dieci gentilezze! Buon Natale, "+t+"!"):l(null,r?"Buon Natale, "+t+"!":"Le buone azioni sono finite. Buon Natale!")}function vm(n,e=!1){let t=new URL(n);return t.searchParams.delete("regia"),t.searchParams.delete("slitta"),t.searchParams.set("bottega","1"),t.searchParams.set("intro","1"),e&&t.searchParams.set("prova","1"),t.hash="",t.href}function Xh({boutique:n,demo:e,sleighTour:t,cinema:i,requested:s,reduced:r,seen:o}){return!n||t||i||s==="0"||r?!1:s==="1"||!e&&!o}var ua=n=>n.postcardRevision===1;function ym(n,e=!0,t=ua(n)){return e&&!t?"postcard":"empty"}var xm=n=>{n.postcardRevision=1,n.guideRead=!0};var _m=()=>'<div class="postcard-space"><div class="postcard-turn" data-face="back" data-arrival="true"><div class="postcard-front" aria-hidden="true"><img src="cartolina-fronte-42.webp" alt="Illustrazione originale della cartolina di Babbo Natale"></div><div class="postcard-back"><div class="postcard-hand"><p>Cari Viola e Roby,</p><p>Ogni vostra buona azione accende una luce al Polo Nord. Ditelo a un grande: la segner\xE0 per voi.</p><p>A tre azioni, imbucate la letterina. Alla quinta arriva il primo pacco, poi uno per azione fino alla decima. Si aprono il 25 dicembre!</p><p class="postcard-sign">Con affetto, Babbo Natale</p></div><div class="postcard-route"><img src="francobollo-polo-nord.svg" alt="Francobollo delle Poste del Polo Nord con un abete nella neve"><span class="postmark" aria-hidden="true">POLO NORD<br>25 XII</span><p>A Viola<br>e Roby</p><i></i><i></i><i></i></div></div></div></div><div class="postcard-tools"><button id="turn-postcard" class="quiet" type="button" aria-pressed="false" disabled>\u21BB &nbsp; Mostra il fronte</button></div>';function Mm(n,e=!1){let t=n.querySelector(".postcard-turn"),i=n.querySelector("#turn-postcard");if(!t||!i)return;let s=t.querySelector(".postcard-front"),r=t.querySelector(".postcard-back");function o(){t.dataset.arrival="false",i.disabled=!1}e?o():(t.addEventListener("animationend",o,{once:!0}),setTimeout(o,1360)),i.addEventListener("click",()=>{let a=t.dataset.face!=="front";t.dataset.face=a?"front":"back",s.setAttribute("aria-hidden",String(!a)),r.setAttribute("aria-hidden",String(a)),i.setAttribute("aria-pressed",String(a)),i.textContent=a?"\u21BB  Mostra il messaggio":"\u21BB  Mostra il fronte"})}var mr=["Finire i compiti prima di andare a danza aerea","Non alzare la mano quando i miei compagnetti dimenticano qualcosa","Fare i miei esercizi","Aiutare mamma a sparecchiare la tavola","Sistemare la casa ogni giorno","Terminare il quadretto a punto croce durante le vacanze di Natale","Pulire i giochi del giardino visto che c\u2019\xE8 una bella giornata","Annaffiare le piante di casa","Aiutare mio fratello quando \xE8 in difficolt\xE0","Completare i regali di Natale per la mia famiglia"],fs=mr.length,kc="propositi-2026",qh=(n,e)=>Math.min(fs,(n.previousActionCredit?.[e]??0)+n.actionIds.filter(t=>n.kids[e].done.includes(t)).length);function bm(n,e){if(n.actionRevision===kc)return n;let t=Array.isArray(n.archivedActions)?n.archivedActions:[],i=n.actions.map((r,o)=>({label:r,id:n.actionIds[o]})),s=Math.max(-1,...[...i,...t].map(r=>Number.isSafeInteger(r?.id)?r.id:-1),...e.flatMap(r=>n.kids[r].done.filter(Number.isSafeInteger)));return n.previousActionCredit=Object.fromEntries(e.map(r=>[r,qh(n,r)])),n.archivedActions=[...t,...i],n.actions=[...mr],n.actionIds=mr.map((r,o)=>s+o+1),n.actionRevision=kc,n}var qe=n=>document.querySelector(n),Ti=["Viola","Roby"],P_="Europe/Rome",Zh=new URLSearchParams(location.search),pn=qe("#modal"),qc=qe("#body"),ps=Zh.get("prova")==="1",Am=!1,on=!0,Em=on&&Zh.get("slitta")==="1",Cm=ps?"posta-della-vigilia-prova-v2":"posta-della-vigilia-v1",Rm=ps?sessionStorage:localStorage,I_=()=>({version:1,actionRevision:kc,seen:!1,guideRead:!1,who:Ti[0],actions:[...mr],actionIds:mr.map((n,e)=>e),pin:null,sound:!0,kids:Object.fromEntries(Ti.map(n=>[n,{done:[],earned:0,letter:"",sent:!1,gifts:{}}]))});function L_(n){let e=new Set,t=Array.isArray(n.actionIds)?n.actionIds:[],i=n.actions.flatMap((c,l)=>{let u=Number.isSafeInteger(t[l])&&t[l]>=0?t[l]:l;return typeof c!="string"||!c.trim()||e.has(u)?[]:(e.add(u),[{label:c,id:u,order:l}])}),s=c=>Ti.reduce((l,u)=>l+Number(n.kids[u]?.done?.includes(c)??!1),0),r=Math.max(-1,...i.map(c=>c.id),...Array.isArray(n.archivedActions)?n.archivedActions.map(c=>Number.isSafeInteger(c?.id)?c.id:-1):[]),o=[...i].sort((c,l)=>s(l.id)-s(c.id)||c.order-l.order),a=o.slice(0,fs).sort((c,l)=>c.order-l.order);o.length>fs&&(n.archivedActions=[...Array.isArray(n.archivedActions)?n.archivedActions:[],...o.slice(fs).map(({id:c,label:l})=>({id:c,label:l}))]);for(let c=a.length;c<fs;c++)a.push({label:mr[c],id:r+c+1});return n.actions=a.map(c=>c.label),n.actionIds=a.map(c=>c.id),n}var Oe=I_(),so=!1,Ds=null,Oi=!1,ki=!1,zi=!1,Yh="",Dn=null,Ln=0,Sm,Gc=!0;try{let n=Rm.getItem(Cm);if(n){let e=JSON.parse(n);e.version===1&&e.kids&&Array.isArray(e.actions)&&Ti.includes(e.who)&&(Oe=bm(L_(e),Ti),Oe.guideRead??=Oe.seen,ki=ps&&!!e.demoDay)}}catch{Gc=!1}var Pm=()=>{let n=new Intl.DateTimeFormat("it-IT",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:P_}).formatToParts(new Date);return["year","month","day"].map(e=>n.find(t=>t.type===e).value).join("-")},gr=()=>ps||Ds!==null,Im="2026-12-25",Hc=()=>gr()?ki:Pm()>=Im,to=()=>gr()||Pm()<=Im;function Vi(n){let e=qe("#toast");e.textContent=n,e.classList.add("shown"),clearTimeout(Sm),Sm=setTimeout(()=>e.classList.remove("shown"),3100)}function fi(){if(Ds)return!0;try{return ps&&(Oe.demoDay=ki),Rm.setItem(Cm,JSON.stringify(Oe)),Gc=!0,!0}catch{return Gc=!1,Vi("Questo browser non riesce a salvare i progressi."),!1}}var Gi=(n=Oe.who)=>Oe.kids[n],Xn=(n=Oe.who)=>qh(Oe,n),Hi=(n=Oe.who)=>Math.max(0,Xn(n)-4),io=n=>String(n??"").replace(/[<>&"']/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[e]),D_=n=>'<p class="kicker">'+n+"</p>";function Lm(){let n=Oe.who,e=Hi(),t=Gi();return gm({guideRead:on?Xi:Oe.guideRead,selected:Oe.seen,name:n,score:Xn(),sent:t.sent,gifts:e,opened:Array.from({length:e},(i,s)=>t.gifts[s+1]?.opened).filter(Boolean).length,christmas:Hc(),actionsOpen:to()})}var Dm=!1;try{Dm=sessionStorage.getItem("vigilia-intro-33")==="seen"}catch{}var Um={boutique:on,demo:ps,sleighTour:Em,cinema:Am,requested:Zh.get("intro"),seen:Dm},Jh=Xh({...Um,reduced:!1}),no=null,Xi=on&&ua(Oe)&&!Jh,Vc=!1;function vr(){let n=qe("#santa-cue");if(!n)return;let e=Lm(),t=pn.open||zi?"":no?"delivery":e.anchor,i=t?no==="package"?"Tocca il pacco sullo sportello.":no==="postcard"?"Viola e Roby, toccate la cartolina sullo sportello.":no?"Tocca la busta per aprirla.":e.scene:"",s=n.querySelector("span"),r=s.textContent;n.dataset.anchor!==t&&(n.dataset.anchor=t),i||Bi(n,!1),document.body.classList.contains("no-webgl")&&n.dataset.anchor!=="delivery"&&Bi(n,!1),i&&r!==i&&(s.textContent=i,r&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(s.getAnimations?.().forEach(o=>o.cancel()),s.animate?.([{opacity:.32,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],{duration:270,easing:"cubic-bezier(.22,.7,.21,1)"})))}function ei(){document.body.classList.toggle("post-seen",Oe.seen),document.body.classList.toggle("first-post-opened",!on||Xi),qe("#boardFace").inert=on&&!Xi;let n=Oe.who,e=Xn(),t=Hi();qe("#profiles").hidden=!on&&!Oe.seen,Ti.forEach(s=>qe("#"+s).setAttribute("aria-pressed",String(Oe.seen&&s===n))),qe("#score").textContent=Oe.seen?e:"\u2013",qe("#count").textContent=Oe.seen?t:"\u2013",qe("#stars").textContent="\u2605".repeat(Math.min(5,e))+"\u2606".repeat(Math.max(0,5-e));let i=Lm();qe("#next").textContent=i.short,qe("#boardFace").dataset.santaNext=i.button??"",qe("#letter").textContent=Gi().sent?"Lettera spedita":"La mia letterina",Dn?.setGifts(t),qe("#sound").setAttribute("aria-pressed",String(Oe.sound)),qe("#sound").setAttribute("aria-label",(Oe.sound?"Disattiva":"Attiva")+" suono"),so&&O_(),vr()}function Wi(n,e,t){Yh=n,Ln++,pn.dataset.view=n,qc.innerHTML=D_(n==="adult"?"Area riservata \xB7 Ufficio dei grandi":"Ufficio postale \xB7 Polo Nord")+'<h2 id="modal-title">'+e+"</h2>"+t,pn.open||pn.showModal(),pn.scrollTop=0,pn.scrollLeft=0,vr()}function an(n,e){qe(n).addEventListener("click",e)}an("#close",()=>pn.close());pn.addEventListener("close",()=>{Yh==="postcard"&&on&&!Xi&&ua(Oe)&&(Xi=!0,ei(),Dn?.unlockRegister(),Dn||(Bi(qe("#flat-register-magic"),!0,matchMedia("(prefers-reduced-motion: reduce)").matches,Fc,1.35),document.body.classList.add("first-register-reveal"))),Yh="",delete pn.dataset.view,Ln++,Oi=!1,Dn?.close(),document.body.classList.remove("flap-open","flap-opening"),vr()});window.addEventListener("pagehide",()=>Oi=!1);var da=(n=0)=>{n&&di("campana")};an("#sound",()=>{Oe.sound=!Oe.sound,Bc(Oe.sound),fi(),ei(),Oe.sound&&di("campana")});Oe.sound&&document.addEventListener("pointerup",function n(e){e.target.closest("#sound")||(document.removeEventListener("pointerup",n),Oe.sound&&Bc(!0))},{passive:!0});function Nm(){ua(Oe)||(xm(Oe),fi());let e=_m()+'<div class="form-row santa-choose"><button id="beginV" class="cta">Sono Viola</button><button id="beginR" class="cta">Sono Roby</button></div>'+'<details class="settings"><summary>Le 10 buone azioni</summary><ol class="actions-list">'+Oe.actions.map(t=>"<li>"+io(t)+"</li>").join("")+"</ol></details>";ei(),Wi("postcard","Una cartolina da Babbo Natale",e),Mm(qc,matchMedia("(prefers-reduced-motion: reduce)").matches);for(let[t,i]of[["#beginV","Viola"],["#beginR","Roby"]])an(t,()=>{Oe.seen=!0,Oe.who=i,fi(),ei(),pn.close(),da(1)})}var qi=null;function yr(n,e="letter"){if(zi||qi||pn.open||on&&!Xi&&e!=="guide")return;Vc=!1,zi=!0,vr();let t=qe("#delivery"),i=qe("#stage"),s=qe("#read-envelope");di("sportello");let r=()=>new Promise(o=>{let a=matchMedia("(prefers-reduced-motion: reduce)").matches;t.classList.remove("flying","waiting","gift","postcard"),t.offsetWidth,t.classList.toggle("gift",e==="gift"),t.classList.toggle("postcard",e==="guide"),i.classList.add("arrival"),document.body.classList.add("flap-opening"),setTimeout(()=>{document.body.classList.add("flap-open"),e!=="guide"&&di("busta")},a?68:415),e!=="guide"&&t.classList.add("flying"),setTimeout(()=>{t.classList.remove("flying"),t.classList.add("waiting"),i.classList.remove("arrival"),o()},a?272:e==="guide"?850:1480)});(Dn?.invite(e,()=>{e!=="guide"&&di("busta")})??r()).then(()=>{zi=!1,qi=n,no=e==="gift"&&Hi()>0?"package":e==="guide"?"postcard":"envelope";let o=e==="gift"?"Guarda i pacchi":e==="guide"?"Gira la cartolina di Babbo Natale":"Apri la busta";s.setAttribute("aria-label",o),s.querySelector("span").textContent=o,s.hidden=!1,vr()}).catch(()=>{zi=!1,vr()})}function Fm(n){let e=qi,t=qe("#read-envelope").getBoundingClientRect(),i=Dn?.deliveryAnchor();if(qi=null,no=null,vr(),qe("#read-envelope").hidden=!0,qe("#delivery").classList.remove("waiting","flying","gift","postcard"),Dn?.read(),n&&e){di("lettera");let s=(i?.[0]??t.left+t.width*.5)-window.innerWidth*.5,r=(i?.[1]??t.top+t.height*.5)-window.innerHeight*.5;pn.style.setProperty("--letter-dx",s+"px"),pn.style.setProperty("--letter-dy",r+"px"),e()}else Dn?.close(),document.body.classList.remove("flap-open","flap-opening")}an("#read-envelope",()=>Fm(!0));document.addEventListener("keydown",n=>{n.key==="Escape"&&qi&&Fm(!1)});an("#start",()=>yr(Nm,"guide"));for(let n of Ti)an("#"+n,()=>{Oe.who=n,Oe.seen=!0,fi(),ei(),da()});var $h=n=>()=>{if(!Oe.seen){Vi("Scegli Viola o Roby sul pannello.");return}n()},Bm=n=>Oe.previousActionCredit?.[n]?'<p class="adult-note">Nel totale ci sono anche '+Oe.previousActionCredit[n]+" azioni della lista precedente.</p>":"";function Kh(){let n=Oe.who;Wi("actions","Le buone azioni di "+n,'<p class="status">'+Xn()+" su 10 confermate.</p>"+Bm(n)+'<p class="santa-whisper"><b>Babbo Natale:</b> scegli una gentilezza dalla lista. Quando l\u2019hai fatta, raccontala a un grande: la segner\xE0 lui o lei.</p><ul class="actions-list">'+Oe.actions.map((e,t)=>"<li>"+(Gi().done.includes(Oe.actionIds[t])?"\u2605":"\u2606")+" &nbsp; "+io(e)+"</li>").join("")+"</ul>")}an("#actions",$h(()=>yr(Kh)));function jh(){let n=Oe.who,e=Gi();if(Xn()<3&&!e.sent){Wi("locked","La cassetta \xE8 ancora chiusa","<p>Fai brillare <b>3 buone azioni</b> per poter imbucare la tua letterina. Ne hai "+Xn()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),an("#todolist",Kh);return}if(e.sent){Wi("letter","\xC8 partita per il Polo Nord",'<p class="status">\u2726 &nbsp; Lettera di '+n+' imbucata.</p><p style="white-space:pre-wrap">'+io(e.letter)+'</p><p class="script">Con affetto, '+n+'</p><p class="adult-note">La letterina resta qui nel gioco, non viene inviata online.</p>');return}Wi("letter","Caro Babbo Natale\u2026",'<form id="compose"><label for="message">Che cosa vorresti trovare sotto l\u2019albero, '+n+'?</label><textarea id="message" maxlength="1600" required placeholder="Quest\u2019anno per Natale mi piacerebbe\u2026">'+io(e.letter)+'</textarea><p class="script">Con affetto, '+n+'</p><button class="cta" type="submit">\u2709 &nbsp; Imbuca la letterina</button></form>'),qe("#message").addEventListener("input",t=>{e.letter=t.target.value,fi()}),qe("#compose").onsubmit=t=>{t.preventDefault();let i=qe("#message").value.trim();if(!i){qe("#message").focus();return}if(Xn(n)<3){jh();return}e.letter=i,e.sent=!0,fi(),pn.close(),Dn?.send(),di("busta"),Vi("La letterina di "+n+" \xE8 stata imbucata!"),ei()}}an("#letter",$h(()=>yr(jh)));function Wc(){let n=Oe.who,e=Hi();Wi("presents","I pacchi di "+n,e?"<p>"+(Hc()?"\xC8 Natale! Puoi togliere il nastro e strappare la carta di ciascun pacco.":"La cassetta li custodisce fino al 25 dicembre. Niente sbirciatine!")+'</p><div class="presents">'+Array.from({length:e},(t,i)=>'<button class="giftcard" data-pack="'+(i+1)+'"><span class="tinygift" aria-hidden="true">\u2726</span><strong>Pacco '+(i+1)+"</strong><small>"+(Gi().gifts[i+1]?.opened?"Scartato":Hc()?"Da scartare":"Sigillato \xB7 25 dic")+"</small></button>").join("")+"</div>":"<p>Il primo pacco arriva alla <b>quinta buona azione</b>. Per ora ne hai "+Xn()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),e?qc.querySelectorAll("[data-pack]").forEach(t=>t.onclick=()=>F_(n,+t.dataset.pack)):an("#todolist",Kh)}an("#gifts",$h(()=>yr(Wc,"gift")));an("#mailbox",()=>{if(!(zi||qi||pn.open)){if(ym(Oe,on,Xi)==="postcard"||!on&&!Oe.guideRead){yr(Nm,"guide");return}if(!on){Hi()>0?yr(Wc,"gift"):yr(jh);return}Vc=!Vc,di("sportello"),Dn?Dn.toggleEmpty():document.body.classList.toggle("flap-open",Vc)}});var U_;function N_(){return U_??=new Promise((n,e)=>{let t=indexedDB.open(ps?"posta-della-vigilia-foto-prova-v2":"posta-della-vigilia-foto",1);t.onupgradeneeded=()=>t.result.createObjectStore("photos"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function ha(n,e,t){if(Ds)return;let i=await N_();return new Promise((s,r)=>{let o=i.transaction("photos",n==="get"?"readonly":"readwrite"),a=o.objectStore("photos"),c=n==="get"?a.get(e):n==="put"?a.put(t,e):a.delete(e);o.oncomplete=()=>s(c.result),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Qh="Roby-1";function Om(n,e){return on&&n===Qh&&e===void 0}function F_(n,e){if(e<1||e>Hi(n)||!Hc()){Wi("xmas","Solo il 25 dicembre",'<p>Questo pacco non si pu\xF2 ancora scartare. Torna il giorno di Natale!</p><button id="back-presents" class="cta">Torna ai pacchi</button>'),an("#back-presents",Wc);return}let t=Gi(n).gifts[e]??={ribbon:!1,pieces:[],opened:!1};Wi("gift","Pacco "+e+" per "+n,'<div class="packing-counter"><div id="packing-wrap"></div></div><p class="center" id="gift-status" aria-live="polite"></p><div class="form-row"><button id="step-gift" class="cta"></button><button id="back-presents" class="quiet">Torna ai pacchi</button></div>');let i=Ln,s=qe("#step-gift"),r=qe("#gift-status"),o=mm({host:qe("#packing-wrap"),gift:t,pack:e,onChange(l,u,h){s.hidden=u,s.textContent=h?"Strappa un lembo":"Sf\xECla il nastro",r.textContent=u?"Buon Natale, "+n+"!":h?"Babbo Natale: prendi un lembo di carta e tira. "+l+"% scartato.":"Babbo Natale: tira il nastro in diagonale.",fi(),u&&ei()},onSound:di,onOpen(){Dn?.ping(),da(2),on&&n+"-"+e===Qh&&queueMicrotask(c)}});s.onclick=()=>o.step(),an("#back-presents",Wc);let a=qe("#reveal");async function c(){a.textContent="\u2726";try{let l=await ha("get",n+"-"+e);if(i!==Ln||!a.isConnected)return;if(l){let u=new Image,h=URL.createObjectURL(l);u.alt="Il regalo di "+n,u.onload=()=>URL.revokeObjectURL(h),u.onerror=()=>URL.revokeObjectURL(h),u.src=h,a.replaceChildren(u)}else if(Om(n+"-"+e,l)){if(!t.opened)return;let u=new Image;u.alt="Il regalo di Roby",u.src="doni/pacco-invernale-01.jpg",a.replaceChildren(u)}else if(gr()){let u=new Image;u.alt="Il trenino di Natale, regalo dimostrativo",u.src="trenino.svg",a.replaceChildren(u)}else a.textContent="Una sorpresa ti aspetta!"}catch{a.textContent="Una sorpresa ti aspetta!"}}c()}async function Tm(n,e){let t=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e+"|"+n));return Array.from(new Uint8Array(t),i=>i.toString(16).padStart(2,"0")).join("")}function B_(){Oi=!1;let n=!Oe.pin;Wi("adult",n?"Scegli il PIN dei grandi":"Entra nell\u2019area adulti","<p>"+(n?"Imposta un PIN di 4\u20138 cifre per separare i comandi dei grandi dal gioco.":"Inserisci il PIN per confermare le buone azioni e preparare i doni.")+'</p><form id="auth"><label for="pin">PIN</label><input id="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required autocomplete="off"><button type="submit" class="cta">'+(n?"Imposta PIN":"Entra")+'</button><p id="pin-msg" role="status"></p></form><p class="adult-note">Le lettere, le immagini e i progressi restano in questo browser. Usa lo stesso dispositivo e browser quando giocate. Il PIN evita modifiche accidentali, non \xE8 un account separato.</p>'),qe("#auth").onsubmit=async e=>{e.preventDefault();let t=Ln,i=qe("#pin").value,s=qe("#pin-msg");try{if(n){let r=crypto.randomUUID(),o=await Tm(i,r);if(t!==Ln)return;if(Oe.pin={salt:r,hash:o},!fi()){Oe.pin=null,s.textContent="Salvataggio non disponibile.";return}}else if(await Tm(i,Oe.pin.salt)!==Oe.pin.hash){t===Ln&&(s.textContent="PIN non corretto.");return}if(t!==Ln)return;Oi=!0,Xc(Oe.who)}catch{t===Ln&&(s.textContent="Non riesco a salvare il PIN in questo browser.")}}}function zm(){if(pn.open||qi||zi||!so)return!1;if(!ps&&!Ds){Ds=Oe,Oe=structuredClone(Oe),Oe.pin=null,ki=!1;for(let n of Ti)Oe.kids[n].gifts={}}return!0}function km(){if(!Ds)return;let n=Oe.sound;Oe=Ds,Ds=null,ki=!1,n!==Oe.sound&&Bc(Oe.sound)}function ed(n){if(!on||!Xi||pn.open||qi||zi)return;so=n,n||km();let e=qe("#boardFace");e.dataset.panel=n?"parents":"kids",e.setAttribute("aria-label",n?"Pannello Genitori":"Pannello Bambini"),qe("#parent-back").hidden=!n,qe("#parent-sim-board").hidden=!n,ei(),qe(n?"#parent-demo-action":"#adult").focus({preventScroll:!0})}function O_(){qe("#boardFace").dataset.simulation=String(gr()),qe("#parent-demo-action").disabled=Oe.seen&&Xn()>=fs,qe("#parent-demo-day").setAttribute("aria-pressed",String(gr()&&ki)),qe("#parent-demo-day").textContent=gr()&&ki?"Prima di Natale":"Simula il 25/12"}function wm(){ps?(Oi=!0,Xc(Oe.who)):B_()}an("#adult",()=>{if(!on){wm();return}if(!so){ed(!0);return}pn.open||qi||zi||(km(),ei(),wm())});an("#parent-back",()=>ed(!1));an("#parent-demo-action",()=>{if(!so)return;if(!Oe.seen){Vi("Scegli Viola o Roby per simulare una buona azione.");return}if(!zm())return;let n=Oe.who,e=Gi(n),t=Oe.actionIds.findIndex(s=>!e.done.includes(s));if(t<0||Xn(n)>=fs)return;e.done.push(Oe.actionIds[t]),fi(),ei();let i=Xn(n);Vi(i===3?n+" pu\xF2 imbucare la letterina nella prova.":i>=5?"Prova: "+n+" ha conquistato il pacco "+Hi(n)+"!":"Buona azione simulata: "+i),i>=5&&(Dn?.ping(),da(1))});an("#parent-demo-day",()=>{zm()&&(ki=!ki,fi(),ei(),Vi(ki?"Nella prova \xE8 il 25 dicembre.":"Nella prova non \xE8 ancora Natale."))});function z_(){let n=vm(location.href);n===location.href?location.reload():location.replace(n)}an("#replay-story",z_);document.addEventListener("keydown",n=>{n.key==="Escape"&&so&&!pn.open&&!qi&&!zi&&(n.preventDefault(),ed(!1))});function Xc(n){if(!Oi)return;let e=Gi(n),t=fs-4,i=Hi(n),s=Oe.actions.map((u,h)=>({label:u,i:h})).filter(({i:u})=>Ti.every(h=>!Gi(h).done.includes(Oe.actionIds[u]))),r=s.length&&to()?'<form id="extra"><label for="action-slot">Scegli una gentilezza non ancora confermata</label><select id="action-slot">'+s.map(({label:u,i:h})=>'<option value="'+h+'">'+(h+1)+". "+io(u)+"</option>").join("")+'</select><label for="new-action">Testo della buona azione (vale per entrambi)</label><input id="new-action" maxlength="100" required><button type="submit" class="quiet">Salva modifica</button></form>':'<p class="adult-note">La lista contiene sempre 10 azioni. Le azioni gi\xE0 confermate non si modificano.</p>';Wi("adult","Il registro di "+n,'<div class="form-row">'+Ti.map(u=>'<button class="'+(u===n?"cta":"quiet")+'" data-admin="'+u+'">'+u+"</button>").join("")+'</div><p class="status" id="parent-stats">'+Xn(n)+" azioni confermate \xB7 "+i+" pacchi conquistati</p>"+Bm(n)+(to()?"":"<p>La raccolta delle buone azioni \xE8 terminata a Natale.</p>")+'<ul class="actions-list" id="checklist">'+Oe.actions.map((u,h)=>'<li><label><input type="checkbox" data-index="'+h+'" '+(e.done.includes(Oe.actionIds[h])?"checked ":"")+(to()?"":"disabled")+">"+io(u)+"</label></li>").join("")+'</ul><details class="settings"><summary>Personalizza i doni</summary><p class="adult-note">Carica o sostituisci una foto anche prima che il pacco sia conquistato. Comparir\xE0 solo una volta scartato a Natale.</p><label for="gift-id">Pacco per '+n+'</label><select id="gift-id">'+Array.from({length:t},(u,h)=>'<option value="'+(h+1)+'">Pacco '+(h+1)+" \xB7 "+(h+5)+" azioni</option>").join("")+'</select><label class="upload" for="upload">Immagine del regalo</label><input id="upload" type="file" accept="image/*"><button id="remove-photo" class="quiet">Rimuovi foto</button><p id="upload-msg" role="status"></p></details><details class="settings"><summary>Personalizza le buone azioni</summary>'+r+'</details><p class="adult-note">Progressi e foto sono salvati solo su questo browser. Nessun contenuto viene spedito al Polo Nord o pubblicato.</p>');let o=Ln;qc.querySelectorAll("[data-admin]").forEach(u=>u.onclick=()=>Xc(u.dataset.admin)),qe("#checklist").onchange=u=>{if(!Oi||!to()||u.target.dataset.index===void 0)return;let h=Oe.actionIds[+u.target.dataset.index];if(h===void 0)return;let m=Hi(n),d=e.done.includes(h);u.target.checked&&!d&&e.done.push(h),!u.target.checked&&d&&(e.done=e.done.filter(v=>v!==h));let g=Hi(n);g>m&&(Dn?.ping(),da(1),Vi(n+" ha conquistato il pacco "+g+"!")),Xn(n)===3&&u.target.checked&&!d&&Vi(n+" pu\xF2 imbucare la sua letterina."),fi(),ei(),qe("#parent-stats").textContent=Xn(n)+" azioni confermate \xB7 "+g+" pacchi conquistati"};let a=()=>n+"-"+qe("#gift-id").value;async function c(){let u=a();try{let h=await ha("get",u);o===Ln&&u===a()&&(qe("#upload-msg").textContent=h?"Foto presente.":Om(u,h)?"Foto del regalo gi\xE0 pronta.":"Nessuna foto ancora caricata.")}catch{o===Ln&&(qe("#upload-msg").textContent="Foto non accessibili su questo browser.")}}qe("#gift-id").onchange=c,c(),qe("#upload").onchange=async u=>{let h=u.target.files[0];if(!h||!Oi)return;let m=a();try{if(h.size>28e6)throw Error("size");let d=await k_(h);await ha("put",m,d),o===Ln&&(m===a()&&(qe("#upload-msg").textContent="Foto salvata per il pacco "+m.split("-").at(-1)+"."),u.target.value="")}catch{o===Ln&&(qe("#upload-msg").textContent="Non riesco a leggere questa immagine. Prova con un JPG o PNG sotto 28 MB.")}},an("#remove-photo",async()=>{if(!Oi)return;let u=a();try{on&&u===Qh&&!gr()?await ha("put",u,!1):await ha("delete",u),o===Ln&&c()}catch{o===Ln&&(qe("#upload-msg").textContent="Non sono riuscito a rimuovere la foto.")}});let l=qe("#extra");if(l){let u=qe("#action-slot"),h=qe("#new-action"),m=()=>{h.value=Oe.actions[+u.value]??""};u.onchange=m,m(),l.onsubmit=d=>{if(d.preventDefault(),!Oi||!to())return;let g=+u.value,v=Oe.actionIds[g],p=h.value.trim();!p||v===void 0||Ti.some(f=>Gi(f).done.includes(v))||(Oe.actions[g]=p,fi(),Xc(n),Vi("Buona azione aggiornata."))}}}async function k_(n){let e=URL.createObjectURL(n);try{let t=new Image;t.src=e,await t.decode();let i=720/Math.max(t.naturalWidth,t.naturalHeight),s=Math.min(1,i),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t.naturalWidth*s)),r.height=Math.max(1,Math.round(t.naturalHeight*s));let o=r.getContext("2d");return o.fillStyle="#ffefd5",o.fillRect(0,0,r.width,r.height),o.drawImage(t,0,0,r.width,r.height),await new Promise((a,c)=>r.toBlob(l=>l?a(l):c(Error("image")),"image/jpeg",.87))}finally{URL.revokeObjectURL(e)}}function V_(){fetch(on?"layout-bottega.json?v=24":"layout.json?v=11").then(n=>n.ok?n.json():Promise.reject()).then(n=>{function e(){let t=window.innerWidth,i=window.innerHeight,s=n[t<760||t/i<.92?"-mobile":"desktop"];if(!s?.board)return;let r=s.w,o=s.h,a=m=>m.map(([d,g])=>[d*t/r,g*i/o]);function c(m,d,g,v){if(!d)return;let[[p,f],[_,y],[x,I],[A,V]]=a(d),R=_-x,b=A-x,M=p-_+x-A,U=y-I,q=V-I,W=f-y+I-V,E=R*q-b*U;if(!E)return;let B=(M*q-b*W)/E,G=(R*W-M*U)/E;qe(m).style.transform="matrix3d("+[(_-p+B*_)/g,(y-f+B*y)/g,0,B/g,(A-p+G*A)/v,(V-f+G*V)/v,0,G/v,0,0,1,0,p,f,0,1].join(",")+")"}c("#boardFace",s.board,440,290);let l=qe("#santa-cue"),u=(m,d,g)=>{!l||l.dataset.anchor!==m||(l.style.setProperty("--pin-x",Math.max(91,Math.min(t-91,d))+"px"),l.style.setProperty("--pin-y",Math.max(90,Math.min(i-85,g))+"px"),l.dataset.position="anchored")};function h(){let m=document.body.classList.contains("flap-open"),d=s[m?"flapOpen":"flapShape"];if(!d?.length)return;let g=a(d),v=g.map(R=>R[0]),p=g.map(R=>R[1]),f=Math.min(...v),_=Math.max(...v),y=Math.min(...p),x=Math.max(...p),I=qe("#mailbox");Object.assign(I.style,{left:f+"px",top:y+"px",width:_-f+"px",height:x-y+"px",transform:"none",clipPath:"polygon("+g.map(R=>[R[0]-f,R[1]-y].map(b=>b.toFixed(2)+"px").join(" ")).join(",")+")"});let A=(f+_)*.5,V=(y+x)*.5;qe("#read-envelope").style.left=A+"px",qe("#read-envelope").style.top=V+"px",qe("#delivery").style.left=A+"px",qe("#delivery").style.top=V+"px",u("mailbox",A,V),u("delivery",A,V),Bi(l,m&&l?.dataset.anchor==="delivery",matchMedia("(prefers-reduced-motion: reduce)").matches,Fc)}document.body.classList.add("aligned-flat"),document.body.classList.toggle("fallback-portrait",s===n["-mobile"]),h(),window.flatFlap&&window.flatFlap.disconnect(),window.flatFlap=new MutationObserver(h),window.flatFlap.observe(document.body,{attributes:!0,attributeFilter:["class"]}),l&&window.flatFlap.observe(l,{attributes:!0,attributeFilter:["data-anchor"]})}e(),window.addEventListener("resize",e,{passive:!0})}).catch(()=>{})}on&&document.body.classList.add("boutique-mode");var G_=Xh({...Um,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches});try{Dn=dm(qe("#canvas"),{cinema:Am,boutique:on,sleighTour:Em,intro:G_,openingShot:Jh||!Xi,registerEnabled:Xi,onMagic:Fc,asset:n=>/^bottega\/(vetrina|fianco)-(sinistra|destra|sinistro|destro)\.webp$/.test(n)?n+"?v=26":n}),window.sceneStats=()=>Dn.stats(),document.body.classList.add("physical-ui"),document.documentElement.classList.add("scene-viewport")}catch{document.body.classList.add("no-webgl"),V_()}if(Jh)try{sessionStorage.setItem("vigilia-intro-33","seen")}catch{}ei();Gc||Vi("La memoria di questo browser non \xE8 disponibile.");})();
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
