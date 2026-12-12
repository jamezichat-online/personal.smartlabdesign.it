(()=>{var Pl="172";var df=0,Qu=1,ff=2;var eh=1,Il=2,Li=3,is=0,_n=1,Nt=2,ls=0,Hs=1,Mi=2,th=3,nh=4,pf=5,Ts=100,mf=101,gf=102,vf=103,yf=104,xf=200,_f=201,Mf=202,bf=203,sl=204,rl=205,Sf=206,Tf=207,wf=208,Af=209,Ef=210,Cf=211,Rf=212,Pf=213,If=214,Ll=0,Dl=1,Ul=2,Ws=3,Nl=4,Fl=5,Bl=6,Ol=7,ih=0,Lf=1,Df=2,cs=0,Uf=1,Nf=2,Ff=3,zl=4,Bf=5,Of=6,zf=7;var sh=300,ir=301,sr=302,kl=303,Vl=304,Qo=306,ti=1e3,Ci=1001,ol=1002,On=1003,kf=1004;var ea=1005;var xn=1006,Gl=1007;var Rs=1008;var Vn=1009,rh=1010,oh=1011,Jr=1012,Hl=1013,Di=1014,bi=1015,Ui=1016,Wl=1017,Xl=1018,rr=1020,ah=35902,lh=1021,ch=1022,li=1023,uh=1024,hh=1025,Gs=1026,Xs=1027,ql=1028,Yl=1029,dh=1030,Zl=1031;var Jl=1033,ta=33776,na=33777,ia=33778,sa=33779,$l=35840,Kl=35841,jl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,lc=37813,cc=37814,uc=37815,hc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,ra=36492,vc=36494,yc=36495,fh=36283,xc=36284,_c=36285,Mc=36286;var Ao=2300,al=2301,il=2302,ku=2400,Vu=2401,Gu=2402;var Vf=3200,Gf=3201;var ph=0,Hf=1,Jn="",Mt="srgb",qs="srgb-linear",Eo="linear",zt="srgb";var Vs=7680;var Hu=519,Wf=512,Xf=513,qf=514,mh=515,Yf=516,Zf=517,Jf=518,$f=519,ll=35044;var gh="300 es",Ri=2e3,Co=2001,ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ld=1234567,bo=Math.PI/180,Ys=180/Math.PI;function Pi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function vh(n,e){return(n%e+e)%e}function y0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function x0(n,e,t){return n!==e?(t-n)/(e-n):0}function So(n,e,t){return(1-t)*n+t*e}function _0(n,e,t,i){return So(n,e,1-Math.exp(-t*i))}function M0(n,e=1){return e-Math.abs(vh(n,e*2)-e)}function b0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function S0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function T0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function w0(n,e){return n+Math.random()*(e-n)}function A0(n){return n*(.5-Math.random())}function E0(n){n!==void 0&&(Ld=n);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function C0(n){return n*bo}function R0(n){return n*Ys}function P0(n){return(n&n-1)===0&&n!==0}function I0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function L0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function D0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),m=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*m,a*l);break;case"YZY":n.set(c*m,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*m,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ci={DEG2RAD:bo,RAD2DEG:Ys,generateUUID:Pi,clamp:pt,euclideanModulo:vh,mapLinear:y0,inverseLerp:x0,lerp:So,damp:_0,pingpong:M0,smoothstep:b0,smootherstep:S0,randInt:T0,randFloat:w0,randFloatSpread:A0,seededRandom:E0,degToRad:C0,radToDeg:R0,isPowerOfTwo:P0,ceilPowerOfTwo:I0,floorPowerOfTwo:L0,setQuaternionFromProperEuler:D0,normalize:Bt,denormalize:vi},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],m=i[2],f=i[5],g=i[8],v=s[0],p=s[3],h=s[6],x=s[1],y=s[4],_=s[7],C=s[2],w=s[5],F=s[8];return r[0]=o*v+a*x+c*C,r[3]=o*p+a*y+c*w,r[6]=o*h+a*_+c*F,r[1]=l*v+u*x+d*C,r[4]=l*p+u*y+d*w,r[7]=l*h+u*_+d*F,r[2]=m*v+f*x+g*C,r[5]=m*p+f*y+g*w,r[8]=m*h+f*_+g*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,m=a*c-u*r,f=l*r-o*c,g=t*d+i*m+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=m*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pu.makeScale(e,t)),this}rotate(e){return this.premultiply(pu.makeRotation(-e)),this}translate(e,t){return this.premultiply(pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pu=new dt;function yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kf(){let n=zr("canvas");return n.style.display="block",n}var Dd={};function or(n){n in Dd||(Dd[n]=!0,console.warn(n))}function jf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Qf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ep(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ud=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U0(){let n={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Eo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qs]:{primaries:e,whitePoint:i,transfer:Eo,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),n}var Ct=U0();function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,cl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_r===void 0&&(_r=zr("canvas")),_r.width=e.width,_r.height=e.height;let i=_r.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ts(t[i]/255)*255):t[i]=ts(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},N0=0,Ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mu(s[o].image)):r.push(mu(s[o]))}else r=mu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F0=0,Cn=class n extends ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ci,s=Ci,r=xn,o=Rs,a=li,c=Vn,l=n.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Pi(),this.name="",this.source=new Ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ti:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ti:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=sh;Cn.DEFAULT_ANISOTROPY=1;var Ot=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],m=c[1],f=c[5],g=c[9],v=c[2],p=c[6],h=c[10];if(Math.abs(u-m)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,C=(h+1)/2,w=(u+m)/4,F=(d+v)/4,I=(g+p)/4;return y>_&&y>C?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=F/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=I/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=F/r,s=I/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(m-u)*(m-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-v)/x,this.z=(m-u)/x,this.w=Math.acos((l+f+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends ss{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Ro(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Po=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],m=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=m,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==m||l!==f||u!==g){let p=1-a,h=c*m+l*f+u*g+d*v,x=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let C=Math.sqrt(y),w=Math.atan2(C,h*x);p=Math.sin(p*w)/C,a=Math.sin(a*w)/C}let _=a*x;if(c=c*p+m*_,l=l*p+f*_,u=u*p+g*_,d=d*p+v*_,p===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=C,l*=C,u*=C,d*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],m=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*m,e[t+1]=c*g+u*m+l*d-a*f,e[t+2]=l*g+u*f+a*m-c*d,e[t+3]=u*g-a*d-c*m-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),m=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=m*u*d+l*f*g,this._y=l*f*d-m*u*g,this._z=l*u*g+m*f*d,this._w=l*u*d-m*f*g;break;case"YXZ":this._x=m*u*d+l*f*g,this._y=l*f*d-m*u*g,this._z=l*u*g-m*f*d,this._w=l*u*d+m*f*g;break;case"ZXY":this._x=m*u*d-l*f*g,this._y=l*f*d+m*u*g,this._z=l*u*g+m*f*d,this._w=l*u*d-m*f*g;break;case"ZYX":this._x=m*u*d-l*f*g,this._y=l*f*d+m*u*g,this._z=l*u*g-m*f*d,this._w=l*u*d+m*f*g;break;case"YZX":this._x=m*u*d+l*f*g,this._y=l*f*d+m*u*g,this._z=l*u*g-m*f*d,this._w=l*u*d-m*f*g;break;case"XZY":this._x=m*u*d-l*f*g,this._y=l*f*d-m*u*g,this._z=l*u*g+m*f*d,this._w=l*u*d+m*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],m=i+a+d;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,m=Math.sin(t*u)/l;return this._w=o*d+this._w*m,this._x=i*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gu.copy(this).projectOnVector(e),this.sub(gu)}reflect(e){return this.sub(gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gu=new L,Fd=new Rn,vn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pa.copy(i.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),Ia.subVectors(this.max,ho),Mr.subVectors(e.a,ho),br.subVectors(e.b,ho),Sr.subVectors(e.c,ho),ys.subVectors(br,Mr),xs.subVectors(Sr,br),Bs.subVectors(Mr,Sr);let t=[0,-ys.z,ys.y,0,-xs.z,xs.y,0,-Bs.z,Bs.y,ys.z,0,-ys.x,xs.z,0,-xs.x,Bs.z,0,-Bs.x,-ys.y,ys.x,0,-xs.y,xs.x,0,-Bs.y,Bs.x,0];return!vu(t,Mr,br,Sr,Ia)||(t=[1,0,0,0,1,0,0,0,1],!vu(t,Mr,br,Sr,Ia))?!1:(La.crossVectors(ys,xs),t=[La.x,La.y,La.z],vu(t,Mr,br,Sr,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],pi=new L,Pa=new vn,Mr=new L,br=new L,Sr=new L,ys=new L,xs=new L,Bs=new L,ho=new L,Ia=new L,La=new L,Os=new L;function vu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Os.fromArray(n,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=e.dot(Os),l=t.dot(Os),u=i.dot(Os);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var B0=new vn,fo=new L,yu=new L,rs=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):B0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(yu)),this.expandByPoint(fo.copy(e.center).sub(yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new L,xu=new L,Da=new L,_s=new L,_u=new L,Ua=new L,Mu=new L,ws=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xu.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(xu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=_s.dot(this.direction),c=-_s.dot(Da),l=_s.lengthSq(),u=Math.abs(1-o*o),d,m,f,g;if(u>0)if(d=o*c-a,m=o*a-c,g=r*u,d>=0)if(m>=-g)if(m<=g){let v=1/u;d*=v,m*=v,f=d*(d+o*m+2*a)+m*(o*d+m+2*c)+l}else m=r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+l;else m=-r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+l;else m<=-g?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+m*(m+2*c)+l):m<=g?(d=0,m=Math.min(Math.max(-r,-c),r),f=m*(m+2*c)+l):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+m*(m+2*c)+l);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xu).addScaledVector(Da,m),f}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,r){_u.subVectors(t,e),Ua.subVectors(i,e),Mu.crossVectors(_u,Ua);let o=this.direction.dot(Mu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,e);let c=a*this.direction.dot(Ua.crossVectors(_s,Ua));if(c<0)return null;let l=a*this.direction.dot(_u.cross(_s));if(l<0||c+l>o)return null;let u=-a*_s.dot(Mu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class n{constructor(e,t,i,s,r,o,a,c,l,u,d,m,f,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,m,f,g,v,p)}set(e,t,i,s,r,o,a,c,l,u,d,m,f,g,v,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=m,h[3]=f,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let m=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=m-v*l,t[9]=-a*c,t[2]=v-m*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let m=c*u,f=c*d,g=l*u,v=l*d;t[0]=m+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*u,f=c*d,g=l*u,v=l*d;t[0]=m-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=m*l+v,t[1]=c*d,t[5]=v*l+m,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-m*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=m-v*d}else if(e.order==="XZY"){let m=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=m*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,z0)}lookAt(e,t,i){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ms.crossVectors(i,qn),Ms.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ms.crossVectors(i,qn)),Ms.normalize(),Na.crossVectors(qn,Ms),s[0]=Ms.x,s[4]=Na.x,s[8]=qn.x,s[1]=Ms.y,s[5]=Na.y,s[9]=qn.y,s[2]=Ms.z,s[6]=Na.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],m=i[9],f=i[13],g=i[2],v=i[6],p=i[10],h=i[14],x=i[3],y=i[7],_=i[11],C=i[15],w=s[0],F=s[4],I=s[8],M=s[12],b=s[1],D=s[5],W=s[9],H=s[13],P=s[2],N=s[6],V=s[10],Y=s[14],O=s[3],q=s[7],oe=s[11],J=s[15];return r[0]=o*w+a*b+c*P+l*O,r[4]=o*F+a*D+c*N+l*q,r[8]=o*I+a*W+c*V+l*oe,r[12]=o*M+a*H+c*Y+l*J,r[1]=u*w+d*b+m*P+f*O,r[5]=u*F+d*D+m*N+f*q,r[9]=u*I+d*W+m*V+f*oe,r[13]=u*M+d*H+m*Y+f*J,r[2]=g*w+v*b+p*P+h*O,r[6]=g*F+v*D+p*N+h*q,r[10]=g*I+v*W+p*V+h*oe,r[14]=g*M+v*H+p*Y+h*J,r[3]=x*w+y*b+_*P+C*O,r[7]=x*F+y*D+_*N+C*q,r[11]=x*I+y*W+_*V+C*oe,r[15]=x*M+y*H+_*Y+C*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],m=e[10],f=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+r*c*d-s*l*d-r*a*m+i*l*m+s*a*f-i*c*f)+v*(+t*c*f-t*l*m+r*o*m-s*o*f+s*l*u-r*c*u)+p*(+t*l*d-t*a*f-r*o*d+i*o*f+r*a*u-i*l*u)+h*(-s*a*u-t*c*d+t*a*m+s*o*d-i*o*m+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],m=e[10],f=e[11],g=e[12],v=e[13],p=e[14],h=e[15],x=d*p*l-v*m*l+v*c*f-a*p*f-d*c*h+a*m*h,y=g*m*l-u*p*l-g*c*f+o*p*f+u*c*h-o*m*h,_=u*v*l-g*d*l+g*a*f-o*v*f-u*a*h+o*d*h,C=g*d*c-u*v*c-g*a*m+o*v*m+u*a*p-o*d*p,w=t*x+i*y+s*_+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/w;return e[0]=x*F,e[1]=(v*m*r-d*p*r-v*s*f+i*p*f+d*s*h-i*m*h)*F,e[2]=(a*p*r-v*c*r+v*s*l-i*p*l-a*s*h+i*c*h)*F,e[3]=(d*c*r-a*m*r-d*s*l+i*m*l+a*s*f-i*c*f)*F,e[4]=y*F,e[5]=(u*p*r-g*m*r+g*s*f-t*p*f-u*s*h+t*m*h)*F,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*h-t*c*h)*F,e[7]=(o*m*r-u*c*r+u*s*l-t*m*l-o*s*f+t*c*f)*F,e[8]=_*F,e[9]=(g*d*r-u*v*r-g*i*f+t*v*f+u*i*h-t*d*h)*F,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*h+t*a*h)*F,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*f-t*a*f)*F,e[12]=C*F,e[13]=(u*v*s-g*d*s+g*i*m-t*v*m-u*i*p+t*d*p)*F,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*p-t*a*p)*F,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*m+t*a*m)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,m=r*l,f=r*u,g=r*d,v=o*u,p=o*d,h=a*d,x=c*l,y=c*u,_=c*d,C=i.x,w=i.y,F=i.z;return s[0]=(1-(v+h))*C,s[1]=(f+_)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(m+h))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(g+y)*F,s[9]=(p-x)*F,s[10]=(1-(m+v))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let l=1/r,u=1/o,d=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,t.setFromRotationMatrix(mi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ri){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),f,g;if(a===Ri)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Co)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ri){let c=this.elements,l=1/(t-e),u=1/(i-s),d=1/(o-r),m=(t+e)*l,f=(i+s)*u,g,v;if(a===Ri)g=(o+r)*d,v=-2*d;else if(a===Co)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new L,mi=new bt,O0=new L(0,0,0),z0=new L(1,1,1),Ms=new L,Na=new L,qn=new L,Bd=new bt,Od=new Rn,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Od.setFromEuler(this),this.setFromQuaternion(Od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k0=0,zd=new L,wr=new Rn,Ki=new bt,Fa=new L,po=new L,V0=new L,G0=new Rn,kd=new L(1,0,0),Vd=new L(0,1,0),Gd=new L(0,0,1),Hd={type:"added"},H0={type:"removed"},Ar={type:"childadded",child:null},bu={type:"childremoved",child:null},Rt=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new yi,i=new Rn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new dt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(kd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fa.copy(e):Fa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(po,Fa,this.up):Ki.lookAt(Fa,po,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Ki),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),bu.child=e,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,V0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,G0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),m=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new L(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new L,ji=new L,Su=new L,Qi=new L,Er=new L,Cr=new L,Wd=new L,Tu=new L,wu=new L,Au=new L,Eu=new Ot,Cu=new Ot,Ru=new Ot,es=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),ji.subVectors(i,t),Su.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(ji),c=gi.dot(Su),l=ji.dot(ji),u=ji.dot(Su),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,f=(l*c-a*u)*m,g=(o*u-a*c)*m;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Eu.setScalar(0),Cu.setScalar(0),Ru.setScalar(0),Eu.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,i),Ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eu,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),ji.subVectors(e,t),gi.cross(ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),gi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Cr.subVectors(r,i),Tu.subVectors(e,i);let c=Er.dot(Tu),l=Cr.dot(Tu);if(c<=0&&l<=0)return t.copy(i);wu.subVectors(e,s);let u=Er.dot(wu),d=Cr.dot(wu);if(u>=0&&d<=u)return t.copy(s);let m=c*d-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Er,o);Au.subVectors(e,r);let f=Er.dot(Au),g=Cr.dot(Au);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Cr,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Wd.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Wd,a);let h=1/(p+v+m);return o=v*h,a=m*h,t.copy(i).addScaledVector(Er,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Pu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ct.workingColorSpace){if(e=vh(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Pu(o,r,e+1/3),this.g=Pu(o,r,e),this.b=Pu(o,r,e-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=tp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ct.fromWorkingColorSpace(En.copy(this),e),Math.round(pt(En.r*255,0,255))*65536+Math.round(pt(En.g*255,0,255))*256+Math.round(pt(En.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Mt){Ct.fromWorkingColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Ba);let i=So(bs.h,Ba.h,t),s=So(bs.s,Ba.s,t),r=So(bs.l,Ba.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ze;Ze.NAMES=tp;var W0=0,Ii=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Hs,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sl&&(i.blendSrc=this.blendSrc),this.blendDst!==rl&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zn=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new L,Oa=new _e,Kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ll,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ll&&(e.usage=this.usage),e}};var Io=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lo=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var et=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},X0=0,Qn=new bt,Iu=new Rt,Rr=new L,Yn=new vn,mo=new vn,mn=new L,St=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yh(e)?Lo:Io)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Iu.lookAt(e),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Yn.min,mo.min),Yn.expandByPoint(mn),mn.addVectors(Yn.max,mo.max),Yn.expandByPoint(mn)):(Yn.expandByPoint(mo.min),Yn.expandByPoint(mo.max))}Yn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)mn.fromBufferAttribute(a,l),c&&(Rr.fromBufferAttribute(e,l),mn.add(Rr)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new L,c[I]=new L;let l=new L,u=new L,d=new L,m=new _e,f=new _e,g=new _e,v=new L,p=new L;function h(I,M,b){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,b),m.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),u.sub(l),d.sub(l),f.sub(m),g.sub(m);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),a[I].add(v),a[M].add(v),a[b].add(v),c[I].add(p),c[M].add(p),c[b].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,M=x.length;I<M;++I){let b=x[I],D=b.start,W=b.count;for(let H=D,P=D+W;H<P;H+=3)h(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let y=new L,_=new L,C=new L,w=new L;function F(I){C.fromBufferAttribute(s,I),w.copy(C);let M=a[I];y.copy(M),y.sub(C.multiplyScalar(C.dot(M))).normalize(),_.crossVectors(w,M);let D=_.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,M=x.length;I<M;++I){let b=x[I],D=b.start,W=b.count;for(let H=D,P=D+W;H<P;H+=3)F(e.getX(H+0)),F(e.getX(H+1)),F(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,d=new L;if(e)for(let m=0,f=e.count;m<f;m+=3){let g=e.getX(m+0),v=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,m=new l.constructor(c.length*u),f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let h=0;h<u;h++)m[g++]=l[f++]}return new Kt(m,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let m=l[u],f=e(m,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,m=l.length;d<m;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let m=0,f=d.length;m<f;m++)u.push(d[m].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xd=new bt,zs=new ws,za=new rs,qd=new L,ka=new L,Va=new L,Ga=new L,Lu=new L,Ha=new L,Yd=new L,Wa=new L,Ke=class extends Rt{constructor(e=new St,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Lu.fromBufferAttribute(d,e),o?Ha.addScaledVector(Lu,u):Ha.addScaledVector(Lu.sub(t),u))}t.add(Ha)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(za.containsPoint(zs.origin)===!1&&(zs.intersectSphere(za,qd)===null||zs.origin.distanceToSquared(qd)>(e.far-e.near)**2))&&(Xd.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Xd),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],h=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,C=y;_<C;_+=3){let w=a.getX(_),F=a.getX(_+1),I=a.getX(_+2);s=Xa(this,h,e,i,l,u,d,w,F,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,h=v;p<h;p+=3){let x=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=Xa(this,o,e,i,l,u,d,x,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],h=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,C=y;_<C;_+=3){let w=_,F=_+1,I=_+2;s=Xa(this,h,e,i,l,u,d,w,F,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,h=v;p<h;p+=3){let x=p,y=p+1,_=p+2;s=Xa(this,o,e,i,l,u,d,x,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function q0(n,e,t,i,s,r,o,a){let c;if(e.side===_n?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===is,a),c===null)return null;Wa.copy(a),Wa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Wa);return l<t.near||l>t.far?null:{distance:l,point:Wa.clone(),object:n}}function Xa(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,ka),n.getVertexPosition(c,Va),n.getVertexPosition(l,Ga);let u=q0(n,e,t,i,ka,Va,Ga,Yd);if(u){let d=new L;es.getBarycoord(Yd,ka,Va,Ga,d),s&&(u.uv=es.getInterpolatedAttribute(s,a,c,l,d,new _e)),r&&(u.uv1=es.getInterpolatedAttribute(r,a,c,l,d,new _e)),o&&(u.normal=es.getInterpolatedAttribute(o,a,c,l,d,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new L,materialIndex:0};es.getNormal(ka,Va,Ga,m.normal),u.face=m,u.barycoord=d}return u}var Pt=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],m=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function g(v,p,h,x,y,_,C,w,F,I,M){let b=_/F,D=C/I,W=_/2,H=C/2,P=w/2,N=F+1,V=I+1,Y=0,O=0,q=new L;for(let oe=0;oe<V;oe++){let J=oe*D-H;for(let de=0;de<N;de++){let Me=de*b-W;q[v]=Me*x,q[p]=J*y,q[h]=P,l.push(q.x,q.y,q.z),q[v]=0,q[p]=0,q[h]=w>0?1:-1,u.push(q.x,q.y,q.z),d.push(de/F),d.push(1-oe/I),Y+=1}}for(let oe=0;oe<I;oe++)for(let J=0;J<F;J++){let de=m+J+N*oe,Me=m+J+N*(oe+1),$=m+(J+1)+N*(oe+1),K=m+(J+1)+N*oe;c.push(de,Me,K),c.push(Me,$,K),O+=6}a.addGroup(f,O,M),f+=O,m+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function In(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function Y0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var np={clone:ar,merge:In},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Do=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new L,Zd=new _e,Jd=new _e,gn=class extends Do{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Zd,Jd),t.subVectors(Jd,Zd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Ir=1,Vr=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Pr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new gn(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let o=new gn(Pr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new gn(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let c=new gn(Pr,Ir,e,t);c.layers=this.layers,this.add(c);let l=new gn(Pr,Ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,m,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Uo=class extends Cn{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ir,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pt(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ls});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=xn),new Vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Zs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Js=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},No=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new L,Hr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wr=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,go=new L,Dr=new L,Ur=new L,Nr=new _e,vo=new _e,ip=new bt,qa=new L,yo=new L,Ya=new L,$d=new _e,Du=new _e,Kd=new _e,Fo=class extends Rt{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new No(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Hr(i,3,0,!1)),Lr.setAttribute("uv",new Hr(i,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new _e(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Ur.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Za(qa.set(-.5,-.5,0),Ur,o,Dr,s,r),Za(yo.set(.5,-.5,0),Ur,o,Dr,s,r),Za(Ya.set(.5,.5,0),Ur,o,Dr,s,r),$d.set(0,0),Du.set(1,0),Kd.set(1,1);let a=e.ray.intersectTriangle(qa,yo,Ya,!1,go);if(a===null&&(Za(yo.set(-.5,.5,0),Ur,o,Dr,s,r),Du.set(0,1),a=e.ray.intersectTriangle(qa,Ya,yo,!1,go),a===null))return;let c=e.ray.origin.distanceTo(go);c<e.near||c>e.far||t.push({distance:c,point:go.clone(),uv:es.getInterpolation(go,qa,yo,Ya,$d,Du,Kd,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Za(n,e,t,i,s,r){Nr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(vo.x=r*Nr.x-s*Nr.y,vo.y=s*Nr.x+r*Nr.y):vo.copy(Nr),n.copy(e),n.x+=vo.x,n.y+=vo.y,n.applyMatrix4(ip)}var dl=class extends Cn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=On,u=On,d,m){super(null,o,a,c,l,u,s,r,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends Kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new bt,jd=new bt,Ja=[],Qd=new vn,$0=new bt,xo=new Ke,_o=new rs,xi=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),Qd.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),_o.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),e.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),jd.multiplyMatrices(i,Fr),xo.matrixWorld=jd,xo.raycast(e,Ja);for(let o=0,a=Ja.length;o<a;o++){let c=Ja[o];c.instanceId=r,c.object=this,t.push(c)}Ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dl(new Float32Array(s*this.count),s,this.count,ql,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Uu=new L,K0=new L,j0=new dt,ei=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uu.subVectors(i,t).cross(K0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Uu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||j0.getNormalMatrix(e),s=this.coplanarPoint(Uu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new rs,$a=new L,Xr=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],m=s[7],f=s[8],g=s[9],v=s[10],p=s[11],h=s[12],x=s[13],y=s[14],_=s[15];if(i[0].setComponents(c-r,m-l,p-f,_-h).normalize(),i[1].setComponents(c+r,m+l,p+f,_+h).normalize(),i[2].setComponents(c+o,m+u,p+g,_+x).normalize(),i[3].setComponents(c-o,m-u,p-g,_-x).normalize(),i[4].setComponents(c-a,m-d,p-v,_-y).normalize(),t===Ri)i[5].setComponents(c+a,m+d,p+v,_+y).normalize();else if(t===Co)i[5].setComponents(a,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qr=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ef=new bt,Wu=new ws,Ka=new rs,ja=new L,Bo=class extends Rt{constructor(e=new St,t=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;ef.copy(s).invert(),Wu.copy(e.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let m=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=m,v=f;g<v;g++){let p=l.getX(g);ja.fromBufferAttribute(d,p),tf(ja,p,c,s,e,t,this)}}else{let m=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=m,v=f;g<v;g++)ja.fromBufferAttribute(d,g),tf(ja,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tf(n,e,t,i,s,r,o){let a=Wu.distanceSqToPoint(n);if(a<t){let c=new L;Wu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ut=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var jt=class extends Cn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends Cn{constructor(e,t,i,s,r,o,a,c,l,u=Gs){if(u!==Gs&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Gs&&(i=Di),i===void 0&&u===Xs&&(i=rr),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:On,this.minFilter=c!==void 0?c:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,f=(o-u)/m;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new _e:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,c=new bt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends Zn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,f=l-this.aY;c=m*u-f*d+this.aX,l=m*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends Yr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;m*=u,f*=u,s(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Qa=new L,Nu=new _h,Fu=new _h,Bu=new _h,kn=class extends Zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Qa.subVectors(s[0],s[1]).add(s[0]),l=Qa);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Qa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(m),f),p=Math.pow(m.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Nu.initNonuniformCatmullRom(l.x,d.x,m.x,u.x,g,v,p),Fu.initNonuniformCatmullRom(l.y,d.y,m.y,u.y,g,v,p),Bu.initNonuniformCatmullRom(l.z,d.z,m.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(l.x,d.x,m.x,u.x,this.tension),Fu.initCatmullRom(l.y,d.y,m.y,u.y,this.tension),Bu.initCatmullRom(l.z,d.z,m.z,u.z,this.tension));return i.set(Nu.calc(c),Fu.calc(c),Bu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nf(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Q0(n,e){let t=1-n;return t*t*e}function eg(n,e){return 2*(1-n)*n*e}function tg(n,e){return n*n*e}function To(n,e,t,i){return Q0(n,e)+eg(n,t)+tg(n,i)}function ng(n,e){let t=1-n;return t*t*t*e}function ig(n,e){let t=1-n;return 3*t*t*n*e}function sg(n,e){return 3*(1-n)*n*n*e}function rg(n,e){return n*n*n*e}function wo(n,e,t,i,s){return ng(n,e)+ig(n,t)+sg(n,i)+rg(n,s)}var Oo=class extends Zn{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Zn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y),wo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends Zn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Zn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Zn{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(To(e,s.x,r.x,o.x),To(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Zn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(To(e,s.x,r.x,o.x),To(e,s.y,r.y,o.y),To(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(nf(a,c.x,l.x,u.x,d.x),nf(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:kn,CubicBezierCurve:Oo,CubicBezierCurve3:pl,EllipseCurve:Yr,LineCurve:zo,LineCurve3:ml,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Vo,SplineCurve:Go}),vl=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new gl[s.type]().fromJSON(s))}return this}},Ks=class extends vl{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zo(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ko(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Oo(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Go(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Yr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ho=class n extends St{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new L,m=new _e,f=new L,g=new L,v=new L,p=0,h=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,h=e[x+1].y-e[x].y,f.x=h*1,f.y=-p,f.z=h*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,h=e[x+1].y-e[x].y,f.x=h*1,f.y=-p,f.z=h*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){let y=i+x*u*s,_=Math.sin(y),C=Math.cos(y);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*_,d.y=e[w].y,d.z=e[w].x*C,o.push(d.x,d.y,d.z),m.x=x/t,m.y=w/(e.length-1),a.push(m.x,m.y);let F=c[3*w+0]*_,I=c[3*w+1],M=c[3*w+0]*C;l.push(F,I,M)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,C=_,w=_+e.length,F=_+e.length+1,I=_+1;r.push(C,w,I),r.push(F,I,w)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class n extends St{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],f=[],g=0,v=[],p=i/2,h=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(f,2));function x(){let _=new L,C=new L,w=0,F=(t-e)/i;for(let I=0;I<=r;I++){let M=[],b=I/r,D=b*(t-e)+e;for(let W=0;W<=s;W++){let H=W/s,P=H*c+a,N=Math.sin(P),V=Math.cos(P);C.x=D*N,C.y=-b*i+p,C.z=D*V,d.push(C.x,C.y,C.z),_.set(N,F,V).normalize(),m.push(_.x,_.y,_.z),f.push(H,1-b),M.push(g++)}v.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let b=v[M][I],D=v[M+1][I],W=v[M+1][I+1],H=v[M][I+1];(e>0||M!==0)&&(u.push(b,D,H),w+=3),(t>0||M!==r-1)&&(u.push(D,W,H),w+=3)}l.addGroup(h,w,0),h+=w}function y(_){let C=g,w=new _e,F=new L,I=0,M=_===!0?e:t,b=_===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,p*b,0),m.push(0,b,0),f.push(.5,.5),g++;let D=g;for(let W=0;W<=s;W++){let P=W/s*c+a,N=Math.cos(P),V=Math.sin(P);F.x=M*V,F.y=p*b,F.z=M*N,d.push(F.x,F.y,F.z),m.push(0,b,0),w.x=N*.5+.5,w.y=V*.5*b+.5,f.push(w.x,w.y),g++}for(let W=0;W<s;W++){let H=C+W,P=D+W;_===!0?u.push(P,P+1,H):u.push(P+1,P,H),I+=3}l.addGroup(h,I,_===!0?1:2),h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ii=class n extends Vt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xt=class extends Ks{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ks().fromJSON(s))}return this}},og={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=sp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,d,m,f;if(i&&(r=hg(n,e,r,t)),n.length>80*t){a=l=n[0],c=u=n[1];for(let g=t;g<s;g+=t)d=n[g],m=n[g+1],d<a&&(a=d),m<c&&(c=m),d>l&&(l=d),m>u&&(u=m);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return Wo(r,o,t,a,c,f,0),o}};function sp(n,e,t,i,s){let r,o;if(s===bg(n,e,t,i)>0)for(r=e;r<t;r+=i)o=sf(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=sf(r,n[r],n[r+1],o);return o&&bc(o,o.next)&&(qo(o),o=o.next),o}function js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(bc(t,t.next)||Jt(t.prev,t,t.next)===0)){if(qo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&gg(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?lg(n,i,s,r):ag(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),qo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=cg(js(n),e,t),Wo(n,e,t,i,s,r,2)):o===2&&ug(n,e,t,i,s,r):Wo(js(n),e,t,i,s,r,1);break}}}function ag(n){let e=n.prev,t=n,i=n.next;if(Jt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,m=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=m&&g.y>=d&&g.y<=f&&Br(s,a,r,c,o,l,g.x,g.y)&&Jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Jt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,m=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<d?u<m?u:m:d<m?d:m,v=a>c?a>l?a:l:c>l?c:l,p=u>d?u>m?u:m:d>m?d:m,h=Xu(f,g,e,t,i),x=Xu(v,p,e,t,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=h&&_&&_.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Br(a,u,c,d,l,m,y.x,y.y)&&Jt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Br(a,u,c,d,l,m,_.x,_.y)&&Jt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=h;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Br(a,u,c,d,l,m,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Br(a,u,c,d,l,m,_.x,_.y)&&Jt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function cg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!bc(s,r)&&rp(s,i,i.next,r)&&Xo(s,r)&&Xo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),qo(i),qo(i.next),i=n=r),i=i.next}while(i!==n);return js(i)}function ug(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xg(o,a)){let c=op(o,a);o=js(o,o.next),c=js(c,c.next),Wo(o,e,t,i,s,r,0),Wo(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function hg(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=sp(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(yg(l));for(s.sort(dg),r=0;r<s.length;r++)t=fg(s[r],t);return t}function dg(n,e){return n.x-e.x}function fg(n,e){let t=pg(n,e);if(!t)return e;let i=op(t,n);return js(i,i.next),js(t,t.next)}function pg(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let m=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Br(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Xo(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&mg(s,t)))&&(s=t,u=d)),t=t.next;while(t!==a);return s}function mg(n,e){return Jt(n.prev,n,e.prev)<0&&Jt(e.next,n,n.next)<0}function gg(n,e,t,i){let s=n;do s.z===0&&(s.z=Xu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,vg(s)}function vg(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function Xu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function yg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Br(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function xg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_g(n,e)&&(Xo(n,e)&&Xo(e,n)&&Mg(n,e)&&(Jt(n.prev,n,e.prev)||Jt(n,e.prev,e))||bc(n,e)&&Jt(n.prev,n,n.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function bc(n,e){return n.x===e.x&&n.y===e.y}function rp(n,e,t,i){let s=tl(Jt(n,e,t)),r=tl(Jt(n,e,i)),o=tl(Jt(t,i,n)),a=tl(Jt(t,i,e));return!!(s!==r&&o!==a||s===0&&el(n,t,e)||r===0&&el(n,i,e)||o===0&&el(t,n,i)||a===0&&el(t,e,i))}function el(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function tl(n){return n>0?1:n<0?-1:0}function _g(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&rp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xo(n,e){return Jt(n.prev,n,n.next)<0?Jt(n,e,n.next)>=0&&Jt(n,n.prev,e)>=0:Jt(n,e,n.prev)<0||Jt(n,n.next,e)<0}function Mg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function op(n,e){let t=new qu(n.i,n.x,n.y),i=new qu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function sf(n,e,t,i){let s=new qu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ns=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];rf(e),of(i,e);let o=e.length;t.forEach(rf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,of(i,t[c]);let a=og.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function rf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function of(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var cn=class n extends St{constructor(e=new Xt([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Sg,y,_=!1,C,w,F,I;h&&(y=h.getSpacedPoints(u),_=!0,m=!1,C=h.computeFrenetFrames(u,!1),w=new L,F=new L,I=new L),m||(p=0,f=0,g=0,v=0);let M=a.extractPoints(l),b=M.shape,D=M.holes;if(!ns.isClockWise(b)){b=b.reverse();for(let ue=0,ve=D.length;ue<ve;ue++){let z=D[ue];ns.isClockWise(z)&&(D[ue]=z.reverse())}}let H=ns.triangulateShape(b,D),P=b;for(let ue=0,ve=D.length;ue<ve;ue++){let z=D[ue];b=b.concat(z)}function N(ue,ve,z){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(ve,z)}let V=b.length,Y=H.length;function O(ue,ve,z){let ze,xe,Le,me=ue.x-ve.x,Ge=ue.y-ve.y,Pe=z.x-ue.x,U=z.y-ue.y,T=me*me+Ge*Ge,re=me*U-Ge*Pe;if(Math.abs(re)>Number.EPSILON){let he=Math.sqrt(T),ge=Math.sqrt(Pe*Pe+U*U),fe=ve.x-Ge/he,He=ve.y+me/he,Ee=z.x-U/ge,De=z.y+Pe/ge,nt=((Ee-fe)*U-(De-He)*Pe)/(me*U-Ge*Pe);ze=fe+me*nt-ue.x,xe=He+Ge*nt-ue.y;let be=ze*ze+xe*xe;if(be<=2)return new _e(ze,xe);Le=Math.sqrt(be/2)}else{let he=!1;me>Number.EPSILON?Pe>Number.EPSILON&&(he=!0):me<-Number.EPSILON?Pe<-Number.EPSILON&&(he=!0):Math.sign(Ge)===Math.sign(U)&&(he=!0),he?(ze=-Ge,xe=me,Le=Math.sqrt(T)):(ze=me,xe=Ge,Le=Math.sqrt(T/2))}return new _e(ze/Le,xe/Le)}let q=[];for(let ue=0,ve=P.length,z=ve-1,ze=ue+1;ue<ve;ue++,z++,ze++)z===ve&&(z=0),ze===ve&&(ze=0),q[ue]=O(P[ue],P[z],P[ze]);let oe=[],J,de=q.concat();for(let ue=0,ve=D.length;ue<ve;ue++){let z=D[ue];J=[];for(let ze=0,xe=z.length,Le=xe-1,me=ze+1;ze<xe;ze++,Le++,me++)Le===xe&&(Le=0),me===xe&&(me=0),J[ze]=O(z[ze],z[Le],z[me]);oe.push(J),de=de.concat(J)}for(let ue=0;ue<p;ue++){let ve=ue/p,z=f*Math.cos(ve*Math.PI/2),ze=g*Math.sin(ve*Math.PI/2)+v;for(let xe=0,Le=P.length;xe<Le;xe++){let me=N(P[xe],q[xe],ze);ie(me.x,me.y,-z)}for(let xe=0,Le=D.length;xe<Le;xe++){let me=D[xe];J=oe[xe];for(let Ge=0,Pe=me.length;Ge<Pe;Ge++){let U=N(me[Ge],J[Ge],ze);ie(U.x,U.y,-z)}}}let Me=g+v;for(let ue=0;ue<V;ue++){let ve=m?N(b[ue],de[ue],Me):b[ue];_?(F.copy(C.normals[0]).multiplyScalar(ve.x),w.copy(C.binormals[0]).multiplyScalar(ve.y),I.copy(y[0]).add(F).add(w),ie(I.x,I.y,I.z)):ie(ve.x,ve.y,0)}for(let ue=1;ue<=u;ue++)for(let ve=0;ve<V;ve++){let z=m?N(b[ve],de[ve],Me):b[ve];_?(F.copy(C.normals[ue]).multiplyScalar(z.x),w.copy(C.binormals[ue]).multiplyScalar(z.y),I.copy(y[ue]).add(F).add(w),ie(I.x,I.y,I.z)):ie(z.x,z.y,d/u*ue)}for(let ue=p-1;ue>=0;ue--){let ve=ue/p,z=f*Math.cos(ve*Math.PI/2),ze=g*Math.sin(ve*Math.PI/2)+v;for(let xe=0,Le=P.length;xe<Le;xe++){let me=N(P[xe],q[xe],ze);ie(me.x,me.y,d+z)}for(let xe=0,Le=D.length;xe<Le;xe++){let me=D[xe];J=oe[xe];for(let Ge=0,Pe=me.length;Ge<Pe;Ge++){let U=N(me[Ge],J[Ge],ze);_?ie(U.x,U.y+y[u-1].y,y[u-1].x+z):ie(U.x,U.y,d+z)}}}$(),K();function $(){let ue=s.length/3;if(m){let ve=0,z=V*ve;for(let ze=0;ze<Y;ze++){let xe=H[ze];Te(xe[2]+z,xe[1]+z,xe[0]+z)}ve=u+p*2,z=V*ve;for(let ze=0;ze<Y;ze++){let xe=H[ze];Te(xe[0]+z,xe[1]+z,xe[2]+z)}}else{for(let ve=0;ve<Y;ve++){let z=H[ve];Te(z[2],z[1],z[0])}for(let ve=0;ve<Y;ve++){let z=H[ve];Te(z[0]+V*u,z[1]+V*u,z[2]+V*u)}}i.addGroup(ue,s.length/3-ue,0)}function K(){let ue=s.length/3,ve=0;ne(P,ve),ve+=P.length;for(let z=0,ze=D.length;z<ze;z++){let xe=D[z];ne(xe,ve),ve+=xe.length}i.addGroup(ue,s.length/3-ue,1)}function ne(ue,ve){let z=ue.length;for(;--z>=0;){let ze=z,xe=z-1;xe<0&&(xe=ue.length-1);for(let Le=0,me=u+p*2;Le<me;Le++){let Ge=V*Le,Pe=V*(Le+1),U=ve+ze+Ge,T=ve+xe+Ge,re=ve+xe+Pe,he=ve+ze+Pe;Re(U,T,re,he)}}}function ie(ue,ve,z){c.push(ue),c.push(ve),c.push(z)}function Te(ue,ve,z){we(ue),we(ve),we(z);let ze=s.length/3,xe=x.generateTopUV(i,s,ze-3,ze-2,ze-1);Fe(xe[0]),Fe(xe[1]),Fe(xe[2])}function Re(ue,ve,z,ze){we(ue),we(ve),we(ze),we(ve),we(z),we(ze);let xe=s.length/3,Le=x.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);Fe(Le[0]),Fe(Le[1]),Fe(Le[3]),Fe(Le[1]),Fe(Le[2]),Fe(Le[3])}function we(ue){s.push(c[ue*3+0]),s.push(c[ue*3+1]),s.push(c[ue*3+2])}function Fe(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Tg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gl[s.type]().fromJSON(s)),new n(i,e.options)}},Sg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new _e(r,o),new _e(a,c),new _e(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],m=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],h=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-d),new _e(m,1-g),new _e(v,1-h)]:[new _e(a,1-c),new _e(u,1-d),new _e(f,1-g),new _e(p,1-h)]}};function Tg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var At=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,m=t/c,f=[],g=[],v=[],p=[];for(let h=0;h<u;h++){let x=h*m-o;for(let y=0;y<l;y++){let _=y*d-r;g.push(_,-x,0),v.push(0,0,1),p.push(y/a),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let x=0;x<a;x++){let y=x+l*h,_=x+l*(h+1),C=x+1+l*(h+1),w=x+1+l*h;f.push(y,_,w),f.push(_,C,w)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var si=class n extends St{constructor(e=new Xt([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function l(u){let d=s.length/3,m=u.extractPoints(t),f=m.shape,g=m.holes;ns.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,h=g.length;p<h;p++){let x=g[p];ns.isClockWise(x)===!0&&(g[p]=x.reverse())}let v=ns.triangulateShape(f,g);for(let p=0,h=g.length;p<h;p++){let x=g[p];f=f.concat(x)}for(let p=0,h=f.length;p<h;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,h=v.length;p<h;p++){let x=v[p],y=x[0]+d,_=x[1]+d,C=x[2]+d;i.push(y,_,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return wg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function wg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var sn=class n extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new L,m=new L,f=[],g=[],v=[],p=[];for(let h=0;h<=i;h++){let x=[],y=h/i,_=0;h===0&&o===0?_=.5/t:h===i&&c===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let w=C/t;d.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),m.copy(d).normalize(),v.push(m.x,m.y,m.z),p.push(w+_,1-y),x.push(l++)}u.push(x)}for(let h=0;h<i;h++)for(let x=0;x<t;x++){let y=u[h][x+1],_=u[h][x],C=u[h+1][x],w=u[h+1][x+1];(h!==0||o>0)&&f.push(y,_,w),(h!==i-1||c<Math.PI)&&f.push(_,C,w)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ri=class n extends St{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,d=new L,m=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let v=g/s*r,p=f/i*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,h=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(v,p,x),o.push(p,h,x)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var os=class n extends St{constructor(e=new Vo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new _e,u=new L,d=[],m=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(f,2));function v(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),x(),h()}function p(y){u=e.getPointAt(y/t,u);let _=o.normals[y],C=o.binormals[y];for(let w=0;w<=s;w++){let F=w/s*Math.PI*2,I=Math.sin(F),M=-Math.cos(F);c.x=M*_.x+I*C.x,c.y=M*_.y+I*C.y,c.z=M*_.z+I*C.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,d.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let C=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),F=(s+1)*y+_,I=(s+1)*(y-1)+_;g.push(C,w,I),g.push(w,F,I)}}function x(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new gl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var It=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yo=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yl=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ag(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends Qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vu:r=e,a=2*t-i;break;case Gu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vu:o=e,c=2*i-t;break;case Gu:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,h=-m*p+2*m*v-m*g,x=(1+m)*p+(-1.5-2*m)*v+(-.5+m)*g+1,y=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let C=0;C!==a;++C)r[C]=h*o[u+C]+x*o[l+C]+y*o[c+C]+_*o[d+C];return r}},Ml=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*d+o[c+m]*u;return r}},bl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nl(t,this.TimeBufferType),this.values=nl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:nl(e.times,Array),values:nl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case al:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ag(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===il,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,m=d-i,f=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[m+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,m=o*i;for(let f=0;f!==i;++f)t[m+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=al;var As=class extends oi{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Ao;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends oi{};Sl.prototype.ValueTypeName="color";var Tl=class extends oi{};Tl.prototype.ValueTypeName="number";var wl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zo=class extends oi{InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends oi{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ao;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends oi{};Al.prototype.ValueTypeName="vector";var Yu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},El=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=l.length;d<m;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},ap=new El,Zr=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cl=class extends Zr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yu.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=zr("img");function c(){u(),Yu.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var _i=class extends Zr{constructor(e){super(e)}load(e,t,i,s){let r=new Cn,o=new Cl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Cs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Jo=class extends Cs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ou=new bt,af=new L,lf=new L,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;af.setFromMatrixPosition(e.matrixWorld),t.position.copy(af),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),Ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zu=class extends $o{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ko=class extends Cs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cf=new bt,Mo=new L,zu=new L,Ju=class extends $o{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Mo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Mo),zu.copy(i.position),zu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(zu),i.updateMatrixWorld(),s.makeTranslation(-Mo.x,-Mo.y,-Mo.z),cf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf)}},ai=class extends Cs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},er=class extends Do{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$u=class extends $o{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new $u}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jo=class extends Cs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var tr=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Mh="\\[\\]\\.:\\/",Eg=new RegExp("["+Mh+"]","g"),bh="[^"+Mh+"]",Cg="[^"+Mh.replace("\\.","")+"]",Rg=/((?:WC+[\/:])*)/.source.replace("WC",bh),Pg=/(WCOD+)?/.source.replace("WCOD",Cg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),Dg=new RegExp("^"+Rg+Pg+Ig+Lg+"$"),Ug=["material","materials","bones","map"],Ku=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(e){let t=Dg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ug.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Ku;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var uf=new bt,nr=class{constructor(e,t,i=0,s=1/0){this.ray=new ws(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(e,t=!0,i=[]){return ju(e,this,i,t),i.sort(hf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ju(e[s],this,i,t);return i.sort(hf),i}};function hf(n,e){return n.distance-e.distance}function ju(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ju(r[o],e,t,!0)}}function Sh(n,e,t,i){let s=Ng(i);switch(t){case lh:return n*e;case uh:return n*e;case hh:return n*e*2;case ql:return n*e/s.components*s.byteLength;case Yl:return n*e/s.components*s.byteLength;case dh:return n*e*2/s.components*s.byteLength;case Zl:return n*e*2/s.components*s.byteLength;case ch:return n*e*3/s.components*s.byteLength;case li:return n*e*4/s.components*s.byteLength;case Jl:return n*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:case Ql:return Math.max(n,16)*Math.max(e,8)/4;case $l:case jl:return Math.max(n,8)*Math.max(e,8)/2;case ec:case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ra:case vc:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fh:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _c:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ng(n){switch(n){case Vn:case rh:return{byteLength:1,components:1};case Jr:case oh:case Ui:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case Di:case Hl:case bi:return{byteLength:4,components:1};case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);function Ip(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zg(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let m=0;for(let f=1;f<d.length;f++){let g=d[m],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++m,d[m]=v)}d.length=m+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qg=`#ifdef USE_AOMAP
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
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qg=`#ifdef USE_IRIDESCENCE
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
#endif`,e1=`#ifdef USE_BUMPMAP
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c1=`#define PI 3.141592653589793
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
} // validated`,u1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h1=`vec3 transformedNormal = objectNormal;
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
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,C1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I1=`uniform bool receiveShadow;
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
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,D1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B1=`PhysicalMaterial material;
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
#endif`,O1=`struct PhysicalMaterial {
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
}`,z1=`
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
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
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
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
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_v=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,Rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kv=`uniform sampler2D t2D;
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,Yv=`#define DISTANCE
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
}`,Zv=`#define DISTANCE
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`uniform float scale;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,oy=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,cy=`#define STANDARD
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
}`,uy=`#define STANDARD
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
}`,hy=`#define TOON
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
}`,dy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:kg,alphahash_pars_fragment:Vg,alphamap_fragment:Gg,alphamap_pars_fragment:Hg,alphatest_fragment:Wg,alphatest_pars_fragment:Xg,aomap_fragment:qg,aomap_pars_fragment:Yg,batching_pars_vertex:Zg,batching_vertex:Jg,begin_vertex:$g,beginnormal_vertex:Kg,bsdfs:jg,iridescence_fragment:Qg,bumpmap_pars_fragment:e1,clipping_planes_fragment:t1,clipping_planes_pars_fragment:n1,clipping_planes_pars_vertex:i1,clipping_planes_vertex:s1,color_fragment:r1,color_pars_fragment:o1,color_pars_vertex:a1,color_vertex:l1,common:c1,cube_uv_reflection_fragment:u1,defaultnormal_vertex:h1,displacementmap_pars_vertex:d1,displacementmap_vertex:f1,emissivemap_fragment:p1,emissivemap_pars_fragment:m1,colorspace_fragment:g1,colorspace_pars_fragment:v1,envmap_fragment:y1,envmap_common_pars_fragment:x1,envmap_pars_fragment:_1,envmap_pars_vertex:M1,envmap_physical_pars_fragment:L1,envmap_vertex:b1,fog_vertex:S1,fog_pars_vertex:T1,fog_fragment:w1,fog_pars_fragment:A1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:C1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:P1,lights_pars_begin:I1,lights_toon_fragment:D1,lights_toon_pars_fragment:U1,lights_phong_fragment:N1,lights_phong_pars_fragment:F1,lights_physical_fragment:B1,lights_physical_pars_fragment:O1,lights_fragment_begin:z1,lights_fragment_maps:k1,lights_fragment_end:V1,logdepthbuf_fragment:G1,logdepthbuf_pars_fragment:H1,logdepthbuf_pars_vertex:W1,logdepthbuf_vertex:X1,map_fragment:q1,map_pars_fragment:Y1,map_particle_fragment:Z1,map_particle_pars_fragment:J1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:K1,morphinstance_vertex:j1,morphcolor_vertex:Q1,morphnormal_vertex:ev,morphtarget_pars_vertex:tv,morphtarget_vertex:nv,normal_fragment_begin:iv,normal_fragment_maps:sv,normal_pars_fragment:rv,normal_pars_vertex:ov,normal_vertex:av,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:uv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:dv,opaque_fragment:fv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:vv,dithering_pars_fragment:yv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:_v,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:bv,shadowmap_vertex:Sv,shadowmask_pars_fragment:Tv,skinbase_vertex:wv,skinning_pars_vertex:Av,skinning_vertex:Ev,skinnormal_vertex:Cv,specularmap_fragment:Rv,specularmap_pars_fragment:Pv,tonemapping_fragment:Iv,tonemapping_pars_fragment:Lv,transmission_fragment:Dv,transmission_pars_fragment:Uv,uv_pars_fragment:Nv,uv_pars_vertex:Fv,uv_vertex:Bv,worldpos_vertex:Ov,background_vert:zv,background_frag:kv,backgroundCube_vert:Vv,backgroundCube_frag:Gv,cube_vert:Hv,cube_frag:Wv,depth_vert:Xv,depth_frag:qv,distanceRGBA_vert:Yv,distanceRGBA_frag:Zv,equirect_vert:Jv,equirect_frag:$v,linedashed_vert:Kv,linedashed_frag:jv,meshbasic_vert:Qv,meshbasic_frag:ey,meshlambert_vert:ty,meshlambert_frag:ny,meshmatcap_vert:iy,meshmatcap_frag:sy,meshnormal_vert:ry,meshnormal_frag:oy,meshphong_vert:ay,meshphong_frag:ly,meshphysical_vert:cy,meshphysical_frag:uy,meshtoon_vert:hy,meshtoon_frag:dy,points_vert:fy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:vy,sprite_frag:yy},Be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ni={basic:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:In([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:In([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:In([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:In([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:In([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:In([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:In([Be.common,Be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:In([Be.lights,Be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ni.physical={uniforms:In([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Sc={r:0,b:0,g:0},lr=new yi,xy=new bt;function _y(n,e,t,i,s,r,o){let a=new Ze(0),c=r===!0?0:1,l,u,d=null,m=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1,C=g(y);C===null?h(a,c):C&&C.isColor&&(h(C,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,_){let C=g(_);C&&(C.isCubeTexture||C.mapping===Qo)?(u===void 0&&(u=new Ke(new Pt(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:ar(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),lr.copy(_.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(lr)),u.material.toneMapped=Ct.getTransfer(C.colorSpace)!==zt,(d!==C||m!==C.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=C,m=C.version,f=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Ke(new At(2,2),new Yt({name:"BackgroundMaterial",uniforms:ar(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(C.colorSpace)!==zt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||m!==C.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=C,m=C.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,_){y.getRGB(Sc,xh(n)),i.buffers.color.setClear(Sc.r,Sc.g,Sc.b,_,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(a,c)},render:v,addToRenderList:p,dispose:x}}function My(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(b,D,W,H,P){let N=!1,V=d(H,W,D);r!==V&&(r=V,l(r.object)),N=f(b,H,W,P),N&&g(b,H,W,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(b,D,W,H),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,D,W){let H=W.wireframe===!0,P=i[b.id];P===void 0&&(P={},i[b.id]=P);let N=P[D.id];N===void 0&&(N={},P[D.id]=N);let V=N[H];return V===void 0&&(V=m(c()),N[H]=V),V}function m(b){let D=[],W=[],H=[];for(let P=0;P<t;P++)D[P]=0,W[P]=0,H[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:H,object:b,attributes:{},index:null}}function f(b,D,W,H){let P=r.attributes,N=D.attributes,V=0,Y=W.getAttributes();for(let O in Y)if(Y[O].location>=0){let oe=P[O],J=N[O];if(J===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),oe===void 0||oe.attribute!==J||J&&oe.data!==J.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function g(b,D,W,H){let P={},N=D.attributes,V=0,Y=W.getAttributes();for(let O in Y)if(Y[O].location>=0){let oe=N[O];oe===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor));let J={};J.attribute=oe,oe&&oe.data&&(J.data=oe.data),P[O]=J,V++}r.attributes=P,r.attributesNum=V,r.index=H}function v(){let b=r.newAttributes;for(let D=0,W=b.length;D<W;D++)b[D]=0}function p(b){h(b,0)}function h(b,D){let W=r.newAttributes,H=r.enabledAttributes,P=r.attributeDivisors;W[b]=1,H[b]===0&&(n.enableVertexAttribArray(b),H[b]=1),P[b]!==D&&(n.vertexAttribDivisor(b,D),P[b]=D)}function x(){let b=r.newAttributes,D=r.enabledAttributes;for(let W=0,H=D.length;W<H;W++)D[W]!==b[W]&&(n.disableVertexAttribArray(W),D[W]=0)}function y(b,D,W,H,P,N,V){V===!0?n.vertexAttribIPointer(b,D,W,P,N):n.vertexAttribPointer(b,D,W,H,P,N)}function _(b,D,W,H){v();let P=H.attributes,N=W.getAttributes(),V=D.defaultAttributeValues;for(let Y in N){let O=N[Y];if(O.location>=0){let q=P[Y];if(q===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let oe=q.normalized,J=q.itemSize,de=e.get(q);if(de===void 0)continue;let Me=de.buffer,$=de.type,K=de.bytesPerElement,ne=$===n.INT||$===n.UNSIGNED_INT||q.gpuType===Hl;if(q.isInterleavedBufferAttribute){let ie=q.data,Te=ie.stride,Re=q.offset;if(ie.isInstancedInterleavedBuffer){for(let we=0;we<O.locationSize;we++)h(O.location+we,ie.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<O.locationSize;we++)p(O.location+we);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let we=0;we<O.locationSize;we++)y(O.location+we,J/O.locationSize,$,oe,Te*K,(Re+J/O.locationSize*we)*K,ne)}else{if(q.isInstancedBufferAttribute){for(let ie=0;ie<O.locationSize;ie++)h(O.location+ie,q.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ie=0;ie<O.locationSize;ie++)p(O.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ie=0;ie<O.locationSize;ie++)y(O.location+ie,J/O.locationSize,$,oe,J*K,J/O.locationSize*ie*K,ne)}}else if(V!==void 0){let oe=V[Y];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(O.location,oe);break;case 3:n.vertexAttrib3fv(O.location,oe);break;case 4:n.vertexAttrib4fv(O.location,oe);break;default:n.vertexAttrib1fv(O.location,oe)}}}}x()}function C(){I();for(let b in i){let D=i[b];for(let W in D){let H=D[W];for(let P in H)u(H[P].object),delete H[P];delete D[W]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let D=i[b.id];for(let W in D){let H=D[W];for(let P in H)u(H[P].object),delete H[P];delete D[W]}delete i[b.id]}function F(b){for(let D in i){let W=i[D];if(W[b.id]===void 0)continue;let H=W[b.id];for(let P in H)u(H[P].object),delete H[P];delete W[b.id]}}function I(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function by(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,m){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],m[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,m,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*m[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==li&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let I=F===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Vn&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==bi&&!I)}function c(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:C,maxSamples:w}}function Ty(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ei,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let f=d.length!==0||m||i!==0||s;return s=m,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){t=u(d,m,0)},this.setState=function(d,m,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let x=r?0:i,y=x*4,_=h.clippingState||null;c.value=_,_=u(g,m,y,f);for(let C=0;C!==y;++C)_[C]=t[C];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,m,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let h=f+v*4,x=m.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function wy(n){let e=new WeakMap;function t(o,a){return a===kl?o.mapping=ir:a===Vl&&(o.mapping=sr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kl||a===Vl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gr(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Kr=4,lp=[.125,.215,.35,.446,.526,.582],hr=20,Th=new er,cp=new Ze,wh=null,Ah=0,Eh=0,Ch=!1,ur=(1+Math.sqrt(5))/2,$r=1/ur,up=[new L(-ur,$r,0),new L(ur,$r,0),new L(-$r,0,ur),new L($r,0,ur),new L(0,ur,-$r),new L(0,ur,$r),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Qr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){wh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wh,Ah,Eh),this._renderer.xr.enabled=Ch,e.scissorTest=!1,Tc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Ui,format:li,colorSpace:qs,depthBuffer:!1},s=hp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ay(r)),this._blurMaterial=Ey(r,e,t)}return s}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Th)}_sceneToCubeUV(e,t,i,s){let a=new gn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(cp),u.toneMapping=cs,u.autoClear=!1;let f=new zn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new Ke(new Pt,f),v=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(cp),v=!0);for(let h=0;h<6;h++){let x=h%3;x===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):x===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));let y=this._cubeSize;Tc(s,x*y,h>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ir||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Tc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Th)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=up[(s-r-1)%up.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ke(this._lodPlanes[s],l),m=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hr-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):hr;p>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hr}`);let h=[],x=0;for(let F=0;F<hr;++F){let I=F/v,M=Math.exp(-I*I/2);h.push(M),F===0?x+=M:F<p&&(x+=2*M)}for(let F=0;F<h.length;F++)h[F]=h[F]/x;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=h,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-i;let _=this._sizeLods[s],C=3*_*(s>y-Kr?s-y+Kr:0),w=4*(this._cubeSize-_);Tc(t,C,w,3*_,2*_),c.setRenderTarget(t),c.render(d,Th)}};function Ay(n){let e=[],t=[],i=[],s=n,r=n-Kr+1+lp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Kr?c=lp[o-n+Kr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,m=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,p=2,h=1,x=new Float32Array(v*g*f),y=new Float32Array(p*g*f),_=new Float32Array(h*g*f);for(let w=0;w<f;w++){let F=w%3*2/3-1,I=w>2?0:-1,M=[F,I,0,F+2/3,I,0,F+2/3,I+1,0,F,I,0,F+2/3,I+1,0,F,I+1,0];x.set(M,v*g*w),y.set(m,p*g*w);let b=[w,w,w,w,w,w];_.set(b,h*g*w)}let C=new St;C.setAttribute("position",new Kt(x,v)),C.setAttribute("uv",new Kt(y,p)),C.setAttribute("faceIndex",new Kt(_,h)),e.push(C),s>Kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function hp(n,e,t){let i=new ni(n,e,t);return i.texture.mapping=Qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Ey(n,e,t){let i=new Float32Array(hr),s=new L(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function dp(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function fp(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Oh(){return`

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
	`}function Cy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===kl||c===Vl,u=c===ir||c===sr;if(l||u){let d=e.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Qr(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Qr(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ry(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&or("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Py(n,e,t,i){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(e.remove(f),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(d){let m=d.attributes;for(let f in m)e.update(m[f],n.ARRAY_BUFFER)}function l(d){let m=[],f=d.index,g=d.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){let C=x[y+0],w=x[y+1],F=x[y+2];m.push(C,w,w,F,F,C)}}else if(g!==void 0){let x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){let C=y+0,w=y+1,F=y+2;m.push(C,w,w,F,F,C)}}else return;let p=new(yh(m)?Lo:Io)(m,1);p.version=v;let h=r.get(d);h&&e.remove(h),r.set(d,p)}function u(d){let m=r.get(d);if(m){let f=d.index;f!==null&&m.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Iy(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,f){n.drawElements(i,f,r,m*o),t.update(f,i,1)}function l(m,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,m*o,g),t.update(f,i,g))}function u(m,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,g);let p=0;for(let h=0;h<g;h++)p+=f[h];t.update(p,i,1)}function d(m,f,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<m.length;h++)l(m[h]/o,f[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,m,0,v,0,g);let h=0;for(let x=0;x<g;x++)h+=f[x]*v[x];t.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ly(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Dy(n,e,t){let i=new WeakMap,s=new Ot;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==d){let M=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",M)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*C*4*d),F=new Po(w,_,C,d);F.type=bi,F.needsUpdate=!0;let I=y*4;for(let b=0;b<d;b++){let D=p[b],W=h[b],H=x[b],P=_*C*4*b;for(let N=0;N<D.count;N++){let V=N*I;f===!0&&(s.fromBufferAttribute(D,N),w[P+V+0]=s.x,w[P+V+1]=s.y,w[P+V+2]=s.z,w[P+V+3]=0),g===!0&&(s.fromBufferAttribute(W,N),w[P+V+4]=s.x,w[P+V+5]=s.y,w[P+V+6]=s.z,w[P+V+7]=0),v===!0&&(s.fromBufferAttribute(H,N),w[P+V+8]=s.x,w[P+V+9]=s.y,w[P+V+10]=s.z,w[P+V+11]=H.itemSize===4?s.w:1)}}m={count:d,texture:F,size:new _e(_,C)},i.set(a,m),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Uy(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Lp=new Cn,pp=new $s(1,1),Dp=new Po,Up=new hl,Np=new Uo,mp=[],gp=[],vp=new Float32Array(16),yp=new Float32Array(9),xp=new Float32Array(4);function eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ec(n,e){let t=gp[e];t===void 0&&(t=new Int32Array(e),gp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;xp.set(i),n.uniformMatrix2fv(this.addr,!1,xp),hn(t,i)}}function ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;yp.set(i),n.uniformMatrix3fv(this.addr,!1,yp),hn(t,i)}}function Vy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;vp.set(i),n.uniformMatrix4fv(this.addr,!1,vp),hn(t,i)}}function Gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function $y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pp.compareFunction=mh,r=pp):r=Lp,t.setTexture2D(e||r,s)}function Ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Up,s)}function jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Np,s)}function Qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Dp,s)}function ex(n){switch(n){case 5126:return Ny;case 35664:return Fy;case 35665:return By;case 35666:return Oy;case 35674:return zy;case 35675:return ky;case 35676:return Vy;case 5124:case 35670:return Gy;case 35667:case 35671:return Hy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return qy;case 36294:return Yy;case 36295:return Zy;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Qy}}function tx(n,e){n.uniform1fv(this.addr,e)}function nx(n,e){let t=eo(e,this.size,2);n.uniform2fv(this.addr,t)}function ix(n,e){let t=eo(e,this.size,3);n.uniform3fv(this.addr,t)}function sx(n,e){let t=eo(e,this.size,4);n.uniform4fv(this.addr,t)}function rx(n,e){let t=eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ox(n,e){let t=eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ax(n,e){let t=eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lx(n,e){n.uniform1iv(this.addr,e)}function cx(n,e){n.uniform2iv(this.addr,e)}function ux(n,e){n.uniform3iv(this.addr,e)}function hx(n,e){n.uniform4iv(this.addr,e)}function dx(n,e){n.uniform1uiv(this.addr,e)}function fx(n,e){n.uniform2uiv(this.addr,e)}function px(n,e){n.uniform3uiv(this.addr,e)}function mx(n,e){n.uniform4uiv(this.addr,e)}function gx(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Lp,r[o])}function vx(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Up,r[o])}function yx(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Np,r[o])}function xx(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);un(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Dp,r[o])}function _x(n){switch(n){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ox;case 35676:return ax;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return ux;case 35669:case 35673:return hx;case 5125:return dx;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return xx}}var Ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ex(t.type)}},Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function _p(n,e){n.seq.push(e),n.map[e.id]=e}function Mx(n,e,t){let i=n.name,s=i.length;for(Rh.lastIndex=0;;){let r=Rh.exec(i),o=Rh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_p(t,l===void 0?new Ph(a,n,e):new Ih(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Lh(a),_p(t,d)),t=d}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Mx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Mp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bx=37297,Sx=0;function Tx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var bp=new dt;function wx(n){Ct._getMatrix(bp,Ct.workingColorSpace,n);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case Eo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Tx(n.getShaderSource(e),o)}else return s}function Ax(n,e){let t=wx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ex(n,e){let t;switch(e){case Uf:t="Linear";break;case Nf:t="Reinhard";break;case Ff:t="Cineon";break;case zl:t="ACESFilmic";break;case Of:t="AgX";break;case zf:t="Neutral";break;case Bf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new L;function Cx(){Ct.getLuminanceCoefficients(wc);let n=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function Px(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ix(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oa(n){return n!==""}function Tp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(n){return n.replace(Lx,Ux)}var Dx=new Map;function Ux(n,e){let t=mt[e];if(t===void 0){let i=Dx.get(e);if(i!==void 0)t=mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dh(t)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(n){return n.replace(Nx,Fx)}function Fx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ep(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Bx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Il?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function Ox(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case sr:e="ENVMAP_MODE_REFRACTION";break}return e}function kx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ih:e="ENVMAP_BLENDING_MULTIPLY";break;case Lf:e="ENVMAP_BLENDING_MIX";break;case Df:e="ENVMAP_BLENDING_ADD";break}return e}function Vx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Gx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Bx(t),l=Ox(t),u=zx(t),d=kx(t),m=Vx(t),f=Rx(t),g=Px(r),v=s.createProgram(),p,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oa).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oa).join(`
`),h.length>0&&(h+=`
`)):(p=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),h=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?mt.tonemapping_pars_fragment:"",t.toneMapping!==cs?Ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Ax("linearToOutputTexel",t.outputColorSpace),Cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=Dh(o),o=Tp(o,t),o=wp(o,t),a=Dh(a),a=Tp(a,t),a=wp(a,t),o=Ap(o),a=Ap(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=x+p+o,_=x+h+a,C=Mp(s,s.VERTEX_SHADER,y),w=Mp(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function F(D){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(v).trim(),H=s.getShaderInfoLog(C).trim(),P=s.getShaderInfoLog(w).trim(),N=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,w);else{let Y=Sp(s,C,"vertex"),O=Sp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+Y+`
`+O)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||P==="")&&(V=!1);V&&(D.diagnostics={runnable:N,programLog:W,vertexShader:{log:H,prefix:p},fragmentShader:{log:P,prefix:h}})}s.deleteShader(C),s.deleteShader(w),I=new jr(s,v),M=Ix(s,v)}let I;this.getUniforms=function(){return I===void 0&&F(this),I};let M;this.getAttributes=function(){return M===void 0&&F(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,bx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=w,this}var Hx=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nh(e),t.set(e,i)),i}},Nh=class{constructor(e){this.id=Hx++,this.code=e,this.usedTimes=0}};function Wx(n,e,t,i,s,r,o){let a=new kr,c=new Uh,l=new Set,u=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,D,W,H){let P=W.fog,N=H.geometry,V=M.isMeshStandardMaterial?W.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),O=Y&&Y.mapping===Qo?Y.image.height:null,q=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let oe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=oe!==void 0?oe.length:0,de=0;N.morphAttributes.position!==void 0&&(de=1),N.morphAttributes.normal!==void 0&&(de=2),N.morphAttributes.color!==void 0&&(de=3);let Me,$,K,ne;if(q){let ht=Ni[q];Me=ht.vertexShader,$=ht.fragmentShader}else Me=M.vertexShader,$=M.fragmentShader,c.update(M),K=c.getVertexShaderID(M),ne=c.getFragmentShaderID(M);let ie=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Re=H.isInstancedMesh===!0,we=H.isBatchedMesh===!0,Fe=!!M.map,ue=!!M.matcap,ve=!!Y,z=!!M.aoMap,ze=!!M.lightMap,xe=!!M.bumpMap,Le=!!M.normalMap,me=!!M.displacementMap,Ge=!!M.emissiveMap,Pe=!!M.metalnessMap,U=!!M.roughnessMap,T=M.anisotropy>0,re=M.clearcoat>0,he=M.dispersion>0,ge=M.iridescence>0,fe=M.sheen>0,He=M.transmission>0,Ee=T&&!!M.anisotropyMap,De=re&&!!M.clearcoatMap,nt=re&&!!M.clearcoatNormalMap,be=re&&!!M.clearcoatRoughnessMap,Ve=ge&&!!M.iridescenceMap,Qe=ge&&!!M.iridescenceThicknessMap,Q=fe&&!!M.sheenColorMap,S=fe&&!!M.sheenRoughnessMap,B=!!M.specularMap,k=!!M.specularColorMap,j=!!M.specularIntensityMap,E=He&&!!M.transmissionMap,Z=He&&!!M.thicknessMap,X=!!M.gradientMap,te=!!M.alphaMap,ce=M.alphaTest>0,Ae=!!M.alphaHash,je=!!M.extensions,rt=cs;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(rt=n.toneMapping);let vt={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:Me,fragmentShader:$,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:we,batchingColor:we&&H._colorsTexture!==null,instancing:Re,instancingColor:Re&&H.instanceColor!==null,instancingMorph:Re&&H.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:qs,alphaToCoverage:!!M.alphaToCoverage,map:Fe,matcap:ue,envMap:ve,envMapMode:ve&&Y.mapping,envMapCubeUVHeight:O,aoMap:z,lightMap:ze,bumpMap:xe,normalMap:Le,displacementMap:m&&me,emissiveMap:Ge,normalMapObjectSpace:Le&&M.normalMapType===Hf,normalMapTangentSpace:Le&&M.normalMapType===ph,metalnessMap:Pe,roughnessMap:U,anisotropy:T,anisotropyMap:Ee,clearcoat:re,clearcoatMap:De,clearcoatNormalMap:nt,clearcoatRoughnessMap:be,dispersion:he,iridescence:ge,iridescenceMap:Ve,iridescenceThicknessMap:Qe,sheen:fe,sheenColorMap:Q,sheenRoughnessMap:S,specularMap:B,specularColorMap:k,specularIntensityMap:j,transmission:He,transmissionMap:E,thicknessMap:Z,gradientMap:X,opaque:M.transparent===!1&&M.blending===Hs&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:ce,alphaHash:Ae,combine:M.combine,mapUv:Fe&&v(M.map.channel),aoMapUv:z&&v(M.aoMap.channel),lightMapUv:ze&&v(M.lightMap.channel),bumpMapUv:xe&&v(M.bumpMap.channel),normalMapUv:Le&&v(M.normalMap.channel),displacementMapUv:me&&v(M.displacementMap.channel),emissiveMapUv:Ge&&v(M.emissiveMap.channel),metalnessMapUv:Pe&&v(M.metalnessMap.channel),roughnessMapUv:U&&v(M.roughnessMap.channel),anisotropyMapUv:Ee&&v(M.anisotropyMap.channel),clearcoatMapUv:De&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:nt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:S&&v(M.sheenRoughnessMap.channel),specularMapUv:B&&v(M.specularMap.channel),specularColorMapUv:k&&v(M.specularColorMap.channel),specularIntensityMapUv:j&&v(M.specularIntensityMap.channel),transmissionMapUv:E&&v(M.transmissionMap.channel),thicknessMapUv:Z&&v(M.thicknessMap.channel),alphaMapUv:te&&v(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Le||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!N.attributes.uv&&(Fe||te),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Te,skinning:H.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:de,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Fe&&M.map.isVideoTexture===!0&&Ct.getTransfer(M.map.colorSpace)===zt,decodeVideoTextureEmissive:Ge&&M.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(M.emissiveMap.colorSpace)===zt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nt,flipSided:M.side===_n,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:je&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&M.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function h(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(x(b,M),y(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],D;if(b){let W=Ni[b];D=np.clone(W.uniforms)}else D=M.uniforms;return D}function C(M,b){let D;for(let W=0,H=u.length;W<H;W++){let P=u[W];if(P.cacheKey===b){D=P,++D.usedTimes;break}}return D===void 0&&(D=new Gx(n,b,M,r),u.push(D)),D}function w(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function F(M){c.remove(M)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:_,acquireProgram:C,releaseProgram:w,releaseShaderCache:F,programs:u,dispose:I}}function Xx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Cp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,m,f,g,v,p){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:m,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},n[e]=h):(h.id=d.id,h.object=d,h.geometry=m,h.material=f,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=p),e++,h}function a(d,m,f,g,v,p){let h=o(d,m,f,g,v,p);f.transmission>0?i.push(h):f.transparent===!0?s.push(h):t.push(h)}function c(d,m,f,g,v,p){let h=o(d,m,f,g,v,p);f.transmission>0?i.unshift(h):f.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,m){t.length>1&&t.sort(d||qx),i.length>1&&i.sort(m||Cp),s.length>1&&s.sort(m||Cp)}function u(){for(let d=e,m=n.length;d<m;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Yx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Rp,n.set(i,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ze};break;case"SpotLight":t={position:new L,direction:new L,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Jx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $x=0;function Kx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jx(n){let e=new Zx,t=Jx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new bt,o=new bt;function a(l){let u=0,d=0,m=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,v=0,p=0,h=0,x=0,y=0,_=0,C=0,w=0,F=0;l.sort(Kx);for(let M=0,b=l.length;M<b;M++){let D=l[M],W=D.color,H=D.intensity,P=D.distance,N=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=W.r*H,d+=W.g*H,m+=W.b*H;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],H);F++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,O=t.get(D);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=D.shadow.matrix,x++}i.directional[f]=V,f++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(W).multiplyScalar(H),V.distance=P,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[v]=V;let Y=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,Y.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[v]=Y.matrix,D.castShadow){let O=t.get(D);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=N,_++}v++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(W).multiplyScalar(H),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=V,p++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let Y=D.shadow,O=t.get(D);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,O.shadowCameraNear=Y.camera.near,O.shadowCameraFar=Y.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=D.shadow.matrix,y++}i.point[g]=V,g++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(H),V.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[h]=V,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=m;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==h||I.numDirectionalShadows!==x||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==C||I.numLightProbes!==F)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=F,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=h,I.numDirectionalShadows=x,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=C,I.numLightProbes=F,i.version=$x++)}function c(l,u){let d=0,m=0,f=0,g=0,v=0,p=u.matrixWorldInverse;for(let h=0,x=l.length;h<x;h++){let y=l[h];if(y.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(y.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function Pp(n){let e=new jx(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Qx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pp(n),e.set(s,[a])):r>=o.length?(a=new Pp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`;function n_(n,e,t){let i=new Xr,s=new _e,r=new _e,o=new Ot,a=new yl({depthPacking:Gf}),c=new xl,l={},u=t.maxTextureSize,d={[is]:_n,[_n]:is,[Nt]:Nt},m=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:e_,fragmentShader:t_}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ke(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let h=this.type;this.render=function(w,F,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ls),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=h!==Li&&this.type===Li,P=h===Li&&this.type!==Li;for(let N=0,V=w.length;N<V;N++){let Y=w[N],O=Y.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();if(s.multiply(q),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,O.mapSize.y=r.y)),O.map===null||H===!0||P===!0){let J=this.type!==Li?{minFilter:On,magFilter:On}:{};O.map!==null&&O.map.dispose(),O.map=new ni(s.x,s.y,J),O.map.texture.name=Y.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let oe=O.getViewportCount();for(let J=0;J<oe;J++){let de=O.getViewport(J);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),W.viewport(o),O.updateMatrices(Y,J),i=O.getFrustum(),_(F,I,O.camera,Y,this.type)}O.isPointLightShadow!==!0&&this.type===Li&&x(O,I),O.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(M,b,D)};function x(w,F){let I=e.update(v);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ni(s.x,s.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(F,null,I,m,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(F,null,I,f,v,null)}function y(w,F,I,M){let b=null,D=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=I.isPointLight===!0?c:a,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let W=b.uuid,H=F.uuid,P=l[W];P===void 0&&(P={},l[W]=P);let N=P[H];N===void 0&&(N=b.clone(),P[H]=N,F.addEventListener("dispose",C)),b=N}if(b.visible=F.visible,b.wireframe=F.wireframe,M===Li?b.side=F.shadowSide!==null?F.shadowSide:F.side:b.side=F.shadowSide!==null?F.shadowSide:d[F.side],b.alphaMap=F.alphaMap,b.alphaTest=F.alphaTest,b.map=F.map,b.clipShadows=F.clipShadows,b.clippingPlanes=F.clippingPlanes,b.clipIntersection=F.clipIntersection,b.displacementMap=F.displacementMap,b.displacementScale=F.displacementScale,b.displacementBias=F.displacementBias,b.wireframeLinewidth=F.wireframeLinewidth,b.linewidth=F.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let W=n.properties.get(b);W.light=I}return b}function _(w,F,I,M,b){if(w.visible===!1)return;if(w.layers.test(F.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Li)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let H=e.update(w),P=w.material;if(Array.isArray(P)){let N=H.groups;for(let V=0,Y=N.length;V<Y;V++){let O=N[V],q=P[O.materialIndex];if(q&&q.visible){let oe=y(w,q,M,b);w.onBeforeShadow(n,w,F,I,H,oe,O),n.renderBufferDirect(I,null,H,oe,w,O),w.onAfterShadow(n,w,F,I,H,oe,O)}}}else if(P.visible){let N=y(w,P,M,b);w.onBeforeShadow(n,w,F,I,H,N,null),n.renderBufferDirect(I,null,H,N,w,null),w.onAfterShadow(n,w,F,I,H,N,null)}}let W=w.children;for(let H=0,P=W.length;H<P;H++)_(W[H],F,I,M,b)}function C(w){w.target.removeEventListener("dispose",C);for(let I in l){let M=l[I],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var i_={[Ll]:Dl,[Ul]:Bl,[Nl]:Ol,[Ws]:Fl,[Dl]:Ll,[Bl]:Ul,[Ol]:Nl,[Fl]:Ws};function s_(n,e){function t(){let E=!1,Z=new Ot,X=null,te=new Ot(0,0,0,0);return{setMask:function(ce){X!==ce&&!E&&(n.colorMask(ce,ce,ce,ce),X=ce)},setLocked:function(ce){E=ce},setClear:function(ce,Ae,je,rt,vt){vt===!0&&(ce*=rt,Ae*=rt,je*=rt),Z.set(ce,Ae,je,rt),te.equals(Z)===!1&&(n.clearColor(ce,Ae,je,rt),te.copy(Z))},reset:function(){E=!1,X=null,te.set(-1,0,0,0)}}}function i(){let E=!1,Z=!1,X=null,te=null,ce=null;return{setReversed:function(Ae){if(Z!==Ae){let je=e.get("EXT_clip_control");Z?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let rt=ce;ce=null,this.setClear(rt)}Z=Ae},getReversed:function(){return Z},setTest:function(Ae){Ae?ie(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(Ae){X!==Ae&&!E&&(n.depthMask(Ae),X=Ae)},setFunc:function(Ae){if(Z&&(Ae=i_[Ae]),te!==Ae){switch(Ae){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=Ae}},setLocked:function(Ae){E=Ae},setClear:function(Ae){ce!==Ae&&(Z&&(Ae=1-Ae),n.clearDepth(Ae),ce=Ae)},reset:function(){E=!1,X=null,te=null,ce=null,Z=!1}}}function s(){let E=!1,Z=null,X=null,te=null,ce=null,Ae=null,je=null,rt=null,vt=null;return{setTest:function(ht){E||(ht?ie(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(ht){Z!==ht&&!E&&(n.stencilMask(ht),Z=ht)},setFunc:function(ht,Gt,ct){(X!==ht||te!==Gt||ce!==ct)&&(n.stencilFunc(ht,Gt,ct),X=ht,te=Gt,ce=ct)},setOp:function(ht,Gt,ct){(Ae!==ht||je!==Gt||rt!==ct)&&(n.stencilOp(ht,Gt,ct),Ae=ht,je=Gt,rt=ct)},setLocked:function(ht){E=ht},setClear:function(ht){vt!==ht&&(n.clearStencil(ht),vt=ht)},reset:function(){E=!1,Z=null,X=null,te=null,ce=null,Ae=null,je=null,rt=null,vt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},m=new WeakMap,f=[],g=null,v=!1,p=null,h=null,x=null,y=null,_=null,C=null,w=null,F=new Ze(0,0,0),I=0,M=!1,b=null,D=null,W=null,H=null,P=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=Y>=2);let q=null,oe={},J=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),Me=new Ot().fromArray(J),$=new Ot().fromArray(de);function K(E,Z,X,te){let ce=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(E,Ae),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<X;je++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(Z+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return Ae}let ne={};ne[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Ws),xe(!1),Le(Qu),ie(n.CULL_FACE),z(ls);function ie(E){u[E]!==!0&&(n.enable(E),u[E]=!0)}function Te(E){u[E]!==!1&&(n.disable(E),u[E]=!1)}function Re(E,Z){return d[E]!==Z?(n.bindFramebuffer(E,Z),d[E]=Z,E===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Z),E===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Z),!0):!1}function we(E,Z){let X=f,te=!1;if(E){X=m.get(Z),X===void 0&&(X=[],m.set(Z,X));let ce=E.textures;if(X.length!==ce.length||X[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,je=ce.length;Ae<je;Ae++)X[Ae]=n.COLOR_ATTACHMENT0+Ae;X.length=ce.length,te=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,te=!0);te&&n.drawBuffers(X)}function Fe(E){return g!==E?(n.useProgram(E),g=E,!0):!1}let ue={[Ts]:n.FUNC_ADD,[mf]:n.FUNC_SUBTRACT,[gf]:n.FUNC_REVERSE_SUBTRACT};ue[vf]=n.MIN,ue[yf]=n.MAX;let ve={[xf]:n.ZERO,[_f]:n.ONE,[Mf]:n.SRC_COLOR,[sl]:n.SRC_ALPHA,[Ef]:n.SRC_ALPHA_SATURATE,[wf]:n.DST_COLOR,[Sf]:n.DST_ALPHA,[bf]:n.ONE_MINUS_SRC_COLOR,[rl]:n.ONE_MINUS_SRC_ALPHA,[Af]:n.ONE_MINUS_DST_COLOR,[Tf]:n.ONE_MINUS_DST_ALPHA,[Cf]:n.CONSTANT_COLOR,[Rf]:n.ONE_MINUS_CONSTANT_COLOR,[Pf]:n.CONSTANT_ALPHA,[If]:n.ONE_MINUS_CONSTANT_ALPHA};function z(E,Z,X,te,ce,Ae,je,rt,vt,ht){if(E===ls){v===!0&&(Te(n.BLEND),v=!1);return}if(v===!1&&(ie(n.BLEND),v=!0),E!==pf){if(E!==p||ht!==M){if((h!==Ts||_!==Ts)&&(n.blendEquation(n.FUNC_ADD),h=Ts,_=Ts),ht)switch(E){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.ONE,n.ONE);break;case th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}x=null,y=null,C=null,w=null,F.set(0,0,0),I=0,p=E,M=ht}return}ce=ce||Z,Ae=Ae||X,je=je||te,(Z!==h||ce!==_)&&(n.blendEquationSeparate(ue[Z],ue[ce]),h=Z,_=ce),(X!==x||te!==y||Ae!==C||je!==w)&&(n.blendFuncSeparate(ve[X],ve[te],ve[Ae],ve[je]),x=X,y=te,C=Ae,w=je),(rt.equals(F)===!1||vt!==I)&&(n.blendColor(rt.r,rt.g,rt.b,vt),F.copy(rt),I=vt),p=E,M=!1}function ze(E,Z){E.side===Nt?Te(n.CULL_FACE):ie(n.CULL_FACE);let X=E.side===_n;Z&&(X=!X),xe(X),E.blending===Hs&&E.transparent===!1?z(ls):z(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);let te=E.stencilWrite;a.setTest(te),te&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ge(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(E){b!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),b=E)}function Le(E){E!==df?(ie(n.CULL_FACE),E!==D&&(E===Qu?n.cullFace(n.BACK):E===ff?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),D=E}function me(E){E!==W&&(V&&n.lineWidth(E),W=E)}function Ge(E,Z,X){E?(ie(n.POLYGON_OFFSET_FILL),(H!==Z||P!==X)&&(n.polygonOffset(Z,X),H=Z,P=X)):Te(n.POLYGON_OFFSET_FILL)}function Pe(E){E?ie(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function U(E){E===void 0&&(E=n.TEXTURE0+N-1),q!==E&&(n.activeTexture(E),q=E)}function T(E,Z,X){X===void 0&&(q===null?X=n.TEXTURE0+N-1:X=q);let te=oe[X];te===void 0&&(te={type:void 0,texture:void 0},oe[X]=te),(te.type!==E||te.texture!==Z)&&(q!==X&&(n.activeTexture(X),q=X),n.bindTexture(E,Z||ne[E]),te.type=E,te.texture=Z)}function re(){let E=oe[q];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function he(){try{n.compressedTexImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ge(){try{n.compressedTexImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function fe(){try{n.texSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function He(){try{n.texSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function De(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function nt(){try{n.texStorage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ve(){try{n.texImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Qe(){try{n.texImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Q(E){Me.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),Me.copy(E))}function S(E){$.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),$.copy(E))}function B(E,Z){let X=l.get(Z);X===void 0&&(X=new WeakMap,l.set(Z,X));let te=X.get(E);te===void 0&&(te=n.getUniformBlockIndex(Z,E.name),X.set(E,te))}function k(E,Z){let te=l.get(Z).get(E);c.get(Z)!==te&&(n.uniformBlockBinding(Z,te,E.__bindingPointIndex),c.set(Z,te))}function j(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},q=null,oe={},d={},m=new WeakMap,f=[],g=null,v=!1,p=null,h=null,x=null,y=null,_=null,C=null,w=null,F=new Ze(0,0,0),I=0,M=!1,b=null,D=null,W=null,H=null,P=null,Me.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Te,bindFramebuffer:Re,drawBuffers:we,useProgram:Fe,setBlending:z,setMaterial:ze,setFlipSided:xe,setCullFace:Le,setLineWidth:me,setPolygonOffset:Ge,setScissorTest:Pe,activeTexture:U,bindTexture:T,unbindTexture:re,compressedTexImage2D:he,compressedTexImage3D:ge,texImage2D:Ve,texImage3D:Qe,updateUBOMapping:B,uniformBlockBinding:k,texStorage2D:nt,texStorage3D:be,texSubImage2D:fe,texSubImage3D:He,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Q,viewport:S,reset:j}}function r_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,u=new WeakMap,d,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return f?new OffscreenCanvas(U,T):zr("canvas")}function v(U,T,re){let he=1,ge=Pe(U);if((ge.width>re||ge.height>re)&&(he=re/Math.max(ge.width,ge.height)),he<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let fe=Math.floor(he*ge.width),He=Math.floor(he*ge.height);d===void 0&&(d=g(fe,He));let Ee=T?g(fe,He):d;return Ee.width=fe,Ee.height=He,Ee.getContext("2d").drawImage(U,0,0,fe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+fe+"x"+He+")."),Ee}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function p(U){return U.generateMipmaps}function h(U){n.generateMipmap(U)}function x(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,T,re,he,ge=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let fe=T;if(T===n.RED&&(re===n.FLOAT&&(fe=n.R32F),re===n.HALF_FLOAT&&(fe=n.R16F),re===n.UNSIGNED_BYTE&&(fe=n.R8)),T===n.RED_INTEGER&&(re===n.UNSIGNED_BYTE&&(fe=n.R8UI),re===n.UNSIGNED_SHORT&&(fe=n.R16UI),re===n.UNSIGNED_INT&&(fe=n.R32UI),re===n.BYTE&&(fe=n.R8I),re===n.SHORT&&(fe=n.R16I),re===n.INT&&(fe=n.R32I)),T===n.RG&&(re===n.FLOAT&&(fe=n.RG32F),re===n.HALF_FLOAT&&(fe=n.RG16F),re===n.UNSIGNED_BYTE&&(fe=n.RG8)),T===n.RG_INTEGER&&(re===n.UNSIGNED_BYTE&&(fe=n.RG8UI),re===n.UNSIGNED_SHORT&&(fe=n.RG16UI),re===n.UNSIGNED_INT&&(fe=n.RG32UI),re===n.BYTE&&(fe=n.RG8I),re===n.SHORT&&(fe=n.RG16I),re===n.INT&&(fe=n.RG32I)),T===n.RGB_INTEGER&&(re===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),re===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),re===n.UNSIGNED_INT&&(fe=n.RGB32UI),re===n.BYTE&&(fe=n.RGB8I),re===n.SHORT&&(fe=n.RGB16I),re===n.INT&&(fe=n.RGB32I)),T===n.RGBA_INTEGER&&(re===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),re===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),re===n.UNSIGNED_INT&&(fe=n.RGBA32UI),re===n.BYTE&&(fe=n.RGBA8I),re===n.SHORT&&(fe=n.RGBA16I),re===n.INT&&(fe=n.RGBA32I)),T===n.RGB&&re===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),T===n.RGBA){let He=ge?Eo:Ct.getTransfer(he);re===n.FLOAT&&(fe=n.RGBA32F),re===n.HALF_FLOAT&&(fe=n.RGBA16F),re===n.UNSIGNED_BYTE&&(fe=He===zt?n.SRGB8_ALPHA8:n.RGBA8),re===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),re===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function _(U,T){let re;return U?T===null||T===Di||T===rr?re=n.DEPTH24_STENCIL8:T===bi?re=n.DEPTH32F_STENCIL8:T===Jr&&(re=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===rr?re=n.DEPTH_COMPONENT24:T===bi?re=n.DEPTH_COMPONENT32F:T===Jr&&(re=n.DEPTH_COMPONENT16),re}function C(U,T){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==On&&U.minFilter!==xn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function w(U){let T=U.target;T.removeEventListener("dispose",w),I(T),T.isVideoTexture&&u.delete(T)}function F(U){let T=U.target;T.removeEventListener("dispose",F),b(T)}function I(U){let T=i.get(U);if(T.__webglInit===void 0)return;let re=U.source,he=m.get(re);if(he){let ge=he[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&M(U),Object.keys(he).length===0&&m.delete(re)}i.remove(U)}function M(U){let T=i.get(U);n.deleteTexture(T.__webglTexture);let re=U.source,he=m.get(re);delete he[T.__cacheKey],o.memory.textures--}function b(U){let T=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let ge=0;ge<T.__webglFramebuffer[he].length;ge++)n.deleteFramebuffer(T.__webglFramebuffer[he][ge]);else n.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)n.deleteFramebuffer(T.__webglFramebuffer[he]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=U.textures;for(let he=0,ge=re.length;he<ge;he++){let fe=i.get(re[he]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(re[he])}i.remove(U)}let D=0;function W(){D=0}function H(){let U=D;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),D+=1,U}function P(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function N(U,T){let re=i.get(U);if(U.isVideoTexture&&me(U),U.isRenderTargetTexture===!1&&U.version>0&&re.__version!==U.version){let he=U.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(re,U,T);return}}t.bindTexture(n.TEXTURE_2D,re.__webglTexture,n.TEXTURE0+T)}function V(U,T){let re=i.get(U);if(U.version>0&&re.__version!==U.version){$(re,U,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,re.__webglTexture,n.TEXTURE0+T)}function Y(U,T){let re=i.get(U);if(U.version>0&&re.__version!==U.version){$(re,U,T);return}t.bindTexture(n.TEXTURE_3D,re.__webglTexture,n.TEXTURE0+T)}function O(U,T){let re=i.get(U);if(U.version>0&&re.__version!==U.version){K(re,U,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture,n.TEXTURE0+T)}let q={[ti]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[ol]:n.MIRRORED_REPEAT},oe={[On]:n.NEAREST,[kf]:n.NEAREST_MIPMAP_NEAREST,[ea]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Gl]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},J={[Wf]:n.NEVER,[$f]:n.ALWAYS,[Xf]:n.LESS,[mh]:n.LEQUAL,[qf]:n.EQUAL,[Jf]:n.GEQUAL,[Yf]:n.GREATER,[Zf]:n.NOTEQUAL};function de(U,T){if(T.type===bi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===xn||T.magFilter===Gl||T.magFilter===ea||T.magFilter===Rs||T.minFilter===xn||T.minFilter===Gl||T.minFilter===ea||T.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,q[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,q[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,q[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,oe[T.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,oe[T.minFilter]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===On||T.minFilter!==ea&&T.minFilter!==Rs||T.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Me(U,T){let re=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",w));let he=T.source,ge=m.get(he);ge===void 0&&(ge={},m.set(he,ge));let fe=P(T);if(fe!==U.__cacheKey){ge[fe]===void 0&&(ge[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,re=!0),ge[fe].usedTimes++;let He=ge[U.__cacheKey];He!==void 0&&(ge[U.__cacheKey].usedTimes--,He.usedTimes===0&&M(T)),U.__cacheKey=fe,U.__webglTexture=ge[fe].texture}return re}function $(U,T,re){let he=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=n.TEXTURE_3D);let ge=Me(U,T),fe=T.source;t.bindTexture(he,U.__webglTexture,n.TEXTURE0+re);let He=i.get(fe);if(fe.version!==He.__version||ge===!0){t.activeTexture(n.TEXTURE0+re);let Ee=Ct.getPrimaries(Ct.workingColorSpace),De=T.colorSpace===Jn?null:Ct.getPrimaries(T.colorSpace),nt=T.colorSpace===Jn||Ee===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let be=v(T.image,!1,s.maxTextureSize);be=Ge(T,be);let Ve=r.convert(T.format,T.colorSpace),Qe=r.convert(T.type),Q=y(T.internalFormat,Ve,Qe,T.colorSpace,T.isVideoTexture);de(he,T);let S,B=T.mipmaps,k=T.isVideoTexture!==!0,j=He.__version===void 0||ge===!0,E=fe.dataReady,Z=C(T,be);if(T.isDepthTexture)Q=_(T.format===Xs,T.type),j&&(k?t.texStorage2D(n.TEXTURE_2D,1,Q,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,Q,be.width,be.height,0,Ve,Qe,null));else if(T.isDataTexture)if(B.length>0){k&&j&&t.texStorage2D(n.TEXTURE_2D,Z,Q,B[0].width,B[0].height);for(let X=0,te=B.length;X<te;X++)S=B[X],k?E&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,Ve,Qe,S.data):t.texImage2D(n.TEXTURE_2D,X,Q,S.width,S.height,0,Ve,Qe,S.data);T.generateMipmaps=!1}else k?(j&&t.texStorage2D(n.TEXTURE_2D,Z,Q,be.width,be.height),E&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,Ve,Qe,be.data)):t.texImage2D(n.TEXTURE_2D,0,Q,be.width,be.height,0,Ve,Qe,be.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&j&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Z,Q,B[0].width,B[0].height,be.depth);for(let X=0,te=B.length;X<te;X++)if(S=B[X],T.format!==li)if(Ve!==null)if(k){if(E)if(T.layerUpdates.size>0){let ce=Sh(S.width,S.height,T.format,T.type);for(let Ae of T.layerUpdates){let je=S.data.subarray(Ae*ce/S.data.BYTES_PER_ELEMENT,(Ae+1)*ce/S.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,Ae,S.width,S.height,1,Ve,je)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,S.width,S.height,be.depth,Ve,S.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Q,S.width,S.height,be.depth,0,S.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?E&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,S.width,S.height,be.depth,Ve,Qe,S.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Q,S.width,S.height,be.depth,0,Ve,Qe,S.data)}else{k&&j&&t.texStorage2D(n.TEXTURE_2D,Z,Q,B[0].width,B[0].height);for(let X=0,te=B.length;X<te;X++)S=B[X],T.format!==li?Ve!==null?k?E&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,Ve,S.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Q,S.width,S.height,0,S.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?E&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,S.width,S.height,Ve,Qe,S.data):t.texImage2D(n.TEXTURE_2D,X,Q,S.width,S.height,0,Ve,Qe,S.data)}else if(T.isDataArrayTexture)if(k){if(j&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Z,Q,be.width,be.height,be.depth),E)if(T.layerUpdates.size>0){let X=Sh(be.width,be.height,T.format,T.type);for(let te of T.layerUpdates){let ce=be.data.subarray(te*X/be.data.BYTES_PER_ELEMENT,(te+1)*X/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,be.width,be.height,1,Ve,Qe,ce)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ve,Qe,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,be.width,be.height,be.depth,0,Ve,Qe,be.data);else if(T.isData3DTexture)k?(j&&t.texStorage3D(n.TEXTURE_3D,Z,Q,be.width,be.height,be.depth),E&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ve,Qe,be.data)):t.texImage3D(n.TEXTURE_3D,0,Q,be.width,be.height,be.depth,0,Ve,Qe,be.data);else if(T.isFramebufferTexture){if(j)if(k)t.texStorage2D(n.TEXTURE_2D,Z,Q,be.width,be.height);else{let X=be.width,te=be.height;for(let ce=0;ce<Z;ce++)t.texImage2D(n.TEXTURE_2D,ce,Q,X,te,0,Ve,Qe,null),X>>=1,te>>=1}}else if(B.length>0){if(k&&j){let X=Pe(B[0]);t.texStorage2D(n.TEXTURE_2D,Z,Q,X.width,X.height)}for(let X=0,te=B.length;X<te;X++)S=B[X],k?E&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ve,Qe,S):t.texImage2D(n.TEXTURE_2D,X,Q,Ve,Qe,S);T.generateMipmaps=!1}else if(k){if(j){let X=Pe(be);t.texStorage2D(n.TEXTURE_2D,Z,Q,X.width,X.height)}E&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ve,Qe,be)}else t.texImage2D(n.TEXTURE_2D,0,Q,Ve,Qe,be);p(T)&&h(he),He.__version=fe.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function K(U,T,re){if(T.image.length!==6)return;let he=Me(U,T),ge=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+re);let fe=i.get(ge);if(ge.version!==fe.__version||he===!0){t.activeTexture(n.TEXTURE0+re);let He=Ct.getPrimaries(Ct.workingColorSpace),Ee=T.colorSpace===Jn?null:Ct.getPrimaries(T.colorSpace),De=T.colorSpace===Jn||He===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let nt=T.isCompressedTexture||T.image[0].isCompressedTexture,be=T.image[0]&&T.image[0].isDataTexture,Ve=[];for(let te=0;te<6;te++)!nt&&!be?Ve[te]=v(T.image[te],!0,s.maxCubemapSize):Ve[te]=be?T.image[te].image:T.image[te],Ve[te]=Ge(T,Ve[te]);let Qe=Ve[0],Q=r.convert(T.format,T.colorSpace),S=r.convert(T.type),B=y(T.internalFormat,Q,S,T.colorSpace),k=T.isVideoTexture!==!0,j=fe.__version===void 0||he===!0,E=ge.dataReady,Z=C(T,Qe);de(n.TEXTURE_CUBE_MAP,T);let X;if(nt){k&&j&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Z,B,Qe.width,Qe.height);for(let te=0;te<6;te++){X=Ve[te].mipmaps;for(let ce=0;ce<X.length;ce++){let Ae=X[ce];T.format!==li?Q!==null?k?E&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce,0,0,Ae.width,Ae.height,Q,Ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce,B,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce,0,0,Ae.width,Ae.height,Q,S,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce,B,Ae.width,Ae.height,0,Q,S,Ae.data)}}}else{if(X=T.mipmaps,k&&j){X.length>0&&Z++;let te=Pe(Ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Z,B,te.width,te.height)}for(let te=0;te<6;te++)if(be){k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ve[te].width,Ve[te].height,Q,S,Ve[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,B,Ve[te].width,Ve[te].height,0,Q,S,Ve[te].data);for(let ce=0;ce<X.length;ce++){let je=X[ce].image[te].image;k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce+1,0,0,je.width,je.height,Q,S,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce+1,B,je.width,je.height,0,Q,S,je.data)}}else{k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Q,S,Ve[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,B,Q,S,Ve[te]);for(let ce=0;ce<X.length;ce++){let Ae=X[ce];k?E&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce+1,0,0,Q,S,Ae.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ce+1,B,Q,S,Ae.image[te])}}}p(T)&&h(n.TEXTURE_CUBE_MAP),fe.__version=ge.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ne(U,T,re,he,ge,fe){let He=r.convert(re.format,re.colorSpace),Ee=r.convert(re.type),De=y(re.internalFormat,He,Ee,re.colorSpace),nt=i.get(T),be=i.get(re);if(be.__renderTarget=T,!nt.__hasExternalTextures){let Ve=Math.max(1,T.width>>fe),Qe=Math.max(1,T.height>>fe);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,fe,De,Ve,Qe,T.depth,0,He,Ee,null):t.texImage2D(ge,fe,De,Ve,Qe,0,He,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ge,be.__webglTexture,0,xe(T)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ge,be.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(U,T,re){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){let he=T.depthTexture,ge=he&&he.isDepthTexture?he.type:null,fe=_(T.stencilBuffer,ge),He=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=xe(T);Le(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,fe,T.width,T.height):re?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,fe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,fe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,He,n.RENDERBUFFER,U)}else{let he=T.textures;for(let ge=0;ge<he.length;ge++){let fe=he[ge],He=r.convert(fe.format,fe.colorSpace),Ee=r.convert(fe.type),De=y(fe.internalFormat,He,Ee,fe.colorSpace),nt=xe(T);re&&Le(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,De,T.width,T.height):Le(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,De,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,De,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=i.get(T.depthTexture);he.__renderTarget=T,(!he.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let ge=he.__webglTexture,fe=xe(T);if(T.depthTexture.format===Gs)Le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else if(T.depthTexture.format===Xs)Le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Re(U){let T=i.get(U),re=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let he=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){let ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",ge)};he.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=he}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");Te(T.__webglFramebuffer,U)}else if(re){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=n.createRenderbuffer(),ie(T.__webglDepthbuffer[he],U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ie(T.__webglDepthbuffer,U,!1);else{let he=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(U,T,re){let he=i.get(U);T!==void 0&&ne(he.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),re!==void 0&&Re(U)}function Fe(U){let T=U.texture,re=i.get(U),he=i.get(T);U.addEventListener("dispose",F);let ge=U.textures,fe=U.isWebGLCubeRenderTarget===!0,He=ge.length>1;if(He||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=T.version,o.memory.textures++),fe){re.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(T.mipmaps&&T.mipmaps.length>0){re.__webglFramebuffer[Ee]=[];for(let De=0;De<T.mipmaps.length;De++)re.__webglFramebuffer[Ee][De]=n.createFramebuffer()}else re.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){re.__webglFramebuffer=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)re.__webglFramebuffer[Ee]=n.createFramebuffer()}else re.__webglFramebuffer=n.createFramebuffer();if(He)for(let Ee=0,De=ge.length;Ee<De;Ee++){let nt=i.get(ge[Ee]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Le(U)===!1){re.__webglMultisampledFramebuffer=n.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ee=0;Ee<ge.length;Ee++){let De=ge[Ee];re.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,re.__webglColorRenderbuffer[Ee]);let nt=r.convert(De.format,De.colorSpace),be=r.convert(De.type),Ve=y(De.internalFormat,nt,be,De.colorSpace,U.isXRRenderTarget===!0),Qe=xe(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,Ve,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,re.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(re.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(re.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),de(n.TEXTURE_CUBE_MAP,T);for(let Ee=0;Ee<6;Ee++)if(T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)ne(re.__webglFramebuffer[Ee][De],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,De);else ne(re.__webglFramebuffer[Ee],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);p(T)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Ee=0,De=ge.length;Ee<De;Ee++){let nt=ge[Ee],be=i.get(nt);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),de(n.TEXTURE_2D,nt),ne(re.__webglFramebuffer,U,nt,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),p(nt)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ee=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,he.__webglTexture),de(Ee,T),T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)ne(re.__webglFramebuffer[De],U,T,n.COLOR_ATTACHMENT0,Ee,De);else ne(re.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,Ee,0);p(T)&&h(Ee),t.unbindTexture()}U.depthBuffer&&Re(U)}function ue(U){let T=U.textures;for(let re=0,he=T.length;re<he;re++){let ge=T[re];if(p(ge)){let fe=x(U),He=i.get(ge).__webglTexture;t.bindTexture(fe,He),h(fe),t.unbindTexture()}}}let ve=[],z=[];function ze(U){if(U.samples>0){if(Le(U)===!1){let T=U.textures,re=U.width,he=U.height,ge=n.COLOR_BUFFER_BIT,fe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=i.get(U),Ee=T.length>1;if(Ee)for(let De=0;De<T.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let De=0;De<T.length;De++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,He.__webglColorRenderbuffer[De]);let nt=i.get(T[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,re,he,0,0,re,he,ge,n.NEAREST),c===!0&&(ve.length=0,z.length=0,ve.push(n.COLOR_ATTACHMENT0+De),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ve.push(fe),z.push(fe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let De=0;De<T.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,He.__webglColorRenderbuffer[De]);let nt=i.get(T[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,nt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function xe(U){return Math.min(s.maxSamples,U.samples)}function Le(U){let T=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function me(U){let T=o.render.frame;u.get(U)!==T&&(u.set(U,T),U.update())}function Ge(U,T){let re=U.colorSpace,he=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||re!==qs&&re!==Jn&&(Ct.getTransfer(re)===zt?(he!==li||ge!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),T}function Pe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=O,this.rebindTextures=we,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Le}function o_(n,e){function t(i,s=Jn){let r,o=Ct.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.BYTE;if(i===oh)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===Hl)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===ch)return n.RGB;if(i===li)return n.RGBA;if(i===uh)return n.LUMINANCE;if(i===hh)return n.LUMINANCE_ALPHA;if(i===Gs)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===ql)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===dh)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===ta||i===na||i===ia||i===sa)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Kl||i===jl||i===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ec||i===tc)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===uc||i===hc||i===dc||i===fc||i===pc||i===mc||i===gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ra||i===vc||i===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ra)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fh||i===xc||i===_c||i===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var a_={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),h=this._getHandJoint(l,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&m>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Yt({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new At(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends ss{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,m=null,f=null,g=null,v=new Fh,p=t.getContextAttributes(),h=null,x=null,y=[],_=[],C=new _e,w=null,F=new gn;F.viewport=new Ot;let I=new gn;I.viewport=new Ot;let M=[F,I],b=new Rl,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=y[$];return K===void 0&&(K=new aa,y[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=y[$];return K===void 0&&(K=new aa,y[$]=K),K.getGripSpace()},this.getHand=function($){let K=y[$];return K===void 0&&(K=new aa,y[$]=K),K.getHandSpace()};function H($){let K=_.indexOf($.inputSource);if(K===-1)return;let ne=y[K];ne!==void 0&&(ne.update($.inputSource,$.frame,l||o),ne.dispatchEvent({type:$.type,data:$.inputSource}))}function P(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",N);for(let $=0;$<y.length;$++){let K=_[$];K!==null&&(_[$]=null,y[$].disconnect(K))}D=null,W=null,v.reset(),e.setRenderTarget(h),f=null,m=null,d=null,s=null,x=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",P),s.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ne=null,ie=null,Te=null;p.depth&&(Te=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?Xs:Gs,ie=p.stencil?rr:Di);let Re={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};d=new XRWebGLBinding(s,t),m=d.createProjectionLayer(Re),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new ni(m.textureWidth,m.textureHeight,{format:li,type:Vn,depthTexture:new $s(m.textureWidth,m.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}else{let ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ni(f.framebufferWidth,f.framebufferHeight,{format:li,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N($){for(let K=0;K<$.removed.length;K++){let ne=$.removed[K],ie=_.indexOf(ne);ie>=0&&(_[ie]=null,y[ie].disconnect(ne))}for(let K=0;K<$.added.length;K++){let ne=$.added[K],ie=_.indexOf(ne);if(ie===-1){for(let Re=0;Re<y.length;Re++)if(Re>=_.length){_.push(ne),ie=Re;break}else if(_[Re]===null){_[Re]=ne,ie=Re;break}if(ie===-1)break}let Te=y[ie];Te&&Te.connect(ne)}}let V=new L,Y=new L;function O($,K,ne){V.setFromMatrixPosition(K.matrixWorld),Y.setFromMatrixPosition(ne.matrixWorld);let ie=V.distanceTo(Y),Te=K.projectionMatrix.elements,Re=ne.projectionMatrix.elements,we=Te[14]/(Te[10]-1),Fe=Te[14]/(Te[10]+1),ue=(Te[9]+1)/Te[5],ve=(Te[9]-1)/Te[5],z=(Te[8]-1)/Te[0],ze=(Re[8]+1)/Re[0],xe=we*z,Le=we*ze,me=ie/(-z+ze),Ge=me*-z;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ge),$.translateZ(me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Te[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Pe=we+me,U=Fe+me,T=xe-Ge,re=Le+(ie-Ge),he=ue*Fe/U*Pe,ge=ve*Fe/U*Pe;$.projectionMatrix.makePerspective(T,re,he,ge,Pe,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function q($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let K=$.near,ne=$.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(ne=v.depthFar)),b.near=I.near=F.near=K,b.far=I.far=F.far=ne,(D!==b.near||W!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,W=b.far),F.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,b.layers.mask=F.layers.mask|I.layers.mask;let ie=$.parent,Te=b.cameras;q(b,ie);for(let Re=0;Re<Te.length;Re++)q(Te[Re],ie);Te.length===2?O(b,F,I):b.projectionMatrix.copy(F.projectionMatrix),oe($,b,ie)};function oe($,K,ne){ne===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(ne.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ys*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function($){c=$,m!==null&&(m.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let J=null;function de($,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ie=!1;ne.length!==b.cameras.length&&(b.cameras.length=0,ie=!0);for(let Re=0;Re<ne.length;Re++){let we=ne[Re],Fe=null;if(f!==null)Fe=f.getViewport(we);else{let ve=d.getViewSubImage(m,we);Fe=ve.viewport,Re===0&&(e.setRenderTargetTextures(x,ve.colorTexture,m.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(x))}let ue=M[Re];ue===void 0&&(ue=new gn,ue.layers.enable(Re),ue.viewport=new Ot,M[Re]=ue),ue.matrix.fromArray(we.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(we.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Re===0&&(b.matrix.copy(ue.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ie===!0&&b.cameras.push(ue)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let Re=d.getDepthInformation(ne[0]);Re&&Re.isValid&&Re.texture&&v.init(e,Re,s.renderState)}}for(let ne=0;ne<y.length;ne++){let ie=_[ne],Te=y[ne];ie!==null&&Te!==void 0&&Te.update(ie,K,l||o)}J&&J($,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Me=new Ip;Me.setAnimationLoop(de),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}},cr=new yi,u_=new bt;function h_(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,xh(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,x,y,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),m(p,h),h.isMeshPhysicalMaterial&&f(p,h,_)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),v(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?c(p,h,x,y):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===_n&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===_n&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let x=e.get(h),y=x.envMap,_=x.envMapRotation;y&&(p.envMap.value=y,cr.copy(_),cr.x*=-1,cr.y*=-1,cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),p.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(cr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,x,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*x,p.scale.value=y*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function m(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,x){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===_n&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){let x=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function d_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){let _=y.program;i.uniformBlockBinding(x,_)}function l(x,y){let _=s[x.id];_===void 0&&(g(x),_=u(x),s[x.id]=_,x.addEventListener("dispose",p));let C=y.program;i.updateUBOMapping(x,C);let w=e.render.frame;r[x.id]!==w&&(m(x),r[x.id]=w)}function u(x){let y=d();x.__bindingPointIndex=y;let _=n.createBuffer(),C=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(x){let y=s[x.id],_=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,F=_.length;w<F;w++){let I=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,b=I.length;M<b;M++){let D=I[M];if(f(D,w,M,C)===!0){let W=D.__offset,H=Array.isArray(D.value)?D.value:[D.value],P=0;for(let N=0;N<H.length;N++){let V=H[N],Y=v(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,W+P,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,y,_,C){let w=x.value,F=y+"_"+_;if(C[F]===void 0)return typeof w=="number"||typeof w=="boolean"?C[F]=w:C[F]=w.clone(),!0;{let I=C[F];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return C[F]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(x){let y=x.uniforms,_=0,C=16;for(let F=0,I=y.length;F<I;F++){let M=Array.isArray(y[F])?y[F]:[y[F]];for(let b=0,D=M.length;b<D;b++){let W=M[b],H=Array.isArray(W.value)?W.value:[W.value];for(let P=0,N=H.length;P<N;P++){let V=H[P],Y=v(V),O=_%C,q=O%Y.boundary,oe=O+q;_+=q,oe!==0&&C-oe<Y.storage&&(_+=C-oe),W.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=Y.storage}}}let w=_%C;return w>0&&(_+=C-w),x.__size=_,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){let y=x.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:h}}var Ac=class{constructor(e={}){let{canvas:t=Kf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,h=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=cs,this.toneMappingExposure=1;let _=this,C=!1,w=0,F=0,I=null,M=-1,b=null,D=new Ot,W=new Ot,H=null,P=new Ze(0),N=0,V=t.width,Y=t.height,O=1,q=null,oe=null,J=new Ot(0,0,V,Y),de=new Ot(0,0,V,Y),Me=!1,$=new Xr,K=!1,ne=!1;this.transmissionResolutionScale=1;let ie=new bt,Te=new bt,Re=new L,we=new Ot,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ve(){return I===null?O:1}let z=i;function ze(A,ee){return t.getContext(A,ee)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pl}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),z===null){let ee="webgl2";if(z=ze(ee,A),z===null)throw ze(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let xe,Le,me,Ge,Pe,U,T,re,he,ge,fe,He,Ee,De,nt,be,Ve,Qe,Q,S,B,k,j,E;function Z(){xe=new Ry(z),xe.init(),k=new o_(z,xe),Le=new Sy(z,xe,e,k),me=new s_(z,xe),Le.reverseDepthBuffer&&m&&me.buffers.depth.setReversed(!0),Ge=new Ly(z),Pe=new Xx,U=new r_(z,xe,me,Pe,Le,k,Ge),T=new wy(_),re=new Cy(_),he=new zg(z),j=new My(z,he),ge=new Py(z,he,Ge,j),fe=new Uy(z,ge,he,Ge),Q=new Dy(z,Le,U),be=new Ty(Pe),He=new Wx(_,T,re,xe,Le,j,be),Ee=new h_(_,Pe),De=new Yx,nt=new Qx(xe),Qe=new _y(_,T,re,me,fe,f,c),Ve=new n_(_,fe,Le),E=new d_(z,Ge,Le,me),S=new by(z,xe,Ge),B=new Iy(z,xe,Ge),Ge.programs=He.programs,_.capabilities=Le,_.extensions=xe,_.properties=Pe,_.renderLists=De,_.shadowMap=Ve,_.state=me,_.info=Ge}Z();let X=new Bh(_,z);this.xr=X,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(V,Y,!1))},this.getSize=function(A){return A.set(V,Y)},this.setSize=function(A,ee,ae=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,Y=ee,t.width=Math.floor(A*O),t.height=Math.floor(ee*O),ae===!0&&(t.style.width=A+"px",t.style.height=ee+"px"),this.setViewport(0,0,A,ee)},this.getDrawingBufferSize=function(A){return A.set(V*O,Y*O).floor()},this.setDrawingBufferSize=function(A,ee,ae){V=A,Y=ee,O=ae,t.width=Math.floor(A*ae),t.height=Math.floor(ee*ae),this.setViewport(0,0,A,ee)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,ee,ae,le){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,ee,ae,le),me.viewport(D.copy(J).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,ee,ae,le){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,ee,ae,le),me.scissor(W.copy(de).multiplyScalar(O).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(A){me.setScissorTest(Me=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){oe=A},this.getClearColor=function(A){return A.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(A=!0,ee=!0,ae=!0){let le=0;if(A){let se=!1;if(I!==null){let ye=I.texture.format;se=ye===Jl||ye===Zl||ye===Yl}if(se){let ye=I.texture.type,Ie=ye===Vn||ye===Di||ye===Jr||ye===rr||ye===Wl||ye===Xl,ke=Qe.getClearColor(),Ye=Qe.getClearAlpha(),ot=ke.r,at=ke.g,tt=ke.b;Ie?(g[0]=ot,g[1]=at,g[2]=tt,g[3]=Ye,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=ot,v[1]=at,v[2]=tt,v[3]=Ye,z.clearBufferiv(z.COLOR,0,v))}else le|=z.COLOR_BUFFER_BIT}ee&&(le|=z.DEPTH_BUFFER_BIT),ae&&(le|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Qe.dispose(),De.dispose(),nt.dispose(),Pe.dispose(),T.dispose(),re.dispose(),fe.dispose(),j.dispose(),E.dispose(),He.dispose(),X.dispose(),X.removeEventListener("sessionstart",Lt),X.removeEventListener("sessionend",qe),Ne.stop()};function te(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=Ge.autoReset,ee=Ve.enabled,ae=Ve.autoUpdate,le=Ve.needsUpdate,se=Ve.type;Z(),Ge.autoReset=A,Ve.enabled=ee,Ve.autoUpdate=ae,Ve.needsUpdate=le,Ve.type=se}function Ae(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function je(A){let ee=A.target;ee.removeEventListener("dispose",je),rt(ee)}function rt(A){vt(A),Pe.remove(A)}function vt(A){let ee=Pe.get(A).programs;ee!==void 0&&(ee.forEach(function(ae){He.releaseProgram(ae)}),A.isShaderMaterial&&He.releaseShaderCache(A))}this.renderBufferDirect=function(A,ee,ae,le,se,ye){ee===null&&(ee=Fe);let Ie=se.isMesh&&se.matrixWorld.determinant()<0,ke=wi(A,ee,ae,le,se);me.setMaterial(le,Ie);let Ye=ae.index,ot=1;if(le.wireframe===!0){if(Ye=ge.getWireframeAttribute(ae),Ye===void 0)return;ot=2}let at=ae.drawRange,tt=ae.attributes.position,xt=at.start*ot,st=(at.start+at.count)*ot;ye!==null&&(xt=Math.max(xt,ye.start*ot),st=Math.min(st,(ye.start+ye.count)*ot)),Ye!==null?(xt=Math.max(xt,0),st=Math.min(st,Ye.count)):tt!=null&&(xt=Math.max(xt,0),st=Math.min(st,tt.count));let $t=st-xt;if($t<0||$t===1/0)return;j.setup(se,le,ke,ae,Ye);let kt,wt=S;if(Ye!==null&&(kt=he.get(Ye),wt=B,wt.setIndex(kt)),se.isMesh)le.wireframe===!0?(me.setLineWidth(le.wireframeLinewidth*ve()),wt.setMode(z.LINES)):wt.setMode(z.TRIANGLES);else if(se.isLine){let it=le.linewidth;it===void 0&&(it=1),me.setLineWidth(it*ve()),se.isLineSegments?wt.setMode(z.LINES):se.isLineLoop?wt.setMode(z.LINE_LOOP):wt.setMode(z.LINE_STRIP)}else se.isPoints?wt.setMode(z.POINTS):se.isSprite&&wt.setMode(z.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)wt.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))wt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let it=se._multiDrawStarts,fn=se._multiDrawCounts,Et=se._multiDrawCount,Bn=Ye?he.get(Ye).bytesPerElement:1,ms=Pe.get(le).currentProgram.getUniforms();for(let Un=0;Un<Et;Un++)ms.setValue(z,"_gl_DrawID",Un),wt.render(it[Un]/Bn,fn[Un])}else if(se.isInstancedMesh)wt.renderInstances(xt,$t,se.count);else if(ae.isInstancedBufferGeometry){let it=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,fn=Math.min(ae.instanceCount,it);wt.renderInstances(xt,$t,fn)}else wt.render(xt,$t)};function ht(A,ee,ae){A.transparent===!0&&A.side===Nt&&A.forceSinglePass===!1?(A.side=_n,A.needsUpdate=!0,qt(A,ee,ae),A.side=is,A.needsUpdate=!0,qt(A,ee,ae),A.side=Nt):qt(A,ee,ae)}this.compile=function(A,ee,ae=null){ae===null&&(ae=A),h=nt.get(ae),h.init(ee),y.push(h),ae.traverseVisible(function(se){se.isLight&&se.layers.test(ee.layers)&&(h.pushLight(se),se.castShadow&&h.pushShadow(se))}),A!==ae&&A.traverseVisible(function(se){se.isLight&&se.layers.test(ee.layers)&&(h.pushLight(se),se.castShadow&&h.pushShadow(se))}),h.setupLights();let le=new Set;return A.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let ye=se.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let ke=ye[Ie];ht(ke,ae,se),le.add(ke)}else ht(ye,ae,se),le.add(ye)}),y.pop(),h=null,le},this.compileAsync=function(A,ee,ae=null){let le=this.compile(A,ee,ae);return new Promise(se=>{function ye(){if(le.forEach(function(Ie){Pe.get(Ie).currentProgram.isReady()&&le.delete(Ie)}),le.size===0){se(A);return}setTimeout(ye,10)}xe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Gt=null;function ct(A){Gt&&Gt(A)}function Lt(){Ne.stop()}function qe(){Ne.start()}let Ne=new Ip;Ne.setAnimationLoop(ct),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(A){Gt=A,X.setAnimationLoop(A),A===null?Ne.stop():Ne.start()},X.addEventListener("sessionstart",Lt),X.addEventListener("sessionend",qe),this.render=function(A,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(ee),ee=X.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,ee,I),h=nt.get(A,y.length),h.init(ee),y.push(h),Te.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),$.setFromProjectionMatrix(Te),ne=this.localClippingEnabled,K=be.init(this.clippingPlanes,ne),p=De.get(A,x.length),p.init(),x.push(p),X.enabled===!0&&X.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&We(ye,ee,-1/0,_.sortObjects)}We(A,ee,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(q,oe),ue=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ue&&Qe.addToRenderList(p,A),this.info.render.frame++,K===!0&&be.beginShadows();let ae=h.state.shadowsArray;Ve.render(ae,A,ee),K===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=p.opaque,se=p.transmissive;if(h.setupLights(),ee.isArrayCamera){let ye=ee.cameras;if(se.length>0)for(let Ie=0,ke=ye.length;Ie<ke;Ie++){let Ye=ye[Ie];yt(le,se,A,Ye)}ue&&Qe.render(A);for(let Ie=0,ke=ye.length;Ie<ke;Ie++){let Ye=ye[Ie];Xe(p,A,Ye,Ye.viewport)}}else se.length>0&&yt(le,se,A,ee),ue&&Qe.render(A),Xe(p,A,ee);I!==null&&F===0&&(U.updateMultisampleRenderTarget(I),U.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(_,A,ee),j.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(h=y[y.length-1],K===!0&&be.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function We(A,ee,ae,le){if(A.visible===!1)return;if(A.layers.test(ee.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(ee);else if(A.isLight)h.pushLight(A),A.castShadow&&h.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){le&&we.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let Ie=fe.update(A),ke=A.material;ke.visible&&p.push(A,Ie,ke,ae,we.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){let Ie=fe.update(A),ke=A.material;if(le&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),we.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),we.copy(Ie.boundingSphere.center)),we.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(ke)){let Ye=Ie.groups;for(let ot=0,at=Ye.length;ot<at;ot++){let tt=Ye[ot],xt=ke[tt.materialIndex];xt&&xt.visible&&p.push(A,Ie,xt,ae,we.z,tt)}}else ke.visible&&p.push(A,Ie,ke,ae,we.z,null)}}let ye=A.children;for(let Ie=0,ke=ye.length;Ie<ke;Ie++)We(ye[Ie],ee,ae,le)}function Xe(A,ee,ae,le){let se=A.opaque,ye=A.transmissive,Ie=A.transparent;h.setupLightsView(ae),K===!0&&be.setGlobalState(_.clippingPlanes,ae),le&&me.viewport(D.copy(le)),se.length>0&&Ft(se,ee,ae),ye.length>0&&Ft(ye,ee,ae),Ie.length>0&&Ft(Ie,ee,ae),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function yt(A,ee,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[le.id]===void 0&&(h.state.transmissionRenderTarget[le.id]=new ni(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Ui:Vn,minFilter:Rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let ye=h.state.transmissionRenderTarget[le.id],Ie=le.viewport||D;ye.setSize(Ie.z*_.transmissionResolutionScale,Ie.w*_.transmissionResolutionScale);let ke=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(P),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),ue&&Qe.render(ae);let Ye=_.toneMapping;_.toneMapping=cs;let ot=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),h.setupLightsView(le),K===!0&&be.setGlobalState(_.clippingPlanes,le),Ft(A,ae,le),U.updateMultisampleRenderTarget(ye),U.updateRenderTargetMipmap(ye),xe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let tt=0,xt=ee.length;tt<xt;tt++){let st=ee[tt],$t=st.object,kt=st.geometry,wt=st.material,it=st.group;if(wt.side===Nt&&$t.layers.test(le.layers)){let fn=wt.side;wt.side=_n,wt.needsUpdate=!0,Tt($t,ae,le,kt,wt,it),wt.side=fn,wt.needsUpdate=!0,at=!0}}at===!0&&(U.updateMultisampleRenderTarget(ye),U.updateRenderTargetMipmap(ye))}_.setRenderTarget(ke),_.setClearColor(P,N),ot!==void 0&&(le.viewport=ot),_.toneMapping=Ye}function Ft(A,ee,ae){let le=ee.isScene===!0?ee.overrideMaterial:null;for(let se=0,ye=A.length;se<ye;se++){let Ie=A[se],ke=Ie.object,Ye=Ie.geometry,ot=le===null?Ie.material:le,at=Ie.group;ke.layers.test(ae.layers)&&Tt(ke,ee,ae,Ye,ot,at)}}function Tt(A,ee,ae,le,se,ye){A.onBeforeRender(_,ee,ae,le,se,ye),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),se.onBeforeRender(_,ee,ae,le,A,ye),se.transparent===!0&&se.side===Nt&&se.forceSinglePass===!1?(se.side=_n,se.needsUpdate=!0,_.renderBufferDirect(ae,ee,le,se,A,ye),se.side=is,se.needsUpdate=!0,_.renderBufferDirect(ae,ee,le,se,A,ye),se.side=Nt):_.renderBufferDirect(ae,ee,le,se,A,ye),A.onAfterRender(_,ee,ae,le,se,ye)}function qt(A,ee,ae){ee.isScene!==!0&&(ee=Fe);let le=Pe.get(A),se=h.state.lights,ye=h.state.shadowsArray,Ie=se.state.version,ke=He.getParameters(A,se.state,ye,ee,ae),Ye=He.getProgramCacheKey(ke),ot=le.programs;le.environment=A.isMeshStandardMaterial?ee.environment:null,le.fog=ee.fog,le.envMap=(A.isMeshStandardMaterial?re:T).get(A.envMap||le.environment),le.envMapRotation=le.environment!==null&&A.envMap===null?ee.environmentRotation:A.envMapRotation,ot===void 0&&(A.addEventListener("dispose",je),ot=new Map,le.programs=ot);let at=ot.get(Ye);if(at!==void 0){if(le.currentProgram===at&&le.lightsStateVersion===Ie)return Kn(A,ke),at}else ke.uniforms=He.getUniforms(A),A.onBeforeCompile(ke,_),at=He.acquireProgram(ke,Ye),ot.set(Ye,at),le.uniforms=ke.uniforms;let tt=le.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(tt.clippingPlanes=be.uniform),Kn(A,ke),le.needsLights=$c(A),le.lightsStateVersion=Ie,le.needsLights&&(tt.ambientLightColor.value=se.state.ambient,tt.lightProbe.value=se.state.probe,tt.directionalLights.value=se.state.directional,tt.directionalLightShadows.value=se.state.directionalShadow,tt.spotLights.value=se.state.spot,tt.spotLightShadows.value=se.state.spotShadow,tt.rectAreaLights.value=se.state.rectArea,tt.ltc_1.value=se.state.rectAreaLTC1,tt.ltc_2.value=se.state.rectAreaLTC2,tt.pointLights.value=se.state.point,tt.pointLightShadows.value=se.state.pointShadow,tt.hemisphereLights.value=se.state.hemi,tt.directionalShadowMap.value=se.state.directionalShadowMap,tt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,tt.spotShadowMap.value=se.state.spotShadowMap,tt.spotLightMatrix.value=se.state.spotLightMatrix,tt.spotLightMap.value=se.state.spotLightMap,tt.pointShadowMap.value=se.state.pointShadowMap,tt.pointShadowMatrix.value=se.state.pointShadowMatrix),le.currentProgram=at,le.uniformsList=null,at}function Zt(A){if(A.uniformsList===null){let ee=A.currentProgram.getUniforms();A.uniformsList=jr.seqWithValue(ee.seq,A.uniforms)}return A.uniformsList}function Kn(A,ee){let ae=Pe.get(A);ae.outputColorSpace=ee.outputColorSpace,ae.batching=ee.batching,ae.batchingColor=ee.batchingColor,ae.instancing=ee.instancing,ae.instancingColor=ee.instancingColor,ae.instancingMorph=ee.instancingMorph,ae.skinning=ee.skinning,ae.morphTargets=ee.morphTargets,ae.morphNormals=ee.morphNormals,ae.morphColors=ee.morphColors,ae.morphTargetsCount=ee.morphTargetsCount,ae.numClippingPlanes=ee.numClippingPlanes,ae.numIntersection=ee.numClipIntersection,ae.vertexAlphas=ee.vertexAlphas,ae.vertexTangents=ee.vertexTangents,ae.toneMapping=ee.toneMapping}function wi(A,ee,ae,le,se){ee.isScene!==!0&&(ee=Fe),U.resetTextureUnits();let ye=ee.fog,Ie=le.isMeshStandardMaterial?ee.environment:null,ke=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:qs,Ye=(le.isMeshStandardMaterial?re:T).get(le.envMap||Ie),ot=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,at=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),tt=!!ae.morphAttributes.position,xt=!!ae.morphAttributes.normal,st=!!ae.morphAttributes.color,$t=cs;le.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&($t=_.toneMapping);let kt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,wt=kt!==void 0?kt.length:0,it=Pe.get(le),fn=h.state.lights;if(K===!0&&(ne===!0||A!==b)){let yn=A===b&&le.id===M;be.setState(le,A,yn)}let Et=!1;le.version===it.__version?(it.needsLights&&it.lightsStateVersion!==fn.state.version||it.outputColorSpace!==ke||se.isBatchedMesh&&it.batching===!1||!se.isBatchedMesh&&it.batching===!0||se.isBatchedMesh&&it.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&it.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&it.instancing===!1||!se.isInstancedMesh&&it.instancing===!0||se.isSkinnedMesh&&it.skinning===!1||!se.isSkinnedMesh&&it.skinning===!0||se.isInstancedMesh&&it.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&it.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&it.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&it.instancingMorph===!1&&se.morphTexture!==null||it.envMap!==Ye||le.fog===!0&&it.fog!==ye||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==be.numPlanes||it.numIntersection!==be.numIntersection)||it.vertexAlphas!==ot||it.vertexTangents!==at||it.morphTargets!==tt||it.morphNormals!==xt||it.morphColors!==st||it.toneMapping!==$t||it.morphTargetsCount!==wt)&&(Et=!0):(Et=!0,it.__version=le.version);let Bn=it.currentProgram;Et===!0&&(Bn=qt(le,ee,se));let ms=!1,Un=!1,jn=!1,gt=Bn.getUniforms(),bn=it.uniforms;if(me.useProgram(Bn.program)&&(ms=!0,Un=!0,jn=!0),le.id!==M&&(M=le.id,Un=!0),ms||b!==A){me.buffers.depth.getReversed()?(ie.copy(A.projectionMatrix),Qf(ie),ep(ie),gt.setValue(z,"projectionMatrix",ie)):gt.setValue(z,"projectionMatrix",A.projectionMatrix),gt.setValue(z,"viewMatrix",A.matrixWorldInverse);let Ht=gt.map.cameraPosition;Ht!==void 0&&Ht.setValue(z,Re.setFromMatrixPosition(A.matrixWorld)),Le.logarithmicDepthBuffer&&gt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&gt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Un=!0,jn=!0)}if(se.isSkinnedMesh){gt.setOptional(z,se,"bindMatrix"),gt.setOptional(z,se,"bindMatrixInverse");let yn=se.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),gt.setValue(z,"boneTexture",yn.boneTexture,U))}se.isBatchedMesh&&(gt.setOptional(z,se,"batchingTexture"),gt.setValue(z,"batchingTexture",se._matricesTexture,U),gt.setOptional(z,se,"batchingIdTexture"),gt.setValue(z,"batchingIdTexture",se._indirectTexture,U),gt.setOptional(z,se,"batchingColorTexture"),se._colorsTexture!==null&&gt.setValue(z,"batchingColorTexture",se._colorsTexture,U));let Sn=ae.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&Q.update(se,ae,Bn),(Un||it.receiveShadow!==se.receiveShadow)&&(it.receiveShadow=se.receiveShadow,gt.setValue(z,"receiveShadow",se.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(bn.envMap.value=Ye,bn.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&ee.environment!==null&&(bn.envMapIntensity.value=ee.environmentIntensity),Un&&(gt.setValue(z,"toneMappingExposure",_.toneMappingExposure),it.needsLights&&Us(bn,jn),ye&&le.fog===!0&&Ee.refreshFogUniforms(bn,ye),Ee.refreshMaterialUniforms(bn,le,O,Y,h.state.transmissionRenderTarget[A.id]),jr.upload(z,Zt(it),bn,U)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(jr.upload(z,Zt(it),bn,U),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&gt.setValue(z,"center",se.center),gt.setValue(z,"modelViewMatrix",se.modelViewMatrix),gt.setValue(z,"normalMatrix",se.normalMatrix),gt.setValue(z,"modelMatrix",se.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let yn=le.uniformsGroups;for(let Ht=0,ma=yn.length;Ht<ma;Ht++){let fi=yn[Ht];E.update(fi,Bn),E.bind(fi,Bn)}}return Bn}function Us(A,ee){A.ambientLightColor.needsUpdate=ee,A.lightProbe.needsUpdate=ee,A.directionalLights.needsUpdate=ee,A.directionalLightShadows.needsUpdate=ee,A.pointLights.needsUpdate=ee,A.pointLightShadows.needsUpdate=ee,A.spotLights.needsUpdate=ee,A.spotLightShadows.needsUpdate=ee,A.rectAreaLights.needsUpdate=ee,A.hemisphereLights.needsUpdate=ee}function $c(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,ee,ae){Pe.get(A.texture).__webglTexture=ee,Pe.get(A.depthTexture).__webglTexture=ae;let le=Pe.get(A);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,ee){let ae=Pe.get(A);ae.__webglFramebuffer=ee,ae.__useDefaultFramebuffer=ee===void 0};let Kc=z.createFramebuffer();this.setRenderTarget=function(A,ee=0,ae=0){I=A,w=ee,F=ae;let le=!0,se=null,ye=!1,Ie=!1;if(A){let Ye=Pe.get(A);if(Ye.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(z.FRAMEBUFFER,null),le=!1;else if(Ye.__webglFramebuffer===void 0)U.setupRenderTarget(A);else if(Ye.__hasExternalTextures)U.rebindTextures(A,Pe.get(A.texture).__webglTexture,Pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let tt=A.depthTexture;if(Ye.__boundDepthTexture!==tt){if(tt!==null&&Pe.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(A)}}let ot=A.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Ie=!0);let at=Pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(at[ee])?se=at[ee][ae]:se=at[ee],ye=!0):A.samples>0&&U.useMultisampledRTT(A)===!1?se=Pe.get(A).__webglMultisampledFramebuffer:Array.isArray(at)?se=at[ae]:se=at,D.copy(A.viewport),W.copy(A.scissor),H=A.scissorTest}else D.copy(J).multiplyScalar(O).floor(),W.copy(de).multiplyScalar(O).floor(),H=Me;if(ae!==0&&(se=Kc),me.bindFramebuffer(z.FRAMEBUFFER,se)&&le&&me.drawBuffers(A,se),me.viewport(D),me.scissor(W),me.setScissorTest(H),ye){let Ye=Pe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ye.__webglTexture,ae)}else if(Ie){let Ye=Pe.get(A.texture),ot=ee;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ye.__webglTexture,ae,ot)}else if(A!==null&&ae!==0){let Ye=Pe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ye.__webglTexture,ae)}M=-1},this.readRenderTargetPixels=function(A,ee,ae,le,se,ye,Ie){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie]),ke){me.bindFramebuffer(z.FRAMEBUFFER,ke);try{let Ye=A.texture,ot=Ye.format,at=Ye.type;if(!Le.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=A.width-le&&ae>=0&&ae<=A.height-se&&z.readPixels(ee,ae,le,se,k.convert(ot),k.convert(at),ye)}finally{let Ye=I!==null?Pe.get(I).__webglFramebuffer:null;me.bindFramebuffer(z.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,ee,ae,le,se,ye,Ie){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie]),ke){let Ye=A.texture,ot=Ye.format,at=Ye.type;if(!Le.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=A.width-le&&ae>=0&&ae<=A.height-se){me.bindFramebuffer(z.FRAMEBUFFER,ke);let tt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(ee,ae,le,se,k.convert(ot),k.convert(at),0);let xt=I!==null?Pe.get(I).__webglFramebuffer:null;me.bindFramebuffer(z.FRAMEBUFFER,xt);let st=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await jf(z,st,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.deleteBuffer(tt),z.deleteSync(st),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,ee=null,ae=0){A.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,A=arguments[1]);let le=Math.pow(2,-ae),se=Math.floor(A.image.width*le),ye=Math.floor(A.image.height*le),Ie=ee!==null?ee.x:0,ke=ee!==null?ee.y:0;U.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,Ie,ke,se,ye),me.unbindTexture()};let pa=z.createFramebuffer(),jc=z.createFramebuffer();this.copyTextureToTexture=function(A,ee,ae=null,le=null,se=0,ye=null){A.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,A=arguments[1],ee=arguments[2],ye=arguments[3]||0,ae=null),ye===null&&(se!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=se,se=0):ye=0);let Ie,ke,Ye,ot,at,tt,xt,st,$t,kt=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(ae!==null)Ie=ae.max.x-ae.min.x,ke=ae.max.y-ae.min.y,Ye=ae.isBox3?ae.max.z-ae.min.z:1,ot=ae.min.x,at=ae.min.y,tt=ae.isBox3?ae.min.z:0;else{let Sn=Math.pow(2,-se);Ie=Math.floor(kt.width*Sn),ke=Math.floor(kt.height*Sn),A.isDataArrayTexture?Ye=kt.depth:A.isData3DTexture?Ye=Math.floor(kt.depth*Sn):Ye=1,ot=0,at=0,tt=0}le!==null?(xt=le.x,st=le.y,$t=le.z):(xt=0,st=0,$t=0);let wt=k.convert(ee.format),it=k.convert(ee.type),fn;ee.isData3DTexture?(U.setTexture3D(ee,0),fn=z.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(U.setTexture2DArray(ee,0),fn=z.TEXTURE_2D_ARRAY):(U.setTexture2D(ee,0),fn=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,ee.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,ee.unpackAlignment);let Et=z.getParameter(z.UNPACK_ROW_LENGTH),Bn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ms=z.getParameter(z.UNPACK_SKIP_PIXELS),Un=z.getParameter(z.UNPACK_SKIP_ROWS),jn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,kt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,kt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ot),z.pixelStorei(z.UNPACK_SKIP_ROWS,at),z.pixelStorei(z.UNPACK_SKIP_IMAGES,tt);let gt=A.isDataArrayTexture||A.isData3DTexture,bn=ee.isDataArrayTexture||ee.isData3DTexture;if(A.isDepthTexture){let Sn=Pe.get(A),yn=Pe.get(ee),Ht=Pe.get(Sn.__renderTarget),ma=Pe.get(yn.__renderTarget);me.bindFramebuffer(z.READ_FRAMEBUFFER,Ht.__webglFramebuffer),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let fi=0;fi<Ye;fi++)gt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(A).__webglTexture,se,tt+fi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(ee).__webglTexture,ye,$t+fi)),z.blitFramebuffer(ot,at,Ie,ke,xt,st,Ie,ke,z.DEPTH_BUFFER_BIT,z.NEAREST);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(se!==0||A.isRenderTargetTexture||Pe.has(A)){let Sn=Pe.get(A),yn=Pe.get(ee);me.bindFramebuffer(z.READ_FRAMEBUFFER,pa),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,jc);for(let Ht=0;Ht<Ye;Ht++)gt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Sn.__webglTexture,se,tt+Ht):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Sn.__webglTexture,se),bn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yn.__webglTexture,ye,$t+Ht):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yn.__webglTexture,ye),se!==0?z.blitFramebuffer(ot,at,Ie,ke,xt,st,Ie,ke,z.COLOR_BUFFER_BIT,z.NEAREST):bn?z.copyTexSubImage3D(fn,ye,xt,st,$t+Ht,ot,at,Ie,ke):z.copyTexSubImage2D(fn,ye,xt,st,ot,at,Ie,ke);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else bn?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(fn,ye,xt,st,$t,Ie,ke,Ye,wt,it,kt.data):ee.isCompressedArrayTexture?z.compressedTexSubImage3D(fn,ye,xt,st,$t,Ie,ke,Ye,wt,kt.data):z.texSubImage3D(fn,ye,xt,st,$t,Ie,ke,Ye,wt,it,kt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,xt,st,Ie,ke,wt,it,kt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,xt,st,kt.width,kt.height,wt,kt.data):z.texSubImage2D(z.TEXTURE_2D,ye,xt,st,Ie,ke,wt,it,kt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Et),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Bn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ms),z.pixelStorei(z.UNPACK_SKIP_ROWS,Un),z.pixelStorei(z.UNPACK_SKIP_IMAGES,jn),ye===0&&ee.generateMipmaps&&z.generateMipmap(fn),me.unbindTexture()},this.copyTextureToTexture3D=function(A,ee,ae=null,le=null,se=0){return A.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,A=arguments[2],ee=arguments[3],se=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,ee,ae,le,se)},this.initRenderTarget=function(A){Pe.get(A).__webglFramebuffer===void 0&&U.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?U.setTextureCube(A,0):A.isData3DTexture?U.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?U.setTexture2DArray(A,0):U.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){w=0,F=0,I=null,me.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};function Cc(){let n=document.createElement("canvas");n.width=128,n.height=64;let e=n.getContext("2d"),t=e.createImageData(n.width,n.height),i=12719;for(let r=0;r<n.height;r++)for(let o=0;o<n.width;o++){i=Math.imul(i,1664525)+1013904223>>>0;let c=202+(Math.sin(r*.97+o*.035)*16+Math.sin(r*2.7+o*.012)*12)+i%19-9,l=(r*n.width+o)*4;t.data.set([c,c,c,255],l)}e.putImageData(t,0,0);let s=new jt(n);return s.colorSpace=Jn,s.anisotropy=4,s}function Fp(n,e,t,i){let s=n.extensions.has("EXT_color_buffer_float"),r=new Gr(128,{type:s?Ui:Vn,generateMipmaps:!1,minFilter:xn,magFilter:xn}),o=new Vr(.055,24,r),a=new Qr(n),c=i.visible,l=n.shadowMap.needsUpdate;try{return t.updateWorldMatrix(!0,!1),o.position.copy(t.localToWorld(new L(0,0,.32))),i.visible=!1,n.shadowMap.needsUpdate=!1,o.update(n,e),a.fromCubemap(r.texture)}finally{i.visible=c,n.shadowMap.needsUpdate=l,a.dispose(),r.dispose()}}function us(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new St,l=0;for(let u=0;u<n.length;++u){let d=n[u],m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let m=0;m<n.length;++m){let f=n[m].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=n[m].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Bp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let m=0;m<d;++m){let f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][m]);let g=Bp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Bp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Kt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let m=0,f=u.count;m<f;m++)for(let g=0;g<t;g++){let v=u.getComponent(m,g);a.setComponent(m+d,g,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var f_=n=>new Ze(n);function Qt(n,e=.68,t=0,i={}){return new It({color:n,roughness:e,metalness:t,...i})}function p_(n,e,t){let i=document.createElement("canvas");i.width=256,i.height=512;let s=i.getContext("2d"),r={x:30487},o=()=>(r.x=Math.imul(r.x,1664525)+1013904223>>>0)/4294967296;if(s.fillStyle=n,s.fillRect(0,0,i.width,i.height),t==="fur"||t==="coat"){if(t==="coat"){let c=s.createLinearGradient(0,0,256,0);c.addColorStop(0,"#00000000"),c.addColorStop(.08,"#592c2230"),c.addColorStop(.25,"#4e2b2073"),c.addColorStop(.4,"#592c2230"),c.addColorStop(.52,"#00000000"),c.addColorStop(.78,"#f3d9ae38"),c.addColorStop(1,"#00000000"),s.fillStyle=c,s.fillRect(0,0,256,512)}for(let c=0;c<11500;c++){let l=o()*256,u=o()*512,d=3+o()*16;s.strokeStyle=c%4?e:"#ffdfb378",s.globalAlpha=.08+o()*.18,s.lineWidth=.25+o()*1.04,s.beginPath(),s.moveTo(l,u),s.quadraticCurveTo(l-.6,u+3,l+(o()-.52)*3,u+d),s.stroke()}}else for(let c=0;c<9500;c++){s.globalAlpha=.06+o()*.17,s.fillStyle=c%3?e:"#fff1d2";let l=o()*256,u=o()*512;s.fillRect(l,u,.5+o()*(t==="brass"?6.5:2.2),.5+o()*1.6)}let a=new jt(i);return a.colorSpace=Mt,a.anisotropy=4,a}function m_(n){let e=(d,m,f)=>n?p_(d,m,f):null,t=e("#b98958","#4d301d","fur"),i=e("#af784b","#4d301d","coat"),s=e("#8b5938","#4b2c1f","fur"),r=e("#ded0b3","#795246","fur"),o=e("#e9b65b","#6f3a20","brass"),a=e("#b53e35","#6b271f","grain"),c=e("#a33833","#4b2020","grain"),l=e("#82322d","#391916","grain"),u=(d,m,f,g=0,v={})=>Qt(m?"#fff5ed":d,f,g,{...v,...m?{map:m}:{}});return{fur:u("#a6744b",t,.88),coat:u("#a6744b",i,.88),back:u("#92603c",s,.88),cream:u("#d6c6a9",r,.9),tip:Qt("#cb9e71",.76),antler:Qt("#856145",.7),hoof:Qt("#383034",.62),nose:Qt("#25181a",.43),socket:Qt("#56371e",.86),iris:Qt("#995822",.38),eye:new Yo({color:"#1e1110",roughness:.14,clearcoat:1,clearcoatRoughness:.1}),catch:Qt("#fff3cf",.35,0,{emissive:"#ffe4b2",emissiveIntensity:.31}),inner:Qt("#a26354",.81),gold:u("#d39c48",o,.29,.45,{emissive:"#a75917",emissiveIntensity:.09}),patina:Qt("#815521",.52,.4),red:u("#ab322b",a,.43,.09),strap:u("#a03129",c,.55,.06),seat:u("#8c332b",l,.69),piping:Qt("#dc6e52",.57),wood:Qt("#6d3925",.69),green:Qt("#284e34",.84),pine:Qt("#426047",.89),paper:Qt("#e7c984",.75),parcelR:Qt("#a92d35",.66),parcelG:Qt("#435a3b",.72),parcelC:Qt("#bb813d",.65),berry:Qt("#a91d2b",.37),flame:Qt("#ffe1a0",.38,0,{emissive:"#ffb848",emissiveIntensity:2.04}),snow:Qt("#dde6eb",.94)}}function zh(){let n=new Map,e=new Rt,t=(u,d,m=[0,0,0],f=[0,0,0])=>{let g=u.index?u.toNonIndexed():u;e.position.set(...m),e.rotation.set(...f),e.updateMatrix(),g.applyMatrix4(e.matrix),n.has(d)||n.set(d,[]),n.get(d).push(g)},i=(u,d,m,f=[0,0,0],g=12,v=8)=>t(new sn(1,g,v).scale(...d),m,u,f),s=(u,d,m,f)=>t(new Pt(...d),m,u,f),r=(u,d,m,f,g,v=10,p)=>t(new Vt(d,m,f,v),g,u,p);function o(u,d,m=8,f=u.length*2){let g=new kn(u.map(([_,C,w])=>new L(_,C,w)),!1,"centripetal"),v=g.computeFrenetFrames(f,!1),p=[],h=[],x=[];for(let _=0;_<=f;_++){let C=_/f,w=C*(u.length-1),F=Math.min(u.length-2,Math.floor(w)),I=u[F],M=u[F+1],b=g.getPoint(C),D=ci.lerp(I[3],M[3],w-F),W=ci.lerp(I[4]??1,M[4]??1,w-F);for(let H=0;H<=m;H++){let P=H/m*Math.PI*2,N=b.clone().addScaledVector(v.normals[_],Math.cos(P)*D).addScaledVector(v.binormals[_],Math.sin(P)*D*W);if(p.push(N.x,N.y,N.z),h.push(H/m,C),_&&H){let V=_*(m+1)+H,Y=V-(m+1);x.push(Y-1,Y,V-1,Y,V,V-1)}}}let y=new St;y.setAttribute("position",new et(p,3)),y.setAttribute("uv",new et(h,2)),y.setIndex(x),y.computeVertexNormals(),t(y,d)}let a=(u,d,m,f=u.length*3,g=5)=>o(u.map(v=>[...v,d]),m,g,f),c=(u,d,m,f,g=[0,0,0])=>t(new ri(d,m,6,18),f,u,g);function l(u,d=null){for(let[m,f]of n){let g=us(f,!1);if(!g)throw Error("Impossibile unire il materiale della slitta");let v=d?new xi(g,m,d.length):new Ke(g,m);d&&d.forEach((p,h)=>{v.setMatrixAt(h,p.matrix),v.setColorAt(h,p.color)}),v.castShadow=!m.emissiveIntensity||m.emissive.getHex()===0||m.emissiveIntensity<1,v.receiveShadow=!0,u.add(v)}n.clear()}return{add:t,ell:i,box:s,cyl:r,branch:o,cord:a,hoop:c,finishTo:l}}function g_(){let n=[[-.756,1.121,.006,.008],[-.69,1.1,.196,.24],[-.56,1.1,.275,.32],[-.38,1.109,.276,.313],[-.13,1.138,.274,.267],[.11,1.145,.306,.287],[.29,1.155,.296,.336],[.45,1.158,.236,.287],[.56,1.2,.135,.194],[.62,1.25,.006,.013]],e=new kn(n.map(([l,u,d,m])=>new L(l,u,d)),!1,"centripetal"),t=new kn(n.map(([l,u,d,m])=>new L(l,u,m)),!1,"centripetal"),i=[],s=[],r=[],o=23,a=20;for(let l=0;l<=o;l++){let u=l/o,d=e.getPoint(u),m=t.getPoint(u).z;for(let f=0;f<=a;f++){let g=f/a,v=g*2*Math.PI;if(i.push(d.z*Math.cos(v),d.y+m*Math.sin(v),d.x),s.push(g,u),f&&l){let p=l*(a+1)+f,h=p-a-1;r.push(h-1,h,p-1,h,p,p-1)}}}let c=new St;return c.setAttribute("position",new et(i,3)),c.setAttribute("uv",new et(s,2)),c.setIndex(r),c.computeVertexNormals(),c}function v_(n){let e=zh(),{branch:t,cord:i,ell:s,box:r,hoop:o,cyl:a}=e;e.add(g_(),n.coat),t([[0,1.02,.37,.09],[0,1.24,.42,.265],[0,1.49,.52,.205],[0,1.7,.57,.147],[0,1.84,.62,.126],[0,1.91,.65,.025]],n.fur,14,17),s([0,1.375,.626],[.217,.439,.132],n.cream,[-.26,0,0],14,11);for(let c=-3;c<=3;c++){let l=c*.037,u=1.255+.025*Math.abs(c);t([[l,u+.22,.716,.03],[l*1.03,u+.093,.741,.034],[l*.95,u-.02,.71,.021],[l*.65,u-.11,.653,.003]],n.cream,5,6)}s([0,1.865,.65],[.182,.203,.232],n.fur,[.05,0,0],15,10),s([0,1.793,.82],[.148,.108,.216],n.cream,[-.1,0,0],14,8),s([0,1.804,.909],[.128,.08,.147],n.fur,[.18,0,0]),s([0,1.815,1.006],[.096,.054,.062],n.nose,[.17,0,0]),i([[-.074,1.76,.956],[0,1.752,.997],[.074,1.76,.956]],.007,n.socket,9),s([0,1.12,-.743],[.104,.108,.24],n.back,[-.81,0,0]),s([0,1.042,-.765],[.09,.072,.149],n.cream,[-.65,0,0]);for(let c of[-1,1]){let l=.37+c*.04,u=-.44-c*.085;t([[c*.155,1.142,l,.029],[c*.174,.979,l,.121],[c*.172,.73,l+.036,.076],[c*.155,.5,l-.02,.056],[c*.164,.25,l-.041,.043],[c*.175,.1,l+.014,.049]],n.fur,8,13),t([[c*.174,.12,l+.015,.056],[c*.17,.21,l-.035,.05],[c*.165,.29,l-.043,.039]],n.cream,8,7),t([[c*.18,1.19,u+.06,.043],[c*.173,1.014,u,.14],[c*.178,.74,u+.128,.117],[c*.198,.54,u-.071,.062],[c*.2,.4,u-.203,.051],[c*.196,.23,u-.193,.04],[c*.186,.11,u-.137,.057]],n.fur,8,14),t([[c*.186,.11,u-.14,.063],[c*.195,.21,u-.171,.047],[c*.198,.29,u-.203,.037]],n.cream,8,7);for(let f of[l+.03,u-.121])s([c*.176-.03,.073,f],[.033,.073,.082],n.hoof,[.1,0,0],8,5),s([c*.176+.029,.073,f],[.033,.073,.082],n.hoof,[.1,0,0],8,5);s([c*.233,1.954,.621],[.146,.053,.085],n.fur,[.12,0,c*.44],12,7),s([c*.244,1.96,.663],[.108,.039,.037],n.inner,[.12,0,c*.44],10,6),s([c*.144,1.885,.785],[.06,.064,.061],n.socket),s([c*.167,1.887,.796],[.038,.052,.049],n.iris),s([c*.186,1.894,.806],[.024,.037,.033],n.eye),s([c*.198,1.912,.823],[.006,.01,.008],n.catch,[0,0,0],6,4);let d=f=>f.map(([g,v,p,h])=>[g*c,v,p,h]);t(d([[.115,1.996,.577,.046],[.185,2.13,.53,.051],[.313,2.26,.482,.043],[.472,2.33,.429,.04],[.615,2.42,.373,.031],[.69,2.57,.344,.024],[.71,2.7,.303,.009],[.68,2.77,.27,.0015]]),n.antler,8,16);for(let f of[[[.224,2.175,.52,.032],[.207,2.26,.57,.026],[.15,2.38,.67,.019],[.135,2.53,.653,.009],[.157,2.57,.644,.0015]],[[.366,2.286,.462,.035],[.356,2.45,.49,.029],[.392,2.56,.459,.021],[.383,2.73,.416,.012],[.349,2.79,.396,.002]],[[.51,2.35,.416,.034],[.53,2.49,.402,.026],[.524,2.63,.37,.014],[.55,2.7,.354,.002]],[[.628,2.435,.369,.025],[.736,2.52,.367,.017],[.788,2.63,.338,.008],[.79,2.68,.321,.002]],[[.155,2.49,.657,.01],[.073,2.515,.693,.009],[.045,2.56,.695,.002]],[[.39,2.562,.46,.017],[.449,2.65,.477,.011],[.457,2.72,.47,.002]]])t(d(f),n.antler,6,f.length+2);i([[c*.116,1.81,.949],[c*.162,1.81,.855],[c*.193,1.894,.742],[c*.124,2.013,.65]],.016,n.strap,12),i([[c*.145,1.81,.872],[c*.179,1.76,.82],[c*.161,1.72,.701],[c*.122,1.77,.589]],.014,n.strap,12),o([c*.178,1.795,.858],.03,.006,n.gold,[0,Math.PI*.37,0]);let m=[[c*.09,1.01,.7],[c*.171,1.11,.729],[c*.236,1.258,.648],[c*.245,1.4,.532],[c*.134,1.485,.385],[0,1.488,.322]];t(m.map(f=>[...f,.029,.83]),n.strap,6,14),i([[c*.27,1.225,.396],[c*.328,1.142,.12],[c*.323,1.102,-.219],[c*.29,1.075,-.488],[c*.183,1.079,-.64]],.023,n.strap,13),i([[c*.01,1.465,-.24],[c*.2,1.393,-.24],[c*.315,1.188,-.23],[c*.28,.974,-.237],[c*.19,.865,-.233],[0,.855,-.231]],.025,n.strap,13),o([c*.323,1.119,-.23],.047,.008,n.gold,[0,Math.PI*.5,0]),s([c*.311,1.27,.376],[.016,.053,.054],n.patina,[0,0,0],9,6),o([c*.329,1.27,.376],.05,.007,n.gold,[0,Math.PI*.5,0]);for(let f=0;f<4;f++){let[g,v,p]=m[f];s([g+c*.014,v+.003,p+.022],[.019,.019,.016],n.gold,[0,0,0],6,4)}}return i([[-.128,2.001,.64],[0,2.041,.665],[.128,2.001,.64]],.014,n.strap),i([[-.09,1.081,.709],[0,1.04,.73],[.09,1.081,.709]],.018,n.strap),s([0,1.026,.76],[.054,.058,.036],n.patina),s([0,.97,.775],[.058,.064,.054],n.gold,[0,0,0],10,7),i([[-.035,.959,.818],[0,.951,.83],[.035,.959,.818]],.004,n.socket),e}function y_(n){let e=zh(),{add:t,branch:i,cord:s,ell:r,box:o,hoop:a,cyl:c}=e,l=new Xt;l.moveTo(-1.43,.57),l.bezierCurveTo(-1.6,.64,-1.62,1.27,-1.71,1.32),l.bezierCurveTo(-1.49,1.53,-1.02,1.52,-.8,1.31),l.bezierCurveTo(-.6,1.1,-.61,.71,-.19,.67),l.bezierCurveTo(.12,.637,.6,.66,.85,.77),l.bezierCurveTo(1.02,.87,.94,1.08,1.03,1.22),l.bezierCurveTo(1.14,1.41,1.5,1.36,1.54,1.16),l.bezierCurveTo(1.53,.91,1.25,1.04,1.29,1.19),l.bezierCurveTo(1.38,1.19,1.39,1.18,1.38,1.16),l.bezierCurveTo(1.41,.84,1.31,.61,1.24,.53),l.bezierCurveTo(.95,.33,.23,.36,-.43,.37),l.bezierCurveTo(-.98,.37,-1.28,.405,-1.43,.57),l.closePath();let u=new cn(l,{depth:.052,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:1,curveSegments:9}),d=l.getPoints(8).map(g=>[g.x,g.y]),m=(g,v,p,h)=>{for(let x=0;x<6;x++){let y=x/6*Math.PI*2,_=Math.cos(y),C=Math.sin(y),w=v+C*h,F=p+_*h,I=g*.743;s([[I,p,v],[I,F,w]],.009,n.gold,1,5);for(let M of[-1,1]){let b=y+M*.66;s([[I,p+_*h*.62,v+C*h*.62],[I,p+_*h*.62-Math.cos(b)*h*.28,v+C*h*.62-Math.sin(b)*h*.28]],.007,n.gold,1,5)}}};for(let g of[-1,1]){let v=g*.69;t(u.clone().rotateY(-Math.PI/2),n.red,[v+.032,0,0]),s(d.map(([x,y])=>[g*.731,y,x]),.027,n.gold,98,6);let p=d.map(([x,y])=>[g*.735,(y-.76)*.92+.76,x*.954]);s(p,.009,n.patina,92,5);let h=[[v,.165,-1.65,.023],[v,.104,-1.77,.042],[v,.05,-1.66,.056],[v,.045,-1.35,.06],[v,.047,-.75,.06],[v,.045,0,.059],[v,.049,.79,.063],[v,.075,1.4,.064],[v,.218,1.64,.062],[v,.466,1.69,.06],[v,.675,1.61,.056],[v,.822,1.43,.046],[v,1.025,1.4,.042],[v,1.196,1.41,.038],[v,1.243,1.3,.036],[v,1.207,1.22,.033],[v,1.138,1.23,.022]];i(h,n.gold,9,49),s(h.slice(1,11).map(([x,y,_])=>[x+g*.026,y-.026,_]),.014,n.patina,24,5);for(let x of[-1.12,-.42,.47,1.02])i([[v,.072,x-.18,.031],[v,.2,x-.09,.055],[v,.4,x+.1,.044],[v,.55,x+.12,.028]],n.gold,8,10);for(let x of[.48,.54])s([[g*.747,x-.018,.92],[g*.748,x,0],[g*.748,x+.015,-1.26]],.01,n.gold,13,5);m(g,-1.1,.99,.237),m(g,.978,.815,.117);for(let x=0;x<9;x++){let y=-.7+x*.18;r([g*.749,.505,y],[.013,.017,.017],n.gold,[0,0,0],6,4)}for(let x=0;x<15;x++){let y=-1.52+x*.046;x%5!==1&&r([g*.7,1.466-(x/15)**2*.122,y],[.038,.021+x%4*.005,.047],n.snow,[0,0,0],7,5)}for(let x of[1.32,-1.52]){let y=x>0?1.14:1.43,_=g*.78;s([[v,y-.25,x],[_,y-.04,x],[_,y+.14,x]],.022,n.patina),c([_,y+.12,x],.081,.072,.034,n.gold,6),c([_,y+.213,x],.113,.079,.157,n.flame,6),c([_,y+.31,x],.048,.126,.069,n.patina,6),r([_,y+.371,x],[.041,.047,.041],n.gold,[0,0,0],9,6);for(let C=0;C<6;C++){let w=C*Math.PI/3,F=Math.sin(w),I=Math.cos(w);s([[_+F*.078,y+.132,x+I*.078],[_+F*.113,y+.287,x+I*.113]],.01,n.patina,1,5)}}}o([0,.407,-.036],[1.33,.12,2.72],n.wood);for(let g=-3;g<=3;g++)o([g*.18,.498,.34],[.17,.029,1.77],n.wood);for(let g of[-1.373,1.211]){o([0,.683,g],[1.331,.405,.092],n.red,[g<0?-.21:.18,0,0]),s([[-.64,.83,g],[0,.86,g+(g>0?.043:-.04)],[.64,.83,g]],.026,n.gold,16,6);for(let v=0;v<24;v++){let p=v/24*Math.PI*2,h=.225,x=Math.cos(p)*h,y=.697+Math.sin(p)*h,_=g+(g<0?-.07:.066);r([x,y,_],[.059,.063,.029],v%3?n.green:n.pine,[0,0,p],8,5),v%4===0&&r([x,y+.01,_+(g<0?-.034:.034)],[.024,.022,.021],n.berry,[0,0,0],7,5)}for(let v of[-1,1])r([v*.079,.922,g+(g<0?-.088:.092)],[.08,.046,.023],n.parcelR,[0,0,v*.32],9,6)}r([0,.599,-.461],[.612,.142,.535],n.seat,[.035,0,0],22,11),r([0,1.031,-.918],[.606,.399,.153],n.seat,[-.23,0,0],21,13);for(let g=0;g<4;g++)for(let v=-3;v<=3;v++){let p=v*.159+(g%2?.054:0),h=.785+g*.15;if(Math.abs(p)>.54||g===3&&Math.abs(p)>.5)continue;let x=-.82-(h-1)*.2-(Math.abs(p)*.2)**2;r([p,h,x],[.105,.091,.052],n.seat,[-.14,0,.58],8,6),r([p-.056,h-.049,x+.036],[.014,.016,.011],n.piping,[0,0,0],7,5)}s([[-.59,.66,-.83],[-.61,.93,-.9],[-.59,1.21,-.978],[-.39,1.416,-1.01],[0,1.453,-1.03],[.39,1.416,-1.01],[.59,1.21,-.978],[.61,.93,-.9],[.59,.66,-.83]],.018,n.piping,33,6);let f=[[-.42,.985,-1.19,.31,.35,.3,.15,n.parcelR],[.24,1.05,-1.23,.42,.48,.32,-.13,n.parcelG],[-.04,.91,-1.33,.31,.28,.33,.22,n.parcelC],[.46,1.29,-1.203,.26,.23,.3,.36,n.parcelR],[-.33,1.29,-1.29,.34,.23,.28,-.38,n.parcelG],[.067,1.29,-1.45,.33,.22,.27,.15,n.parcelC]];for(let[g,v,p,h,x,y,_,C]of f){let w=Math.cos(_),F=Math.sin(_),I=(b,D,W)=>[g+b*w+W*F,v+D,p-b*F+W*w],M=[0,_,0];o([g,v,p],[h,x,y],C,M),o(I(0,x*.5+.002,0),[h+.01,.009,y*.17],n.paper,M),o(I(0,x*.5+.006,0),[h*.14,.009,y+.012],n.paper,M);for(let b of[-1,1])o(I(0,0,b*y*.503),[h*.14,x+.004,.007],n.paper,M),o(I(b*h*.503,0,0),[.007,x+.004,y*.17],n.paper,M),a(I(b*.046,x*.5+.04,0),.044,.009,n.berry,[0,_,b*.38])}r([-.17,1.455,-1.39],[.118,.16,.093],n.parcelC),r([-.17,1.627,-1.36],[.12,.1,.084],n.parcelC);for(let g of[-.26,-.084])r([g,1.7,-1.37],[.05,.051,.035],n.parcelC),r([g,1.696,-1.34],[.028,.028,.013],n.paper),r([-.17+(g+.17)*.53,1.647,-1.288],[.013,.015,.009],n.eye,[0,0,0],7,5);return r([-.17,1.607,-1.285],[.046,.028,.029],n.paper),r([-.17,1.611,-1.256],[.016,.009,.009],n.nose,[0,0,0],7,5),e}function x_(n,e){let t=[],i=new Rt;for(let a of e){for(let l of[-.184,.184])for(let u of[-.59,.41])t.push([new L(l,0,u).applyMatrix4(a.matrix),.29,.35,.32]);let c=new L(0,0,0).applyMatrix4(a.matrix);t.push([c,1.04,1.65,.145])}for(let a of[-1,1])t.push([new L(a*.69,0,-.045),.28,3.54,.34]);let s=new Yt({transparent:!0,depthWrite:!1,vertexShader:`
 varying vec2 p;varying float shade;
 attribute float opacityPart;
 void main(){p=uv;shade=opacityPart;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 p;varying float shade;
 void main(){
  vec2 q=(p-.5)*2.;float a=(1.-smoothstep(.06,1.,dot(q,q)))*shade;
  gl_FragColor=vec4(.047,.063,.098,a);
 }
 `}),r=new At(1,1);r.setAttribute("opacityPart",new Pn(new Float32Array(t.map(a=>a[3])),1));let o=new xi(r,s,t.length);t.forEach(([a,c,l],u)=>{i.position.set(a.x,u<40?-.024:.018,a.z),i.rotation.set(-Math.PI/2,0,0),i.scale.set(c,l,1),i.updateMatrix(),o.setMatrixAt(u,i.matrix)}),o.name="Ombre di contatto degli zoccoli e dei pattini",o.renderOrder=2,n.add(o)}function Op(n){return{target:[7.85,1.47,6.7],yaw:-.34,pitch:n?.17:.2,distance:n?21:12.3}}function zp(n,{textures:e=!0}={}){let t=new ut;t.name="Tiro di Babbo Natale",t.position.set(3.9,-.028,3.86),t.rotation.y=.99,n.add(t);let i=m_(e),s=new ut;s.name="Slitta di Babbo Natale",t.add(s),y_(i).finishTo(s);let r=[],o=zh();for(let c=0;c<4;c++)for(let l of[-1,1]){let u=c*2+(l>0?1:0),d=l*.72,m=2.92+c*2.08+(l<0?.035:-.045),f=new Rt;f.position.set(d,0,m),f.rotation.y=.055*Math.sin(u*1.92);let g=[1,.95,.99,.96,.96,.92,.99,.965][u];f.scale.setScalar(g),f.updateMatrix(),r.push({matrix:f.matrix.clone(),color:f_(["#ffffff","#ede2da","#fae8d5","#e2dfd4","#fff0e3","#e5dbd2","#fff7ef","#eadbc8"][u])})}let a=new ut;a.name="Otto renne in quattro coppie",t.add(a),v_(i).finishTo(a,r);for(let c of[-1,1])for(let l=0;l<4;l++){let u=2.92+l*2.08,d=l?u-2.08+.39:1.23;o.cord([[c*(l?.78:.49),l?1.22:.97,d],[c*1.04,l?1.025:.82,(d+u-.43)/2],[c*1,1.115,u-.46]],.022,i.strap,13,6),o.cord([[c*(l?.8:.55),l?1.3:1.09,d],[c*1.05,l?1.11:.93,(d+u-.47)/2],[c*1.01,1.165,u-.43]],.009,i.patina,12,5)}return o.finishTo(t),e&&x_(t,r),t.userData.reindeer=8,t}var __={legno:[.026,1],pietra:[.065,1],mattone:[.043,1],ardesia:[.032,1],neve:[.018,1],smalto:[.013,1]},kh=new WeakMap;function hs(n){if(kh.has(n))return kh.get(n);let e=new _i,t=new Map,i=new Map,s=(r,o=1,a=o)=>{let c=[r,o,a].join(":");if(t.has(c))return t.get(c);let l=(g,v)=>{let p=r+g;if(!i.has(p)){let x=e.load(n("materiali/"+p+".webp"));x.colorSpace=v?Mt:Jn,x.anisotropy=v?4:2,x.wrapS=x.wrapT=ti,i.set(p,x)}let h=i.get(p).clone();return h.repeat.set(o,a),h},u=l("-superficie",!1),[d,m]=__[r],f={map:l("",!0),bumpMap:u,bumpScale:d,roughnessMap:u,roughness:m};return t.set(c,f),f};return kh.set(n,s),s}function kp(n,e=t=>t){let t=new ut;t.name="Botteghe e vicoli",t.userData.focusVolumes=[],t.userData.alleyWalls=[],t.rotation.y=-Math.PI*.25,n.add(t),n.background=new Ze("#172d42"),n.fog=new Zs("#23364c",.031);let i=34145,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function r(P){let N=document.createElement("canvas");N.width=N.height=256,P(N.getContext("2d"));let V=new jt(N);return V.colorSpace=Mt,V.wrapS=V.wrapT=ti,V.anisotropy=4,V}let o=hs(e),a=o("mattone",1.55,1.48),c=(P,N={})=>new It({color:P,roughness:.89,...N}),l={brick:[c("#b7a09c",{...a}),c("#926871",{...a}),c("#b39e9c",{...a}),c("#928ca1",{...a})],snow:c("#d4e5f6",{...o("neve",12,12)}),road:c("#a1a1aa",{...o("pietra",5,32),metalness:.06}),walkway:c("#aeb6c1",{...o("pietra",2.2,32)}),trim:c("#4d5364"),metal:c("#263640",{roughness:.53,metalness:.22}),wood:c("#829388",{...o("legno",1.2,1.2)}),roof:c("#5e6f84",{...o("ardesia",1.6,1.65)}),lintel:c("#777a80"),dark:c("#273548"),berry:c("#901e30"),spruce:c("#2a544c"),frost:c("#8aaaaf")},u=[];["#d7a162","#febf71","#b58554","#66819a","#ffce83"].forEach((P,N)=>{let V=r(Y=>{Y.fillStyle=P,Y.fillRect(0,0,256,256);let O=Y.createRadialGradient(131,187,17,131,165,182);if(O.addColorStop(0,"#ffecb8"),O.addColorStop(.65,P),O.addColorStop(1,"#513139"),Y.fillStyle=O,Y.fillRect(0,0,256,256),N!==3){Y.fillStyle="#935f482e";for(let q=0;q<6;q++){let oe=11+s()*40;Y.fillRect(0,189+q*8,256,oe)}for(let q=0;q<21;q++){let oe=s()*256;Y.fillStyle=q%2?"#773a2b30":"#fff0c04d",Y.fillRect(oe,0,5+s()*13,256)}}});u.push(new It({map:V,emissive:P,emissiveMap:V,emissiveIntensity:N===3?.21:.7,roughness:.9}))});let m=new Map,f=new Rt;function g(P,N,V,Y,O,q=0,oe=0,J=0){f.position.set(V,Y,O),f.rotation.set(q,oe,J),f.updateMatrix();let de=P.index?P.toNonIndexed():P.clone();de.applyMatrix4(f.matrix),m.has(N)||m.set(N,[]),m.get(N).push(de)}function v(P,N,V,Y,O,q,oe,J=0,de=0,Me=0){g(new Pt(Y,O,q),oe,P,N,V,J,de,Me)}function p(P,N,V,Y,O,q,oe,J=9){let de=new sn(1,J,5);de.scale(Y,O,q),g(de,oe,P,N,V)}function h(P,N,V,Y,O,q,oe,J=10,de=0){g(new Vt(Y,O,q,J),oe,P,N,V,0,0,de)}v(-2.8,-.185,0,9.3,.15,85,l.road),v(2.94,-.119,0,7.8,.22,85,l.walkway),v(-6.88,-.11,0,2.6,.16,85,l.walkway);for(let P=41;P>-43;P-=.62){let N=.075+s()*.12;v(-.95,-.064,P,.19,.19,.601,l.lintel,0,(s()-.5)*.045,0),p(-.85+s()*.17,.011,P,.14+s()*.11,N*.39,.27+s()*.24,l.snow),v(-5.57,-.055,P,.17,.16,.6,l.trim),s()>.28&&p(-5.64+s()*.04,.009,P,.19,N*.49,.35+s()*.26,l.snow),s()>.86&&p(-4+s()*3.2,-.105,P,.13+s()*.32,.025,.19+s()*.28,l.snow),s()>.32&&p(6.32-s()*.27,.015,P,.31+s()*.32,.07+s()*.034,.29+s()*.43,l.snow)}function x(P,N,V,Y,O,q,oe){let J=N-P*.042;v(J,Y,V,.075,q+.18,O+.18,l.trim),v(J-P*.043,Y,V,.012,q,O,u[oe]);for(let de of[-q*.5,q*.5])v(J-P*.087,Y+de,V,.096,.065,O+.12,l.wood);for(let de of[-O*.5,0,O*.5])v(J-P*.087,Y,V+de,.096,q,.052,l.wood);v(J-P*.093,Y+.09,V,.104,.045,O,l.wood),v(J-P*.12,Y-q*.52,V,.29,.098,O+.24,l.lintel),p(J-P*.17,Y-q*.459,V,.138,.027,O*.55,l.snow)}function y(P,N,V,Y,O){let q=P===1?6.75:-8.05,oe=3.45+s()*1.4,J=q+P*oe*.5,de=Y*.5;if(v(J,de,N,oe,Y,V,l.brick[O%4]),t.userData.focusVolumes.push(new vn(new L(J-oe*.5,0,N-V*.5),new L(J+oe*.5,Y,N+V*.5))),v(J,Y+.012,N,oe+.17,.2,V+.22,l.lintel),O%4===0){let $=q-P*.28;for(let K of[-.26,.26]){let ne=N+V*K;v($,2.38,ne,.42,2.8,.93,l.brick[(O+1)%4]),v($-P*.17,3.8,ne,.75,.19,1.02,l.lintel),x(P,$-P*.2,ne,2.9,.55,.72,1)}}else if(O%4===1){let $=N-V*.25;v(q-P*.13,Y+.61,$,.55,1.27,V*.34,l.brick[2]),v(q+P*.31,Y+1.26,$,.97,.14,V*.43,l.roof,0,0,P*.14),x(P,q-P*.41,$,Y+.54,.5,.61,2)}else if(O%4===2)for(let $ of[2.26,3.89])$<Y-.4&&v(q-P*.17,$,N,.44,.17,V*.95,l.trim);v(J,.35,N,oe+.11,.65,V+.1,l.trim);for(let $ of[-1,1]){let K=.48*$,ne=.6,ie=oe*.25;v(J+ie*$,Y+ne,N,oe*.63,.16,V+.48,l.roof,0,0,-K),v(J+(ie+.12)*$,Y+ne-.08,N,oe*.63,.07,V+.52,l.snow,0,0,-K),v(J+$*oe*.47,Y+.12,N,.13,.1,V+.55,l.snow),v(J+$*oe*.22,Y+1.34,N+(s()-.5)*V*.44,.62,1.25,.68,l.brick[1])}for(let $=2.65;$<Y-.4;$+=1.76){v(J,$-1,N,oe+.09,.08,V+.12,l.lintel);for(let K of[-.31,0,.31])x(P,q,N+K*V,$,.6+s()*.16,.88+s()*.19,s()>.54?1:[0,2,3,4][Math.floor(s()*4)])}if(O%3===0){v(q-P*.08,1.02,N,.18,2.03,V*.84,l.wood);for(let $ of[-1,1])x(P,q-P*.19,N+$*V*.22,.98,V*.31,1.22,$>0?1:4);v(q-P*.24,2.11,N,.41,.19,V*.92,l.trim),v(q-P*.29,2.29,N,.41,.08,V*.96,l.snow)}else{v(q-P*.052,1.02,N+.23,.11,1.9,.85,l.dark),v(q-P*.124,1.03,N+.23,.044,1.78,.74,l.wood),p(q-P*.165,.94,N+.48,.027,.039,.037,l.berry);for(let $ of[-.31,.31])x(P,q,N+$*V,1.31,.59,.79,$>0?1:2)}for(let $ of[-1,1]){v(q-P*.042,Y*.5,N+$*V*.489,.14,Y,.19,l.trim);for(let K=0;K<Math.floor(Y/.29);K++)v(q-P*.084,.2+K*.29,N+$*V*.445,.14,.12,.19+K%2*.08,l.lintel)}let Me=N+V*.38;h(q-P*.13,Y*.44,Me,.036,.034,Y*.87,l.metal,7);for(let $=0;$<5;$++){let K=.68+$*.84;if(K>=Y)break;v(q-P*.095,K,Me,.15,.043,.09,l.metal)}for(let $=0;$<3;$++)v(q-P*(.21+$*.17),.042+(2-$)*.045,N+.2,.26,.07+(2-$)*.09,.92,l.lintel);for(let $=0;$<8;$++)p(q-P*(.29+s()*.26),.017,N+.5+s()*.68,.12+s()*.17,.018+s()*.04,.07+s()*.14,l.snow,6)}let _=[];for(let P of[-1,1])for(let N=0,V=40;N<19&&V>-38;N++){let Y=3.45+s()*2.2;if(P===1&&V>1.2&&V-Y<1.2){let O=V-1.2;O>.65&&y(P,V-O*.5,O,4.7,N),V=-6.46;continue}if(P===1&&V<=1.2&&V>-6.46){V=-6.46;continue}if(N===(P<0?8:9)||N===(P<0?5:12)){let O=N>8?2.45:3.05;_.push({s:P,z:V-O*.5,arch:P<0&&N===8}),V-=O}y(P,V-Y*.5,Y,3.8+s()*2.75,N+(P<0?1:0)),V-=Y+.1}let C=(P,N,V,Y,O,q)=>t.userData.alleyWalls.push(new vn(new L(P-Y/2,N-O/2,V-q/2),new L(P+Y/2,N+O/2,V+q/2)));for(let{s:P,z:N,arch:V}of _){let Y=P>0?6.75:-8.05;v(Y+P*3.2,-.16,N,6.65,.18,2.42,l.walkway),v(Y+P*6.2,-.16,N+.95,3.65,.18,4.35,l.walkway);for(let q of[-1,1])v(Y+P*3.44,1.73,N+q*1.27,6.98,3.49,.18,l.brick[2]),C(Y+P*3.44,1.73,N+q*1.27,6.98,3.49,.18),v(Y+P*5.3,1.22,N+q*1.17,3.11,2.43,.3,l.brick[1]);if(V){for(let q=0;q<17;q++){let oe=q/16*Math.PI,J=1.37;v(Y+P*.014,1.54+Math.sin(oe)*J,N+Math.cos(oe)*J,.45,.36,.25,l.brick[q%4],-oe,0,0)}v(Y+P*.01,3.11,N,.55,.2,3.11,l.lintel)}let O=Y+P*7.28;v(O,1.6,N-1.05,.2,3.2,2.02,l.brick[2]),C(O,1.6,N-1.05,.2,3.2,2.02),v(O-P*.144,1.37,N-.95,.1,.95,.43,u[0]);for(let q=0;q<7;q++)p(Y+P*(q*.81+.25),-.015,N+(q%2?1:-1)*.92,.17,.025,.27,l.snow)}let w=document.createElement("canvas");w.width=w.height=128;let F=w.getContext("2d"),I=F.createRadialGradient(64,64,0,64,64,63);I.addColorStop(0,"rgba(255,215,132,.83)"),I.addColorStop(.19,"rgba(255,180,83,.44)"),I.addColorStop(.52,"rgba(255,159,61,.13)"),I.addColorStop(1,"rgba(255,139,51,0)"),F.fillStyle=I,F.fillRect(0,0,128,128);let M=new jt(w);M.colorSpace=Mt;let b=r(P=>{let N=P.createRadialGradient(128,128,1,128,128,124);N.addColorStop(0,"rgba(239,149,55,.52)"),N.addColorStop(.45,"rgba(210,123,59,.20)"),N.addColorStop(1,"rgba(254,165,76,0)"),P.fillStyle=N,P.fillRect(0,0,256,256)}),D=new zn({map:b,transparent:!0,opacity:.73,depthWrite:!1,blending:Mi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function W(P,N,V){h(P,.095,N,.15,.23,.26,l.metal),h(P,.44,N,.1,.138,.56,l.metal),h(P,1.66,N,.045,.086,2.02,l.metal),h(P,2.66,N,.105,.055,.12,l.metal),h(P,2.82,N,.205,.135,.17,l.metal);let Y=new It({color:"#ffde9e",emissive:"#ffb357",emissiveIntensity:1.75,roughness:.6});h(P,3.07,N,.19,.12,.43,Y,4),h(P,3.34,N,.025,.23,.18,l.metal,4),p(P,3.47,N,.048,.095,.047,l.metal);for(let oe of[-1,1])for(let J of[-1,1])v(P+oe*.115,3.08,N+J*.115,.027,.47,.027,l.metal,0,0,oe*.14);let O=new Fo(new Wr({map:M,color:"#ffca81",transparent:!0,opacity:.63,depthWrite:!1,blending:Mi}));O.position.set(P,3.08,N),O.scale.setScalar(V?2.45:1.85),t.add(O);let q=new Ke(new At(V?5.8:4.8,4.2),D);if(q.position.set(P-.5,.015,N),q.rotation.x=-Math.PI/2,t.add(q),V){let oe=new ai("#ffbb78",18,6,2);oe.position.set(P-.58,3.12,N+.47),t.add(oe)}if(V){let oe=new ri(.24,.064,7,19);g(oe,l.spruce,P-.053,2.11,N+.095);for(let J=0;J<28;J++){let de=J*2.399,Me=.22+s()*.04;p(P+Math.cos(de)*Me-.033,2.11+Math.sin(de)*Me,N+.14,.033,.024,.027,J%3?l.spruce:l.berry,6)}v(P-.046,1.955,N+.17,.17,.095,.055,l.berry,0,0,.36),v(P+.047,1.955,N+.17,.17,.095,.055,l.berry,0,0,-.36)}}for(let{s:P,z:N}of _)W((P<0?-8.05:6.75)+P*4.4,N+.54,!1);W(3.43,-.4,!0),W(5.95,9.3,!1),W(-6.55,20.2,!1),W(5.93,31.2,!1),W(-5.34,-10.65,!1),W(1.54,-20.4,!1),W(-5.25,-29.4,!1);for(let P=-7;P>-36;P-=9)for(let N=0;N<3;N++){let V=(N%2?5.84:-6.8)+(s()-.5)*.2,Y=.29+s()*.19,O=P+N*.51,q=.65+s()*.5;h(V,.22,O,.21,.17,.4,l.brick[1],8);for(let oe=0;oe<3;oe++){let J=.29-oe*.065;g(new ii(J,q*.62,8),oe===2?l.frost:l.spruce,V,Y+.31+oe*q*.23,O)}}let H=[-7.64,-5.62,-.91,6.58];for(let P=0;P<205;P++){let N=s()*64-32,V=H[P%4]+(s()-.5)*.37;p(V,.014,N,.13+s()*.21,.014+s()*.035,.085+s()*.36,l.snow,7)}for(let[P,N]of m){let V=us(N);if(V){let Y=new Ke(V,P);Y.receiveShadow=[l.road,l.walkway].includes(P),t.add(Y)}N.forEach(Y=>Y.dispose())}return t}var Rc=[[.470703,.97434],[.477783,.975073],[.512939,.958944],[.524658,.945748],[.539795,.912023],[.554443,.90176],[.567139,.887097],[.573242,.871701],[.578125,.845308],[.584717,.824047],[.61792,.835777],[.629639,.835777],[.639404,.829912],[.659424,.796188],[.673096,.78739],[.680908,.777126],[.692383,.748534],[.702393,.711144],[.707764,.702346],[.736084,.715543],[.751221,.714076],[.764404,.702346],[.795166,.71261],[.814697,.708211],[.829834,.690616],[.841309,.664956],[.844238,.648827],[.844238,.6239],[.842773,.61217],[.837891,.597507],[.842529,.583578],[.862061,.595308],[.876709,.596774],[.892334,.58651],[.905518,.570381],[.933838,.561584],[.949951,.543988],[.958008,.524194],[.961426,.505132],[.962402,.481672],[.960449,.459677],[.958252,.454545],[.953857,.454545],[.949951,.461877],[.945312,.447947],[.945312,.235337],[.942627,.231672],[.922607,.231672],[.914795,.225806],[.886963,.181818],[.865967,.168622],[.851318,.130499],[.830811,.108504],[.80249,.108504],[.787354,.118768],[.763916,.146628],[.759033,.131965],[.756592,.131965],[.751221,.148094],[.746582,.134164],[.746582,.118035],[.744141,.098974],[.738525,.08651],[.733154,.083578],[.725098,.093109],[.723633,.116569],[.726807,.1261],[.732666,.120235],[.737305,.134164],[.736328,.141496],[.725342,.170088],[.712158,.187683],[.700928,.195015],[.685303,.193548],[.680664,.176686],[.688477,.128299],[.688477,.107771],[.682373,.090909],[.669678,.082111],[.656494,.085044],[.642334,.102639],[.63916,.115103],[.63623,.157625],[.631104,.171554],[.616455,.152493],[.607422,.1239],[.608398,.119501],[.604492,.107771],[.605469,.104839],[.602783,.107038],[.596436,.08651],[.591553,.096774],[.588623,.087977],[.58667,.092375],[.583252,.087977],[.579346,.092375],[.574707,.078446],[.576172,.074047],[.576172,.06085],[.57251,.049853],[.570557,.052786],[.569092,.048387],[.564697,.058651],[.562256,.05132],[.552979,.076246],[.550537,.070381],[.543701,.082111],[.538574,.066716],[.54126,.046921],[.529053,.057185],[.518799,.021994],[.51123,.079912],[.506592,.093842],[.486572,.093842],[.481934,.079912],[.473877,.020528],[.464111,.055718],[.451904,.048387],[.455078,.066716],[.450439,.080645],[.44458,.070381],[.441162,.073314],[.438721,.065982],[.436768,.068915],[.43335,.058651],[.431885,.061584],[.427002,.049853],[.424072,.058651],[.419678,.048387],[.410645,.069648],[.413086,.079912],[.408447,.093842],[.401611,.083578],[.395752,.101173],[.388916,.08651],[.380127,.11437],[.376953,.116569],[.379395,.1239],[.376465,.132698],[.377441,.141496],[.372314,.156891],[.361084,.171554],[.356445,.157625],[.354004,.120968],[.350342,.104106],[.334229,.085044],[.318604,.083578],[.305908,.096774],[.302734,.115103],[.303223,.125367],[.313477,.179619],[.307861,.195015],[.299072,.195015],[.286377,.187683],[.272217,.168622],[.262207,.141496],[.26123,.137097],[.265869,.123167],[.27124,.1261],[.272949,.122434],[.273926,.103372],[.27124,.089443],[.261963,.085044],[.254395,.097507],[.251953,.11217],[.251465,.131232],[.246826,.145161],[.23999,.127566],[.232666,.146628],[.212646,.121701],[.193604,.108504],[.164795,.108504],[.151611,.120235],[.144287,.131965],[.129639,.170088],[.108154,.186217],[.084717,.22434],[.075928,.231672],[.055908,.231672],[.054688,.235337],[.055176,.449413],[.050537,.463343],[.046631,.456012],[.041748,.456012],[.039551,.461144],[.038086,.480205],[.038574,.497801],[.041992,.516862],[.052979,.542522],[.07251,.565982],[.102783,.577713],[.12085,.59824],[.128662,.602639],[.138428,.602639],[.155518,.589443],[.160156,.603372],[.154297,.622434],[.154297,.660557],[.1604,.686217],[.174561,.708211],[.185791,.714076],[.201904,.709677],[.220459,.714076],[.23999,.70088],[.253662,.714076],[.262451,.715543],[.281982,.703812],[.291504,.72654],[.298584,.756598],[.30835,.77566],[.320557,.791789],[.338623,.803519],[.356201,.834311],[.366455,.841642],[.382568,.844575],[.392822,.83871],[.403076,.819648],[.408691,.83651],[.411621,.854106],[.424805,.88783],[.431152,.915689],[.439209,.938416],[.452393,.960411]];function Vp(n,e=i=>i,{standalone:t=!1}={}){let i=new ut;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,n.add(i);let s=34145,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function o(Q,S=1,B=1){let k=new _i().load(e(Q));return k.colorSpace=Mt,k.wrapS=k.wrapT=ti,k.repeat.set(S,B),k.anisotropy=4,k}let a=(Q,S={})=>new It({color:Q,roughness:.78,...S}),c=hs(e),l=c("legno",1.25,1.2),u=c("mattone",1.55,1.28),d=a("#b68f7f",{...u}),m=a("#633a39",{...l}),f=a("#728679",{...l}),g=a("#222333"),v=a("#cda26a",{metalness:.4,roughness:.43}),p=a("#bccddd",c("neve",1.75,1.75)),h=a("#b3aa9b",{...c("pietra",1.3,1.1),bumpScale:.029}),x=a("#264c48"),y=a("#9e3341"),_=a("#cda25b"),C=a("#f1d7ab"),w=a("#3c5371"),F=a("#ffce80",{emissive:"#ffb45c",emissiveIntensity:.85}),I=a("#472d27",{...l}),M=a("#294e3d"),b=a("#a5493c",{...l,roughness:.43,emissive:"#5c251d",emissiveIntensity:.31}),D=a("#823528",{...l}),W=a("#935a29",{...l,metalness:.21,roughness:.48}),H=a("#901c24",{side:Nt}),P=a("#ffce88",{emissive:"#ffc779",emissiveIntensity:1.75,side:Nt}),N=new Map,V=new Rt;function Y(Q,S,B=0,k=0,j=0,E=0,Z=0,X=0){if(!S)throw new Error("Facciata senza materiale: "+Q.type);V.position.set(B,k,j),V.rotation.set(E,Z,X),V.updateMatrix();let te=Q.index?Q.toNonIndexed():Q.clone();te.applyMatrix4(V.matrix),N.has(S)||N.set(S,[]),N.get(S).push(te)}let O=(Q,S,B,k,j,E,Z,X=0,te=0,ce=0)=>Y(new Pt(k,j,E),Z,Q,S,B,X,te,ce),q=(Q,S,B,k,j,E,Z=10,X=0,te=0)=>Y(new Vt(k*.87,k,j,Z),E,Q,S,B,X,0,te),oe=(Q,S,B,k,j,E,Z)=>{let X=new sn(1,10,7);X.scale(k,j,E),Y(X,Z,Q,S,B)},J=(Q,S,B)=>Y(new os(new kn(Q.map(k=>new L(...k))),Math.max(7,Q.length*3),S,6),B);if(t?(O(0,1.98,-2.16,7.2,3.98,4.32,D),O(0,.27,-2.15,7.25,.55,4.34,d),O(0,2.7,.025,7.22,.13,.16,x),O(0,3.89,.025,7.34,.16,.27,x)):(O(0,2.4,-1.23,7.56,4.81,2.46,d),O(0,2.64,.035,7.64,.2,.25,x),O(0,4.69,.035,7.78,.23,.39,h)),t||O(.51,5.02,-1.28,7.32,.42,2.66,g,.07,0,.032),!t)for(let Q of[-2.9,2.65])O(Q,5.27,-1.5,.68,.94,.71,d),O(Q,5.79,-1.5,.79,.11,.8,h),O(Q+.12,5.95,-1.51,.19,.28,.18,m);if(!t)for(let Q of[-2.24,2.24]){let S=Q<0;O(Q,1.46,.06,2.91,2.04,.58,f),O(Q,1.47,.365,2.69,1.78,.029,S?x:m),O(Q,2.29,.5,2.88,.113,.47,v),O(Q,.58,.52,2.92,.17,.48,f),S||O(Q,1.4,.54,2.74,.092,.4,I),O(Q,.61,.57,2.73,.091,.47,I);for(let B of[.7,.71])for(let k of[-1.34,1.34])O(Q+k,1.48,B,.087,1.8,.032,f);if(O(Q,2.34,.73,2.78,.094,.052,v),O(Q,.63,.73,2.78,.087,.052,v),!S)for(let B of[.83,1.58])for(let k=0;k<5;k++){let j=Q-1.1+k*.52;(k+(B>1?1:0))%3===0?(O(j,B+.1,.6,.25,.24,.21,k%2?y:x),O(j,B+.1,.715,.034,.24,.017,_),O(j,B+.1,.716,.254,.029,.016,_)):(k+(B>1?1:0))%3===1?(q(j,B+.034,.6,.14,.08,w),oe(j,B+.18,.6,.09,.16,.069,C),oe(j+.01,B+.35,.62,.076,.087,.072,C),oe(j+.01,B+.41,.62,.1,.04,.082,y),oe(j-.11,B+.21,.58,.045,.089,.056,y),oe(j+.1,B+.21,.59,.041,.086,.055,y)):(O(j,B+.052,.6,.34,.087,.17,y),q(j-.1,B+.03,.715,.063,.029,g,13,Math.PI/2),q(j+.11,B+.03,.715,.063,.029,g,13,Math.PI/2),q(j+.06,B+.125,.6,.084,.33,x,13,0,Math.PI/2),q(j+.137,B+.209,.6,.036,.105,_),O(j-.098,B+.172,.6,.129,.15,.15,w))}for(let B of[2.41,.57])O(Q,B,.7,2.94,.054,.44,p);for(let B=0;B<3;B++){let k=Q-1.14+B*1.14;O(k,4.08,.046,.68,.83,.19,x),O(k,4.08,.15,.54,.7,.02,F),O(k,4.08,.17,.047,.72,.03,g),O(k,4.06,.17,.56,.052,.03,g),O(k,3.65,.18,.78,.07,.29,h)}O(Q,.29,.46,2.9,.43,.2,x);for(let B of[-.91,0,.91])O(Q+B,.291,.573,.8,.33,.052,m),O(Q+B,.291,.606,.7,.26,.025,D);if(!S){for(let k of[1.15,1.74])O(Q,k,.833,2.73,.025,.034,x);for(let k of[-.54,.54])O(Q+k,1.47,.833,.024,1.79,.035,x);let B=a("#e8b26a",{transparent:!0,opacity:.08,metalness:.34,depthWrite:!1,roughness:.26});O(Q,1.49,.847,2.67,1.7,.015,B)}}O(0,1.27,.2,1.42,2.52,.4,g),O(0,1.2,.377,1.214,2.34,.056,b);function de(Q,S,B,k){let j=new Xt;return j.moveTo(-Q,S),j.lineTo(Q,S),j.lineTo(Q,B),j.quadraticCurveTo(0,B+k*2,-Q,B),j.closePath(),j}Y(new si(de(.601,.14,2.12,.28),20),b,0,0,.423),Y(new si(de(.483,1.12,2.008,.24),20),F,0,0,.434);let Me=[];for(let Q of[-1,1])O(Q*.681,1.28,.42,.125,2.46,.375,x),O(Q*.61,1.3,.53,.035,2.36,.063,v),O(Q*.325,.549,.459,.386,.74,.065,D),O(Q*.325,.549,.496,.3,.64,.029,b),O(Q*.159,1.626,.448,.038,1.01,.04,b),O(Q*.533,.4,.581,.13,.28,.09,x);for(let Q of[1.32,1.76,1.994])O(0,Q,.452,.985,.034,.041,b);for(let Q=0;Q<=20;Q++){let S=Q/20,B=.615*(1-2*S);Me.push([B,2.109+.294*(1-(B/.615)**2),.55])}J(Me,.053,b),J(Me.map(([Q,S,B])=>[Q*.99,S-.043,B+.031]),.013,v),oe(.487,.96,.53,.052,.054,.041,v),oe(.487,.963,.593,.033,.036,.034,v);for(let Q=0;Q<3;Q++)O(0,.044+Q*.052,.99-Q*.137,1.53,.078,.28,h),O(0,.083+Q*.052,.99-Q*.137,1.58,.013,.283,p);if(!t){let S=1.25876953125,B=new Xt;Rc.forEach(([E,Z],X)=>{let te=(E-.5)*3.78,ce=(Z-.5)*S;X?B.lineTo(te,ce):B.moveTo(te,ce)}),B.closePath();let k=new cn(B,{depth:.116,steps:1,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1});Y(k,W,0,3.1,.925);let j=o("insegna-santa-hd.webp");j.wrapS=j.wrapT=Ci,Y(new At(3.78,S),a("#fff8eb",{map:j,emissiveMap:j,emissive:"#ffe9cb",emissiveIntensity:.42,alphaTest:.16}),0,3.1,1.061);for(let E of[-1.12,1.12])O(E,3.14,.47,.19,.33,.86,g)}if(!t)for(let Q of[-2.46,2.46]){O(Q,2.59,.6,2.53,.055,.79,D,-.51),O(Q,2.616,.597,2.53+.018,.025,.79,p,-.51);for(let k=0;k<10;k++){let j=Q+2.53*(k/9-.5);O(j,2.605,.604,.019,.027,.79,m,-.51),oe(j,2.481,.931,.141,.064,.021,D),oe(j,2.507,.928,.093+.06*r(),.019+.019*r(),.042,p)}}let $=[],K=[],ne=new Ze,ie=new L,Te=new L,Re=new L;function we(Q,S,B,k=.15){for(let E=0;E<21;E++){let Z=2.399963*E+r(),X=(.3+r()*.8)*k,te=(r()-.55)*k*.7;ie.set(Q+Math.cos(Z)*X*.28,S+te*.2,B+Math.sin(Z)*X*.28),Te.set(Q+Math.cos(Z)*X,S+te,B+Math.sin(Z)*X),Re.set(ie.x+.014*Math.sin(Z),ie.y-.02,ie.z-.014*Math.cos(Z)),$.push(...ie,...Te,...Re),ne.setHSL(.229+r()*.077,.25+r()*.26,.16+r()*.16),K.push(ne.r,ne.g,ne.b,ne.r*.8,ne.g*.8,ne.b*.8,ne.r*.68,ne.g*.68,ne.b*.68)}}let Fe=[];function ue(Q,S,B,k=.026){oe(Q,S,B,k,k*1.14,k,F),Fe.push([Q,S,B,k])}if(!t)for(let Q of[-2.47,2.47])for(let S=0;S<30;S++){let B=Q+(S/29-.5)*2.59,k=2.422-.08*Math.sin(S/29*Math.PI);we(B,k,.864+.04*r(),.134),S%3===0&&ue(B,k-(S%2?.048:.015),.944),S%7===1&&oe(B,k+.042,.857,.051,.03,.047,p)}for(let Q of[-.708,.708])for(let S=0;S<16;S++){let B=.83+S*.09;we(Q,B,.668,.092),S%4===0&&ue(Q,B,.773,.021)}for(let Q=0;Q<38;Q++){let S=Q/38*Math.PI*2,B=.299*Math.cos(S),k=1.71+.339*Math.sin(S);we(B,k,.527+.029*r(),.124),Q%3===0&&oe(B,k,.627,.027,.025,.023,y),Q%7===0&&oe(B,k+.045,.583,.049,.018,.042,p)}for(let Q of[-1,1]){let S=new Xt;S.moveTo(0,0),S.bezierCurveTo(Q*.082,.075,Q*.19,.09,Q*.169,-.002),S.bezierCurveTo(Q*.141,-.087,Q*.055,-.046,0,0),S.closePath();let B=new Xt;B.moveTo(0,0),B.lineTo(Q*.11,-.198),B.lineTo(Q*.138,-.171),B.lineTo(Q*.187,-.215),B.lineTo(Q*.068,.01),B.closePath(),Y(new cn(S,{depth:.027,bevelEnabled:!0,bevelSize:.007,bevelThickness:.007,bevelSegments:1}),H,0,1.82,.655),Y(new si(B),H,0,1.817,.668)}oe(0,1.82,.695,.051,.047,.034,H);let ve=new St;ve.setAttribute("position",new et($,3)),ve.setAttribute("color",new et(K,3)),ve.computeVertexNormals(),i.add(new Ke(ve,a("#ffffff",{vertexColors:!0,side:Nt})));let z=[];for(let Q of[-.778,.778]){O(Q,2.48,.57,.13,.24,.065,g),J([[Q,2.49,.62],[Q,2.54,.706],[Q,2.49,.81],[Q,2.43,.83]],.014,g),q(Q,2.42,.81,.185,.1,g,4,0,Math.PI*.015),oe(Q,2.478,.81,.083,.045,.086,p),q(Q,2.448,.81,.13,.082,p,4);let k=new Ke(new Vt(.128,.087,.234,4,1,!0,Math.PI/4),P);k.position.set(Q,2.11+.15,.81),t&&(k.userData.noShadow=!0),i.add(k),q(Q,2.11+.024,.81,.112,.06,g,4),oe(Q,2.11-.025,.81,.038,.045,.036,g);for(let j of[-1,1])for(let E of[-1,1])J([[Q+j*.065,2.11+.039,.81+E*.067],[Q+j*.093,2.11+.271,.81+E*.093]],.01,g),J([[Q+j*.066,2.11+.085,.81+E*.067],[Q-j*.092,2.11+.234,.81+E*.093]],.005,g);if(t)z.push(["porta "+(Q<0?"sinistra":"destra"),[Q,2.11+.15,.81],[0,0,1],!0]);else{let j=new ai("#ffad65",2.1,3.05,1.8);j.position.set(Q,2.11+.15,1.01),i.add(j)}Fe.push([Q,2.11+.16,.81,t?.044:.076])}if(!t)for(let Q of[-3.3,3.3]){q(Q,.185,.89,.24,.33,h,13),q(Q,.346,.89,.252,.035,m,13);for(let S=0;S<6;S++){let B=.397-S*.051,k=.51+S*.144;Y(new ii(B,.42,12),M,Q,k,.91,0,S*.34),Y(new ii(B*.83,.192,12),p,Q,k+.095,.908,0,S*.34+.19)}for(let S=0;S<12;S++){let B=S*2.39,k=.319-S*.019,j=.57+S*.056,E=Q+Math.sin(B)*k,Z=.92+Math.cos(B)*k;S%3===0?oe(E,j,Z,.032,.03,.033,y):ue(E,j,Z,.019)}}let ze=new ut;ze.position.set(-2.24,1.49,t?1.043:.75),i.add(ze);let xe=new ut;xe.position.set(2.24,1.41,.816),i.add(xe);let Le=a("#33493c",{roughness:.92,emissive:"#233e35",emissiveIntensity:.75});if(t||O(-2.24,1.49,.719,2.67,1.74,.022,Le),t||O(-1.04,.008,1.13,.72,.061,.74,h),!t){let Q=new ai("#ffc38a",10.7,7.3,1.84);Q.position.set(-.45,2,1.34),i.add(Q)}let me=new zn({color:"#fff0af",transparent:!0,opacity:.38,depthWrite:!1,blending:Mi}),Ge=document.createElement("canvas");Ge.width=Ge.height=64;let Pe=Ge.getContext("2d"),U=Pe.createRadialGradient(32,32,1,32,32,31);U.addColorStop(0,"#fff5babb"),U.addColorStop(.24,"#edc4865a"),U.addColorStop(1,"#edc48600"),Pe.fillStyle=U,Pe.fillRect(0,0,64,64);let T=new jt(Ge);T.colorSpace=Mt,me.map=T;let re=new tr().copy(new At(1,1)),he=[],ge=[],fe=[];for(let[Q,S,B,k]of Fe)he.push(Q,S,B+.014),ge.push(k*7.9),fe.push(k>.06?.72:.51);re.instanceCount=Fe.length,re.setAttribute("lampOrigin",new Pn(new Float32Array(he),3)),re.setAttribute("lampScale",new Pn(new Float32Array(ge),1)),re.setAttribute("lampAlpha",new Pn(new Float32Array(fe),1));let He=new Ke(re,new Yt({uniforms:{tGlow:{value:T},color:{value:new Ze("#ffca77")}},vertexShader:`attribute vec3 lampOrigin;attribute float lampScale,lampAlpha;varying vec2 vUv;varying float vA;
    void main(){vUv=uv;vA=lampAlpha;vec4 p=modelViewMatrix*vec4(lampOrigin,1.);p.xy+=position.xy*lampScale;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform sampler2D tGlow;uniform vec3 color;varying vec2 vUv;varying float vA;
    void main(){float a=texture2D(tGlow,vUv).a;gl_FragColor=vec4(color,a*vA);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,blending:Mi}));He.frustumCulled=!1,i.add(He);let Ee=new Ke(new At(7.5,4.2),me);Ee.position.set(-.3,.018,2.02),Ee.rotation.x=-Math.PI*.5,t||i.add(Ee);let De=new ut;De.position.set(2.42,.876,.74),i.add(De);function nt(Q,S,B,k,j){let E=new Ke(Q,S);return E.position.set(B,k,j),De.add(E),E}nt(new Pt(.37,.067,.19),y,0,0,0),nt(new Pt(.15,.16,.17),x,-.074,.095,0),nt(new Pt(.079,.065,.016),C,-.069,.124,.091);let be=nt(new Vt(.062,.062,.27,12),_,.055,.077,0);be.rotation.z=Math.PI*.5,nt(new Vt(.029,.025,.085,10),g,.153,.159,0);let Ve=[];for(let Q of[-.11,.105]){let S=nt(new Vt(.06,.06,.044,12),g,Q,-.023,.102);S.rotation.x=Math.PI*.5,Ve.push(S)}t&&(De.visible=!1);function Qe(Q){De.position.x=2.3+Math.sin(Q*.00105)*.58;for(let S of Ve)S.rotation.y=Q*.018}for(let[Q,S]of N){let B=us(S);if(B){let k=new Ke(B,Q);k.receiveShadow=Q.transparent!==!0,k.castShadow=[m,b,D,x,h,W,g].includes(Q),i.add(k)}S.forEach(k=>k.dispose())}return{root:i,glass:ze,rightGlass:xe,animate:Qe,porchFixtures:z,door:new L(0,1.43,.67),toy:new L(2.17,1.45,.78)}}function b_(n,e,t,i,s=4){let r=e*t,o=Math.min(s,r<=95e4?4:r<=22e5?2:0);if(o<2)return 0;try{let a=n.getInternalformatParameter(n.RENDERBUFFER,i,n.SAMPLES),c=n.getInternalformatParameter(n.RENDERBUFFER,n.DEPTH_COMPONENT24,n.SAMPLES);return[4,2].find(l=>l<=o&&a.includes(l)&&c.includes(l))??0}catch{return 0}}function Gp(n,e,{quietHorizon:t=!1,edgeSmoothing:i=!0,sampleBudget:s=4,compact:r=!1}={}){let o=null,a=0,c=new Js,l=new er(-1,1,1,-1,0,1),u=new Yt({defines:r?{OPTICAL_TAPS:6,MIST_TAPS:4}:{OPTICAL_TAPS:9,MIST_TAPS:7},depthTest:!1,depthWrite:!1,uniforms:{radiance:{value:null},depthTex:{value:null},pixel:{value:new _e},opticalPixel:{value:new _e},focus:{value:6},near:{value:e.near},far:{value:e.far},intensity:{value:1},invProj:{value:new bt},camWorld:{value:new bt},fogAnchor:{value:new L},fogColor:{value:new Ze("#4c6177")},clock:{value:0},edgeAA:{value:0},quietHorizon:{value:t?1:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
       float outerFog=mix(.86,.06,relief);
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
    if(quietHorizon>.5)r*=1.-.55*smoothstep(20.,34.,d)*smoothstep(3.,10.,focus);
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
 }`});c.add(new Ke(new At(2,2),u));let d=new _e;return{resize(m=1){n.getDrawingBufferSize(d);let f=Math.round(d.x),g=Math.round(d.y);if(!f||!g||(u.uniforms.opticalPixel.value.set(m/f,m/g),o&&o.width===f&&o.height===g))return;o&&o.dispose();let v=n.extensions.has("EXT_color_buffer_float"),p=n.getContext();a=i?b_(p,f,g,v?p.RGBA16F:p.RGBA8,s):0,u.uniforms.edgeAA.value=i&&a===0?1:0,o=new ni(f,g,{type:v?Ui:Vn,samples:a,resolveDepthBuffer:!0,depthBuffer:!0,stencilBuffer:!1,minFilter:xn,magFilter:xn}),o.depthTexture=new $s(f,g,Di),u.uniforms.radiance.value=o.texture,u.uniforms.depthTex.value=o.depthTexture,u.uniforms.pixel.value.set(1/f,1/g)},draw(m,f,g=1,v,p=0){if(!o||g===0){n.render(m,e);return}u.uniforms.focus.value=f,u.uniforms.intensity.value=g,u.uniforms.invProj.value.copy(e.projectionMatrixInverse),u.uniforms.camWorld.value.copy(e.matrixWorld),v&&u.uniforms.fogAnchor.value.copy(v),u.uniforms.clock.value=p,n.setRenderTarget(o),n.render(m,e),n.setRenderTarget(null);let h={triangles:n.info.render.triangles,calls:n.info.render.calls,renderPixels:o.width*o.height,antialias:i?a?"MSAA "+a+"\xD7":"FXAA":"no"};return n.render(c,l),h}}}function Pc(n,e){let t=Math.min(1152/n,384/e);return[Math.max(1,Math.round(n*t)),Math.max(1,Math.round(e*t))]}function Ic(n,e,t,i,s,r){let o=l=>"bold "+l+'px Georgia, "Times New Roman", serif';n.font=o(s);let a=n.measureText(e).width||1,c=Math.min(s,Math.floor(s*r/a));return c!==s&&(n.font=o(Math.max(1,c))),n.fillText(e,t,i),c}var S_="#d9ad66";function dr(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.lineTo(e+i-r,t),n.quadraticCurveTo(e+i,t,e+i,t+r),n.lineTo(e+i,t+s-r),n.quadraticCurveTo(e+i,t+s,e+i-r,t+s),n.lineTo(e+r,t+s),n.quadraticCurveTo(e,t+s,e,t+s-r),n.lineTo(e,t+r),n.quadraticCurveTo(e,t,e+r,t),n.closePath()}function Hp(n,e,t,i){n.save(),n.translate(e,t),n.beginPath(),n.moveTo(0,-i),n.lineTo(i*.18,-i*.22),n.lineTo(i*.7,0),n.lineTo(i*.18,i*.22),n.lineTo(0,i),n.lineTo(-i*.18,i*.22),n.lineTo(-i*.7,0),n.lineTo(-i*.18,-i*.22),n.closePath(),n.fillStyle=S_,n.fill(),n.restore()}function Lc(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i,s),n.strokeStyle="#a78049",n.lineWidth=1.5,n.beginPath(),n.moveTo(-2,3),n.quadraticCurveTo(13,-6,38,10),n.stroke();for(let r=0;r<5;r++){let o=r*6.4,a=r*1.35-2;for(let c of[-1,1])n.save(),n.translate(o,a),n.rotate(c*(.55+r*.055)),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(4,-5,9,-3),n.lineTo(15,-3),n.quadraticCurveTo(12,1,16,2),n.lineTo(13,5),n.quadraticCurveTo(9,8,0,0),n.fillStyle=(r+c)%2?"#4c7350":"#35583e",n.fill(),n.strokeStyle="#8c9b60",n.lineWidth=.48,n.beginPath(),n.moveTo(1,1),n.lineTo(13,3),n.stroke(),n.restore()}for(let[r,o,a]of[[5,1,4],[12,3,3.8],[8,7,3.7]])n.fillStyle="#ab3939",n.beginPath(),n.arc(r,o,a,0,2*Math.PI),n.fill(),n.fillStyle="#e99c76",n.beginPath(),n.arc(r-1,o-1,1.08,0,2*Math.PI),n.fill();n.restore()}function Vh(n,e,t){n.save(),n.scale(e/704,t/456),dr(n,12,9,680,438,20),n.lineWidth=4,n.strokeStyle="#694737",n.stroke(),dr(n,16,13,672,430,15),n.lineWidth=1.6,n.strokeStyle="#c3975c",n.stroke(),dr(n,22,18,660,420,12),n.lineWidth=.9,n.strokeStyle="#906943a8",n.stroke(),n.restore()}function Wp(n,e,t){n.save(),dr(n,10,7,e-20,t-14,22),n.clip();let i=n.createRadialGradient(e*.5,t*.3,22,e*.5,t*.47,e*.68);i.addColorStop(0,"#274637"),i.addColorStop(.58,"#1c3229"),i.addColorStop(1,"#111f1b"),n.fillStyle=i,n.fillRect(0,0,e,t);let s=90319,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<1100;o++){let a=r()*e,c=r()*t;n.fillStyle=o%2?"rgba(234,216,169,.035)":"rgba(5,13,9,.092)",n.fillRect(a,c,1+r()*2,1+r()*10)}for(let o=1;o<13;o++){let a=17+(e-34)*o/13;n.fillStyle="rgba(6,23,17,.16)",n.fillRect(a,8,1,t-16),n.fillStyle="rgba(121,155,122,.048)",n.fillRect(a+1.5,8,1,t-16)}n.restore(),Vh(n,e,t),Lc(n,26,32,1,1),Lc(n,e-26,32,-1,1),Lc(n,26,t-31,1,-1),Lc(n,e-26,t-31,-1,-1);for(let o of[32,e-32])for(let a of[106,151,241,316,394])Hp(n,o,a,3.8);n.strokeStyle="#d5ad706f",n.lineWidth=1.2;for(let o of[-1,1])n.beginPath(),n.moveTo(e/2+o*15,76),n.lineTo(e/2+o*208,76),n.stroke();Hp(n,e/2,76,6.6),n.font="600 13px Georgia",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#e4c695",n.fillText("S A N T A  C L A U S  T O Y S",e/2,20)}function Xp(n,e){for(let t of[-1,1]){n.save(),n.translate(t===1?73:e-73,74),n.scale(t,1);for(let[i,s]of[[-.4,1],[-.12,.92],[.2,.84],[1.8,.7],[1.52,.68]]){n.save(),n.rotate(i),n.scale(s,s),n.strokeStyle="#286836",n.lineWidth=3,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(43,-11,123,3),n.stroke();for(let r=1;r<=16;r++){let o=r*7,a=-(8*Math.sin(r/16*Math.PI));for(let c of[-1,1])n.strokeStyle=r%3?"#237039":"#30613a",n.lineWidth=r%3?2.5:3.7,n.beginPath(),n.moveTo(o,a),n.quadraticCurveTo(o+7,a+c*9,o+16,a+c*(15-Math.abs(r-8)*.67)),n.stroke()}for(let[r,o,a]of[[48,-7,4.2],[58,1,3.8],[72,-4,4.2],[90,5,3.4]])n.fillStyle="#d11423",n.beginPath(),n.arc(r,o,a,0,7),n.fill();n.restore()}n.strokeStyle="#ed1824",n.lineWidth=5.5,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-3,-8,-25,-49,-8,-46),n.bezierCurveTo(12,-44,10,-22,0,0),n.bezierCurveTo(-31,-22,-55,-11,-49,2),n.bezierCurveTo(-43,19,-23,14,0,0),n.bezierCurveTo(31,-22,41,20,90,8),n.moveTo(0,0),n.bezierCurveTo(-18,37,6,47,-10,79),n.bezierCurveTo(-16,96,-18,108,-8,120),n.stroke(),n.restore()}}var Gn=n=>document.getElementById(n),Mn=1584,Si=1110,Uc=2.45,Hh=Uc*Si/Mn,Nc="#f0d1a0",T_=new Set(["parent-back","parent-demo-action","parent-demo-day"]),qp={"replay-story":1284,sound:1382,"parent-back":1480},Dc=new Set(["Viola","Roby"]),w_=[["Viola",320,467,392,220,"Viola"],["Roby",774,467,392,220,"Roby"],["actions",276,802,391,140,"Buone azioni"],["letter",792,802,545,140,"La mia letterina"],["gifts",1308,802,390,140,"Pacchi"],["start",431,1024,700,91,"Cartolina di Babbo Natale"],["adult",1034,1024,392,91,"Area Genitori"],["replay-story",1330,1024,88,88,""],["sound",1452,1024,88,88,""],["parent-back",1480,1018,88,88,""],["parent-demo-action",565,929,163,50,"+1 azione"],["parent-demo-day",1030,929,242,50,"Simula il 25/12"]];function Yp(n,e,t){let i=t/2,s=Math.max(0,(e-t)/2);return n.absarc(s,0,i,-Math.PI/2,Math.PI/2,!1),n.absarc(-s,0,i,Math.PI/2,Math.PI*1.5,!1),n.closePath(),n}function Zp(n,e,t=0){let i=Yp(new Xt,n,e);return t>0&&i.holes.push(Yp(new Ks,n-t*2,e-t*2)),i}var Gh=(n,e)=>[(n/Mn-.5)*Uc,(.5-e/Si)*Hh];function Jp(n,e,t){return new cn(n,{depth:e,bevelEnabled:!0,bevelSegments:5,bevelThickness:t,bevelSize:t,curveSegments:26,steps:1})}function $p(n,e){let t=new It({color:n,roughness:e,emissive:n,emissiveIntensity:.48});return t.customProgramCacheKey=()=>"register-enamel-surface-v1",t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 enamelUV; varying vec2 vEnamel;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEnamel=enamelUV;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vEnamel;`).replace("#include <color_fragment>",`#include <color_fragment>
    vec2 enamelPoint=(vEnamel-vec2(.51,.57))*vec2(1.38,1.08);
    float enamelGloss=1.-smoothstep(.06,.69,length(enamelPoint));
    diffuseColor.rgb=diffuseColor.rgb*(.85+.22*enamelGloss)+vec3(.037,.035,.025)*enamelGloss;`)},t}function A_(n,e,t){let i=n.attributes.position,s=new Float32Array(i.count*2);for(let r=0;r<i.count;r++)s[r*2]=i.getX(r)/e+.5,s[r*2+1]=i.getY(r)/t+.5;return n.setAttribute("enamelUV",new Kt(s,2))}function Kp(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new jt(t);return i.colorSpace=Mt,i.anisotropy=6,[t.getContext("2d"),i]}function jp(n,e=.3){return new It({map:n,transparent:!0,depthWrite:!1,roughness:.8,emissiveMap:n,emissive:"#ffe4b2",emissiveIntensity:e})}function E_(n,e,t,i){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.closePath(),n.fill()}function C_(n,e,t){if(n.lineWidth=28,n.lineCap="round",n.lineJoin="round",n.strokeStyle=Nc,n.fillStyle=Nc,e==="sound"){n.beginPath(),n.moveTo(202,313),n.lineTo(202,186),n.lineTo(322,158),n.lineTo(322,285),n.stroke();for(let[r,o]of[[177,314],[296,287]])n.beginPath(),n.ellipse(r,o,39,26,-.33,0,Math.PI*2),n.fill();t&&(n.strokeStyle="#c08367",n.lineWidth=14,n.beginPath(),n.moveTo(143,373),n.lineTo(367,143),n.stroke())}else e==="replay-story"?(n.beginPath(),n.arc(256,256,82,-Math.PI*.73,Math.PI*.96,!1),n.stroke(),n.beginPath(),n.moveTo(142,140),n.lineTo(145,243),n.lineTo(249,194),n.closePath(),n.fill()):e==="parent-back"?(n.beginPath(),n.moveTo(248,168),n.lineTo(162,168),n.lineTo(162,343),n.lineTo(248,343),n.stroke(),n.beginPath(),n.moveTo(216,256),n.lineTo(354,256),n.moveTo(302,208),n.lineTo(356,256),n.lineTo(302,305),n.stroke()):(n.beginPath(),n.moveTo(219,159),n.lineTo(346,254),n.lineTo(219,349),n.closePath(),n.fill())}function Qp(n,{demo:e=!1}={}){let t=new ut;t.name="Comandi della vetrina",t.position.set(-.023,.058,0),n.add(t);let i=$p("#32674c",.52),s=$p("#843344",.42),r=new It({color:"#ca9e66",metalness:.4,roughness:.52}),o=r.clone();o.color.set("#e5b983"),o.emissive.set("#ab5b28"),o.emissiveIntensity=.36;let[a,c]=Kp(Mn,Si),l=new Ke(new At(Uc,Hh),jp(c,.65));l.position.z=.036,l.userData.print=!0,t.add(l);let u=new Map,d=null,m=null,f=null;for(let[v,p,h,x,y,_]of w_){let C=x===y,w=new ut,F=new ut,[I,M]=Gh(p,h),b=x*Uc/Mn,D=y*Hh/Si,W=Dc.has(v)?.022:.01;w.position.set(I,M,.045),t.add(w),w.add(F),F.position.z=.031;let H=new Ke(Jp(Zp(b,D,W),.029,.0037),r);H.position.z=.01,w.add(H);let P=b-W*1.95,N=D-W*1.95,V=new Ke(A_(Jp(Zp(P,N),.025,.003),P,N),i);V.userData.command=v,F.add(V);let Y=P*(C?.94:.99),O=N*(C?.94:.91),[q,oe]=Kp(...C?[384,384]:Pc(Y,O)),J=new Ke(new At(Y,O),jp(oe,.51));J.position.z=.029,F.add(J),u.set(v,{button:w,cap:F,top:V,frame:H,ink:q,map:oe,w:x,h:y,title:_,circular:C,x:p,y:h})}function g(){let v=Gn("Viola")?.getAttribute("aria-pressed")==="true"?"Viola":Gn("Roby")?.getAttribute("aria-pressed")==="true"?"Roby":null,p=Math.min(10,Number(Gn("score")?.textContent)||0),h=Gn("count")?.textContent.trim()||"0",x=(Gn("next")?.textContent||"").trim()||(v?"Leggi la posta e porta la tua letterina":"Scegli Viola o Roby"),y=Gn("boardFace")?.dataset.santaNext,_=Gn("boardFace")?.dataset.panel==="parents",C=Gn("boardFace")?.dataset.simulation==="true",w=Gn("parent-demo-day")?.getAttribute("aria-pressed")==="true",F=Gn("sound")?.getAttribute("aria-pressed")==="true",I=!!Gn("letter")?.textContent.includes("spedita"),M=[_,C,w,v,p,h,x,F,I,y].join("|");if(f===M)return;f=M,d=v,a.clearRect(0,0,Mn,Si),a.save(),dr(a,22,17,Mn-44,Si-34,50),a.clip();let b=a.createRadialGradient(Mn*.5,Si*.64,130,Mn*.5,Si*.62,Mn*.67);if(b.addColorStop(0,"#5a7063"),b.addColorStop(.52,"#3b5142"),b.addColorStop(1,"#243b2c"),a.fillStyle=b,a.fillRect(0,0,Mn,Si),v){let W=v==="Viola"?320:774,H=467,P=a.createRadialGradient(W,H,34,W,H,318);P.addColorStop(0,"#ffc18157"),P.addColorStop(.53,"#e6b88431"),P.addColorStop(1,"#ffd39200"),a.fillStyle=P,a.fillRect(0,0,Mn,Si)}a.restore(),Vh(a,Mn,Si),Xp(a,Mn),a.textAlign="center",a.textBaseline="middle",a.fillStyle=Nc,a.font='bold 54px "Cooper Black",Georgia,serif',a.fillText("SANTA CLAUS TOYS",Mn/2,79),a.font='bold 139px "Cooper Black",Georgia,serif',a.fillText("La Posta della Vigilia",Mn/2,213,1385),a.strokeStyle="#e6bf8e",a.lineWidth=5;{dr(a,1058,321,395,292,35),a.stroke(),a.font="italic 900 190px Georgia,serif",a.fillText(v?String(p):"\u2013",1255,434,336),a.font="bold 51px Georgia,serif",a.fillText("Buone Azioni",1255,554,342);let W=_&&C?w?"Simulazione \xB7 25 dicembre":"Simulazione \xB7 "+x:x,H=53;for(a.font="bold "+H+"px Georgia,serif";H>28&&a.measureText(W).width>720;)a.font="bold "+--H+"px Georgia,serif";a.fillText(W,Mn/2,676);for(let[P,N]of[[213,410],[1174,1371]])a.beginPath(),a.moveTo(P,673),a.lineTo(N,673),a.stroke()}let D=_?[[191,432],[1157,1349]]:[[445,738],[846,1139]];for(let[W,H]of D)a.beginPath(),a.moveTo(W,927),a.lineTo(H,927),a.stroke();E_(a,Mn/2,927,25),c.needsUpdate=!0;for(let[W,H]of u){let P=Gn(W);if(H.button.visible=!T_.has(W)||_&&!!P&&!P.hidden,!H.button.visible)continue;if(Object.hasOwn(qp,W)){let[O,q]=_?Gh(qp[W],1018):Gh(H.x,H.y);H.button.position.x=O,H.button.position.y=q}H.top.material=W==="start"||W===d||W==="parent-demo-day"&&w?s:i,H.frame.material=W===y?o:r;let N=H.ink,V=N.canvas.width,Y=N.canvas.height;if(N.clearRect(0,0,V,Y),H.circular)N.save(),N.scale(V/512,Y/512),C_(N,W,W==="sound"&&!F),N.restore();else{let O=W==="gifts"?"Pacchi \u2022 "+(v?h:"\u2013"):W==="letter"&&I?"Lettera spedita":W==="parent-demo-day"&&w?"Prima di Natale":H.title;if(N.fillStyle=Nc,N.textAlign="center",N.textBaseline="middle",Ic(N,O,V/2,Y*.54,Math.round(Y*(Dc.has(W)?.49:.59)),V*(Dc.has(W)?.7:.87)),Dc.has(W))for(let q of[V*.111,V*.889]){let oe=Y*.53,J=Y*.049;N.fillStyle="#e5c494",N.beginPath(),N.arc(q,oe,J,0,Math.PI*2),N.fill(),N.strokeStyle="#9f794c",N.lineWidth=J*.27,N.beginPath(),N.moveTo(q-J*.43,oe-J*.68),N.lineTo(q+J*.36,oe+J*.68),N.stroke()}}H.map.needsUpdate=!0}}return{group:t,refresh:g,setBrassReflection(v){v&&(r.color.set("#cc9e68"),r.metalness=.94,r.roughness=.29,r.roughnessMap??=Cc(),r.envMap=v,r.envMapIntensity=1.42,r.needsUpdate=!0,o.metalness=r.metalness,o.roughness=r.roughness,o.roughnessMap=r.roughnessMap,o.envMap=v,o.envMapIntensity=1.42,o.needsUpdate=!0)},brassIntensityForTest(v){r.envMapIntensity=v},press(v){m=u.has(v)?v:null},fire(v){let p=u.get(v);p?.button.visible&&(p.cap.position.z=.012,Gn(v)?.click())},tick(v){for(let[p,h]of u){let x=p===m?.009:.031;h.cap.position.z+=(x-h.cap.position.z)*Math.min(1,v*22)}},hits(){return[...u.values()].filter(v=>v.button.visible&&!Gn(v.top.userData.command)?.disabled).map(v=>v.top)},state(){return{visible:[...u].filter(([,v])=>v.button.visible).map(([v])=>v),pressed:m,selected:d,brass:!!r.envMap}}}}var la=new L;function ui(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;la.copy(e),la[i]=0,la.normalize();let l=.5*o/(o+a),u=1-la.angleTo(n)/c;return Math.sign(la[t])===1?u*l:a/(o+a)+l+l*(1-u)}var fr=class extends Pt{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,c=new L,l=new L(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,f=u.length/6,g=new L,v=.5/s;for(let p=0,h=0;p<u.length;p+=3,h+=2)switch(a.fromArray(u,p),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[p+0]=l.x*Math.sign(a.x)+c.x*r,u[p+1]=l.y*Math.sign(a.y)+c.y*r,u[p+2]=l.z*Math.sign(a.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/f)){case 0:g.set(1,0,0),m[h+0]=ui(g,c,"z","y",r,i),m[h+1]=1-ui(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),m[h+0]=1-ui(g,c,"z","y",r,i),m[h+1]=1-ui(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),m[h+0]=1-ui(g,c,"x","z",r,e),m[h+1]=ui(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),m[h+0]=1-ui(g,c,"x","z",r,e),m[h+1]=1-ui(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),m[h+0]=1-ui(g,c,"x","y",r,e),m[h+1]=1-ui(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),m[h+0]=ui(g,c,"x","y",r,e),m[h+1]=1-ui(g,c,"y","x",r,t);break}}};var Fi=n=>document.getElementById(n);function em(n,{demo:e=!1,christmas:t=!1}={}){if(t)return Qp(n,{demo:e});let i=new ut;i.name="Comandi della vetrina",n.add(i);let s=704,r=456,o=2.76,a=1.81,c={oak:"#5a3226",red:"#903c32",green:"#294036",cream:"#ffe7b0"},l=new It({color:t?"#c7934f":"#8a6743",metalness:.26,roughness:.65}),u=new It({color:t?"#304d3a":c.oak,metalness:.07,roughness:.67}),d=new It({color:t?"#6c2e28":"#bf8850",metalness:.1,roughness:.59}),m=new It({color:"#712a27",metalness:.1,roughness:.52}),f=document.createElement("canvas");f.width=s,f.height=r;let g=f.getContext("2d"),v=new jt(f);v.colorSpace=Mt,v.anisotropy=4;let p=new Ke(new At(o,a),new It({map:v,transparent:!0,alphaTest:.17,depthWrite:!0,roughness:.88,emissive:"#ffe4b2",emissiveMap:v,emissiveIntensity:.23}));p.position.z=.036,i.add(p),p.userData.print=!0;let h=new Map,x=null,y="",_=[["start",352,111,414,53,"Lettera di Babbo Natale"],["Viola",180,177,150,49,"Viola"],["Roby",353,177,150,49,"Roby"],["actions",161,290,182,50,"Buone azioni"],["letter",351,290,182,50,"La mia letterina"],["gifts",546,290,172,50,"Pacchi"],["sound",125,369,62,47,"\u266B"],["adult",260,369,180,47,"Area adulti"]],C=[["start",352,111,414,53,"Apri la lettera di Babbo Natale"],["Viola",180,177,142,47,"Viola"],["Roby",347,177,142,47,"Roby"],["actions",167,282,150,50,"Buone azioni"],["letter",351,282,174,50,"La mia letterina"],["gifts",533,282,145,50,"Pacchi"],["sound",128,372,59,39,"\u266B"],["adult",260,372,164,39,"Area adulti"]],w=(I,M)=>[(I/s-.5)*o,(.5-M/r)*a];for(let[I,M,b,D,W,H]of t?C:_){let P=new ut,[N,V]=w(M,b);P.position.set(N,V,.045),i.add(P);let Y=D*o/s,O=W*a/r,q=new Ke(new fr(Y+.026,O+.02,.05,2,.021),l);q.position.z=.011,P.add(q);let oe=new ut;oe.position.z=.063,P.add(oe);let J=new Ke(new fr(Y,O,.07,2,.024),t&&I==="start"?m:u);J.userData.command=I,oe.add(J);let de=document.createElement("canvas"),Me=Y*.947,$=O*.84;[de.width,de.height]=Pc(Me,$);let K=de.getContext("2d"),ne=new jt(de);ne.colorSpace=Mt,ne.anisotropy=4;let ie=new Ke(new At(Me,$),new It({map:ne,transparent:!0,alphaTest:.13,emissiveMap:ne,emissive:"#fff1cc",emissiveIntensity:.3,roughness:.78}));ie.position.z=.037,ie.userData.command=I,oe.add(ie),h.set(I,{button:P,top:J,front:ie,cap:oe,pc:K,map:ne,paper:de,title:H})}function F(){let I=!!Fi("start"),M=!I,b=M?e:!Fi("profiles")?.hidden,D=M||Fi("Viola")?.getAttribute("aria-pressed")==="true",W=Fi("score")?.textContent.trim()||"0",H=Fi("count")?.textContent.trim()||"0",P=Fi("sound")?.getAttribute("aria-pressed")==="true",N=(Fi("next")?.textContent||"").trim(),V=[b,D,W,H,P,N,Fi("letter")?.textContent].join("~");if(V===y)return;y=V,g.clearRect(0,0,s,r),t&&Wp(g,s,r),g.textAlign="center",g.textBaseline="middle",g.fillStyle=c.cream,g.font=t?"bold 49px Georgia":"bold 54px Georgia",g.fillText("La Posta della Vigilia",s/2,t?48:44,t?568:s),t||(g.strokeStyle="#e3bd7b8a",g.lineWidth=1.4,g.beginPath(),g.moveTo(80,76),g.lineTo(s-80,76),g.stroke()),t&&(g.strokeStyle="#c0995c64",g.lineWidth=1.3,g.beginPath(),g.moveTo(94,322),g.lineTo(s-94,322),g.stroke(),g.font="14px Georgia",g.fillStyle="#ddc28f",g.fillText("PER I GRANDI",s/2,338),g.fillStyle=c.cream),b?(g.font="bold 35px Georgia",g.textAlign="left",g.fillText(W,462,172),g.font="21px Georgia",g.fillText("buone azioni",462,209),g.textAlign="center",g.font="24px Georgia",g.fillText(N||"Leggi la posta e porta la tua letterina",s/2,231)):t?(g.font="italic 36px Georgia",g.fillText("Per Viola e Roby",s/2,139)):(g.font="italic 31px Georgia",g.fillText("Per Viola e Roby",s/2,205),g.font="22px Georgia",g.fillText("Prima tappa: apri la lettera di Babbo Natale.",s/2,250)),v.needsUpdate=!0;let Y=new Set(["Viola","Roby","actions","letter","gifts"]);for(let[O,q]of h){q.button.visible=!Y.has(O)||b,t&&O==="start"&&(q.button.position.y=w(352,b?111:205)[1]),(O==="Viola"||O==="Roby")&&(q.top.material=O==="Viola"&&D||O==="Roby"&&!D?d:u);let oe=t&&O==="start"?b?"Lettera di Babbo Natale":q.title:O==="gifts"?"Pacchi \xB7 "+H:O==="letter"&&Fi("letter")?.textContent.includes("spedita")?"Lettera spedita":O==="sound"?P?"\u266B On":"\u266B Off":q.title,J=q.paper.width,de=q.paper.height;q.pc.clearRect(0,0,J,de),q.pc.textBaseline="middle",q.pc.textAlign="center",q.pc.fillStyle="#ffedbd",Ic(q.pc,oe,J/2,de*.52,Math.round(de*.58),J*.89),q.map.needsUpdate=!0}}return{group:i,refresh:F,setBrassReflection(I){!t||!I||(l.color.set("#cc9e68"),l.metalness=.94,l.roughness=.29,l.roughnessMap??=Cc(),l.envMap=I,l.envMapIntensity=1.42,l.needsUpdate=!0)},brassIntensityForTest(I){l.envMapIntensity=I},press(I){x=h.has(I)?I:null},fire(I){let M=h.get(I);M?.button.visible&&(M.cap.position.z=.035,Fi(I)?.click())},tick(I){for(let[M,b]of h){let D=M===x?.028:.063;b.cap.position.z+=(D-b.cap.position.z)*Math.min(1,I*22)}},hits(){let I=[];for(let M of h.values())M.button.visible&&I.push(M.top,M.front);return I},state(){return{visible:[...h].filter(([,I])=>I.button.visible).map(([I])=>I),pressed:x,brass:!!l.envMap}}}}function tm(n,{town:e,shop:t,mailbox:i,envelope:s,parcels:r,ui:o,isVisible:a,nestedShop:c=!1}){let l=new nr,u=new _e,d=new ws,m=new bt,f=new L,g=new L,v=new L,p=new L,h=new ei(new L(0,1,0),.096),x=[],y=[];i.traverse(J=>{J.isMesh&&J.material?.transparent!==!0&&x.push(J)});let _=J=>J.isMesh&&J.material?.visible!==!1&&J.material?.transparent!==!0;for(let J of t.children)_(J)&&y.push(J);if(c){for(let J of t.children)if(!(!J.isGroup||J===i))for(let de of J.children)de!==o?.group&&_(de)&&y.push(de)}let C=t.getObjectByName("Tiro di Babbo Natale"),w=[];if(C){w.push(new vn(new L(-.84,.06,-1.7),new L(.84,1.78,1.4)));for(let J=0;J<4;J++)for(let de of[-1,1]){let Me=de*.72,$=2.92+J*2.08;w.push(new vn(new L(Me-.33,.09,$-.7),new L(Me+.33,2.1,$+.96)))}}let F=C?C.matrixWorld.clone().invert():null,I=e.userData.focusVolumes||[],M=[];s.traverse(J=>{J.isMesh&&M.push(J)}),r.traverse(J=>{J.isMesh&&M.push(J)});let b=(J,de)=>(J.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:de}),D=new L(1/0,0,0),W=new Rn,H=new _e,P=-1/0,N=0,V=!1,Y=!1,O=0,q=null;function oe(J,de){u.set(J,de),l.setFromCamera(u,n),l.far=54;let Me=l.intersectObjects([...x,...y,...o?.hits()||[]],!1).find(ne=>a(ne.object)),$=Me?x.includes(Me.object)?"cassetta":Me.object.userData.command?"vetrina":"negozio":null,K=Me?.distance??1/0;if(Me&&p.copy(Me.point),F){d.copy(l.ray).applyMatrix4(F);for(let ne of w){if(!d.intersectBox(ne,f))continue;g.copy(f).applyMatrix4(C.matrixWorld);let ie=l.ray.origin.distanceTo(g);ie>.8&&ie<K&&(K=ie,p.copy(g),$="slitta")}}d.copy(l.ray).applyMatrix4(m);for(let ne of I){if(!d.intersectBox(ne,f))continue;g.copy(f).applyMatrix4(e.matrixWorld);let ie=l.ray.origin.distanceTo(g);ie>.8&&ie<K&&(K=ie,p.copy(g),$="vicolo")}if((!$||$==="vicolo")&&l.ray.direction.y<-.31&&l.ray.intersectPlane(h,f)){let ne=l.ray.origin.distanceTo(f);ne>.8&&ne<K&&(K=ne,p.copy(f),$="selciato")}return $?(v.copy(p).applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:$}):null}return{cue(J,de,Me,$){O=$+750,H.set(de,Me),P=-1/0},get(J,de,Me){if(Me){let ie=Me==="gift"&&r.visible,Te=ie?r:s.visible?s:i;if(Te.getWorldPosition(f),f.project(n),f.z<1&&f.z>-1&&Math.abs(f.x)<.8&&Math.abs(f.y)<.78)return V=!0,b(Te,ie?"regalo":s.visible?"busta":"cassetta")}V&&(P=-1/0,V=!1);let $=J<O,K=Y&&!$;Y=$;let ne=D.distanceToSquared(n.position)>9e-4||W.angleTo(n.quaternion)>.0055||Math.abs(de-N)>.013;if(!q||K||J-P>138&&(ne||$)){P=J,D.copy(n.position),W.copy(n.quaternion),N=de,m.copy(e.matrixWorld).invert();let ie=$?oe(H.x,H.y):oe(0,.028);(!ie||ie.kind==="selciato")&&(ie=oe(0,.24)??ie),ie||(t.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),ie={distance:R_(-v.z,2.8,25),kind:"scorcio"}),q=ie}return q}}}function R_(n,e,t){return Math.max(e,Math.min(t,n))}function im(n,e,t=!1){return Number.isFinite(n)&&n<(t?5.85:5.35)+(e?.72:0)}var nm=22;function Bi(n,e,t=!1,i,s=1){if(!n||n.dataset.visible===String(e)||(n.dataset.visible=String(e),!e)||(i?.(),t))return;let r=n.querySelector(".santa-dust");if(r){if(!r.firstChild)for(let o=0;o<nm;o++)r.append(document.createElement("i"));for(let[o,a]of Array.from(r.children).entries()){let c=o/(nm-1),l=(c-.5)*211*s,u=Math.sin(c*Math.PI)*(-31*s)+Math.sin(o*2.39)*15,d=(c-.5)*27+Math.sin(o*1.7)*10,m=.35+o*37%11*.082,f=.38+o*29%7*.09;a.getAnimations?.().forEach(g=>g.cancel()),a.animate?.([{opacity:0,transform:`translate(${l*.41}px, 9px) scale(.16)`},{offset:.24,opacity:f,transform:`translate(${l*.83}px, ${u*.54}px) scale(${m})`},{offset:.68,opacity:f*.71,transform:`translate(${l}px, ${u}px) scale(${m*.8})`},{opacity:0,transform:`translate(${l+d}px, ${u-15-o%5}px) scale(.17)`}],{delay:o*73%460,duration:1390+o*41%650,easing:"cubic-bezier(.15,.55,.31,1)"})}}}var pr=9.35;function ca(n=1.8,e=n<.92){let s=new L(-3.94732,1.31081,1.76755),r=Math.min(1,Math.max(0,(1.18-n)/.63)),o=2.36415*(e?1.13+.31*r:1),a=new L(Math.cos(-.85668),0,-Math.sin(-.85668)),c=new L(Math.sin(-.85668)*Math.cos(-.14192),Math.sin(-.14192),Math.cos(-.85668)*Math.cos(-.14192)).multiplyScalar(o).add(s);return e&&(s.addScaledVector(a,.13*r),s.y+=.15*r,c.addScaledVector(a,.13*r),c.y+=.15*r),{eye:c,target:s,focusAt:new L(-4.24,1.065,1.95)}}var Ps=[[0,[14.2,1.51,13.24],[5,1.55,4.6],[11.43,1.32,8.9]],[3.95,[5.29,2.36,19.1],[2.65,2.58,1.28],[0,2.38,.8]],[5.42,[-5.07,2.55,15.55],[1.23,2.72,.88],[-1.25,2,.8]],[7.06,[-7.87,1.91,8.24],[-2.35,1.81,1.28],[-3.24,1.26,1.56]],[9.35,...Object.values(ca(2,!1)).map(n=>n.toArray())]],sm=(n,e,t)=>{if(n<1||n>=Ps.length-1)return 0;let i=Ps[n-1],s=Ps[n],r=Ps[n+1],o=s[0]-i[0],a=r[0]-s[0],c=(s[e][t]-i[e][t])/o,l=(r[e][t]-s[e][t])/a;return c*l<=0?0:3*(a+o)/((2*a+o)/c+(a+2*o)/l)};function rm(n,e=1.8,t=e<.92){let i=Ps.findIndex((y,_)=>_>0&&y[0]>=n)-1;i<0&&(i=n<=0?0:Ps.length-2);let s=Ps[i],r=Ps[i+1],o=r[0]-s[0],a=Math.max(0,Math.min(1,(n-s[0])/o)),c=a*a,l=a*c,u=y=>new L(...s[y].map((_,C)=>(2*l-3*c+1)*_+(l-2*c+a)*o*sm(i,y,C)+(-2*l+3*c)*r[y][C]+(l-c)*o*sm(i+1,y,C))),d=u(1),m=u(2),f=u(3),g=Math.min(1,Math.max(0,(1.18-e)/.63)),v=Math.max(0,Math.min(1,(n-7.06)/(pr-7.06))),p=v*v*(3-2*v),h=1+.24*g;d.sub(m).multiplyScalar(h).add(m);let x=Math.max(0,1-n/3.95);if(g>0){let y=x*x*(3-2*x);m.x+=y*g*1.35,m.y+=.12*y*g}if(t){let y=ca(e,!0),_=ca(2,!1);d.addScaledVector(y.eye.sub(_.eye.clone().sub(_.target).multiplyScalar(h).add(_.target)),p),m.addScaledVector(y.target.sub(_.target),p)}return{eye:d,target:m,focusAt:f}}function om(n,e,{kind:t,floor:i,front:s,boutique:r,mobile:o,aspect:a=1.8}){if(n.updateWorldMatrix(!0,!1),r){let l=e.worldToLocal(n.localToWorld(new L(.3317,i+.353,s+.109))),u=o?2.7*Math.max(1.05,.64/Math.max(.32,a)):2.7;return{target:l,yaw:-.85,pitch:.3284,distance:u}}let c=e.worldToLocal(n.localToWorld(new L(t==="gift"?-.23:-.09,i+.2,s+.45)));return c.y+=.13,{target:c,yaw:r?.13:.09,pitch:.32,distance:o?2.75:2.55}}function Wh(n){let e=Math.min(1,Math.max(0,n));return e*e*e*(10+e*(-15+6*e))}function am(n,e,t,i){return i?Math.min(t,1.25,Math.sqrt(105e4/(n*e))):Math.min(t,n<760?1.32:1.55)}var lm=["x","z","y"],cm=.002;function um(n,e){let t=n.matrixWorld.clone().invert(),i=t.clone().multiply(e.matrixWorld),s=(u,d)=>new vn(new L(...u),new L(...d)).applyMatrix4(i),r=e.userData.boutique,o=[...n.userData.focusVolumes,...n.userData.alleyWalls||[],r?s([-3.72,0,-4.47],[3.72,3.98,.02]):s([-3.78,0,-2.46],[3.78,4.81,0]),s([-3.7,.44,0],[-.77,2.52,.83]),s([.77,.44,0],[3.7,2.52,.83]),s([-.76,0,0],[.76,2.42,.67]),s([-3.73,2.42,.2],[-1.18,2.77,.96]),s([1.18,2.42,.2],[3.73,2.77,.96]),s([-1.65,2.48,.65],[1.68,3.72,1.065]),...r?Array.from({length:9},(u,d)=>{let m=-4.68+d*.567,f=m+.567;return s([-4.04,3.84,m],[4.04,5.98-.76*Math.abs((m+f)*.5+2.13)+.18,f])}):[s([-3.66,4.79,-2.61],[3.66,5.23,.06])]].map(u=>u.clone().expandByScalar(.2)),a=new L,c=new L,l=new L;return function(d,m,f){c.copy(m).applyMatrix4(t),a.copy(d||m).applyMatrix4(t),a.y=Math.max(.22,a.y),c.y=Math.max(.22,c.y),l.subVectors(c,a);let g=Math.abs(l.x)>=Math.abs(l.z)?lm:["z","x","y"];for(let v of g){let p=c[v];for(let h of o)lm.every(x=>x===v||a[x]>h.min[x]&&a[x]<h.max[x])&&(p>a[v]&&a[v]<=h.min[v]&&p>h.min[v]&&(p=h.min[v]-cm),p<a[v]&&a[v]>=h.max[v]&&p<h.max[v]&&(p=h.max[v]+cm));a[v]=p}return f.copy(a).applyMatrix4(n.matrixWorld)}}function hm(n,e,t,i,{quality:s=18}={}){let r=new L(2.46,2.38,1.92),o=r.clone().multiplyScalar(.5),a=new L(.42,o.y,.12),c=new Yt({defines:{SMOKE_STEPS:s},uniforms:{eye:{value:new L},halfBox:{value:o},chimneyOffset:{value:a},time:{value:1.75}},transparent:!0,depthWrite:!1,depthTest:!0,side:Nt,forceSinglePass:!0,vertexShader:`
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
  `}),l=new Ke(new Pt(r.x,r.y,r.z),c);return l.name="Fumo volumetrico \xB7 comignolo",l.position.set(e+a.x,t+a.y,i+a.z),l.onBeforeRender=(u,d,m)=>{let f=c.uniforms.eye.value;m.getWorldPosition(f),l.worldToLocal(f),c.uniformsNeedUpdate=!0},n.add(l),{update(u){c.uniforms.time.value=u*.001},mesh:l}}var Fc=["#ffbd68","#ff554c","#65d8a1","#83bfff"];function dm(n,e,t,{mobile:i=!1}={}){let s=[],r=[],o=[];for(let[l,u,d,m=!1]of e){let f=l.startsWith("porta"),g=l.startsWith("retro"),v=new Ko("#ffc380",f?17:g?22:14,4.35,Math.PI*.365,.75,2);v.name="Lanterna \xB7 "+l,v.position.set(...u),v.target.position.set(u[0]+d[0]*.37,.37,u[2]+d[2]*.37),v.castShadow=!0;let p=v.shadow,h=i?384:512;p.mapSize.set(h,h),p.camera.near=.23,p.camera.far=4.35,p.bias=-18e-5,p.normalBias=.011,p.intensity=.93,p.autoUpdate=!1,p.needsUpdate=!0,n.add(v,v.target),s.push(v),m&&r.push(v)}let a=new Set,c=[[-2.65,3.8,.43],[0,3.8,.43],[2.65,3.8,.43],[-2.53,3.8,-4.65],[.15,3.8,-4.65],[2.54,3.8,-4.65],[-3.97,4.72,-1.7],[3.97,4.72,-1.7],[.17,4.78,.047]];for(let[l,u,d]of c){let m=null,f=.9;for(let y of t){if(a.has(y)||y[4]<0)continue;let _=Math.hypot(y[0]-l,y[1]-u,y[2]-d);_<f&&(m=y,f=_)}if(!m)continue;a.add(m);let[g,v,p,,h]=m,x=new ai(Fc[h],h===0?1:1.04,1.26,2);x.name="Riflesso di un lume della ghirlanda",x.position.set(g,v,p),n.add(x),o.push(x)}return{lanterns:s,accents:o,invalidateFlap(){for(let l of r)l.shadow.needsUpdate=!0}}}function fm({box:n,ball:e,line:t,cone:i,put:s,light:r,lantern:o,stock:a,rnd:c}){let{darkBrass:l,gold:u,fir:d,fir2:m,holly:f,white:g,canvas:v,lanternGlass:p,red:h,green:x}=a,y=new Xt;y.moveTo(0,0),y.lineTo(.035,.025),y.lineTo(.04,.05),y.lineTo(.066,.065),y.lineTo(.069,.089),y.lineTo(.098,.112),y.lineTo(.074,.115),y.lineTo(.071,.138),y.lineTo(.041,.125),y.lineTo(.029,.143),y.lineTo(.011,.117),y.lineTo(-.015,.116),y.lineTo(-.008,.078),y.lineTo(-.03,.07),y.lineTo(-.013,.044),y.closePath();function _(w,F,I,M=1){for(let b=0;b<3;b++){let D=(b-1)*1.05,W=b===1?m:d,H=new cn(y,{depth:.006,bevelEnabled:!1});H.scale(M,M,M),s(H,W,w+(b-1)*.025*M,F,I,0,0,D)}for(let[b,D]of[[-.025,0],[.025,-.006],[.003,.036]])e(w+b*M,F+D*M,I+.029*M,.022*M,.021*M,.021*M,f,6)}function C(w,F,I,M=1,b=0){for(let D of[-1,1]){let W=new Xt;W.moveTo(0,0),W.bezierCurveTo(D*.056,.015,D*.174,.1,D*.199,.054),W.bezierCurveTo(D*.231,0,D*.193,-.061,D*.151,-.047),W.bezierCurveTo(D*.103,-.041,D*.039,-.013,0,0),W.closePath();let H=new cn(W,{depth:.016,bevelEnabled:!0,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:6});H.scale(M,M,M),s(H,v,w,F,I,0,b,D*-.14);let P=new Xt;P.moveTo(0,0),P.lineTo(D*.032,-.114),P.lineTo(D*.086,-.202),P.lineTo(D*.105,-.161),P.lineTo(D*.15,-.164),P.quadraticCurveTo(D*.105,-.068,D*.072,.012),P.closePath();let N=new cn(P,{depth:.008,bevelEnabled:!1,curveSegments:5});N.scale(M,M,M),s(N,h,w,F-.007*M,I-.01*M,0,b,D*.16)}e(w,F,I+.018*M,.046*M,.039*M,.036*M,f,7)}C(0,4.85,.163,.96),_(-.99,4.658,.105,.76),_(.99,4.658,.105,.76);for(let w of[-1,1]){let F=w*3.48;w>0&&(C(F,.39,1.158,.62,w*.11),_(3.7,.57,1.05,.72),_(3.32,.53,1.15,.59)),_(w*3.41,2.38,1.015,.72),_(w*1.3,2.39,.988,.71);for(let D=0;D<5;D++){let W=w*(2.92+D*.14),H=3.78-Math.abs(Math.sin(D*.52))*.083;D===2&&C(W,H-.019,.558,.53),(D===0||D===4)&&_(W,H,.533,.65)}for(let[D,W]of[[4.13,.36],[4.13,-4.6],[5.91,-2.14]]){let H=w*(D>5?3.94:3.74);s(new Vt(.098,.114,.066,8),l,H,D,W),e(H,D+.066,W,.079,.062,.079,u,7),i(H,D+.15,W,.061,.118,u),e(H,D+.208,W,.023,.024,.023,u,6)}n(w*.78,2.46,.651,.121,.205,.048,l),e(w*.78,2.531,.681,.019,.019,.012,u,6),t([[w*.78,2.533,.676],[w*.78,2.585,.755],[w*.78,2.56,.822],[w*.78,2.493,.825]],l,.016);let I=w*3.87,M=1.98,b=.861;n(w*3.66,M+.278,.53,.141,.182,.056,l),t([[w*3.64,M+.31,.55],[w*3.7,M+.44,.64],[w*3.84,M+.397,.83],[I,M+.278,b]],l,.019),t([[w*3.66,M+.225,.58],[w*3.73,M+.26,.73],[w*3.82,M+.298,.833]],l,.013),i(I,M+.177,b,.137,.085,l),e(I,M+.219,b,.065,.028,.068,g,6),s(new Vt(.103,.07,.193,4,1,!1,Math.PI*.25),p,I,M+.041,b),s(new Vt(.077,.09,.053,4,1,!1,Math.PI*.25),l,I,M-.073,b),e(I,M-.106,b,.028,.035,.028,u,6);for(let D of[-1,1])for(let W of[-1,1])t([[I+D*.056,M-.054,b+W*.056],[I+D*.074,M+.128,b+W*.074]],l,.009);o("angolo "+(w<0?"sinistro":"destro"),[I,M+.041,b],[0,0,1])}_(-.485,2.273,.652,.53),_(.485,2.273,.652,.53);for(let w=0;w<9;w++){let F=.19+w*.109,I=2.103+.042*Math.sin(w/8*Math.PI);e(F,I,-4.62-c()*.021,.082,.043,.058,w%2?d:m,6),w%3===0&&r(F+.028,I+.007,-4.684,.018)}n(.52,1.96,-4.571,.22,.076,.019,x)}var ua=["#985342","#9b5745","#a35545","#a5604a","#914c3b","#ae6350"];function pm(n,e){let t=new ut;t.name="Bottega isolata",t.rotation.y=-Math.PI*.25,t.userData.focusVolumes=[],t.userData.alleyWalls=[],n.add(t),n.background=new Ze("#142232"),n.fog=new Zs("#27394d",.041);let i=new ut;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,t.add(i);let s=hs(e),r=s("neve",16,16),o=new Ke(new At(200,200),new It({color:"#a9bdd3",...r}));o.rotation.x=-Math.PI*.5,o.position.set(0,-.055,0),o.receiveShadow=!0,i.add(o);let a=new ut;a.position.set(0,0,1.08),i.add(a);let c=new Xt;for(let h=0;h<78;h++){let x=h/78*Math.PI*2,y=1+.031*Math.sin(h*.9)+.023*Math.sin(h*.31),_=Math.cos(x)*5.35*y,C=Math.sin(x)*3.15*y;h?c.lineTo(_,C):c.moveTo(_,C)}c.closePath();let l=new si(c),u=l.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,u.getX(h)/10+.5,u.getY(h)/7+.5);let d=new Ke(l,new It({color:"#756e68",...s("pietra",3.3,3.8),metalness:.03}));d.position.y=-.018,d.rotation.x=-Math.PI*.5,d.receiveShadow=!0,a.add(d);let m=431,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,g=new It({color:"#bdcde0",...s("neve",1.8,1.8)}),v=new xi(new sn(1,10,6),g,124),p=new Rt;for(let h=0;h<v.count;h++){let x=h/124*6.283+(f()-.5)*.045,y=.96+f()*.12;p.position.set(Math.cos(x)*5.35*y,-.028,Math.sin(x)*3.15*y),p.rotation.set(0,x-.5,0),p.scale.set(.28+f()*.39,.014+f()*.035,.21+f()*.34),p.updateMatrix(),v.setMatrixAt(h,p.matrix)}return v.receiveShadow=!0,a.add(v),t}function mm(n,e){let t=n.root;t.userData.boutique=!0;let i=62879,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(S,B=1,k=1)=>{let j=new _i().load(e(S));return j.colorSpace=Mt,j.anisotropy=4,(B!==1||k!==1)&&(j.wrapS=j.wrapT=ti,j.repeat.set(B,k)),j},o=hs(e),a=o("legno",1.25,1.1),c=(S,B={})=>new It({color:S,roughness:.77,...B}),l={plank:ua.map(S=>c(S,{...a,emissive:"#713126",emissiveIntensity:.2})),dark:c("#684334",{...a}),red:c("#a94e37",{...a,emissive:"#52251d",emissiveIntensity:.17}),green:c("#527064",{map:r("legno.webp",1.7,1.7)}),gold:c("#c99653",{metalness:.29,roughness:.42}),stone:c("#a19689",{...o("pietra",1.3,1.2),bumpScale:.031}),mortar:c("#574c4a"),slate:c("#626071",{...o("ardesia",3.1,2.4)}),white:c("#d4dfef",{...o("neve",3.5,3.8)}),shadeSnow:c("#bccddd",o("neve",1.7,1.4)),fir:c("#374a35",{roughness:.93}),fir2:c("#526148",{roughness:.91}),holly:c("#9e2924",{roughness:.66}),lanternGlass:c("#ffce8b",{emissive:"#ffac55",emissiveIntensity:1.54,roughness:.52}),darkBrass:c("#493b37",{metalness:.31,roughness:.61}),canvas:c("#9a2c30",{roughness:.93,...a}),pane:c("#ffc078",{emissive:"#ffa43d",emissiveIntensity:1.04,roughness:.52})},u=new as("#ffddc3",.37);u.position.set(6.7,7.8,10.3),u.target.position.set(0,3.2,-1.2),t.add(u,u.target);let d=new as("#a9c5ed",.64);d.position.set(-5.3,9,-7.2),d.target.position.set(0,2.1,-2),t.add(d,d.target);let m=new jo("#d4c7c9",.14);t.add(m);let f=new Map,g=new Rt;function v(S,B,k=0,j=0,E=0,Z=0,X=0,te=0){let ce=S.index?S.toNonIndexed():S;g.position.set(k,j,E),g.rotation.set(Z,X,te),g.updateMatrix(),ce.applyMatrix4(g.matrix),f.has(B)||f.set(B,[]),f.get(B).push(ce)}let p=(S,B,k,j,E,Z,X,te=0,ce=0,Ae=0)=>v(new Pt(j,E,Z),X,S,B,k,te,ce,Ae),h=(S,B,k,j,E,Z,X,te=8)=>v(new sn(1,te,5).scale(j,E,Z),X,S,B,k),x=(S,B,k,j,E,Z,X=0)=>v(new ii(j,E,9),Z,S,B,k,0,0,X),y=(S,B,k=.026)=>v(new os(new kn(S.map(j=>new L(...j))),Math.max(4,S.length*2),k,5,!1),B);function _(S){let B=S[0].length,k=[],j=[],E=[];for(let X=0;X<S.length;X++)for(let te=0;te<B;te++)if(k.push(...S[X][te]),j.push(te/(B-1),1-X/(S.length-1)),te&&X){let ce=X*B+te;E.push(ce-B-1,ce-1,ce,ce-B-1,ce,ce-B)}let Z=new St;return Z.setAttribute("position",new et(k,3)),Z.setAttribute("uv",new et(j,2)),Z.setIndex(E),Z.computeVertexNormals(),Z}for(let S of[-1,1]){for(let B=0;B<25;B++){let k=-.08-B*.168;p(S*3.607,2.05,k,.034,3.23,.155,l.plank[Math.floor(s()*ua.length)])}for(let B of[-.08,-1.3,-3.35,-4.2])p(S*3.654,2.14,B,.11,3.69,.122,l.green);for(let B of[.57,2.88,3.84])p(S*3.658,B,-2.1,.14,.12,4.31,l.green);for(let B=0;B<3;B++)for(let k=0;k<13;k++){let j=-.18-k*.322+(B%2?.06:0),E=.095+B*.165;p(S*3.637+s()*.02*S,E,j,.105,.13+s()*.034,.219+s()*.046,l.stone,0,.03*(s()-.5),0)}}for(let S of[-1,1])for(let B=0;B<16;B++){let k=.81+B*.17;p(S*k,2.85,.024,.153,2.05,.043,l.plank[B%ua.length])}for(let S=0;S<44;S++)p(-3.52+S*.163,2.02,-4.341,.152,3.28,.034,l.plank[Math.floor(s()*ua.length)]);for(let S of[.59,2.77,3.86])p(0,S,-4.38,7.23,.11,.15,l.green);for(let S of[-3.52,3.52])p(S,2.08,-4.37,.13,3.7,.127,l.green);for(let S=0;S<3;S++)for(let B=0;B<22;B++)p(-3.5+B*.323+S%2*.058,.1+S*.159,-4.368,.236+s()*.044,.119+s()*.037,.103,l.stone,0,.1*(s()-.5),0);let C=l.white.clone();C.side=Nt;let w=l.slate.clone();w.side=Nt;function F(S){let B=[],k=[];for(let E=0;E<=18;E++){let Z=E/18,X=5.81-1.91*Math.pow(Z,.94),te=-2.13+S*2.5*Z,ce=[],Ae=[];for(let je=0;je<=36;je++){let rt=je/36,vt=(rt-.5)*8.06,ht=.048*Math.sin(rt*19+Z*5)+.028*Math.cos(rt*46+Z*8);ce.push([vt,X+.042*Math.cos(rt*6)+ht*.31,te]);let Gt=.08*Math.sin(rt*20)+.053*Math.cos(rt*51),ct=.055+.026*Math.sin(rt*26+Z*17)+.019*Math.cos(rt*53+Z*31)+.03*(1-Z);Ae.push([vt*.994,X+ct+.05+ht,te+S*(Z>.79?Gt*Math.pow(Z,4):0)])}B.push(ce),k.push(Ae)}v(_(B),w),v(_(k),C);for(let E=0;E<140;E++){let Z=(s()-.5)*7.87,X=.05+s()*.94,te=-2.13+S*(2.49*X),ce=5.81-1.91*Math.pow(X,.94);Math.sin(Z*5.6+X*13)+Math.sin(Z*12.7-X*18)>1.02?p(Z,ce+.067,te,.18+s()*.23,.026,.13+s()*.15,l.slate,S*.65,0,(s()-.5)*.1):E%3===0&&h(Z,ce+.09,te,.15+s()*.13,.033+s()*.037,.1+s()*.15,l.white)}for(let E=0;E<51;E++){let Z=-3.94+E*.158,X=-2.13+S*(2.52+.044*Math.sin(E*.74));h(Z,3.94+s()*.066,X,.105+s()*.12,.07+s()*.07,.18+s()*.047,l.white,6)}p(0,3.875,-2.13+S*2.43,8.05,.155,.14,l.green)}F(1),F(-1),y([[-3.97,5.91,-2.13],[0,5.94,-2.13],[3.97,5.91,-2.13]],l.white,.092);function I(S,B,k,j=.09){let E=new Xt;S.forEach(([X,te],ce)=>ce?E.lineTo(X,te):E.moveTo(X,te)),E.closePath();let Z=new cn(E,{depth:j,bevelEnabled:!1});v(Z,B,0,0,k)}for(let S of[-1,1]){let j=_([[[S*3.65,3.88,.33],[S*3.65,5.8,-2.13],[S*3.65,3.88,-4.61]],[[S*3.65,3.88,.33],[S*3.65,3.88,-2.13],[S*3.65,3.88,-4.61]]]),E=l.red.clone();E.side=Nt,v(j,E);for(let Z=0;Z<22;Z++){let X=.2-Z*.211,te=5.71-.75*Math.abs(X+2.13),ce=3.9;te>ce&&p(S*3.667,(te+ce)*.5,X,.04,te-ce,.184,l.plank[Z%6])}for(let Z of[-1,1]){let X=Z===1?.36:-4.65;y([[S*3.88,3.91,X],[S*3.9,5.86,-2.13]],l.green,.091),y([[S*3.9,4.01,X],[S*3.93,5.96,-2.13]],l.white,.095)}}let M=l.red.clone();M.side=Nt;let b=c("#ffe2bc",{map:r("bottega/abbaino.webp"),emissiveMap:r("bottega/abbaino.webp"),emissive:"#ffd69c",emissiveIntensity:.43});function D(S,B,k=!1){let j=B?1:-1,E=B?-.34:-3.86,Z=k?1.31:.65,X=k?6.24:5.82,te=B?3.96:4.08,ce=X-(k?.47:.58),Ae=(ct,Lt,qe)=>[S+ct,Lt,E+j*qe];I([[S-Z,te],[S+Z,te],[S+Z,ce],[S,X],[S-Z,ce]],l.red,B?E-.14:E-.06,.23);let je=B?-.77:.71,rt=E+j*.148,vt=E-j*(Math.abs(je)+.065),ht=ct=>X-.53*Math.pow(Math.abs(ct)/(Z+.15),1.06)+(k?.125*Math.sin(Math.abs(ct)/(Z+.15)*Math.PI):0);for(let ct of[-1,1]){let Lt=S+ct*(Z-.045),qe=ht(ct*(Z-.045))-.018,Ne=B?te-.066:te-.08,We=new St;We.setAttribute("position",new et([Lt,Ne,rt,Lt,qe,rt,Lt,qe-.36,vt,Lt,Ne,vt],3)),We.setAttribute("uv",new et([0,0,0,1,1,1,1,0],2)),We.setIndex([0,1,2,0,2,3]),We.computeVertexNormals(),v(We,M);for(let Xe=0;Xe<7;Xe++){let yt=Xe/6,Ft=rt+(vt-rt)*yt,Tt=qe-.36*yt;p(Lt+ct*.011,(Ne+Tt)*.5,Ft,.04,Tt-Ne,.132,l.plank[(Xe+3)%ua.length])}y([[Lt,qe,rt],[Lt,qe-.36,vt]],l.green,.034),p(Lt+ct*.009,(Ne+qe)*.5,rt,.074,qe-Ne,.1,l.green)}I([[S-Z+.035,te-.052],[S+Z-.035,te-.052],[S+Z-.035,ce-.37],[S,X-.39],[S-Z+.035,ce-.37]],l.red,vt-.035,.076),p(S,te-.06,(rt+vt)*.5,2*Z-.06,.11,Math.abs(rt-vt)+.031,l.dark);for(let ct=0;ct<Math.ceil(Z*13);ct++){let Lt=-Z+.06+ct*.146;if(Lt>Z-.015)continue;let qe=ce+(X-ce)*(1-Math.abs(Lt)/Z);qe>te&&p(S+Lt,(qe+te)/2,E+j*.104,.139,qe-te,.038,l.plank[ct%6])}for(let ct of[-1,1]){let Lt=[],qe=[];for(let We=0;We<=7;We++){let Xe=We/7,yt=[],Ft=[];for(let Tt=0;Tt<=14;Tt++){let qt=Tt/14,Zt=ct*qt*(Z+.15),Kn=X-.53*Math.pow(qt,1.06)+(k?.125*Math.sin(qt*Math.PI):0)-.36*Xe,wi=E+j*(.22-Xe*(Math.abs(je)+.28));yt.push([S+Zt,Kn,wi]),Ft.push([S+Zt,Kn+.087+.022*Math.sin(qt*41+Xe*15),wi])}Lt.push(yt),qe.push(Ft)}v(_(Lt),w),v(_(qe),C);let Ne=Array.from({length:9},(We,Xe)=>{let yt=Xe/8;return Ae(ct*yt*(Z+.15),X-.53*Math.pow(yt,1.06)+(k?.125*Math.sin(yt*Math.PI):0),.237)});y(Ne,l.green,.075),y(Ne.map(([We,Xe,yt])=>[We,Xe+.071,yt+j*.019]),l.white,.06)}let Gt=E+j*.117;if(!k){let ct=4.78+(B?.17:0),Lt=new Ke(new At(.71,.81),b);Lt.position.set(S,ct,Gt+j*.075),Lt.rotation.y=B?0:Math.PI,t.add(Lt),p(S,ct,Gt,.88,.95,.077,l.green),p(S,ct-.477,Gt+j*.065,1.03,.092,.28,l.green),p(S,ct-.422,Gt+j*.065,1.05,.048,.29,l.white);for(let qe of[-.39,0,.39])p(S+qe,ct,Gt+j*.128,.038,.86,.06,l.red);for(let qe of[-.33,-.095,.148,.36])p(S,ct+qe,Gt+j*.13,.775,.034,.06,l.red)}x(S,X+.16,E,.079,.173,l.gold),h(S,X+.082,E,.105,.05,.083,l.gold)}D(-2.39,!0),D(0,!0,!0),D(2.39,!0),D(-1.64,!1),D(1.48,!1);let W=2.16,H=-3.37;p(W,5.74,H,.65,1.94,.72,l.mortar);for(let S=0;S<10;S++)for(let B=0;B<3;B++){let k=4.88+S*.175,j=W+(B-1)*.198+S%2*.028,E=H+(B-1)*.215;for(let Z of[-1,1])p(j,k,H+Z*.368,.179,.137,.072,l.stone,0,0,(s()-.5)*.06),p(W+Z*.331,k,E,.078,.139,.186,l.stone,0,(s()-.5)*.07,0)}p(W,6.65,H,.81,.157,.875,l.stone),p(W,6.76,H,.83,.079,.89,l.white),v(new Vt(.206,.24,.25,15),l.red,W,6.93,H),v(new ri(.205,.063,7,18),l.red,W,7.067,H,Math.PI*.5);let P=[r("bottega/vetrina-sinistra.webp"),r("bottega/vetrina-destra.webp")];function N(S,B){let k=new ut;t.add(k);let j=c("#56382a"),E=c("#ffe0a2",{map:P[B],emissiveMap:P[B],emissive:"#ffc479",emissiveIntensity:.39,roughness:.45,side:Nt}),Z=S,X=2.55,te=.54,ce=2.37,Ae=Ne=>.78+.306*Math.sin(Math.PI*Ne),je=new Ke(_(Array.from({length:8},(Ne,We)=>Array.from({length:22},(Xe,yt)=>{let Ft=yt/21;return[Z+(Ft-.5)*X,ce-We/7*(ce-te),Ae(Ft)]}))),E);k.add(je);let rt=new It({color:"#43564b",metalness:.13,roughness:.65}),vt=[];function ht(Ne,We,Xe,yt,Ft,Tt){let qt=new Pt(yt,Ft,Tt);qt.translate(Ne,We,Xe),vt.push(qt.toNonIndexed())}for(let Ne=0;Ne<=4;Ne++){let We=Ne/4;ht(Z+(We-.5)*X,(te+ce)*.5,Ae(We)+.025,Ne%2===0?.052:.041,ce-te,.043)}for(let Ne of[te,te+.43,te+.91,te+1.35,ce])for(let We=0;We<21;We++){let Xe=We/21,yt=(We+1)/21,Ft=Z+(Xe-.5)*X,Tt=Z+(yt-.5)*X,qt=Ae(Xe)+.032,Zt=Ae(yt)+.032,Kn=new Pt(Math.hypot(Tt-Ft,Zt-qt)+.004,Ne===te||Ne===ce?.077:.04,.05);Kn.rotateY(-Math.atan2(Zt-qt,Tt-Ft)),Kn.translate((Ft+Tt)/2,Ne,(qt+Zt)/2),vt.push(Kn.toNonIndexed())}let Gt=new Ke(us(vt),rt);k.add(Gt),vt.forEach(Ne=>Ne.dispose());for(let Ne=0;Ne<11;Ne++){let We=Ne/10,Xe=Ae(We);p(Z+(We-.5)*X,.3,Xe,.228,.5,.092,l.red,0,-Math.atan(.34*Math.cos(We*Math.PI)),0),p(Z+(We-.5)*X,.56,Xe+.013,.229,.074,.24,l.green),h(Z+(We-.5)*X,.604,Xe+.038,.18,.043,.15,l.white)}let ct=[],Lt=[];for(let Ne=0;Ne<=9;Ne++){let We=Ne/9,Xe=[],yt=[];for(let Ft=0;Ft<=42;Ft++){let Tt=Ft/42,qt=Math.sin(Tt*Math.PI),Zt=[Z+(Tt-.5)*(2.64+.18*We),2.838-.382*We+.054*qt-.015*Math.cos(Tt*10*2*Math.PI),.17+We*(.65+.37*qt)];Xe.push(Zt),yt.push([Zt[0],Zt[1]+.045+.023*Math.sin(Tt*37+We*18),Zt[2]-(We>.6?.08*Math.sin(Tt*29)**2:0)])}ct.push(Xe),Lt.push(yt)}let qe=l.canvas.clone();qe.side=Nt,v(_(ct),qe),v(_(Lt.slice(0,9)),C);for(let Ne=0;Ne<11;Ne++){let We=Ne/10;h(Z+(We-.5)*2.82,2.456+.062*Math.sin(We*Math.PI),.835+.365*Math.sin(We*Math.PI),.137,.09,.037,l.canvas),Ne%2===0&&Me(Z+(We-.5)*2.62,2.418+.055*Math.sin(We*Math.PI),.813+.34*Math.sin(We*Math.PI),.025)}for(let Ne of[-1,1]){let We=Z+Ne*X/2,Xe=.391;p(We,.297,Xe,.082,.585,.792,l.red),p(We,1.477,Xe,.074,1.891,.789,l.green),p(We,2.411,Xe,.088,.132,.804,l.green);let yt=new Ke(new At(.589,1.666),E);yt.rotation.y=Ne*Math.PI/2,yt.position.set(We+Ne*.043,1.465,.409),t.add(yt);for(let Zt of[.102,.425,.735])p(We+Ne*.046,1.452,Zt,.105,1.813,.052,l.green);for(let Zt of[.555,.975,1.422,1.889,2.376])p(We+Ne*.054,Zt,.416,.105,.052,.748,l.green);p(We+Ne*.052,.582,.416,.136,.096,.79,l.green),p(We+Ne*.055,.64,.416,.144,.034,.8,l.white);let Ft=new St,Tt=Z+Ne*1.322,qt=Z+Ne*1.413;Ft.setAttribute("position",new et([Tt,2.823,.17,qt,2.442,.817,Tt,2.406,.17],3)),Ft.setAttribute("uv",new et([0,1,1,0,0,0],2)),Ft.computeVertexNormals(),v(Ft,qe),y([[Tt,2.821,.175],[qt,2.446,.822]],l.red,.032)}return p(Z,.045,.434,2.55,.09,.897,l.stone),p(Z,2.389,.422,2.57,.101,.868,l.dark),k}let V=[],Y=[],O=new Ze;function q(S,B,k,j,E,Z,X){h(S,B,k,j*.57,E*.65,Z*.66,X,6);for(let te=0;te<31;te++){let ce=te*2.399963+s()*.41,Ae=(s()-.5)*Math.PI,je=.73+s()*.63,rt=Math.cos(ce)*Math.cos(Ae),vt=Math.sin(Ae),ht=Math.sin(ce)*Math.cos(Ae),Gt=S+rt*j*je,ct=B+vt*E*je,Lt=k+ht*Z*je,qe=S+rt*j*.3,Ne=B+vt*E*.29,We=k+ht*Z*.3,Xe=.009+s()*.007;V.push(qe+ht*Xe,Ne+(te%2?Xe:-Xe),We-rt*Xe,Gt,ct,Lt,qe-ht*Xe,Ne-(te%2?Xe:-Xe),We+rt*Xe),O.setHSL(.204+s()*.09,.23+s()*.29,.16+s()*.19),Y.push(O.r*.73,O.g*.73,O.b*.73,O.r,O.g,O.b,O.r*.62,O.g*.62,O.b*.62)}}let oe=[],J=[...n.porchFixtures],de=Fc.map(S=>c(S,{emissive:S,emissiveIntensity:1.72,roughness:.5}));function Me(S,B,k,j=.031){let E=(oe.length+Math.floor(oe.length/7))%4;h(S,B,k,j,j*1.1,j,de[E],6),oe.push([S,B,k,j,E])}function $(S,B,k){J.push([S,B,k]),oe.push([...B,.047,-1])}let K=N(-2.24,0);N(2.24,1);function ne(S,B,k,j){let E=r(S<0?"bottega/fianco-sinistro.webp":"bottega/fianco-destro.webp"),Z=c("#ffe6c8",{map:E,emissiveMap:E,emissive:"#ffcb88",emissiveIntensity:.49}),X=new Ke(new At(k-.13,j-.14),Z);X.rotation.y=S*Math.PI*.5,X.position.set(S*3.774,1.66,B),t.add(X),p(S*3.681,1.67,B,.158,j+.16,k+.22,l.dark);for(let te of[-1,1]){p(S*3.73,1.67,B+te*(k*.5+.047),.238,j+.11,.12,l.green);for(let ce of[-1,1])p(S*3.722,1.67+ce*(j*.5+.035),B+te*k*.18,.218,.088,k*.39,l.green)}for(let te of[-.52,0,.52])p(S*3.807,1.67,B+te*k,.086,j+.01,.048,l.green);for(let te of[-.51,-.14,.2,.51])p(S*3.812,1.67+te*j,B,.092,.051,k+.062,l.green);p(S*3.847,1.63-j/2,B,.33,.09,k+.24,l.green),p(S*3.847,1.697-j/2,B,.36,.045,k+.28,l.white),p(S*3.783,1.76+j/2,B,.28,.11,k+.22,l.green),p(S*3.79,1.834+j/2,B,.29,.055,k+.24,l.white)}ne(-1,-2.18,1.72,2.06),ne(1,-2.32,1.71,2.01);let ie=-4.425;p(.6,1.01,ie,1.12,1.91,.145,l.dark),p(.6,1,ie-.086,.93,1.82,.044,l.green);for(let S=0;S<6;S++)p(1.02-.168*S,1,ie-.12,.151,1.78,.045,l.plank[(S+2)%6]);for(let S of[1.17,.045])p(S,1.05,ie-.09,.105,2.01,.172,l.green);for(let S of[.14,1.89])p(.6,S,ie-.14,1.06,.105,.1,l.green);p(.6,1,ie-.148,.063,1.99,.049,l.green,0,0,-.46),p(.6,2.024,ie-.1,1.18,.069,.29,l.white),h(.255,.95,ie-.2,.043,.044,.035,l.gold),p(-2.03,1.81,ie,.82,1.08,.14,l.green);let Te=new Ke(new At(.63,.91),b);Te.rotation.y=Math.PI,Te.position.set(-2.03,1.81,ie-.088),t.add(Te);for(let S of[-1.73,-2.03,-2.34])p(S,1.82,ie-.12,.046,.99,.052,l.green);for(let S of[1.39,1.74,2.09,2.27])p(-2.03,S,ie-.12,.69,.038,.05,l.green);function Re(S,B,k){let j=(E,Z,X)=>[S+E*Math.cos(k)+X*Math.sin(k),Z,B-E*Math.sin(k)+X*Math.cos(k)];for(let E of[-.21,.21])y([j(E,.035,0),j(E,1.487,.38)],l.dark,.044);for(let E=0;E<7;E++){let Z=.16+E*.18,X=.38*Z/1.49;y([j(-.213,Z,X),j(.213,Z,X)],l.plank[E%6],.027)}}Re(2.52,-4.98,0),Re(4.05,-3.55,-Math.PI*.5);function we(S,B,k=.47){p(S,.5*k,B,k,k,k,l.dark);for(let j of[-.43,.43])for(let E of[-.43,.43])p(S+j*k,.5*k,B+E*k,.078,k,.065,l.plank[3]);p(S,.5*k,B-.51*k,.045,k*1.2,.049,l.plank[2],0,0,.68),p(S,.5*k,B+.51*k,.045,k*1.2,.049,l.plank[2],0,0,-.68),h(S,.52*k,B,k*.53,.052,k*.53,l.white)}we(-1.48,-4.88,.56),we(-2.08,-4.93,.44),we(-3.52,-5.01,.37);function Fe(S,B){let k=Array.from({length:9},(j,E)=>new _e(.17+.047*Math.sin(E/8*Math.PI),E/8*.58));v(new Ho(k,12),l.plank[2],S,.035,B);for(let[j,E]of[[.13,.205],[.5,.205],[.605,.171]])v(new ri(E,.024,5,14),l.darkBrass,S,j,B,Math.PI*.5);h(S,.628,B,.181,.036,.187,l.white)}Fe(1.91,-4.91),Fe(3.91,-2.97);function ue(S,B,k,j){let E=j[2]<0,Z=j[0],X=j[2];p(S-Z*.24,B+.22,k-X*.24,E?.12:.033,.22,E?.033:.12,l.darkBrass),y([[S-Z*.24,B+.3,k-X*.24],[S-Z*.1,B+.38,k-X*.1],[S,B+.29,k],[S,B+.255,k]],l.darkBrass,.016),x(S,B+.21,k,.142,.107,l.darkBrass),h(S,B+.255,k,.071,.042,.074,l.white),v(new Vt(.116,.083,.234,4,1,!1,Math.PI/4),l.lanternGlass,S,B+.015,k);for(let te of[-1,1])for(let ce of[-1,1])y([[S+te*.06,B-.086,k+ce*.063],[S+te*.085,B+.127,k+ce*.087]],l.darkBrass,.011);p(S,B-.117,k,.148,.037,.15,l.darkBrass),$(E?"retro":Z<0?"fianco sinistro":"fianco destro",[S,B+.015,k],j)}ue(-3.92,1.99,-.75,[-1,0,0]),ue(3.92,1.99,-.88,[1,0,0]),ue(1.55,1.93,-4.71,[0,0,-1]);function ve(S,B,k,j=!0){j&&(v(new Vt(.216*k,.156*k,.301*k,12),l.stone,S,.146*k,B),h(S,.28*k,B,.198*k,.049*k,.2*k,l.white));for(let E=0;E<6;E++){let Z=(.4-.05*E)*k,X=(.3+.138*E+(j?.215:0))*k;x(S,X,B,Z,.38*k,E%2?l.fir2:l.fir,(E%2-.5)*.09);for(let te=0;te<7;te++){let ce=te*2.39+E,Ae=(.56+s()*.35)*Z;h(S+Math.cos(ce)*Ae,X-.083*k+s()*.036,B+Math.sin(ce)*Ae,.093*k,.045*k,.091*k,l.white,6),j&&te%3===0&&E<5&&Me(S+Math.cos(ce)*Z,X-.083*k,B+Math.sin(ce)*Z,.015*k)}}}ve(3.51,1.14,1.04),ve(-3.81,-4.48,1.01,!1),ve(3.81,-4.44,1.18,!1),ve(-3.92,-.42,.78,!1);for(let S of[-1,1])for(let B=0;B<72;B++){let k=-3.83+B*.107,j=S===1?.32:-4.55,E=3.8-.1*Math.abs(Math.sin(B*.17));if(q(k,E+(s()-.5)*.097,j+s()*.07,.15,.11+s()*.038,.13,B%3?l.fir:l.fir2),B%4===0&&Me(k,E-s()*.068,j+S*.1,.023+s()*.009),B%7===0&&h(k+.028,E+.06,j+S*.092,.077,.037,.064,l.white,6),B%9===0)for(let Z=0;Z<3;Z++)h(k+Z*.027,E+.012,j+S*.111,.024,.023,.023,l.holly,6)}for(let S of[-1,1])for(let B=0;B<33;B++){let k=-.08-B*.127,j=3.93+.68*(2.11-Math.abs(k+2.13));q(S*3.88,j,k,.145,.12,.15,B%2?l.fir:l.fir2),B%4===0&&Me(S*3.986,j-.035,k,.022)}for(let S=0;S<26;S++){let B=S/25,k=(B-.5)*2.76,j=6.01-.67*Math.pow(Math.abs(k)/1.52,1.27);q(k,j,-.172,.142,.112,.129,S%3?l.fir:l.fir2),S%3===0&&Me(k,j-.047,-.053,.026)}for(let S=0;S<31;S++){let B=S/30,k=(B-.5)*2.87,j=4.32+.51*Math.sin(B*Math.PI);if(q(k,j,-.063,.148,.115,.149,S%2?l.fir:l.fir2),S%3===0&&Me(k,j-.07,.047,.021+s()*.013),S%7===0)for(let E=0;E<3;E++)h(k+E*.027,j,.076,.026,.027,.025,l.holly,6)}let z=3.78,ze=z*682/2048,xe=new Xt;Rc.forEach(([S,B],k)=>k?xe.lineTo((S-.5)*z,(B-.5)*ze):xe.moveTo((S-.5)*z,(B-.5)*ze)),xe.closePath();let Le=3.42,me=1.21;v(new cn(xe,{depth:.133,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1}),c("#6f4127",{...a,metalness:.17}),0,Le,me-.149);let Ge=r("insegna-santa-hd.webp");v(new At(z,ze),c("#fff5e0",{map:Ge,emissiveMap:Ge,emissive:"#ffdb9c",emissiveIntensity:.46,alphaTest:.16}),0,Le,me+.003);for(let S of[-1.12,1.11])y([[S,Le+.12,.105],[S,Le+.3,.41],[S,Le+.23,.75],[S,Le+.075,me-.039]],l.darkBrass,.034),y([[S,Le-.25,.105],[S,Le-.12,.43],[S,Le-.105,.74],[S,Le-.17,me-.048]],l.darkBrass,.028),p(S,Le,.092,.13,.48,.12,l.green);fm({box:p,ball:h,line:y,cone:x,put:v,light:Me,lantern:$,stock:l,rnd:s});let Pe=new St;Pe.setAttribute("position",new et(V,3)),Pe.setAttribute("color",new et(Y,3)),Pe.computeVertexNormals();let U=new Ke(Pe,c("#ffffff",{vertexColors:!0,side:Nt,roughness:.98}));U.receiveShadow=!0,t.add(U);let T=dm(t,J,oe,{mobile:innerWidth<760}),re=document.createElement("canvas");re.width=re.height=42;let he=re.getContext("2d"),ge=he.createRadialGradient(21,21,0,21,21,21);ge.addColorStop(0,"rgba(255,255,255,0.88)"),ge.addColorStop(.24,"rgba(255,255,255,.55)"),ge.addColorStop(.52,"rgba(255,255,255,.14)"),ge.addColorStop(1,"rgba(255,255,255,0)"),he.fillStyle=ge,he.fillRect(0,0,42,42);let fe=new jt(re);fe.colorSpace=Mt;let He=new tr().copy(new At(1,1));He.instanceCount=oe.length,He.setAttribute("srcPos",new Pn(new Float32Array(oe.flatMap(S=>S.slice(0,3))),3)),He.setAttribute("srcSize",new Pn(new Float32Array(oe.map(S=>S[3]*(S[4]<0?7.4:5.7))),1)),He.setAttribute("srcColor",new Pn(new Float32Array(oe.flatMap(S=>new Ze(S[4]<0?"#ffc078":Fc[S[4]]).toArray())),3));let Ee=new Ke(He,new Yt({uniforms:{glow:{value:fe}},vertexShader:"attribute vec3 srcPos,srcColor;attribute float srcSize;varying vec2 p;varying vec3 c;void main(){p=uv;c=srcColor;vec4 v=modelViewMatrix*vec4(srcPos,1.);v.xy+=position.xy*srcSize;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform sampler2D glow;varying vec2 p;varying vec3 c;
 void main(){gl_FragColor=vec4(c,texture2D(glow,p).a*.73);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,transparent:!0,blending:Mi,depthWrite:!1}));Ee.frustumCulled=!1,t.add(Ee);for(let[S,B]of f){let k=us(B);if(k){let j=new Ke(k,S);j.receiveShadow=!0,j.castShadow=S!==l.lanternGlass&&!de.includes(S),j.castShadow||(j.userData.noShadow=!0),t.add(j)}B.forEach(j=>j.dispose())}let De=c("#34493b",{...a,roughness:.72,emissive:"#192f23",emissiveIntensity:.25}),nt=new Ke(new fr(2.63,1.78,.44,3,.026),De);nt.name="Scocca opaca del registro",nt.position.z=-.202,nt.receiveShadow=!0,n.glass.add(nt),nt.visible=!1;let be=new Ke(new At(2.48,1.76),new zn({visible:!1}));be.position.z=.058,be.userData.command="boutique-panel",n.glass.add(be);function Ve(S){K.visible=!S,nt.visible=S}let Qe=hm(t,W,7.105,H,{quality:innerWidth<760?14:18}),Q=n.animate;return n.animate=S=>{Q?.(S),Qe.update(S)},n.boutique={menu:Ve,panelHit:be,lighting:T,name:"Santa Claus Toys \xB7 Bottega isolata"},n}var gm=Math.PI*2,Xh=ci.clamp,qh=ci.lerp,Is=ci.smoothstep;function P_(n){let e=Math.imul(n^1367130551,73244475);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967295}function Bc(n,e,t=0){let i=Math.floor(n),s=Math.floor(e),r=Is(n-i,0,1),o=Is(e-s,0,1),a=(c,l)=>P_(c*9187+l*17597+t*35731);return qh(qh(a(i,s),a(i+1,s),r),qh(a(i,s+1),a(i+1,s+1),r),o)}var I_=[{radius:33,width:14,height:6,amount:.7,seed:3},{radius:48,width:25,height:14,amount:1,seed:12},{radius:68,width:25,height:19,amount:.94,seed:24}];function vm(n){let e=new ut;e.name="Orizzonte alpino \xB7 tre crinali e aurora";let t=[],i=[],s=[],r=288,o=18,a=0;for(let[f,{radius:g,width:v,height:p,seed:h}]of I_.entries()){let x=C=>g+Math.sin(C*3+h)*2.1+Math.cos(C*7-h*.2)*1.44+.85*Math.sin(C*18+h),y=(C,w)=>{let F=(w-x(C))/v,I=C*32+.48*Math.sin(C*11+h)+F*(2.5+1.6*Math.sin(C*7)),M=.52+.35*Math.cos(I)+.13*Math.cos(I*2+1.1);return{axis:F,groove:M}},_=(C,w)=>{let F=Math.hypot(C,w),I=Math.atan2(w,C),{axis:M,groove:b}=y(I,F),D=1-Math.abs(M)*2;if(D<=0)return-.49;let W=1-Math.abs(Bc(C*.105,w*.105,h)*2-1),H=Bc(C*.41,w*.41,h+20),P=Bc(C*.68,w*.68,h+14)-.5,N=.54+.22*Math.sin(I*(h===12?8:6)+h)+.14*Math.sin(I*15-1.6)+.14*Math.sin(I*23+h*.5)+.095*Math.sin(I*51+h)+.061*Math.sin(I*92-h),V=Math.pow(Xh(N,.23,1),1.23),Y=b*Math.sin(Math.PI*D)*.3;return-.49+p*Math.pow(D,1.58)*V*(.71+.28*W-Y)+H*.86*D+P*.63*D};for(let C=0;C<=o;C++)for(let w=0;w<=r;w++){let F=w/r*gm,I=x(F)+v*(C/o-.5),M=I*Math.cos(F),b=I*Math.sin(F),D=_(M,b);t.push(M,D,b);let W=(_(M+.24,b)-_(M-.24,b))/.48,H=(_(M,b+.24)-_(M,b-.24))/.48,P=1/Math.hypot(1,W,H),N=Xh((-.48*W+.39+.71*H)*P*.7+.4,.1,.98),{axis:V,groove:Y}=y(F,I),O=Bc(M*.34,b*.34,h+23),q=Is(Y+O*.26,.7,.97)*Is(P,.37,.77),oe=Is(O,.59,.93)*Is(P,.65,.95)*.75,J=Is(D,.65,2.4),de=f===0?.85:f===1?1.06:1.13,Me=Xh(J*Math.max(q,oe)*de*(1-.23*Is(1-Math.abs(V)*2,.84,1)),0,1);if(i.push(Me,N,f),C&&w){let $=a+C*(r+1)+w;s.push($-r-2,$-r-1,$,$-r-2,$,$-1)}}a+=(o+1)*(r+1)}let c=new St;c.setIndex(s),c.setAttribute("position",new et(t,3)),c.setAttribute("alpine",new et(i,3));let l=new Yt({side:Nt,uniforms:{deep:{value:new Ze("#081328")},rock:{value:new Ze("#354264")},shadowSnow:{value:new Ze("#3f598b")},ridgeSnow:{value:new Ze("#8ba8d5")}},vertexShader:"attribute vec3 alpine;varying vec3 terrain,data;void main(){terrain=position;data=alpine;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 uniform vec3 deep,rock,shadowSnow,ridgeSnow;
 varying vec3 terrain,data;
 float hash2(vec2 a){vec3 b=fract(a.xyx*vec3(.1031,.11369,.13787));b+=dot(b,b.yzx+19.19);return fract((b.x+b.y)*b.z);}
 float grain(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),f.x),f.y);}
 void main(){
   vec2 uv=vec2(terrain.x*.71+terrain.z*.91,terrain.y*.85-terrain.z*.29);
   float n=grain(uv*.78), finer=grain(uv*2.4);
   float fractures=smoothstep(.57,.84,grain(vec2(uv.x*2.55,uv.y*.52)+n*1.72));
   float strata=.5+.5*sin(terrain.y*6.6+uv.x*1.74+n*4.4);
   float veins=grain(vec2(uv.x*1.85+1.6*n,uv.y*.75));
   float lighting=clamp(data.y*(.74+.26*n)+.10*finer-.13*fractures,0.,1.);
   vec3 stone=mix(deep,rock,lighting*(.52+.40*strata+.23*(veins-.5)));
   float chimney=smoothstep(.21,.60,data.x+.31*(n-.5)+.24*(finer-.5)-.19*fractures+.17*(veins-.5));
   float feather=smoothstep(.04,.31,data.x)*(.07+.14*n);
   vec3 powder=mix(shadowSnow,ridgeSnow,lighting*(.56+.31*finer));
   vec3 color=mix(stone,powder,clamp(chimney*.88+feather,0.,1.));
   color=mix(color,vec3(.026,.043,.075),.14*smoothstep(.5,2.,data.z));
   gl_FragColor=vec4(color,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`}),u=new Ke(c,l);u.name="Massicci di roccia con nevai nelle gole",e.add(u);let d=new Yt({side:_n,depthWrite:!0,uniforms:{flow:{value:new L(0,0,.86)},night:{value:new Ze("#070e28")},low:{value:new Ze("#273957")},green:{value:new Ze("#105c49")},mint:{value:new Ze("#268565")}},vertexShader:"varying vec3 dome;void main(){dome=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 uniform vec3 flow,night,low,green,mint;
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
   // The edge climbs and falls as the luminous folds travel sideways.
   float u=a-flow.x*.14;
   float fold=sin(u*5.+flow.y)*.048+sin(u*11.+flow.y*2.0)*.018;
   float band=.335+.048*sin(u*3.0+.45)+.019*sin(u*7.0-.65)+fold;
   float off=y-band;
   float cloud=exp(-off*off*118.);
   float pleats=.54+.23*sin(u*43.+2.8*sin(u*8.+flow.y)+off*35.)+.13*sin(u*83.-off*47.+flow.y*2.)+.08*sin(u*17.-flow.y);
   float curtain=smoothstep(-.06,-.010,off)*exp(-max(0.,off)*9.);
   float taper=.49+.27*sin(u*2.+1.1)+.17*sin(u*5.+flow.y);
   float echo=off-.090-.025*sin(u*7.-flow.y);
   float second=smoothstep(-.031,-.001,echo)*exp(-max(0.,echo)*14.);
   color+=green*cloud*(.34+taper*.80)+mint*curtain*pleats*(.32+taper*.81)*flow.z+green*second*.37;
   vec2 s=vec2((a+3.14159265)*65.,y*100.);
   color+=vec3(.28,.39,.61)*starField(s)*smoothstep(.06,.27,y)*(1.-.52*cloud);
   gl_FragColor=vec4(color,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`}),m=new Ke(new sn(110,40,22),d);return m.name="Volta notturna e aurora verde",e.add(m),n.add(e),f=>{let v=f%120/120*gm;d.uniforms.flow.value.set(Math.sin(5*v)*.78+.22*Math.sin(9*v),v*8,.86+.18*Math.sin(v*15))}}function ym(n,{asset:e=v=>v,still:t=!1,portrait:i=!1,opened:s=!1,fixtureUI:r=!1,cinema:o=!1,boutique:a=!1,boutiqueUI:c=!1,sleighTour:l=!1,intro:u=!1,openingShot:d=!1,registerEnabled:m=!1,onMagic:f=()=>{},testSkipDraw:g=!1}={}){let v=t||matchMedia("(prefers-reduced-motion: reduce)").matches,p=!t&&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1),h=new Js,x=new gn(43,1,.1,a?155:85),y=new Ac({alpha:!0,antialias:!p,powerPreference:"high-performance"});y.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.32:1.55)),y.toneMapping=zl,y.toneMappingExposure=1.145,y.shadowMap.enabled=!0,y.shadowMap.type=Il,y.shadowMap.autoUpdate=!1,y.shadowMap.needsUpdate=!0,y.outputColorSpace=Mt,y.domElement.setAttribute("aria-hidden","true"),n.append(y.domElement);let _=a?pm(h,e):kp(h,e),C=Vp(_,e,{standalone:a}),w=Gp(y,x,{quietHorizon:a,sampleBudget:p?0:4,compact:p}),F=a?vm(h):null;a&&mm(C,e);let I=a?zp(C.root):null;h.updateMatrixWorld(!0);let M=!t||r?em(C.glass,{demo:r,christmas:a}):null;M?.refresh();let b=!1,D=!1,W=null;function H(){if(!M||!a||D)return;D=!0;let R=()=>{try{W=Fp(y,h,C.glass,M.group),M.setBrassReflection(W.texture)}catch(G){console.warn("Riflessi del pannello non disponibili",G)}Tt=!0};t?R():typeof requestIdleCallback=="function"?requestIdleCallback(R,{timeout:850}):setTimeout(R,240)}let P=!a||r||c||m,N=null,V=document.getElementById("register-magic");function Y(R){C.boutique&&(b=R,C.boutique.menu(R),M&&(M.group.visible=R))}a&&Y(c);let O=new L(0,1.05,.05),q=new L,oe=new L,J=!1,de=1,Me=1,$=0,K=-.13,ne=K,ie=.17,Te=ie,Re=1,we=1,Fe=6,ue={triangles:0,calls:0},ve=null,z=new WeakMap,ze=document.querySelector("#boardFace"),xe=document.querySelector("#windowGifts"),Le=document.querySelector("#doorKnob"),me=document.querySelector("#stage"),Ge=document.querySelector("#read-envelope"),Pe=document.querySelector("#mailbox");function U(){let R=me?.getBoundingClientRect(),G=R?R.top+R.height*.5:Me*.66;$=J?-Me*.04:Me*.035}let T=C.root.getWorldQuaternion(new Rn).invert(),re=um(_,C.root),he=new L,ge=new L,fe=new L,He=new L,Ee=new L,De=new L,nt=new L,be=new L,Ve=new L,Qe=new L,Q=new L,S=!1,B=!0,k=0,j=null,E=u&&a&&!t&&!v&&!l?0:null,Z=!1,X=document.getElementById("opening"),te=document.getElementById("opening-title"),ce=()=>{let R=(J?Math.max(8.6,6.28*Me/de):7.6)*Re,G=Math.cos(ie),pe=Math.sin(ie),Se=Math.sin(K),Ue=Math.cos(K),$e=(J?-.82:-.46)+Ee.x,lt=(J?.84:.77)+Ee.z,Dt=(J?1.54:1.75)+Ee.y;O.set($e,Dt,lt).applyMatrix4(C.root.matrixWorld),ge.set(Se*G,pe,Ue*G),he.set($e+ge.x*R,Dt+ge.y*R,lt+ge.z*R).applyMatrix4(C.root.matrixWorld),re(S?x.position:null,he,x.position),S=!0,fe.copy(ge).transformDirection(C.root.matrixWorld).negate(),x.up.set(-Se*pe,G,-Ue*pe).transformDirection(C.root.matrixWorld),x.lookAt(He.copy(x.position).add(fe)),x.setViewOffset(de,Me,0,$,de,Me),x.updateMatrixWorld()},Ae=()=>{let R=n.getBoundingClientRect();ve=R,de=Math.max(1,R.width),Me=Math.max(1,R.height);let G=am(de,Me,devicePixelRatio,p);G!==k&&(k=G,y.setPixelRatio(G)),y.setSize(de,Me),w.resize(G/Math.min(devicePixelRatio,de<760?1.32:1.55)),J=de<760||de/Me<.92||i,x.fov=o?J?57:47:J?55:42,x.updateProjectionMatrix(),U(),E!==null?(B=!1,co(E,!0)):B&&(o||a)?(B=!1,a&&d&&!l?(Fe=co(pr,!0),Z=!0):au()):(B=!1,ce())};new ResizeObserver(Ae).observe(n),!t&&me&&new ResizeObserver(()=>{U(),ce()}).observe(me);function je(R,G,pe=30,Se=30){if(!R)return;let Ue=ve||n.getBoundingClientRect(),$e=Ue.left+(G.x*.5+.5)*Ue.width,lt=Ue.top+(.5-G.y*.5)*Ue.height,Dt=Math.round(Math.min(Ue.right-Se,Math.max(Ue.left+pe,$e))),Ce=Math.round(Math.min(Ue.bottom-43,Math.max(Ue.top+43,lt))),ft=z.get(R);(!ft||ft[0]!==Dt||ft[1]!==Ce)&&(z.set(R,[Dt,Ce]),R.style.setProperty("--pin-x",Dt+"px"),R.style.setProperty("--pin-y",Ce+"px"))}let rt=[[-1.31,.85],[1.31,.85],[1.31,-.85],[-1.31,-.85]],vt=[[-1.17,.23],[1.17,.23],[1.17,-.23],[-1.17,-.23]],ht=[[-.28,.205],[.28,.205],[.28,-.205],[-.28,-.205]];Ae();function Gt(R,G,pe,Se,Ue,$e){let lt=new L(0,0,1).transformDirection(R.matrixWorld),Dt=x.position.clone().sub(R.getWorldPosition(new L));if(lt.dot(Dt)<.095)return G&&G.style.visibility!=="hidden"&&(G.style.visibility="hidden"),null;let Ce=pe.map(([Fs,v0])=>(q.set(Fs,v0,Se).applyMatrix4(R.matrixWorld).project(x),[(q.x*.5+.5)*de,(.5-q.y*.5)*Me]));if(!G)return Ce;let[[ft,Ut],[ln,wn],[Yi,Zi],[Ei,tn]]=Ce,vs=ln-Yi,Ad=Ei-Yi,Ed=ft-ln+Yi-Ei,Cd=wn-Zi,Rd=tn-Zi,Pd=Ut-wn+Zi-tn,hu=vs*Rd-Ad*Cd;if(Math.abs(hu)<.002||Math.max(...Ce.map(Fs=>Fs[0]))<0||Math.min(...Ce.map(Fs=>Fs[0]))>de)return G.style.visibility="hidden",Ce;let du=(Ed*Rd-Ad*Pd)/hu,fu=(vs*Pd-Ed*Cd)/hu,f0=ln-ft+du*ln,p0=wn-Ut+du*wn,m0=Ei-ft+fu*Ei,g0=tn-Ut+fu*tn,Id="matrix3d("+[f0/Ue,p0/Ue,0,du/Ue,m0/$e,g0/$e,0,fu/$e,0,0,1,0,ft,Ut,0,1].map(Fs=>Fs.toFixed(7)).join(",")+")";return G.style.transform!==Id&&(G.style.transform=Id),G.style.visibility!=="visible"&&(G.style.visibility="visible"),Ce}let ct=()=>Gt(C.glass,null,rt,.065,440,290),Lt=341,qe=()=>(Lt=Math.imul(Lt,1664525)+1013904223>>>0)/4294967296,Ne=(R,G=.55,pe=0,Se={})=>new It({color:R,roughness:G,metalness:pe,...Se}),We=(R,G=.012,pe,Se)=>Xe(new os(new kn(R.map(Ue=>new L(...Ue))),Math.max(10,R.length*2),G,5,!1),pe,0,0,0,Se),Xe=(R,G,pe=0,Se=0,Ue=0,$e=A)=>{let lt=new Ke(R,G);return lt.position.set(pe,Se,Ue),$e.add(lt),lt},yt=R=>{let G=document.createElement("canvas");G.width=G.height=512,R(G.getContext("2d"));let pe=new jt(G);return pe.colorSpace=Mt,pe.anisotropy=Math.min(8,y.capabilities.getMaxAnisotropy()),pe},Ft=R=>{let G=new _i().load(e(R),()=>{Tt=!0});return G.colorSpace=Mt,G.anisotropy=Math.min(8,y.capabilities.getMaxAnisotropy()),G},Tt=!0,qt=yt(R=>{R.fillStyle="#be2223",R.fillRect(0,0,512,512);let G=R.createLinearGradient(0,0,512,0);G.addColorStop(0,"#2d111a"),G.addColorStop(.045,"#6b151b"),G.addColorStop(.12,"#b02123"),G.addColorStop(.53,"#bf2729"),G.addColorStop(.88,"#b32325"),G.addColorStop(.976,"#6d211e"),G.addColorStop(1,"#35141b"),R.fillStyle=G,R.fillRect(0,0,512,512);for(let pe=0;pe<6500;pe++){let Se=qe()*512,Ue=qe()*512,$e=Math.min(Se,512-Se),lt=$e<55&&qe()>$e/58;R.fillStyle=lt?"#29182099":pe%3?"#3e131032":"#ffd09d30",R.fillRect(Se,Ue,1+qe()*(lt?4:2),1+qe()*2)}for(let pe=0;pe<180;pe++){let Se=qe()*512,Ue=qe()*512;R.strokeStyle=pe%2?"#ffd3a62d":"#50152166",R.lineWidth=.35+qe()*.65,R.beginPath(),R.moveTo(Se,Ue),R.lineTo(Se+qe()*12,Ue+1+qe()*4),R.stroke()}}),Zt=hs(e)("smalto",1,1),Kn=Ne("#fff1e0",.38,.22,{...Zt,map:qt}),wi=Ne("#591821",.55,.29),Us=Ne("#b7282f",.36,.19,Zt),$c=Ne("#29171d",.87,.08,{side:Nt}),Kc=Ne("#f9efce",.48),pa=Ne("#a81d27",.28),jc=Ne("#493126",.9),A=new ut;A.scale.setScalar(.37),A.position.set(a?-4.24:-1.04,.031,a?1.77:1.67),C.root.add(A);let ee=new ut;A.add(ee),h.updateMatrixWorld(!0);let ae=.74,le=.83,se=.68,ye=2.14,Ie=1.1,ke=[[-ae,0],[ae,0],[ae,le],...Array.from({length:31},(R,G)=>{let pe=(G+1)*Math.PI/31;return[ae*Math.cos(pe),le+se*Math.sin(pe)]}),[-ae,0]];function Ye(R=1){let G=new Xt;return ke.forEach(([pe,Se],Ue)=>Ue?G.lineTo(pe*R,Se*R):G.moveTo(pe*R,Se*R)),G.closePath(),G}function ot(R,G,pe=0){let Se=[],Ue=[],$e=[],lt=ke.slice(1,-1);lt.push(ke.at(-1));for(let Ce=0;Ce<lt.length;Ce++){let[ft,Ut]=lt[Ce];if(Se.push(ft*R,Ut+pe,-Ie,ft*R,Ut+pe,Ie),Ue.push(0,Ce/(lt.length-1),1,Ce/(lt.length-1)),Ce){let ln=Ce*2;$e.push(ln-2,ln-1,ln,ln-1,ln+1,ln)}}let Dt=new St;Dt.setAttribute("position",new et(Se,3)),Dt.setAttribute("uv",new et(Ue,2)),Dt.setIndex($e),Dt.computeVertexNormals(),Xe(Dt,G,0,ye,0,ee)}Kn.side=Nt,ot(1,Kn),ot(.97,$c,-.019),Xe(new Pt(1.48,.06,2.2),Us,0,ye-.035,0,ee);let at=Xe(new si(Ye()),wi,0,ye,-Ie,ee);at.rotation.y=Math.PI,wi.side=Nt;for(let R of[-Ie,Ie])We(ke.slice(1).map(([G,pe])=>[G,ye+pe,R]),.027,wi,ee);let tt=Ft("letters.png"),xt=new It({map:tt,transparent:!0,alphaTest:.03,depthWrite:!1,roughness:.65,metalness:0,emissive:"#ffe4b2",emissiveIntensity:.07});for(let R of[-1,1]){let G=Xe(new At(1.44,.89),xt,R*(ae+.005),ye+.525,.12,ee);G.rotation.y=R*Math.PI/2,G.name=R===1?"Scritta lato destro":"Scritta lato sinistro"}let st=new ut;st.position.set(0,ye-.013,Ie+.015),ee.add(st),st.rotation.x=s?Math.PI*.5:.035;let $t=new cn(Ye(),{depth:.026,bevelEnabled:!0,bevelThickness:.009,bevelSize:.014,bevelSegments:1,curveSegments:2}),kt=Xe($t,Us,0,0,0,st);kt.userData.command="mailbox",We(ke.map(([R,G])=>[R,G,.032]),.014,wi,st);for(let R of[-.49,.49]){let G=Xe(new Vt(.045,.045,.18,12),wi,R,ye-.035,Ie+.025,ee);G.rotation.z=Math.PI/2}let wt=yt(R=>{R.fillStyle="#f8edd0",R.fillRect(0,0,512,512),R.fillStyle="#b42225";for(let G=-1;G<10;G++){let pe=G*100;R.beginPath(),R.moveTo(0,pe),R.lineTo(512,pe+100),R.lineTo(512,pe+150),R.lineTo(0,pe+50),R.closePath(),R.fill()}for(let G=0;G<8e3;G++)R.fillStyle=G%2?"#5c261e27":"#ffce9127",R.fillRect(qe()*512,qe()*512,1+qe()*2,1+qe()*2)});Xe(new Vt(.159,.153,2.15,44),Ne("#fff3da",.44,.14,{...Zt,map:wt}),0,1.08,-.13),Xe(new Vt(.165,.173,.115,32),Us,0,2.12,-.13),Xe(new Vt(.82,.847,.047,48),Us,0,.085,-.14).scale.set(1,1,1.12);let fn=Xe(new ri(.098,.021,8,24),Us,0,ye+le+se+.094,-.12,ee),Et=[],Bn=[];for(let R=0;R<=31;R++){let G=R/31;for(let[pe,Se]of[[0,Et],[Math.PI,Bn]])Se.push([.092*Math.sin(G*3.1)+.018*Math.cos(G*34+pe),ye+le+se+.108-.087*G+.019*Math.sin(G*34+pe),-.12+.51*G])}We(Et,.016,pa,ee),We(Bn,.016,Kc,ee);let ms=yt(R=>{R.fillStyle="#b31c22",R.fillRect(0,0,512,512),R.strokeStyle="#fff0d3",R.lineWidth=44;for(let G=-2;G<9;G++)R.beginPath(),R.moveTo(0,G*115),R.lineTo(512,G*115+235),R.stroke();for(let G=0;G<3500;G++)R.fillStyle=G%2?"#361d1d25":"#ffdbb935",R.fillRect(qe()*512,qe()*512,1+qe()*3,1+qe()*2)}),Un=Ne("#fff1dc",.36,.2,{...Zt,map:ms,side:Nt}),jn=new ut;jn.position.set(-ae-.027,ye+.3,-.87),jn.rotation.y=-Math.PI/2,ee.add(jn);let gt=new Xt;gt.moveTo(-.088,0),gt.lineTo(.089,0),gt.lineTo(.089,1.38),gt.quadraticCurveTo(.089,1.44,.175,1.44),gt.lineTo(.34,1.44),gt.quadraticCurveTo(.41,1.44,.41,1.52),gt.lineTo(.41,1.68),gt.quadraticCurveTo(.404,1.75,.34,1.75),gt.lineTo(-.015,1.75),gt.quadraticCurveTo(-.09,1.75,-.09,1.67),gt.closePath();let bn=new si(gt,16),Sn=bn.getAttribute("position"),yn=bn.getAttribute("uv");for(let R=0;R<Sn.count;R++)yn.setXY(R,(Sn.getX(R)+.09)/.5,Sn.getY(R)/1.75);Xe(bn,Un,0,0,0,jn);let Ht=new Rt,ma=[],fi=new xi(new ii(.045,.28,4),Ne("#355340",.9),106);A.add(fi);for(let R=0;R<106;R++){let G=qe()*Math.PI*2,pe=Math.sqrt(qe())*.64;Ht.position.set(Math.cos(G)*pe,.12+qe()*.17,-.03+Math.sin(G)*pe),Ht.rotation.set(.65+qe()*1.7,G,-.2-qe()*1.1),Ht.scale.setScalar(.6+qe()*.61),Ht.updateMatrix(),fi.setMatrixAt(R,Ht.matrix),fi.setColorAt(R,new Ze().setHSL(.27+qe()*.1,.23+qe()*.28,.2+qe()*.21))}let oo=new ut;oo.position.set(-.34,.265,.32),oo.rotation.set(.75,0,.43),A.add(oo),Xe(new sn(.19,12,10),Ne("#453127",.95),0,0,0,oo).scale.y=1.6;let Qc=new xi(new sn(.074,7,5),Ne("#6a5041",.84),45);oo.add(Qc);for(let R=0;R<45;R++){let G=R*2.399,pe=R/44,Se=Math.sin((pe*.94+.04)*Math.PI)*.17;Ht.position.set(Math.cos(G)*Se,(pe-.46)*.51,Math.sin(G)*Se),Ht.rotation.set(.62,G,G),Ht.scale.set(.73+qe()*.3,.47,.95+qe()*.4),Ht.updateMatrix(),Qc.setMatrixAt(R,Ht.matrix),Qc.setColorAt(R,new Ze(R%6===0?"#dfdbcd":"#825944"))}for(let[R,G,pe]of[[-.36,.52,.38],[-.12,.62,.48],[.34,.29,.12]])We([[R*.52,.14,pe*.53],[R*.87,G*.7,pe*.72],[R,G,pe]],.012,jc,A),Xe(new sn(.095,17,11),pa,R,G,pe);let Zm=yt(R=>{R.fillStyle="#c2cdc7",R.fillRect(0,0,512,512);for(let G=0;G<4e3;G++){let pe=qe()*512,Se=qe()*512;R.fillStyle=G%3?"#fbf8dc6c":"#566d7855",R.fillRect(pe,Se,1+qe()*4,1+qe()*4)}});Xe(new sn(1,34,11),Ne("#aebfcb",.97,0,{map:Zm}),0,-.043,-.16).scale.set(.87,.111,.93);let Jm=yt(R=>{let G=R.createRadialGradient(256,256,2,256,256,251);G.addColorStop(0,"rgba(9,17,21,.75)"),G.addColorStop(.5,"rgba(11,17,20,.43)"),G.addColorStop(1,"rgba(11,17,20,0)"),R.fillStyle=G,R.fillRect(0,0,512,512)}),$m=Xe(new At(3,2.8),new zn({map:Jm,transparent:!0,depthWrite:!1}),.25,-.081,.12);$m.rotation.x=-Math.PI/2;let Km=new Jo("#a8c6ed","#63505b",.92);h.add(Km);let Tn=new as("#ffcc95",2.73);Tn.position.set(-5.4,5.7,3.13).applyMatrix4(C.root.matrixWorld),Tn.target.position.set(.13,.96,1.48).applyMatrix4(C.root.matrixWorld),h.add(Tn,Tn.target),Tn.castShadow=!0,Tn.shadow.mapSize.set(innerWidth<760?1024:1536,innerWidth<760?1024:1536),Tn.shadow.camera.left=-5.3,Tn.shadow.camera.right=5.3,Tn.shadow.camera.top=5,Tn.shadow.camera.bottom=-4.4,Tn.shadow.camera.far=16,Tn.shadow.normalBias=.013,Tn.shadow.bias=-15e-5,Tn.shadow.radius=2.8,Tn.shadow.intensity=.84,C.root.traverse(R=>{R.isMesh&&R.material.isMeshStandardMaterial&&!R.material.transparent&&(R.receiveShadow=!0,R.parent===C.root&&!R.userData.noShadow&&(R.castShadow=!0))}),A.traverse(R=>{R.isMesh&&R.material.transparent!==!0&&(R.castShadow=!0,R.receiveShadow=!0)});let rd=new as("#9fc5ff",.82);rd.position.set(4.4,5.5,-2.1).applyMatrix4(C.root.matrixWorld),h.add(rd);let ga=new ai("#ffad65",0,3.2,1.8);ga.position.set(0,ye+.59,Ie+.15),ee.add(ga);let _t=new ut,jm=Ne("#f3d9aa",.86),Qm=Ne("#8d292b",.62);ee.add(_t),Xe(new Pt(.82,.55,.033),jm,0,0,0,_t);let od=Ne("#af905f",.8);We([[-.4,.26,.022],[0,-.1,.026],[.4,.26,.022]],.009,od,_t),We([[-.4,-.26,.021],[-.013,.028,.022],[.4,-.26,.021]],.007,od,_t),Xe(new sn(.072,12,8),Qm,0,-.08,.026,_t).scale.z=.28;let e0=yt(R=>{R.fillStyle="#efe2be",R.fillRect(0,0,512,512),R.strokeStyle="#993628",R.lineWidth=7,R.strokeRect(22,18,468,464),R.fillStyle="#72392e",R.textAlign="center",R.font="italic 65px Georgia",R.fillText("Polo Nord",255,268),R.font="42px Georgia",R.fillText("\u2726",254,155)}),t0=Xe(new At(.76,.49),new It({map:e0,roughness:.79}),0,0,-.021,_t);t0.rotation.y=Math.PI,_t.visible=!1;let n0=[..._t.children],va=new ut;_t.add(va);let ad=Ft("cartolina-fronte-42.webp"),i0=Ne("#fff5df",.83,0,{map:ad,emissive:"#ffedcd",emissiveMap:ad,emissiveIntensity:.13}),ao=Ne("#d7ba88",.84);Xe(new Pt(.83*1198/1313,.83,.018),[ao,ao,ao,ao,i0,ao],0,0,.006,va);function ya(R){va.visible=R;for(let G of n0)G.visible=!R}ya(!1);let an=new ut;ee.add(an),an.position.set(-.31,ye+.145,Ie+.68),an.scale.setScalar(.001);let s0=[Ne("#902b36",.78),Ne("#3b6558",.8),Ne("#9f6b3b",.73)],lo=Ne("#edb962",.43,.2),ld=[];for(let R=0;R<3;R++){let G=new ut;an.add(G);let pe=.43-R*.08,Se=.28-R*.045,Ue=.43-R*.09;G.position.set(R*.13,R===0?0:R===1?.203:.414,-.056*R),G.rotation.y=(R-1)*.26,Xe(new Pt(pe,Se,Ue),s0[R],0,0,0,G),Xe(new Pt(pe+.007,.032,.069),lo,0,Se*.5+.003,0,G),Xe(new Pt(.061,.032,Ue+.007),lo,0,Se*.5+.004,0,G),Xe(new Pt(.062,Se+.014,.008),lo,0,0,Ue*.5+.003,G),Xe(new Pt(.009,Se+.014,.069),lo,-pe*.5-.004,0,0,G);for(let $e of[-1,1])We([[0,Se*.5+.027,0],[$e*.07,Se*.5+.079,-.014],[$e*.11,Se*.5+.063,.007],[0,Se*.5+.024,.01]],.012,lo,G);G.visible=!1,ld.push(G)}let eM=Xe(new Pt(.53,.37,.45),new zn({visible:!1,transparent:!0}),.005,.06,.008,an),xa=0,_a=new St,cd=[],eu={value:0};for(let R=0;R<94;R++)cd.push((qe()-.5)*12,qe()*7-1,(qe()-.5)*7);_a.setAttribute("position",new et(cd,3));let ud=new qr({color:"#fff5dd",size:.04,opacity:.61,transparent:!0,depthWrite:!1}),tu=new Float32Array(_a.attributes.position.count);for(let R=0;R<tu.length;R++)tu[R]=R;_a.setAttribute("flakeIndex",new Kt(tu,1)),ud.onBeforeCompile=R=>{R.uniforms.snowTime=eu,R.vertexShader=`uniform float snowTime; attribute float flakeIndex;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   float f=flakeIndex, speed=.23+mod(f,8.)*.035;
   transformed.y=6.4-mod(6.4-position.y+snowTime*speed,7.3);
   transformed.x=mod(position.x+6.+.07*snowTime+.20*sin(snowTime*.75+f),12.)-6.;`)};let hd=new Bo(_a,ud);hd.frustumCulled=!1,t||h.add(hd);let Ai=s?Math.PI*.5:.035,gs=0,Wn=0,Ma=0,pn=null,en=null,tM=0,ba=NaN,nu=0,iu=R=>R*R*(3-2*R),Sa=null;function co(R,G=!1){let pe=R>=pr?ca(de/Me,J):rm(R,de/Me,J),Se=pe.eye.clone().sub(pe.target),Ue=Math.atan2(Se.x,Se.z),$e=su(pe.target.x,pe.target.y,pe.target.z,Ue,Math.atan2(Se.y,Math.hypot(Se.x,Se.z)),Se.length());return G&&(S=!1),ne=K=$e.yaw,Te=ie=$e.pitch,we=Re=$e.zoom,De.copy($e.pan),Ee.copy($e.pan),ce(),-pe.focusAt.applyMatrix4(C.root.matrixWorld).applyMatrix4(x.matrixWorldInverse).z}function Ta(R=!1){E!==null&&(E=null,R||(Fe=co(pr),Z=!0),X&&(X.hidden=!0,X.dataset.active="false"),te&&(te.dataset.visible="false"),Tt=!0)}E!==null&&X&&(X.hidden=!1,X.dataset.active="true",document.getElementById("skip-opening")?.addEventListener("click",()=>Ta()),window.addEventListener("keydown",R=>{R.key==="Escape"&&E!==null&&(R.preventDefault(),Ta())}));function su(R,G,pe,Se,Ue,$e){return{yaw:Se,pitch:Ue,zoom:$e/(J?Math.max(8.6,6.28*Me/de):7.6),pan:new L(R-(J?-.82:-.46),G-(J?1.54:1.75),pe-(J?.84:.77))}}function ru(R,G){let pe=(Se,Ue)=>Ue+Math.atan2(Math.sin(Se-Ue),Math.cos(Se-Ue));ne=pe(R.yaw,K),Te=pe(R.pitch,ie),we=R.zoom,De.copy(R.pan),Z=!1,j={from:{yaw:K,pitch:ie,zoom:Re,pan:Ee.clone()},time:0,duration:G}}function r0(R="guide"){Sa={yaw:ne,pitch:Te,zoom:we,pan:De.clone()};let G=om(A,C.root,{kind:R,floor:ye,front:Ie,boutique:a,mobile:J,aspect:de/Me});ru(su(G.target.x,G.target.y,G.target.z,G.yaw,G.pitch,G.distance),1.1)}function dd(){if(!Sa)return;let R=Sa;if(Sa=null,o||a){if(!P)return;N===null&&Y(!0),lu();return}ru(R,1.1)}function o0(R,G){if(pn)return pn.promise;if(en)return Promise.resolve();ya(R==="guide"),r0(R),R==="guide"&&(_t.position.set(-.04,ye+.127,Ie-.52),_t.rotation.set(-1.28,.022,-.055),_t.scale.setScalar(.96),_t.visible=!0);let pe,Se=new Promise(Ue=>pe=Ue);return pn={kind:R,elapsed:0,promise:Se,resolve:pe,signal:G,launched:!1},n.dataset.sequence="opening",y.shadowMap.needsUpdate=!0,Ai=Math.PI*.5,gs=.86,Se}function fd(R){_t.visible=!0;let G=iu(R);_t.position.set(-.03-.075*G,ye+.018+.09*Math.sin(Math.PI*G)+.31*(1-G),Ie-.53+1.01*G),_t.rotation.set(-Math.PI*.5+.76*(1-G),.07*G,-.1*G),_t.scale.setScalar(.94)}function a0(R){if(!pn)return;let G=pn;G.elapsed+=R;let pe=v?.1:G.kind==="guide"&&a?1.1:.78,Se=v?.13:.88,Ue=v?.06:.1;if(G.elapsed<pe){n.dataset.sequence="opening";return}if(G.launched||(G.launched=!0,G.signal?.()),G.kind==="guide"){pn=null,en="guide",n.dataset.sequence="waiting",G.resolve();return}if(G.elapsed<pe+Se){if(n.dataset.sequence="delivery",G.kind!=="gift"||xa<1)fd(Math.max(0,(G.elapsed-pe)/Se));else{let $e=iu((G.elapsed-pe)/Se);an.position.set(-.24,ye+.151+.095*Math.sin(Math.PI*$e),Ie-.39+.97*$e)}return}n.dataset.sequence="arrived",G.kind==="gift"&&xa>0?an.position.set(-.24,ye+.151,Ie+.58):fd(1),G.elapsed>=pe+Se+Ue&&(pn=null,en=G.kind,n.dataset.sequence="waiting",G.resolve())}function ou(R){j=null,ne+=R}function l0(){if(I&&l){let lt=Op(J),Dt=J?Math.max(lt.distance,8.2*Me/de):lt.distance;return{yaw:lt.yaw,pitch:lt.pitch,zoom:Dt/(J?Math.max(8.6,6.28*Me/de):7.6),pan:new L(lt.target[0]-(J?-.82:-.46),lt.target[1]-(J?1.54:1.75),lt.target[2]-(J?.84:.77))}}if(a&&!o){let lt=J?Math.max(8.6,6.28*Me/de):7.6,Dt=J?Math.max(14.2,7.77*Me/de+2.1):13.18;return{yaw:J?-.22:-.39,pitch:.16,zoom:Dt/lt,pan:new L((J?-.72:.1)-(J?-.82:-.46),(J?3.12:2.86)-(J?1.54:1.75),-.82-(J?.84:.77))}}if(!o)return{yaw:-.13,pitch:.17,zoom:1,pan:new L};let[R,G,pe]=J?[-3.13,1.41,4.94]:[-4.12,1.38,4.02],[Se,Ue,$e]=J?[-.5,1.69,1.54]:[-.32,1.7,1.52];return{yaw:Math.atan2(R-Se,pe-$e),pitch:Math.atan2(G-Ue,Math.hypot(R-Se,pe-$e)),zoom:Math.hypot(R-Se,G-Ue,pe-$e)/(J?Math.max(8.6,6.28*Me/de):7.6),pan:new L(Se-(J?-.82:-.46),Ue-(J?1.54:1.75),$e-(J?.84:.77))}}function au(){Ta(!0),Z=!1;let R=l0();j=null,S=!1,ne=K=R.yaw,Te=ie=R.pitch,we=Re=R.zoom,De.copy(R.pan),Ee.copy(R.pan),ce()}function lu(R=null){let[G,pe,Se]=[R?.x??(a?-2.35:-2.23),1.55,.91],Ue=R?.yaw??(a?-.36:.06);ru(su(G,pe,Se,Ue,R?.pitch??(a?.18:.14),R?.radius??(J?a?Math.max(5.36,2.4*Me/de+.96):4.95:a?4:3.6)),.95)}function wa(R,G){if(!Number.isFinite(R)||!Number.isFinite(G))return;j=null;let pe=2*Math.tan(x.fov*Math.PI/360)*x.position.distanceTo(O)/Me;nt.setFromMatrixColumn(x.matrixWorld,0),be.setFromMatrixColumn(x.matrixWorld,1),Ve.copy(nt).multiplyScalar(-R*pe).addScaledVector(be,G*pe),Qe.copy(x.position).add(Ve),re(x.position,Qe,Q),De.add(Ve.subVectors(Q,x.position).applyQuaternion(T))}let xr=new nr,pd=new _e,md=[];A.traverse(R=>{R.isMesh&&R!==kt&&R.parent!==_t&&R.parent!==an&&R.material?.transparent!==!0&&md.push(R)});let c0=_.children.filter(R=>R.isMesh&&R.material?.transparent!==!0);function Aa(R){for(let G=R;G;G=G.parent)if(!G.visible)return!1;return!0}let gd=tm(x,{town:_,shop:C.root,mailbox:A,envelope:_t,parcels:an,ui:M,isVisible:Aa,nestedShop:a}),cu=new L(0,0,1.07).applyMatrix4(C.root.matrixWorld),vd="negozio",Ea=[];_t.traverse(R=>{R.isMesh&&Ea.push(R)}),an.traverse(R=>{R.isMesh&&Ea.push(R)});function Ca(R,G){let pe=ve||n.getBoundingClientRect();pd.set((R-pe.left)/pe.width*2-1,-((G-pe.top)/pe.height)*2+1),h.updateMatrixWorld(!0),xr.setFromCamera(pd,x),xr.far=x.far;let Se=M?.group.visible?M.hits():[];C.boutique&&P&&!en&&!pn&&Se.push(C.boutique.panelHit),en?(Se.push(...Ea.filter(Aa)),en==="gift"&&Se.push(kt)):pn||Se.push(kt);let Ue=xr.intersectObjects(Se,!1),$e=Ue.find(Dt=>Aa(Dt.object));if(!$e)return null;xr.far=$e.distance-.007;let lt=xr.intersectObjects([...md,...c0],!1).some(Dt=>Aa(Dt.object));return xr.far=x.far,lt?null:en&&(Ea.includes($e.object)||en==="gift"&&$e.object===kt)?"read-envelope":$e.object.userData.command||null}let Ns=document.querySelector("#santa-cue"),Xn=new L,yd=new L(1/0,0,0),xd=new Rn,_d=-1/0,Md="",bd=0,Sd=0,Ra=!1;function u0(R){if(!Ns)return;if(E!==null){Bi(Ns,!1);return}let G=Ns.dataset.anchor||"",pe=[G,b,!!pn,en,!!Wn].join("/");if(pe===Md&&de===bd&&Me===Sd&&(R-_d<120||yd.distanceToSquared(x.position)<1e-4&&xd.angleTo(x.quaternion)<.001))return;_d=R,Md=pe,yd.copy(x.position),xd.copy(x.quaternion),bd=de,Sd=Me;let Se;(G==="mailbox"||G==="register")&&!pn&&!en&&!Wn?(st.localToWorld(Xn.set(0,.64,.04)),Se="mailbox"):G==="delivery"&&en&&((_t.visible?_t:an).getWorldPosition(Xn),Se="read-envelope",en==="gift"&&!_t.visible&&st.localToWorld(Xn.set(0,.64,.04)));let Ue=!1;if(Se?Ra=im(x.position.distanceTo(Xn),Ra,J):Ra=!1,Se&&Ra){let $e=ve||n.getBoundingClientRect();Xn.project(x);let lt=$e.left+(Xn.x*.5+.5)*$e.width,Dt=$e.top+(.5-Xn.y*.5)*$e.height;Ue=Math.abs(Xn.x)<.985&&Math.abs(Xn.y)<.96&&Xn.z>-1&&Xn.z<1&&Ca(lt,Dt)===Se,Ue&&(Xn.y-=14*2/$e.height,je(Ns,Xn,Math.min(96,de*.48),Math.min(96,de*.48)))}Ue&&Ns.dataset.position!=="anchored"&&(Ns.dataset.position="anchored"),Bi(Ns,Ue,v,f)}if(me&&!t){let R=new Map,G=!1,pe=0,Se=0,Ue=0,$e=null,lt=null;me.addEventListener("click",Ce=>{if(!Ce.isTrusted||!lt)return;let ft=lt;if(lt=null,Math.hypot(Ce.clientX-ft.x,Ce.clientY-ft.y)>12)return;Ce.preventDefault(),Ce.stopImmediatePropagation();let Ut=ve||n.getBoundingClientRect();gd.cue(ft.action,(ft.x-Ut.left)/Ut.width*2-1,-((ft.y-Ut.top)/Ut.height)*2+1,performance.now()),ft.action==="mailbox"||ft.action==="read-envelope"?document.getElementById(ft.action)?.click():ft.action==="boutique-panel"?(Y(!b),b&&lu()):M?.fire(ft.action)},!0),me.style.touchAction="none",me.addEventListener("touchmove",Ce=>{Ce.cancelable&&Ce.preventDefault()},{passive:!1}),me.addEventListener("contextmenu",Ce=>{Ce.button===2&&Ce.pointerType!=="touch"&&Ce.preventDefault()}),me.addEventListener("pointerdown",Ce=>{if(E!==null||(Z=!1,Ce.button<0||Ce.button>2||R.size>=2))return;let ft=Ce.shiftKey||Ce.button===1||Ce.button===2;if((Ce.pointerType==="touch"||Ce.button>0)&&Ce.preventDefault(),me.setPointerCapture?.(Ce.pointerId),R.set(Ce.pointerId,{x:Ce.clientX,y:Ce.clientY,x0:Ce.clientX,y0:Ce.clientY,pan:ft}),R.size===1)lt=null,G=!1,pe=0,$e=ft?null:Ca(Ce.clientX,Ce.clientY),M?.press($e);else if(R.size===2){G=!0,$e=null,M?.press(null);let Ut=Array.from(R.values());pe=Math.hypot(Ut[0].x-Ut[1].x,Ut[0].y-Ut[1].y),Se=(Ut[0].x+Ut[1].x)*.5,Ue=(Ut[0].y+Ut[1].y)*.5;for(let ln of R.keys())me.setPointerCapture?.(ln)}me.classList.add("orbit-grab")}),me.addEventListener("pointermove",Ce=>{let ft=R.get(Ce.pointerId);if(!ft)return;let Ut=Ce.clientX-ft.x,ln=Ce.clientY-ft.y;if(ft.x=Ce.clientX,ft.y=Ce.clientY,R.size>1){let wn=Array.from(R.values()),Yi=Math.hypot(wn[0].x-wn[1].x,wn[0].y-wn[1].y),Zi=(wn[0].x+wn[1].x)*.5,Ei=(wn[0].y+wn[1].y)*.5;pe>12&&Yi>12&&(wa(Zi-Se,Ei-Ue),we=uo(we*pe/Yi,.29,2.38)),Se=Zi,Ue=Ei,pe=Yi;return}!G&&Math.hypot(ft.x-ft.x0,ft.y-ft.y0)>7&&(G=!0,M?.press(null),me.setPointerCapture?.(Ce.pointerId)),G&&(j=null,ft.pan||Ce.shiftKey?wa(Ut,ln):(ou(-Ut*.0086),Te+=ln*.006))});let Dt=Ce=>{let ft=R.delete(Ce.pointerId);if(M?.press(null),ft&&$e&&!G&&!R.size&&Ce.type==="pointerup"){let Ut=Ca(Ce.clientX,Ce.clientY);Ut&&Ut===$e&&(lt={action:Ut,x:Ce.clientX,y:Ce.clientY})}R.size||($e=null,me.classList.remove("orbit-grab"))};me.addEventListener("pointerup",Dt),me.addEventListener("pointercancel",Dt),me.addEventListener("lostpointercapture",Dt),me.addEventListener("wheel",Ce=>{Ce.preventDefault(),E===null&&(Z=!1,j=null,we=uo(we*Math.exp(Ce.deltaY*.0012),.29,2.38))},{passive:!1}),me.tabIndex=0,me.addEventListener("keydown",Ce=>{E===null&&((Ce.key.startsWith("Arrow")||Ce.key==="+"||Ce.key==="-")&&(Z=!1),Ce.shiftKey&&Ce.key.startsWith("Arrow")?(wa(Ce.key==="ArrowLeft"?36:Ce.key==="ArrowRight"?-36:0,Ce.key==="ArrowUp"?36:Ce.key==="ArrowDown"?-36:0),Ce.preventDefault()):Ce.key.startsWith("Arrow")?(Ce.key==="ArrowUp"||Ce.key==="ArrowDown"?Te+=Ce.key==="ArrowUp"?-.16:.16:ou(Ce.key==="ArrowLeft"?-.2:.2),Ce.preventDefault()):Ce.key==="+"||Ce.key==="-"?(we=uo(we*(Ce.key==="+"?.82:1.22),.29,2.38),Ce.preventDefault()):Ce.key==="Home"&&au())})}function uo(R,G,pe){return Math.max(G,Math.min(pe,R))}let uu=new L;function Td(R){return R.project(x),[(R.x*.5+.5)*de,(.5-R.y*.5)*Me]}function h0(){return ke.filter((R,G)=>G<ke.length-1).map(([R,G])=>(uu.set(R,G,.032).applyMatrix4(st.matrixWorld).project(x),[(uu.x*.5+.5)*de,(.5-uu.y*.5)*Me]))}function nM(R){R.set(-.12,2.95,.06).applyMatrix4(A.matrixWorld).project(x)}function wd(){if(!en||((_t.visible?_t:an).getWorldPosition(q),q.project(x),q.z>1||q.z<-1))return null;let G=ve||n.getBoundingClientRect();return[G.left+(q.x*.5+.5)*G.width,G.top+(.5-q.y*.5)*G.height]}let d0=R=>{let G=Math.min(.1,(R-Ma)/1e3||.016);if(document.hidden)return;if(E!==null){E=Math.min(pr,E+G),Ma=R;let tn=co(E);if(te){let vs=String(E>1.02&&E<4.62);te.dataset.visible!==vs&&(te.dataset.visible=vs)}Fe+=(tn-Fe)*Math.min(1,G*4.4),C.animate?.(R),F?.(R/1e3),eu.value+=G,ue=w.draw(h,Fe,.9,cu,R/1e3)??ue,E===pr&&Ta();return}let pe=N!==null||j||pn||Wn>0||Math.abs(st.rotation.x-Ai)>.025||Math.abs(Te-ie)+Math.abs(ne-K)+Math.abs(we-Re)>.001||Ee.distanceToSquared(De)>1e-6;if(!Tt&&R-Ma<(pe&&!v?14:31))return;Ma=R,st.rotation.x+=(Ai-st.rotation.x)*Math.min(1,G*(v?18:9)),jn.rotation.z=-uo(st.rotation.x/(Math.PI*.5),0,1)*1.43,(!Number.isFinite(ba)||Math.abs(ba-st.rotation.x)>.035&&R-nu>102&&Math.abs(Ai-st.rotation.x)<.035||Math.abs(ba-st.rotation.x)>.17&&R-nu>112)&&(y.shadowMap.needsUpdate=!0,C.boutique?.lighting.invalidateFlap(),ba=st.rotation.x,nu=R);let Se=!!j,Ue=v?1:1-Math.exp(-G*9),$e=K,lt=ie,Dt=Re,Ce=Ee;if(j){let tn=j;tn.time+=G;let vs=v?1:Math.min(1,tn.time/tn.duration);Ue=Wh(vs),$e=tn.from.yaw,lt=tn.from.pitch,Dt=tn.from.zoom,Ce=tn.from.pan,vs===1&&(j=null)}let ft=ci.lerp($e,ne,Ue),Ut=ci.lerp(lt,Te,Ue),ln=ci.lerp(Dt,we,Ue),wn=Se||Ee.distanceToSquared(De)>1e-8;wn&&Ee.lerpVectors(Ce,De,Ue),(wn||Math.abs(ft-K)+Math.abs(Ut-ie)+Math.abs(ln-Re)>1e-4)&&(K=ft,ie=Ut,Re=ln,ce()),a0(G),en&&(_t.visible?_t.getWorldPosition(q):an.getWorldPosition(q),q.project(x),je(Ge,q,70,70)),N!==null&&(N+=G,V&&C.boutique&&(C.boutique.panelHit.getWorldPosition(q),q.project(x),q.y+=.13,je(V,q,70,70),N>.32&&N<2.38&&Bi(V,!0,v,f,1.6)),N>=.67&&!b&&Y(!0),M&&b&&M.group.scale.setScalar(.971+.029*Wh((N-.67)/.88)),N>2.42&&(Bi(V,!1,v),N=null,M&&M.group.scale.setScalar(1))),M&&(M.refresh(),M.tick(G));let Yi=st.rotation.x>1.3&&xa>0&&(pn?.kind==="gift"&&pn.launched||en==="gift")?1:0,Zi=an.scale.x+(Yi-an.scale.x)*Math.min(1,G*7);if(an.visible=Zi>.012,an.scale.setScalar(Math.max(.001,Zi)),gs>0?(gs=Math.max(0,gs-G*.72),ga.intensity=8*gs):ga.intensity=st.rotation.x>1.3?.13:0,Wn>0&&!pn&&!en){Wn+=G*.78;let tn=iu(Math.min(1,Wn));_t.visible=Wn<1,_t.position.set(-.1+.12*tn,ye+.018+Math.sin(tn*Math.PI)*.16,Ie+.49-1*tn),_t.rotation.set(-Math.PI*.5+.7*tn,0,-.1*(1-tn)),_t.scale.setScalar(.94),Wn>=1&&(Wn=0,Ai=.035,dd())}u0(R),v||(eu.value+=G);let Ei=Z?{kind:"cassetta",distance:-A.localToWorld(q.set(0,ye+.64,.44)).applyMatrix4(x.matrixWorldInverse).z}:gd.get(R,Re,pn?.kind||en||(Wn?"letter":null));vd=Ei.kind,Fe+=(Ei.distance-Fe)*Math.min(1,G*(v?18:3.75)),v||(C.animate?.(R),F?.(R/1e3)),ue=w.draw(h,Fe,.87,cu,v?0:R/1e3)??{calls:y.info.render.calls,triangles:y.info.render.triangles},Tt=!1,M?.group.visible&&(!p||!pe)&&H()};return E!==null&&(Fe=co(0,!0)),g||y.setAnimationLoop(d0),{...t?{freezeFrame(){y.setAnimationLoop(null)},frameRegisterForTest(R=null){lu(R),R&&(K=ne,ie=Te,Re=we,Ee.copy(De),S=!1,ce(),h.updateMatrixWorld(!0))},brassForTest(R){M?.brassIntensityForTest(R),w.draw(h,Fe,.87,cu,0)},setLanternTest({shadows:R=!0,lights:G=!0,decor:pe=!0}={}){let Se=C.boutique?.lighting;if(Se){for(let Ue of Se.lanterns)Ue.userData.intensity??=Ue.intensity,Ue.intensity=G?Ue.userData.intensity:0,Ue.shadow.intensity=R?.93:0;for(let Ue of Se.accents)Ue.userData.intensity??=Ue.intensity,Ue.intensity=pe?Ue.userData.intensity:0;Tt=!0}}}:{},...r?{hitForPx:Ca,pressForTest(R){M?.press(R)},facePointsForTest(R){let G=M?.hits().find($e=>$e.userData.command===R&&!$e.material.transparent);if(!G)return[];G.geometry.computeBoundingBox();let pe=G.geometry.boundingBox,Se=(pe.max.x-pe.min.x)*.37,Ue=(pe.max.y-pe.min.y)*.28;return[[0,0],[-Se,-Ue],[-Se,Ue],[Se,-Ue],[Se,Ue]].map(([$e,lt])=>Td(G.localToWorld(new L($e,lt,pe.max.z))))},pointForTest(R){let G=M?.hits().find(pe=>pe.userData.command===R);return G?Td(G.getWorldPosition(new L)):null},zForTest(R){return M?.hits().find(G=>G.userData.command===R)?.parent.position.z}}:{},unlockRegister(){P||(P=!0,v?(Y(!0),f()):N=0,Tt=!0)},toggleEmpty(){!pn&&!en&&!Wn&&(_t.visible=!1,Ai=Ai>1?.035:Math.PI*.5,y.shadowMap.needsUpdate=!0,Tt=!0)},setGifts(R){xa=R,ld.forEach((G,pe)=>G.visible=pe<Math.min(R,3))},invite:o0,rotate:ou,reset(){au()},panBy:wa,zoomBy(R){we=uo(we*R,.29,2.38)},deliveryAnchor:wd,read(){en=null,_t.visible=!1,ya(!1),n.dataset.sequence="idle"},send(){ya(!1),Ai=Math.PI*.5,Wn=.001,gs=1},ping(){gs=.82},open(){Ai=Math.PI*.5,gs=.8},close(){!Wn&&!pn&&!en&&(Ai=.035,y.shadowMap.needsUpdate=!0,dd())},stats(){return{...ue,focus:Fe,focused:vd,stage:n.dataset.sequence||"idle",yaw:K,pitch:ie,eye:x.position.toArray(),shopEye:C.root.worldToLocal(x.position.clone()).toArray(),zoom:Re,pan:Ee.toArray(),mailbox:{scale:A.scale.x,at:A.position.toArray()},flag:jn.rotation.z,flap:st.rotation.x,letter:_t.visible?_t.position.toArray():null,deliveryAnchor:wd(),guide:va.visible,cinema:o,boutique:a,shopMenu:b,townBuildings:_.userData.focusVolumes.length,shadowSize:Tn.shadow.mapSize.x,tray:an.visible?an.position.toArray():null,board:ct(),flapShape:h0(),ui:M?.state(),reindeer:I?.userData.reindeer??0,lanterns:C.boutique?.lighting.lanterns.length??0,decorLights:C.boutique?.lighting.accents.length??0,aligned:A.getWorldQuaternion(new Rn).angleTo(C.root.getWorldQuaternion(new Rn))}}}}var Yh=new Map,ds,_m,xm=-1/0;function L_(){try{ds??=new(window.AudioContext||window.webkitAudioContext),ds.state==="suspended"&&ds.resume().catch(()=>{}),_m??=fetch("audio/magia.m4a").then(n=>{if(!n.ok)throw Error("audio");return n.arrayBuffer()}).then(n=>ds.decodeAudioData(n)).catch(()=>null)}catch{}}function zc(){if(!Oc)return;let n=performance.now();if(!(n-xm<1e3)){if(xm=n,!ds||ds.state!=="running"){hi("magia");return}_m?.then(e=>{if(!Oc||!e)return;let t=ds.createBufferSource(),i=ds.createGain();t.buffer=e,i.gain.value=.68,t.connect(i).connect(ds.destination),t.start()})}}var D_={magia:.58,sportello:.63,busta:.62,lettera:.69,nastro:.61,strappo0:.65,strappo1:.65,strappo2:.65,campana:.53,vento:.46},Oc=!1,U_=0;function kc(n){if(Oc=n,n)L_(),hi("vento");else for(let e of Yh.values())for(let t of e)t.pause(),t.currentTime=0}function hi(n){if(Oc){n==="strappo"&&(n="strappo"+U_++%3);try{let e=Yh.get(n);e||(e=[],Yh.set(n,e));let t=e.find(i=>i.paused||i.ended);if(!t){if(e.length>1)return;t=new Audio("audio/"+n+".m4a"),t.preload="auto",t.loop=n==="vento",t.volume=D_[n]??.55,e.push(t)}t.currentTime=0,t.play().catch(()=>{})}catch{}}}var to=(n,e,t)=>Math.max(e,Math.min(n,t)),Zh=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[c,l]=t[r];a>e!=l>e&&n<(c-o)*(e-a)/(l-a)+o&&(i=!i)}return i};function N_(n,e){let t=[["#e9c769","#f8e3a9","#c59b49"],["#f5eacb","#bc201c","#426b4c"],["#9b3b40","#d09186","#572632"]][e%3];if(n.fillStyle=t[0],n.fillRect(0,0,420,540),e%3===0)for(let o=-3;o<420;o+=21)n.fillStyle=t[1],n.fillRect(o,0,9,540),n.fillStyle="#ffedb9a2",n.fillRect(o+10,0,2,540),n.fillStyle="#ad772d50",n.fillRect(o+16,0,2,540);let i=e%3===1?97:45;for(let o=20;o<540;o+=i)for(let a=16;a<420;a+=i*1.03){let c=a+o%3*8,l=o;if(n.save(),n.translate(c,l),e%3===1)n.rotate(Math.sin(a*o)*.86),n.fillStyle=t[1],n.beginPath(),n.arc(-13,15,12,0,7),n.arc(17,11,11,0,7),n.fill(),n.strokeStyle=t[2],n.lineWidth=2.7,n.beginPath(),n.moveTo(-13,7),n.quadraticCurveTo(-7,-8,11,-22),n.quadraticCurveTo(20,-12,17,5),n.stroke(),n.fillStyle="#ff6761",n.beginPath(),n.arc(-16,10,3.8,0,7),n.arc(14,7,3.3,0,7),n.fill();else if(e%3===2)n.strokeStyle=t[1],n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-21,-15,-15,-22,0,-3),n.bezierCurveTo(13,-22,20,-16,0,0),n.lineTo(7,13),n.moveTo(0,0),n.lineTo(-8,11),n.stroke();else{n.strokeStyle="#ffebae87",n.lineWidth=1.5,n.beginPath();for(let u=0;u<5;u++){let d=u*2.513,m=Math.sin(d)*4.7,f=Math.cos(d)*4.7;u?n.lineTo(m,f):n.moveTo(m,f)}n.closePath(),n.stroke()}n.restore()}let s=7123;for(let o=0;o<10300;o++){s=Math.imul(s,1664525)+1013904223>>>0;let a=s%420,c=(s>>>14)%540;n.fillStyle=o%2?"#ffffff30":"#48292839",n.fillRect(a,c,o%3===0?2:1,o%3===0?2:1)}let r=n.createRadialGradient(174,151,35,211,228,330);r.addColorStop(0,"#fff4d014"),r.addColorStop(1,"#481b1f3a"),n.fillStyle=r,n.fillRect(0,0,420,540)}var Vc=(n,e)=>{n.beginPath();for(let t=0;t<e.length;t++){let[i,s]=e[t];t?n.lineTo(i*420,s*540):n.moveTo(i*420,s*540)}n.closePath()},F_=n=>1-(1-n)**3,Gc=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),Ls=(n,e,t)=>n+(e-n)*t;function B_(n){let[e,t,i]=n%3===2?["#172748","#414e71","#121b2c"]:["#771e25","#d9504c","#5e191f"],s="M211 -20 Q219 103 210 253 Q215 400 213 550",r="M-12 272 Q157 269 219 258 T440 263",o="M211 259C183 232 159 203 174 200C197 190 205 232 211 259C239 208 266 195 278 209C283 230 254 248 214 259M208 267C201 301 161 331 156 370M215 263Q247 294 255 354";return'<svg viewBox="0 0 420 540" preserveAspectRatio="none" style="overflow:visible" aria-hidden="true"><defs><linearGradient id="silk'+n+'"><stop stop-color="'+e+'"/><stop offset=".45" stop-color="'+t+'"/><stop offset="1" stop-color="'+i+'"/></linearGradient></defs><g data-bound><path d="'+s+r+o+'" fill="none" stroke="#351c2b85" stroke-width="14" stroke-linecap="round"/><path d="'+s+r+o+'" fill="none" stroke="url(#silk'+n+')" stroke-width="9" stroke-linecap="round"/><circle fill="'+t+'" cx="211" cy="260" r="7"/></g><path data-loose d="" fill="none" stroke="url(#silk'+n+')" stroke-width="11" stroke-linecap="round" style="filter:drop-shadow(0 3px 1px #351c2b75)"/></svg>'}function Jh(n,e,t){let i=[],s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[Math.max(0,r-1)],c=n[Math.min(r+1,n.length-1)],l=c[0]-a[0],u=(c[1]-a[1])*540/420,d=Math.hypot(l,u)||1,m=-u/d,f=l/d*420/540,g=.79+.17*Math.sin(r*2.85+e*.53)+.14*Math.sin(r*5.61+e*1.72),v=Math.min(1,.27+r*.32,.28+(n.length-1-r)*.37),p=t*g*v;i.push([o[0]+m*p,o[1]+f*p]),s.unshift([o[0]-m*p*(.91+.22*Math.sin(r*4.22+e)),o[1]-f*p*(.91+.22*Math.sin(r*4.22+e))])}return[...i,...s]}function O_(n,e,t){let i=Math.max(2,Math.ceil(Gc(n,e)/.028));return Array.from({length:i+1},(s,r)=>{let o=r/i,a=Math.sin(Math.PI*o)*.014;return[Ls(n[0],e[0],o)+Math.sin(r*2.31+t)*a,Ls(n[1],e[1],o)+Math.sin(r*1.47+t)*a]})}function Mm({host:n,gift:e,pack:t,reveal:i,onChange:s,onSound:r,onOpen:o}){let a=document.createElement("div");a.className="unbox-paper",a.innerHTML='<div class="paper-face"><div id="reveal" class="underwrap"></div><canvas class="wrap-canvas" width="420" height="540" aria-label="Carta del regalo da strappare"></canvas><div class="fiber"></div><div class="silk">'+B_(t)+'</div></div><div class="scrap-field" aria-hidden="true"></div>';let c=a.querySelector("#reveal");i!=null&&c.replaceChildren(i),i instanceof HTMLImageElement&&(a.style.aspectRatio=String(to(i.naturalWidth/i.naturalHeight,.72,1.35)),c.classList.add("underwrap-photo")),n.replaceChildren(a);let l=a.querySelector("canvas"),u=l.getContext("2d"),d=a.querySelector(".silk"),m=a.querySelector(".scrap-field"),f=d.querySelector("[data-bound]"),g=d.querySelector("[data-loose]");l.style.filter="none";let v=document.createElement("canvas"),p=174;v.width=420+p*2,v.height=540+p*2,v.setAttribute("aria-hidden","true"),Object.assign(v.style,{pointerEvents:"none",position:"absolute",width:v.width/420*100+"%",height:v.height/540*100+"%",left:-p/420*100+"%",top:-p/540*100+"%",zIndex:3}),l.parentElement.append(v);let h=v.getContext("2d"),x=document.createElement("canvas");x.width=420,x.height=540,N_(x.getContext("2d"),Math.max(0,t-1));let y=x.toDataURL("image/webp",.78);e.scraps??=[];let _=matchMedia("(prefers-reduced-motion: reduce)").matches,C=null,w=e.scraps.length,F=0,I=0;function M(K){K.length<3||(Vc(u,K),u.globalCompositeOperation="destination-out",u.fill(),u.globalCompositeOperation="source-over")}function b(K=null){if(u.clearRect(0,0,420,540),!e.opened){u.drawImage(x,0,0),u.strokeStyle="#ffefd0",u.lineWidth=4.5;for(let ne of e.scraps)Vc(u,ne),u.stroke();K&&(Vc(u,K),u.stroke());for(let ne of e.scraps)M(ne);K&&M(K)}}function D(){let K=0;for(let ne=0;ne<20;ne++)for(let ie=0;ie<15;ie++)e.scraps.some(Te=>Zh((ie+.5)/15,(ne+.5)/20,Te))&&K++;return K/300}function W(){let K=D();!e.opened&&K>.9&&(e.opened=!0,b(),o()),a.dataset.phase=e.opened?"done":e.ribbon?"paper":"ribbon",a.dataset.progress=String(e.opened?1:K),c.setAttribute("aria-hidden",String(!e.opened&&K===0)),s(e.opened?100:Math.round(K*100),e.opened,e.ribbon)}function H(K,ne,ie,Te=!0){if(K.length<3)return;m.childElementCount>15&&m.firstElementChild.remove();let Re=document.createElement("i"),we=K.reduce((me,Ge)=>me+Ge[0],0)/K.length,Fe=K.reduce((me,Ge)=>me+Ge[1],0)/K.length,ue=(ie?.[0]??we)>.53?1:(ie?.[0]??we)<.47?-1:ne%2?1:-1;Re.style.clipPath="polygon("+K.map(([me,Ge])=>(me*100).toFixed(3)+"% "+(Ge*100).toFixed(3)+"%").join(",")+")",Object.assign(Re.style,{backgroundImage:"url("+y+")",filter:"drop-shadow(1px 3px 2px #331e1c85)",animation:"none",transformOrigin:we*100+"% "+Fe*100+"%"});let ve=(ue>0?1.13:-.13)-we,z=to(.24+ne%6*.2,0,1.12)-Fe,ze=(23+ne%4*19)*ue,xe=ie?"translate("+(ie[0]-we)*55+"%,"+(ie[1]-Fe)*55+"%) rotate("+ze*.44+"deg) scale(.92)":"translate(0,0)",Le="translate("+ve*100+"%,"+z*100+"%) rotate("+ze+"deg) scale(.72,.58)";Re.style.transform=Le,m.append(Re),!_&&Te&&Re.animate([{transform:xe,opacity:.95},{transform:Le,opacity:.93}],{duration:432+ne%3*54,easing:"cubic-bezier(.16,.71,.29,1)",fill:"forwards"})}function P(){h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,v.width,v.height)}function N(K,ne){if(P(),!ne||ne.length<3||!K?.moved)return;let ie=K.start,Te=K.last,Re=ne.reduce((Pe,U)=>Pe+U[0],0)/ne.length*420,we=ne.reduce((Pe,U)=>Pe+U[1],0)/ne.length*540,Fe=(Te[0]-ie[0])*420,ue=(Te[1]-ie[1])*540,ve=Math.hypot(Fe,ue)||1,z=Math.atan2(ue,Fe),ze=Math.min(1,ve/170),xe=18+52*ze,Le=Fe/ve*(xe+ve*.2),me=ue/ve*(xe+ve*.2)-11;h.save(),h.translate(p+Re+Le,p+we+me),h.rotate(z),h.scale(-(.42+.24*ze),.88+.1*ze),h.rotate(-z),h.translate(-Re,-we),Vc(h,ne),h.shadowColor="#36241491",h.shadowBlur=15,h.shadowOffsetX=4,h.shadowOffsetY=9;let Ge=h.createLinearGradient(Re-55,we-65,Re+58,we+78);Ge.addColorStop(0,"#c8ac75"),Ge.addColorStop(.21,"#eee0bc"),Ge.addColorStop(.6,"#fffae7"),Ge.addColorStop(.86,"#e3cf9f"),Ge.addColorStop(1,"#c1a676"),h.fillStyle=Ge,h.fill(),h.shadowBlur=0,h.shadowColor="transparent",h.strokeStyle="#fff6d8",h.lineWidth=2,h.stroke(),h.clip(),h.globalAlpha=.13,h.drawImage(x,0,0),h.globalAlpha=.13,h.strokeStyle="#9f8c65",h.lineWidth=1;for(let Pe=-1;Pe<30;Pe++){let U=Pe*19;h.beginPath(),h.moveTo(0,U),h.quadraticCurveTo(Re*.74,U-10,420,U+9),h.stroke()}h.restore()}function V(K){let ne=l.getBoundingClientRect();return[to((K.clientX-ne.left)/ne.width,-.26,1.26),to((K.clientY-ne.top)/ne.height,-.22,1.22)]}function Y(K){return K[0]>=-.035&&K[0]<=1.035&&K[1]>=-.035&&K[1]<=1.035&&!e.scraps.some(ne=>Zh(K[0],K[1],ne))}function O(K=1,ne=[-.14,1.14]){let ie=1-K,Te=Ls(ne[0]*420,-63,K),Re=Ls(ne[1]*540,576,K),we=Ls(210,5,K),Fe=Ls(260,545,K);f.style.opacity=String(Math.max(0,1-K*2.6)),g.style.opacity=String(.84+.16*ie),g.setAttribute("d","M"+(we+21*ie)+" "+(Fe-123*ie)+" Q"+(we+(Te-we)*.39+58*ie)+" "+(Fe+(Re-Fe)*.28)+" "+Te+" "+Re)}function q(K){if(e.ribbon||e.opened)return;if(e.ribbon=!0,r("nastro"),W(),_){O();return}let ne=performance.now();function ie(Te){let Re=to((Te-ne)/520,0,1);O(F_(Re),K),Re<1&&a.isConnected&&(I=requestAnimationFrame(ie))}cancelAnimationFrame(I),I=requestAnimationFrame(ie)}function oe(){F||(F=requestAnimationFrame(()=>{if(F=0,!C||!e.ribbon||!C.moved)return;let K=Jh(C.points,w,C.width);b(K),N(C,K)}))}function J(K){if(e.opened||C||K.button>0)return;let ne=V(K);!e.ribbon&&Math.abs(ne[0]-.51)>.15&&Math.abs(ne[1]-.49)>.12||(K.preventDefault(),C={id:K.pointerId,start:ne,last:ne,points:[ne],moved:!1,elapsed:0,width:.104+Math.sin(w*2.42)*.024,hasPaper:e.ribbon&&Y(ne)},a.setPointerCapture?.(K.pointerId))}function de(K){let ne=C;if(!ne||K.pointerId!==ne.id)return;let ie=V(K),Te=Gc(ne.start,ie);if(!e.ribbon){ne.last=ie,ne.moved=Te>.035,ne.moved&&O(to(Te*1.65,0,.62),ie),Te>.22&&(q(ie),C=null);return}if(!ne.hasPaper){if(!Y(ie))return;ne.hasPaper=!0,ne.start=ne.last=ie,ne.points=[ie];return}if(Te<.048&&!ne.moved)return;let Re=Gc(ne.last,ie);if(Re<.018)return;ne.moved||(ne.moved=!0,r("strappo"));let we=Math.ceil(Re/.034);for(let Fe=1;Fe<=we;Fe++)ne.points.push([Ls(ne.last[0],ie[0],Fe/we),Ls(ne.last[1],ie[1],Fe/we)]);ne.points.length>145&&(ne.points=ne.points.filter((Fe,ue)=>ue%2===0)),ne.last=ie,oe()}function Me(K,ne){K.length<5||(e.scraps.push(K),H(K,w++,ne),b(),W())}function $(K){let ne=C;if(!(!ne||K.pointerId!==ne.id)){if(C=null,cancelAnimationFrame(F),F=0,P(),!e.ribbon){ne.moved&&Gc(ne.start,ne.last)>.11?q(ne.last):(f.style.opacity="1",g.setAttribute("d",""));return}ne.moved?Me(Jh(ne.points,w,ne.width),ne.last):b()}}return a.addEventListener("pointerdown",J),a.addEventListener("pointermove",de),a.addEventListener("pointerup",$),a.addEventListener("pointercancel",$),a.addEventListener("lostpointercapture",$),e.ribbon&&O(),e.scraps.slice(-12).forEach((K,ne)=>H(K,Math.max(0,w-12)+ne,null,!1)),b(),W(),{step(){if(e.opened)return;if(!e.ribbon){q([.51,.49]);return}let K=.075,ne=-1;for(let Te=0;Te<20;Te++){let Re=.025+Te*.05,we=0;for(let Fe=.025;Fe<1;Fe+=.05)e.scraps.some(ue=>Zh(Fe,Re,ue))||we++;we>ne&&(ne=we,K=Re)}let ie=O_([-.15,K],[1.14,K+Math.sin(w)*.023],w);r("strappo"),Me(Jh(ie,w,.137),[1.05,K])}}}function bm({guideRead:n,selected:e,name:t,score:i,sent:s,gifts:r,opened:o,christmas:a,actionsOpen:c}){if(!n)return{anchor:"mailbox",button:"start",scene:"Viola e Roby, toccate la cassetta: c\u2019\xE8 una cartolina per voi!",short:"Gira la mia cartolina"};if(!e)return{anchor:"register",button:null,scene:"Viola e Roby, ora scegliete il vostro nome per continuare.",short:"Scegli Viola o Roby"};let l=(d,m)=>({anchor:d?"register":"",button:d,scene:d?"Viola e Roby, continuate la vostra avventura di Natale!":"",short:m}),u=d=>d+(d===1?" azione":" azioni");return i>=3&&!s?l("letter","\xC8 ora di scrivere la tua letterina!"):r>o?a?l("gifts","Scegli un pacco da scartare!"):c&&i<10?l("actions","Pacchi il 25 dicembre. Un\u2019altra azione?"):l("gifts","I pacchi si aprono il 25 dicembre"):c?i<3?l("actions","Letterina: ancora "+u(3-i)):i<5?l("actions","Primo pacco: ancora "+u(5-i)):l(i<10?"actions":null,i<10?"Ogni gentilezza fa arrivare un pacco":"Dieci gentilezze! Buon Natale, "+t+"!"):l(null,r?"Buon Natale, "+t+"!":"Le buone azioni sono finite. Buon Natale!")}function Sm(n,e=!1){let t=new URL(n);return t.searchParams.delete("regia"),t.searchParams.delete("slitta"),t.searchParams.set("bottega","1"),t.searchParams.set("intro","1"),e&&t.searchParams.set("prova","1"),t.hash="",t.href}function $h({boutique:n,demo:e,sleighTour:t,cinema:i,requested:s,reduced:r,seen:o}){return!n||t||i||s==="0"||r?!1:s==="1"||!e&&!o}var ha=n=>n.postcardRevision===1;function Tm(n,e=!0,t=ha(n)){return e&&!t?"postcard":"empty"}var wm=n=>{n.postcardRevision=1,n.guideRead=!0};var Am=()=>'<div class="postcard-space"><div class="postcard-turn" data-face="back" data-arrival="true"><div class="postcard-front" aria-hidden="true"><img src="cartolina-fronte-42.webp" alt="Illustrazione originale della cartolina di Babbo Natale"></div><div class="postcard-back"><div class="postcard-hand"><p>Cari Viola e Roby,</p><p>Ogni vostra buona azione accende una luce al Polo Nord. Ditelo a un grande: la segner\xE0 per voi.</p><p>A tre azioni, imbucate la letterina. Alla quinta arriva il primo pacco, poi uno per azione fino alla decima. Si aprono il 25 dicembre!</p><p class="postcard-sign">Con affetto, Babbo Natale</p></div><div class="postcard-route"><img src="francobollo-polo-nord.svg" alt="Francobollo delle Poste del Polo Nord con un abete nella neve"><span class="postmark" aria-hidden="true">POLO NORD<br>25 XII</span><p>A Viola<br>e Roby</p><i></i><i></i><i></i></div></div></div></div><div class="postcard-tools"><button id="turn-postcard" class="quiet" type="button" aria-pressed="false" disabled>\u21BB &nbsp; Mostra il fronte</button></div>';function Em(n,e=!1){let t=n.querySelector(".postcard-turn"),i=n.querySelector("#turn-postcard");if(!t||!i)return;let s=t.querySelector(".postcard-front"),r=t.querySelector(".postcard-back");function o(){t.dataset.arrival="false",i.disabled=!1}e?o():(t.addEventListener("animationend",o,{once:!0}),setTimeout(o,1360)),i.addEventListener("click",()=>{let a=t.dataset.face!=="front";t.dataset.face=a?"front":"back",s.setAttribute("aria-hidden",String(!a)),r.setAttribute("aria-hidden",String(a)),i.setAttribute("aria-pressed",String(a)),i.textContent=a?"\u21BB  Mostra il messaggio":"\u21BB  Mostra il fronte"})}var mr=["Finire i compiti prima di andare a danza aerea","Non alzare la mano quando i miei compagnetti dimenticano qualcosa","Fare i miei esercizi","Aiutare mamma a sparecchiare la tavola","Sistemare la casa ogni giorno","Terminare il quadretto a punto croce durante le vacanze di Natale","Pulire i giochi del giardino visto che c\u2019\xE8 una bella giornata","Annaffiare le piante di casa","Aiutare mio fratello quando \xE8 in difficolt\xE0","Completare i regali di Natale per la mia famiglia"],fs=mr.length,Hc="propositi-2026",Kh=(n,e)=>Math.min(fs,(n.previousActionCredit?.[e]??0)+n.actionIds.filter(t=>n.kids[e].done.includes(t)).length);function Cm(n,e){if(n.actionRevision===Hc)return n;let t=Array.isArray(n.archivedActions)?n.archivedActions:[],i=n.actions.map((r,o)=>({label:r,id:n.actionIds[o]})),s=Math.max(-1,...[...i,...t].map(r=>Number.isSafeInteger(r?.id)?r.id:-1),...e.flatMap(r=>n.kids[r].done.filter(Number.isSafeInteger)));return n.previousActionCredit=Object.fromEntries(e.map(r=>[r,Kh(n,r)])),n.archivedActions=[...t,...i],n.actions=[...mr],n.actionIds=mr.map((r,o)=>s+o+1),n.actionRevision=Hc,n}var Je=n=>document.querySelector(n),Ti=["Viola","Roby"],z_="Europe/Rome",Qh=new URLSearchParams(location.search),rn=Je("#modal"),Jc=Je("#body"),ps=Qh.get("prova")==="1",Lm=!1,dn=!0,Dm=dn&&Qh.get("slitta")==="1",Um=ps?"posta-della-vigilia-prova-v2":"posta-della-vigilia-v1",Nm=ps?sessionStorage:localStorage,k_=()=>({version:1,actionRevision:Hc,seen:!1,guideRead:!1,who:Ti[0],actions:[...mr],actionIds:mr.map((n,e)=>e),pin:null,sound:!0,kids:Object.fromEntries(Ti.map(n=>[n,{done:[],earned:0,letter:"",sent:!1,gifts:{}}]))});function V_(n){let e=new Set,t=Array.isArray(n.actionIds)?n.actionIds:[],i=n.actions.flatMap((c,l)=>{let u=Number.isSafeInteger(t[l])&&t[l]>=0?t[l]:l;return typeof c!="string"||!c.trim()||e.has(u)?[]:(e.add(u),[{label:c,id:u,order:l}])}),s=c=>Ti.reduce((l,u)=>l+Number(n.kids[u]?.done?.includes(c)??!1),0),r=Math.max(-1,...i.map(c=>c.id),...Array.isArray(n.archivedActions)?n.archivedActions.map(c=>Number.isSafeInteger(c?.id)?c.id:-1):[]),o=[...i].sort((c,l)=>s(l.id)-s(c.id)||c.order-l.order),a=o.slice(0,fs).sort((c,l)=>c.order-l.order);o.length>fs&&(n.archivedActions=[...Array.isArray(n.archivedActions)?n.archivedActions:[],...o.slice(fs).map(({id:c,label:l})=>({id:c,label:l}))]);for(let c=a.length;c<fs;c++)a.push({label:mr[c],id:r+c+1});return n.actions=a.map(c=>c.label),n.actionIds=a.map(c=>c.id),n}var Oe=k_(),ro=!1,Ds=null,Oi=!1,ki=!1,zi=!1,jh="",Dn=null,Ln=0,Rm,Xc=!0;try{let n=Nm.getItem(Um);if(n){let e=JSON.parse(n);e.version===1&&e.kids&&Array.isArray(e.actions)&&Ti.includes(e.who)&&(Oe=Cm(V_(e),Ti),Oe.guideRead??=Oe.seen,ki=ps&&!!e.demoDay)}}catch{Xc=!1}var Fm=()=>{let n=new Intl.DateTimeFormat("it-IT",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:z_}).formatToParts(new Date);return["year","month","day"].map(e=>n.find(t=>t.type===e).value).join("-")},gr=()=>ps||Ds!==null,Bm="2026-12-25",qc=()=>gr()?ki:Fm()>=Bm,no=()=>gr()||Fm()<=Bm;function Vi(n){let e=Je("#toast");e.textContent=n,e.classList.add("shown"),clearTimeout(Rm),Rm=setTimeout(()=>e.classList.remove("shown"),3100)}function di(){if(Ds)return!0;try{return ps&&(Oe.demoDay=ki),Nm.setItem(Um,JSON.stringify(Oe)),Xc=!0,!0}catch{return Xc=!1,Vi("Questo browser non riesce a salvare i progressi."),!1}}var Gi=(n=Oe.who)=>Oe.kids[n],Hn=(n=Oe.who)=>Kh(Oe,n),Hi=(n=Oe.who)=>Math.max(0,Hn(n)-4),so=n=>String(n??"").replace(/[<>&"']/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[e]),G_=n=>'<p class="kicker">'+n+"</p>";function Om(){let n=Oe.who,e=Hi(),t=Gi();return bm({guideRead:dn?Xi:Oe.guideRead,selected:Oe.seen,name:n,score:Hn(),sent:t.sent,gifts:e,opened:Array.from({length:e},(i,s)=>t.gifts[s+1]?.opened).filter(Boolean).length,christmas:qc(),actionsOpen:no()})}var zm=!1;try{zm=sessionStorage.getItem("vigilia-intro-33")==="seen"}catch{}var km={boutique:dn,demo:ps,sleighTour:Dm,cinema:Lm,requested:Qh.get("intro"),seen:zm},ed=$h({...km,reduced:!1}),io=null,Xi=dn&&ha(Oe)&&!ed,Wc=!1;function vr(){let n=Je("#santa-cue");if(!n)return;let e=Om(),t=rn.open||zi?"":io?"delivery":e.anchor,i=t?io==="package"?"Tocca il pacco sullo sportello.":io==="postcard"?"Viola e Roby, toccate la cartolina sullo sportello.":io?"Tocca la busta per aprirla.":e.scene:"",s=n.querySelector("span"),r=s.textContent;n.dataset.anchor!==t&&(n.dataset.anchor=t),i||Bi(n,!1),document.body.classList.contains("no-webgl")&&n.dataset.anchor!=="delivery"&&Bi(n,!1),i&&r!==i&&(s.textContent=i,r&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(s.getAnimations?.().forEach(o=>o.cancel()),s.animate?.([{opacity:.32,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],{duration:270,easing:"cubic-bezier(.22,.7,.21,1)"})))}function $n(){document.body.classList.toggle("post-seen",Oe.seen),document.body.classList.toggle("first-post-opened",!dn||Xi),Je("#boardFace").inert=dn&&!Xi;let n=Oe.who,e=Hn(),t=Hi();Je("#profiles").hidden=!dn&&!Oe.seen,Ti.forEach(s=>Je("#"+s).setAttribute("aria-pressed",String(Oe.seen&&s===n))),Je("#score").textContent=Oe.seen?e:"\u2013",Je("#count").textContent=Oe.seen?t:"\u2013",Je("#stars").textContent="\u2605".repeat(Math.min(5,e))+"\u2606".repeat(Math.max(0,5-e));let i=Om();Je("#next").textContent=i.short,Je("#boardFace").dataset.santaNext=i.button??"",Je("#letter").textContent=Gi().sent?"Lettera spedita":"La mia letterina",Dn?.setGifts(t),Je("#sound").setAttribute("aria-pressed",String(Oe.sound)),Je("#sound").setAttribute("aria-label",(Oe.sound?"Disattiva":"Attiva")+" suono"),ro&&Z_(),vr()}function Wi(n,e,t){jh=n,Ln++,rn.dataset.view=n,Jc.innerHTML=G_(n==="adult"?"Area riservata \xB7 Ufficio dei grandi":"Ufficio postale \xB7 Polo Nord")+'<h2 id="modal-title">'+e+"</h2>"+t,rn.open||rn.showModal(),rn.scrollTop=0,rn.scrollLeft=0,vr()}function on(n,e){Je(n).addEventListener("click",e)}on("#close",()=>rn.close());rn.addEventListener("close",()=>{jh==="postcard"&&dn&&!Xi&&ha(Oe)&&(Xi=!0,$n(),Dn?.unlockRegister(),Dn||(Bi(Je("#flat-register-magic"),!0,matchMedia("(prefers-reduced-motion: reduce)").matches,zc,1.35),document.body.classList.add("first-register-reveal"))),jh="",delete rn.dataset.view,Ln++,Oi=!1,Dn?.close(),document.body.classList.remove("flap-open","flap-opening"),vr()});window.addEventListener("pagehide",()=>Oi=!1);var fa=(n=0)=>{n&&hi("campana")};on("#sound",()=>{Oe.sound=!Oe.sound,kc(Oe.sound),di(),$n(),Oe.sound&&hi("campana")});Oe.sound&&document.addEventListener("pointerup",function n(e){e.target.closest("#sound")||(document.removeEventListener("pointerup",n),Oe.sound&&kc(!0))},{passive:!0});function Vm(){ha(Oe)||(wm(Oe),di());let e=Am()+'<div class="form-row santa-choose"><button id="beginV" class="cta">Sono Viola</button><button id="beginR" class="cta">Sono Roby</button></div>'+'<details class="settings"><summary>Le 10 buone azioni</summary><ol class="actions-list">'+Oe.actions.map(t=>"<li>"+so(t)+"</li>").join("")+"</ol></details>";$n(),Wi("postcard","Una cartolina da Babbo Natale",e),Em(Jc,matchMedia("(prefers-reduced-motion: reduce)").matches);for(let[t,i]of[["#beginV","Viola"],["#beginR","Roby"]])on(t,()=>{Oe.seen=!0,Oe.who=i,di(),$n(),rn.close(),fa(1)})}var qi=null;function yr(n,e="letter"){if(zi||qi||rn.open||dn&&!Xi&&e!=="guide")return;Wc=!1,zi=!0,vr();let t=Je("#delivery"),i=Je("#stage"),s=Je("#read-envelope");hi("sportello");let r=()=>new Promise(o=>{let a=matchMedia("(prefers-reduced-motion: reduce)").matches;t.classList.remove("flying","waiting","gift","postcard"),t.offsetWidth,t.classList.toggle("gift",e==="gift"),t.classList.toggle("postcard",e==="guide"),i.classList.add("arrival"),document.body.classList.add("flap-opening"),setTimeout(()=>{document.body.classList.add("flap-open"),e!=="guide"&&hi("busta")},a?68:415),e!=="guide"&&t.classList.add("flying"),setTimeout(()=>{t.classList.remove("flying"),t.classList.add("waiting"),i.classList.remove("arrival"),o()},a?272:e==="guide"?850:1480)});(Dn?.invite(e,()=>{e!=="guide"&&hi("busta")})??r()).then(()=>{zi=!1,qi=n,io=e==="gift"&&Hi()>0?"package":e==="guide"?"postcard":"envelope";let o=e==="gift"?"Guarda i pacchi":e==="guide"?"Gira la cartolina di Babbo Natale":"Apri la busta";s.setAttribute("aria-label",o),s.querySelector("span").textContent=o,s.hidden=!1,vr()}).catch(()=>{zi=!1,vr()})}function Gm(n){let e=qi,t=Je("#read-envelope").getBoundingClientRect(),i=Dn?.deliveryAnchor();if(qi=null,io=null,vr(),Je("#read-envelope").hidden=!0,Je("#delivery").classList.remove("waiting","flying","gift","postcard"),Dn?.read(),n&&e){hi("lettera");let s=(i?.[0]??t.left+t.width*.5)-window.innerWidth*.5,r=(i?.[1]??t.top+t.height*.5)-window.innerHeight*.5;rn.style.setProperty("--letter-dx",s+"px"),rn.style.setProperty("--letter-dy",r+"px"),e()}else Dn?.close(),document.body.classList.remove("flap-open","flap-opening")}on("#read-envelope",()=>Gm(!0));document.addEventListener("keydown",n=>{n.key==="Escape"&&qi&&Gm(!1)});on("#start",()=>yr(Vm,"guide"));for(let n of Ti)on("#"+n,()=>{Oe.who=n,Oe.seen=!0,di(),$n(),fa()});var td=n=>()=>{if(!Oe.seen){Vi("Scegli Viola o Roby sul pannello.");return}n()},Hm=n=>Oe.previousActionCredit?.[n]?'<p class="adult-note">Nel totale ci sono anche '+Oe.previousActionCredit[n]+" azioni della lista precedente.</p>":"";function nd(){let n=Oe.who;Wi("actions","Le buone azioni di "+n,'<p class="status">'+Hn()+" su 10 confermate.</p>"+Hm(n)+'<p class="santa-whisper"><b>Babbo Natale:</b> scegli una gentilezza dalla lista. Quando l\u2019hai fatta, raccontala a un grande: la segner\xE0 lui o lei.</p><ul class="actions-list">'+Oe.actions.map((e,t)=>"<li>"+(Gi().done.includes(Oe.actionIds[t])?"\u2605":"\u2606")+" &nbsp; "+so(e)+"</li>").join("")+"</ul>")}on("#actions",td(()=>yr(nd)));function id(){let n=Oe.who,e=Gi();if(Hn()<3&&!e.sent){Wi("locked","La cassetta \xE8 ancora chiusa","<p>Fai brillare <b>3 buone azioni</b> per poter imbucare la tua letterina. Ne hai "+Hn()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),on("#todolist",nd);return}if(e.sent){Wi("letter","\xC8 partita per il Polo Nord",'<p class="status">\u2726 &nbsp; Lettera di '+n+' imbucata.</p><p style="white-space:pre-wrap">'+so(e.letter)+'</p><p class="script">Con affetto, '+n+'</p><p class="adult-note">La letterina resta qui nel gioco, non viene inviata online.</p>');return}Wi("letter","Caro Babbo Natale\u2026",'<form id="compose"><label for="message">Che cosa vorresti trovare sotto l\u2019albero, '+n+'?</label><textarea id="message" maxlength="1600" required placeholder="Quest\u2019anno per Natale mi piacerebbe\u2026">'+so(e.letter)+'</textarea><p class="script">Con affetto, '+n+'</p><button class="cta" type="submit">\u2709 &nbsp; Imbuca la letterina</button></form>'),Je("#message").addEventListener("input",t=>{e.letter=t.target.value,di()}),Je("#compose").onsubmit=t=>{t.preventDefault();let i=Je("#message").value.trim();if(!i){Je("#message").focus();return}if(Hn(n)<3){id();return}e.letter=i,e.sent=!0,di(),rn.close(),Dn?.send(),hi("busta"),Vi("La letterina di "+n+" \xE8 stata imbucata!"),$n()}}on("#letter",td(()=>yr(id)));function Yc(){let n=Oe.who,e=Hi();Wi("presents","I pacchi di "+n,e?"<p>"+(qc()?"\xC8 Natale! Puoi togliere il nastro e strappare la carta di ciascun pacco.":"La cassetta li custodisce fino al 25 dicembre. Niente sbirciatine!")+'</p><div class="presents">'+Array.from({length:e},(t,i)=>'<button class="giftcard" data-pack="'+(i+1)+'"><span class="tinygift" aria-hidden="true">\u2726</span><strong>Pacco '+(i+1)+"</strong><small>"+(Gi().gifts[i+1]?.opened?"Scartato":qc()?"Da scartare":"Sigillato \xB7 25 dic")+"</small></button>").join("")+"</div>":"<p>Il primo pacco arriva alla <b>quinta buona azione</b>. Per ora ne hai "+Hn()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),e?Jc.querySelectorAll("[data-pack]").forEach(t=>t.onclick=()=>q_(n,+t.dataset.pack)):on("#todolist",nd)}on("#gifts",td(()=>yr(Yc,"gift")));on("#mailbox",()=>{if(!(zi||qi||rn.open)){if(Tm(Oe,dn,Xi)==="postcard"||!dn&&!Oe.guideRead){yr(Vm,"guide");return}if(!dn){Hi()>0?yr(Yc,"gift"):yr(id);return}Wc=!Wc,hi("sportello"),Dn?Dn.toggleEmpty():document.body.classList.toggle("flap-open",Wc)}});var H_;function W_(){return H_??=new Promise((n,e)=>{let t=indexedDB.open(ps?"posta-della-vigilia-foto-prova-v2":"posta-della-vigilia-foto",1);t.onupgradeneeded=()=>t.result.createObjectStore("photos"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function da(n,e,t){if(Ds)return;let i=await W_();return new Promise((s,r)=>{let o=i.transaction("photos",n==="get"?"readonly":"readwrite"),a=o.objectStore("photos"),c=n==="get"?a.get(e):n==="put"?a.put(t,e):a.delete(e);o.oncomplete=()=>s(c.result),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Wm={"Roby-1":"doni/pacco-invernale-01.jpg","Viola-1":"doni/pacco-invernale-02.jpg"};function Xm(n,e){return dn&&e===void 0?Wm[n]:void 0}async function X_(n,e){let t=await da("get",n).catch(()=>{}),i=Xm(n,t),s=t instanceof Blob?URL.createObjectURL(t):null,r=s||i||(gr()?"trenino.svg":"");if(!r)return{content:"Una sorpresa ti aspetta!"};let o=new Image;o.alt="Il regalo di "+e,o.draggable=!1,o.src=r;try{return await o.decode(),{content:o,release:()=>{s&&URL.revokeObjectURL(s)}}}catch{return s&&URL.revokeObjectURL(s),{content:"Non riesco a caricare la foto del regalo."}}}async function q_(n,e){if(e<1||e>Hi(n)||!qc()){Wi("xmas","Solo il 25 dicembre",'<p>Questo pacco non si pu\xF2 ancora scartare. Torna il giorno di Natale!</p><button id="back-presents" class="cta">Torna ai pacchi</button>'),on("#back-presents",Yc);return}let t=Gi(n).gifts[e]??={ribbon:!1,pieces:[],opened:!1};Wi("gift","Pacco "+e+" per "+n,'<div class="packing-counter"><div id="packing-wrap"></div></div><p class="center" id="gift-status" aria-live="polite">Babbo Natale sta preparando il pacco\u2026</p><div class="form-row"><button id="step-gift" class="cta" disabled>Sf\xECla il nastro</button><button id="back-presents" class="quiet">Torna ai pacchi</button></div>');let i=Ln,s=Je("#packing-wrap"),r=Je("#step-gift"),o=Je("#gift-status");on("#back-presents",Yc);let a=await X_(n+"-"+e,n);if(i!==Ln||!s.isConnected||!rn.open){a.release?.();return}let c=Mm({host:s,gift:t,pack:e,reveal:a.content,onChange(l,u,d){r.hidden=u,r.textContent=d?"Strappa un lembo":"Sf\xECla il nastro",o.textContent=u?"Buon Natale, "+n+"!":d?"Babbo Natale: prendi un lembo di carta e tira. "+l+"% scartato.":"Babbo Natale: tira il nastro in diagonale.",di(),u&&$n()},onSound:hi,onOpen(){Dn?.ping(),fa(2)}});a.release?.(),r.onclick=()=>c.step(),r.disabled=!1}async function Pm(n,e){let t=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e+"|"+n));return Array.from(new Uint8Array(t),i=>i.toString(16).padStart(2,"0")).join("")}function Y_(){Oi=!1;let n=!Oe.pin;Wi("adult",n?"Scegli il PIN dei grandi":"Entra nell\u2019area adulti","<p>"+(n?"Imposta un PIN di 4\u20138 cifre per separare i comandi dei grandi dal gioco.":"Inserisci il PIN per confermare le buone azioni e preparare i doni.")+'</p><form id="auth"><label for="pin">PIN</label><input id="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required autocomplete="off"><button type="submit" class="cta">'+(n?"Imposta PIN":"Entra")+'</button><p id="pin-msg" role="status"></p></form><p class="adult-note">Le lettere, le immagini e i progressi restano in questo browser. Usa lo stesso dispositivo e browser quando giocate. Il PIN evita modifiche accidentali, non \xE8 un account separato.</p>'),Je("#auth").onsubmit=async e=>{e.preventDefault();let t=Ln,i=Je("#pin").value,s=Je("#pin-msg");try{if(n){let r=crypto.randomUUID(),o=await Pm(i,r);if(t!==Ln)return;if(Oe.pin={salt:r,hash:o},!di()){Oe.pin=null,s.textContent="Salvataggio non disponibile.";return}}else if(await Pm(i,Oe.pin.salt)!==Oe.pin.hash){t===Ln&&(s.textContent="PIN non corretto.");return}if(t!==Ln)return;Oi=!0,Zc(Oe.who)}catch{t===Ln&&(s.textContent="Non riesco a salvare il PIN in questo browser.")}}}function qm(){if(rn.open||qi||zi||!ro)return!1;if(!ps&&!Ds){Ds=Oe,Oe=structuredClone(Oe),Oe.pin=null,ki=!1;for(let n of Ti)Oe.kids[n].gifts={}}return!0}function Ym(){if(!Ds)return;let n=Oe.sound;Oe=Ds,Ds=null,ki=!1,n!==Oe.sound&&kc(Oe.sound)}function sd(n){if(!dn||!Xi||rn.open||qi||zi)return;ro=n,n||Ym();let e=Je("#boardFace");e.dataset.panel=n?"parents":"kids",e.setAttribute("aria-label",n?"Pannello Genitori":"Pannello Bambini"),Je("#parent-back").hidden=!n,Je("#parent-sim-board").hidden=!n,$n(),Je(n?"#parent-demo-action":"#adult").focus({preventScroll:!0})}function Z_(){Je("#boardFace").dataset.simulation=String(gr()),Je("#parent-demo-action").disabled=Oe.seen&&Hn()>=fs,Je("#parent-demo-day").setAttribute("aria-pressed",String(gr()&&ki)),Je("#parent-demo-day").textContent=gr()&&ki?"Prima di Natale":"Simula il 25/12"}function Im(){ps?(Oi=!0,Zc(Oe.who)):Y_()}on("#adult",()=>{if(!dn){Im();return}if(!ro){sd(!0);return}rn.open||qi||zi||(Ym(),$n(),Im())});on("#parent-back",()=>sd(!1));on("#parent-demo-action",()=>{if(!ro)return;if(!Oe.seen){Vi("Scegli Viola o Roby per simulare una buona azione.");return}if(!qm())return;let n=Oe.who,e=Gi(n),t=Oe.actionIds.findIndex(s=>!e.done.includes(s));if(t<0||Hn(n)>=fs)return;e.done.push(Oe.actionIds[t]),di(),$n();let i=Hn(n);Vi(i===3?n+" pu\xF2 imbucare la letterina nella prova.":i>=5?"Prova: "+n+" ha conquistato il pacco "+Hi(n)+"!":"Buona azione simulata: "+i),i>=5&&(Dn?.ping(),fa(1))});on("#parent-demo-day",()=>{qm()&&(ki=!ki,di(),$n(),Vi(ki?"Nella prova \xE8 il 25 dicembre.":"Nella prova non \xE8 ancora Natale."))});function J_(){let n=Sm(location.href);n===location.href?location.reload():location.replace(n)}on("#replay-story",J_);document.addEventListener("keydown",n=>{n.key==="Escape"&&ro&&!rn.open&&!qi&&!zi&&(n.preventDefault(),sd(!1))});function Zc(n){if(!Oi)return;let e=Gi(n),t=fs-4,i=Hi(n),s=Oe.actions.map((u,d)=>({label:u,i:d})).filter(({i:u})=>Ti.every(d=>!Gi(d).done.includes(Oe.actionIds[u]))),r=s.length&&no()?'<form id="extra"><label for="action-slot">Scegli una gentilezza non ancora confermata</label><select id="action-slot">'+s.map(({label:u,i:d})=>'<option value="'+d+'">'+(d+1)+". "+so(u)+"</option>").join("")+'</select><label for="new-action">Testo della buona azione (vale per entrambi)</label><input id="new-action" maxlength="100" required><button type="submit" class="quiet">Salva modifica</button></form>':'<p class="adult-note">La lista contiene sempre 10 azioni. Le azioni gi\xE0 confermate non si modificano.</p>';Wi("adult","Il registro di "+n,'<div class="form-row">'+Ti.map(u=>'<button class="'+(u===n?"cta":"quiet")+'" data-admin="'+u+'">'+u+"</button>").join("")+'</div><p class="status" id="parent-stats">'+Hn(n)+" azioni confermate \xB7 "+i+" pacchi conquistati</p>"+Hm(n)+(no()?"":"<p>La raccolta delle buone azioni \xE8 terminata a Natale.</p>")+'<ul class="actions-list" id="checklist">'+Oe.actions.map((u,d)=>'<li><label><input type="checkbox" data-index="'+d+'" '+(e.done.includes(Oe.actionIds[d])?"checked ":"")+(no()?"":"disabled")+">"+so(u)+"</label></li>").join("")+'</ul><details class="settings"><summary>Personalizza i doni</summary><p class="adult-note">Carica o sostituisci una foto anche prima che il pacco sia conquistato. Comparir\xE0 solo una volta scartato a Natale.</p><label for="gift-id">Pacco per '+n+'</label><select id="gift-id">'+Array.from({length:t},(u,d)=>'<option value="'+(d+1)+'">Pacco '+(d+1)+" \xB7 "+(d+5)+" azioni</option>").join("")+'</select><label class="upload" for="upload">Immagine del regalo</label><input id="upload" type="file" accept="image/*"><button id="remove-photo" class="quiet">Rimuovi foto</button><p id="upload-msg" role="status"></p></details><details class="settings"><summary>Personalizza le buone azioni</summary>'+r+'</details><p class="adult-note">Progressi e foto sono salvati solo su questo browser. Nessun contenuto viene spedito al Polo Nord o pubblicato.</p>');let o=Ln;Jc.querySelectorAll("[data-admin]").forEach(u=>u.onclick=()=>Zc(u.dataset.admin)),Je("#checklist").onchange=u=>{if(!Oi||!no()||u.target.dataset.index===void 0)return;let d=Oe.actionIds[+u.target.dataset.index];if(d===void 0)return;let m=Hi(n),f=e.done.includes(d);u.target.checked&&!f&&e.done.push(d),!u.target.checked&&f&&(e.done=e.done.filter(v=>v!==d));let g=Hi(n);g>m&&(Dn?.ping(),fa(1),Vi(n+" ha conquistato il pacco "+g+"!")),Hn(n)===3&&u.target.checked&&!f&&Vi(n+" pu\xF2 imbucare la sua letterina."),di(),$n(),Je("#parent-stats").textContent=Hn(n)+" azioni confermate \xB7 "+g+" pacchi conquistati"};let a=()=>n+"-"+Je("#gift-id").value;async function c(){let u=a();try{let d=await da("get",u);o===Ln&&u===a()&&(Je("#upload-msg").textContent=d?"Foto presente.":Xm(u,d)?"Foto del regalo gi\xE0 pronta.":"Nessuna foto ancora caricata.")}catch{o===Ln&&(Je("#upload-msg").textContent="Foto non accessibili su questo browser.")}}Je("#gift-id").onchange=c,c(),Je("#upload").onchange=async u=>{let d=u.target.files[0];if(!d||!Oi)return;let m=a();try{if(d.size>28e6)throw Error("size");let f=await $_(d);await da("put",m,f),o===Ln&&(m===a()&&(Je("#upload-msg").textContent="Foto salvata per il pacco "+m.split("-").at(-1)+"."),u.target.value="")}catch{o===Ln&&(Je("#upload-msg").textContent="Non riesco a leggere questa immagine. Prova con un JPG o PNG sotto 28 MB.")}},on("#remove-photo",async()=>{if(!Oi)return;let u=a();try{dn&&Wm[u]&&!gr()?await da("put",u,!1):await da("delete",u),o===Ln&&c()}catch{o===Ln&&(Je("#upload-msg").textContent="Non sono riuscito a rimuovere la foto.")}});let l=Je("#extra");if(l){let u=Je("#action-slot"),d=Je("#new-action"),m=()=>{d.value=Oe.actions[+u.value]??""};u.onchange=m,m(),l.onsubmit=f=>{if(f.preventDefault(),!Oi||!no())return;let g=+u.value,v=Oe.actionIds[g],p=d.value.trim();!p||v===void 0||Ti.some(h=>Gi(h).done.includes(v))||(Oe.actions[g]=p,di(),Zc(n),Vi("Buona azione aggiornata."))}}}async function $_(n){let e=URL.createObjectURL(n);try{let t=new Image;t.src=e,await t.decode();let i=720/Math.max(t.naturalWidth,t.naturalHeight),s=Math.min(1,i),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t.naturalWidth*s)),r.height=Math.max(1,Math.round(t.naturalHeight*s));let o=r.getContext("2d");return o.fillStyle="#ffefd5",o.fillRect(0,0,r.width,r.height),o.drawImage(t,0,0,r.width,r.height),await new Promise((a,c)=>r.toBlob(l=>l?a(l):c(Error("image")),"image/jpeg",.87))}finally{URL.revokeObjectURL(e)}}function K_(){fetch(dn?"layout-bottega.json?v=24":"layout.json?v=11").then(n=>n.ok?n.json():Promise.reject()).then(n=>{function e(){let t=window.innerWidth,i=window.innerHeight,s=n[t<760||t/i<.92?"-mobile":"desktop"];if(!s?.board)return;let r=s.w,o=s.h,a=m=>m.map(([f,g])=>[f*t/r,g*i/o]);function c(m,f,g,v){if(!f)return;let[[p,h],[x,y],[_,C],[w,F]]=a(f),I=x-_,M=w-_,b=p-x+_-w,D=y-C,W=F-C,H=h-y+C-F,P=I*W-M*D;if(!P)return;let N=(b*W-M*H)/P,V=(I*H-b*D)/P;Je(m).style.transform="matrix3d("+[(x-p+N*x)/g,(y-h+N*y)/g,0,N/g,(w-p+V*w)/v,(F-h+V*F)/v,0,V/v,0,0,1,0,p,h,0,1].join(",")+")"}c("#boardFace",s.board,440,290);let l=Je("#santa-cue"),u=(m,f,g)=>{!l||l.dataset.anchor!==m||(l.style.setProperty("--pin-x",Math.max(91,Math.min(t-91,f))+"px"),l.style.setProperty("--pin-y",Math.max(90,Math.min(i-85,g))+"px"),l.dataset.position="anchored")};function d(){let m=document.body.classList.contains("flap-open"),f=s[m?"flapOpen":"flapShape"];if(!f?.length)return;let g=a(f),v=g.map(I=>I[0]),p=g.map(I=>I[1]),h=Math.min(...v),x=Math.max(...v),y=Math.min(...p),_=Math.max(...p),C=Je("#mailbox");Object.assign(C.style,{left:h+"px",top:y+"px",width:x-h+"px",height:_-y+"px",transform:"none",clipPath:"polygon("+g.map(I=>[I[0]-h,I[1]-y].map(M=>M.toFixed(2)+"px").join(" ")).join(",")+")"});let w=(h+x)*.5,F=(y+_)*.5;Je("#read-envelope").style.left=w+"px",Je("#read-envelope").style.top=F+"px",Je("#delivery").style.left=w+"px",Je("#delivery").style.top=F+"px",u("mailbox",w,F),u("delivery",w,F),Bi(l,m&&l?.dataset.anchor==="delivery",matchMedia("(prefers-reduced-motion: reduce)").matches,zc)}document.body.classList.add("aligned-flat"),document.body.classList.toggle("fallback-portrait",s===n["-mobile"]),d(),window.flatFlap&&window.flatFlap.disconnect(),window.flatFlap=new MutationObserver(d),window.flatFlap.observe(document.body,{attributes:!0,attributeFilter:["class"]}),l&&window.flatFlap.observe(l,{attributes:!0,attributeFilter:["data-anchor"]})}e(),window.addEventListener("resize",e,{passive:!0})}).catch(()=>{})}dn&&document.body.classList.add("boutique-mode");var j_=$h({...km,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches});try{Dn=ym(Je("#canvas"),{cinema:Lm,boutique:dn,sleighTour:Dm,intro:j_,openingShot:ed||!Xi,registerEnabled:Xi,onMagic:zc,asset:n=>/^bottega\/(vetrina|fianco)-(sinistra|destra|sinistro|destro)\.webp$/.test(n)?n+"?v=26":n}),window.sceneStats=()=>Dn.stats(),document.body.classList.add("physical-ui"),document.documentElement.classList.add("scene-viewport")}catch{document.body.classList.add("no-webgl"),K_()}if(ed)try{sessionStorage.setItem("vigilia-intro-33","seen")}catch{}$n();Xc||Vi("La memoria di questo browser non \xE8 disponibile.");})();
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
