(()=>{var Xa="172";var fd=0,ah=1,pd=2;var lh=1,qa=2,Mi=3,Wi=0,In=1,Ot=2,$i=0,Ts=1,fs=2,ch=3,hh=4,md=5,ls=100,gd=101,vd=102,yd=103,xd=104,_d=200,Md=201,bd=202,Sd=203,_a=204,Ma=205,Td=206,wd=207,Ad=208,Ed=209,Cd=210,Rd=211,Pd=212,Id=213,Ld=214,Ya=0,Za=1,Ja=2,ws=3,$a=4,Ka=5,ja=6,Qa=7,uh=0,Dd=1,Ud=2,Ki=0,Nd=1,Fd=2,Bd=3,el=4,Od=5,zd=6,kd=7;var dh=300,Bs=301,Os=302,tl=303,nl=304,To=306,vi=1e3,mi=1001,ba=1002,Un=1003,Vd=1004;var wo=1005;var vn=1006,il=1007;var ps=1008;var Fn=1009,fh=1010,ph=1011,Er=1012,sl=1013,bi=1014,hi=1015,Si=1016,rl=1017,ol=1018,zs=1020,mh=35902,gh=1021,vh=1022,$n=1023,yh=1024,xh=1025,Ss=1026,As=1027,al=1028,ll=1029,_h=1030,cl=1031;var hl=1033,Ao=33776,Eo=33777,Co=33778,Ro=33779,ul=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,vl=37496,yl=37808,xl=37809,_l=37810,Ml=37811,bl=37812,Sl=37813,Tl=37814,wl=37815,Al=37816,El=37817,Cl=37818,Rl=37819,Pl=37820,Il=37821,Po=36492,Ll=36494,Dl=36495,Mh=36283,Ul=36284,Nl=36285,Fl=36286;var Kr=2300,Sa=2301,xa=2302,Yc=2400,Zc=2401,Jc=2402;var Gd=3200,Hd=3201;var bh=0,Wd=1,Gn="",Rt="srgb",Es="srgb-linear",jr="linear",Bt="srgb";var bs=7680;var $c=519,Xd=512,qd=513,Yd=514,Sh=515,Zd=516,Jd=517,$d=518,Kd=519,Kc=35044;var Th="300 es",gi=2e3,Qr=2001,Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fu=1234567,Yr=Math.PI/180,Cs=180/Math.PI;function ks(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function wh(n,e){return(n%e+e)%e}function Yp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Zp(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function Jp(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function $p(n,e=1){return e-Math.abs(wh(n,e*2)-e)}function Kp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function jp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Qp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function em(n,e){return n+Math.random()*(e-n)}function tm(n){return n*(.5-Math.random())}function nm(n){n!==void 0&&(Fu=n);let e=Fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function im(n){return n*Yr}function sm(n){return n*Cs}function rm(n){return(n&n-1)===0&&n!==0}function om(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function am(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),m=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*m,a*c);break;case"YZY":n.set(l*m,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*m,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ms={DEG2RAD:Yr,RAD2DEG:Cs,generateUUID:ks,clamp:pt,euclideanModulo:wh,mapLinear:Yp,inverseLerp:Zp,lerp:Zr,damp:Jp,pingpong:$p,smoothstep:Kp,smootherstep:jp,randInt:Qp,randFloat:em,randFloatSpread:tm,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:om,floorPowerOfTwo:am,setQuaternionFromProperEuler:lm,normalize:Rn,denormalize:gr},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],m=i[2],f=i[5],g=i[8],v=s[0],p=s[3],d=s[6],M=s[1],x=s[4],y=s[7],B=s[2],E=s[5],F=s[8];return r[0]=o*v+a*M+l*B,r[3]=o*p+a*x+l*E,r[6]=o*d+a*y+l*F,r[1]=c*v+h*M+u*B,r[4]=c*p+h*x+u*E,r[7]=c*d+h*y+u*F,r[2]=m*v+f*M+g*B,r[5]=m*p+f*x+g*E,r[8]=m*d+f*y+g*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,m=a*l-h*r,f=c*r-o*l,g=t*u+i*m+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=m*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bc.makeScale(e,t)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bc=new dt;function Ah(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jd(){let n=xr("canvas");return n.style.display="block",n}var Bu={};function Vs(n){n in Bu||(Bu[n]=!0,console.warn(n))}function Qd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function ef(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ou=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let n={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Bt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bt&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?jr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Es]:{primaries:e,whitePoint:i,transfer:jr,toXYZ:Ou,fromXYZ:zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:i,transfer:Bt,toXYZ:Ou,fromXYZ:zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),n}var wt=cm();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,Ta=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ir===void 0&&(ir=xr("canvas")),ir.width=e.width,ir.height=e.height;let i=ir.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ir}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hm=0,eo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sc(s[o].image)):r.push(Sc(s[o]))}else r=Sc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var um=0,bn=class n extends Xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mi,s=mi,r=vn,o=ps,a=$n,l=Fn,c=n.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ks(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=dh;bn.DEFAULT_ANISOTROPY=1;var Ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],m=l[1],f=l[5],g=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,B=(d+1)/2,E=(h+m)/4,F=(u+v)/4,I=(g+p)/4;return x>y&&x>B?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=E/i,r=F/i):y>B?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=I/s):B<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),i=F/r,s=I/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(m-h)*(m-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-v)/M,this.z=(m-h)/M,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wa=class extends Xi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new eo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends wa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},to=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],m=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=m,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==m||c!==f||h!==g){let p=1-a,d=l*m+c*f+h*g+u*v,M=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let B=Math.sqrt(x),E=Math.atan2(B,d*M);p=Math.sin(p*E)/B,a=Math.sin(a*E)/B}let y=a*M;if(l=l*p+m*y,c=c*p+f*y,h=h*p+g*y,u=u*p+v*y,p===1-a){let B=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=B,c*=B,h*=B,u*=B}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],m=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*m,e[t+1]=l*g+h*m+c*u-a*f,e[t+2]=c*g+h*f+a*m-l*u,e[t+3]=h*g-a*u-l*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),m=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*h*u+c*f*g,this._y=c*f*u-m*h*g,this._z=c*h*g+m*f*u,this._w=c*h*u-m*f*g;break;case"YXZ":this._x=m*h*u+c*f*g,this._y=c*f*u-m*h*g,this._z=c*h*g-m*f*u,this._w=c*h*u+m*f*g;break;case"ZXY":this._x=m*h*u-c*f*g,this._y=c*f*u+m*h*g,this._z=c*h*g+m*f*u,this._w=c*h*u-m*f*g;break;case"ZYX":this._x=m*h*u-c*f*g,this._y=c*f*u+m*h*g,this._z=c*h*g-m*f*u,this._w=c*h*u+m*f*g;break;case"YZX":this._x=m*h*u+c*f*g,this._y=c*f*u+m*h*g,this._z=c*h*g-m*f*u,this._w=c*h*u-m*f*g;break;case"XZY":this._x=m*h*u-c*f*g,this._y=c*f*u-m*h*g,this._z=c*h*g+m*f*u,this._w=c*h*u+m*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],m=i+a+u;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,m=Math.sin(t*h)/c;return this._w=o*u+this._w*m,this._x=i*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new U,ku=new Sn,Pn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),$o.subVectors(this.max,kr),sr.subVectors(e.a,kr),rr.subVectors(e.b,kr),or.subVectors(e.c,kr),ts.subVectors(rr,sr),ns.subVectors(or,rr),ys.subVectors(sr,or);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-ys.z,ys.y,ts.z,0,-ts.x,ns.z,0,-ns.x,ys.z,0,-ys.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-ys.y,ys.x,0];return!wc(t,sr,rr,or,$o)||(t=[1,0,0,0,1,0,0,0,1],!wc(t,sr,rr,or,$o))?!1:(Ko.crossVectors(ts,ns),t=[Ko.x,Ko.y,Ko.z],wc(t,sr,rr,or,$o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bi=[new U,new U,new U,new U,new U,new U,new U,new U],si=new U,Jo=new Pn,sr=new U,rr=new U,or=new U,ts=new U,ns=new U,ys=new U,kr=new U,$o=new U,Ko=new U,xs=new U;function wc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xs.fromArray(n,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dm=new Pn,Vr=new U,Ac=new U,qi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Vr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Ac)),this.expandByPoint(Vr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new U,Ec=new U,jo=new U,is=new U,Cc=new U,Qo=new U,Rc=new U,cs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ec.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),is.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=is.dot(this.direction),l=-is.dot(jo),c=is.lengthSq(),h=Math.abs(1-o*o),u,m,f,g;if(h>0)if(u=o*l-a,m=o*a-l,g=r*h,u>=0)if(m>=-g)if(m<=g){let v=1/h;u*=v,m*=v,f=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;else m<=-g?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c):m<=g?(u=0,m=Math.min(Math.max(-r,-l),r),f=m*(m+2*l)+c):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ec).addScaledVector(jo,m),f}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),h>=0?(r=(e.min.y-m.y)*h,o=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,o=(e.min.y-m.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-m.z)*u,l=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,l=(e.min.z-m.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,s,r){Cc.subVectors(t,e),Qo.subVectors(i,e),Rc.crossVectors(Cc,Qo);let o=this.direction.dot(Rc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let l=a*this.direction.dot(Qo.crossVectors(is,Qo));if(l<0)return null;let c=a*this.direction.dot(Cc.cross(is));if(c<0||l+c>o)return null;let h=-a*is.dot(Rc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,m,f,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,m,f,g,v,p)}set(e,t,i,s,r,o,a,l,c,h,u,m,f,g,v,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=m,d[3]=f,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),o=1/ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let m=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=m-v*c,t[9]=-a*l,t[2]=v-m*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*h,f=l*u,g=c*h,v=c*u;t[0]=m+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*h,f=l*u,g=c*h,v=c*u;t[0]=m-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=m*c+v,t[1]=l*u,t[5]=v*c+m,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-m*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=m-v*u}else if(e.order==="XZY"){let m=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=m*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fm,e,pm)}lookAt(e,t,i){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ss.crossVectors(i,zn),ss.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ss.crossVectors(i,zn)),ss.normalize(),ea.crossVectors(zn,ss),s[0]=ss.x,s[4]=ea.x,s[8]=zn.x,s[1]=ss.y,s[5]=ea.y,s[9]=zn.y,s[2]=ss.z,s[6]=ea.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],m=i[9],f=i[13],g=i[2],v=i[6],p=i[10],d=i[14],M=i[3],x=i[7],y=i[11],B=i[15],E=s[0],F=s[4],I=s[8],b=s[12],_=s[1],R=s[5],X=s[9],O=s[13],G=s[2],K=s[6],$=s[10],oe=s[14],W=s[3],ue=s[7],le=s[11],re=s[15];return r[0]=o*E+a*_+l*G+c*W,r[4]=o*F+a*R+l*K+c*ue,r[8]=o*I+a*X+l*$+c*le,r[12]=o*b+a*O+l*oe+c*re,r[1]=h*E+u*_+m*G+f*W,r[5]=h*F+u*R+m*K+f*ue,r[9]=h*I+u*X+m*$+f*le,r[13]=h*b+u*O+m*oe+f*re,r[2]=g*E+v*_+p*G+d*W,r[6]=g*F+v*R+p*K+d*ue,r[10]=g*I+v*X+p*$+d*le,r[14]=g*b+v*O+p*oe+d*re,r[3]=M*E+x*_+y*G+B*W,r[7]=M*F+x*R+y*K+B*ue,r[11]=M*I+x*X+y*$+B*le,r[15]=M*b+x*O+y*oe+B*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],m=e[10],f=e[14],g=e[3],v=e[7],p=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*a*m+i*c*m+s*a*f-i*l*f)+v*(+t*l*f-t*c*m+r*o*m-s*o*f+s*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+d*(-s*a*h-t*l*u+t*a*m+s*o*u-i*o*m+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],m=e[10],f=e[11],g=e[12],v=e[13],p=e[14],d=e[15],M=u*p*c-v*m*c+v*l*f-a*p*f-u*l*d+a*m*d,x=g*m*c-h*p*c-g*l*f+o*p*f+h*l*d-o*m*d,y=h*v*c-g*u*c+g*a*f-o*v*f-h*a*d+o*u*d,B=g*u*l-h*v*l-g*a*m+o*v*m+h*a*p-o*u*p,E=t*M+i*x+s*y+r*B;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/E;return e[0]=M*F,e[1]=(v*m*r-u*p*r-v*s*f+i*p*f+u*s*d-i*m*d)*F,e[2]=(a*p*r-v*l*r+v*s*c-i*p*c-a*s*d+i*l*d)*F,e[3]=(u*l*r-a*m*r-u*s*c+i*m*c+a*s*f-i*l*f)*F,e[4]=x*F,e[5]=(h*p*r-g*m*r+g*s*f-t*p*f-h*s*d+t*m*d)*F,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*d-t*l*d)*F,e[7]=(o*m*r-h*l*r+h*s*c-t*m*c-o*s*f+t*l*f)*F,e[8]=y*F,e[9]=(g*u*r-h*v*r-g*i*f+t*v*f+h*i*d-t*u*d)*F,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*d+t*a*d)*F,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*F,e[12]=B*F,e[13]=(h*v*s-g*u*s+g*i*m-t*v*m-h*i*p+t*u*p)*F,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*p-t*a*p)*F,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*m+t*a*m)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,m=r*c,f=r*h,g=r*u,v=o*h,p=o*u,d=a*u,M=l*c,x=l*h,y=l*u,B=i.x,E=i.y,F=i.z;return s[0]=(1-(v+d))*B,s[1]=(f+y)*B,s[2]=(g-x)*B,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(m+d))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(g+x)*F,s[9]=(p-M)*F,s[10]=(1-(m+v))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ri.copy(this);let c=1/r,h=1/o,u=1/a;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=gi){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),m=(i+s)/(i-s),f,g;if(a===gi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Qr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=gi){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),m=(t+e)*c,f=(i+s)*h,g,v;if(a===gi)g=(o+r)*u,v=-2*u;else if(a===Qr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ar=new U,ri=new St,fm=new U(0,0,0),pm=new U(1,1,1),ss=new U,ea=new U,zn=new U,Vu=new St,Gu=new Sn,ai=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mm=0,Hu=new U,lr=new Sn,zi=new St,ta=new U,Gr=new U,gm=new U,vm=new Sn,Wu=new U(1,0,0),Xu=new U(0,1,0),qu=new U(0,0,1),Yu={type:"added"},ym={type:"removed"},cr={type:"childadded",child:null},Pc={type:"childremoved",child:null},Ut=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new ai,i=new Sn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new dt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ta.copy(e):ta.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Gr,ta,this.up):zi.lookAt(ta,Gr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(zi),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yu),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ym),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yu),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),m=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new U(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new U,ki=new U,Ic=new U,Vi=new U,hr=new U,ur=new U,Zu=new U,Lc=new U,Dc=new U,Uc=new U,Nc=new Ft,Fc=new Ft,Bc=new Ft,as=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),ki.subVectors(i,t),Ic.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(ki),l=oi.dot(Ic),c=ki.dot(ki),h=ki.dot(Ic),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,f=(c*l-a*h)*m,g=(o*h-a*l)*m;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Nc.setScalar(0),Fc.setScalar(0),Bc.setScalar(0),Nc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,i),Bc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nc,r.x),o.addScaledVector(Fc,r.y),o.addScaledVector(Bc,r.z),o}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),ki.subVectors(e,t),oi.cross(ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),oi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,i),ur.subVectors(r,i),Lc.subVectors(e,i);let l=hr.dot(Lc),c=ur.dot(Lc);if(l<=0&&c<=0)return t.copy(i);Dc.subVectors(e,s);let h=hr.dot(Dc),u=ur.dot(Dc);if(h>=0&&u<=h)return t.copy(s);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(hr,o);Uc.subVectors(e,r);let f=hr.dot(Uc),g=ur.dot(Uc);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ur,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Zu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Zu,a);let d=1/(p+v+m);return o=v*d,a=m*d,t.copy(i).addScaledVector(hr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},na={h:0,s:0,l:0};function Oc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=wh(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Oc(o,r,e+1/3),this.g=Oc(o,r,e),this.b=Oc(o,r,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return wt.fromWorkingColorSpace(Mn.copy(this),e),Math.round(pt(Mn.r*255,0,255))*65536+Math.round(pt(Mn.g*255,0,255))*256+Math.round(pt(Mn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(Mn.copy(this),t);let i=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Rt){wt.fromWorkingColorSpace(Mn.copy(this),e);let t=Mn.r,i=Mn.g,s=Mn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(na);let i=Zr(rs.h,na.h,t),s=Zr(rs.s,na.s,t),r=Zr(rs.l,na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new je;je.NAMES=nf;var xm=0,Yi=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Ts,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=Ma,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_a&&(i.blendSrc=this.blendSrc),this.blendDst!==Ma&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Yn=class extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new U,ia=new Se,en=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kc,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array),s=Rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kc&&(e.usage=this.usage),e}};var no=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var io=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tt=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}},_m=0,Wn=new St,zc=new Ut,dr=new U,kn=new Pn,Hr=new Pn,un=new U,Pt=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ah(e)?io:no)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(kn.min,Hr.min),kn.expandByPoint(un),un.addVectors(kn.max,Hr.max),kn.expandByPoint(un)):(kn.expandByPoint(Hr.min),kn.expandByPoint(Hr.max))}kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(e,c),un.add(dr)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new U,l[I]=new U;let c=new U,h=new U,u=new U,m=new Se,f=new Se,g=new Se,v=new U,p=new U;function d(I,b,_){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),m.fromBufferAttribute(r,I),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(m),g.sub(m);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[I].add(v),a[b].add(v),a[_].add(v),l[I].add(p),l[b].add(p),l[_].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,b=M.length;I<b;++I){let _=M[I],R=_.start,X=_.count;for(let O=R,G=R+X;O<G;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new U,y=new U,B=new U,E=new U;function F(I){B.fromBufferAttribute(s,I),E.copy(B);let b=a[I];x.copy(b),x.sub(B.multiplyScalar(B.dot(b))).normalize(),y.crossVectors(E,b);let R=y.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,R)}for(let I=0,b=M.length;I<b;++I){let _=M[I],R=_.start,X=_.count;for(let O=R,G=R+X;O<G;O+=3)F(e.getX(O+0)),F(e.getX(O+1)),F(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let m=0,f=e.count;m<f;m+=3){let g=e.getX(m+0),v=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,m=new c.constructor(l.length*h),f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let d=0;d<h;d++)m[g++]=c[f++]}return new en(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let m=c[h],f=e(m,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let m=0,f=u.length;m<f;m++)h.push(u[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ju=new St,_s=new cs,sa=new qi,$u=new U,ra=new U,oa=new U,aa=new U,kc=new U,la=new U,Ku=new U,ca=new U,et=class extends Ut{constructor(e=new Pt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(kc.fromBufferAttribute(u,e),o?la.addScaledVector(kc,h):la.addScaledVector(kc.sub(t),h))}t.add(la)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(sa.containsPoint(_s.origin)===!1&&(_s.intersectSphere(sa,$u)===null||_s.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Ju.copy(r).invert(),_s.copy(e.ray).applyMatrix4(Ju),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],d=o[p.materialIndex],M=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,B=x;y<B;y+=3){let E=a.getX(y),F=a.getX(y+1),I=a.getX(y+2);s=ha(this,d,e,i,c,h,u,E,F,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,d=v;p<d;p+=3){let M=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);s=ha(this,o,e,i,c,h,u,M,x,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=m.length;g<v;g++){let p=m[g],d=o[p.materialIndex],M=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,B=x;y<B;y+=3){let E=y,F=y+1,I=y+2;s=ha(this,d,e,i,c,h,u,E,F,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,d=v;p<d;p+=3){let M=p,x=p+1,y=p+2;s=ha(this,o,e,i,c,h,u,M,x,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Mm(n,e,t,i,s,r,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Wi,a),l===null)return null;ca.copy(a),ca.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ca);return c<t.near||c>t.far?null:{distance:c,point:ca.clone(),object:n}}function ha(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ra),n.getVertexPosition(l,oa),n.getVertexPosition(c,aa);let h=Mm(n,e,t,i,ra,oa,aa,Ku);if(h){let u=new U;as.getBarycoord(Ku,ra,oa,aa,u),s&&(h.uv=as.getInterpolatedAttribute(s,a,l,c,u,new Se)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,l,c,u,new Se)),o&&(h.normal=as.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new U,materialIndex:0};as.getNormal(ra,oa,aa,m.normal),h.face=m,h.barycoord=u}return h}var Dt=class n extends Pt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],m=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function g(v,p,d,M,x,y,B,E,F,I,b){let _=y/F,R=B/I,X=y/2,O=B/2,G=E/2,K=F+1,$=I+1,oe=0,W=0,ue=new U;for(let le=0;le<$;le++){let re=le*R-O;for(let ye=0;ye<K;ye++){let ae=ye*_-X;ue[v]=ae*M,ue[p]=re*x,ue[d]=G,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[p]=0,ue[d]=E>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(ye/F),u.push(1-le/I),oe+=1}}for(let le=0;le<I;le++)for(let re=0;re<F;re++){let ye=m+re+K*le,ae=m+re+K*(le+1),V=m+(re+1)+K*(le+1),se=m+(re+1)+K*le;l.push(ye,ae,se),l.push(ae,V,se),W+=6}a.addGroup(f,W,b),f+=W,m+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function An(n){let e={};for(let t=0;t<n.length;t++){let i=Gs(n[t]);for(let s in i)e[s]=i[s]}return e}function bm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var sf={clone:Gs,merge:An},Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},so=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new U,ju=new Se,Qu=new Se,dn=class extends so{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Qu),t.subVectors(Qu,ju)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,pr=1,Mr=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(fr,pr,e,t);s.layers=this.layers,this.add(s);let r=new dn(fr,pr,e,t);r.layers=this.layers,this.add(r);let o=new dn(fr,pr,e,t);o.layers=this.layers,this.add(o);let a=new dn(fr,pr,e,t);a.layers=this.layers,this.add(a);let l=new dn(fr,pr,e,t);l.layers=this.layers,this.add(l);let c=new dn(fr,pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,m,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ro=class extends bn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Bs,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ro(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:$i});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=vn),new Mr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},oo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ea=class extends bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Un,h=Un,u,m){super(null,o,a,l,c,h,s,r,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends en{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new St,ed=new St,ua=[],td=new Pn,wm=new St,Wr=new et,Xr=new qi,li=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),td.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),Xr.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),e.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),ed.multiplyMatrices(i,mr),Wr.matrixWorld=ed,Wr.raycast(e,ua);for(let o=0,a=ua.length;o<a;o++){let l=ua[o];l.instanceId=r,l.object=this,t.push(l)}ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(s*this.count),s,this.count,al,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Vc=new U,Am=new U,Em=new dt,Xn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Vc.subVectors(i,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Vc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Em.getNormalMatrix(e),s=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new qi,da=new U,Sr=class{constructor(e=new Xn,t=new Xn,i=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],m=s[7],f=s[8],g=s[9],v=s[10],p=s[11],d=s[12],M=s[13],x=s[14],y=s[15];if(i[0].setComponents(l-r,m-c,p-f,y-d).normalize(),i[1].setComponents(l+r,m+c,p+f,y+d).normalize(),i[2].setComponents(l+o,m+h,p+g,y+M).normalize(),i[3].setComponents(l-o,m-h,p-g,y-M).normalize(),i[4].setComponents(l-a,m-u,p-v,y-x).normalize(),t===gi)i[5].setComponents(l+a,m+u,p+v,y+x).normalize();else if(t===Qr)i[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){return Ms.center.set(0,0,0),Ms.radius=.7071067811865476,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tr=class extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nd=new St,jc=new cs,fa=new qi,pa=new U,ao=class extends Ut{constructor(e=new Pt,t=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;nd.copy(s).invert(),jc.copy(e.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=m,v=f;g<v;g++){let p=c.getX(g);pa.fromBufferAttribute(u,p),id(pa,p,l,s,e,t,this)}}else{let m=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=m,v=f;g<v;g++)pa.fromBufferAttribute(u,g),id(pa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function id(n,e,t,i,s,r,o){let a=jc.distanceSqToPoint(n);if(a<t){let l=new U;jc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var gt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}};var fn=class extends bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ps=class extends bn{constructor(e,t,i,s,r,o,a,l,c,h=Ss){if(h!==Ss&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ss&&(i=bi),i===void 0&&h===As&&(i=zs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Un,this.minFilter=l!==void 0?l:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],m=i[s+1]-h,f=(o-h)/m;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Se:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,s=[],r=[],o=[],a=new U,l=new St;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Vn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*h-f*u+this.aX,c=m*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ca=class extends wr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let m=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;m*=h,f*=h,s(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ma=new U,Gc=new Ch,Hc=new Ch,Wc=new Ch,Nn=class extends Vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ma.subVectors(s[0],s[1]).add(s[0]),c=ma);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(m),f),p=Math.pow(m.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Gc.initNonuniformCatmullRom(c.x,u.x,m.x,h.x,g,v,p),Hc.initNonuniformCatmullRom(c.y,u.y,m.y,h.y,g,v,p),Wc.initNonuniformCatmullRom(c.z,u.z,m.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,u.x,m.x,h.x,this.tension),Hc.initCatmullRom(c.y,u.y,m.y,h.y,this.tension),Wc.initCatmullRom(c.z,u.z,m.z,h.z,this.tension));return i.set(Gc.calc(l),Hc.calc(l),Wc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Cm(n,e){let t=1-n;return t*t*e}function Rm(n,e){return 2*(1-n)*n*e}function Pm(n,e){return n*n*e}function Jr(n,e,t,i){return Cm(n,e)+Rm(n,t)+Pm(n,i)}function Im(n,e){let t=1-n;return t*t*t*e}function Lm(n,e){let t=1-n;return 3*t*t*n*e}function Dm(n,e){return 3*(1-n)*n*n*e}function Um(n,e){return n*n*n*e}function $r(n,e,t,i,s){return Im(n,e)+Lm(n,t)+Dm(n,i)+Um(n,s)}var lo=class extends Vn{constructor(e=new Se,t=new Se,i=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($r(e,s.x,r.x,o.x,a.x),$r(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends Vn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($r(e,s.x,r.x,o.x,a.x),$r(e,s.y,r.y,o.y,a.y),$r(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends Vn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Vn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Vn{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Vn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y),Jr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(sd(a,l.x,c.x,h.x,u.x),sd(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:Nn,CubicBezierCurve:lo,CubicBezierCurve3:Ra,EllipseCurve:wr,LineCurve:co,LineCurve3:Pa,QuadraticBezierCurve:ho,QuadraticBezierCurve3:uo,SplineCurve:fo}),La=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ia[s.type]().fromJSON(s))}return this}},Is=class extends La{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new co(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ho(this.currentPoint.clone(),new Se(e,t),new Se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new lo(this.currentPoint.clone(),new Se(e,t),new Se(i,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new fo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new wr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},po=class n extends Pt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new U,m=new Se,f=new U,g=new U,v=new U,p=0,d=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,f.x=d*1,f.y=-p,f.z=d*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,f.x=d*1,f.y=-p,f.z=d*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=t;M++){let x=i+M*h*s,y=Math.sin(x),B=Math.cos(x);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*B,o.push(u.x,u.y,u.z),m.x=M/t,m.y=E/(e.length-1),a.push(m.x,m.y);let F=l[3*E+0]*y,I=l[3*E+1],b=l[3*E+0]*B;c.push(F,I,b)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){let y=x+M*e.length,B=y,E=y+e.length,F=y+e.length+1,I=y+1;r.push(B,E,I),r.push(F,I,E)}this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Wt=class n extends Pt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],f=[],g=0,v=[],p=i/2,d=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(f,2));function M(){let y=new U,B=new U,E=0,F=(t-e)/i;for(let I=0;I<=r;I++){let b=[],_=I/r,R=_*(t-e)+e;for(let X=0;X<=s;X++){let O=X/s,G=O*l+a,K=Math.sin(G),$=Math.cos(G);B.x=R*K,B.y=-_*i+p,B.z=R*$,u.push(B.x,B.y,B.z),y.set(K,F,$).normalize(),m.push(y.x,y.y,y.z),f.push(O,1-_),b.push(g++)}v.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let _=v[b][I],R=v[b+1][I],X=v[b+1][I+1],O=v[b][I+1];(e>0||b!==0)&&(h.push(_,R,O),E+=3),(t>0||b!==r-1)&&(h.push(R,X,O),E+=3)}c.addGroup(d,E,0),d+=E}function x(y){let B=g,E=new Se,F=new U,I=0,b=y===!0?e:t,_=y===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,p*_,0),m.push(0,_,0),f.push(.5,.5),g++;let R=g;for(let X=0;X<=s;X++){let G=X/s*l+a,K=Math.cos(G),$=Math.sin(G);F.x=b*$,F.y=p*_,F.z=b*K,u.push(F.x,F.y,F.z),m.push(0,_,0),E.x=K*.5+.5,E.y=$*.5*_+.5,f.push(E.x,E.y),g++}for(let X=0;X<s;X++){let O=B+X,G=R+X;y===!0?h.push(G,G+1,O):h.push(G+1,G,O),I+=3}c.addGroup(d,I,y===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yi=class n extends Wt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xt=class extends Is{constructor(e){super(e),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Is().fromJSON(s))}return this}},Nm={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=rf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,m,f;if(i&&(r=km(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],m=n[g+1],u<a&&(a=u),m<l&&(l=m),u>c&&(c=u),m>h&&(h=m);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return mo(r,o,t,a,l,f,0),o}};function rf(n,e,t,i,s){let r,o;if(s===Km(n,e,t,i)>0)for(r=e;r<t;r+=i)o=rd(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=rd(r,n[r],n[r+1],o);return o&&Bl(o,o.next)&&(vo(o),o=o.next),o}function Ls(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Bl(t,t.next)||Zt(t.prev,t,t.next)===0)){if(vo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function mo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Xm(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Bm(n,i,s,r):Fm(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),vo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Om(Ls(n),e,t),mo(n,e,t,i,s,r,2)):o===2&&zm(n,e,t,i,s,r):mo(Ls(n),e,t,i,s,r,1);break}}}function Fm(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,m=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=m&&g.y>=u&&g.y<=f&&vr(s,a,r,l,o,c,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,m=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<m?h:m:u<m?u:m,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>m?h:m:u>m?u:m,d=Qc(f,g,e,t,i),M=Qc(v,p,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=d&&y&&y.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&vr(a,h,l,u,c,m,x.x,x.y)&&Zt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&vr(a,h,l,u,c,m,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=d;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&vr(a,h,l,u,c,m,x.x,x.y)&&Zt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&vr(a,h,l,u,c,m,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Om(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Bl(s,r)&&of(s,i,i.next,r)&&go(s,r)&&go(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),vo(i),vo(i.next),i=n=r),i=i.next}while(i!==n);return Ls(i)}function zm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zm(o,a)){let l=af(o,a);o=Ls(o,o.next),l=Ls(l,l.next),mo(o,e,t,i,s,r,0),mo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function km(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=rf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Ym(c));for(s.sort(Vm),r=0;r<s.length;r++)t=Gm(s[r],t);return t}function Vm(n,e){return n.x-e.x}function Gm(n,e){let t=Hm(n,e);if(!t)return e;let i=af(t,n);return Ls(i,i.next),Ls(t,t.next)}function Hm(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let m=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=r&&m>i&&(i=m,s=t.x<t.next.x?t:t.next,m===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&vr(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),go(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Wm(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Wm(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function Xm(n,e,t,i){let s=n;do s.z===0&&(s.z=Qc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,qm(s)}function qm(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Qc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ym(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function vr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Zm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Jm(n,e)&&(go(n,e)&&go(e,n)&&$m(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||Bl(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Bl(n,e){return n.x===e.x&&n.y===e.y}function of(n,e,t,i){let s=va(Zt(n,e,t)),r=va(Zt(n,e,i)),o=va(Zt(t,i,n)),a=va(Zt(t,i,e));return!!(s!==r&&o!==a||s===0&&ga(n,t,e)||r===0&&ga(n,i,e)||o===0&&ga(t,n,i)||a===0&&ga(t,e,i))}function ga(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function va(n){return n>0?1:n<0?-1:0}function Jm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&of(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function go(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function $m(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function af(n,e){let t=new eh(n.i,n.x,n.y),i=new eh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function rd(n,e,t,i){let s=new eh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Km(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Hi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];od(e),ad(i,e);let o=e.length;t.forEach(od);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ad(i,t[l]);let a=Nm.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function od(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ad(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var rn=class n extends Pt{constructor(e=new Xt([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:jm,x,y=!1,B,E,F,I;d&&(x=d.getSpacedPoints(h),y=!0,m=!1,B=d.computeFrenetFrames(h,!1),E=new U,F=new U,I=new U),m||(p=0,f=0,g=0,v=0);let b=a.extractPoints(c),_=b.shape,R=b.holes;if(!Hi.isClockWise(_)){_=_.reverse();for(let fe=0,ve=R.length;fe<ve;fe++){let L=R[fe];Hi.isClockWise(L)&&(R[fe]=L.reverse())}}let O=Hi.triangulateShape(_,R),G=_;for(let fe=0,ve=R.length;fe<ve;fe++){let L=R[fe];_=_.concat(L)}function K(fe,ve,L){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(ve,L)}let $=_.length,oe=O.length;function W(fe,ve,L){let Ne,ge,be,xe=fe.x-ve.x,ke=fe.y-ve.y,we=L.x-fe.x,P=L.y-fe.y,T=xe*xe+ke*ke,Q=xe*P-ke*we;if(Math.abs(Q)>Number.EPSILON){let ce=Math.sqrt(T),me=Math.sqrt(we*we+P*P),he=ve.x-ke/ce,Fe=ve.y+xe/ce,Pe=L.x-P/me,Le=L.y+we/me,Ge=((Pe-he)*P-(Le-Fe)*we)/(xe*P-ke*we);Ne=he+xe*Ge-fe.x,ge=Fe+ke*Ge-fe.y;let _e=Ne*Ne+ge*ge;if(_e<=2)return new Se(Ne,ge);be=Math.sqrt(_e/2)}else{let ce=!1;xe>Number.EPSILON?we>Number.EPSILON&&(ce=!0):xe<-Number.EPSILON?we<-Number.EPSILON&&(ce=!0):Math.sign(ke)===Math.sign(P)&&(ce=!0),ce?(Ne=-ke,ge=xe,be=Math.sqrt(T)):(Ne=xe,ge=ke,be=Math.sqrt(T/2))}return new Se(Ne/be,ge/be)}let ue=[];for(let fe=0,ve=G.length,L=ve-1,Ne=fe+1;fe<ve;fe++,L++,Ne++)L===ve&&(L=0),Ne===ve&&(Ne=0),ue[fe]=W(G[fe],G[L],G[Ne]);let le=[],re,ye=ue.concat();for(let fe=0,ve=R.length;fe<ve;fe++){let L=R[fe];re=[];for(let Ne=0,ge=L.length,be=ge-1,xe=Ne+1;Ne<ge;Ne++,be++,xe++)be===ge&&(be=0),xe===ge&&(xe=0),re[Ne]=W(L[Ne],L[be],L[xe]);le.push(re),ye=ye.concat(re)}for(let fe=0;fe<p;fe++){let ve=fe/p,L=f*Math.cos(ve*Math.PI/2),Ne=g*Math.sin(ve*Math.PI/2)+v;for(let ge=0,be=G.length;ge<be;ge++){let xe=K(G[ge],ue[ge],Ne);te(xe.x,xe.y,-L)}for(let ge=0,be=R.length;ge<be;ge++){let xe=R[ge];re=le[ge];for(let ke=0,we=xe.length;ke<we;ke++){let P=K(xe[ke],re[ke],Ne);te(P.x,P.y,-L)}}}let ae=g+v;for(let fe=0;fe<$;fe++){let ve=m?K(_[fe],ye[fe],ae):_[fe];y?(F.copy(B.normals[0]).multiplyScalar(ve.x),E.copy(B.binormals[0]).multiplyScalar(ve.y),I.copy(x[0]).add(F).add(E),te(I.x,I.y,I.z)):te(ve.x,ve.y,0)}for(let fe=1;fe<=h;fe++)for(let ve=0;ve<$;ve++){let L=m?K(_[ve],ye[ve],ae):_[ve];y?(F.copy(B.normals[fe]).multiplyScalar(L.x),E.copy(B.binormals[fe]).multiplyScalar(L.y),I.copy(x[fe]).add(F).add(E),te(I.x,I.y,I.z)):te(L.x,L.y,u/h*fe)}for(let fe=p-1;fe>=0;fe--){let ve=fe/p,L=f*Math.cos(ve*Math.PI/2),Ne=g*Math.sin(ve*Math.PI/2)+v;for(let ge=0,be=G.length;ge<be;ge++){let xe=K(G[ge],ue[ge],Ne);te(xe.x,xe.y,u+L)}for(let ge=0,be=R.length;ge<be;ge++){let xe=R[ge];re=le[ge];for(let ke=0,we=xe.length;ke<we;ke++){let P=K(xe[ke],re[ke],Ne);y?te(P.x,P.y+x[h-1].y,x[h-1].x+L):te(P.x,P.y,u+L)}}}V(),se();function V(){let fe=s.length/3;if(m){let ve=0,L=$*ve;for(let Ne=0;Ne<oe;Ne++){let ge=O[Ne];Re(ge[2]+L,ge[1]+L,ge[0]+L)}ve=h+p*2,L=$*ve;for(let Ne=0;Ne<oe;Ne++){let ge=O[Ne];Re(ge[0]+L,ge[1]+L,ge[2]+L)}}else{for(let ve=0;ve<oe;ve++){let L=O[ve];Re(L[2],L[1],L[0])}for(let ve=0;ve<oe;ve++){let L=O[ve];Re(L[0]+$*h,L[1]+$*h,L[2]+$*h)}}i.addGroup(fe,s.length/3-fe,0)}function se(){let fe=s.length/3,ve=0;de(G,ve),ve+=G.length;for(let L=0,Ne=R.length;L<Ne;L++){let ge=R[L];de(ge,ve),ve+=ge.length}i.addGroup(fe,s.length/3-fe,1)}function de(fe,ve){let L=fe.length;for(;--L>=0;){let Ne=L,ge=L-1;ge<0&&(ge=fe.length-1);for(let be=0,xe=h+p*2;be<xe;be++){let ke=$*be,we=$*(be+1),P=ve+Ne+ke,T=ve+ge+ke,Q=ve+ge+we,ce=ve+Ne+we;De(P,T,Q,ce)}}}function te(fe,ve,L){l.push(fe),l.push(ve),l.push(L)}function Re(fe,ve,L){Ee(fe),Ee(ve),Ee(L);let Ne=s.length/3,ge=M.generateTopUV(i,s,Ne-3,Ne-2,Ne-1);nt(ge[0]),nt(ge[1]),nt(ge[2])}function De(fe,ve,L,Ne){Ee(fe),Ee(ve),Ee(Ne),Ee(ve),Ee(L),Ee(Ne);let ge=s.length/3,be=M.generateSideWallUV(i,s,ge-6,ge-3,ge-2,ge-1);nt(be[0]),nt(be[1]),nt(be[3]),nt(be[1]),nt(be[2]),nt(be[3])}function Ee(fe){s.push(l[fe*3+0]),s.push(l[fe*3+1]),s.push(l[fe*3+2])}function nt(fe){r.push(fe.x),r.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Qm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ia[s.type]().fromJSON(s)),new n(i,e.options)}},jm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Se(r,o),new Se(a,l),new Se(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],m=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Se(o,1-l),new Se(c,1-u),new Se(m,1-g),new Se(v,1-d)]:[new Se(a,1-l),new Se(h,1-u),new Se(f,1-g),new Se(p,1-d)]}};function Qm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var At=class n extends Pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,m=t/l,f=[],g=[],v=[],p=[];for(let d=0;d<h;d++){let M=d*m-o;for(let x=0;x<c;x++){let y=x*u-r;g.push(y,-M,0),v.push(0,0,1),p.push(x/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let x=M+c*d,y=M+c*(d+1),B=M+1+c*(d+1),E=M+1+c*d;f.push(x,y,E),f.push(y,B,E)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zn=class n extends Pt{constructor(e=new Xt([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(o,2));function c(h){let u=s.length/3,m=h.extractPoints(t),f=m.shape,g=m.holes;Hi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,d=g.length;p<d;p++){let M=g[p];Hi.isClockWise(M)===!0&&(g[p]=M.reverse())}let v=Hi.triangulateShape(f,g);for(let p=0,d=g.length;p<d;p++){let M=g[p];f=f.concat(M)}for(let p=0,d=f.length;p<d;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,d=v.length;p<d;p++){let M=v[p],x=M[0]+u,y=M[1]+u,B=M[2]+u;i.push(x,y,B),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return e0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function e0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var wn=class n extends Pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,m=new U,f=[],g=[],v=[],p=[];for(let d=0;d<=i;d++){let M=[],x=d/i,y=0;d===0&&o===0?y=.5/t:d===i&&l===Math.PI&&(y=-.5/t);for(let B=0;B<=t;B++){let E=B/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),m.copy(u).normalize(),v.push(m.x,m.y,m.z),p.push(E+y,1-x),M.push(c++)}h.push(M)}for(let d=0;d<i;d++)for(let M=0;M<t;M++){let x=h[d][M+1],y=h[d][M],B=h[d+1][M],E=h[d+1][M+1];(d!==0||o>0)&&f.push(x,y,E),(d!==i-1||l<Math.PI)&&f.push(y,B,E)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xi=class n extends Pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,u=new U,m=new U;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let v=g/s*r,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(u,h).normalize(),l.push(m.x,m.y,m.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(v,p,M),o.push(p,d,M)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zi=class n extends Pt{constructor(e=new uo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Se,h=new U,u=[],m=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(f,2));function v(){for(let x=0;x<t;x++)p(x);p(r===!1?t:0),M(),d()}function p(x){h=e.getPointAt(x/t,h);let y=o.normals[x],B=o.binormals[x];for(let E=0;E<=s;E++){let F=E/s*Math.PI*2,I=Math.sin(F),b=-Math.cos(F);l.x=b*y.x+I*B.x,l.y=b*y.y+I*B.y,l.z=b*y.z+I*B.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){let B=(s+1)*(x-1)+(y-1),E=(s+1)*x+(y-1),F=(s+1)*x+y,I=(s+1)*(x-1)+y;g.push(B,E,I),g.push(E,F,I)}}function M(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Nt=class extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yo=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Da=class extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ua=class extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ya(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function t0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ds=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Na=class extends Ds{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,a=2*t-i;break;case Jc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:o=e,l=2*i-t;break;case Jc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,d=-m*p+2*m*v-m*g,M=(1+m)*p+(-1.5-2*m)*v+(-.5+m)*g+1,x=(-1-f)*p+(1.5+f)*v+.5*g,y=f*p-f*v;for(let B=0;B!==a;++B)r[B]=d*o[h+B]+M*o[c+B]+x*o[l+B]+y*o[u+B];return r}},Fa=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*u+o[l+m]*h;return r}},Ba=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ya(t,this.TimeBufferType),this.values=ya(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ya(e.times,Array),values:ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&t0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,m=u-i,f=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[m+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,m=o*i;for(let f=0;f!==i;++f)t[m+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Sa;var hs=class extends Jn{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Kr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Jn{};Oa.prototype.ValueTypeName="color";var za=class extends Jn{};za.prototype.ValueTypeName="number";var ka=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},xo=class extends Jn{InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Jn{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Kr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Jn{};Va.prototype.ValueTypeName="vector";var th={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ga=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},lf=new Ga,Ar=class{constructor(e){this.manager=e!==void 0?e:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends Ar{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=th.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=xr("img");function l(){h(),th.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ci=class extends Ar{constructor(e){super(e)}load(e,t,i,s){let r=new bn,o=new Ha(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ds=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_o=class extends ds{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xc=new St,ld=new U,cd=new U,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cd),t.updateMatrixWorld(),Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nh=class extends Mo{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},bo=class extends ds{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},hd=new St,qr=new U,qc=new U,ih=class extends Mo{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),i.position.copy(qr),qc.copy(i.position),qc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(qc),i.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),hd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd)}},_i=class extends ds{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Us=class extends so{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sh=class extends Mo{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},So=class extends ds{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ns=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wa=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Rh="\\[\\]\\.:\\/",n0=new RegExp("["+Rh+"]","g"),Ph="[^"+Rh+"]",i0="[^"+Rh.replace("\\.","")+"]",s0=/((?:WC+[\/:])*)/.source.replace("WC",Ph),r0=/(WCOD+)?/.source.replace("WCOD",i0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),l0=new RegExp("^"+s0+r0+o0+a0+"$"),c0=["material","materials","bones","map"],rh=class{constructor(e,t,i){let s=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(e){let t=l0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);c0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=rh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var ud=new St,Fs=class{constructor(e,t,i=0,s=1/0){this.ray=new cs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ud.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ud),this}intersectObject(e,t=!0,i=[]){return oh(e,this,i,t),i.sort(dd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)oh(e[s],this,i,t);return i.sort(dd),i}};function dd(n,e){return n.distance-e.distance}function oh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)oh(r[o],e,t,!0)}}function Ih(n,e,t,i){let s=h0(i);switch(t){case gh:return n*e;case yh:return n*e;case xh:return n*e*2;case al:return n*e/s.components*s.byteLength;case ll:return n*e/s.components*s.byteLength;case _h:return n*e*2/s.components*s.byteLength;case cl:return n*e*2/s.components*s.byteLength;case vh:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case hl:return n*e*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Co:case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:case pl:return Math.max(n,16)*Math.max(e,8)/4;case ul:case fl:return Math.max(n,8)*Math.max(e,8)/2;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Po:case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Mh:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nl:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h0(n){switch(n){case Fn:case fh:return{byteLength:1,components:1};case Er:case ph:case Si:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case bi:case sl:case hi:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xa);function Lf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function g0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let m=0;for(let f=1;f<u.length;f++){let g=u[m],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++m,u[m]=v)}u.length=m+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,V0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`struct PhysicalMaterial {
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
}`,gg=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,s1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v1=`uniform sampler2D t2D;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,S1=`#if DEPTH_PACKING == 3200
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
}`,T1=`#define DISTANCE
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
}`,w1=`#define DISTANCE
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`uniform float scale;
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
}`,R1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define LAMBERT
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
}`,U1=`#define MATCAP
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
}`,N1=`#define MATCAP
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
}`,F1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,O1=`#define PHONG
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
}`,z1=`#define PHONG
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
}`,k1=`#define STANDARD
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
}`,V1=`#define STANDARD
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
}`,G1=`#define TOON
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
}`,H1=`#define TOON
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
}`,W1=`uniform float size;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 color;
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
}`,Z1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:v0,alphahash_pars_fragment:y0,alphamap_fragment:x0,alphamap_pars_fragment:_0,alphatest_fragment:M0,alphatest_pars_fragment:b0,aomap_fragment:S0,aomap_pars_fragment:T0,batching_pars_vertex:w0,batching_vertex:A0,begin_vertex:E0,beginnormal_vertex:C0,bsdfs:R0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:N0,color_fragment:F0,color_pars_fragment:B0,color_pars_vertex:O0,color_vertex:z0,common:k0,cube_uv_reflection_fragment:V0,defaultnormal_vertex:G0,displacementmap_pars_vertex:H0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:$0,envmap_pars_fragment:K0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:cg,envmap_vertex:Q0,fog_vertex:eg,fog_pars_vertex:tg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:og,lights_lambert_pars_fragment:ag,lights_pars_begin:lg,lights_toon_fragment:hg,lights_toon_pars_fragment:ug,lights_phong_fragment:dg,lights_phong_pars_fragment:fg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:vg,lights_fragment_end:yg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:bg,map_fragment:Sg,map_pars_fragment:Tg,map_particle_fragment:wg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Rg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ug,normal_fragment_maps:Ng,normal_pars_fragment:Fg,normal_pars_vertex:Bg,normal_vertex:Og,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Hg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:Zg,dithering_pars_fragment:Jg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:e1,shadowmask_pars_fragment:t1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:s1,skinnormal_vertex:r1,specularmap_fragment:o1,specularmap_pars_fragment:a1,tonemapping_fragment:l1,tonemapping_pars_fragment:c1,transmission_fragment:h1,transmission_pars_fragment:u1,uv_pars_fragment:d1,uv_pars_vertex:f1,uv_vertex:p1,worldpos_vertex:m1,background_vert:g1,background_frag:v1,backgroundCube_vert:y1,backgroundCube_frag:x1,cube_vert:_1,cube_frag:M1,depth_vert:b1,depth_frag:S1,distanceRGBA_vert:T1,distanceRGBA_frag:w1,equirect_vert:A1,equirect_frag:E1,linedashed_vert:C1,linedashed_frag:R1,meshbasic_vert:P1,meshbasic_frag:I1,meshlambert_vert:L1,meshlambert_frag:D1,meshmatcap_vert:U1,meshmatcap_frag:N1,meshnormal_vert:F1,meshnormal_frag:B1,meshphong_vert:O1,meshphong_frag:z1,meshphysical_vert:k1,meshphysical_frag:V1,meshtoon_vert:G1,meshtoon_frag:H1,points_vert:W1,points_frag:X1,shadow_vert:q1,shadow_frag:Y1,sprite_vert:Z1,sprite_frag:J1},Ue={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ti={basic:{uniforms:An([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:An([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new je(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:An([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:An([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:An([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new je(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:An([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:An([Ue.points,Ue.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:An([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:An([Ue.common,Ue.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:An([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:An([Ue.sprite,Ue.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:An([Ue.common,Ue.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:An([Ue.lights,Ue.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ti.physical={uniforms:An([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Ol={r:0,b:0,g:0},Hs=new ai,$1=new St;function K1(n,e,t,i,s,r,o){let a=new je(0),l=r===!0?0:1,c,h,u=null,m=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1,B=g(x);B===null?d(a,l):B&&B.isColor&&(d(B,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,y){let B=g(y);B&&(B.isCubeTexture||B.mapping===To)?(h===void 0&&(h=new et(new Dt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Gs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hs.copy(y.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),h.material.uniforms.envMap.value=B,h.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(Hs)),h.material.toneMapped=wt.getTransfer(B.colorSpace)!==Bt,(u!==B||m!==B.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=B,m=B.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):B&&B.isTexture&&(c===void 0&&(c=new et(new At(2,2),new $t({name:"BackgroundMaterial",uniforms:Gs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=B,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=wt.getTransfer(B.colorSpace)!==Bt,B.matrixAutoUpdate===!0&&B.updateMatrix(),c.material.uniforms.uvTransform.value.copy(B.matrix),(u!==B||m!==B.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=B,m=B.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,y){x.getRGB(Ol,Eh(n)),i.buffers.color.setClear(Ol.r,Ol.g,Ol.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:v,addToRenderList:p,dispose:M}}function j1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(_,R,X,O,G){let K=!1,$=u(O,X,R);r!==$&&(r=$,c(r.object)),K=f(_,O,X,G),K&&g(_,O,X,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(_,R,X,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,R,X){let O=X.wireframe===!0,G=i[_.id];G===void 0&&(G={},i[_.id]=G);let K=G[R.id];K===void 0&&(K={},G[R.id]=K);let $=K[O];return $===void 0&&($=m(l()),K[O]=$),$}function m(_){let R=[],X=[],O=[];for(let G=0;G<t;G++)R[G]=0,X[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:X,attributeDivisors:O,object:_,attributes:{},index:null}}function f(_,R,X,O){let G=r.attributes,K=R.attributes,$=0,oe=X.getAttributes();for(let W in oe)if(oe[W].location>=0){let le=G[W],re=K[W];if(re===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),le===void 0||le.attribute!==re||re&&le.data!==re.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function g(_,R,X,O){let G={},K=R.attributes,$=0,oe=X.getAttributes();for(let W in oe)if(oe[W].location>=0){let le=K[W];le===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(le=_.instanceColor));let re={};re.attribute=le,le&&le.data&&(re.data=le.data),G[W]=re,$++}r.attributes=G,r.attributesNum=$,r.index=O}function v(){let _=r.newAttributes;for(let R=0,X=_.length;R<X;R++)_[R]=0}function p(_){d(_,0)}function d(_,R){let X=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;X[_]=1,O[_]===0&&(n.enableVertexAttribArray(_),O[_]=1),G[_]!==R&&(n.vertexAttribDivisor(_,R),G[_]=R)}function M(){let _=r.newAttributes,R=r.enabledAttributes;for(let X=0,O=R.length;X<O;X++)R[X]!==_[X]&&(n.disableVertexAttribArray(X),R[X]=0)}function x(_,R,X,O,G,K,$){$===!0?n.vertexAttribIPointer(_,R,X,G,K):n.vertexAttribPointer(_,R,X,O,G,K)}function y(_,R,X,O){v();let G=O.attributes,K=X.getAttributes(),$=R.defaultAttributeValues;for(let oe in K){let W=K[oe];if(W.location>=0){let ue=G[oe];if(ue===void 0&&(oe==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),oe==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor)),ue!==void 0){let le=ue.normalized,re=ue.itemSize,ye=e.get(ue);if(ye===void 0)continue;let ae=ye.buffer,V=ye.type,se=ye.bytesPerElement,de=V===n.INT||V===n.UNSIGNED_INT||ue.gpuType===sl;if(ue.isInterleavedBufferAttribute){let te=ue.data,Re=te.stride,De=ue.offset;if(te.isInstancedInterleavedBuffer){for(let Ee=0;Ee<W.locationSize;Ee++)d(W.location+Ee,te.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ee=0;Ee<W.locationSize;Ee++)p(W.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Ee=0;Ee<W.locationSize;Ee++)x(W.location+Ee,re/W.locationSize,V,le,Re*se,(De+re/W.locationSize*Ee)*se,de)}else{if(ue.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)d(W.location+te,ue.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let te=0;te<W.locationSize;te++)p(W.location+te);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let te=0;te<W.locationSize;te++)x(W.location+te,re/W.locationSize,V,le,re*se,re/W.locationSize*te*se,de)}}else if($!==void 0){let le=$[oe];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(W.location,le);break;case 3:n.vertexAttrib3fv(W.location,le);break;case 4:n.vertexAttrib4fv(W.location,le);break;default:n.vertexAttrib1fv(W.location,le)}}}}M()}function B(){I();for(let _ in i){let R=i[_];for(let X in R){let O=R[X];for(let G in O)h(O[G].object),delete O[G];delete R[X]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let R=i[_.id];for(let X in R){let O=R[X];for(let G in O)h(O[G].object),delete O[G];delete R[X]}delete i[_.id]}function F(_){for(let R in i){let X=i[R];if(X[_.id]===void 0)continue;let O=X[_.id];for(let G in O)h(O[G].object),delete O[G];delete X[_.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:B,releaseStatesOfGeometry:E,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function Q1(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,m){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],m[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,m,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*m[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ev(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==$n&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let I=F===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Fn&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==hi&&!I)}function l(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:B,maxSamples:E}}function tv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Xn,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let f=u.length!==0||m||i!==0||s;return s=m,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){t=h(u,m,0)},this.setState=function(u,m,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:i,x=M*4,y=d.clippingState||null;l.value=y,y=h(g,m,x,f);for(let B=0;B!==x;++B)y[B]=t[B];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,m,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let d=f+v*4,M=m.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,y=f;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function nv(n){let e=new WeakMap;function t(o,a){return a===tl?o.mapping=Bs:a===nl&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tl||a===nl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new br(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Rr=4,cf=[.125,.215,.35,.446,.526,.582],qs=20,Lh=new Us,hf=new je,Dh=null,Uh=0,Nh=0,Fh=!1,Xs=(1+Math.sqrt(5))/2,Cr=1/Xs,uf=[new U(-Xs,Cr,0),new U(Xs,Cr,0),new U(-Cr,0,Xs),new U(Cr,0,Xs),new U(0,Xs,-Cr),new U(0,Xs,Cr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Dh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dh,Uh,Nh),this._renderer.xr.enabled=Fh,e.scissorTest=!1,zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Si,format:$n,colorSpace:Es,depthBuffer:!1},s=df(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(r)),this._blurMaterial=sv(r,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Lh)}_sceneToCubeUV(e,t,i,s){let a=new dn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,m=h.toneMapping;h.getClearColor(hf),h.toneMapping=Ki,h.autoClear=!1;let f=new Yn({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),g=new et(new Dt,f),v=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(hf),v=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):M===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let x=this._cubeSize;zl(s,M*x,d>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=m,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Bs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;zl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Lh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uf[(s-r-1)%uf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new et(this._lodPlanes[s],c),m=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qs-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):qs;p>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${qs}`);let d=[],M=0;for(let F=0;F<qs;++F){let I=F/v,b=Math.exp(-I*I/2);d.push(b),F===0?M+=b:F<p&&(M+=2*b)}for(let F=0;F<d.length;F++)d[F]=d[F]/M;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:x}=this;m.dTheta.value=g,m.mipInt.value=x-i;let y=this._sizeLods[s],B=3*y*(s>x-Rr?s-x+Rr:0),E=4*(this._cubeSize-y);zl(t,B,E,3*y,2*y),l.setRenderTarget(t),l.render(u,Lh)}};function iv(n){let e=[],t=[],i=[],s=n,r=n-Rr+1+cf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Rr?l=cf[o-n+Rr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,m=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,p=2,d=1,M=new Float32Array(v*g*f),x=new Float32Array(p*g*f),y=new Float32Array(d*g*f);for(let E=0;E<f;E++){let F=E%3*2/3-1,I=E>2?0:-1,b=[F,I,0,F+2/3,I,0,F+2/3,I+1,0,F,I,0,F+2/3,I+1,0,F,I+1,0];M.set(b,v*g*E),x.set(m,p*g*E);let _=[E,E,E,E,E,E];y.set(_,d*g*E)}let B=new Pt;B.setAttribute("position",new en(M,v)),B.setAttribute("uv",new en(x,p)),B.setAttribute("faceIndex",new en(y,d)),e.push(B),s>Rr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function df(n,e,t){let i=new qn(n,e,t);return i.texture.mapping=To,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function sv(n,e,t){let i=new Float32Array(qs),s=new U(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function ff(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function pf(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function rv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===tl||l===nl,h=l===Bs||l===Os;if(c||h){let u=e.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Ir(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ir(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ov(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function av(n,e,t,i){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(e.remove(f),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function l(u){let m=u.attributes;for(let f in m)e.update(m[f],n.ARRAY_BUFFER)}function c(u){let m=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let x=0,y=M.length;x<y;x+=3){let B=M[x+0],E=M[x+1],F=M[x+2];m.push(B,E,E,F,F,B)}}else if(g!==void 0){let M=g.array;v=g.version;for(let x=0,y=M.length/3-1;x<y;x+=3){let B=x+0,E=x+1,F=x+2;m.push(B,E,E,F,F,B)}}else return;let p=new(Ah(m)?io:no)(m,1);p.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,p)}function h(u){let m=r.get(u);if(m){let f=u.index;f!==null&&m.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function lv(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,f){n.drawElements(i,f,r,m*o),t.update(f,i,1)}function c(m,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,m*o,g),t.update(f,i,g))}function h(m,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,g);let p=0;for(let d=0;d<g;d++)p+=f[d];t.update(p,i,1)}function u(m,f,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<m.length;d++)c(m[d]/o,f[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,m,0,v,0,g);let d=0;for(let M=0;M<g;M++)d+=f[M]*v[M];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function hv(n,e,t){let i=new WeakMap,s=new Ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=i.get(a);if(m===void 0||m.count!==u){let b=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,B=1;y>e.maxTextureSize&&(B=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*B*4*u),F=new to(E,y,B,u);F.type=hi,F.needsUpdate=!0;let I=x*4;for(let _=0;_<u;_++){let R=p[_],X=d[_],O=M[_],G=y*B*4*_;for(let K=0;K<R.count;K++){let $=K*I;f===!0&&(s.fromBufferAttribute(R,K),E[G+$+0]=s.x,E[G+$+1]=s.y,E[G+$+2]=s.z,E[G+$+3]=0),g===!0&&(s.fromBufferAttribute(X,K),E[G+$+4]=s.x,E[G+$+5]=s.y,E[G+$+6]=s.z,E[G+$+7]=0),v===!0&&(s.fromBufferAttribute(O,K),E[G+$+8]=s.x,E[G+$+9]=s.y,E[G+$+10]=s.z,E[G+$+11]=O.itemSize===4?s.w:1)}}m={count:u,texture:F,size:new Se(y,B)},i.set(a,m),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function uv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Df=new bn,mf=new Ps(1,1),Uf=new to,Nf=new Aa,Ff=new ro,gf=[],vf=[],yf=new Float32Array(16),xf=new Float32Array(9),_f=new Float32Array(4);function Lr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gl(n,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;_f.set(i),n.uniformMatrix2fv(this.addr,!1,_f),an(t,i)}}function vv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;xf.set(i),n.uniformMatrix3fv(this.addr,!1,xf),an(t,i)}}function yv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;yf.set(i),n.uniformMatrix4fv(this.addr,!1,yf),an(t,i)}}function xv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function Sv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function Ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mf.compareFunction=Sh,r=mf):r=Df,t.setTexture2D(e||r,s)}function Cv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Nf,s)}function Rv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ff,s)}function Pv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Uf,s)}function Iv(n){switch(n){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return yv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return Tv;case 36295:return wv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Lv(n,e){n.uniform1fv(this.addr,e)}function Dv(n,e){let t=Lr(e,this.size,2);n.uniform2fv(this.addr,t)}function Uv(n,e){let t=Lr(e,this.size,3);n.uniform3fv(this.addr,t)}function Nv(n,e){let t=Lr(e,this.size,4);n.uniform4fv(this.addr,t)}function Fv(n,e){let t=Lr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bv(n,e){let t=Lr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ov(n,e){let t=Lr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zv(n,e){n.uniform1iv(this.addr,e)}function kv(n,e){n.uniform2iv(this.addr,e)}function Vv(n,e){n.uniform3iv(this.addr,e)}function Gv(n,e){n.uniform4iv(this.addr,e)}function Hv(n,e){n.uniform1uiv(this.addr,e)}function Wv(n,e){n.uniform2uiv(this.addr,e)}function Xv(n,e){n.uniform3uiv(this.addr,e)}function qv(n,e){n.uniform4uiv(this.addr,e)}function Yv(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Df,r[o])}function Zv(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nf,r[o])}function Jv(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ff,r[o])}function $v(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Uf,r[o])}function Kv(n){switch(n){case 5126:return Lv;case 35664:return Dv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Bv;case 35676:return Ov;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Vv;case 35669:case 35673:return Gv;case 5125:return Hv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return $v}}var Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Iv(t.type)}},zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kv(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Mf(n,e){n.seq.push(e),n.map[e.id]=e}function jv(n,e,t){let i=n.name,s=i.length;for(Bh.lastIndex=0;;){let r=Bh.exec(i),o=Bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mf(t,c===void 0?new Oh(a,n,e):new zh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new kh(a),Mf(t,u)),t=u}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);jv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function bf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Qv=37297,ey=0;function ty(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Sf=new dt;function ny(n){wt._getMatrix(Sf,wt.workingColorSpace,n);let e=`mat3( ${Sf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case jr:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ty(n.getShaderSource(e),o)}else return s}function iy(n,e){let t=ny(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sy(n,e){let t;switch(e){case Nd:t="Linear";break;case Fd:t="Reinhard";break;case Bd:t="Cineon";break;case el:t="ACESFilmic";break;case zd:t="AgX";break;case kd:t="Neutral";break;case Od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new U;function ry(){wt.getLuminanceCoefficients(kl);let n=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function ay(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ly(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Io(n){return n!==""}function wf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Af(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(n){return n.replace(cy,uy)}var hy=new Map;function uy(n,e){let t=mt[e];if(t===void 0){let i=hy.get(e);if(i!==void 0)t=mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Vh(t)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(n){return n.replace(dy,fy)}function fy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function py(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===qa?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function my(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case Os:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function vy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case uh:e="ENVMAP_BLENDING_MULTIPLY";break;case Dd:e="ENVMAP_BLENDING_MIX";break;case Ud:e="ENVMAP_BLENDING_ADD";break}return e}function yy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function xy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=py(t),c=my(t),h=gy(t),u=vy(t),m=yy(t),f=oy(t),g=ay(r),v=s.createProgram(),p,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),d.length>0&&(d+=`
`)):(p=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),d=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?mt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,iy("linearToOutputTexel",t.outputColorSpace),ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),o=Vh(o),o=wf(o,t),o=Af(o,t),a=Vh(a),a=wf(a,t),a=Af(a,t),o=Ef(o),a=Ef(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=M+p+o,y=M+d+a,B=bf(s,s.VERTEX_SHADER,x),E=bf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,B),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function F(R){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(B).trim(),G=s.getShaderInfoLog(E).trim(),K=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,B,E);else{let oe=Tf(s,B,"vertex"),W=Tf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+oe+`
`+W)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(O===""||G==="")&&($=!1);$&&(R.diagnostics={runnable:K,programLog:X,vertexShader:{log:O,prefix:p},fragmentShader:{log:G,prefix:d}})}s.deleteShader(B),s.deleteShader(E),I=new Pr(s,v),b=ly(s,v)}let I;this.getUniforms=function(){return I===void 0&&F(this),I};let b;this.getAttributes=function(){return b===void 0&&F(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Qv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ey++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=B,this.fragmentShader=E,this}var _y=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hh(e),t.set(e,i)),i}},Hh=class{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}};function My(n,e,t,i,s,r,o){let a=new _r,l=new Gh,c=new Set,h=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,_,R,X,O){let G=X.fog,K=O.geometry,$=b.isMeshStandardMaterial?X.environment:null,oe=(b.isMeshStandardMaterial?t:e).get(b.envMap||$),W=oe&&oe.mapping===To?oe.image.height:null,ue=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let le=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,re=le!==void 0?le.length:0,ye=0;K.morphAttributes.position!==void 0&&(ye=1),K.morphAttributes.normal!==void 0&&(ye=2),K.morphAttributes.color!==void 0&&(ye=3);let ae,V,se,de;if(ue){let rt=Ti[ue];ae=rt.vertexShader,V=rt.fragmentShader}else ae=b.vertexShader,V=b.fragmentShader,l.update(b),se=l.getVertexShaderID(b),de=l.getFragmentShaderID(b);let te=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),De=O.isInstancedMesh===!0,Ee=O.isBatchedMesh===!0,nt=!!b.map,fe=!!b.matcap,ve=!!oe,L=!!b.aoMap,Ne=!!b.lightMap,ge=!!b.bumpMap,be=!!b.normalMap,xe=!!b.displacementMap,ke=!!b.emissiveMap,we=!!b.metalnessMap,P=!!b.roughnessMap,T=b.anisotropy>0,Q=b.clearcoat>0,ce=b.dispersion>0,me=b.iridescence>0,he=b.sheen>0,Fe=b.transmission>0,Pe=T&&!!b.anisotropyMap,Le=Q&&!!b.clearcoatMap,Ge=Q&&!!b.clearcoatNormalMap,_e=Q&&!!b.clearcoatRoughnessMap,Oe=me&&!!b.iridescenceMap,$e=me&&!!b.iridescenceThicknessMap,Z=he&&!!b.sheenColorMap,S=he&&!!b.sheenRoughnessMap,D=!!b.specularMap,N=!!b.specularColorMap,J=!!b.specularIntensityMap,C=Fe&&!!b.transmissionMap,k=Fe&&!!b.thicknessMap,z=!!b.gradientMap,Y=!!b.alphaMap,ee=b.alphaTest>0,Me=!!b.alphaHash,Je=!!b.extensions,Qe=Ki;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Qe=n.toneMapping);let vt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:ae,fragmentShader:V,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&O._colorsTexture!==null,instancing:De,instancingColor:De&&O.instanceColor!==null,instancingMorph:De&&O.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Es,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:fe,envMap:ve,envMapMode:ve&&oe.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:Ne,bumpMap:ge,normalMap:be,displacementMap:m&&xe,emissiveMap:ke,normalMapObjectSpace:be&&b.normalMapType===Wd,normalMapTangentSpace:be&&b.normalMapType===bh,metalnessMap:we,roughnessMap:P,anisotropy:T,anisotropyMap:Pe,clearcoat:Q,clearcoatMap:Le,clearcoatNormalMap:Ge,clearcoatRoughnessMap:_e,dispersion:ce,iridescence:me,iridescenceMap:Oe,iridescenceThicknessMap:$e,sheen:he,sheenColorMap:Z,sheenRoughnessMap:S,specularMap:D,specularColorMap:N,specularIntensityMap:J,transmission:Fe,transmissionMap:C,thicknessMap:k,gradientMap:z,opaque:b.transparent===!1&&b.blending===Ts&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:ee,alphaHash:Me,combine:b.combine,mapUv:nt&&v(b.map.channel),aoMapUv:L&&v(b.aoMap.channel),lightMapUv:Ne&&v(b.lightMap.channel),bumpMapUv:ge&&v(b.bumpMap.channel),normalMapUv:be&&v(b.normalMap.channel),displacementMapUv:xe&&v(b.displacementMap.channel),emissiveMapUv:ke&&v(b.emissiveMap.channel),metalnessMapUv:we&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:Pe&&v(b.anisotropyMap.channel),clearcoatMapUv:Le&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Z&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:S&&v(b.sheenRoughnessMap.channel),specularMapUv:D&&v(b.specularMap.channel),specularColorMapUv:N&&v(b.specularColorMap.channel),specularIntensityMapUv:J&&v(b.specularIntensityMap.channel),transmissionMapUv:C&&v(b.transmissionMap.channel),thicknessMapUv:k&&v(b.thicknessMap.channel),alphaMapUv:Y&&v(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(be||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(nt||Y),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ye,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&wt.getTransfer(b.map.colorSpace)===Bt,decodeVideoTextureEmissive:ke&&b.emissiveMap.isVideoTexture===!0&&wt.getTransfer(b.emissiveMap.colorSpace)===Bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ot,flipSided:b.side===In,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Je&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&b.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function d(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(_,b),x(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function x(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=g[b.type],R;if(_){let X=Ti[_];R=sf.clone(X.uniforms)}else R=b.uniforms;return R}function B(b,_){let R;for(let X=0,O=h.length;X<O;X++){let G=h[X];if(G.cacheKey===_){R=G,++R.usedTimes;break}}return R===void 0&&(R=new xy(n,_,b,r),h.push(R)),R}function E(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function F(b){l.remove(b)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:B,releaseProgram:E,releaseShaderCache:F,programs:h,dispose:I}}function by(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Sy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Rf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,m,f,g,v,p){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:m,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[e]=d):(d.id=u.id,d.object=u,d.geometry=m,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=p),e++,d}function a(u,m,f,g,v,p){let d=o(u,m,f,g,v,p);f.transmission>0?i.push(d):f.transparent===!0?s.push(d):t.push(d)}function l(u,m,f,g,v,p){let d=o(u,m,f,g,v,p);f.transmission>0?i.unshift(d):f.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,m){t.length>1&&t.sort(u||Sy),i.length>1&&i.sort(m||Rf),s.length>1&&s.sort(m||Rf)}function h(){for(let u=e,m=n.length;u<m;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ty(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Pf,n.set(i,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new je};break;case"SpotLight":t={position:new U,direction:new U,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ey=0;function Cy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ry(n){let e=new wy,t=Ay(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new St,o=new St;function a(c){let h=0,u=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,v=0,p=0,d=0,M=0,x=0,y=0,B=0,E=0,F=0;c.sort(Cy);for(let b=0,_=c.length;b<_;b++){let R=c[b],X=R.color,O=R.intensity,G=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=X.r*O,u+=X.g*O,m+=X.b*O;else if(R.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(R.sh.coefficients[$],O);F++}else if(R.isDirectionalLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let oe=R.shadow,W=t.get(R);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=R.shadow.matrix,M++}i.directional[f]=$,f++}else if(R.isSpotLight){let $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(X).multiplyScalar(O),$.distance=G,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,i.spot[v]=$;let oe=R.shadow;if(R.map&&(i.spotLightMap[B]=R.map,B++,oe.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[v]=oe.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=K,y++}v++}else if(R.isRectAreaLight){let $=e.get(R);$.color.copy(X).multiplyScalar(O),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=$,p++}else if(R.isPointLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){let oe=R.shadow,W=t.get(R);W.shadowIntensity=oe.intensity,W.shadowBias=oe.bias,W.shadowNormalBias=oe.normalBias,W.shadowRadius=oe.radius,W.shadowMapSize=oe.mapSize,W.shadowCameraNear=oe.camera.near,W.shadowCameraFar=oe.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=$,g++}else if(R.isHemisphereLight){let $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(O),$.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[d]=$,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=m;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==M||I.numPointShadows!==x||I.numSpotShadows!==y||I.numSpotMaps!==B||I.numLightProbes!==F)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+B-E,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=F,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=M,I.numPointShadows=x,I.numSpotShadows=y,I.numSpotMaps=B,I.numLightProbes=F,i.version=Ey++)}function l(c,h){let u=0,m=0,f=0,g=0,v=0,p=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let x=c[d];if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(x.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(x.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=i.point[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),m++}else if(x.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function If(n){let e=new Ry(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Py(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new If(n),e.set(s,[a])):r>=o.length?(a=new If(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;function Dy(n,e,t){let i=new Sr,s=new Se,r=new Se,o=new Ft,a=new Da({depthPacking:Hd}),l=new Ua,c={},h=t.maxTextureSize,u={[Wi]:In,[In]:Wi,[Ot]:Ot},m=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Iy,fragmentShader:Ly}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new et(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let d=this.type;this.render=function(E,F,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),X=n.state;X.setBlending($i),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let O=d!==Mi&&this.type===Mi,G=d===Mi&&this.type!==Mi;for(let K=0,$=E.length;K<$;K++){let oe=E[K],W=oe.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ue=W.getFrameExtents();if(s.multiply(ue),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,W.mapSize.y=r.y)),W.map===null||O===!0||G===!0){let re=this.type!==Mi?{minFilter:Un,magFilter:Un}:{};W.map!==null&&W.map.dispose(),W.map=new qn(s.x,s.y,re),W.map.texture.name=oe.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let le=W.getViewportCount();for(let re=0;re<le;re++){let ye=W.getViewport(re);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),X.viewport(o),W.updateMatrices(oe,re),i=W.getFrustum(),y(F,I,W.camera,oe,this.type)}W.isPointLightShadow!==!0&&this.type===Mi&&M(W,I),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(b,_,R)};function M(E,F){let I=e.update(v);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new qn(s.x,s.y)),m.uniforms.shadow_pass.value=E.map.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(F,null,I,m,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(F,null,I,f,v,null)}function x(E,F,I,b){let _=null,R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)_=R;else if(_=I.isPointLight===!0?l:a,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let X=_.uuid,O=F.uuid,G=c[X];G===void 0&&(G={},c[X]=G);let K=G[O];K===void 0&&(K=_.clone(),G[O]=K,F.addEventListener("dispose",B)),_=K}if(_.visible=F.visible,_.wireframe=F.wireframe,b===Mi?_.side=F.shadowSide!==null?F.shadowSide:F.side:_.side=F.shadowSide!==null?F.shadowSide:u[F.side],_.alphaMap=F.alphaMap,_.alphaTest=F.alphaTest,_.map=F.map,_.clipShadows=F.clipShadows,_.clippingPlanes=F.clippingPlanes,_.clipIntersection=F.clipIntersection,_.displacementMap=F.displacementMap,_.displacementScale=F.displacementScale,_.displacementBias=F.displacementBias,_.wireframeLinewidth=F.wireframeLinewidth,_.linewidth=F.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let X=n.properties.get(_);X.light=I}return _}function y(E,F,I,b,_){if(E.visible===!1)return;if(E.layers.test(F.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Mi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let O=e.update(E),G=E.material;if(Array.isArray(G)){let K=O.groups;for(let $=0,oe=K.length;$<oe;$++){let W=K[$],ue=G[W.materialIndex];if(ue&&ue.visible){let le=x(E,ue,b,_);E.onBeforeShadow(n,E,F,I,O,le,W),n.renderBufferDirect(I,null,O,le,E,W),E.onAfterShadow(n,E,F,I,O,le,W)}}}else if(G.visible){let K=x(E,G,b,_);E.onBeforeShadow(n,E,F,I,O,K,null),n.renderBufferDirect(I,null,O,K,E,null),E.onAfterShadow(n,E,F,I,O,K,null)}}let X=E.children;for(let O=0,G=X.length;O<G;O++)y(X[O],F,I,b,_)}function B(E){E.target.removeEventListener("dispose",B);for(let I in c){let b=c[I],_=E.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var Uy={[Ya]:Za,[Ja]:ja,[$a]:Qa,[ws]:Ka,[Za]:Ya,[ja]:Ja,[Qa]:$a,[Ka]:ws};function Ny(n,e){function t(){let C=!1,k=new Ft,z=null,Y=new Ft(0,0,0,0);return{setMask:function(ee){z!==ee&&!C&&(n.colorMask(ee,ee,ee,ee),z=ee)},setLocked:function(ee){C=ee},setClear:function(ee,Me,Je,Qe,vt){vt===!0&&(ee*=Qe,Me*=Qe,Je*=Qe),k.set(ee,Me,Je,Qe),Y.equals(k)===!1&&(n.clearColor(ee,Me,Je,Qe),Y.copy(k))},reset:function(){C=!1,z=null,Y.set(-1,0,0,0)}}}function i(){let C=!1,k=!1,z=null,Y=null,ee=null;return{setReversed:function(Me){if(k!==Me){let Je=e.get("EXT_clip_control");k?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let Qe=ee;ee=null,this.setClear(Qe)}k=Me},getReversed:function(){return k},setTest:function(Me){Me?te(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(Me){z!==Me&&!C&&(n.depthMask(Me),z=Me)},setFunc:function(Me){if(k&&(Me=Uy[Me]),Y!==Me){switch(Me){case Ya:n.depthFunc(n.NEVER);break;case Za:n.depthFunc(n.ALWAYS);break;case Ja:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Ka:n.depthFunc(n.GEQUAL);break;case ja:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=Me}},setLocked:function(Me){C=Me},setClear:function(Me){ee!==Me&&(k&&(Me=1-Me),n.clearDepth(Me),ee=Me)},reset:function(){C=!1,z=null,Y=null,ee=null,k=!1}}}function s(){let C=!1,k=null,z=null,Y=null,ee=null,Me=null,Je=null,Qe=null,vt=null;return{setTest:function(rt){C||(rt?te(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(rt){k!==rt&&!C&&(n.stencilMask(rt),k=rt)},setFunc:function(rt,kt,it){(z!==rt||Y!==kt||ee!==it)&&(n.stencilFunc(rt,kt,it),z=rt,Y=kt,ee=it)},setOp:function(rt,kt,it){(Me!==rt||Je!==kt||Qe!==it)&&(n.stencilOp(rt,kt,it),Me=rt,Je=kt,Qe=it)},setLocked:function(rt){C=rt},setClear:function(rt){vt!==rt&&(n.clearStencil(rt),vt=rt)},reset:function(){C=!1,k=null,z=null,Y=null,ee=null,Me=null,Je=null,Qe=null,vt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},m=new WeakMap,f=[],g=null,v=!1,p=null,d=null,M=null,x=null,y=null,B=null,E=null,F=new je(0,0,0),I=0,b=!1,_=null,R=null,X=null,O=null,G=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,oe=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=oe>=1):W.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=oe>=2);let ue=null,le={},re=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),ae=new Ft().fromArray(re),V=new Ft().fromArray(ye);function se(C,k,z,Y){let ee=new Uint8Array(4),Me=n.createTexture();n.bindTexture(C,Me),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<z;Je++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(k,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(k+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return Me}let de={};de[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(ws),ge(!1),be(ah),te(n.CULL_FACE),L($i);function te(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Re(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function De(C,k){return u[C]!==k?(n.bindFramebuffer(C,k),u[C]=k,C===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=k),C===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=k),!0):!1}function Ee(C,k){let z=f,Y=!1;if(C){z=m.get(k),z===void 0&&(z=[],m.set(k,z));let ee=C.textures;if(z.length!==ee.length||z[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Je=ee.length;Me<Je;Me++)z[Me]=n.COLOR_ATTACHMENT0+Me;z.length=ee.length,Y=!0}}else z[0]!==n.BACK&&(z[0]=n.BACK,Y=!0);Y&&n.drawBuffers(z)}function nt(C){return g!==C?(n.useProgram(C),g=C,!0):!1}let fe={[ls]:n.FUNC_ADD,[gd]:n.FUNC_SUBTRACT,[vd]:n.FUNC_REVERSE_SUBTRACT};fe[yd]=n.MIN,fe[xd]=n.MAX;let ve={[_d]:n.ZERO,[Md]:n.ONE,[bd]:n.SRC_COLOR,[_a]:n.SRC_ALPHA,[Cd]:n.SRC_ALPHA_SATURATE,[Ad]:n.DST_COLOR,[Td]:n.DST_ALPHA,[Sd]:n.ONE_MINUS_SRC_COLOR,[Ma]:n.ONE_MINUS_SRC_ALPHA,[Ed]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[Rd]:n.CONSTANT_COLOR,[Pd]:n.ONE_MINUS_CONSTANT_COLOR,[Id]:n.CONSTANT_ALPHA,[Ld]:n.ONE_MINUS_CONSTANT_ALPHA};function L(C,k,z,Y,ee,Me,Je,Qe,vt,rt){if(C===$i){v===!0&&(Re(n.BLEND),v=!1);return}if(v===!1&&(te(n.BLEND),v=!0),C!==md){if(C!==p||rt!==b){if((d!==ls||y!==ls)&&(n.blendEquation(n.FUNC_ADD),d=ls,y=ls),rt)switch(C){case Ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFunc(n.ONE,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}M=null,x=null,B=null,E=null,F.set(0,0,0),I=0,p=C,b=rt}return}ee=ee||k,Me=Me||z,Je=Je||Y,(k!==d||ee!==y)&&(n.blendEquationSeparate(fe[k],fe[ee]),d=k,y=ee),(z!==M||Y!==x||Me!==B||Je!==E)&&(n.blendFuncSeparate(ve[z],ve[Y],ve[Me],ve[Je]),M=z,x=Y,B=Me,E=Je),(Qe.equals(F)===!1||vt!==I)&&(n.blendColor(Qe.r,Qe.g,Qe.b,vt),F.copy(Qe),I=vt),p=C,b=!1}function Ne(C,k){C.side===Ot?Re(n.CULL_FACE):te(n.CULL_FACE);let z=C.side===In;k&&(z=!z),ge(z),C.blending===Ts&&C.transparent===!1?L($i):L(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let Y=C.stencilWrite;a.setTest(Y),Y&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ke(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(C){_!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),_=C)}function be(C){C!==fd?(te(n.CULL_FACE),C!==R&&(C===ah?n.cullFace(n.BACK):C===pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),R=C}function xe(C){C!==X&&($&&n.lineWidth(C),X=C)}function ke(C,k,z){C?(te(n.POLYGON_OFFSET_FILL),(O!==k||G!==z)&&(n.polygonOffset(k,z),O=k,G=z)):Re(n.POLYGON_OFFSET_FILL)}function we(C){C?te(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function P(C){C===void 0&&(C=n.TEXTURE0+K-1),ue!==C&&(n.activeTexture(C),ue=C)}function T(C,k,z){z===void 0&&(ue===null?z=n.TEXTURE0+K-1:z=ue);let Y=le[z];Y===void 0&&(Y={type:void 0,texture:void 0},le[z]=Y),(Y.type!==C||Y.texture!==k)&&(ue!==z&&(n.activeTexture(z),ue=z),n.bindTexture(C,k||de[C]),Y.type=C,Y.texture=k)}function Q(){let C=le[ue];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ce(){try{n.compressedTexImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function he(){try{n.texSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Fe(){try{n.texSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Le(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ge(){try{n.texStorage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _e(){try{n.texStorage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Oe(){try{n.texImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function $e(){try{n.texImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Z(C){ae.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),ae.copy(C))}function S(C){V.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),V.copy(C))}function D(C,k){let z=c.get(k);z===void 0&&(z=new WeakMap,c.set(k,z));let Y=z.get(C);Y===void 0&&(Y=n.getUniformBlockIndex(k,C.name),z.set(C,Y))}function N(C,k){let Y=c.get(k).get(C);l.get(k)!==Y&&(n.uniformBlockBinding(k,Y,C.__bindingPointIndex),l.set(k,Y))}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,le={},u={},m=new WeakMap,f=[],g=null,v=!1,p=null,d=null,M=null,x=null,y=null,B=null,E=null,F=new je(0,0,0),I=0,b=!1,_=null,R=null,X=null,O=null,G=null,ae.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:Re,bindFramebuffer:De,drawBuffers:Ee,useProgram:nt,setBlending:L,setMaterial:Ne,setFlipSided:ge,setCullFace:be,setLineWidth:xe,setPolygonOffset:ke,setScissorTest:we,activeTexture:P,bindTexture:T,unbindTexture:Q,compressedTexImage2D:ce,compressedTexImage3D:me,texImage2D:Oe,texImage3D:$e,updateUBOMapping:D,uniformBlockBinding:N,texStorage2D:Ge,texStorage3D:_e,texSubImage2D:he,texSubImage3D:Fe,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Le,scissor:Z,viewport:S,reset:J}}function Fy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return f?new OffscreenCanvas(P,T):xr("canvas")}function v(P,T,Q){let ce=1,me=we(P);if((me.width>Q||me.height>Q)&&(ce=Q/Math.max(me.width,me.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let he=Math.floor(ce*me.width),Fe=Math.floor(ce*me.height);u===void 0&&(u=g(he,Fe));let Pe=T?g(he,Fe):u;return Pe.width=he,Pe.height=Fe,Pe.getContext("2d").drawImage(P,0,0,he,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+he+"x"+Fe+")."),Pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,T,Q,ce,me=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let he=T;if(T===n.RED&&(Q===n.FLOAT&&(he=n.R32F),Q===n.HALF_FLOAT&&(he=n.R16F),Q===n.UNSIGNED_BYTE&&(he=n.R8)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(he=n.R8UI),Q===n.UNSIGNED_SHORT&&(he=n.R16UI),Q===n.UNSIGNED_INT&&(he=n.R32UI),Q===n.BYTE&&(he=n.R8I),Q===n.SHORT&&(he=n.R16I),Q===n.INT&&(he=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(he=n.RG32F),Q===n.HALF_FLOAT&&(he=n.RG16F),Q===n.UNSIGNED_BYTE&&(he=n.RG8)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(he=n.RG8UI),Q===n.UNSIGNED_SHORT&&(he=n.RG16UI),Q===n.UNSIGNED_INT&&(he=n.RG32UI),Q===n.BYTE&&(he=n.RG8I),Q===n.SHORT&&(he=n.RG16I),Q===n.INT&&(he=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(he=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(he=n.RGB16UI),Q===n.UNSIGNED_INT&&(he=n.RGB32UI),Q===n.BYTE&&(he=n.RGB8I),Q===n.SHORT&&(he=n.RGB16I),Q===n.INT&&(he=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),Q===n.UNSIGNED_INT&&(he=n.RGBA32UI),Q===n.BYTE&&(he=n.RGBA8I),Q===n.SHORT&&(he=n.RGBA16I),Q===n.INT&&(he=n.RGBA32I)),T===n.RGB&&Q===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),T===n.RGBA){let Fe=me?jr:wt.getTransfer(ce);Q===n.FLOAT&&(he=n.RGBA32F),Q===n.HALF_FLOAT&&(he=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(he=Fe===Bt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function y(P,T){let Q;return P?T===null||T===bi||T===zs?Q=n.DEPTH24_STENCIL8:T===hi?Q=n.DEPTH32F_STENCIL8:T===Er&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bi||T===zs?Q=n.DEPTH_COMPONENT24:T===hi?Q=n.DEPTH_COMPONENT32F:T===Er&&(Q=n.DEPTH_COMPONENT16),Q}function B(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){let T=P.target;T.removeEventListener("dispose",E),I(T),T.isVideoTexture&&h.delete(T)}function F(P){let T=P.target;T.removeEventListener("dispose",F),_(T)}function I(P){let T=i.get(P);if(T.__webglInit===void 0)return;let Q=P.source,ce=m.get(Q);if(ce){let me=ce[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&b(P),Object.keys(ce).length===0&&m.delete(Q)}i.remove(P)}function b(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let Q=P.source,ce=m.get(Q);delete ce[T.__cacheKey],o.memory.textures--}function _(P){let T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let me=0;me<T.__webglFramebuffer[ce].length;me++)n.deleteFramebuffer(T.__webglFramebuffer[ce][me]);else n.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ce]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=P.textures;for(let ce=0,me=Q.length;ce<me;ce++){let he=i.get(Q[ce]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),o.memory.textures--),i.remove(Q[ce])}i.remove(P)}let R=0;function X(){R=0}function O(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function G(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function K(P,T){let Q=i.get(P);if(P.isVideoTexture&&xe(P),P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){let ce=P.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Q,P,T);return}}t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function $(P,T){let Q=i.get(P);if(P.version>0&&Q.__version!==P.version){V(Q,P,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function oe(P,T){let Q=i.get(P);if(P.version>0&&Q.__version!==P.version){V(Q,P,T);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function W(P,T){let Q=i.get(P);if(P.version>0&&Q.__version!==P.version){se(Q,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}let ue={[vi]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[ba]:n.MIRRORED_REPEAT},le={[Un]:n.NEAREST,[Vd]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[il]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},re={[Xd]:n.NEVER,[Kd]:n.ALWAYS,[qd]:n.LESS,[Sh]:n.LEQUAL,[Yd]:n.EQUAL,[$d]:n.GEQUAL,[Zd]:n.GREATER,[Jd]:n.NOTEQUAL};function ye(P,T){if(T.type===hi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===vn||T.magFilter===il||T.magFilter===wo||T.magFilter===ps||T.minFilter===vn||T.minFilter===il||T.minFilter===wo||T.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ue[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ue[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ue[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,le[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,le[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Un||T.minFilter!==wo&&T.minFilter!==ps||T.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ae(P,T){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));let ce=T.source,me=m.get(ce);me===void 0&&(me={},m.set(ce,me));let he=G(T);if(he!==P.__cacheKey){me[he]===void 0&&(me[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),me[he].usedTimes++;let Fe=me[P.__cacheKey];Fe!==void 0&&(me[P.__cacheKey].usedTimes--,Fe.usedTimes===0&&b(T)),P.__cacheKey=he,P.__webglTexture=me[he].texture}return Q}function V(P,T,Q){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);let me=ae(P,T),he=T.source;t.bindTexture(ce,P.__webglTexture,n.TEXTURE0+Q);let Fe=i.get(he);if(he.version!==Fe.__version||me===!0){t.activeTexture(n.TEXTURE0+Q);let Pe=wt.getPrimaries(wt.workingColorSpace),Le=T.colorSpace===Gn?null:wt.getPrimaries(T.colorSpace),Ge=T.colorSpace===Gn||Pe===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let _e=v(T.image,!1,s.maxTextureSize);_e=ke(T,_e);let Oe=r.convert(T.format,T.colorSpace),$e=r.convert(T.type),Z=x(T.internalFormat,Oe,$e,T.colorSpace,T.isVideoTexture);ye(ce,T);let S,D=T.mipmaps,N=T.isVideoTexture!==!0,J=Fe.__version===void 0||me===!0,C=he.dataReady,k=B(T,_e);if(T.isDepthTexture)Z=y(T.format===As,T.type),J&&(N?t.texStorage2D(n.TEXTURE_2D,1,Z,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,Z,_e.width,_e.height,0,Oe,$e,null));else if(T.isDataTexture)if(D.length>0){N&&J&&t.texStorage2D(n.TEXTURE_2D,k,Z,D[0].width,D[0].height);for(let z=0,Y=D.length;z<Y;z++)S=D[z],N?C&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,S.width,S.height,Oe,$e,S.data):t.texImage2D(n.TEXTURE_2D,z,Z,S.width,S.height,0,Oe,$e,S.data);T.generateMipmaps=!1}else N?(J&&t.texStorage2D(n.TEXTURE_2D,k,Z,_e.width,_e.height),C&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,Oe,$e,_e.data)):t.texImage2D(n.TEXTURE_2D,0,Z,_e.width,_e.height,0,Oe,$e,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&J&&t.texStorage3D(n.TEXTURE_2D_ARRAY,k,Z,D[0].width,D[0].height,_e.depth);for(let z=0,Y=D.length;z<Y;z++)if(S=D[z],T.format!==$n)if(Oe!==null)if(N){if(C)if(T.layerUpdates.size>0){let ee=Ih(S.width,S.height,T.format,T.type);for(let Me of T.layerUpdates){let Je=S.data.subarray(Me*ee/S.data.BYTES_PER_ELEMENT,(Me+1)*ee/S.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,Me,S.width,S.height,1,Oe,Je)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,S.width,S.height,_e.depth,Oe,S.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,z,Z,S.width,S.height,_e.depth,0,S.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?C&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,S.width,S.height,_e.depth,Oe,$e,S.data):t.texImage3D(n.TEXTURE_2D_ARRAY,z,Z,S.width,S.height,_e.depth,0,Oe,$e,S.data)}else{N&&J&&t.texStorage2D(n.TEXTURE_2D,k,Z,D[0].width,D[0].height);for(let z=0,Y=D.length;z<Y;z++)S=D[z],T.format!==$n?Oe!==null?N?C&&t.compressedTexSubImage2D(n.TEXTURE_2D,z,0,0,S.width,S.height,Oe,S.data):t.compressedTexImage2D(n.TEXTURE_2D,z,Z,S.width,S.height,0,S.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?C&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,S.width,S.height,Oe,$e,S.data):t.texImage2D(n.TEXTURE_2D,z,Z,S.width,S.height,0,Oe,$e,S.data)}else if(T.isDataArrayTexture)if(N){if(J&&t.texStorage3D(n.TEXTURE_2D_ARRAY,k,Z,_e.width,_e.height,_e.depth),C)if(T.layerUpdates.size>0){let z=Ih(_e.width,_e.height,T.format,T.type);for(let Y of T.layerUpdates){let ee=_e.data.subarray(Y*z/_e.data.BYTES_PER_ELEMENT,(Y+1)*z/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,_e.width,_e.height,1,Oe,$e,ee)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Oe,$e,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,_e.width,_e.height,_e.depth,0,Oe,$e,_e.data);else if(T.isData3DTexture)N?(J&&t.texStorage3D(n.TEXTURE_3D,k,Z,_e.width,_e.height,_e.depth),C&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Oe,$e,_e.data)):t.texImage3D(n.TEXTURE_3D,0,Z,_e.width,_e.height,_e.depth,0,Oe,$e,_e.data);else if(T.isFramebufferTexture){if(J)if(N)t.texStorage2D(n.TEXTURE_2D,k,Z,_e.width,_e.height);else{let z=_e.width,Y=_e.height;for(let ee=0;ee<k;ee++)t.texImage2D(n.TEXTURE_2D,ee,Z,z,Y,0,Oe,$e,null),z>>=1,Y>>=1}}else if(D.length>0){if(N&&J){let z=we(D[0]);t.texStorage2D(n.TEXTURE_2D,k,Z,z.width,z.height)}for(let z=0,Y=D.length;z<Y;z++)S=D[z],N?C&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,Oe,$e,S):t.texImage2D(n.TEXTURE_2D,z,Z,Oe,$e,S);T.generateMipmaps=!1}else if(N){if(J){let z=we(_e);t.texStorage2D(n.TEXTURE_2D,k,Z,z.width,z.height)}C&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe,$e,_e)}else t.texImage2D(n.TEXTURE_2D,0,Z,Oe,$e,_e);p(T)&&d(ce),Fe.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function se(P,T,Q){if(T.image.length!==6)return;let ce=ae(P,T),me=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Q);let he=i.get(me);if(me.version!==he.__version||ce===!0){t.activeTexture(n.TEXTURE0+Q);let Fe=wt.getPrimaries(wt.workingColorSpace),Pe=T.colorSpace===Gn?null:wt.getPrimaries(T.colorSpace),Le=T.colorSpace===Gn||Fe===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ge=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,Oe=[];for(let Y=0;Y<6;Y++)!Ge&&!_e?Oe[Y]=v(T.image[Y],!0,s.maxCubemapSize):Oe[Y]=_e?T.image[Y].image:T.image[Y],Oe[Y]=ke(T,Oe[Y]);let $e=Oe[0],Z=r.convert(T.format,T.colorSpace),S=r.convert(T.type),D=x(T.internalFormat,Z,S,T.colorSpace),N=T.isVideoTexture!==!0,J=he.__version===void 0||ce===!0,C=me.dataReady,k=B(T,$e);ye(n.TEXTURE_CUBE_MAP,T);let z;if(Ge){N&&J&&t.texStorage2D(n.TEXTURE_CUBE_MAP,k,D,$e.width,$e.height);for(let Y=0;Y<6;Y++){z=Oe[Y].mipmaps;for(let ee=0;ee<z.length;ee++){let Me=z[ee];T.format!==$n?Z!==null?N?C&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee,0,0,Me.width,Me.height,Z,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee,D,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee,0,0,Me.width,Me.height,Z,S,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee,D,Me.width,Me.height,0,Z,S,Me.data)}}}else{if(z=T.mipmaps,N&&J){z.length>0&&k++;let Y=we(Oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,k,D,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(_e){N?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Oe[Y].width,Oe[Y].height,Z,S,Oe[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,D,Oe[Y].width,Oe[Y].height,0,Z,S,Oe[Y].data);for(let ee=0;ee<z.length;ee++){let Je=z[ee].image[Y].image;N?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee+1,0,0,Je.width,Je.height,Z,S,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee+1,D,Je.width,Je.height,0,Z,S,Je.data)}}else{N?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Z,S,Oe[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,D,Z,S,Oe[Y]);for(let ee=0;ee<z.length;ee++){let Me=z[ee];N?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee+1,0,0,Z,S,Me.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee+1,D,Z,S,Me.image[Y])}}}p(T)&&d(n.TEXTURE_CUBE_MAP),he.__version=me.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function de(P,T,Q,ce,me,he){let Fe=r.convert(Q.format,Q.colorSpace),Pe=r.convert(Q.type),Le=x(Q.internalFormat,Fe,Pe,Q.colorSpace),Ge=i.get(T),_e=i.get(Q);if(_e.__renderTarget=T,!Ge.__hasExternalTextures){let Oe=Math.max(1,T.width>>he),$e=Math.max(1,T.height>>he);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,he,Le,Oe,$e,T.depth,0,Fe,Pe,null):t.texImage2D(me,he,Le,Oe,$e,0,Fe,Pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),be(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,me,_e.__webglTexture,0,ge(T)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,me,_e.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(P,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let ce=T.depthTexture,me=ce&&ce.isDepthTexture?ce.type:null,he=y(T.stencilBuffer,me),Fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=ge(T);be(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,he,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,he,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,he,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,P)}else{let ce=T.textures;for(let me=0;me<ce.length;me++){let he=ce[me],Fe=r.convert(he.format,he.colorSpace),Pe=r.convert(he.type),Le=x(he.internalFormat,Fe,Pe,he.colorSpace),Ge=ge(T);Q&&be(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Le,T.width,T.height):be(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge,Le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Le,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=i.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),K(T.depthTexture,0);let me=ce.__webglTexture,he=ge(T);if(T.depthTexture.format===Ss)be(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(T.depthTexture.format===As)be(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function De(P){let T=i.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ce=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",me)};ce.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=ce}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Re(T.__webglFramebuffer,P)}else if(Q){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),te(T.__webglDepthbuffer[ce],P,!1);else{let me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,he)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),te(T.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(P,T,Q){let ce=i.get(P);T!==void 0&&de(ce.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&De(P)}function nt(P){let T=P.texture,Q=i.get(P),ce=i.get(T);P.addEventListener("dispose",F);let me=P.textures,he=P.isWebGLCubeRenderTarget===!0,Fe=me.length>1;if(Fe||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,o.memory.textures++),he){Q.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[Pe]=[];for(let Le=0;Le<T.mipmaps.length;Le++)Q.__webglFramebuffer[Pe][Le]=n.createFramebuffer()}else Q.__webglFramebuffer[Pe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)Q.__webglFramebuffer[Pe]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let Pe=0,Le=me.length;Pe<Le;Pe++){let Ge=i.get(me[Pe]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&be(P)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Pe=0;Pe<me.length;Pe++){let Le=me[Pe];Q.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[Pe]);let Ge=r.convert(Le.format,Le.colorSpace),_e=r.convert(Le.type),Oe=x(Le.internalFormat,Ge,_e,Le.colorSpace,P.isXRRenderTarget===!0),$e=ge(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,Oe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Q.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),te(Q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ye(n.TEXTURE_CUBE_MAP,T);for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)de(Q.__webglFramebuffer[Pe][Le],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Le);else de(Q.__webglFramebuffer[Pe],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);p(T)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let Pe=0,Le=me.length;Pe<Le;Pe++){let Ge=me[Pe],_e=i.get(Ge);t.bindTexture(n.TEXTURE_2D,_e.__webglTexture),ye(n.TEXTURE_2D,Ge),de(Q.__webglFramebuffer,P,Ge,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),p(Ge)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let Pe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Pe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ce.__webglTexture),ye(Pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)de(Q.__webglFramebuffer[Le],P,T,n.COLOR_ATTACHMENT0,Pe,Le);else de(Q.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,Pe,0);p(T)&&d(Pe),t.unbindTexture()}P.depthBuffer&&De(P)}function fe(P){let T=P.textures;for(let Q=0,ce=T.length;Q<ce;Q++){let me=T[Q];if(p(me)){let he=M(P),Fe=i.get(me).__webglTexture;t.bindTexture(he,Fe),d(he),t.unbindTexture()}}}let ve=[],L=[];function Ne(P){if(P.samples>0){if(be(P)===!1){let T=P.textures,Q=P.width,ce=P.height,me=n.COLOR_BUFFER_BIT,he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(P),Pe=T.length>1;if(Pe)for(let Le=0;Le<T.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Le=0;Le<T.length;Le++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Le]);let Ge=i.get(T[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,Q,ce,0,0,Q,ce,me,n.NEAREST),l===!0&&(ve.length=0,L.length=0,ve.push(n.COLOR_ATTACHMENT0+Le),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ve.push(he),L.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let Le=0;Le<T.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Le]);let Ge=i.get(T[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ge(P){return Math.min(s.maxSamples,P.samples)}function be(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function ke(P,T){let Q=P.colorSpace,ce=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Es&&Q!==Gn&&(wt.getTransfer(Q)===Bt?(ce!==$n||me!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function we(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=oe,this.setTextureCube=W,this.rebindTextures=Ee,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=de,this.useMultisampledRTT=be}function By(n,e){function t(i,s=Gn){let r,o=wt.getTransfer(s);if(i===Fn)return n.UNSIGNED_BYTE;if(i===rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fh)return n.BYTE;if(i===ph)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===sl)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===gh)return n.ALPHA;if(i===vh)return n.RGB;if(i===$n)return n.RGBA;if(i===yh)return n.LUMINANCE;if(i===xh)return n.LUMINANCE_ALPHA;if(i===Ss)return n.DEPTH_COMPONENT;if(i===As)return n.DEPTH_STENCIL;if(i===al)return n.RED;if(i===ll)return n.RED_INTEGER;if(i===_h)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===hl)return n.RGBA_INTEGER;if(i===Ao||i===Eo||i===Co||i===Ro)if(o===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ul||i===dl||i===fl||i===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===gl||i===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ml||i===gl)return o===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yl||i===xl||i===_l||i===Ml||i===bl||i===Sl||i===Tl||i===wl||i===Al||i===El||i===Cl||i===Rl||i===Pl||i===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Al)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Po||i===Ll||i===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Po)return o===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mh||i===Ul||i===Nl||i===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Oy={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&m>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:zy,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new At(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends Xi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,m=null,f=null,g=null,v=new Wh,p=t.getContextAttributes(),d=null,M=null,x=[],y=[],B=new Se,E=null,F=new dn;F.viewport=new Ft;let I=new dn;I.viewport=new Ft;let b=[F,I],_=new Wa,R=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let se=x[V];return se===void 0&&(se=new Lo,x[V]=se),se.getTargetRaySpace()},this.getControllerGrip=function(V){let se=x[V];return se===void 0&&(se=new Lo,x[V]=se),se.getGripSpace()},this.getHand=function(V){let se=x[V];return se===void 0&&(se=new Lo,x[V]=se),se.getHandSpace()};function O(V){let se=y.indexOf(V.inputSource);if(se===-1)return;let de=x[se];de!==void 0&&(de.update(V.inputSource,V.frame,c||o),de.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let V=0;V<x.length;V++){let se=y[V];se!==null&&(y[V]=null,x[V].disconnect(se))}R=null,X=null,v.reset(),e.setRenderTarget(d),f=null,m=null,u=null,s=null,M=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(B),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let de=null,te=null,Re=null;p.depth&&(Re=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=p.stencil?As:Ss,te=p.stencil?zs:bi);let De={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=new XRWebGLBinding(s,t),m=u.createProjectionLayer(De),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),M=new qn(m.textureWidth,m.textureHeight,{format:$n,type:Fn,depthTexture:new Ps(m.textureWidth,m.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}else{let de={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new qn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(V){for(let se=0;se<V.removed.length;se++){let de=V.removed[se],te=y.indexOf(de);te>=0&&(y[te]=null,x[te].disconnect(de))}for(let se=0;se<V.added.length;se++){let de=V.added[se],te=y.indexOf(de);if(te===-1){for(let De=0;De<x.length;De++)if(De>=y.length){y.push(de),te=De;break}else if(y[De]===null){y[De]=de,te=De;break}if(te===-1)break}let Re=x[te];Re&&Re.connect(de)}}let $=new U,oe=new U;function W(V,se,de){$.setFromMatrixPosition(se.matrixWorld),oe.setFromMatrixPosition(de.matrixWorld);let te=$.distanceTo(oe),Re=se.projectionMatrix.elements,De=de.projectionMatrix.elements,Ee=Re[14]/(Re[10]-1),nt=Re[14]/(Re[10]+1),fe=(Re[9]+1)/Re[5],ve=(Re[9]-1)/Re[5],L=(Re[8]-1)/Re[0],Ne=(De[8]+1)/De[0],ge=Ee*L,be=Ee*Ne,xe=te/(-L+Ne),ke=xe*-L;if(se.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ke),V.translateZ(xe),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Re[10]===-1)V.projectionMatrix.copy(se.projectionMatrix),V.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let we=Ee+xe,P=nt+xe,T=ge-ke,Q=be+(te-ke),ce=fe*nt/P*we,me=ve*nt/P*we;V.projectionMatrix.makePerspective(T,Q,ce,me,we,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ue(V,se){se===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(se.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let se=V.near,de=V.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(de=v.depthFar)),_.near=I.near=F.near=se,_.far=I.far=F.far=de,(R!==_.near||X!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,X=_.far),F.layers.mask=V.layers.mask|2,I.layers.mask=V.layers.mask|4,_.layers.mask=F.layers.mask|I.layers.mask;let te=V.parent,Re=_.cameras;ue(_,te);for(let De=0;De<Re.length;De++)ue(Re[De],te);Re.length===2?W(_,F,I):_.projectionMatrix.copy(F.projectionMatrix),le(V,_,te)};function le(V,se,de){de===null?V.matrix.copy(se.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply(se.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(se.projectionMatrix),V.projectionMatrixInverse.copy(se.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Cs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(V){l=V,m!==null&&(m.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let re=null;function ye(V,se){if(h=se.getViewerPose(c||o),g=se,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let te=!1;de.length!==_.cameras.length&&(_.cameras.length=0,te=!0);for(let De=0;De<de.length;De++){let Ee=de[De],nt=null;if(f!==null)nt=f.getViewport(Ee);else{let ve=u.getViewSubImage(m,Ee);nt=ve.viewport,De===0&&(e.setRenderTargetTextures(M,ve.colorTexture,m.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(M))}let fe=b[De];fe===void 0&&(fe=new dn,fe.layers.enable(De),fe.viewport=new Ft,b[De]=fe),fe.matrix.fromArray(Ee.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Ee.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(nt.x,nt.y,nt.width,nt.height),De===0&&(_.matrix.copy(fe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),te===!0&&_.cameras.push(fe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let De=u.getDepthInformation(de[0]);De&&De.isValid&&De.texture&&v.init(e,De,s.renderState)}}for(let de=0;de<x.length;de++){let te=y[de],Re=x[de];te!==null&&Re!==void 0&&Re.update(te,se,c||o)}re&&re(V,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let ae=new Lf;ae.setAnimationLoop(ye),this.setAnimationLoop=function(V){re=V},this.dispose=function(){}}},Ws=new ai,Vy=new St;function Gy(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Eh(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,M,x,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),m(p,d),d.isMeshPhysicalMaterial&&f(p,d,y)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,M,x):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===In&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===In&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=e.get(d),x=M.envMap,y=M.envMapRotation;x&&(p.envMap.value=x,Ws.copy(y),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),p.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(Ws)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,M,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=x*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function m(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===In&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let M=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){let y=x.program;i.uniformBlockBinding(M,y)}function c(M,x){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",p));let B=x.program;i.updateUBOMapping(M,B);let E=e.render.frame;r[M.id]!==E&&(m(M),r[M.id]=E)}function h(M){let x=u();M.__bindingPointIndex=x;let y=n.createBuffer(),B=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,B,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){let x=s[M.id],y=M.uniforms,B=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,F=y.length;E<F;E++){let I=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,_=I.length;b<_;b++){let R=I[b];if(f(R,E,b,B)===!0){let X=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],G=0;for(let K=0;K<O.length;K++){let $=O[K],oe=v($);typeof $=="number"||typeof $=="boolean"?(R.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,X+G,R.__data)):$.isMatrix3?(R.__data[0]=$.elements[0],R.__data[1]=$.elements[1],R.__data[2]=$.elements[2],R.__data[3]=0,R.__data[4]=$.elements[3],R.__data[5]=$.elements[4],R.__data[6]=$.elements[5],R.__data[7]=0,R.__data[8]=$.elements[6],R.__data[9]=$.elements[7],R.__data[10]=$.elements[8],R.__data[11]=0):($.toArray(R.__data,G),G+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,x,y,B){let E=M.value,F=x+"_"+y;if(B[F]===void 0)return typeof E=="number"||typeof E=="boolean"?B[F]=E:B[F]=E.clone(),!0;{let I=B[F];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return B[F]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(M){let x=M.uniforms,y=0,B=16;for(let F=0,I=x.length;F<I;F++){let b=Array.isArray(x[F])?x[F]:[x[F]];for(let _=0,R=b.length;_<R;_++){let X=b[_],O=Array.isArray(X.value)?X.value:[X.value];for(let G=0,K=O.length;G<K;G++){let $=O[G],oe=v($),W=y%B,ue=W%oe.boundary,le=W+ue;y+=ue,le!==0&&B-le<oe.storage&&(y+=B-le),X.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=y,y+=oe.storage}}}let E=y%B;return E>0&&(y+=B-E),M.__size=y,M.__cache={},this}function v(M){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function p(M){let x=M.target;x.removeEventListener("dispose",p);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Vl=class{constructor(e={}){let{canvas:t=jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,d=null,M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this.toneMapping=Ki,this.toneMappingExposure=1;let y=this,B=!1,E=0,F=0,I=null,b=-1,_=null,R=new Ft,X=new Ft,O=null,G=new je(0),K=0,$=t.width,oe=t.height,W=1,ue=null,le=null,re=new Ft(0,0,$,oe),ye=new Ft(0,0,$,oe),ae=!1,V=new Sr,se=!1,de=!1;this.transmissionResolutionScale=1;let te=new St,Re=new St,De=new U,Ee=new Ft,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ve(){return I===null?W:1}let L=i;function Ne(w,q){return t.getContext(w,q)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xa}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",ee,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){let q="webgl2";if(L=Ne(q,w),L===null)throw Ne(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ge,be,xe,ke,we,P,T,Q,ce,me,he,Fe,Pe,Le,Ge,_e,Oe,$e,Z,S,D,N,J,C;function k(){ge=new ov(L),ge.init(),N=new By(L,ge),be=new ev(L,ge,e,N),xe=new Ny(L,ge),be.reverseDepthBuffer&&m&&xe.buffers.depth.setReversed(!0),ke=new cv(L),we=new by,P=new Fy(L,ge,xe,we,be,N,ke),T=new nv(y),Q=new rv(y),ce=new g0(L),J=new j1(L,ce),me=new av(L,ce,ke,J),he=new uv(L,me,ce,ke),Z=new hv(L,be,P),_e=new tv(we),Fe=new My(y,T,Q,ge,be,J,_e),Pe=new Gy(y,we),Le=new Ty,Ge=new Py(ge),$e=new K1(y,T,Q,xe,he,f,l),Oe=new Dy(y,he,be),C=new Hy(L,ke,be,xe),S=new Q1(L,ge,ke),D=new lv(L,ge,ke),ke.programs=Fe.programs,y.capabilities=be,y.extensions=ge,y.properties=we,y.renderLists=Le,y.shadowMap=Oe,y.state=xe,y.info=ke}k();let z=new Xh(y,L);this.xr=z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize($,oe,!1))},this.getSize=function(w){return w.set($,oe)},this.setSize=function(w,q,ne=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,oe=q,t.width=Math.floor(w*W),t.height=Math.floor(q*W),ne===!0&&(t.style.width=w+"px",t.style.height=q+"px"),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set($*W,oe*W).floor()},this.setDrawingBufferSize=function(w,q,ne){$=w,oe=q,W=ne,t.width=Math.floor(w*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(re)},this.setViewport=function(w,q,ne,ie){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,q,ne,ie),xe.viewport(R.copy(re).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(ye)},this.setScissor=function(w,q,ne,ie){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,q,ne,ie),xe.scissor(X.copy(ye).multiplyScalar(W).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){xe.setScissorTest(ae=w)},this.setOpaqueSort=function(w){ue=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(w=!0,q=!0,ne=!0){let ie=0;if(w){let j=!1;if(I!==null){let Te=I.texture.format;j=Te===hl||Te===cl||Te===ll}if(j){let Te=I.texture.type,Be=Te===Fn||Te===bi||Te===Er||Te===zs||Te===rl||Te===ol,ze=$e.getClearColor(),Ve=$e.getClearAlpha(),st=ze.r,ot=ze.g,Ye=ze.b;Be?(g[0]=st,g[1]=ot,g[2]=Ye,g[3]=Ve,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=st,v[1]=ot,v[2]=Ye,v[3]=Ve,L.clearBufferiv(L.COLOR,0,v))}else ie|=L.COLOR_BUFFER_BIT}q&&(ie|=L.DEPTH_BUFFER_BIT),ne&&(ie|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",ee,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),$e.dispose(),Le.dispose(),Ge.dispose(),we.dispose(),T.dispose(),Q.dispose(),he.dispose(),J.dispose(),C.dispose(),Fe.dispose(),z.dispose(),z.removeEventListener("sessionstart",xt),z.removeEventListener("sessionend",Et),qe.stop()};function Y(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ee(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let w=ke.autoReset,q=Oe.enabled,ne=Oe.autoUpdate,ie=Oe.needsUpdate,j=Oe.type;k(),ke.autoReset=w,Oe.enabled=q,Oe.autoUpdate=ne,Oe.needsUpdate=ie,Oe.type=j}function Me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Je(w){let q=w.target;q.removeEventListener("dispose",Je),Qe(q)}function Qe(w){vt(w),we.remove(w)}function vt(w){let q=we.get(w).programs;q!==void 0&&(q.forEach(function(ne){Fe.releaseProgram(ne)}),w.isShaderMaterial&&Fe.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,ne,ie,j,Te){q===null&&(q=nt);let Be=j.isMesh&&j.matrixWorld.determinant()<0,ze=jt(w,q,ne,ie,j);xe.setMaterial(ie,Be);let Ve=ne.index,st=1;if(ie.wireframe===!0){if(Ve=me.getWireframeAttribute(ne),Ve===void 0)return;st=2}let ot=ne.drawRange,Ye=ne.attributes.position,at=ot.start*st,Mt=(ot.start+ot.count)*st;Te!==null&&(at=Math.max(at,Te.start*st),Mt=Math.min(Mt,(Te.start+Te.count)*st)),Ve!==null?(at=Math.max(at,0),Mt=Math.min(Mt,Ve.count)):Ye!=null&&(at=Math.max(at,0),Mt=Math.min(Mt,Ye.count));let qt=Mt-at;if(qt<0||qt===1/0)return;J.setup(j,ie,ze,ne,Ve);let Yt,_t=S;if(Ve!==null&&(Yt=ce.get(Ve),_t=D,_t.setIndex(Yt)),j.isMesh)ie.wireframe===!0?(xe.setLineWidth(ie.wireframeLinewidth*ve()),_t.setMode(L.LINES)):_t.setMode(L.TRIANGLES);else if(j.isLine){let We=ie.linewidth;We===void 0&&(We=1),xe.setLineWidth(We*ve()),j.isLineSegments?_t.setMode(L.LINES):j.isLineLoop?_t.setMode(L.LINE_LOOP):_t.setMode(L.LINE_STRIP)}else j.isPoints?_t.setMode(L.POINTS):j.isSprite&&_t.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)_t.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))_t.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let We=j._multiDrawStarts,cn=j._multiDrawCounts,bt=j._multiDrawCount,pn=Ve?ce.get(Ve).bytesPerElement:1,fi=we.get(ie).currentProgram.getUniforms();for(let Cn=0;Cn<bt;Cn++)fi.setValue(L,"_gl_DrawID",Cn),_t.render(We[Cn]/pn,cn[Cn])}else if(j.isInstancedMesh)_t.renderInstances(at,qt,j.count);else if(ne.isInstancedBufferGeometry){let We=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,cn=Math.min(ne.instanceCount,We);_t.renderInstances(at,qt,cn)}else _t.render(at,qt)};function rt(w,q,ne){w.transparent===!0&&w.side===Ot&&w.forceSinglePass===!1?(w.side=In,w.needsUpdate=!0,Vt(w,q,ne),w.side=Wi,w.needsUpdate=!0,Vt(w,q,ne),w.side=Ot):Vt(w,q,ne)}this.compile=function(w,q,ne=null){ne===null&&(ne=w),d=Ge.get(ne),d.init(q),x.push(d),ne.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),w!==ne&&w.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();let ie=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Te=j.material;if(Te)if(Array.isArray(Te))for(let Be=0;Be<Te.length;Be++){let ze=Te[Be];rt(ze,ne,j),ie.add(ze)}else rt(Te,ne,j),ie.add(Te)}),x.pop(),d=null,ie},this.compileAsync=function(w,q,ne=null){let ie=this.compile(w,q,ne);return new Promise(j=>{function Te(){if(ie.forEach(function(Be){we.get(Be).currentProgram.isReady()&&ie.delete(Be)}),ie.size===0){j(w);return}setTimeout(Te,10)}ge.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let kt=null;function it(w){kt&&kt(w)}function xt(){qe.stop()}function Et(){qe.start()}let qe=new Lf;qe.setAnimationLoop(it),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(w){kt=w,z.setAnimationLoop(w),w===null?qe.stop():qe.start()},z.addEventListener("sessionstart",xt),z.addEventListener("sessionend",Et),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(q),q=z.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,q,I),d=Ge.get(w,x.length),d.init(q),x.push(d),Re.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),V.setFromProjectionMatrix(Re),de=this.localClippingEnabled,se=_e.init(this.clippingPlanes,de),p=Le.get(w,M.length),p.init(),M.push(p),z.enabled===!0&&z.isPresenting===!0){let Te=y.xr.getDepthSensingMesh();Te!==null&&He(Te,q,-1/0,y.sortObjects)}He(w,q,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(ue,le),fe=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,fe&&$e.addToRenderList(p,w),this.info.render.frame++,se===!0&&_e.beginShadows();let ne=d.state.shadowsArray;Oe.render(ne,w,q),se===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=p.opaque,j=p.transmissive;if(d.setupLights(),q.isArrayCamera){let Te=q.cameras;if(j.length>0)for(let Be=0,ze=Te.length;Be<ze;Be++){let Ve=Te[Be];lt(ie,j,w,Ve)}fe&&$e.render(w);for(let Be=0,ze=Te.length;Be<ze;Be++){let Ve=Te[Be];ut(p,w,Ve,Ve.viewport)}}else j.length>0&&lt(ie,j,w,q),fe&&$e.render(w),ut(p,w,q);I!==null&&F===0&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(y,w,q),J.resetDefaultState(),b=-1,_=null,x.pop(),x.length>0?(d=x[x.length-1],se===!0&&_e.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function He(w,q,ne,ie){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||V.intersectsSprite(w)){ie&&Ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Re);let Be=he.update(w),ze=w.material;ze.visible&&p.push(w,Be,ze,ne,Ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||V.intersectsObject(w))){let Be=he.update(w),ze=w.material;if(ie&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ee.copy(w.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Ee.copy(Be.boundingSphere.center)),Ee.applyMatrix4(w.matrixWorld).applyMatrix4(Re)),Array.isArray(ze)){let Ve=Be.groups;for(let st=0,ot=Ve.length;st<ot;st++){let Ye=Ve[st],at=ze[Ye.materialIndex];at&&at.visible&&p.push(w,Be,at,ne,Ee.z,Ye)}}else ze.visible&&p.push(w,Be,ze,ne,Ee.z,null)}}let Te=w.children;for(let Be=0,ze=Te.length;Be<ze;Be++)He(Te[Be],q,ne,ie)}function ut(w,q,ne,ie){let j=w.opaque,Te=w.transmissive,Be=w.transparent;d.setupLightsView(ne),se===!0&&_e.setGlobalState(y.clippingPlanes,ne),ie&&xe.viewport(R.copy(ie)),j.length>0&&ct(j,q,ne),Te.length>0&&ct(Te,q,ne),Be.length>0&&ct(Be,q,ne),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function lt(w,q,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ie.id]===void 0&&(d.state.transmissionRenderTarget[ie.id]=new qn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?Si:Fn,minFilter:ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let Te=d.state.transmissionRenderTarget[ie.id],Be=ie.viewport||R;Te.setSize(Be.z*y.transmissionResolutionScale,Be.w*y.transmissionResolutionScale);let ze=y.getRenderTarget();y.setRenderTarget(Te),y.getClearColor(G),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),fe&&$e.render(ne);let Ve=y.toneMapping;y.toneMapping=Ki;let st=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),d.setupLightsView(ie),se===!0&&_e.setGlobalState(y.clippingPlanes,ie),ct(w,ne,ie),P.updateMultisampleRenderTarget(Te),P.updateRenderTargetMipmap(Te),ge.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Ye=0,at=q.length;Ye<at;Ye++){let Mt=q[Ye],qt=Mt.object,Yt=Mt.geometry,_t=Mt.material,We=Mt.group;if(_t.side===Ot&&qt.layers.test(ie.layers)){let cn=_t.side;_t.side=In,_t.needsUpdate=!0,Tt(qt,ne,ie,Yt,_t,We),_t.side=cn,_t.needsUpdate=!0,ot=!0}}ot===!0&&(P.updateMultisampleRenderTarget(Te),P.updateRenderTargetMipmap(Te))}y.setRenderTarget(ze),y.setClearColor(G,K),st!==void 0&&(ie.viewport=st),y.toneMapping=Ve}function ct(w,q,ne){let ie=q.isScene===!0?q.overrideMaterial:null;for(let j=0,Te=w.length;j<Te;j++){let Be=w[j],ze=Be.object,Ve=Be.geometry,st=ie===null?Be.material:ie,ot=Be.group;ze.layers.test(ne.layers)&&Tt(ze,q,ne,Ve,st,ot)}}function Tt(w,q,ne,ie,j,Te){w.onBeforeRender(y,q,ne,ie,j,Te),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(y,q,ne,ie,w,Te),j.transparent===!0&&j.side===Ot&&j.forceSinglePass===!1?(j.side=In,j.needsUpdate=!0,y.renderBufferDirect(ne,q,ie,j,w,Te),j.side=Wi,j.needsUpdate=!0,y.renderBufferDirect(ne,q,ie,j,w,Te),j.side=Ot):y.renderBufferDirect(ne,q,ie,j,w,Te),w.onAfterRender(y,q,ne,ie,j,Te)}function Vt(w,q,ne){q.isScene!==!0&&(q=nt);let ie=we.get(w),j=d.state.lights,Te=d.state.shadowsArray,Be=j.state.version,ze=Fe.getParameters(w,j.state,Te,q,ne),Ve=Fe.getProgramCacheKey(ze),st=ie.programs;ie.environment=w.isMeshStandardMaterial?q.environment:null,ie.fog=q.fog,ie.envMap=(w.isMeshStandardMaterial?Q:T).get(w.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,st===void 0&&(w.addEventListener("dispose",Je),st=new Map,ie.programs=st);let ot=st.get(Ve);if(ot!==void 0){if(ie.currentProgram===ot&&ie.lightsStateVersion===Be)return zt(w,ze),ot}else ze.uniforms=Fe.getUniforms(w),w.onBeforeCompile(ze,y),ot=Fe.acquireProgram(ze,Ve),st.set(Ve,ot),ie.uniforms=ze.uniforms;let Ye=ie.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ye.clippingPlanes=_e.uniform),zt(w,ze),ie.needsLights=zo(w),ie.lightsStateVersion=Be,ie.needsLights&&(Ye.ambientLightColor.value=j.state.ambient,Ye.lightProbe.value=j.state.probe,Ye.directionalLights.value=j.state.directional,Ye.directionalLightShadows.value=j.state.directionalShadow,Ye.spotLights.value=j.state.spot,Ye.spotLightShadows.value=j.state.spotShadow,Ye.rectAreaLights.value=j.state.rectArea,Ye.ltc_1.value=j.state.rectAreaLTC1,Ye.ltc_2.value=j.state.rectAreaLTC2,Ye.pointLights.value=j.state.point,Ye.pointLightShadows.value=j.state.pointShadow,Ye.hemisphereLights.value=j.state.hemi,Ye.directionalShadowMap.value=j.state.directionalShadowMap,Ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ye.spotShadowMap.value=j.state.spotShadowMap,Ye.spotLightMatrix.value=j.state.spotLightMatrix,Ye.spotLightMap.value=j.state.spotLightMap,Ye.pointShadowMap.value=j.state.pointShadowMap,Ye.pointShadowMatrix.value=j.state.pointShadowMatrix),ie.currentProgram=ot,ie.uniformsList=null,ot}function Jt(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=Pr.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function zt(w,q){let ne=we.get(w);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function jt(w,q,ne,ie,j){q.isScene!==!0&&(q=nt),P.resetTextureUnits();let Te=q.fog,Be=ie.isMeshStandardMaterial?q.environment:null,ze=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Es,Ve=(ie.isMeshStandardMaterial?Q:T).get(ie.envMap||Be),st=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ot=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ye=!!ne.morphAttributes.position,at=!!ne.morphAttributes.normal,Mt=!!ne.morphAttributes.color,qt=Ki;ie.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(qt=y.toneMapping);let Yt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,_t=Yt!==void 0?Yt.length:0,We=we.get(ie),cn=d.state.lights;if(se===!0&&(de===!0||w!==_)){let Ct=w===_&&ie.id===b;_e.setState(ie,w,Ct)}let bt=!1;ie.version===We.__version?(We.needsLights&&We.lightsStateVersion!==cn.state.version||We.outputColorSpace!==ze||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Ve||ie.fog===!0&&We.fog!==Te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==_e.numPlanes||We.numIntersection!==_e.numIntersection)||We.vertexAlphas!==st||We.vertexTangents!==ot||We.morphTargets!==Ye||We.morphNormals!==at||We.morphColors!==Mt||We.toneMapping!==qt||We.morphTargetsCount!==_t)&&(bt=!0):(bt=!0,We.__version=ie.version);let pn=We.currentProgram;bt===!0&&(pn=Vt(ie,q,j));let fi=!1,Cn=!1,tr=!1,Gt=pn.getUniforms(),Ln=We.uniforms;if(xe.useProgram(pn.program)&&(fi=!0,Cn=!0,tr=!0),ie.id!==b&&(b=ie.id,Cn=!0),fi||_!==w){xe.buffers.depth.getReversed()?(te.copy(w.projectionMatrix),ef(te),tf(te),Gt.setValue(L,"projectionMatrix",te)):Gt.setValue(L,"projectionMatrix",w.projectionMatrix),Gt.setValue(L,"viewMatrix",w.matrixWorldInverse);let mn=Gt.map.cameraPosition;mn!==void 0&&mn.setValue(L,De.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&Gt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Gt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,Cn=!0,tr=!0)}if(j.isSkinnedMesh){Gt.setOptional(L,j,"bindMatrix"),Gt.setOptional(L,j,"bindMatrixInverse");let Ct=j.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),Gt.setValue(L,"boneTexture",Ct.boneTexture,P))}j.isBatchedMesh&&(Gt.setOptional(L,j,"batchingTexture"),Gt.setValue(L,"batchingTexture",j._matricesTexture,P),Gt.setOptional(L,j,"batchingIdTexture"),Gt.setValue(L,"batchingIdTexture",j._indirectTexture,P),Gt.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&Gt.setValue(L,"batchingColorTexture",j._colorsTexture,P));let Dn=ne.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Z.update(j,ne,pn),(Cn||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,Gt.setValue(L,"receiveShadow",j.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Ln.envMap.value=Ve,Ln.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&q.environment!==null&&(Ln.envMapIntensity.value=q.environmentIntensity),Cn&&(Gt.setValue(L,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&Ui(Ln,tr),Te&&ie.fog===!0&&Pe.refreshFogUniforms(Ln,Te),Pe.refreshMaterialUniforms(Ln,ie,W,oe,d.state.transmissionRenderTarget[w.id]),Pr.upload(L,Jt(We),Ln,P)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Pr.upload(L,Jt(We),Ln,P),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Gt.setValue(L,"center",j.center),Gt.setValue(L,"modelViewMatrix",j.modelViewMatrix),Gt.setValue(L,"normalMatrix",j.normalMatrix),Gt.setValue(L,"modelMatrix",j.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Ct=ie.uniformsGroups;for(let mn=0,ji=Ct.length;mn<ji;mn++){let yt=Ct[mn];C.update(yt,pn),C.bind(yt,pn)}}return pn}function Ui(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function zo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,q,ne){we.get(w.texture).__webglTexture=q,we.get(w.depthTexture).__webglTexture=ne;let ie=we.get(w);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=ne===void 0,ie.__autoAllocateDepthBuffer||ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,q){let ne=we.get(w);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0};let ko=L.createFramebuffer();this.setRenderTarget=function(w,q=0,ne=0){I=w,E=q,F=ne;let ie=!0,j=null,Te=!1,Be=!1;if(w){let Ve=we.get(w);if(Ve.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(L.FRAMEBUFFER,null),ie=!1;else if(Ve.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Ve.__hasExternalTextures)P.rebindTextures(w,we.get(w.texture).__webglTexture,we.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ye=w.depthTexture;if(Ve.__boundDepthTexture!==Ye){if(Ye!==null&&we.has(Ye)&&(w.width!==Ye.image.width||w.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let st=w.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Be=!0);let ot=we.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ot[q])?j=ot[q][ne]:j=ot[q],Te=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?j=we.get(w).__webglMultisampledFramebuffer:Array.isArray(ot)?j=ot[ne]:j=ot,R.copy(w.viewport),X.copy(w.scissor),O=w.scissorTest}else R.copy(re).multiplyScalar(W).floor(),X.copy(ye).multiplyScalar(W).floor(),O=ae;if(ne!==0&&(j=ko),xe.bindFramebuffer(L.FRAMEBUFFER,j)&&ie&&xe.drawBuffers(w,j),xe.viewport(R),xe.scissor(X),xe.setScissorTest(O),Te){let Ve=we.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ve.__webglTexture,ne)}else if(Be){let Ve=we.get(w.texture),st=q;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ve.__webglTexture,ne,st)}else if(w!==null&&ne!==0){let Ve=we.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ve.__webglTexture,ne)}b=-1},this.readRenderTargetPixels=function(w,q,ne,ie,j,Te,Be){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=we.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(ze=ze[Be]),ze){xe.bindFramebuffer(L.FRAMEBUFFER,ze);try{let Ve=w.texture,st=Ve.format,ot=Ve.type;if(!be.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-ie&&ne>=0&&ne<=w.height-j&&L.readPixels(q,ne,ie,j,N.convert(st),N.convert(ot),Te)}finally{let Ve=I!==null?we.get(I).__webglFramebuffer:null;xe.bindFramebuffer(L.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,q,ne,ie,j,Te,Be){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=we.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(ze=ze[Be]),ze){let Ve=w.texture,st=Ve.format,ot=Ve.type;if(!be.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=w.width-ie&&ne>=0&&ne<=w.height-j){xe.bindFramebuffer(L.FRAMEBUFFER,ze);let Ye=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.bufferData(L.PIXEL_PACK_BUFFER,Te.byteLength,L.STREAM_READ),L.readPixels(q,ne,ie,j,N.convert(st),N.convert(ot),0);let at=I!==null?we.get(I).__webglFramebuffer:null;xe.bindFramebuffer(L.FRAMEBUFFER,at);let Mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Qd(L,Mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Te),L.deleteBuffer(Ye),L.deleteSync(Mt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,q=null,ne=0){w.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1]);let ie=Math.pow(2,-ne),j=Math.floor(w.image.width*ie),Te=Math.floor(w.image.height*ie),Be=q!==null?q.x:0,ze=q!==null?q.y:0;P.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,ne,0,0,Be,ze,j,Te),xe.unbindTexture()};let ac=L.createFramebuffer(),lc=L.createFramebuffer();this.copyTextureToTexture=function(w,q,ne=null,ie=null,j=0,Te=null){w.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,w=arguments[1],q=arguments[2],Te=arguments[3]||0,ne=null),Te===null&&(j!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=j,j=0):Te=0);let Be,ze,Ve,st,ot,Ye,at,Mt,qt,Yt=w.isCompressedTexture?w.mipmaps[Te]:w.image;if(ne!==null)Be=ne.max.x-ne.min.x,ze=ne.max.y-ne.min.y,Ve=ne.isBox3?ne.max.z-ne.min.z:1,st=ne.min.x,ot=ne.min.y,Ye=ne.isBox3?ne.min.z:0;else{let Dn=Math.pow(2,-j);Be=Math.floor(Yt.width*Dn),ze=Math.floor(Yt.height*Dn),w.isDataArrayTexture?Ve=Yt.depth:w.isData3DTexture?Ve=Math.floor(Yt.depth*Dn):Ve=1,st=0,ot=0,Ye=0}ie!==null?(at=ie.x,Mt=ie.y,qt=ie.z):(at=0,Mt=0,qt=0);let _t=N.convert(q.format),We=N.convert(q.type),cn;q.isData3DTexture?(P.setTexture3D(q,0),cn=L.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(P.setTexture2DArray(q,0),cn=L.TEXTURE_2D_ARRAY):(P.setTexture2D(q,0),cn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,q.unpackAlignment);let bt=L.getParameter(L.UNPACK_ROW_LENGTH),pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),fi=L.getParameter(L.UNPACK_SKIP_PIXELS),Cn=L.getParameter(L.UNPACK_SKIP_ROWS),tr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Yt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Yt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,st),L.pixelStorei(L.UNPACK_SKIP_ROWS,ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ye);let Gt=w.isDataArrayTexture||w.isData3DTexture,Ln=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let Dn=we.get(w),Ct=we.get(q),mn=we.get(Dn.__renderTarget),ji=we.get(Ct.__renderTarget);xe.bindFramebuffer(L.READ_FRAMEBUFFER,mn.__webglFramebuffer),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let yt=0;yt<Ve;yt++)Gt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(w).__webglTexture,j,Ye+yt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(q).__webglTexture,Te,qt+yt)),L.blitFramebuffer(st,ot,Be,ze,at,Mt,Be,ze,L.DEPTH_BUFFER_BIT,L.NEAREST);xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||we.has(w)){let Dn=we.get(w),Ct=we.get(q);xe.bindFramebuffer(L.READ_FRAMEBUFFER,ac),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,lc);for(let mn=0;mn<Ve;mn++)Gt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,j,Ye+mn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,j),Ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.__webglTexture,Te,qt+mn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,Te),j!==0?L.blitFramebuffer(st,ot,Be,ze,at,Mt,Be,ze,L.COLOR_BUFFER_BIT,L.NEAREST):Ln?L.copyTexSubImage3D(cn,Te,at,Mt,qt+mn,st,ot,Be,ze):L.copyTexSubImage2D(cn,Te,at,Mt,st,ot,Be,ze);xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ln?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(cn,Te,at,Mt,qt,Be,ze,Ve,_t,We,Yt.data):q.isCompressedArrayTexture?L.compressedTexSubImage3D(cn,Te,at,Mt,qt,Be,ze,Ve,_t,Yt.data):L.texSubImage3D(cn,Te,at,Mt,qt,Be,ze,Ve,_t,We,Yt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Te,at,Mt,Be,ze,_t,We,Yt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Te,at,Mt,Yt.width,Yt.height,_t,Yt.data):L.texSubImage2D(L.TEXTURE_2D,Te,at,Mt,Be,ze,_t,We,Yt);L.pixelStorei(L.UNPACK_ROW_LENGTH,bt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,fi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Cn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,tr),Te===0&&q.generateMipmaps&&L.generateMipmap(cn),xe.unbindTexture()},this.copyTextureToTexture3D=function(w,q,ne=null,ie=null,j=0){return w.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,ie=arguments[1]||null,w=arguments[2],q=arguments[3],j=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,q,ne,ie,j)},this.initRenderTarget=function(w){we.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),xe.unbindTexture()},this.resetState=function(){E=0,F=0,I=null,xe.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};function Hl(){let n=document.createElement("canvas");n.width=128,n.height=64;let e=n.getContext("2d"),t=e.createImageData(n.width,n.height),i=12719;for(let r=0;r<n.height;r++)for(let o=0;o<n.width;o++){i=Math.imul(i,1664525)+1013904223>>>0;let l=202+(Math.sin(r*.97+o*.035)*16+Math.sin(r*2.7+o*.012)*12)+i%19-9,c=(r*n.width+o)*4;t.data.set([l,l,l,255],c)}e.putImageData(t,0,0);let s=new fn(n);return s.colorSpace=Gn,s.anisotropy=4,s}function Bf(n,e,t,i){let s=n.extensions.has("EXT_color_buffer_float"),r=new br(128,{type:s?Si:Fn,generateMipmaps:!1,minFilter:vn,magFilter:vn}),o=new Mr(.055,24,r),a=new Ir(n),l=i.visible,c=n.shadowMap.needsUpdate;try{return t.updateWorldMatrix(!0,!1),o.position.copy(t.localToWorld(new U(0,0,.32))),i.visible=!1,n.shadowMap.needsUpdate=!1,o.update(n,e),a.fromCubemap(r.texture)}finally{i.visible=l,n.shadowMap.needsUpdate=c,a.dispose(),r.dispose()}}function Ys(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Pt,c=0;for(let h=0;h<n.length;++h){let u=n[h],m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let m=0;m<n.length;++m){let f=n[m].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[m].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Of(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<u;++m){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][m]);let g=Of(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Of(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new en(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let m=0,f=h.count;m<f;m++)for(let g=0;g<t;g++){let v=h.getComponent(m,g);a.setComponent(m+u,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Wy=n=>new je(n);function Kt(n,e=.68,t=0,i={}){return new Nt({color:n,roughness:e,metalness:t,...i})}function Xy(n,e,t){let i=document.createElement("canvas");i.width=256,i.height=512;let s=i.getContext("2d"),r={x:30487},o=()=>(r.x=Math.imul(r.x,1664525)+1013904223>>>0)/4294967296;if(s.fillStyle=n,s.fillRect(0,0,i.width,i.height),t==="fur"||t==="coat"){if(t==="coat"){let l=s.createLinearGradient(0,0,256,0);l.addColorStop(0,"#00000000"),l.addColorStop(.08,"#592c2230"),l.addColorStop(.25,"#4e2b2073"),l.addColorStop(.4,"#592c2230"),l.addColorStop(.52,"#00000000"),l.addColorStop(.78,"#f3d9ae38"),l.addColorStop(1,"#00000000"),s.fillStyle=l,s.fillRect(0,0,256,512)}for(let l=0;l<11500;l++){let c=o()*256,h=o()*512,u=3+o()*16;s.strokeStyle=l%4?e:"#ffdfb378",s.globalAlpha=.08+o()*.18,s.lineWidth=.25+o()*1.04,s.beginPath(),s.moveTo(c,h),s.quadraticCurveTo(c-.6,h+3,c+(o()-.52)*3,h+u),s.stroke()}}else for(let l=0;l<9500;l++){s.globalAlpha=.06+o()*.17,s.fillStyle=l%3?e:"#fff1d2";let c=o()*256,h=o()*512;s.fillRect(c,h,.5+o()*(t==="brass"?6.5:2.2),.5+o()*1.6)}let a=new fn(i);return a.colorSpace=Rt,a.anisotropy=4,a}function qy(n){let e=(u,m,f)=>n?Xy(u,m,f):null,t=e("#b98958","#4d301d","fur"),i=e("#af784b","#4d301d","coat"),s=e("#8b5938","#4b2c1f","fur"),r=e("#ded0b3","#795246","fur"),o=e("#e9b65b","#6f3a20","brass"),a=e("#b53e35","#6b271f","grain"),l=e("#a33833","#4b2020","grain"),c=e("#82322d","#391916","grain"),h=(u,m,f,g=0,v={})=>Kt(m?"#fff5ed":u,f,g,{...v,...m?{map:m}:{}});return{fur:h("#a6744b",t,.88),coat:h("#a6744b",i,.88),back:h("#92603c",s,.88),cream:h("#d6c6a9",r,.9),tip:Kt("#cb9e71",.76),antler:Kt("#856145",.7),hoof:Kt("#383034",.62),nose:Kt("#25181a",.43),socket:Kt("#56371e",.86),iris:Kt("#995822",.38),eye:new yo({color:"#1e1110",roughness:.14,clearcoat:1,clearcoatRoughness:.1}),catch:Kt("#fff3cf",.35,0,{emissive:"#ffe4b2",emissiveIntensity:.31}),inner:Kt("#a26354",.81),gold:h("#d39c48",o,.29,.45,{emissive:"#a75917",emissiveIntensity:.09}),patina:Kt("#815521",.52,.4),red:h("#ab322b",a,.43,.09),strap:h("#a03129",l,.55,.06),seat:h("#8c332b",c,.69),piping:Kt("#dc6e52",.57),wood:Kt("#6d3925",.69),green:Kt("#284e34",.84),pine:Kt("#426047",.89),paper:Kt("#e7c984",.75),parcelR:Kt("#a92d35",.66),parcelG:Kt("#435a3b",.72),parcelC:Kt("#bb813d",.65),berry:Kt("#a91d2b",.37),flame:Kt("#ffe1a0",.38,0,{emissive:"#ffb848",emissiveIntensity:2.04}),snow:Kt("#dde6eb",.94)}}function Yh(){let n=new Map,e=new Ut,t=(h,u,m=[0,0,0],f=[0,0,0])=>{let g=h.index?h.toNonIndexed():h;e.position.set(...m),e.rotation.set(...f),e.updateMatrix(),g.applyMatrix4(e.matrix),n.has(u)||n.set(u,[]),n.get(u).push(g)},i=(h,u,m,f=[0,0,0],g=12,v=8)=>t(new wn(1,g,v).scale(...u),m,h,f),s=(h,u,m,f)=>t(new Dt(...u),m,h,f),r=(h,u,m,f,g,v=10,p)=>t(new Wt(u,m,f,v),g,h,p);function o(h,u,m=8,f=h.length*2){let g=new Nn(h.map(([y,B,E])=>new U(y,B,E)),!1,"centripetal"),v=g.computeFrenetFrames(f,!1),p=[],d=[],M=[];for(let y=0;y<=f;y++){let B=y/f,E=B*(h.length-1),F=Math.min(h.length-2,Math.floor(E)),I=h[F],b=h[F+1],_=g.getPoint(B),R=ms.lerp(I[3],b[3],E-F),X=ms.lerp(I[4]??1,b[4]??1,E-F);for(let O=0;O<=m;O++){let G=O/m*Math.PI*2,K=_.clone().addScaledVector(v.normals[y],Math.cos(G)*R).addScaledVector(v.binormals[y],Math.sin(G)*R*X);if(p.push(K.x,K.y,K.z),d.push(O/m,B),y&&O){let $=y*(m+1)+O,oe=$-(m+1);M.push(oe-1,oe,$-1,oe,$,$-1)}}}let x=new Pt;x.setAttribute("position",new tt(p,3)),x.setAttribute("uv",new tt(d,2)),x.setIndex(M),x.computeVertexNormals(),t(x,u)}let a=(h,u,m,f=h.length*3,g=5)=>o(h.map(v=>[...v,u]),m,g,f),l=(h,u,m,f,g=[0,0,0])=>t(new xi(u,m,6,18),f,h,g);function c(h,u=null){for(let[m,f]of n){let g=Ys(f,!1);if(!g)throw Error("Impossibile unire il materiale della slitta");let v=u?new li(g,m,u.length):new et(g,m);u&&u.forEach((p,d)=>{v.setMatrixAt(d,p.matrix),v.setColorAt(d,p.color)}),v.castShadow=!m.emissiveIntensity||m.emissive.getHex()===0||m.emissiveIntensity<1,v.receiveShadow=!0,h.add(v)}n.clear()}return{add:t,ell:i,box:s,cyl:r,branch:o,cord:a,hoop:l,finishTo:c}}function Yy(){let n=[[-.756,1.121,.006,.008],[-.69,1.1,.196,.24],[-.56,1.1,.275,.32],[-.38,1.109,.276,.313],[-.13,1.138,.274,.267],[.11,1.145,.306,.287],[.29,1.155,.296,.336],[.45,1.158,.236,.287],[.56,1.2,.135,.194],[.62,1.25,.006,.013]],e=new Nn(n.map(([c,h,u,m])=>new U(c,h,u)),!1,"centripetal"),t=new Nn(n.map(([c,h,u,m])=>new U(c,h,m)),!1,"centripetal"),i=[],s=[],r=[],o=23,a=20;for(let c=0;c<=o;c++){let h=c/o,u=e.getPoint(h),m=t.getPoint(h).z;for(let f=0;f<=a;f++){let g=f/a,v=g*2*Math.PI;if(i.push(u.z*Math.cos(v),u.y+m*Math.sin(v),u.x),s.push(g,h),f&&c){let p=c*(a+1)+f,d=p-a-1;r.push(d-1,d,p-1,d,p,p-1)}}}let l=new Pt;return l.setAttribute("position",new tt(i,3)),l.setAttribute("uv",new tt(s,2)),l.setIndex(r),l.computeVertexNormals(),l}function Zy(n){let e=Yh(),{branch:t,cord:i,ell:s,box:r,hoop:o,cyl:a}=e;e.add(Yy(),n.coat),t([[0,1.02,.37,.09],[0,1.24,.42,.265],[0,1.49,.52,.205],[0,1.7,.57,.147],[0,1.84,.62,.126],[0,1.91,.65,.025]],n.fur,14,17),s([0,1.375,.626],[.217,.439,.132],n.cream,[-.26,0,0],14,11);for(let l=-3;l<=3;l++){let c=l*.037,h=1.255+.025*Math.abs(l);t([[c,h+.22,.716,.03],[c*1.03,h+.093,.741,.034],[c*.95,h-.02,.71,.021],[c*.65,h-.11,.653,.003]],n.cream,5,6)}s([0,1.865,.65],[.182,.203,.232],n.fur,[.05,0,0],15,10),s([0,1.793,.82],[.148,.108,.216],n.cream,[-.1,0,0],14,8),s([0,1.804,.909],[.128,.08,.147],n.fur,[.18,0,0]),s([0,1.815,1.006],[.096,.054,.062],n.nose,[.17,0,0]),i([[-.074,1.76,.956],[0,1.752,.997],[.074,1.76,.956]],.007,n.socket,9),s([0,1.12,-.743],[.104,.108,.24],n.back,[-.81,0,0]),s([0,1.042,-.765],[.09,.072,.149],n.cream,[-.65,0,0]);for(let l of[-1,1]){let c=.37+l*.04,h=-.44-l*.085;t([[l*.155,1.142,c,.029],[l*.174,.979,c,.121],[l*.172,.73,c+.036,.076],[l*.155,.5,c-.02,.056],[l*.164,.25,c-.041,.043],[l*.175,.1,c+.014,.049]],n.fur,8,13),t([[l*.174,.12,c+.015,.056],[l*.17,.21,c-.035,.05],[l*.165,.29,c-.043,.039]],n.cream,8,7),t([[l*.18,1.19,h+.06,.043],[l*.173,1.014,h,.14],[l*.178,.74,h+.128,.117],[l*.198,.54,h-.071,.062],[l*.2,.4,h-.203,.051],[l*.196,.23,h-.193,.04],[l*.186,.11,h-.137,.057]],n.fur,8,14),t([[l*.186,.11,h-.14,.063],[l*.195,.21,h-.171,.047],[l*.198,.29,h-.203,.037]],n.cream,8,7);for(let f of[c+.03,h-.121])s([l*.176-.03,.073,f],[.033,.073,.082],n.hoof,[.1,0,0],8,5),s([l*.176+.029,.073,f],[.033,.073,.082],n.hoof,[.1,0,0],8,5);s([l*.233,1.954,.621],[.146,.053,.085],n.fur,[.12,0,l*.44],12,7),s([l*.244,1.96,.663],[.108,.039,.037],n.inner,[.12,0,l*.44],10,6),s([l*.144,1.885,.785],[.06,.064,.061],n.socket),s([l*.167,1.887,.796],[.038,.052,.049],n.iris),s([l*.186,1.894,.806],[.024,.037,.033],n.eye),s([l*.198,1.912,.823],[.006,.01,.008],n.catch,[0,0,0],6,4);let u=f=>f.map(([g,v,p,d])=>[g*l,v,p,d]);t(u([[.115,1.996,.577,.046],[.185,2.13,.53,.051],[.313,2.26,.482,.043],[.472,2.33,.429,.04],[.615,2.42,.373,.031],[.69,2.57,.344,.024],[.71,2.7,.303,.009],[.68,2.77,.27,.0015]]),n.antler,8,16);for(let f of[[[.224,2.175,.52,.032],[.207,2.26,.57,.026],[.15,2.38,.67,.019],[.135,2.53,.653,.009],[.157,2.57,.644,.0015]],[[.366,2.286,.462,.035],[.356,2.45,.49,.029],[.392,2.56,.459,.021],[.383,2.73,.416,.012],[.349,2.79,.396,.002]],[[.51,2.35,.416,.034],[.53,2.49,.402,.026],[.524,2.63,.37,.014],[.55,2.7,.354,.002]],[[.628,2.435,.369,.025],[.736,2.52,.367,.017],[.788,2.63,.338,.008],[.79,2.68,.321,.002]],[[.155,2.49,.657,.01],[.073,2.515,.693,.009],[.045,2.56,.695,.002]],[[.39,2.562,.46,.017],[.449,2.65,.477,.011],[.457,2.72,.47,.002]]])t(u(f),n.antler,6,f.length+2);i([[l*.116,1.81,.949],[l*.162,1.81,.855],[l*.193,1.894,.742],[l*.124,2.013,.65]],.016,n.strap,12),i([[l*.145,1.81,.872],[l*.179,1.76,.82],[l*.161,1.72,.701],[l*.122,1.77,.589]],.014,n.strap,12),o([l*.178,1.795,.858],.03,.006,n.gold,[0,Math.PI*.37,0]);let m=[[l*.09,1.01,.7],[l*.171,1.11,.729],[l*.236,1.258,.648],[l*.245,1.4,.532],[l*.134,1.485,.385],[0,1.488,.322]];t(m.map(f=>[...f,.029,.83]),n.strap,6,14),i([[l*.27,1.225,.396],[l*.328,1.142,.12],[l*.323,1.102,-.219],[l*.29,1.075,-.488],[l*.183,1.079,-.64]],.023,n.strap,13),i([[l*.01,1.465,-.24],[l*.2,1.393,-.24],[l*.315,1.188,-.23],[l*.28,.974,-.237],[l*.19,.865,-.233],[0,.855,-.231]],.025,n.strap,13),o([l*.323,1.119,-.23],.047,.008,n.gold,[0,Math.PI*.5,0]),s([l*.311,1.27,.376],[.016,.053,.054],n.patina,[0,0,0],9,6),o([l*.329,1.27,.376],.05,.007,n.gold,[0,Math.PI*.5,0]);for(let f=0;f<4;f++){let[g,v,p]=m[f];s([g+l*.014,v+.003,p+.022],[.019,.019,.016],n.gold,[0,0,0],6,4)}}return i([[-.128,2.001,.64],[0,2.041,.665],[.128,2.001,.64]],.014,n.strap),i([[-.09,1.081,.709],[0,1.04,.73],[.09,1.081,.709]],.018,n.strap),s([0,1.026,.76],[.054,.058,.036],n.patina),s([0,.97,.775],[.058,.064,.054],n.gold,[0,0,0],10,7),i([[-.035,.959,.818],[0,.951,.83],[.035,.959,.818]],.004,n.socket),e}function Jy(n){let e=Yh(),{add:t,branch:i,cord:s,ell:r,box:o,hoop:a,cyl:l}=e,c=new Xt;c.moveTo(-1.43,.57),c.bezierCurveTo(-1.6,.64,-1.62,1.27,-1.71,1.32),c.bezierCurveTo(-1.49,1.53,-1.02,1.52,-.8,1.31),c.bezierCurveTo(-.6,1.1,-.61,.71,-.19,.67),c.bezierCurveTo(.12,.637,.6,.66,.85,.77),c.bezierCurveTo(1.02,.87,.94,1.08,1.03,1.22),c.bezierCurveTo(1.14,1.41,1.5,1.36,1.54,1.16),c.bezierCurveTo(1.53,.91,1.25,1.04,1.29,1.19),c.bezierCurveTo(1.38,1.19,1.39,1.18,1.38,1.16),c.bezierCurveTo(1.41,.84,1.31,.61,1.24,.53),c.bezierCurveTo(.95,.33,.23,.36,-.43,.37),c.bezierCurveTo(-.98,.37,-1.28,.405,-1.43,.57),c.closePath();let h=new rn(c,{depth:.052,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:1,curveSegments:9}),u=c.getPoints(8).map(g=>[g.x,g.y]),m=(g,v,p,d)=>{for(let M=0;M<6;M++){let x=M/6*Math.PI*2,y=Math.cos(x),B=Math.sin(x),E=v+B*d,F=p+y*d,I=g*.743;s([[I,p,v],[I,F,E]],.009,n.gold,1,5);for(let b of[-1,1]){let _=x+b*.66;s([[I,p+y*d*.62,v+B*d*.62],[I,p+y*d*.62-Math.cos(_)*d*.28,v+B*d*.62-Math.sin(_)*d*.28]],.007,n.gold,1,5)}}};for(let g of[-1,1]){let v=g*.69;t(h.clone().rotateY(-Math.PI/2),n.red,[v+.032,0,0]),s(u.map(([M,x])=>[g*.731,x,M]),.027,n.gold,98,6);let p=u.map(([M,x])=>[g*.735,(x-.76)*.92+.76,M*.954]);s(p,.009,n.patina,92,5);let d=[[v,.165,-1.65,.023],[v,.104,-1.77,.042],[v,.05,-1.66,.056],[v,.045,-1.35,.06],[v,.047,-.75,.06],[v,.045,0,.059],[v,.049,.79,.063],[v,.075,1.4,.064],[v,.218,1.64,.062],[v,.466,1.69,.06],[v,.675,1.61,.056],[v,.822,1.43,.046],[v,1.025,1.4,.042],[v,1.196,1.41,.038],[v,1.243,1.3,.036],[v,1.207,1.22,.033],[v,1.138,1.23,.022]];i(d,n.gold,9,49),s(d.slice(1,11).map(([M,x,y])=>[M+g*.026,x-.026,y]),.014,n.patina,24,5);for(let M of[-1.12,-.42,.47,1.02])i([[v,.072,M-.18,.031],[v,.2,M-.09,.055],[v,.4,M+.1,.044],[v,.55,M+.12,.028]],n.gold,8,10);for(let M of[.48,.54])s([[g*.747,M-.018,.92],[g*.748,M,0],[g*.748,M+.015,-1.26]],.01,n.gold,13,5);m(g,-1.1,.99,.237),m(g,.978,.815,.117);for(let M=0;M<9;M++){let x=-.7+M*.18;r([g*.749,.505,x],[.013,.017,.017],n.gold,[0,0,0],6,4)}for(let M=0;M<15;M++){let x=-1.52+M*.046;M%5!==1&&r([g*.7,1.466-(M/15)**2*.122,x],[.038,.021+M%4*.005,.047],n.snow,[0,0,0],7,5)}for(let M of[1.32,-1.52]){let x=M>0?1.14:1.43,y=g*.78;s([[v,x-.25,M],[y,x-.04,M],[y,x+.14,M]],.022,n.patina),l([y,x+.12,M],.081,.072,.034,n.gold,6),l([y,x+.213,M],.113,.079,.157,n.flame,6),l([y,x+.31,M],.048,.126,.069,n.patina,6),r([y,x+.371,M],[.041,.047,.041],n.gold,[0,0,0],9,6);for(let B=0;B<6;B++){let E=B*Math.PI/3,F=Math.sin(E),I=Math.cos(E);s([[y+F*.078,x+.132,M+I*.078],[y+F*.113,x+.287,M+I*.113]],.01,n.patina,1,5)}}}o([0,.407,-.036],[1.33,.12,2.72],n.wood);for(let g=-3;g<=3;g++)o([g*.18,.498,.34],[.17,.029,1.77],n.wood);for(let g of[-1.373,1.211]){o([0,.683,g],[1.331,.405,.092],n.red,[g<0?-.21:.18,0,0]),s([[-.64,.83,g],[0,.86,g+(g>0?.043:-.04)],[.64,.83,g]],.026,n.gold,16,6);for(let v=0;v<24;v++){let p=v/24*Math.PI*2,d=.225,M=Math.cos(p)*d,x=.697+Math.sin(p)*d,y=g+(g<0?-.07:.066);r([M,x,y],[.059,.063,.029],v%3?n.green:n.pine,[0,0,p],8,5),v%4===0&&r([M,x+.01,y+(g<0?-.034:.034)],[.024,.022,.021],n.berry,[0,0,0],7,5)}for(let v of[-1,1])r([v*.079,.922,g+(g<0?-.088:.092)],[.08,.046,.023],n.parcelR,[0,0,v*.32],9,6)}r([0,.599,-.461],[.612,.142,.535],n.seat,[.035,0,0],22,11),r([0,1.031,-.918],[.606,.399,.153],n.seat,[-.23,0,0],21,13);for(let g=0;g<4;g++)for(let v=-3;v<=3;v++){let p=v*.159+(g%2?.054:0),d=.785+g*.15;if(Math.abs(p)>.54||g===3&&Math.abs(p)>.5)continue;let M=-.82-(d-1)*.2-(Math.abs(p)*.2)**2;r([p,d,M],[.105,.091,.052],n.seat,[-.14,0,.58],8,6),r([p-.056,d-.049,M+.036],[.014,.016,.011],n.piping,[0,0,0],7,5)}s([[-.59,.66,-.83],[-.61,.93,-.9],[-.59,1.21,-.978],[-.39,1.416,-1.01],[0,1.453,-1.03],[.39,1.416,-1.01],[.59,1.21,-.978],[.61,.93,-.9],[.59,.66,-.83]],.018,n.piping,33,6);let f=[[-.42,.985,-1.19,.31,.35,.3,.15,n.parcelR],[.24,1.05,-1.23,.42,.48,.32,-.13,n.parcelG],[-.04,.91,-1.33,.31,.28,.33,.22,n.parcelC],[.46,1.29,-1.203,.26,.23,.3,.36,n.parcelR],[-.33,1.29,-1.29,.34,.23,.28,-.38,n.parcelG],[.067,1.29,-1.45,.33,.22,.27,.15,n.parcelC]];for(let[g,v,p,d,M,x,y,B]of f){let E=Math.cos(y),F=Math.sin(y),I=(_,R,X)=>[g+_*E+X*F,v+R,p-_*F+X*E],b=[0,y,0];o([g,v,p],[d,M,x],B,b),o(I(0,M*.5+.002,0),[d+.01,.009,x*.17],n.paper,b),o(I(0,M*.5+.006,0),[d*.14,.009,x+.012],n.paper,b);for(let _ of[-1,1])o(I(0,0,_*x*.503),[d*.14,M+.004,.007],n.paper,b),o(I(_*d*.503,0,0),[.007,M+.004,x*.17],n.paper,b),a(I(_*.046,M*.5+.04,0),.044,.009,n.berry,[0,y,_*.38])}r([-.17,1.455,-1.39],[.118,.16,.093],n.parcelC),r([-.17,1.627,-1.36],[.12,.1,.084],n.parcelC);for(let g of[-.26,-.084])r([g,1.7,-1.37],[.05,.051,.035],n.parcelC),r([g,1.696,-1.34],[.028,.028,.013],n.paper),r([-.17+(g+.17)*.53,1.647,-1.288],[.013,.015,.009],n.eye,[0,0,0],7,5);return r([-.17,1.607,-1.285],[.046,.028,.029],n.paper),r([-.17,1.611,-1.256],[.016,.009,.009],n.nose,[0,0,0],7,5),e}function $y(n,e){let t=[],i=new Ut;for(let a of e){for(let c of[-.184,.184])for(let h of[-.59,.41])t.push([new U(c,0,h).applyMatrix4(a.matrix),.29,.35,.32]);let l=new U(0,0,0).applyMatrix4(a.matrix);t.push([l,1.04,1.65,.145])}for(let a of[-1,1])t.push([new U(a*.69,0,-.045),.28,3.54,.34]);let s=new $t({transparent:!0,depthWrite:!1,vertexShader:`
 varying vec2 p;varying float shade;
 attribute float opacityPart;
 void main(){p=uv;shade=opacityPart;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 p;varying float shade;
 void main(){
  vec2 q=(p-.5)*2.;float a=(1.-smoothstep(.06,1.,dot(q,q)))*shade;
  gl_FragColor=vec4(.047,.063,.098,a);
 }
 `}),r=new At(1,1);r.setAttribute("opacityPart",new Tn(new Float32Array(t.map(a=>a[3])),1));let o=new li(r,s,t.length);t.forEach(([a,l,c],h)=>{i.position.set(a.x,h<40?-.024:.018,a.z),i.rotation.set(-Math.PI/2,0,0),i.scale.set(l,c,1),i.updateMatrix(),o.setMatrixAt(h,i.matrix)}),o.name="Ombre di contatto degli zoccoli e dei pattini",o.renderOrder=2,n.add(o)}function zf(n){return{target:[7.85,1.47,6.7],yaw:-.34,pitch:n?.17:.2,distance:n?21:12.3}}function kf(n,{textures:e=!0}={}){let t=new gt;t.name="Tiro di Babbo Natale",t.position.set(3.9,-.028,3.86),t.rotation.y=.99,n.add(t);let i=qy(e),s=new gt;s.name="Slitta di Babbo Natale",t.add(s),Jy(i).finishTo(s);let r=[],o=Yh();for(let l=0;l<4;l++)for(let c of[-1,1]){let h=l*2+(c>0?1:0),u=c*.72,m=2.92+l*2.08+(c<0?.035:-.045),f=new Ut;f.position.set(u,0,m),f.rotation.y=.055*Math.sin(h*1.92);let g=[1,.95,.99,.96,.96,.92,.99,.965][h];f.scale.setScalar(g),f.updateMatrix(),r.push({matrix:f.matrix.clone(),color:Wy(["#ffffff","#ede2da","#fae8d5","#e2dfd4","#fff0e3","#e5dbd2","#fff7ef","#eadbc8"][h])})}let a=new gt;a.name="Otto renne in quattro coppie",t.add(a),Zy(i).finishTo(a,r);for(let l of[-1,1])for(let c=0;c<4;c++){let h=2.92+c*2.08,u=c?h-2.08+.39:1.23;o.cord([[l*(c?.78:.49),c?1.22:.97,u],[l*1.04,c?1.025:.82,(u+h-.43)/2],[l*1,1.115,h-.46]],.022,i.strap,13,6),o.cord([[l*(c?.8:.55),c?1.3:1.09,u],[l*1.05,c?1.11:.93,(u+h-.47)/2],[l*1.01,1.165,h-.43]],.009,i.patina,12,5)}return o.finishTo(t),e&&$y(t,r),t.userData.reindeer=8,t}var Ky={legno:[.026,1],pietra:[.065,1],mattone:[.043,1],ardesia:[.032,1],neve:[.018,1],smalto:[.013,1]},Zh=new WeakMap;function Zs(n){if(Zh.has(n))return Zh.get(n);let e=new ci,t=new Map,i=new Map,s=(r,o=1,a=o)=>{let l=[r,o,a].join(":");if(t.has(l))return t.get(l);let c=(g,v)=>{let p=r+g;if(!i.has(p)){let M=e.load(n("materiali/"+p+".webp"));M.colorSpace=v?Rt:Gn,M.anisotropy=v?4:2,M.wrapS=M.wrapT=vi,i.set(p,M)}let d=i.get(p).clone();return d.repeat.set(o,a),d},h=c("-superficie",!1),[u,m]=Ky[r],f={map:c("",!0),bumpMap:h,bumpScale:u,roughnessMap:h,roughness:m};return t.set(l,f),f};return Zh.set(n,s),s}var Wl=[[.470703,.97434],[.477783,.975073],[.512939,.958944],[.524658,.945748],[.539795,.912023],[.554443,.90176],[.567139,.887097],[.573242,.871701],[.578125,.845308],[.584717,.824047],[.61792,.835777],[.629639,.835777],[.639404,.829912],[.659424,.796188],[.673096,.78739],[.680908,.777126],[.692383,.748534],[.702393,.711144],[.707764,.702346],[.736084,.715543],[.751221,.714076],[.764404,.702346],[.795166,.71261],[.814697,.708211],[.829834,.690616],[.841309,.664956],[.844238,.648827],[.844238,.6239],[.842773,.61217],[.837891,.597507],[.842529,.583578],[.862061,.595308],[.876709,.596774],[.892334,.58651],[.905518,.570381],[.933838,.561584],[.949951,.543988],[.958008,.524194],[.961426,.505132],[.962402,.481672],[.960449,.459677],[.958252,.454545],[.953857,.454545],[.949951,.461877],[.945312,.447947],[.945312,.235337],[.942627,.231672],[.922607,.231672],[.914795,.225806],[.886963,.181818],[.865967,.168622],[.851318,.130499],[.830811,.108504],[.80249,.108504],[.787354,.118768],[.763916,.146628],[.759033,.131965],[.756592,.131965],[.751221,.148094],[.746582,.134164],[.746582,.118035],[.744141,.098974],[.738525,.08651],[.733154,.083578],[.725098,.093109],[.723633,.116569],[.726807,.1261],[.732666,.120235],[.737305,.134164],[.736328,.141496],[.725342,.170088],[.712158,.187683],[.700928,.195015],[.685303,.193548],[.680664,.176686],[.688477,.128299],[.688477,.107771],[.682373,.090909],[.669678,.082111],[.656494,.085044],[.642334,.102639],[.63916,.115103],[.63623,.157625],[.631104,.171554],[.616455,.152493],[.607422,.1239],[.608398,.119501],[.604492,.107771],[.605469,.104839],[.602783,.107038],[.596436,.08651],[.591553,.096774],[.588623,.087977],[.58667,.092375],[.583252,.087977],[.579346,.092375],[.574707,.078446],[.576172,.074047],[.576172,.06085],[.57251,.049853],[.570557,.052786],[.569092,.048387],[.564697,.058651],[.562256,.05132],[.552979,.076246],[.550537,.070381],[.543701,.082111],[.538574,.066716],[.54126,.046921],[.529053,.057185],[.518799,.021994],[.51123,.079912],[.506592,.093842],[.486572,.093842],[.481934,.079912],[.473877,.020528],[.464111,.055718],[.451904,.048387],[.455078,.066716],[.450439,.080645],[.44458,.070381],[.441162,.073314],[.438721,.065982],[.436768,.068915],[.43335,.058651],[.431885,.061584],[.427002,.049853],[.424072,.058651],[.419678,.048387],[.410645,.069648],[.413086,.079912],[.408447,.093842],[.401611,.083578],[.395752,.101173],[.388916,.08651],[.380127,.11437],[.376953,.116569],[.379395,.1239],[.376465,.132698],[.377441,.141496],[.372314,.156891],[.361084,.171554],[.356445,.157625],[.354004,.120968],[.350342,.104106],[.334229,.085044],[.318604,.083578],[.305908,.096774],[.302734,.115103],[.303223,.125367],[.313477,.179619],[.307861,.195015],[.299072,.195015],[.286377,.187683],[.272217,.168622],[.262207,.141496],[.26123,.137097],[.265869,.123167],[.27124,.1261],[.272949,.122434],[.273926,.103372],[.27124,.089443],[.261963,.085044],[.254395,.097507],[.251953,.11217],[.251465,.131232],[.246826,.145161],[.23999,.127566],[.232666,.146628],[.212646,.121701],[.193604,.108504],[.164795,.108504],[.151611,.120235],[.144287,.131965],[.129639,.170088],[.108154,.186217],[.084717,.22434],[.075928,.231672],[.055908,.231672],[.054688,.235337],[.055176,.449413],[.050537,.463343],[.046631,.456012],[.041748,.456012],[.039551,.461144],[.038086,.480205],[.038574,.497801],[.041992,.516862],[.052979,.542522],[.07251,.565982],[.102783,.577713],[.12085,.59824],[.128662,.602639],[.138428,.602639],[.155518,.589443],[.160156,.603372],[.154297,.622434],[.154297,.660557],[.1604,.686217],[.174561,.708211],[.185791,.714076],[.201904,.709677],[.220459,.714076],[.23999,.70088],[.253662,.714076],[.262451,.715543],[.281982,.703812],[.291504,.72654],[.298584,.756598],[.30835,.77566],[.320557,.791789],[.338623,.803519],[.356201,.834311],[.366455,.841642],[.382568,.844575],[.392822,.83871],[.403076,.819648],[.408691,.83651],[.411621,.854106],[.424805,.88783],[.431152,.915689],[.439209,.938416],[.452393,.960411]];function Vf(n,e=i=>i,{standalone:t=!1}={}){let i=new gt;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,n.add(i);let s=34145,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function o(Z,S=1,D=1){let N=new ci().load(e(Z));return N.colorSpace=Rt,N.wrapS=N.wrapT=vi,N.repeat.set(S,D),N.anisotropy=4,N}let a=(Z,S={})=>new Nt({color:Z,roughness:.78,...S}),l=Zs(e),c=l("legno",1.25,1.2),h=l("mattone",1.55,1.28),u=a("#b68f7f",{...h}),m=a("#633a39",{...c}),f=a("#728679",{...c}),g=a("#222333"),v=a("#cda26a",{metalness:.4,roughness:.43}),p=a("#bccddd",l("neve",1.75,1.75)),d=a("#b3aa9b",{...l("pietra",1.3,1.1),bumpScale:.029}),M=a("#264c48"),x=a("#9e3341"),y=a("#cda25b"),B=a("#f1d7ab"),E=a("#3c5371"),F=a("#ffce80",{emissive:"#ffb45c",emissiveIntensity:.85}),I=a("#472d27",{...c}),b=a("#294e3d"),_=a("#a5493c",{...c,roughness:.43,emissive:"#5c251d",emissiveIntensity:.31}),R=a("#823528",{...c}),X=a("#935a29",{...c,metalness:.21,roughness:.48}),O=a("#901c24",{side:Ot}),G=a("#ffce88",{emissive:"#ffc779",emissiveIntensity:1.75,side:Ot}),K=new Map,$=new Ut;function oe(Z,S,D=0,N=0,J=0,C=0,k=0,z=0){if(!S)throw new Error("Facciata senza materiale: "+Z.type);$.position.set(D,N,J),$.rotation.set(C,k,z),$.updateMatrix();let Y=Z.index?Z.toNonIndexed():Z.clone();Y.applyMatrix4($.matrix),K.has(S)||K.set(S,[]),K.get(S).push(Y)}let W=(Z,S,D,N,J,C,k,z=0,Y=0,ee=0)=>oe(new Dt(N,J,C),k,Z,S,D,z,Y,ee),ue=(Z,S,D,N,J,C,k=10,z=0,Y=0)=>oe(new Wt(N*.87,N,J,k),C,Z,S,D,z,0,Y),le=(Z,S,D,N,J,C,k)=>{let z=new wn(1,10,7);z.scale(N,J,C),oe(z,k,Z,S,D)},re=(Z,S,D)=>oe(new Zi(new Nn(Z.map(N=>new U(...N))),Math.max(7,Z.length*3),S,6),D);if(t?(W(0,1.98,-2.16,7.2,3.98,4.32,R),W(0,.27,-2.15,7.25,.55,4.34,u),W(0,2.7,.025,7.22,.13,.16,M),W(0,3.89,.025,7.34,.16,.27,M)):(W(0,2.4,-1.23,7.56,4.81,2.46,u),W(0,2.64,.035,7.64,.2,.25,M),W(0,4.69,.035,7.78,.23,.39,d)),t||W(.51,5.02,-1.28,7.32,.42,2.66,g,.07,0,.032),!t)for(let Z of[-2.9,2.65])W(Z,5.27,-1.5,.68,.94,.71,u),W(Z,5.79,-1.5,.79,.11,.8,d),W(Z+.12,5.95,-1.51,.19,.28,.18,m);if(!t)for(let Z of[-2.24,2.24]){let S=Z<0;W(Z,1.46,.06,2.91,2.04,.58,f),W(Z,1.47,.365,2.69,1.78,.029,S?M:m),W(Z,2.29,.5,2.88,.113,.47,v),W(Z,.58,.52,2.92,.17,.48,f),S||W(Z,1.4,.54,2.74,.092,.4,I),W(Z,.61,.57,2.73,.091,.47,I);for(let D of[.7,.71])for(let N of[-1.34,1.34])W(Z+N,1.48,D,.087,1.8,.032,f);if(W(Z,2.34,.73,2.78,.094,.052,v),W(Z,.63,.73,2.78,.087,.052,v),!S)for(let D of[.83,1.58])for(let N=0;N<5;N++){let J=Z-1.1+N*.52;(N+(D>1?1:0))%3===0?(W(J,D+.1,.6,.25,.24,.21,N%2?x:M),W(J,D+.1,.715,.034,.24,.017,y),W(J,D+.1,.716,.254,.029,.016,y)):(N+(D>1?1:0))%3===1?(ue(J,D+.034,.6,.14,.08,E),le(J,D+.18,.6,.09,.16,.069,B),le(J+.01,D+.35,.62,.076,.087,.072,B),le(J+.01,D+.41,.62,.1,.04,.082,x),le(J-.11,D+.21,.58,.045,.089,.056,x),le(J+.1,D+.21,.59,.041,.086,.055,x)):(W(J,D+.052,.6,.34,.087,.17,x),ue(J-.1,D+.03,.715,.063,.029,g,13,Math.PI/2),ue(J+.11,D+.03,.715,.063,.029,g,13,Math.PI/2),ue(J+.06,D+.125,.6,.084,.33,M,13,0,Math.PI/2),ue(J+.137,D+.209,.6,.036,.105,y),W(J-.098,D+.172,.6,.129,.15,.15,E))}for(let D of[2.41,.57])W(Z,D,.7,2.94,.054,.44,p);for(let D=0;D<3;D++){let N=Z-1.14+D*1.14;W(N,4.08,.046,.68,.83,.19,M),W(N,4.08,.15,.54,.7,.02,F),W(N,4.08,.17,.047,.72,.03,g),W(N,4.06,.17,.56,.052,.03,g),W(N,3.65,.18,.78,.07,.29,d)}W(Z,.29,.46,2.9,.43,.2,M);for(let D of[-.91,0,.91])W(Z+D,.291,.573,.8,.33,.052,m),W(Z+D,.291,.606,.7,.26,.025,R);if(!S){for(let N of[1.15,1.74])W(Z,N,.833,2.73,.025,.034,M);for(let N of[-.54,.54])W(Z+N,1.47,.833,.024,1.79,.035,M);let D=a("#e8b26a",{transparent:!0,opacity:.08,metalness:.34,depthWrite:!1,roughness:.26});W(Z,1.49,.847,2.67,1.7,.015,D)}}W(0,1.27,.2,1.42,2.52,.4,g),W(0,1.2,.377,1.214,2.34,.056,_);function ye(Z,S,D,N){let J=new Xt;return J.moveTo(-Z,S),J.lineTo(Z,S),J.lineTo(Z,D),J.quadraticCurveTo(0,D+N*2,-Z,D),J.closePath(),J}oe(new Zn(ye(.601,.14,2.12,.28),20),_,0,0,.423),oe(new Zn(ye(.483,1.12,2.008,.24),20),F,0,0,.434);let ae=[];for(let Z of[-1,1])W(Z*.681,1.28,.42,.125,2.46,.375,M),W(Z*.61,1.3,.53,.035,2.36,.063,v),W(Z*.325,.549,.459,.386,.74,.065,R),W(Z*.325,.549,.496,.3,.64,.029,_),W(Z*.159,1.626,.448,.038,1.01,.04,_),W(Z*.533,.4,.581,.13,.28,.09,M);for(let Z of[1.32,1.76,1.994])W(0,Z,.452,.985,.034,.041,_);for(let Z=0;Z<=20;Z++){let S=Z/20,D=.615*(1-2*S);ae.push([D,2.109+.294*(1-(D/.615)**2),.55])}re(ae,.053,_),re(ae.map(([Z,S,D])=>[Z*.99,S-.043,D+.031]),.013,v),le(.487,.96,.53,.052,.054,.041,v),le(.487,.963,.593,.033,.036,.034,v);for(let Z=0;Z<3;Z++)W(0,.044+Z*.052,.99-Z*.137,1.53,.078,.28,d),W(0,.083+Z*.052,.99-Z*.137,1.58,.013,.283,p);if(!t){let S=1.25876953125,D=new Xt;Wl.forEach(([C,k],z)=>{let Y=(C-.5)*3.78,ee=(k-.5)*S;z?D.lineTo(Y,ee):D.moveTo(Y,ee)}),D.closePath();let N=new rn(D,{depth:.116,steps:1,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1});oe(N,X,0,3.1,.925);let J=o("insegna-santa-hd.webp");J.wrapS=J.wrapT=mi,oe(new At(3.78,S),a("#fff8eb",{map:J,emissiveMap:J,emissive:"#ffe9cb",emissiveIntensity:.42,alphaTest:.16}),0,3.1,1.061);for(let C of[-1.12,1.12])W(C,3.14,.47,.19,.33,.86,g)}if(!t)for(let Z of[-2.46,2.46]){W(Z,2.59,.6,2.53,.055,.79,R,-.51),W(Z,2.616,.597,2.53+.018,.025,.79,p,-.51);for(let N=0;N<10;N++){let J=Z+2.53*(N/9-.5);W(J,2.605,.604,.019,.027,.79,m,-.51),le(J,2.481,.931,.141,.064,.021,R),le(J,2.507,.928,.093+.06*r(),.019+.019*r(),.042,p)}}let V=[],se=[],de=new je,te=new U,Re=new U,De=new U;function Ee(Z,S,D,N=.15){for(let C=0;C<21;C++){let k=2.399963*C+r(),z=(.3+r()*.8)*N,Y=(r()-.55)*N*.7;te.set(Z+Math.cos(k)*z*.28,S+Y*.2,D+Math.sin(k)*z*.28),Re.set(Z+Math.cos(k)*z,S+Y,D+Math.sin(k)*z),De.set(te.x+.014*Math.sin(k),te.y-.02,te.z-.014*Math.cos(k)),V.push(...te,...Re,...De),de.setHSL(.229+r()*.077,.25+r()*.26,.16+r()*.16),se.push(de.r,de.g,de.b,de.r*.8,de.g*.8,de.b*.8,de.r*.68,de.g*.68,de.b*.68)}}let nt=[];function fe(Z,S,D,N=.026){le(Z,S,D,N,N*1.14,N,F),nt.push([Z,S,D,N])}if(!t)for(let Z of[-2.47,2.47])for(let S=0;S<30;S++){let D=Z+(S/29-.5)*2.59,N=2.422-.08*Math.sin(S/29*Math.PI);Ee(D,N,.864+.04*r(),.134),S%3===0&&fe(D,N-(S%2?.048:.015),.944),S%7===1&&le(D,N+.042,.857,.051,.03,.047,p)}for(let Z of[-.708,.708])for(let S=0;S<16;S++){let D=.83+S*.09;Ee(Z,D,.668,.092),S%4===0&&fe(Z,D,.773,.021)}for(let Z=0;Z<38;Z++){let S=Z/38*Math.PI*2,D=.299*Math.cos(S),N=1.71+.339*Math.sin(S);Ee(D,N,.527+.029*r(),.124),Z%3===0&&le(D,N,.627,.027,.025,.023,x),Z%7===0&&le(D,N+.045,.583,.049,.018,.042,p)}for(let Z of[-1,1]){let S=new Xt;S.moveTo(0,0),S.bezierCurveTo(Z*.082,.075,Z*.19,.09,Z*.169,-.002),S.bezierCurveTo(Z*.141,-.087,Z*.055,-.046,0,0),S.closePath();let D=new Xt;D.moveTo(0,0),D.lineTo(Z*.11,-.198),D.lineTo(Z*.138,-.171),D.lineTo(Z*.187,-.215),D.lineTo(Z*.068,.01),D.closePath(),oe(new rn(S,{depth:.027,bevelEnabled:!0,bevelSize:.007,bevelThickness:.007,bevelSegments:1}),O,0,1.82,.655),oe(new Zn(D),O,0,1.817,.668)}le(0,1.82,.695,.051,.047,.034,O);let ve=new Pt;ve.setAttribute("position",new tt(V,3)),ve.setAttribute("color",new tt(se,3)),ve.computeVertexNormals(),i.add(new et(ve,a("#ffffff",{vertexColors:!0,side:Ot})));let L=[];for(let Z of[-.778,.778]){W(Z,2.48,.57,.13,.24,.065,g),re([[Z,2.49,.62],[Z,2.54,.706],[Z,2.49,.81],[Z,2.43,.83]],.014,g),ue(Z,2.42,.81,.185,.1,g,4,0,Math.PI*.015),le(Z,2.478,.81,.083,.045,.086,p),ue(Z,2.448,.81,.13,.082,p,4);let N=new et(new Wt(.128,.087,.234,4,1,!0,Math.PI/4),G);N.position.set(Z,2.11+.15,.81),t&&(N.userData.noShadow=!0),i.add(N),ue(Z,2.11+.024,.81,.112,.06,g,4),le(Z,2.11-.025,.81,.038,.045,.036,g);for(let J of[-1,1])for(let C of[-1,1])re([[Z+J*.065,2.11+.039,.81+C*.067],[Z+J*.093,2.11+.271,.81+C*.093]],.01,g),re([[Z+J*.066,2.11+.085,.81+C*.067],[Z-J*.092,2.11+.234,.81+C*.093]],.005,g);if(t)L.push(["porta "+(Z<0?"sinistra":"destra"),[Z,2.11+.15,.81],[0,0,1],!0]);else{let J=new _i("#ffad65",2.1,3.05,1.8);J.position.set(Z,2.11+.15,1.01),i.add(J)}nt.push([Z,2.11+.16,.81,t?.044:.076])}if(!t)for(let Z of[-3.3,3.3]){ue(Z,.185,.89,.24,.33,d,13),ue(Z,.346,.89,.252,.035,m,13);for(let S=0;S<6;S++){let D=.397-S*.051,N=.51+S*.144;oe(new yi(D,.42,12),b,Z,N,.91,0,S*.34),oe(new yi(D*.83,.192,12),p,Z,N+.095,.908,0,S*.34+.19)}for(let S=0;S<12;S++){let D=S*2.39,N=.319-S*.019,J=.57+S*.056,C=Z+Math.sin(D)*N,k=.92+Math.cos(D)*N;S%3===0?le(C,J,k,.032,.03,.033,x):fe(C,J,k,.019)}}let Ne=new gt;Ne.position.set(-2.24,1.49,t?1.043:.75),i.add(Ne);let ge=new gt;ge.position.set(2.24,1.41,.816),i.add(ge);let be=a("#33493c",{roughness:.92,emissive:"#233e35",emissiveIntensity:.75});if(t||W(-2.24,1.49,.719,2.67,1.74,.022,be),t||W(-1.04,.008,1.13,.72,.061,.74,d),!t){let Z=new _i("#ffc38a",10.7,7.3,1.84);Z.position.set(-.45,2,1.34),i.add(Z)}let xe=new Yn({color:"#fff0af",transparent:!0,opacity:.38,depthWrite:!1,blending:fs}),ke=document.createElement("canvas");ke.width=ke.height=64;let we=ke.getContext("2d"),P=we.createRadialGradient(32,32,1,32,32,31);P.addColorStop(0,"#fff5babb"),P.addColorStop(.24,"#edc4865a"),P.addColorStop(1,"#edc48600"),we.fillStyle=P,we.fillRect(0,0,64,64);let T=new fn(ke);T.colorSpace=Rt,xe.map=T;let Q=new Ns().copy(new At(1,1)),ce=[],me=[],he=[];for(let[Z,S,D,N]of nt)ce.push(Z,S,D+.014),me.push(N*7.9),he.push(N>.06?.72:.51);Q.instanceCount=nt.length,Q.setAttribute("lampOrigin",new Tn(new Float32Array(ce),3)),Q.setAttribute("lampScale",new Tn(new Float32Array(me),1)),Q.setAttribute("lampAlpha",new Tn(new Float32Array(he),1));let Fe=new et(Q,new $t({uniforms:{tGlow:{value:T},color:{value:new je("#ffca77")}},vertexShader:`attribute vec3 lampOrigin;attribute float lampScale,lampAlpha;varying vec2 vUv;varying float vA;
    void main(){vUv=uv;vA=lampAlpha;vec4 p=modelViewMatrix*vec4(lampOrigin,1.);p.xy+=position.xy*lampScale;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform sampler2D tGlow;uniform vec3 color;varying vec2 vUv;varying float vA;
    void main(){float a=texture2D(tGlow,vUv).a;gl_FragColor=vec4(color,a*vA);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,blending:fs}));Fe.frustumCulled=!1,i.add(Fe);let Pe=new et(new At(7.5,4.2),xe);Pe.position.set(-.3,.018,2.02),Pe.rotation.x=-Math.PI*.5,t||i.add(Pe);let Le=new gt;Le.position.set(2.42,.876,.74),i.add(Le);function Ge(Z,S,D,N,J){let C=new et(Z,S);return C.position.set(D,N,J),Le.add(C),C}Ge(new Dt(.37,.067,.19),x,0,0,0),Ge(new Dt(.15,.16,.17),M,-.074,.095,0),Ge(new Dt(.079,.065,.016),B,-.069,.124,.091);let _e=Ge(new Wt(.062,.062,.27,12),y,.055,.077,0);_e.rotation.z=Math.PI*.5,Ge(new Wt(.029,.025,.085,10),g,.153,.159,0);let Oe=[];for(let Z of[-.11,.105]){let S=Ge(new Wt(.06,.06,.044,12),g,Z,-.023,.102);S.rotation.x=Math.PI*.5,Oe.push(S)}t&&(Le.visible=!1);function $e(Z){Le.position.x=2.3+Math.sin(Z*.00105)*.58;for(let S of Oe)S.rotation.y=Z*.018}for(let[Z,S]of K){let D=Ys(S);if(D){let N=new et(D,Z);N.receiveShadow=Z.transparent!==!0,N.castShadow=[m,_,R,M,d,X,g].includes(Z),i.add(N)}S.forEach(N=>N.dispose())}return{root:i,glass:Ne,rightGlass:ge,animate:$e,porchFixtures:L,door:new U(0,1.43,.67),toy:new U(2.17,1.45,.78)}}function Qy(n,e,t,i,s=4){let r=e*t,o=Math.min(s,r<=95e4?4:r<=22e5?2:0);if(o<2)return 0;try{let a=n.getInternalformatParameter(n.RENDERBUFFER,i,n.SAMPLES),l=n.getInternalformatParameter(n.RENDERBUFFER,n.DEPTH_COMPONENT24,n.SAMPLES);return[4,2].find(c=>c<=o&&a.includes(c)&&l.includes(c))??0}catch{return 0}}function Gf(n,e,{quietHorizon:t=!1,edgeSmoothing:i=!0,sampleBudget:s=4,compact:r=!1}={}){let o=null,a=0,l=new Rs,c=new Us(-1,1,1,-1,0,1),h=new $t({defines:r?{OPTICAL_TAPS:6,MIST_TAPS:4}:{OPTICAL_TAPS:9,MIST_TAPS:7},depthTest:!1,depthWrite:!1,uniforms:{radiance:{value:null},depthTex:{value:null},pixel:{value:new Se},opticalPixel:{value:new Se},focus:{value:6},near:{value:e.near},far:{value:e.far},intensity:{value:1},invProj:{value:new St},camWorld:{value:new St},fogAnchor:{value:new U},fogColor:{value:new je("#4c6177")},clock:{value:0},edgeAA:{value:0},quietHorizon:{value:t?1:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});l.add(new et(new At(2,2),h));let u=new Se;return{resize(m=1){n.getDrawingBufferSize(u);let f=Math.round(u.x),g=Math.round(u.y);if(!f||!g||(h.uniforms.opticalPixel.value.set(m/f,m/g),o&&o.width===f&&o.height===g))return;o&&o.dispose();let v=n.extensions.has("EXT_color_buffer_float"),p=n.getContext();a=i?Qy(p,f,g,v?p.RGBA16F:p.RGBA8,s):0,h.uniforms.edgeAA.value=i&&a===0?1:0,o=new qn(f,g,{type:v?Si:Fn,samples:a,resolveDepthBuffer:!0,depthBuffer:!0,stencilBuffer:!1,minFilter:vn,magFilter:vn}),o.depthTexture=new Ps(f,g,bi),h.uniforms.radiance.value=o.texture,h.uniforms.depthTex.value=o.depthTexture,h.uniforms.pixel.value.set(1/f,1/g)},draw(m,f,g=1,v,p=0){if(!o||g===0){n.render(m,e);return}h.uniforms.focus.value=f,h.uniforms.intensity.value=g,h.uniforms.invProj.value.copy(e.projectionMatrixInverse),h.uniforms.camWorld.value.copy(e.matrixWorld),v&&h.uniforms.fogAnchor.value.copy(v),h.uniforms.clock.value=p,n.setRenderTarget(o),n.render(m,e),n.setRenderTarget(null);let d={triangles:n.info.render.triangles,calls:n.info.render.calls,renderPixels:o.width*o.height,antialias:i?a?"MSAA "+a+"\xD7":"FXAA":"no"};return n.render(l,c),d}}}function Xl(n,e){let t=Math.min(1152/n,384/e);return[Math.max(1,Math.round(n*t)),Math.max(1,Math.round(e*t))]}function ql(n,e,t,i,s,r){let o=c=>"bold "+c+'px Georgia, "Times New Roman", serif';n.font=o(s);let a=n.measureText(e).width||1,l=Math.min(s,Math.floor(s*r/a));return l!==s&&(n.font=o(Math.max(1,l))),n.fillText(e,t,i),l}var ex="#d9ad66";function Js(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.lineTo(e+i-r,t),n.quadraticCurveTo(e+i,t,e+i,t+r),n.lineTo(e+i,t+s-r),n.quadraticCurveTo(e+i,t+s,e+i-r,t+s),n.lineTo(e+r,t+s),n.quadraticCurveTo(e,t+s,e,t+s-r),n.lineTo(e,t+r),n.quadraticCurveTo(e,t,e+r,t),n.closePath()}function Hf(n,e,t,i){n.save(),n.translate(e,t),n.beginPath(),n.moveTo(0,-i),n.lineTo(i*.18,-i*.22),n.lineTo(i*.7,0),n.lineTo(i*.18,i*.22),n.lineTo(0,i),n.lineTo(-i*.18,i*.22),n.lineTo(-i*.7,0),n.lineTo(-i*.18,-i*.22),n.closePath(),n.fillStyle=ex,n.fill(),n.restore()}function Yl(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i,s),n.strokeStyle="#a78049",n.lineWidth=1.5,n.beginPath(),n.moveTo(-2,3),n.quadraticCurveTo(13,-6,38,10),n.stroke();for(let r=0;r<5;r++){let o=r*6.4,a=r*1.35-2;for(let l of[-1,1])n.save(),n.translate(o,a),n.rotate(l*(.55+r*.055)),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(4,-5,9,-3),n.lineTo(15,-3),n.quadraticCurveTo(12,1,16,2),n.lineTo(13,5),n.quadraticCurveTo(9,8,0,0),n.fillStyle=(r+l)%2?"#4c7350":"#35583e",n.fill(),n.strokeStyle="#8c9b60",n.lineWidth=.48,n.beginPath(),n.moveTo(1,1),n.lineTo(13,3),n.stroke(),n.restore()}for(let[r,o,a]of[[5,1,4],[12,3,3.8],[8,7,3.7]])n.fillStyle="#ab3939",n.beginPath(),n.arc(r,o,a,0,2*Math.PI),n.fill(),n.fillStyle="#e99c76",n.beginPath(),n.arc(r-1,o-1,1.08,0,2*Math.PI),n.fill();n.restore()}function Jh(n,e,t){n.save(),n.scale(e/704,t/456),Js(n,12,9,680,438,20),n.lineWidth=4,n.strokeStyle="#694737",n.stroke(),Js(n,16,13,672,430,15),n.lineWidth=1.6,n.strokeStyle="#c3975c",n.stroke(),Js(n,22,18,660,420,12),n.lineWidth=.9,n.strokeStyle="#906943a8",n.stroke(),n.restore()}function Wf(n,e,t){n.save(),Js(n,10,7,e-20,t-14,22),n.clip();let i=n.createRadialGradient(e*.5,t*.3,22,e*.5,t*.47,e*.68);i.addColorStop(0,"#274637"),i.addColorStop(.58,"#1c3229"),i.addColorStop(1,"#111f1b"),n.fillStyle=i,n.fillRect(0,0,e,t);let s=90319,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<1100;o++){let a=r()*e,l=r()*t;n.fillStyle=o%2?"rgba(234,216,169,.035)":"rgba(5,13,9,.092)",n.fillRect(a,l,1+r()*2,1+r()*10)}for(let o=1;o<13;o++){let a=17+(e-34)*o/13;n.fillStyle="rgba(6,23,17,.16)",n.fillRect(a,8,1,t-16),n.fillStyle="rgba(121,155,122,.048)",n.fillRect(a+1.5,8,1,t-16)}n.restore(),Jh(n,e,t),Yl(n,26,32,1,1),Yl(n,e-26,32,-1,1),Yl(n,26,t-31,1,-1),Yl(n,e-26,t-31,-1,-1);for(let o of[32,e-32])for(let a of[106,151,241,316,394])Hf(n,o,a,3.8);n.strokeStyle="#d5ad706f",n.lineWidth=1.2;for(let o of[-1,1])n.beginPath(),n.moveTo(e/2+o*15,76),n.lineTo(e/2+o*208,76),n.stroke();Hf(n,e/2,76,6.6),n.font="600 13px Georgia",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#e4c695",n.fillText("S A N T A  C L A U S  T O Y S",e/2,20)}function Xf(n,e){for(let t of[-1,1]){n.save(),n.translate(t===1?73:e-73,74),n.scale(t,1);for(let[i,s]of[[-.4,1],[-.12,.92],[.2,.84],[1.8,.7],[1.52,.68]]){n.save(),n.rotate(i),n.scale(s,s),n.strokeStyle="#286836",n.lineWidth=3,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(43,-11,123,3),n.stroke();for(let r=1;r<=16;r++){let o=r*7,a=-(8*Math.sin(r/16*Math.PI));for(let l of[-1,1])n.strokeStyle=r%3?"#237039":"#30613a",n.lineWidth=r%3?2.5:3.7,n.beginPath(),n.moveTo(o,a),n.quadraticCurveTo(o+7,a+l*9,o+16,a+l*(15-Math.abs(r-8)*.67)),n.stroke()}for(let[r,o,a]of[[48,-7,4.2],[58,1,3.8],[72,-4,4.2],[90,5,3.4]])n.fillStyle="#d11423",n.beginPath(),n.arc(r,o,a,0,7),n.fill();n.restore()}n.strokeStyle="#ed1824",n.lineWidth=5.5,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-3,-8,-25,-49,-8,-46),n.bezierCurveTo(12,-44,10,-22,0,0),n.bezierCurveTo(-31,-22,-55,-11,-49,2),n.bezierCurveTo(-43,19,-23,14,0,0),n.bezierCurveTo(31,-22,41,20,90,8),n.moveTo(0,0),n.bezierCurveTo(-18,37,6,47,-10,79),n.bezierCurveTo(-16,96,-18,108,-8,120),n.stroke(),n.restore()}}var Kn=n=>document.getElementById(n),yn=1584,ui=1110,Jl=2.45,$h=Jl*ui/yn,$l="#f0d1a0",tx=new Set(["demo-reset","demo-exit","demo-action","demo-day"]),Zl=new Set(["Viola","Roby"]),nx=[["Viola",320,467,392,220,"Viola"],["Roby",774,467,392,220,"Roby"],["actions",276,802,391,140,"Buone azioni"],["letter",792,802,545,140,"La mia letterina"],["gifts",1308,802,390,140,"Pacchi"],["start",431,1022,700,91,"Lettera di Babbo Natale"],["adult",1003,1022,392,91,"Area Genitori"],["demo-reset",1264,1022,88,88,""],["demo-exit",1364,1022,88,88,""],["sound",1464,1022,88,88,""],["demo-link",1364,1022,88,88,""],["demo-action",565,929,163,50,"+1 azione"],["demo-day",1030,929,242,50,"Simula il 25/12"]];function qf(n,e,t){let i=t/2,s=Math.max(0,(e-t)/2);return n.absarc(s,0,i,-Math.PI/2,Math.PI/2,!1),n.absarc(-s,0,i,Math.PI/2,Math.PI*1.5,!1),n.closePath(),n}function Yf(n,e,t=0){let i=qf(new Xt,n,e);return t>0&&i.holes.push(qf(new Is,n-t*2,e-t*2)),i}var ix=(n,e)=>[(n/yn-.5)*Jl,(.5-e/ui)*$h];function Zf(n,e,t){return new rn(n,{depth:e,bevelEnabled:!0,bevelSegments:5,bevelThickness:t,bevelSize:t,curveSegments:26,steps:1})}function Jf(n,e){let t=new Nt({color:n,roughness:e,emissive:n,emissiveIntensity:.48});return t.customProgramCacheKey=()=>"register-enamel-surface-v1",t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 enamelUV; varying vec2 vEnamel;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEnamel=enamelUV;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vEnamel;`).replace("#include <color_fragment>",`#include <color_fragment>
    vec2 enamelPoint=(vEnamel-vec2(.51,.57))*vec2(1.38,1.08);
    float enamelGloss=1.-smoothstep(.06,.69,length(enamelPoint));
    diffuseColor.rgb=diffuseColor.rgb*(.85+.22*enamelGloss)+vec3(.037,.035,.025)*enamelGloss;`)},t}function sx(n,e,t){let i=n.attributes.position,s=new Float32Array(i.count*2);for(let r=0;r<i.count;r++)s[r*2]=i.getX(r)/e+.5,s[r*2+1]=i.getY(r)/t+.5;return n.setAttribute("enamelUV",new en(s,2))}function $f(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new fn(t);return i.colorSpace=Rt,i.anisotropy=6,[t.getContext("2d"),i]}function Kf(n,e=.3){return new Nt({map:n,transparent:!0,depthWrite:!1,roughness:.8,emissiveMap:n,emissive:"#ffe4b2",emissiveIntensity:e})}function rx(n,e,t,i){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.closePath(),n.fill()}function ox(n,e,t){if(n.lineWidth=28,n.lineCap="round",n.lineJoin="round",n.strokeStyle=$l,n.fillStyle=$l,e==="sound"){n.beginPath(),n.moveTo(202,313),n.lineTo(202,186),n.lineTo(322,158),n.lineTo(322,285),n.stroke();for(let[r,o]of[[177,314],[296,287]])n.beginPath(),n.ellipse(r,o,39,26,-.33,0,Math.PI*2),n.fill();t&&(n.strokeStyle="#c08367",n.lineWidth=14,n.beginPath(),n.moveTo(143,373),n.lineTo(367,143),n.stroke())}else e==="demo-reset"?(n.beginPath(),n.arc(256,256,82,-Math.PI*.73,Math.PI*.96,!1),n.stroke(),n.beginPath(),n.moveTo(142,140),n.lineTo(145,243),n.lineTo(249,194),n.closePath(),n.fill()):e==="demo-exit"?(n.beginPath(),n.moveTo(248,168),n.lineTo(162,168),n.lineTo(162,343),n.lineTo(248,343),n.stroke(),n.beginPath(),n.moveTo(216,256),n.lineTo(354,256),n.moveTo(302,208),n.lineTo(356,256),n.lineTo(302,305),n.stroke()):(n.beginPath(),n.moveTo(219,159),n.lineTo(346,254),n.lineTo(219,349),n.closePath(),n.fill())}function jf(n,{demo:e=!1}={}){let t=new gt;t.name="Comandi della vetrina",t.position.set(-.023,.058,0),n.add(t);let i=Jf("#32674c",.52),s=Jf("#843344",.42),r=new Nt({color:"#ca9e66",metalness:.4,roughness:.52}),o=r.clone();o.color.set("#e5b983"),o.emissive.set("#ab5b28"),o.emissiveIntensity=.36;let[a,l]=$f(yn,ui),c=new et(new At(Jl,$h),Kf(l,.65));c.position.z=.036,c.userData.print=!0,t.add(c);let h=new Map,u=null,m=null,f=null;for(let[v,p,d,M,x,y]of nx){let B=M===x,E=new gt,F=new gt,[I,b]=ix(p,d),_=M*Jl/yn,R=x*$h/ui,X=Zl.has(v)?.022:.01;E.position.set(I,b,.045),t.add(E),E.add(F),F.position.z=.031;let O=new et(Zf(Yf(_,R,X),.029,.0037),r);O.position.z=.01,E.add(O);let G=_-X*1.95,K=R-X*1.95,$=new et(sx(Zf(Yf(G,K),.025,.003),G,K),i);$.userData.command=v,F.add($);let oe=G*(B?.94:.99),W=K*(B?.94:.91),[ue,le]=$f(...B?[384,384]:Xl(oe,W)),re=new et(new At(oe,W),Kf(le,.51));re.position.z=.029,F.add(re),h.set(v,{button:E,cap:F,top:$,frame:O,ink:ue,map:le,w:M,h:x,title:y,circular:B,x:p,y:d})}function g(){let v=!Kn("start"),p=v?e:!Kn("demo-bar")?.hidden,d=Kn("Viola")?.getAttribute("aria-pressed")==="true"?"Viola":Kn("Roby")?.getAttribute("aria-pressed")==="true"?"Roby":null,M=Math.min(10,Number(Kn("score")?.textContent)||0),x=Kn("count")?.textContent.trim()||"0",y=(Kn("next")?.textContent||"").trim()||(d?"Leggi la posta e porta la tua letterina":"Scegli Viola o Roby"),B=Kn("boardFace")?.dataset.santaNext,E=Kn("sound")?.getAttribute("aria-pressed")==="true",F=Kn("demo-day")?.getAttribute("aria-pressed")==="true",I=!!Kn("letter")?.textContent.includes("spedita"),b=[p,d,M,x,y,E,F,I,B].join("|");if(f===b)return;f=b,u=d,a.clearRect(0,0,yn,ui),a.save(),Js(a,22,17,yn-44,ui-34,50),a.clip();let _=a.createRadialGradient(yn*.5,ui*.64,130,yn*.5,ui*.62,yn*.67);if(_.addColorStop(0,"#5a7063"),_.addColorStop(.52,"#3b5142"),_.addColorStop(1,"#243b2c"),a.fillStyle=_,a.fillRect(0,0,yn,ui),d){let X=d==="Viola"?320:774,O=467,G=a.createRadialGradient(X,O,34,X,O,318);G.addColorStop(0,"#ffc18157"),G.addColorStop(.53,"#e6b88431"),G.addColorStop(1,"#ffd39200"),a.fillStyle=G,a.fillRect(0,0,yn,ui)}a.restore(),Jh(a,yn,ui),Xf(a,yn),a.textAlign="center",a.textBaseline="middle",a.fillStyle=$l,a.font='bold 54px "Cooper Black",Georgia,serif',a.fillText("SANTA CLAUS TOYS",yn/2,79),a.font='bold 139px "Cooper Black",Georgia,serif',a.fillText("La Posta della Vigilia",yn/2,213,1385),a.strokeStyle="#e6bf8e",a.lineWidth=5;{Js(a,1058,321,395,292,35),a.stroke(),a.font="italic 900 190px Georgia,serif",a.fillText(d?String(M):"\u2013",1255,434,336),a.font="bold 51px Georgia,serif",a.fillText("Buone Azioni",1255,554,342);let X=y,O=53;for(a.font="bold "+O+"px Georgia,serif";O>28&&a.measureText(X).width>720;)a.font="bold "+--O+"px Georgia,serif";a.fillText(X,yn/2,676);for(let[G,K]of[[213,410],[1174,1371]])a.beginPath(),a.moveTo(G,673),a.lineTo(K,673),a.stroke()}let R=p?[[191,432],[1157,1349]]:[[445,738],[846,1139]];for(let[X,O]of R)a.beginPath(),a.moveTo(X,927),a.lineTo(O,927),a.stroke();rx(a,yn/2,927,25),l.needsUpdate=!0;for(let[X,O]of h){O.button.visible=(!tx.has(X)||p)&&(X!=="demo-link"||!p),O.top.material=X==="start"||X===u?s:i,O.frame.material=X===B?o:r;let G=O.ink,K=G.canvas.width,$=G.canvas.height;if(G.clearRect(0,0,K,$),O.circular)G.save(),G.scale(K/512,$/512),ox(G,X,X==="sound"&&!E),G.restore();else{let oe=X==="gifts"?"Pacchi \u2022 "+(d?x:"\u2013"):X==="letter"&&I?"Lettera spedita":X==="demo-day"&&F?"Prima di Natale":O.title;if(G.fillStyle=$l,G.textAlign="center",G.textBaseline="middle",ql(G,oe,K/2,$*.54,Math.round($*(Zl.has(X)?.49:.59)),K*(Zl.has(X)?.7:.87)),Zl.has(X))for(let W of[K*.111,K*.889]){let ue=$*.53,le=$*.049;G.fillStyle="#e5c494",G.beginPath(),G.arc(W,ue,le,0,Math.PI*2),G.fill(),G.strokeStyle="#9f794c",G.lineWidth=le*.27,G.beginPath(),G.moveTo(W-le*.43,ue-le*.68),G.lineTo(W+le*.36,ue+le*.68),G.stroke()}}O.map.needsUpdate=!0}}return{group:t,refresh:g,setBrassReflection(v){v&&(r.color.set("#cc9e68"),r.metalness=.94,r.roughness=.29,r.roughnessMap??=Hl(),r.envMap=v,r.envMapIntensity=1.42,r.needsUpdate=!0,o.metalness=r.metalness,o.roughness=r.roughness,o.roughnessMap=r.roughnessMap,o.envMap=v,o.envMapIntensity=1.42,o.needsUpdate=!0)},brassIntensityForTest(v){r.envMapIntensity=v},press(v){m=h.has(v)?v:null},fire(v){let p=h.get(v);p?.button.visible&&(p.cap.position.z=.012,Kn(v)?.click())},tick(v){for(let[p,d]of h){let M=p===m?.009:.031;d.cap.position.z+=(M-d.cap.position.z)*Math.min(1,v*22)}},hits(){return[...h.values()].filter(v=>v.button.visible).map(v=>v.top)},state(){return{visible:[...h].filter(([,v])=>v.button.visible).map(([v])=>v),pressed:m,selected:u,brass:!!r.envMap}}}}var Do=new U;function jn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Do.copy(e),Do[i]=0,Do.normalize();let c=.5*o/(o+a),h=1-Do.angleTo(n)/l;return Math.sign(Do[t])===1?h*c:a/(o+a)+c+c*(1-h)}var $s=class extends Dt{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,f=h.length/6,g=new U,v=.5/s;for(let p=0,d=0;p<h.length;p+=3,d+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*r,h[p+1]=c.y*Math.sign(a.y)+l.y*r,h[p+2]=c.z*Math.sign(a.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/f)){case 0:g.set(1,0,0),m[d+0]=jn(g,l,"z","y",r,i),m[d+1]=1-jn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),m[d+0]=1-jn(g,l,"z","y",r,i),m[d+1]=1-jn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),m[d+0]=1-jn(g,l,"x","z",r,e),m[d+1]=jn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),m[d+0]=1-jn(g,l,"x","z",r,e),m[d+1]=1-jn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),m[d+0]=1-jn(g,l,"x","y",r,e),m[d+1]=1-jn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),m[d+0]=jn(g,l,"x","y",r,e),m[d+1]=1-jn(g,l,"y","x",r,t);break}}};var Qn=n=>document.getElementById(n);function Qf(n,{demo:e=!1,christmas:t=!1}={}){if(t)return jf(n,{demo:e});let i=new gt;i.name="Comandi della vetrina",n.add(i);let s=704,r=456,o=2.76,a=1.81,l={oak:"#5a3226",red:"#903c32",green:"#294036",cream:"#ffe7b0"},c=new Nt({color:t?"#c7934f":"#8a6743",metalness:.26,roughness:.65}),h=new Nt({color:t?"#304d3a":l.oak,metalness:.07,roughness:.67}),u=new Nt({color:t?"#6c2e28":"#bf8850",metalness:.1,roughness:.59}),m=new Nt({color:"#712a27",metalness:.1,roughness:.52}),f=document.createElement("canvas");f.width=s,f.height=r;let g=f.getContext("2d"),v=new fn(f);v.colorSpace=Rt,v.anisotropy=4;let p=new et(new At(o,a),new Nt({map:v,transparent:!0,alphaTest:.17,depthWrite:!0,roughness:.88,emissive:"#ffe4b2",emissiveMap:v,emissiveIntensity:.23}));p.position.z=.036,i.add(p),p.userData.print=!0;let d=new Map,M=null,x="",y=[["start",352,111,414,53,"Lettera di Babbo Natale"],["Viola",180,177,150,49,"Viola"],["Roby",353,177,150,49,"Roby"],["actions",161,290,182,50,"Buone azioni"],["letter",351,290,182,50,"La mia letterina"],["gifts",546,290,172,50,"Pacchi"],["sound",125,369,62,47,"\u266B"],["adult",260,369,180,47,"Area adulti"],["demo-link",451,369,172,47,"Modalit\xE0 prova"],["demo-action",406,364,124,39,"+1 azione"],["demo-day",562,364,182,39,"Simula il 25/12"],["demo-exit",408,417,101,32,"Esci"],["demo-reset",533,417,113,32,"Ricomincia"]],B=[["start",352,111,414,53,"Apri la lettera di Babbo Natale"],["Viola",180,177,142,47,"Viola"],["Roby",347,177,142,47,"Roby"],["actions",167,282,150,50,"Buone azioni"],["letter",351,282,174,50,"La mia letterina"],["gifts",533,282,145,50,"Pacchi"],["sound",128,372,59,39,"\u266B"],["adult",260,372,164,39,"Area adulti"],["demo-link",490,372,192,39,"Modalit\xE0 prova"],["demo-action",460,417,142,32,"+1 azione"],["demo-day",498,372,172,39,"Simula il 25/12"],["demo-exit",174,417,98,32,"Esci"],["demo-reset",296,417,132,32,"Ricomincia"]],E=(I,b)=>[(I/s-.5)*o,(.5-b/r)*a];for(let[I,b,_,R,X,O]of t?B:y){let G=new gt,[K,$]=E(b,_);G.position.set(K,$,.045),i.add(G);let oe=R*o/s,W=X*a/r,ue=new et(new $s(oe+.026,W+.02,.05,2,.021),c);ue.position.z=.011,G.add(ue);let le=new gt;le.position.z=.063,G.add(le);let re=new et(new $s(oe,W,.07,2,.024),t&&I==="start"?m:h);re.userData.command=I,le.add(re);let ye=document.createElement("canvas"),ae=oe*.947,V=W*.84;[ye.width,ye.height]=Xl(ae,V);let se=ye.getContext("2d"),de=new fn(ye);de.colorSpace=Rt,de.anisotropy=4;let te=new et(new At(ae,V),new Nt({map:de,transparent:!0,alphaTest:.13,emissiveMap:de,emissive:"#fff1cc",emissiveIntensity:.3,roughness:.78}));te.position.z=.037,te.userData.command=I,le.add(te),d.set(I,{button:G,top:re,front:te,cap:le,pc:se,map:de,paper:ye,title:O})}function F(){let I=!!Qn("start"),b=!I,_=b?e:!Qn("profiles")?.hidden,R=b?e:!Qn("demo-bar")?.hidden,X=b||Qn("Viola")?.getAttribute("aria-pressed")==="true",O=Qn("score")?.textContent.trim()||"0",G=Qn("count")?.textContent.trim()||"0",K=Qn("sound")?.getAttribute("aria-pressed")==="true",$=Qn("demo-day")?.getAttribute("aria-pressed")==="true",oe=(Qn("next")?.textContent||"").trim(),W=[_,R,X,O,G,K,$,oe,Qn("letter")?.textContent].join("~");if(W===x)return;x=W,g.clearRect(0,0,s,r),t&&Wf(g,s,r),g.textAlign="center",g.textBaseline="middle",g.fillStyle=l.cream,g.font=t?"bold 49px Georgia":"bold 54px Georgia",g.fillText("La Posta della Vigilia",s/2,t?48:44,t?568:s),t||(g.strokeStyle="#e3bd7b8a",g.lineWidth=1.4,g.beginPath(),g.moveTo(80,76),g.lineTo(s-80,76),g.stroke()),t&&(g.strokeStyle="#c0995c64",g.lineWidth=1.3,g.beginPath(),g.moveTo(94,322),g.lineTo(s-94,322),g.stroke(),g.font="14px Georgia",g.fillStyle="#ddc28f",g.fillText(R?"AREA ADULTI E MODALIT\xC0 PROVA":"PER I GRANDI",s/2,338),g.fillStyle=l.cream),_?(g.font="bold 35px Georgia",g.textAlign="left",g.fillText(O,462,172),g.font="21px Georgia",g.fillText("buone azioni",462,209),g.textAlign="center",g.font="24px Georgia",g.fillText(oe||"Leggi la posta e porta la tua letterina",s/2,231)):t?(g.font="italic 36px Georgia",g.fillText("Per Viola e Roby",s/2,139)):(g.font="italic 31px Georgia",g.fillText("Per Viola e Roby",s/2,205),g.font="22px Georgia",g.fillText("Prima tappa: apri la lettera di Babbo Natale.",s/2,250)),v.needsUpdate=!0;let ue=new Set(["Viola","Roby","actions","letter","gifts"]),le=new Set(["demo-action","demo-day","demo-exit","demo-reset"]);for(let[re,ye]of d){ye.button.visible=(!ue.has(re)||_)&&(!le.has(re)||R)&&(re!=="demo-link"||!R)&&(!t||re!=="demo-action"||_),t&&re==="start"&&(ye.button.position.y=E(352,_?111:205)[1]),(re==="Viola"||re==="Roby")&&(ye.top.material=re==="Viola"&&X||re==="Roby"&&!X?u:h);let ae=t&&re==="start"?_?"Lettera di Babbo Natale":ye.title:re==="gifts"?"Pacchi \xB7 "+G:re==="letter"&&Qn("letter")?.textContent.includes("spedita")?"Lettera spedita":re==="sound"?K?"\u266B On":"\u266B Off":re==="demo-day"&&$?"Prima di Natale":ye.title,V=ye.paper.width,se=ye.paper.height;ye.pc.clearRect(0,0,V,se),ye.pc.textBaseline="middle",ye.pc.textAlign="center",ye.pc.fillStyle="#ffedbd",ql(ye.pc,ae,V/2,se*.52,Math.round(se*.58),V*.89),ye.map.needsUpdate=!0}}return{group:i,refresh:F,setBrassReflection(I){!t||!I||(c.color.set("#cc9e68"),c.metalness=.94,c.roughness=.29,c.roughnessMap??=Hl(),c.envMap=I,c.envMapIntensity=1.42,c.needsUpdate=!0)},brassIntensityForTest(I){c.envMapIntensity=I},press(I){M=d.has(I)?I:null},fire(I){let b=d.get(I);b?.button.visible&&(b.cap.position.z=.035,Qn(I)?.click())},tick(I){for(let[b,_]of d){let R=b===M?.028:.063;_.cap.position.z+=(R-_.cap.position.z)*Math.min(1,I*22)}},hits(){let I=[];for(let b of d.values())b.button.visible&&I.push(b.top,b.front);return I},state(){return{visible:[...d].filter(([,I])=>I.button.visible).map(([I])=>I),pressed:M,brass:!!c.envMap}}}}function ep(n,{town:e,shop:t,mailbox:i,envelope:s,parcels:r,ui:o,isVisible:a,nestedShop:l=!1}){let c=new Fs,h=new Se,u=new cs,m=new St,f=new U,g=new U,v=new U,p=new U,d=new Xn(new U(0,1,0),.096),M=[],x=[];i.traverse(re=>{re.isMesh&&re.material?.transparent!==!0&&M.push(re)});let y=re=>re.isMesh&&re.material?.visible!==!1&&re.material?.transparent!==!0;for(let re of t.children)y(re)&&x.push(re);if(l){for(let re of t.children)if(!(!re.isGroup||re===i))for(let ye of re.children)ye!==o?.group&&y(ye)&&x.push(ye)}let B=t.getObjectByName("Tiro di Babbo Natale"),E=[];if(B){E.push(new Pn(new U(-.84,.06,-1.7),new U(.84,1.78,1.4)));for(let re=0;re<4;re++)for(let ye of[-1,1]){let ae=ye*.72,V=2.92+re*2.08;E.push(new Pn(new U(ae-.33,.09,V-.7),new U(ae+.33,2.1,V+.96)))}}let F=B?B.matrixWorld.clone().invert():null,I=e.userData.focusVolumes||[],b=[];s.traverse(re=>{re.isMesh&&b.push(re)}),r.traverse(re=>{re.isMesh&&b.push(re)});let _=(re,ye)=>(re.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:ye}),R=new U(1/0,0,0),X=new Sn,O=new Se,G=-1/0,K=0,$=!1,oe=!1,W=0,ue=null;function le(re,ye){h.set(re,ye),c.setFromCamera(h,n),c.far=54;let ae=c.intersectObjects([...M,...x,...o?.hits()||[]],!1).find(de=>a(de.object)),V=ae?M.includes(ae.object)?"cassetta":ae.object.userData.command?"vetrina":"negozio":null,se=ae?.distance??1/0;if(ae&&p.copy(ae.point),F){u.copy(c.ray).applyMatrix4(F);for(let de of E){if(!u.intersectBox(de,f))continue;g.copy(f).applyMatrix4(B.matrixWorld);let te=c.ray.origin.distanceTo(g);te>.8&&te<se&&(se=te,p.copy(g),V="slitta")}}u.copy(c.ray).applyMatrix4(m);for(let de of I){if(!u.intersectBox(de,f))continue;g.copy(f).applyMatrix4(e.matrixWorld);let te=c.ray.origin.distanceTo(g);te>.8&&te<se&&(se=te,p.copy(g),V="vicolo")}if((!V||V==="vicolo")&&c.ray.direction.y<-.31&&c.ray.intersectPlane(d,f)){let de=c.ray.origin.distanceTo(f);de>.8&&de<se&&(se=de,p.copy(f),V="selciato")}return V?(v.copy(p).applyMatrix4(n.matrixWorldInverse),{distance:Math.max(.92,-v.z),kind:V}):null}return{cue(re,ye,ae,V){W=V+750,O.set(ye,ae),G=-1/0},get(re,ye,ae){if(ae){let te=ae==="gift"&&r.visible,Re=te?r:s.visible?s:i;if(Re.getWorldPosition(f),f.project(n),f.z<1&&f.z>-1&&Math.abs(f.x)<.8&&Math.abs(f.y)<.78)return $=!0,_(Re,te?"regalo":s.visible?"busta":"cassetta")}$&&(G=-1/0,$=!1);let V=re<W,se=oe&&!V;oe=V;let de=R.distanceToSquared(n.position)>9e-4||X.angleTo(n.quaternion)>.0055||Math.abs(ye-K)>.013;if(!ue||se||re-G>138&&(de||V)){G=re,R.copy(n.position),X.copy(n.quaternion),K=ye,m.copy(e.matrixWorld).invert();let te=V?le(O.x,O.y):le(0,.028);(!te||te.kind==="selciato")&&(te=le(0,.24)??te),te||(t.getWorldPosition(v),v.applyMatrix4(n.matrixWorldInverse),te={distance:ax(-v.z,2.8,25),kind:"scorcio"}),ue=te}return ue}}}function ax(n,e,t){return Math.max(e,Math.min(t,n))}function tp(n,e,{kind:t,floor:i,front:s,boutique:r,mobile:o}){n.updateWorldMatrix(!0,!1);let a=e.worldToLocal(n.localToWorld(new U(t==="gift"?-.23:-.09,i+.2,s+.45)));return a.y+=.13,{target:a,yaw:r?.13:.09,pitch:.32,distance:o?2.75:2.55}}function np(n){let e=Math.min(1,Math.max(0,n));return e*e*e*(10+e*(-15+6*e))}function ip(n,e,t,i){return i?Math.min(t,1.25,Math.sqrt(105e4/(n*e))):Math.min(t,n<760?1.32:1.55)}var sp=["x","z","y"],rp=.002;function op(n,e){let t=n.matrixWorld.clone().invert(),i=t.clone().multiply(e.matrixWorld),s=(h,u)=>new Pn(new U(...h),new U(...u)).applyMatrix4(i),r=e.userData.boutique,o=[...n.userData.focusVolumes,...n.userData.alleyWalls||[],r?s([-3.72,0,-4.47],[3.72,3.98,.02]):s([-3.78,0,-2.46],[3.78,4.81,0]),s([-3.7,.44,0],[-.77,2.52,.83]),s([.77,.44,0],[3.7,2.52,.83]),s([-.76,0,0],[.76,2.42,.67]),s([-3.73,2.42,.2],[-1.18,2.77,.96]),s([1.18,2.42,.2],[3.73,2.77,.96]),s([-1.65,2.48,.65],[1.68,3.72,1.065]),...r?Array.from({length:9},(h,u)=>{let m=-4.68+u*.567,f=m+.567;return s([-4.04,3.84,m],[4.04,5.98-.76*Math.abs((m+f)*.5+2.13)+.18,f])}):[s([-3.66,4.79,-2.61],[3.66,5.23,.06])]].map(h=>h.clone().expandByScalar(.2)),a=new U,l=new U,c=new U;return function(u,m,f){l.copy(m).applyMatrix4(t),a.copy(u||m).applyMatrix4(t),a.y=Math.max(.22,a.y),l.y=Math.max(.22,l.y),c.subVectors(l,a);let g=Math.abs(c.x)>=Math.abs(c.z)?sp:["z","x","y"];for(let v of g){let p=l[v];for(let d of o)sp.every(M=>M===v||a[M]>d.min[M]&&a[M]<d.max[M])&&(p>a[v]&&a[v]<=d.min[v]&&p>d.min[v]&&(p=d.min[v]-rp),p<a[v]&&a[v]>=d.max[v]&&p<d.max[v]&&(p=d.max[v]+rp));a[v]=p}return f.copy(a).applyMatrix4(n.matrixWorld)}}function ap(n,e,t,i,{quality:s=18}={}){let r=new U(2.46,2.38,1.92),o=r.clone().multiplyScalar(.5),a=new U(.42,o.y,.12),l=new $t({defines:{SMOKE_STEPS:s},uniforms:{eye:{value:new U},halfBox:{value:o},chimneyOffset:{value:a},time:{value:1.75}},transparent:!0,depthWrite:!1,depthTest:!0,side:Ot,forceSinglePass:!0,vertexShader:`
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
  `}),c=new et(new Dt(r.x,r.y,r.z),l);return c.name="Fumo volumetrico \xB7 comignolo",c.position.set(e+a.x,t+a.y,i+a.z),c.onBeforeRender=(h,u,m)=>{let f=l.uniforms.eye.value;m.getWorldPosition(f),c.worldToLocal(f),l.uniformsNeedUpdate=!0},n.add(c),{update(h){l.uniforms.time.value=h*.001},mesh:c}}var Kl=["#ffbd68","#ff554c","#65d8a1","#83bfff"];function lp(n,e,t,{mobile:i=!1}={}){let s=[],r=[],o=[];for(let[c,h,u,m=!1]of e){let f=c.startsWith("porta"),g=c.startsWith("retro"),v=new bo("#ffc380",f?17:g?22:14,4.35,Math.PI*.365,.75,2);v.name="Lanterna \xB7 "+c,v.position.set(...h),v.target.position.set(h[0]+u[0]*.37,.37,h[2]+u[2]*.37),v.castShadow=!0;let p=v.shadow,d=i?384:512;p.mapSize.set(d,d),p.camera.near=.23,p.camera.far=4.35,p.bias=-18e-5,p.normalBias=.011,p.intensity=.93,p.autoUpdate=!1,p.needsUpdate=!0,n.add(v,v.target),s.push(v),m&&r.push(v)}let a=new Set,l=[[-2.65,3.8,.43],[0,3.8,.43],[2.65,3.8,.43],[-2.53,3.8,-4.65],[.15,3.8,-4.65],[2.54,3.8,-4.65],[-3.97,4.72,-1.7],[3.97,4.72,-1.7],[.17,4.78,.047]];for(let[c,h,u]of l){let m=null,f=.9;for(let x of t){if(a.has(x)||x[4]<0)continue;let y=Math.hypot(x[0]-c,x[1]-h,x[2]-u);y<f&&(m=x,f=y)}if(!m)continue;a.add(m);let[g,v,p,,d]=m,M=new _i(Kl[d],d===0?1:1.04,1.26,2);M.name="Riflesso di un lume della ghirlanda",M.position.set(g,v,p),n.add(M),o.push(M)}return{lanterns:s,accents:o,invalidateFlap(){for(let c of r)c.shadow.needsUpdate=!0}}}function cp({box:n,ball:e,line:t,cone:i,put:s,light:r,lantern:o,stock:a,rnd:l}){let{darkBrass:c,gold:h,fir:u,fir2:m,holly:f,white:g,canvas:v,lanternGlass:p,red:d,green:M}=a,x=new Xt;x.moveTo(0,0),x.lineTo(.035,.025),x.lineTo(.04,.05),x.lineTo(.066,.065),x.lineTo(.069,.089),x.lineTo(.098,.112),x.lineTo(.074,.115),x.lineTo(.071,.138),x.lineTo(.041,.125),x.lineTo(.029,.143),x.lineTo(.011,.117),x.lineTo(-.015,.116),x.lineTo(-.008,.078),x.lineTo(-.03,.07),x.lineTo(-.013,.044),x.closePath();function y(E,F,I,b=1){for(let _=0;_<3;_++){let R=(_-1)*1.05,X=_===1?m:u,O=new rn(x,{depth:.006,bevelEnabled:!1});O.scale(b,b,b),s(O,X,E+(_-1)*.025*b,F,I,0,0,R)}for(let[_,R]of[[-.025,0],[.025,-.006],[.003,.036]])e(E+_*b,F+R*b,I+.029*b,.022*b,.021*b,.021*b,f,6)}function B(E,F,I,b=1,_=0){for(let R of[-1,1]){let X=new Xt;X.moveTo(0,0),X.bezierCurveTo(R*.056,.015,R*.174,.1,R*.199,.054),X.bezierCurveTo(R*.231,0,R*.193,-.061,R*.151,-.047),X.bezierCurveTo(R*.103,-.041,R*.039,-.013,0,0),X.closePath();let O=new rn(X,{depth:.016,bevelEnabled:!0,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:6});O.scale(b,b,b),s(O,v,E,F,I,0,_,R*-.14);let G=new Xt;G.moveTo(0,0),G.lineTo(R*.032,-.114),G.lineTo(R*.086,-.202),G.lineTo(R*.105,-.161),G.lineTo(R*.15,-.164),G.quadraticCurveTo(R*.105,-.068,R*.072,.012),G.closePath();let K=new rn(G,{depth:.008,bevelEnabled:!1,curveSegments:5});K.scale(b,b,b),s(K,d,E,F-.007*b,I-.01*b,0,_,R*.16)}e(E,F,I+.018*b,.046*b,.039*b,.036*b,f,7)}B(0,4.85,.163,.96),y(-.99,4.658,.105,.76),y(.99,4.658,.105,.76);for(let E of[-1,1]){let F=E*3.48;E>0&&(B(F,.39,1.158,.62,E*.11),y(3.7,.57,1.05,.72),y(3.32,.53,1.15,.59)),y(E*3.41,2.38,1.015,.72),y(E*1.3,2.39,.988,.71);for(let R=0;R<5;R++){let X=E*(2.92+R*.14),O=3.78-Math.abs(Math.sin(R*.52))*.083;R===2&&B(X,O-.019,.558,.53),(R===0||R===4)&&y(X,O,.533,.65)}for(let[R,X]of[[4.13,.36],[4.13,-4.6],[5.91,-2.14]]){let O=E*(R>5?3.94:3.74);s(new Wt(.098,.114,.066,8),c,O,R,X),e(O,R+.066,X,.079,.062,.079,h,7),i(O,R+.15,X,.061,.118,h),e(O,R+.208,X,.023,.024,.023,h,6)}n(E*.78,2.46,.651,.121,.205,.048,c),e(E*.78,2.531,.681,.019,.019,.012,h,6),t([[E*.78,2.533,.676],[E*.78,2.585,.755],[E*.78,2.56,.822],[E*.78,2.493,.825]],c,.016);let I=E*3.87,b=1.98,_=.861;n(E*3.66,b+.278,.53,.141,.182,.056,c),t([[E*3.64,b+.31,.55],[E*3.7,b+.44,.64],[E*3.84,b+.397,.83],[I,b+.278,_]],c,.019),t([[E*3.66,b+.225,.58],[E*3.73,b+.26,.73],[E*3.82,b+.298,.833]],c,.013),i(I,b+.177,_,.137,.085,c),e(I,b+.219,_,.065,.028,.068,g,6),s(new Wt(.103,.07,.193,4,1,!1,Math.PI*.25),p,I,b+.041,_),s(new Wt(.077,.09,.053,4,1,!1,Math.PI*.25),c,I,b-.073,_),e(I,b-.106,_,.028,.035,.028,h,6);for(let R of[-1,1])for(let X of[-1,1])t([[I+R*.056,b-.054,_+X*.056],[I+R*.074,b+.128,_+X*.074]],c,.009);o("angolo "+(E<0?"sinistro":"destro"),[I,b+.041,_],[0,0,1])}y(-.485,2.273,.652,.53),y(.485,2.273,.652,.53);for(let E=0;E<9;E++){let F=.19+E*.109,I=2.103+.042*Math.sin(E/8*Math.PI);e(F,I,-4.62-l()*.021,.082,.043,.058,E%2?u:m,6),E%3===0&&r(F+.028,I+.007,-4.684,.018)}n(.52,1.96,-4.571,.22,.076,.019,M)}var Uo=["#985342","#9b5745","#a35545","#a5604a","#914c3b","#ae6350"];function hp(n,e){let t=new gt;t.name="Bottega isolata",t.rotation.y=-Math.PI*.25,t.userData.focusVolumes=[],t.userData.alleyWalls=[],n.add(t),n.background=new je("#142232"),n.fog=new oo("#27394d",.041);let i=new gt;i.position.set(6.76,0,-2.62),i.rotation.y=-Math.PI*.5,t.add(i);let s=Zs(e),r=s("neve",16,16),o=new et(new At(200,200),new Nt({color:"#a9bdd3",...r}));o.rotation.x=-Math.PI*.5,o.position.set(0,-.055,0),o.receiveShadow=!0,i.add(o);let a=new gt;a.position.set(0,0,1.08),i.add(a);let l=new Xt;for(let d=0;d<78;d++){let M=d/78*Math.PI*2,x=1+.031*Math.sin(d*.9)+.023*Math.sin(d*.31),y=Math.cos(M)*5.35*x,B=Math.sin(M)*3.15*x;d?l.lineTo(y,B):l.moveTo(y,B)}l.closePath();let c=new Zn(l),h=c.attributes.uv;for(let d=0;d<h.count;d++)h.setXY(d,h.getX(d)/10+.5,h.getY(d)/7+.5);let u=new et(c,new Nt({color:"#756e68",...s("pietra",3.3,3.8),metalness:.03}));u.position.y=-.018,u.rotation.x=-Math.PI*.5,u.receiveShadow=!0,a.add(u);let m=431,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,g=new Nt({color:"#bdcde0",...s("neve",1.8,1.8)}),v=new li(new wn(1,10,6),g,124),p=new Ut;for(let d=0;d<v.count;d++){let M=d/124*6.283+(f()-.5)*.045,x=.96+f()*.12;p.position.set(Math.cos(M)*5.35*x,-.028,Math.sin(M)*3.15*x),p.rotation.set(0,M-.5,0),p.scale.set(.28+f()*.39,.014+f()*.035,.21+f()*.34),p.updateMatrix(),v.setMatrixAt(d,p.matrix)}return v.receiveShadow=!0,a.add(v),t}function up(n,e){let t=n.root;t.userData.boutique=!0;let i=62879,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(S,D=1,N=1)=>{let J=new ci().load(e(S));return J.colorSpace=Rt,J.anisotropy=4,(D!==1||N!==1)&&(J.wrapS=J.wrapT=vi,J.repeat.set(D,N)),J},o=Zs(e),a=o("legno",1.25,1.1),l=(S,D={})=>new Nt({color:S,roughness:.77,...D}),c={plank:Uo.map(S=>l(S,{...a,emissive:"#713126",emissiveIntensity:.2})),dark:l("#684334",{...a}),red:l("#a94e37",{...a,emissive:"#52251d",emissiveIntensity:.17}),green:l("#527064",{map:r("legno.webp",1.7,1.7)}),gold:l("#c99653",{metalness:.29,roughness:.42}),stone:l("#a19689",{...o("pietra",1.3,1.2),bumpScale:.031}),mortar:l("#574c4a"),slate:l("#626071",{...o("ardesia",3.1,2.4)}),white:l("#d4dfef",{...o("neve",3.5,3.8)}),shadeSnow:l("#bccddd",o("neve",1.7,1.4)),fir:l("#374a35",{roughness:.93}),fir2:l("#526148",{roughness:.91}),holly:l("#9e2924",{roughness:.66}),lanternGlass:l("#ffce8b",{emissive:"#ffac55",emissiveIntensity:1.54,roughness:.52}),darkBrass:l("#493b37",{metalness:.31,roughness:.61}),canvas:l("#9a2c30",{roughness:.93,...a}),pane:l("#ffc078",{emissive:"#ffa43d",emissiveIntensity:1.04,roughness:.52})},h=new Ji("#ffddc3",.37);h.position.set(6.7,7.8,10.3),h.target.position.set(0,3.2,-1.2),t.add(h,h.target);let u=new Ji("#a9c5ed",.64);u.position.set(-5.3,9,-7.2),u.target.position.set(0,2.1,-2),t.add(u,u.target);let m=new So("#d4c7c9",.14);t.add(m);let f=new Map,g=new Ut;function v(S,D,N=0,J=0,C=0,k=0,z=0,Y=0){let ee=S.index?S.toNonIndexed():S;g.position.set(N,J,C),g.rotation.set(k,z,Y),g.updateMatrix(),ee.applyMatrix4(g.matrix),f.has(D)||f.set(D,[]),f.get(D).push(ee)}let p=(S,D,N,J,C,k,z,Y=0,ee=0,Me=0)=>v(new Dt(J,C,k),z,S,D,N,Y,ee,Me),d=(S,D,N,J,C,k,z,Y=8)=>v(new wn(1,Y,5).scale(J,C,k),z,S,D,N),M=(S,D,N,J,C,k,z=0)=>v(new yi(J,C,9),k,S,D,N,0,0,z),x=(S,D,N=.026)=>v(new Zi(new Nn(S.map(J=>new U(...J))),Math.max(4,S.length*2),N,5,!1),D);function y(S){let D=S[0].length,N=[],J=[],C=[];for(let z=0;z<S.length;z++)for(let Y=0;Y<D;Y++)if(N.push(...S[z][Y]),J.push(Y/(D-1),1-z/(S.length-1)),Y&&z){let ee=z*D+Y;C.push(ee-D-1,ee-1,ee,ee-D-1,ee,ee-D)}let k=new Pt;return k.setAttribute("position",new tt(N,3)),k.setAttribute("uv",new tt(J,2)),k.setIndex(C),k.computeVertexNormals(),k}for(let S of[-1,1]){for(let D=0;D<25;D++){let N=-.08-D*.168;p(S*3.607,2.05,N,.034,3.23,.155,c.plank[Math.floor(s()*Uo.length)])}for(let D of[-.08,-1.3,-3.35,-4.2])p(S*3.654,2.14,D,.11,3.69,.122,c.green);for(let D of[.57,2.88,3.84])p(S*3.658,D,-2.1,.14,.12,4.31,c.green);for(let D=0;D<3;D++)for(let N=0;N<13;N++){let J=-.18-N*.322+(D%2?.06:0),C=.095+D*.165;p(S*3.637+s()*.02*S,C,J,.105,.13+s()*.034,.219+s()*.046,c.stone,0,.03*(s()-.5),0)}}for(let S of[-1,1])for(let D=0;D<16;D++){let N=.81+D*.17;p(S*N,2.85,.024,.153,2.05,.043,c.plank[D%Uo.length])}for(let S=0;S<44;S++)p(-3.52+S*.163,2.02,-4.341,.152,3.28,.034,c.plank[Math.floor(s()*Uo.length)]);for(let S of[.59,2.77,3.86])p(0,S,-4.38,7.23,.11,.15,c.green);for(let S of[-3.52,3.52])p(S,2.08,-4.37,.13,3.7,.127,c.green);for(let S=0;S<3;S++)for(let D=0;D<22;D++)p(-3.5+D*.323+S%2*.058,.1+S*.159,-4.368,.236+s()*.044,.119+s()*.037,.103,c.stone,0,.1*(s()-.5),0);let B=c.white.clone();B.side=Ot;let E=c.slate.clone();E.side=Ot;function F(S){let D=[],N=[];for(let C=0;C<=18;C++){let k=C/18,z=5.81-1.91*Math.pow(k,.94),Y=-2.13+S*2.5*k,ee=[],Me=[];for(let Je=0;Je<=36;Je++){let Qe=Je/36,vt=(Qe-.5)*8.06,rt=.048*Math.sin(Qe*19+k*5)+.028*Math.cos(Qe*46+k*8);ee.push([vt,z+.042*Math.cos(Qe*6)+rt*.31,Y]);let kt=.08*Math.sin(Qe*20)+.053*Math.cos(Qe*51),it=.055+.026*Math.sin(Qe*26+k*17)+.019*Math.cos(Qe*53+k*31)+.03*(1-k);Me.push([vt*.994,z+it+.05+rt,Y+S*(k>.79?kt*Math.pow(k,4):0)])}D.push(ee),N.push(Me)}v(y(D),E),v(y(N),B);for(let C=0;C<140;C++){let k=(s()-.5)*7.87,z=.05+s()*.94,Y=-2.13+S*(2.49*z),ee=5.81-1.91*Math.pow(z,.94);Math.sin(k*5.6+z*13)+Math.sin(k*12.7-z*18)>1.02?p(k,ee+.067,Y,.18+s()*.23,.026,.13+s()*.15,c.slate,S*.65,0,(s()-.5)*.1):C%3===0&&d(k,ee+.09,Y,.15+s()*.13,.033+s()*.037,.1+s()*.15,c.white)}for(let C=0;C<51;C++){let k=-3.94+C*.158,z=-2.13+S*(2.52+.044*Math.sin(C*.74));d(k,3.94+s()*.066,z,.105+s()*.12,.07+s()*.07,.18+s()*.047,c.white,6)}p(0,3.875,-2.13+S*2.43,8.05,.155,.14,c.green)}F(1),F(-1),x([[-3.97,5.91,-2.13],[0,5.94,-2.13],[3.97,5.91,-2.13]],c.white,.092);function I(S,D,N,J=.09){let C=new Xt;S.forEach(([z,Y],ee)=>ee?C.lineTo(z,Y):C.moveTo(z,Y)),C.closePath();let k=new rn(C,{depth:J,bevelEnabled:!1});v(k,D,0,0,N)}for(let S of[-1,1]){let J=y([[[S*3.65,3.88,.33],[S*3.65,5.8,-2.13],[S*3.65,3.88,-4.61]],[[S*3.65,3.88,.33],[S*3.65,3.88,-2.13],[S*3.65,3.88,-4.61]]]),C=c.red.clone();C.side=Ot,v(J,C);for(let k=0;k<22;k++){let z=.2-k*.211,Y=5.71-.75*Math.abs(z+2.13),ee=3.9;Y>ee&&p(S*3.667,(Y+ee)*.5,z,.04,Y-ee,.184,c.plank[k%6])}for(let k of[-1,1]){let z=k===1?.36:-4.65;x([[S*3.88,3.91,z],[S*3.9,5.86,-2.13]],c.green,.091),x([[S*3.9,4.01,z],[S*3.93,5.96,-2.13]],c.white,.095)}}let b=c.red.clone();b.side=Ot;let _=l("#ffe2bc",{map:r("bottega/abbaino.webp"),emissiveMap:r("bottega/abbaino.webp"),emissive:"#ffd69c",emissiveIntensity:.43});function R(S,D,N=!1){let J=D?1:-1,C=D?-.34:-3.86,k=N?1.31:.65,z=N?6.24:5.82,Y=D?3.96:4.08,ee=z-(N?.47:.58),Me=(it,xt,Et)=>[S+it,xt,C+J*Et];I([[S-k,Y],[S+k,Y],[S+k,ee],[S,z],[S-k,ee]],c.red,D?C-.14:C-.06,.23);let Je=D?-.77:.71,Qe=C+J*.148,vt=C-J*(Math.abs(Je)+.065),rt=it=>z-.53*Math.pow(Math.abs(it)/(k+.15),1.06)+(N?.125*Math.sin(Math.abs(it)/(k+.15)*Math.PI):0);for(let it of[-1,1]){let xt=S+it*(k-.045),Et=rt(it*(k-.045))-.018,qe=D?Y-.066:Y-.08,He=new Pt;He.setAttribute("position",new tt([xt,qe,Qe,xt,Et,Qe,xt,Et-.36,vt,xt,qe,vt],3)),He.setAttribute("uv",new tt([0,0,0,1,1,1,1,0],2)),He.setIndex([0,1,2,0,2,3]),He.computeVertexNormals(),v(He,b);for(let ut=0;ut<7;ut++){let lt=ut/6,ct=Qe+(vt-Qe)*lt,Tt=Et-.36*lt;p(xt+it*.011,(qe+Tt)*.5,ct,.04,Tt-qe,.132,c.plank[(ut+3)%Uo.length])}x([[xt,Et,Qe],[xt,Et-.36,vt]],c.green,.034),p(xt+it*.009,(qe+Et)*.5,Qe,.074,Et-qe,.1,c.green)}I([[S-k+.035,Y-.052],[S+k-.035,Y-.052],[S+k-.035,ee-.37],[S,z-.39],[S-k+.035,ee-.37]],c.red,vt-.035,.076),p(S,Y-.06,(Qe+vt)*.5,2*k-.06,.11,Math.abs(Qe-vt)+.031,c.dark);for(let it=0;it<Math.ceil(k*13);it++){let xt=-k+.06+it*.146;if(xt>k-.015)continue;let Et=ee+(z-ee)*(1-Math.abs(xt)/k);Et>Y&&p(S+xt,(Et+Y)/2,C+J*.104,.139,Et-Y,.038,c.plank[it%6])}for(let it of[-1,1]){let xt=[],Et=[];for(let He=0;He<=7;He++){let ut=He/7,lt=[],ct=[];for(let Tt=0;Tt<=14;Tt++){let Vt=Tt/14,Jt=it*Vt*(k+.15),zt=z-.53*Math.pow(Vt,1.06)+(N?.125*Math.sin(Vt*Math.PI):0)-.36*ut,jt=C+J*(.22-ut*(Math.abs(Je)+.28));lt.push([S+Jt,zt,jt]),ct.push([S+Jt,zt+.087+.022*Math.sin(Vt*41+ut*15),jt])}xt.push(lt),Et.push(ct)}v(y(xt),E),v(y(Et),B);let qe=Array.from({length:9},(He,ut)=>{let lt=ut/8;return Me(it*lt*(k+.15),z-.53*Math.pow(lt,1.06)+(N?.125*Math.sin(lt*Math.PI):0),.237)});x(qe,c.green,.075),x(qe.map(([He,ut,lt])=>[He,ut+.071,lt+J*.019]),c.white,.06)}let kt=C+J*.117;if(!N){let it=4.78+(D?.17:0),xt=new et(new At(.71,.81),_);xt.position.set(S,it,kt+J*.075),xt.rotation.y=D?0:Math.PI,t.add(xt),p(S,it,kt,.88,.95,.077,c.green),p(S,it-.477,kt+J*.065,1.03,.092,.28,c.green),p(S,it-.422,kt+J*.065,1.05,.048,.29,c.white);for(let Et of[-.39,0,.39])p(S+Et,it,kt+J*.128,.038,.86,.06,c.red);for(let Et of[-.33,-.095,.148,.36])p(S,it+Et,kt+J*.13,.775,.034,.06,c.red)}M(S,z+.16,C,.079,.173,c.gold),d(S,z+.082,C,.105,.05,.083,c.gold)}R(-2.39,!0),R(0,!0,!0),R(2.39,!0),R(-1.64,!1),R(1.48,!1);let X=2.16,O=-3.37;p(X,5.74,O,.65,1.94,.72,c.mortar);for(let S=0;S<10;S++)for(let D=0;D<3;D++){let N=4.88+S*.175,J=X+(D-1)*.198+S%2*.028,C=O+(D-1)*.215;for(let k of[-1,1])p(J,N,O+k*.368,.179,.137,.072,c.stone,0,0,(s()-.5)*.06),p(X+k*.331,N,C,.078,.139,.186,c.stone,0,(s()-.5)*.07,0)}p(X,6.65,O,.81,.157,.875,c.stone),p(X,6.76,O,.83,.079,.89,c.white),v(new Wt(.206,.24,.25,15),c.red,X,6.93,O),v(new xi(.205,.063,7,18),c.red,X,7.067,O,Math.PI*.5);let G=[r("bottega/vetrina-sinistra.webp"),r("bottega/vetrina-destra.webp")];function K(S,D){let N=new gt;t.add(N);let J=l("#56382a"),C=l("#ffe0a2",{map:G[D],emissiveMap:G[D],emissive:"#ffc479",emissiveIntensity:.39,roughness:.45,side:Ot}),k=S,z=2.55,Y=.54,ee=2.37,Me=qe=>.78+.306*Math.sin(Math.PI*qe),Je=new et(y(Array.from({length:8},(qe,He)=>Array.from({length:22},(ut,lt)=>{let ct=lt/21;return[k+(ct-.5)*z,ee-He/7*(ee-Y),Me(ct)]}))),C);N.add(Je);let Qe=new Nt({color:"#43564b",metalness:.13,roughness:.65}),vt=[];function rt(qe,He,ut,lt,ct,Tt){let Vt=new Dt(lt,ct,Tt);Vt.translate(qe,He,ut),vt.push(Vt.toNonIndexed())}for(let qe=0;qe<=4;qe++){let He=qe/4;rt(k+(He-.5)*z,(Y+ee)*.5,Me(He)+.025,qe%2===0?.052:.041,ee-Y,.043)}for(let qe of[Y,Y+.43,Y+.91,Y+1.35,ee])for(let He=0;He<21;He++){let ut=He/21,lt=(He+1)/21,ct=k+(ut-.5)*z,Tt=k+(lt-.5)*z,Vt=Me(ut)+.032,Jt=Me(lt)+.032,zt=new Dt(Math.hypot(Tt-ct,Jt-Vt)+.004,qe===Y||qe===ee?.077:.04,.05);zt.rotateY(-Math.atan2(Jt-Vt,Tt-ct)),zt.translate((ct+Tt)/2,qe,(Vt+Jt)/2),vt.push(zt.toNonIndexed())}let kt=new et(Ys(vt),Qe);N.add(kt),vt.forEach(qe=>qe.dispose());for(let qe=0;qe<11;qe++){let He=qe/10,ut=Me(He);p(k+(He-.5)*z,.3,ut,.228,.5,.092,c.red,0,-Math.atan(.34*Math.cos(He*Math.PI)),0),p(k+(He-.5)*z,.56,ut+.013,.229,.074,.24,c.green),d(k+(He-.5)*z,.604,ut+.038,.18,.043,.15,c.white)}let it=[],xt=[];for(let qe=0;qe<=9;qe++){let He=qe/9,ut=[],lt=[];for(let ct=0;ct<=42;ct++){let Tt=ct/42,Vt=Math.sin(Tt*Math.PI),Jt=[k+(Tt-.5)*(2.64+.18*He),2.838-.382*He+.054*Vt-.015*Math.cos(Tt*10*2*Math.PI),.17+He*(.65+.37*Vt)];ut.push(Jt),lt.push([Jt[0],Jt[1]+.045+.023*Math.sin(Tt*37+He*18),Jt[2]-(He>.6?.08*Math.sin(Tt*29)**2:0)])}it.push(ut),xt.push(lt)}let Et=c.canvas.clone();Et.side=Ot,v(y(it),Et),v(y(xt.slice(0,9)),B);for(let qe=0;qe<11;qe++){let He=qe/10;d(k+(He-.5)*2.82,2.456+.062*Math.sin(He*Math.PI),.835+.365*Math.sin(He*Math.PI),.137,.09,.037,c.canvas),qe%2===0&&ae(k+(He-.5)*2.62,2.418+.055*Math.sin(He*Math.PI),.813+.34*Math.sin(He*Math.PI),.025)}for(let qe of[-1,1]){let He=k+qe*z/2,ut=.391;p(He,.297,ut,.082,.585,.792,c.red),p(He,1.477,ut,.074,1.891,.789,c.green),p(He,2.411,ut,.088,.132,.804,c.green);let lt=new et(new At(.589,1.666),C);lt.rotation.y=qe*Math.PI/2,lt.position.set(He+qe*.043,1.465,.409),t.add(lt);for(let Jt of[.102,.425,.735])p(He+qe*.046,1.452,Jt,.105,1.813,.052,c.green);for(let Jt of[.555,.975,1.422,1.889,2.376])p(He+qe*.054,Jt,.416,.105,.052,.748,c.green);p(He+qe*.052,.582,.416,.136,.096,.79,c.green),p(He+qe*.055,.64,.416,.144,.034,.8,c.white);let ct=new Pt,Tt=k+qe*1.322,Vt=k+qe*1.413;ct.setAttribute("position",new tt([Tt,2.823,.17,Vt,2.442,.817,Tt,2.406,.17],3)),ct.setAttribute("uv",new tt([0,1,1,0,0,0],2)),ct.computeVertexNormals(),v(ct,Et),x([[Tt,2.821,.175],[Vt,2.446,.822]],c.red,.032)}return p(k,.045,.434,2.55,.09,.897,c.stone),p(k,2.389,.422,2.57,.101,.868,c.dark),N}let $=[],oe=[],W=new je;function ue(S,D,N,J,C,k,z){d(S,D,N,J*.57,C*.65,k*.66,z,6);for(let Y=0;Y<31;Y++){let ee=Y*2.399963+s()*.41,Me=(s()-.5)*Math.PI,Je=.73+s()*.63,Qe=Math.cos(ee)*Math.cos(Me),vt=Math.sin(Me),rt=Math.sin(ee)*Math.cos(Me),kt=S+Qe*J*Je,it=D+vt*C*Je,xt=N+rt*k*Je,Et=S+Qe*J*.3,qe=D+vt*C*.29,He=N+rt*k*.3,ut=.009+s()*.007;$.push(Et+rt*ut,qe+(Y%2?ut:-ut),He-Qe*ut,kt,it,xt,Et-rt*ut,qe-(Y%2?ut:-ut),He+Qe*ut),W.setHSL(.204+s()*.09,.23+s()*.29,.16+s()*.19),oe.push(W.r*.73,W.g*.73,W.b*.73,W.r,W.g,W.b,W.r*.62,W.g*.62,W.b*.62)}}let le=[],re=[...n.porchFixtures],ye=Kl.map(S=>l(S,{emissive:S,emissiveIntensity:1.72,roughness:.5}));function ae(S,D,N,J=.031){let C=(le.length+Math.floor(le.length/7))%4;d(S,D,N,J,J*1.1,J,ye[C],6),le.push([S,D,N,J,C])}function V(S,D,N){re.push([S,D,N]),le.push([...D,.047,-1])}let se=K(-2.24,0);K(2.24,1);function de(S,D,N,J){let C=r(S<0?"bottega/fianco-sinistro.webp":"bottega/fianco-destro.webp"),k=l("#ffe6c8",{map:C,emissiveMap:C,emissive:"#ffcb88",emissiveIntensity:.49}),z=new et(new At(N-.13,J-.14),k);z.rotation.y=S*Math.PI*.5,z.position.set(S*3.774,1.66,D),t.add(z),p(S*3.681,1.67,D,.158,J+.16,N+.22,c.dark);for(let Y of[-1,1]){p(S*3.73,1.67,D+Y*(N*.5+.047),.238,J+.11,.12,c.green);for(let ee of[-1,1])p(S*3.722,1.67+ee*(J*.5+.035),D+Y*N*.18,.218,.088,N*.39,c.green)}for(let Y of[-.52,0,.52])p(S*3.807,1.67,D+Y*N,.086,J+.01,.048,c.green);for(let Y of[-.51,-.14,.2,.51])p(S*3.812,1.67+Y*J,D,.092,.051,N+.062,c.green);p(S*3.847,1.63-J/2,D,.33,.09,N+.24,c.green),p(S*3.847,1.697-J/2,D,.36,.045,N+.28,c.white),p(S*3.783,1.76+J/2,D,.28,.11,N+.22,c.green),p(S*3.79,1.834+J/2,D,.29,.055,N+.24,c.white)}de(-1,-2.18,1.72,2.06),de(1,-2.32,1.71,2.01);let te=-4.425;p(.6,1.01,te,1.12,1.91,.145,c.dark),p(.6,1,te-.086,.93,1.82,.044,c.green);for(let S=0;S<6;S++)p(1.02-.168*S,1,te-.12,.151,1.78,.045,c.plank[(S+2)%6]);for(let S of[1.17,.045])p(S,1.05,te-.09,.105,2.01,.172,c.green);for(let S of[.14,1.89])p(.6,S,te-.14,1.06,.105,.1,c.green);p(.6,1,te-.148,.063,1.99,.049,c.green,0,0,-.46),p(.6,2.024,te-.1,1.18,.069,.29,c.white),d(.255,.95,te-.2,.043,.044,.035,c.gold),p(-2.03,1.81,te,.82,1.08,.14,c.green);let Re=new et(new At(.63,.91),_);Re.rotation.y=Math.PI,Re.position.set(-2.03,1.81,te-.088),t.add(Re);for(let S of[-1.73,-2.03,-2.34])p(S,1.82,te-.12,.046,.99,.052,c.green);for(let S of[1.39,1.74,2.09,2.27])p(-2.03,S,te-.12,.69,.038,.05,c.green);function De(S,D,N){let J=(C,k,z)=>[S+C*Math.cos(N)+z*Math.sin(N),k,D-C*Math.sin(N)+z*Math.cos(N)];for(let C of[-.21,.21])x([J(C,.035,0),J(C,1.487,.38)],c.dark,.044);for(let C=0;C<7;C++){let k=.16+C*.18,z=.38*k/1.49;x([J(-.213,k,z),J(.213,k,z)],c.plank[C%6],.027)}}De(2.52,-4.98,0),De(4.05,-3.55,-Math.PI*.5);function Ee(S,D,N=.47){p(S,.5*N,D,N,N,N,c.dark);for(let J of[-.43,.43])for(let C of[-.43,.43])p(S+J*N,.5*N,D+C*N,.078,N,.065,c.plank[3]);p(S,.5*N,D-.51*N,.045,N*1.2,.049,c.plank[2],0,0,.68),p(S,.5*N,D+.51*N,.045,N*1.2,.049,c.plank[2],0,0,-.68),d(S,.52*N,D,N*.53,.052,N*.53,c.white)}Ee(-1.48,-4.88,.56),Ee(-2.08,-4.93,.44),Ee(-3.52,-5.01,.37);function nt(S,D){let N=Array.from({length:9},(J,C)=>new Se(.17+.047*Math.sin(C/8*Math.PI),C/8*.58));v(new po(N,12),c.plank[2],S,.035,D);for(let[J,C]of[[.13,.205],[.5,.205],[.605,.171]])v(new xi(C,.024,5,14),c.darkBrass,S,J,D,Math.PI*.5);d(S,.628,D,.181,.036,.187,c.white)}nt(1.91,-4.91),nt(3.91,-2.97);function fe(S,D,N,J){let C=J[2]<0,k=J[0],z=J[2];p(S-k*.24,D+.22,N-z*.24,C?.12:.033,.22,C?.033:.12,c.darkBrass),x([[S-k*.24,D+.3,N-z*.24],[S-k*.1,D+.38,N-z*.1],[S,D+.29,N],[S,D+.255,N]],c.darkBrass,.016),M(S,D+.21,N,.142,.107,c.darkBrass),d(S,D+.255,N,.071,.042,.074,c.white),v(new Wt(.116,.083,.234,4,1,!1,Math.PI/4),c.lanternGlass,S,D+.015,N);for(let Y of[-1,1])for(let ee of[-1,1])x([[S+Y*.06,D-.086,N+ee*.063],[S+Y*.085,D+.127,N+ee*.087]],c.darkBrass,.011);p(S,D-.117,N,.148,.037,.15,c.darkBrass),V(C?"retro":k<0?"fianco sinistro":"fianco destro",[S,D+.015,N],J)}fe(-3.92,1.99,-.75,[-1,0,0]),fe(3.92,1.99,-.88,[1,0,0]),fe(1.55,1.93,-4.71,[0,0,-1]);function ve(S,D,N,J=!0){J&&(v(new Wt(.216*N,.156*N,.301*N,12),c.stone,S,.146*N,D),d(S,.28*N,D,.198*N,.049*N,.2*N,c.white));for(let C=0;C<6;C++){let k=(.4-.05*C)*N,z=(.3+.138*C+(J?.215:0))*N;M(S,z,D,k,.38*N,C%2?c.fir2:c.fir,(C%2-.5)*.09);for(let Y=0;Y<7;Y++){let ee=Y*2.39+C,Me=(.56+s()*.35)*k;d(S+Math.cos(ee)*Me,z-.083*N+s()*.036,D+Math.sin(ee)*Me,.093*N,.045*N,.091*N,c.white,6),J&&Y%3===0&&C<5&&ae(S+Math.cos(ee)*k,z-.083*N,D+Math.sin(ee)*k,.015*N)}}}ve(3.51,1.14,1.04),ve(-3.81,-4.48,1.01,!1),ve(3.81,-4.44,1.18,!1),ve(-3.92,-.42,.78,!1);for(let S of[-1,1])for(let D=0;D<72;D++){let N=-3.83+D*.107,J=S===1?.32:-4.55,C=3.8-.1*Math.abs(Math.sin(D*.17));if(ue(N,C+(s()-.5)*.097,J+s()*.07,.15,.11+s()*.038,.13,D%3?c.fir:c.fir2),D%4===0&&ae(N,C-s()*.068,J+S*.1,.023+s()*.009),D%7===0&&d(N+.028,C+.06,J+S*.092,.077,.037,.064,c.white,6),D%9===0)for(let k=0;k<3;k++)d(N+k*.027,C+.012,J+S*.111,.024,.023,.023,c.holly,6)}for(let S of[-1,1])for(let D=0;D<33;D++){let N=-.08-D*.127,J=3.93+.68*(2.11-Math.abs(N+2.13));ue(S*3.88,J,N,.145,.12,.15,D%2?c.fir:c.fir2),D%4===0&&ae(S*3.986,J-.035,N,.022)}for(let S=0;S<26;S++){let D=S/25,N=(D-.5)*2.76,J=6.01-.67*Math.pow(Math.abs(N)/1.52,1.27);ue(N,J,-.172,.142,.112,.129,S%3?c.fir:c.fir2),S%3===0&&ae(N,J-.047,-.053,.026)}for(let S=0;S<31;S++){let D=S/30,N=(D-.5)*2.87,J=4.32+.51*Math.sin(D*Math.PI);if(ue(N,J,-.063,.148,.115,.149,S%2?c.fir:c.fir2),S%3===0&&ae(N,J-.07,.047,.021+s()*.013),S%7===0)for(let C=0;C<3;C++)d(N+C*.027,J,.076,.026,.027,.025,c.holly,6)}let L=3.78,Ne=L*682/2048,ge=new Xt;Wl.forEach(([S,D],N)=>N?ge.lineTo((S-.5)*L,(D-.5)*Ne):ge.moveTo((S-.5)*L,(D-.5)*Ne)),ge.closePath();let be=3.42,xe=1.21;v(new rn(ge,{depth:.133,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1}),l("#6f4127",{...a,metalness:.17}),0,be,xe-.149);let ke=r("insegna-santa-hd.webp");v(new At(L,Ne),l("#fff5e0",{map:ke,emissiveMap:ke,emissive:"#ffdb9c",emissiveIntensity:.46,alphaTest:.16}),0,be,xe+.003);for(let S of[-1.12,1.11])x([[S,be+.12,.105],[S,be+.3,.41],[S,be+.23,.75],[S,be+.075,xe-.039]],c.darkBrass,.034),x([[S,be-.25,.105],[S,be-.12,.43],[S,be-.105,.74],[S,be-.17,xe-.048]],c.darkBrass,.028),p(S,be,.092,.13,.48,.12,c.green);cp({box:p,ball:d,line:x,cone:M,put:v,light:ae,lantern:V,stock:c,rnd:s});let we=new Pt;we.setAttribute("position",new tt($,3)),we.setAttribute("color",new tt(oe,3)),we.computeVertexNormals();let P=new et(we,l("#ffffff",{vertexColors:!0,side:Ot,roughness:.98}));P.receiveShadow=!0,t.add(P);let T=lp(t,re,le,{mobile:innerWidth<760}),Q=document.createElement("canvas");Q.width=Q.height=42;let ce=Q.getContext("2d"),me=ce.createRadialGradient(21,21,0,21,21,21);me.addColorStop(0,"rgba(255,255,255,0.88)"),me.addColorStop(.24,"rgba(255,255,255,.55)"),me.addColorStop(.52,"rgba(255,255,255,.14)"),me.addColorStop(1,"rgba(255,255,255,0)"),ce.fillStyle=me,ce.fillRect(0,0,42,42);let he=new fn(Q);he.colorSpace=Rt;let Fe=new Ns().copy(new At(1,1));Fe.instanceCount=le.length,Fe.setAttribute("srcPos",new Tn(new Float32Array(le.flatMap(S=>S.slice(0,3))),3)),Fe.setAttribute("srcSize",new Tn(new Float32Array(le.map(S=>S[3]*(S[4]<0?7.4:5.7))),1)),Fe.setAttribute("srcColor",new Tn(new Float32Array(le.flatMap(S=>new je(S[4]<0?"#ffc078":Kl[S[4]]).toArray())),3));let Pe=new et(Fe,new $t({uniforms:{glow:{value:he}},vertexShader:"attribute vec3 srcPos,srcColor;attribute float srcSize;varying vec2 p;varying vec3 c;void main(){p=uv;c=srcColor;vec4 v=modelViewMatrix*vec4(srcPos,1.);v.xy+=position.xy*srcSize;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform sampler2D glow;varying vec2 p;varying vec3 c;
 void main(){gl_FragColor=vec4(c,texture2D(glow,p).a*.73);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,transparent:!0,blending:fs,depthWrite:!1}));Pe.frustumCulled=!1,t.add(Pe);for(let[S,D]of f){let N=Ys(D);if(N){let J=new et(N,S);J.receiveShadow=!0,J.castShadow=S!==c.lanternGlass&&!ye.includes(S),J.castShadow||(J.userData.noShadow=!0),t.add(J)}D.forEach(J=>J.dispose())}let Le=l("#34493b",{...a,roughness:.72,emissive:"#192f23",emissiveIntensity:.25}),Ge=new et(new $s(2.63,1.78,.44,3,.026),Le);Ge.name="Scocca opaca del registro",Ge.position.z=-.202,Ge.receiveShadow=!0,n.glass.add(Ge),Ge.visible=!1;let _e=new et(new At(2.48,1.76),new Yn({visible:!1}));_e.position.z=.058,_e.userData.command="boutique-panel",n.glass.add(_e);function Oe(S){se.visible=!S,Ge.visible=S}let $e=ap(t,X,7.105,O,{quality:innerWidth<760?14:18}),Z=n.animate;return n.animate=S=>{Z?.(S),$e.update(S)},n.boutique={menu:Oe,panelHit:_e,lighting:T,name:"Santa Claus Toys \xB7 Bottega isolata"},n}function dp(n,{asset:e=u=>u,still:t=!1,portrait:i=!1,opened:s=!1,fixtureUI:r=!1,cinema:o=!1,boutique:a=!1,boutiqueUI:l=!1,sleighTour:c=!1,testSkipDraw:h=!1}={}){let u=t||matchMedia("(prefers-reduced-motion: reduce)").matches,m=!t&&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1),f=new Rs,g=new dn(43,1,.1,85),v=new Vl({alpha:!0,antialias:!m,powerPreference:"high-performance"});v.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.32:1.55)),v.toneMapping=el,v.toneMappingExposure=1.145,v.shadowMap.enabled=!0,v.shadowMap.type=qa,v.shadowMap.autoUpdate=!1,v.shadowMap.needsUpdate=!0,v.outputColorSpace=Rt,v.domElement.setAttribute("aria-hidden","true"),n.append(v.domElement);let p=hp(f,e),d=Vf(p,e,{standalone:a}),M=Gf(v,g,{quietHorizon:a,sampleBudget:m?0:4,compact:m});a&&up(d,e);let x=a?kf(d.root):null;f.updateMatrixWorld(!0);let y=!t||r?Qf(d.glass,{demo:r,christmas:a}):null;y?.refresh();let B=!1,E=!1,F=null;function I(){if(!y||!a||E)return;E=!0;let A=()=>{try{F=Bf(v,f,d.glass,y.group),y.setBrassReflection(F.texture)}catch(H){console.warn("Riflessi del pannello non disponibili",H)}Qe=!0};t?A():typeof requestIdleCallback=="function"?requestIdleCallback(A,{timeout:850}):setTimeout(A,240)}function b(A){d.boutique&&(B=A,d.boutique.menu(A),y&&(y.group.visible=A))}a&&b(l);let _=new U(0,1.05,.05),R=new U,X=new U,O=!1,G=1,K=1,$=0,oe=-.13,W=oe,ue=.17,le=ue,re=1,ye=1,ae=6,V={triangles:0,calls:0},se=null,de=new WeakMap,te=document.querySelector("#boardFace"),Re=document.querySelector("#windowGifts"),De=document.querySelector("#doorKnob"),Ee=document.querySelector("#stage"),nt=document.querySelector("#read-envelope"),fe=document.querySelector("#mailbox");function ve(){let A=Ee?.getBoundingClientRect(),H=A?A.top+A.height*.5:K*.66;$=O?-K*.04:K*.035}let L=d.root.getWorldQuaternion(new Sn).invert(),Ne=op(p,d.root),ge=new U,be=new U,xe=new U,ke=new U,we=new U,P=new U,T=new U,Q=new U,ce=new U,me=new U,he=new U,Fe=!1,Pe=!0,Le=0,Ge=null,_e=()=>{let A=(O?Math.max(8.6,6.28*K/G):7.6)*re,H=Math.cos(ue),pe=Math.sin(ue),Ae=Math.sin(oe),Ie=Math.cos(oe),Ke=(O?-.82:-.46)+we.x,ht=(O?.84:.77)+we.z,It=(O?1.54:1.75)+we.y;_.set(Ke,It,ht).applyMatrix4(d.root.matrixWorld),be.set(Ae*H,pe,Ie*H),ge.set(Ke+be.x*A,It+be.y*A,ht+be.z*A).applyMatrix4(d.root.matrixWorld),Ne(Fe?g.position:null,ge,g.position),Fe=!0,xe.copy(be).transformDirection(d.root.matrixWorld).negate(),g.up.set(-Ae*pe,H,-Ie*pe).transformDirection(d.root.matrixWorld),g.lookAt(ke.copy(g.position).add(xe)),g.setViewOffset(G,K,0,$,G,K),g.updateMatrixWorld()},Oe=()=>{let A=n.getBoundingClientRect();se=A,G=Math.max(1,A.width),K=Math.max(1,A.height);let H=ip(G,K,devicePixelRatio,m);H!==Le&&(Le=H,v.setPixelRatio(H)),v.setSize(G,K),M.resize(H/Math.min(devicePixelRatio,G<760?1.32:1.55)),O=G<760||G/K<.92||i,g.fov=o?O?57:47:O?55:42,g.updateProjectionMatrix(),ve(),Pe&&(o||a)?(Pe=!1,gc()):(Pe=!1,_e())};new ResizeObserver(Oe).observe(n),!t&&Ee&&new ResizeObserver(()=>{ve(),_e()}).observe(Ee);function $e(A,H,pe=30,Ae=30){if(!A)return;let Ie=se||n.getBoundingClientRect(),Ke=Ie.left+(H.x*.5+.5)*Ie.width,ht=Ie.top+(.5-H.y*.5)*Ie.height,It=Math.round(Math.min(Ie.right-Ae,Math.max(Ie.left+pe,Ke))),Ce=Math.round(Math.min(Ie.bottom-43,Math.max(Ie.top+43,ht))),ft=de.get(A);(!ft||ft[0]!==It||ft[1]!==Ce)&&(de.set(A,[It,Ce]),A.style.setProperty("--pin-x",It+"px"),A.style.setProperty("--pin-y",Ce+"px"))}let Z=[[-1.31,.85],[1.31,.85],[1.31,-.85],[-1.31,-.85]],S=[[-1.17,.23],[1.17,.23],[1.17,-.23],[-1.17,-.23]],D=[[-.28,.205],[.28,.205],[.28,-.205],[-.28,-.205]];Oe();function N(A,H,pe,Ae,Ie,Ke){let ht=new U(0,0,1).transformDirection(A.matrixWorld),It=g.position.clone().sub(A.getWorldPosition(new U));if(ht.dot(It)<.095)return H&&H.style.visibility!=="hidden"&&(H.style.visibility="hidden"),null;let Ce=pe.map(([vs,qp])=>(R.set(vs,qp,Ae).applyMatrix4(A.matrixWorld).project(g),[(R.x*.5+.5)*G,(.5-R.y*.5)*K]));if(!H)return Ce;let[[ft,Lt],[sn,xn],[Ni,Fi],[pi,hn]]=Ce,zr=sn-Ni,Pu=pi-Ni,Iu=ft-sn+Ni-pi,Lu=xn-Fi,Du=hn-Fi,Uu=Lt-xn+Fi-hn,xc=zr*Du-Pu*Lu;if(Math.abs(xc)<.002||Math.max(...Ce.map(vs=>vs[0]))<0||Math.min(...Ce.map(vs=>vs[0]))>G)return H.style.visibility="hidden",Ce;let _c=(Iu*Du-Pu*Uu)/xc,Mc=(zr*Uu-Iu*Lu)/xc,Gp=sn-ft+_c*sn,Hp=xn-Lt+_c*xn,Wp=pi-ft+Mc*pi,Xp=hn-Lt+Mc*hn,Nu="matrix3d("+[Gp/Ie,Hp/Ie,0,_c/Ie,Wp/Ke,Xp/Ke,0,Mc/Ke,0,0,1,0,ft,Lt,0,1].map(vs=>vs.toFixed(7)).join(",")+")";return H.style.transform!==Nu&&(H.style.transform=Nu),H.style.visibility!=="visible"&&(H.style.visibility="visible"),Ce}let J=()=>N(d.glass,null,Z,.065,440,290),C=341,k=()=>(C=Math.imul(C,1664525)+1013904223>>>0)/4294967296,z=(A,H=.55,pe=0,Ae={})=>new Nt({color:A,roughness:H,metalness:pe,...Ae}),Y=(A,H=.012,pe,Ae)=>ee(new Zi(new Nn(A.map(Ie=>new U(...Ie))),Math.max(10,A.length*2),H,5,!1),pe,0,0,0,Ae),ee=(A,H,pe=0,Ae=0,Ie=0,Ke=lt)=>{let ht=new et(A,H);return ht.position.set(pe,Ae,Ie),Ke.add(ht),ht},Me=A=>{let H=document.createElement("canvas");H.width=H.height=512,A(H.getContext("2d"));let pe=new fn(H);return pe.colorSpace=Rt,pe.anisotropy=Math.min(8,v.capabilities.getMaxAnisotropy()),pe},Je=A=>{let H=new ci().load(e(A),()=>{Qe=!0});return H.colorSpace=Rt,H.anisotropy=Math.min(8,v.capabilities.getMaxAnisotropy()),H},Qe=!0,vt=Me(A=>{A.fillStyle="#be2223",A.fillRect(0,0,512,512);let H=A.createLinearGradient(0,0,512,0);H.addColorStop(0,"#2d111a"),H.addColorStop(.045,"#6b151b"),H.addColorStop(.12,"#b02123"),H.addColorStop(.53,"#bf2729"),H.addColorStop(.88,"#b32325"),H.addColorStop(.976,"#6d211e"),H.addColorStop(1,"#35141b"),A.fillStyle=H,A.fillRect(0,0,512,512);for(let pe=0;pe<6500;pe++){let Ae=k()*512,Ie=k()*512,Ke=Math.min(Ae,512-Ae),ht=Ke<55&&k()>Ke/58;A.fillStyle=ht?"#29182099":pe%3?"#3e131032":"#ffd09d30",A.fillRect(Ae,Ie,1+k()*(ht?4:2),1+k()*2)}for(let pe=0;pe<180;pe++){let Ae=k()*512,Ie=k()*512;A.strokeStyle=pe%2?"#ffd3a62d":"#50152166",A.lineWidth=.35+k()*.65,A.beginPath(),A.moveTo(Ae,Ie),A.lineTo(Ae+k()*12,Ie+1+k()*4),A.stroke()}}),rt=Zs(e)("smalto",1,1),kt=z("#fff1e0",.38,.22,{...rt,map:vt}),it=z("#591821",.55,.29),xt=z("#b7282f",.36,.19,rt),Et=z("#29171d",.87,.08,{side:Ot}),qe=z("#f9efce",.48),He=z("#a81d27",.28),ut=z("#493126",.9),lt=new gt;lt.scale.setScalar(.37),lt.position.set(a?-4.24:-1.04,.031,a?1.77:1.67),d.root.add(lt);let ct=new gt;lt.add(ct),f.updateMatrixWorld(!0);let Tt=.74,Vt=.83,Jt=.68,zt=2.14,jt=1.1,Ui=[[-Tt,0],[Tt,0],[Tt,Vt],...Array.from({length:31},(A,H)=>{let pe=(H+1)*Math.PI/31;return[Tt*Math.cos(pe),Vt+Jt*Math.sin(pe)]}),[-Tt,0]];function zo(A=1){let H=new Xt;return Ui.forEach(([pe,Ae],Ie)=>Ie?H.lineTo(pe*A,Ae*A):H.moveTo(pe*A,Ae*A)),H.closePath(),H}function ko(A,H,pe=0){let Ae=[],Ie=[],Ke=[],ht=Ui.slice(1,-1);ht.push(Ui.at(-1));for(let Ce=0;Ce<ht.length;Ce++){let[ft,Lt]=ht[Ce];if(Ae.push(ft*A,Lt+pe,-jt,ft*A,Lt+pe,jt),Ie.push(0,Ce/(ht.length-1),1,Ce/(ht.length-1)),Ce){let sn=Ce*2;Ke.push(sn-2,sn-1,sn,sn-1,sn+1,sn)}}let It=new Pt;It.setAttribute("position",new tt(Ae,3)),It.setAttribute("uv",new tt(Ie,2)),It.setIndex(Ke),It.computeVertexNormals(),ee(It,H,0,zt,0,ct)}kt.side=Ot,ko(1,kt),ko(.97,Et,-.019),ee(new Dt(1.48,.06,2.2),xt,0,zt-.035,0,ct);let ac=ee(new Zn(zo()),it,0,zt,-jt,ct);ac.rotation.y=Math.PI,it.side=Ot;for(let A of[-jt,jt])Y(Ui.slice(1).map(([H,pe])=>[H,zt+pe,A]),.027,it,ct);let lc=Je("letters.png"),w=new Nt({map:lc,transparent:!0,alphaTest:.03,depthWrite:!1,roughness:.65,metalness:0,emissive:"#ffe4b2",emissiveIntensity:.07});for(let A of[-1,1]){let H=ee(new At(1.44,.89),w,A*(Tt+.005),zt+.525,.12,ct);H.rotation.y=A*Math.PI/2,H.name=A===1?"Scritta lato destro":"Scritta lato sinistro"}let q=new gt;q.position.set(0,zt-.013,jt+.015),ct.add(q),q.rotation.x=s?Math.PI*.5:.035;let ne=new rn(zo(),{depth:.026,bevelEnabled:!0,bevelThickness:.009,bevelSize:.014,bevelSegments:1,curveSegments:2}),ie=ee(ne,xt,0,0,0,q);ie.userData.command="mailbox",Y(Ui.map(([A,H])=>[A,H,.032]),.014,it,q);for(let A of[-.49,.49]){let H=ee(new Wt(.045,.045,.18,12),it,A,zt-.035,jt+.025,ct);H.rotation.z=Math.PI/2}let j=Me(A=>{A.fillStyle="#f8edd0",A.fillRect(0,0,512,512),A.fillStyle="#b42225";for(let H=-1;H<10;H++){let pe=H*100;A.beginPath(),A.moveTo(0,pe),A.lineTo(512,pe+100),A.lineTo(512,pe+150),A.lineTo(0,pe+50),A.closePath(),A.fill()}for(let H=0;H<8e3;H++)A.fillStyle=H%2?"#5c261e27":"#ffce9127",A.fillRect(k()*512,k()*512,1+k()*2,1+k()*2)});ee(new Wt(.159,.153,2.15,44),z("#fff3da",.44,.14,{...rt,map:j}),0,1.08,-.13),ee(new Wt(.165,.173,.115,32),xt,0,2.12,-.13),ee(new Wt(.82,.847,.047,48),xt,0,.085,-.14).scale.set(1,1,1.12);let Be=ee(new xi(.098,.021,8,24),xt,0,zt+Vt+Jt+.094,-.12,ct),ze=[],Ve=[];for(let A=0;A<=31;A++){let H=A/31;for(let[pe,Ae]of[[0,ze],[Math.PI,Ve]])Ae.push([.092*Math.sin(H*3.1)+.018*Math.cos(H*34+pe),zt+Vt+Jt+.108-.087*H+.019*Math.sin(H*34+pe),-.12+.51*H])}Y(ze,.016,He,ct),Y(Ve,.016,qe,ct);let st=Me(A=>{A.fillStyle="#b31c22",A.fillRect(0,0,512,512),A.strokeStyle="#fff0d3",A.lineWidth=44;for(let H=-2;H<9;H++)A.beginPath(),A.moveTo(0,H*115),A.lineTo(512,H*115+235),A.stroke();for(let H=0;H<3500;H++)A.fillStyle=H%2?"#361d1d25":"#ffdbb935",A.fillRect(k()*512,k()*512,1+k()*3,1+k()*2)}),ot=z("#fff1dc",.36,.2,{...rt,map:st,side:Ot}),Ye=new gt;Ye.position.set(-Tt-.027,zt+.3,-.87),Ye.rotation.y=-Math.PI/2,ct.add(Ye);let at=new Xt;at.moveTo(-.088,0),at.lineTo(.089,0),at.lineTo(.089,1.38),at.quadraticCurveTo(.089,1.44,.175,1.44),at.lineTo(.34,1.44),at.quadraticCurveTo(.41,1.44,.41,1.52),at.lineTo(.41,1.68),at.quadraticCurveTo(.404,1.75,.34,1.75),at.lineTo(-.015,1.75),at.quadraticCurveTo(-.09,1.75,-.09,1.67),at.closePath();let Mt=new Zn(at,16),qt=Mt.getAttribute("position"),Yt=Mt.getAttribute("uv");for(let A=0;A<qt.count;A++)Yt.setXY(A,(qt.getX(A)+.09)/.5,qt.getY(A)/1.75);ee(Mt,ot,0,0,0,Ye);let _t=ee(new Dt(.83,.88,.025),z("#fff1d2",.76,0,{map:Je("cartolina.webp")}),.305,zt+.47,jt+.26,ct);_t.rotation.set(-.05,-.36,-.09);let We=new Ut,cn=[],bt=new li(new yi(.045,.28,4),z("#355340",.9),106);lt.add(bt);for(let A=0;A<106;A++){let H=k()*Math.PI*2,pe=Math.sqrt(k())*.64;We.position.set(Math.cos(H)*pe,.12+k()*.17,-.03+Math.sin(H)*pe),We.rotation.set(.65+k()*1.7,H,-.2-k()*1.1),We.scale.setScalar(.6+k()*.61),We.updateMatrix(),bt.setMatrixAt(A,We.matrix),bt.setColorAt(A,new je().setHSL(.27+k()*.1,.23+k()*.28,.2+k()*.21))}let pn=new gt;pn.position.set(-.34,.265,.32),pn.rotation.set(.75,0,.43),lt.add(pn),ee(new wn(.19,12,10),z("#453127",.95),0,0,0,pn).scale.y=1.6;let fi=new li(new wn(.074,7,5),z("#6a5041",.84),45);pn.add(fi);for(let A=0;A<45;A++){let H=A*2.399,pe=A/44,Ae=Math.sin((pe*.94+.04)*Math.PI)*.17;We.position.set(Math.cos(H)*Ae,(pe-.46)*.51,Math.sin(H)*Ae),We.rotation.set(.62,H,H),We.scale.set(.73+k()*.3,.47,.95+k()*.4),We.updateMatrix(),fi.setMatrixAt(A,We.matrix),fi.setColorAt(A,new je(A%6===0?"#dfdbcd":"#825944"))}for(let[A,H,pe]of[[-.36,.52,.38],[-.12,.62,.48],[.34,.29,.12]])Y([[A*.52,.14,pe*.53],[A*.87,H*.7,pe*.72],[A,H,pe]],.012,ut,lt),ee(new wn(.095,17,11),He,A,H,pe);let Cn=Me(A=>{A.fillStyle="#c2cdc7",A.fillRect(0,0,512,512);for(let H=0;H<4e3;H++){let pe=k()*512,Ae=k()*512;A.fillStyle=H%3?"#fbf8dc6c":"#566d7855",A.fillRect(pe,Ae,1+k()*4,1+k()*4)}});ee(new wn(1,34,11),z("#aebfcb",.97,0,{map:Cn}),0,-.043,-.16).scale.set(.87,.111,.93);let Gt=Me(A=>{let H=A.createRadialGradient(256,256,2,256,256,251);H.addColorStop(0,"rgba(9,17,21,.75)"),H.addColorStop(.5,"rgba(11,17,20,.43)"),H.addColorStop(1,"rgba(11,17,20,0)"),A.fillStyle=H,A.fillRect(0,0,512,512)}),Ln=ee(new At(3,2.8),new Yn({map:Gt,transparent:!0,depthWrite:!1}),.25,-.081,.12);Ln.rotation.x=-Math.PI/2;let Dn=new _o("#a8c6ed","#63505b",.92);f.add(Dn);let Ct=new Ji("#ffcc95",2.73);Ct.position.set(-5.4,5.7,3.13).applyMatrix4(d.root.matrixWorld),Ct.target.position.set(.13,.96,1.48).applyMatrix4(d.root.matrixWorld),f.add(Ct,Ct.target),Ct.castShadow=!0,Ct.shadow.mapSize.set(innerWidth<760?1024:1536,innerWidth<760?1024:1536),Ct.shadow.camera.left=-5.3,Ct.shadow.camera.right=5.3,Ct.shadow.camera.top=5,Ct.shadow.camera.bottom=-4.4,Ct.shadow.camera.far=16,Ct.shadow.normalBias=.013,Ct.shadow.bias=-15e-5,Ct.shadow.radius=2.8,Ct.shadow.intensity=.84,d.root.traverse(A=>{A.isMesh&&A.material.isMeshStandardMaterial&&!A.material.transparent&&(A.receiveShadow=!0,A.parent===d.root&&!A.userData.noShadow&&(A.castShadow=!0))}),lt.traverse(A=>{A.isMesh&&A.material.transparent!==!0&&(A.castShadow=!0,A.receiveShadow=!0)});let mn=new Ji("#9fc5ff",.82);mn.position.set(4.4,5.5,-2.1).applyMatrix4(d.root.matrixWorld),f.add(mn);let ji=new _i("#ffad65",0,3.2,1.8);ji.position.set(0,zt+.59,jt+.15),ct.add(ji);let yt=new gt,Cp=z("#f3d9aa",.86),Rp=z("#8d292b",.62);ct.add(yt),ee(new Dt(.82,.55,.033),Cp,0,0,0,yt);let lu=z("#af905f",.8);Y([[-.4,.26,.022],[0,-.1,.026],[.4,.26,.022]],.009,lu,yt),Y([[-.4,-.26,.021],[-.013,.028,.022],[.4,-.26,.021]],.007,lu,yt),ee(new wn(.072,12,8),Rp,0,-.08,.026,yt).scale.z=.28;let Pp=Me(A=>{A.fillStyle="#efe2be",A.fillRect(0,0,512,512),A.strokeStyle="#993628",A.lineWidth=7,A.strokeRect(22,18,468,464),A.fillStyle="#72392e",A.textAlign="center",A.font="italic 65px Georgia",A.fillText("Polo Nord",255,268),A.font="42px Georgia",A.fillText("\u2726",254,155)}),Ip=ee(new At(.76,.49),new Nt({map:Pp,roughness:.79}),0,0,-.021,yt);Ip.rotation.y=Math.PI,yt.visible=!1;let Lp=Me(A=>{A.fillStyle="#efe0b3",A.fillRect(0,0,512,512),A.strokeStyle="#9b4134",A.lineWidth=7,A.strokeRect(20,23,472,466),A.lineWidth=2,A.strokeRect(27,30,458,452),A.textAlign="center",A.fillStyle="#76372d",A.font="italic 64px Georgia",A.fillText("Da Babbo Natale",256,193,443),A.fillStyle="#453524",A.font="bold 59px Georgia",A.fillText("Per Viola e Roby",256,288,442),A.fillStyle="#9b4134",A.font="56px Georgia",A.fillText("\u2726",256,401)}),cc=ee(new At(.795,.528),new Nt({map:Lp,roughness:.8}),0,0,.048,yt);cc.visible=!1;let tn=new gt;ct.add(tn),tn.position.set(-.31,zt+.145,jt+.68),tn.scale.setScalar(.001);let Dp=[z("#902b36",.78),z("#3b6558",.8),z("#9f6b3b",.73)],Fr=z("#edb962",.43,.2),cu=[];for(let A=0;A<3;A++){let H=new gt;tn.add(H);let pe=.43-A*.08,Ae=.28-A*.045,Ie=.43-A*.09;H.position.set(A*.13,A===0?0:A===1?.203:.414,-.056*A),H.rotation.y=(A-1)*.26,ee(new Dt(pe,Ae,Ie),Dp[A],0,0,0,H),ee(new Dt(pe+.007,.032,.069),Fr,0,Ae*.5+.003,0,H),ee(new Dt(.061,.032,Ie+.007),Fr,0,Ae*.5+.004,0,H),ee(new Dt(.062,Ae+.014,.008),Fr,0,0,Ie*.5+.003,H),ee(new Dt(.009,Ae+.014,.069),Fr,-pe*.5-.004,0,0,H);for(let Ke of[-1,1])Y([[0,Ae*.5+.027,0],[Ke*.07,Ae*.5+.079,-.014],[Ke*.11,Ae*.5+.063,.007],[0,Ae*.5+.024,.01]],.012,Fr,H);H.visible=!1,cu.push(H)}let wx=ee(new Dt(.53,.37,.45),new Yn({visible:!1,transparent:!0}),.005,.06,.008,tn),Vo=0,Go=new Pt,hu=[],uu={value:0};for(let A=0;A<94;A++)hu.push((k()-.5)*12,k()*7-1,(k()-.5)*7);Go.setAttribute("position",new tt(hu,3));let du=new Tr({color:"#fff5dd",size:.04,opacity:.61,transparent:!0,depthWrite:!1}),hc=new Float32Array(Go.attributes.position.count);for(let A=0;A<hc.length;A++)hc[A]=A;Go.setAttribute("flakeIndex",new en(hc,1)),du.onBeforeCompile=A=>{A.uniforms.snowTime=uu,A.vertexShader=`uniform float snowTime; attribute float flakeIndex;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   float f=flakeIndex, speed=.23+mod(f,8.)*.035;
   transformed.y=6.4-mod(6.4-position.y+snowTime*speed,7.3);
   transformed.x=mod(position.x+6.+.07*snowTime+.20*sin(snowTime*.75+f),12.)-6.;`)};let fu=new ao(Go,du);fu.frustumCulled=!1,t||f.add(fu);let Qi=s?Math.PI*.5:.035,es=0,ii=0,uc=0,gn=null,nn=null,Ax=0,Ho=NaN,dc=0,fc=A=>A*A*(3-2*A),Wo=null;function pu(A,H,pe,Ae,Ie,Ke){return{yaw:Ae,pitch:Ie,zoom:Ke/(O?Math.max(8.6,6.28*K/G):7.6),pan:new U(A-(O?-.82:-.46),H-(O?1.54:1.75),pe-(O?.84:.77))}}function pc(A,H){let pe=(Ae,Ie)=>Ie+Math.atan2(Math.sin(Ae-Ie),Math.cos(Ae-Ie));W=pe(A.yaw,oe),le=pe(A.pitch,ue),ye=A.zoom,P.copy(A.pan),Ge={from:{yaw:oe,pitch:ue,zoom:re,pan:we.clone()},time:0,duration:H}}function Up(A="guide"){Wo={yaw:W,pitch:le,zoom:ye,pan:P.clone()};let H=tp(lt,d.root,{kind:A,floor:zt,front:jt,boutique:a,mobile:O});pc(pu(H.target.x,H.target.y,H.target.z,H.yaw,H.pitch,H.distance),1.1)}function mu(){if(!Wo)return;let A=Wo;if(Wo=null,o||a){b(!0),vc();return}pc(A,1.1)}function Np(A,H){if(gn)return gn.promise;if(nn)return Promise.resolve();cc.visible=A==="guide",Up(A);let pe,Ae=new Promise(Ie=>pe=Ie);return gn={kind:A,elapsed:0,promise:Ae,resolve:pe,signal:H,launched:!1},n.dataset.sequence="opening",v.shadowMap.needsUpdate=!0,Qi=Math.PI*.5,es=.86,Ae}function gu(A){yt.visible=!0;let H=fc(A);yt.position.set(-.03-.075*H,zt+.018+.09*Math.sin(Math.PI*H)+.31*(1-H),jt-.53+1.01*H),yt.rotation.set(-Math.PI*.5+.76*(1-H),.07*H,-.1*H),yt.scale.setScalar(.94)}function Fp(A){if(!gn)return;let H=gn;H.elapsed+=A;let pe=u?.1:.78,Ae=u?.13:.88,Ie=u?.06:.1;if(H.elapsed<pe){n.dataset.sequence="opening";return}if(H.launched||(H.launched=!0,H.signal?.()),H.elapsed<pe+Ae){if(n.dataset.sequence="delivery",H.kind!=="gift"||Vo<1)gu(Math.max(0,(H.elapsed-pe)/Ae));else{let Ke=fc((H.elapsed-pe)/Ae);tn.position.set(-.24,zt+.151+.095*Math.sin(Math.PI*Ke),jt-.39+.97*Ke)}return}n.dataset.sequence="arrived",H.kind==="gift"&&Vo>0?tn.position.set(-.24,zt+.151,jt+.58):gu(1),H.elapsed>=pe+Ae+Ie&&(gn=null,nn=H.kind,n.dataset.sequence="waiting",H.resolve())}function mc(A){Ge=null,W+=A}function Bp(){if(x&&c){let ht=zf(O),It=O?Math.max(ht.distance,8.2*K/G):ht.distance;return{yaw:ht.yaw,pitch:ht.pitch,zoom:It/(O?Math.max(8.6,6.28*K/G):7.6),pan:new U(ht.target[0]-(O?-.82:-.46),ht.target[1]-(O?1.54:1.75),ht.target[2]-(O?.84:.77))}}if(a&&!o){let ht=O?Math.max(8.6,6.28*K/G):7.6,It=O?Math.max(14.2,7.77*K/G+2.1):13.18;return{yaw:O?-.22:-.39,pitch:.16,zoom:It/ht,pan:new U((O?-.72:.1)-(O?-.82:-.46),(O?3.12:2.86)-(O?1.54:1.75),-.82-(O?.84:.77))}}if(!o)return{yaw:-.13,pitch:.17,zoom:1,pan:new U};let[A,H,pe]=O?[-3.13,1.41,4.94]:[-4.12,1.38,4.02],[Ae,Ie,Ke]=O?[-.5,1.69,1.54]:[-.32,1.7,1.52];return{yaw:Math.atan2(A-Ae,pe-Ke),pitch:Math.atan2(H-Ie,Math.hypot(A-Ae,pe-Ke)),zoom:Math.hypot(A-Ae,H-Ie,pe-Ke)/(O?Math.max(8.6,6.28*K/G):7.6),pan:new U(Ae-(O?-.82:-.46),Ie-(O?1.54:1.75),Ke-(O?.84:.77))}}function gc(){let A=Bp();Ge=null,Fe=!1,W=oe=A.yaw,le=ue=A.pitch,ye=re=A.zoom,P.copy(A.pan),we.copy(A.pan),_e()}function vc(A=null){let[H,pe,Ae]=[A?.x??(a?-2.35:-2.23),1.55,.91],Ie=A?.yaw??(a?-.36:.06);pc(pu(H,pe,Ae,Ie,A?.pitch??(a?.18:.14),A?.radius??(O?a?Math.max(5.36,2.4*K/G+.96):4.95:a?4:3.6)),.95)}function Xo(A,H){if(!Number.isFinite(A)||!Number.isFinite(H))return;Ge=null;let pe=2*Math.tan(g.fov*Math.PI/360)*g.position.distanceTo(_)/K;T.setFromMatrixColumn(g.matrixWorld,0),Q.setFromMatrixColumn(g.matrixWorld,1),ce.copy(T).multiplyScalar(-A*pe).addScaledVector(Q,H*pe),me.copy(g.position).add(ce),Ne(g.position,me,he),P.add(ce.subVectors(he,g.position).applyQuaternion(L))}let nr=new Fs,vu=new Se,yu=[];lt.traverse(A=>{A.isMesh&&A!==ie&&A.parent!==yt&&A.parent!==tn&&A.material?.transparent!==!0&&yu.push(A)});let Op=p.children.filter(A=>A.isMesh&&A.material?.transparent!==!0);function qo(A){for(let H=A;H;H=H.parent)if(!H.visible)return!1;return!0}let xu=ep(g,{town:p,shop:d.root,mailbox:lt,envelope:yt,parcels:tn,ui:y,isVisible:qo,nestedShop:a}),_u=new U(0,0,1.07).applyMatrix4(d.root.matrixWorld),Mu="negozio",Yo=[];yt.traverse(A=>{A.isMesh&&Yo.push(A)}),tn.traverse(A=>{A.isMesh&&Yo.push(A)});function Zo(A,H){let pe=se||n.getBoundingClientRect();vu.set((A-pe.left)/pe.width*2-1,-((H-pe.top)/pe.height)*2+1),f.updateMatrixWorld(!0),nr.setFromCamera(vu,g),nr.far=g.far;let Ae=y?.group.visible?y.hits():[];d.boutique&&!nn&&!gn&&Ae.push(d.boutique.panelHit),nn?(Ae.push(...Yo.filter(qo)),nn==="gift"&&Ae.push(ie)):gn||Ae.push(ie);let Ie=nr.intersectObjects(Ae,!1),Ke=Ie.find(It=>qo(It.object));if(!Ke)return null;nr.far=Ke.distance-.007;let ht=nr.intersectObjects([...yu,...Op],!1).some(It=>qo(It.object));return nr.far=g.far,ht?null:nn&&(Yo.includes(Ke.object)||nn==="gift"&&Ke.object===ie)?"read-envelope":Ke.object.userData.command||null}let Br=document.querySelector("#santa-cue"),On=new U,bu=new U(1/0,0,0),Su=new Sn,Tu=-1/0,wu="",Au=0,Eu=0;function zp(A){if(!Br)return;let H=Br.dataset.anchor||"",pe=H+"/"+B;if(pe===wu&&G===Au&&K===Eu&&(A-Tu<120||bu.distanceToSquared(g.position)<1e-4&&Su.angleTo(g.quaternion)<.001))return;Tu=A,wu=pe,bu.copy(g.position),Su.copy(g.quaternion),Au=G,Eu=K;let Ae;H==="mailbox"&&!gn&&!nn&&!ii?(q.localToWorld(On.set(0,.64,.04)),Ae="mailbox"):H==="delivery"&&nn?((yt.visible?yt:tn).getWorldPosition(On),Ae="read-envelope",nn==="gift"&&!yt.visible&&q.localToWorld(On.set(0,.64,.04))):H==="register"&&a&&!B&&!gn&&!nn&&(d.boutique.panelHit.getWorldPosition(On),Ae="boutique-panel");let Ie=!1;if(Ae){let Ke=se||n.getBoundingClientRect();On.project(g);let ht=Ke.left+(On.x*.5+.5)*Ke.width,It=Ke.top+(.5-On.y*.5)*Ke.height;Ie=Math.abs(On.x)<.985&&Math.abs(On.y)<.96&&On.z>-1&&On.z<1&&Zo(ht,It)===Ae,Ie&&(On.y-=(H==="register"?Math.min(K*.13,92):14)*2/Ke.height,$e(Br,On,89,89))}Br.dataset.visible!==String(Ie)&&(Br.dataset.visible=String(Ie))}if(Ee&&!t){let A=new Map,H=!1,pe=0,Ae=0,Ie=0,Ke=null,ht=null;Ee.addEventListener("click",Ce=>{if(!Ce.isTrusted||!ht)return;let ft=ht;if(ht=null,Math.hypot(Ce.clientX-ft.x,Ce.clientY-ft.y)>12)return;Ce.preventDefault(),Ce.stopImmediatePropagation();let Lt=se||n.getBoundingClientRect();xu.cue(ft.action,(ft.x-Lt.left)/Lt.width*2-1,-((ft.y-Lt.top)/Lt.height)*2+1,performance.now()),ft.action==="mailbox"||ft.action==="read-envelope"?document.getElementById(ft.action)?.click():ft.action==="boutique-panel"?(b(!B),B&&vc()):y?.fire(ft.action)},!0),Ee.style.touchAction="none",Ee.addEventListener("touchmove",Ce=>{Ce.cancelable&&Ce.preventDefault()},{passive:!1}),Ee.addEventListener("contextmenu",Ce=>{Ce.button===2&&Ce.pointerType!=="touch"&&Ce.preventDefault()}),Ee.addEventListener("pointerdown",Ce=>{if(Ce.button<0||Ce.button>2||A.size>=2)return;let ft=Ce.shiftKey||Ce.button===1||Ce.button===2;if((Ce.pointerType==="touch"||Ce.button>0)&&Ce.preventDefault(),Ee.setPointerCapture?.(Ce.pointerId),A.set(Ce.pointerId,{x:Ce.clientX,y:Ce.clientY,x0:Ce.clientX,y0:Ce.clientY,pan:ft}),A.size===1)ht=null,H=!1,pe=0,Ke=ft?null:Zo(Ce.clientX,Ce.clientY),y?.press(Ke);else if(A.size===2){H=!0,Ke=null,y?.press(null);let Lt=Array.from(A.values());pe=Math.hypot(Lt[0].x-Lt[1].x,Lt[0].y-Lt[1].y),Ae=(Lt[0].x+Lt[1].x)*.5,Ie=(Lt[0].y+Lt[1].y)*.5;for(let sn of A.keys())Ee.setPointerCapture?.(sn)}Ee.classList.add("orbit-grab")}),Ee.addEventListener("pointermove",Ce=>{let ft=A.get(Ce.pointerId);if(!ft)return;let Lt=Ce.clientX-ft.x,sn=Ce.clientY-ft.y;if(ft.x=Ce.clientX,ft.y=Ce.clientY,A.size>1){let xn=Array.from(A.values()),Ni=Math.hypot(xn[0].x-xn[1].x,xn[0].y-xn[1].y),Fi=(xn[0].x+xn[1].x)*.5,pi=(xn[0].y+xn[1].y)*.5;pe>12&&Ni>12&&(Xo(Fi-Ae,pi-Ie),ye=Or(ye*pe/Ni,.29,2.38)),Ae=Fi,Ie=pi,pe=Ni;return}!H&&Math.hypot(ft.x-ft.x0,ft.y-ft.y0)>7&&(H=!0,y?.press(null),Ee.setPointerCapture?.(Ce.pointerId)),H&&(Ge=null,ft.pan||Ce.shiftKey?Xo(Lt,sn):(mc(-Lt*.0086),le+=sn*.006))});let It=Ce=>{let ft=A.delete(Ce.pointerId);if(y?.press(null),ft&&Ke&&!H&&!A.size&&Ce.type==="pointerup"){let Lt=Zo(Ce.clientX,Ce.clientY);Lt&&Lt===Ke&&(ht={action:Lt,x:Ce.clientX,y:Ce.clientY})}A.size||(Ke=null,Ee.classList.remove("orbit-grab"))};Ee.addEventListener("pointerup",It),Ee.addEventListener("pointercancel",It),Ee.addEventListener("lostpointercapture",It),Ee.addEventListener("wheel",Ce=>{Ce.preventDefault(),Ge=null,ye=Or(ye*Math.exp(Ce.deltaY*.0012),.29,2.38)},{passive:!1}),Ee.tabIndex=0,Ee.addEventListener("keydown",Ce=>{Ce.shiftKey&&Ce.key.startsWith("Arrow")?(Xo(Ce.key==="ArrowLeft"?36:Ce.key==="ArrowRight"?-36:0,Ce.key==="ArrowUp"?36:Ce.key==="ArrowDown"?-36:0),Ce.preventDefault()):Ce.key.startsWith("Arrow")?(Ce.key==="ArrowUp"||Ce.key==="ArrowDown"?le+=Ce.key==="ArrowUp"?-.16:.16:mc(Ce.key==="ArrowLeft"?-.2:.2),Ce.preventDefault()):Ce.key==="+"||Ce.key==="-"?(ye=Or(ye*(Ce.key==="+"?.82:1.22),.29,2.38),Ce.preventDefault()):Ce.key==="Home"&&gc()})}function Or(A,H,pe){return Math.max(H,Math.min(pe,A))}let yc=new U;function Cu(A){return A.project(g),[(A.x*.5+.5)*G,(.5-A.y*.5)*K]}function kp(){return Ui.filter((A,H)=>H<Ui.length-1).map(([A,H])=>(yc.set(A,H,.032).applyMatrix4(q.matrixWorld).project(g),[(yc.x*.5+.5)*G,(.5-yc.y*.5)*K]))}function Ex(A){A.set(-.12,2.95,.06).applyMatrix4(lt.matrixWorld).project(g)}function Ru(){if(!nn||((yt.visible?yt:tn).getWorldPosition(R),R.project(g),R.z>1||R.z<-1))return null;let H=se||n.getBoundingClientRect();return[H.left+(R.x*.5+.5)*H.width,H.top+(.5-R.y*.5)*H.height]}let Vp=A=>{let H=Math.min(.1,(A-uc)/1e3||.016);if(document.hidden)return;let pe=Ge||gn||ii>0||Math.abs(q.rotation.x-Qi)>.025||Math.abs(le-ue)+Math.abs(W-oe)+Math.abs(ye-re)>.001||we.distanceToSquared(P)>1e-6;if(!Qe&&A-uc<(pe&&!u?14:31))return;uc=A,q.rotation.x+=(Qi-q.rotation.x)*Math.min(1,H*(u?18:9)),Ye.rotation.z=-Or(q.rotation.x/(Math.PI*.5),0,1)*1.43,_t.visible=q.rotation.x>1&&!gn&&!nn,(!Number.isFinite(Ho)||Math.abs(Ho-q.rotation.x)>.035&&A-dc>102&&Math.abs(Qi-q.rotation.x)<.035||Math.abs(Ho-q.rotation.x)>.17&&A-dc>112)&&(v.shadowMap.needsUpdate=!0,d.boutique?.lighting.invalidateFlap(),Ho=q.rotation.x,dc=A);let Ae=!!Ge,Ie=u?1:1-Math.exp(-H*9),Ke=oe,ht=ue,It=re,Ce=we;if(Ge){let hn=Ge;hn.time+=H;let zr=u?1:Math.min(1,hn.time/hn.duration);Ie=np(zr),Ke=hn.from.yaw,ht=hn.from.pitch,It=hn.from.zoom,Ce=hn.from.pan,zr===1&&(Ge=null)}let ft=ms.lerp(Ke,W,Ie),Lt=ms.lerp(ht,le,Ie),sn=ms.lerp(It,ye,Ie),xn=Ae||we.distanceToSquared(P)>1e-8;xn&&we.lerpVectors(Ce,P,Ie),(xn||Math.abs(ft-oe)+Math.abs(Lt-ue)+Math.abs(sn-re)>1e-4)&&(oe=ft,ue=Lt,re=sn,_e()),Fp(H),nn&&(yt.visible?yt.getWorldPosition(R):tn.getWorldPosition(R),R.project(g),$e(nt,R,70,70)),y&&(y.refresh(),y.tick(H));let Ni=q.rotation.x>1.3&&Vo>0&&(gn?.kind==="gift"&&gn.launched||nn==="gift")?1:0,Fi=tn.scale.x+(Ni-tn.scale.x)*Math.min(1,H*7);if(tn.visible=Fi>.012,tn.scale.setScalar(Math.max(.001,Fi)),es>0?(es=Math.max(0,es-H*.72),ji.intensity=8*es):ji.intensity=q.rotation.x>1.3?.13:0,ii>0&&!gn&&!nn){ii+=H*.78;let hn=fc(Math.min(1,ii));yt.visible=ii<1,yt.position.set(-.1+.12*hn,zt+.018+Math.sin(hn*Math.PI)*.16,jt+.49-1*hn),yt.rotation.set(-Math.PI*.5+.7*hn,0,-.1*(1-hn)),yt.scale.setScalar(.94),ii>=1&&(ii=0,Qi=.035,mu())}zp(A),u||(uu.value+=H);let pi=xu.get(A,re,gn?.kind||nn||(ii?"letter":null));Mu=pi.kind,ae+=(pi.distance-ae)*Math.min(1,H*(u?18:3.75)),u||d.animate?.(A),V=M.draw(f,ae,.87,_u,u?0:A/1e3)??{calls:v.info.render.calls,triangles:v.info.render.triangles},Qe=!1,y?.group.visible&&(!m||!pe)&&I()};return h||v.setAnimationLoop(Vp),{...t?{freezeFrame(){v.setAnimationLoop(null)},frameRegisterForTest(A=null){vc(A),A&&(oe=W,ue=le,re=ye,we.copy(P),Fe=!1,_e(),f.updateMatrixWorld(!0))},brassForTest(A){y?.brassIntensityForTest(A),M.draw(f,ae,.87,_u,0)},setLanternTest({shadows:A=!0,lights:H=!0,decor:pe=!0}={}){let Ae=d.boutique?.lighting;if(Ae){for(let Ie of Ae.lanterns)Ie.userData.intensity??=Ie.intensity,Ie.intensity=H?Ie.userData.intensity:0,Ie.shadow.intensity=A?.93:0;for(let Ie of Ae.accents)Ie.userData.intensity??=Ie.intensity,Ie.intensity=pe?Ie.userData.intensity:0;Qe=!0}}}:{},...r?{hitForPx:Zo,pressForTest(A){y?.press(A)},facePointsForTest(A){let H=y?.hits().find(Ke=>Ke.userData.command===A&&!Ke.material.transparent);if(!H)return[];H.geometry.computeBoundingBox();let pe=H.geometry.boundingBox,Ae=(pe.max.x-pe.min.x)*.37,Ie=(pe.max.y-pe.min.y)*.28;return[[0,0],[-Ae,-Ie],[-Ae,Ie],[Ae,-Ie],[Ae,Ie]].map(([Ke,ht])=>Cu(H.localToWorld(new U(Ke,ht,pe.max.z))))},pointForTest(A){let H=y?.hits().find(pe=>pe.userData.command===A);return H?Cu(H.getWorldPosition(new U)):null},zForTest(A){return y?.hits().find(H=>H.userData.command===A)?.parent.position.z}}:{},setGifts(A){Vo=A,cu.forEach((H,pe)=>H.visible=pe<Math.min(A,3))},invite:Np,rotate:mc,reset(){gc()},panBy:Xo,zoomBy(A){ye=Or(ye*A,.29,2.38)},deliveryAnchor:Ru,read(){nn=null,yt.visible=!1,n.dataset.sequence="idle"},send(){Qi=Math.PI*.5,ii=.001,es=1},ping(){es=.82},open(){Qi=Math.PI*.5,es=.8},close(){!ii&&!gn&&!nn&&(Qi=.035,v.shadowMap.needsUpdate=!0,mu())},stats(){return{...V,focus:ae,focused:Mu,stage:n.dataset.sequence||"idle",yaw:oe,pitch:ue,eye:g.position.toArray(),shopEye:d.root.worldToLocal(g.position.clone()).toArray(),zoom:re,pan:we.toArray(),mailbox:{scale:lt.scale.x,at:lt.position.toArray()},flag:Ye.rotation.z,flap:q.rotation.x,letter:yt.visible?yt.position.toArray():null,deliveryAnchor:Ru(),guide:cc.visible,cinema:o,boutique:a,shopMenu:B,townBuildings:p.userData.focusVolumes.length,shadowSize:Ct.shadow.mapSize.x,tray:tn.visible?tn.position.toArray():null,board:J(),flapShape:kp(),ui:y?.state(),reindeer:x?.userData.reindeer??0,lanterns:d.boutique?.lighting.lanterns.length??0,decorLights:d.boutique?.lighting.accents.length??0,aligned:lt.getWorldQuaternion(new Sn).angleTo(d.root.getWorldQuaternion(new Sn))}}}}var Kh=new Map,lx={sportello:.63,busta:.62,lettera:.69,nastro:.61,strappo0:.65,strappo1:.65,strappo2:.65,campana:.53,vento:.46},fp=!1,cx=0;function jh(n){if(fp=n,n)wi("vento");else for(let e of Kh.values())for(let t of e)t.pause(),t.currentTime=0}function wi(n){if(fp){n==="strappo"&&(n="strappo"+cx++%3);try{let e=Kh.get(n);e||(e=[],Kh.set(n,e));let t=e.find(i=>i.paused||i.ended);if(!t){if(e.length>1)return;t=new Audio("audio/"+n+".m4a"),t.preload="auto",t.loop=n==="vento",t.volume=lx[n]??.55,e.push(t)}t.currentTime=0,t.play().catch(()=>{})}catch{}}}var No=(n,e,t)=>Math.max(e,Math.min(n,t)),Qh=(n,e,t)=>{let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[l,c]=t[r];a>e!=c>e&&n<(l-o)*(e-a)/(c-a)+o&&(i=!i)}return i};function hx(n,e){let t=[["#e9c769","#f8e3a9","#c59b49"],["#f5eacb","#bc201c","#426b4c"],["#9b3b40","#d09186","#572632"]][e%3];if(n.fillStyle=t[0],n.fillRect(0,0,420,540),e%3===0)for(let o=-3;o<420;o+=21)n.fillStyle=t[1],n.fillRect(o,0,9,540),n.fillStyle="#ffedb9a2",n.fillRect(o+10,0,2,540),n.fillStyle="#ad772d50",n.fillRect(o+16,0,2,540);let i=e%3===1?97:45;for(let o=20;o<540;o+=i)for(let a=16;a<420;a+=i*1.03){let l=a+o%3*8,c=o;if(n.save(),n.translate(l,c),e%3===1)n.rotate(Math.sin(a*o)*.86),n.fillStyle=t[1],n.beginPath(),n.arc(-13,15,12,0,7),n.arc(17,11,11,0,7),n.fill(),n.strokeStyle=t[2],n.lineWidth=2.7,n.beginPath(),n.moveTo(-13,7),n.quadraticCurveTo(-7,-8,11,-22),n.quadraticCurveTo(20,-12,17,5),n.stroke(),n.fillStyle="#ff6761",n.beginPath(),n.arc(-16,10,3.8,0,7),n.arc(14,7,3.3,0,7),n.fill();else if(e%3===2)n.strokeStyle=t[1],n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-21,-15,-15,-22,0,-3),n.bezierCurveTo(13,-22,20,-16,0,0),n.lineTo(7,13),n.moveTo(0,0),n.lineTo(-8,11),n.stroke();else{n.strokeStyle="#ffebae87",n.lineWidth=1.5,n.beginPath();for(let h=0;h<5;h++){let u=h*2.513,m=Math.sin(u)*4.7,f=Math.cos(u)*4.7;h?n.lineTo(m,f):n.moveTo(m,f)}n.closePath(),n.stroke()}n.restore()}let s=7123;for(let o=0;o<10300;o++){s=Math.imul(s,1664525)+1013904223>>>0;let a=s%420,l=(s>>>14)%540;n.fillStyle=o%2?"#ffffff30":"#48292839",n.fillRect(a,l,o%3===0?2:1,o%3===0?2:1)}let r=n.createRadialGradient(174,151,35,211,228,330);r.addColorStop(0,"#fff4d014"),r.addColorStop(1,"#481b1f3a"),n.fillStyle=r,n.fillRect(0,0,420,540)}var jl=(n,e)=>{n.beginPath();for(let t=0;t<e.length;t++){let[i,s]=e[t];t?n.lineTo(i*420,s*540):n.moveTo(i*420,s*540)}n.closePath()},ux=n=>1-(1-n)**3,Ql=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),gs=(n,e,t)=>n+(e-n)*t;function dx(n){let[e,t,i]=n%3===2?["#172748","#414e71","#121b2c"]:["#771e25","#d9504c","#5e191f"],s="M211 -20 Q219 103 210 253 Q215 400 213 550",r="M-12 272 Q157 269 219 258 T440 263",o="M211 259C183 232 159 203 174 200C197 190 205 232 211 259C239 208 266 195 278 209C283 230 254 248 214 259M208 267C201 301 161 331 156 370M215 263Q247 294 255 354";return'<svg viewBox="0 0 420 540" preserveAspectRatio="none" style="overflow:visible" aria-hidden="true"><defs><linearGradient id="silk'+n+'"><stop stop-color="'+e+'"/><stop offset=".45" stop-color="'+t+'"/><stop offset="1" stop-color="'+i+'"/></linearGradient></defs><g data-bound><path d="'+s+r+o+'" fill="none" stroke="#351c2b85" stroke-width="14" stroke-linecap="round"/><path d="'+s+r+o+'" fill="none" stroke="url(#silk'+n+')" stroke-width="9" stroke-linecap="round"/><circle fill="'+t+'" cx="211" cy="260" r="7"/></g><path data-loose d="" fill="none" stroke="url(#silk'+n+')" stroke-width="11" stroke-linecap="round" style="filter:drop-shadow(0 3px 1px #351c2b75)"/></svg>'}function eu(n,e,t){let i=[],s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[Math.max(0,r-1)],l=n[Math.min(r+1,n.length-1)],c=l[0]-a[0],h=(l[1]-a[1])*540/420,u=Math.hypot(c,h)||1,m=-h/u,f=c/u*420/540,g=.79+.17*Math.sin(r*2.85+e*.53)+.14*Math.sin(r*5.61+e*1.72),v=Math.min(1,.27+r*.32,.28+(n.length-1-r)*.37),p=t*g*v;i.push([o[0]+m*p,o[1]+f*p]),s.unshift([o[0]-m*p*(.91+.22*Math.sin(r*4.22+e)),o[1]-f*p*(.91+.22*Math.sin(r*4.22+e))])}return[...i,...s]}function fx(n,e,t){let i=Math.max(2,Math.ceil(Ql(n,e)/.028));return Array.from({length:i+1},(s,r)=>{let o=r/i,a=Math.sin(Math.PI*o)*.014;return[gs(n[0],e[0],o)+Math.sin(r*2.31+t)*a,gs(n[1],e[1],o)+Math.sin(r*1.47+t)*a]})}function pp({host:n,gift:e,pack:t,onChange:i,onSound:s,onOpen:r}){let o=document.createElement("div");o.className="unbox-paper",o.innerHTML='<div class="paper-face"><div id="reveal" class="underwrap"></div><canvas class="wrap-canvas" width="420" height="540" aria-label="Carta del regalo da strappare"></canvas><div class="fiber"></div><div class="silk">'+dx(t)+'</div></div><div class="scrap-field" aria-hidden="true"></div>',n.replaceChildren(o);let a=o.querySelector("canvas"),l=a.getContext("2d"),c=o.querySelector(".silk"),h=o.querySelector(".scrap-field"),u=c.querySelector("[data-bound]"),m=c.querySelector("[data-loose]");a.style.filter="none";let f=document.createElement("canvas"),g=174;f.width=420+g*2,f.height=540+g*2,f.setAttribute("aria-hidden","true"),Object.assign(f.style,{pointerEvents:"none",position:"absolute",width:f.width/420*100+"%",height:f.height/540*100+"%",left:-g/420*100+"%",top:-g/540*100+"%",zIndex:3}),a.parentElement.append(f);let v=f.getContext("2d"),p=document.createElement("canvas");p.width=420,p.height=540,hx(p.getContext("2d"),Math.max(0,t-1));let d=p.toDataURL("image/webp",.78);e.scraps??=[];let M=matchMedia("(prefers-reduced-motion: reduce)").matches,x=null,y=e.scraps.length,B=0,E=0;function F(ae){ae.length<3||(jl(l,ae),l.globalCompositeOperation="destination-out",l.fill(),l.globalCompositeOperation="source-over")}function I(ae=null){if(l.clearRect(0,0,420,540),!e.opened){l.drawImage(p,0,0),l.strokeStyle="#ffefd0",l.lineWidth=4.5;for(let V of e.scraps)jl(l,V),l.stroke();ae&&(jl(l,ae),l.stroke());for(let V of e.scraps)F(V);ae&&F(ae)}}function b(){let ae=0;for(let V=0;V<20;V++)for(let se=0;se<15;se++)e.scraps.some(de=>Qh((se+.5)/15,(V+.5)/20,de))&&ae++;return ae/300}function _(){let ae=b();!e.opened&&ae>.9&&(e.opened=!0,I(),r()),o.dataset.phase=e.opened?"done":e.ribbon?"paper":"ribbon",o.dataset.progress=String(e.opened?1:ae),i(e.opened?100:Math.round(ae*100),e.opened,e.ribbon)}function R(ae,V,se,de=!0){if(ae.length<3)return;h.childElementCount>15&&h.firstElementChild.remove();let te=document.createElement("i"),Re=ae.reduce((ge,be)=>ge+be[0],0)/ae.length,De=ae.reduce((ge,be)=>ge+be[1],0)/ae.length,Ee=(se?.[0]??Re)>.53?1:(se?.[0]??Re)<.47?-1:V%2?1:-1;te.style.clipPath="polygon("+ae.map(([ge,be])=>(ge*100).toFixed(3)+"% "+(be*100).toFixed(3)+"%").join(",")+")",Object.assign(te.style,{backgroundImage:"url("+d+")",filter:"drop-shadow(1px 3px 2px #331e1c85)",animation:"none",transformOrigin:Re*100+"% "+De*100+"%"});let nt=(Ee>0?1.13:-.13)-Re,fe=No(.24+V%6*.2,0,1.12)-De,ve=(23+V%4*19)*Ee,L=se?"translate("+(se[0]-Re)*55+"%,"+(se[1]-De)*55+"%) rotate("+ve*.44+"deg) scale(.92)":"translate(0,0)",Ne="translate("+nt*100+"%,"+fe*100+"%) rotate("+ve+"deg) scale(.72,.58)";te.style.transform=Ne,h.append(te),!M&&de&&te.animate([{transform:L,opacity:.95},{transform:Ne,opacity:.93}],{duration:432+V%3*54,easing:"cubic-bezier(.16,.71,.29,1)",fill:"forwards"})}function X(){v.setTransform(1,0,0,1,0,0),v.clearRect(0,0,f.width,f.height)}function O(ae,V){if(X(),!V||V.length<3||!ae?.moved)return;let se=ae.start,de=ae.last,te=V.reduce((xe,ke)=>xe+ke[0],0)/V.length*420,Re=V.reduce((xe,ke)=>xe+ke[1],0)/V.length*540,De=(de[0]-se[0])*420,Ee=(de[1]-se[1])*540,nt=Math.hypot(De,Ee)||1,fe=Math.atan2(Ee,De),ve=Math.min(1,nt/170),L=18+52*ve,Ne=De/nt*(L+nt*.2),ge=Ee/nt*(L+nt*.2)-11;v.save(),v.translate(g+te+Ne,g+Re+ge),v.rotate(fe),v.scale(-(.42+.24*ve),.88+.1*ve),v.rotate(-fe),v.translate(-te,-Re),jl(v,V),v.shadowColor="#36241491",v.shadowBlur=15,v.shadowOffsetX=4,v.shadowOffsetY=9;let be=v.createLinearGradient(te-55,Re-65,te+58,Re+78);be.addColorStop(0,"#c8ac75"),be.addColorStop(.21,"#eee0bc"),be.addColorStop(.6,"#fffae7"),be.addColorStop(.86,"#e3cf9f"),be.addColorStop(1,"#c1a676"),v.fillStyle=be,v.fill(),v.shadowBlur=0,v.shadowColor="transparent",v.strokeStyle="#fff6d8",v.lineWidth=2,v.stroke(),v.clip(),v.globalAlpha=.13,v.drawImage(p,0,0),v.globalAlpha=.13,v.strokeStyle="#9f8c65",v.lineWidth=1;for(let xe=-1;xe<30;xe++){let ke=xe*19;v.beginPath(),v.moveTo(0,ke),v.quadraticCurveTo(te*.74,ke-10,420,ke+9),v.stroke()}v.restore()}function G(ae){let V=a.getBoundingClientRect();return[No((ae.clientX-V.left)/V.width,-.26,1.26),No((ae.clientY-V.top)/V.height,-.22,1.22)]}function K(ae){return ae[0]>=-.035&&ae[0]<=1.035&&ae[1]>=-.035&&ae[1]<=1.035&&!e.scraps.some(V=>Qh(ae[0],ae[1],V))}function $(ae=1,V=[-.14,1.14]){let se=1-ae,de=gs(V[0]*420,-63,ae),te=gs(V[1]*540,576,ae),Re=gs(210,5,ae),De=gs(260,545,ae);u.style.opacity=String(Math.max(0,1-ae*2.6)),m.style.opacity=String(.84+.16*se),m.setAttribute("d","M"+(Re+21*se)+" "+(De-123*se)+" Q"+(Re+(de-Re)*.39+58*se)+" "+(De+(te-De)*.28)+" "+de+" "+te)}function oe(ae){if(e.ribbon||e.opened)return;if(e.ribbon=!0,s("nastro"),_(),M){$();return}let V=performance.now();function se(de){let te=No((de-V)/520,0,1);$(ux(te),ae),te<1&&o.isConnected&&(E=requestAnimationFrame(se))}cancelAnimationFrame(E),E=requestAnimationFrame(se)}function W(){B||(B=requestAnimationFrame(()=>{if(B=0,!x||!e.ribbon||!x.moved)return;let ae=eu(x.points,y,x.width);I(ae),O(x,ae)}))}function ue(ae){if(e.opened||x||ae.button>0)return;let V=G(ae);!e.ribbon&&Math.abs(V[0]-.51)>.15&&Math.abs(V[1]-.49)>.12||(ae.preventDefault(),x={id:ae.pointerId,start:V,last:V,points:[V],moved:!1,elapsed:0,width:.104+Math.sin(y*2.42)*.024,hasPaper:e.ribbon&&K(V)},o.setPointerCapture?.(ae.pointerId))}function le(ae){let V=x;if(!V||ae.pointerId!==V.id)return;let se=G(ae),de=Ql(V.start,se);if(!e.ribbon){V.last=se,V.moved=de>.035,V.moved&&$(No(de*1.65,0,.62),se),de>.22&&(oe(se),x=null);return}if(!V.hasPaper){if(!K(se))return;V.hasPaper=!0,V.start=V.last=se,V.points=[se];return}if(de<.048&&!V.moved)return;let te=Ql(V.last,se);if(te<.018)return;V.moved||(V.moved=!0,s("strappo"));let Re=Math.ceil(te/.034);for(let De=1;De<=Re;De++)V.points.push([gs(V.last[0],se[0],De/Re),gs(V.last[1],se[1],De/Re)]);V.points.length>145&&(V.points=V.points.filter((De,Ee)=>Ee%2===0)),V.last=se,W()}function re(ae,V){ae.length<5||(e.scraps.push(ae),R(ae,y++,V),I(),_())}function ye(ae){let V=x;if(!(!V||ae.pointerId!==V.id)){if(x=null,cancelAnimationFrame(B),B=0,X(),!e.ribbon){V.moved&&Ql(V.start,V.last)>.11?oe(V.last):(u.style.opacity="1",m.setAttribute("d",""));return}V.moved?re(eu(V.points,y,V.width),V.last):I()}}return o.addEventListener("pointerdown",ue),o.addEventListener("pointermove",le),o.addEventListener("pointerup",ye),o.addEventListener("pointercancel",ye),o.addEventListener("lostpointercapture",ye),e.ribbon&&$(),e.scraps.slice(-12).forEach((ae,V)=>R(ae,Math.max(0,y-12)+V,null,!1)),I(),_(),{step(){if(e.opened)return;if(!e.ribbon){oe([.51,.49]);return}let ae=.075,V=-1;for(let de=0;de<20;de++){let te=.025+de*.05,Re=0;for(let De=.025;De<1;De+=.05)e.scraps.some(Ee=>Qh(De,te,Ee))||Re++;Re>V&&(V=Re,ae=te)}let se=fx([-.15,ae],[1.14,ae+Math.sin(y)*.023],y);s("strappo"),re(eu(se,y,.137),[1.05,ae])}}}function mp({guideRead:n,selected:e,name:t,score:i,sent:s,gifts:r,opened:o,christmas:a,actionsOpen:l}){if(!n)return{anchor:"mailbox",button:"start",scene:"Tocca lo sportello. C\u2019\xE8 una lettera per voi!",short:"Leggi la mia lettera"};if(!e)return{anchor:"register",button:null,scene:"Tocca la vetrina e scegli il tuo nome.",short:"Scegli Viola o Roby"};let c=(u,m)=>({anchor:u?"register":"",button:u,scene:u?t+", tocca la vetrina per continuare.":"",short:m}),h=u=>u+(u===1?" azione":" azioni");return i>=3&&!s?c("letter","\xC8 ora di scrivere la tua letterina!"):r>o?a?c("gifts","Scegli un pacco da scartare!"):l&&i<10?c("actions","Pacchi il 25 dicembre. Un\u2019altra azione?"):c("gifts","I pacchi si aprono il 25 dicembre"):l?i<3?c("actions","Letterina: ancora "+h(3-i)):i<5?c("actions","Primo pacco: ancora "+h(5-i)):c(i<10?"actions":null,i<10?"Ogni gentilezza fa arrivare un pacco":"Dieci gentilezze! Buon Natale, "+t+"!"):c(null,r?"Buon Natale, "+t+"!":"Le buone azioni sono finite. Buon Natale!")}var Ks=["Finire i compiti prima di andare a danza aerea","Non alzare la mano quando i miei compagnetti dimenticano qualcosa","Fare i miei esercizi","Aiutare mamma a sparecchiare la tavola","Sistemare la casa ogni giorno","Terminare il quadretto a punto croce durante le vacanze di Natale","Pulire i giochi del giardino visto che c\u2019\xE8 una bella giornata","Annaffiare le piante di casa","Aiutare mio fratello quando \xE8 in difficolt\xE0","Completare i regali di Natale per la mia famiglia"],js=Ks.length,ec="propositi-2026",tu=(n,e)=>Math.min(js,(n.previousActionCredit?.[e]??0)+n.actionIds.filter(t=>n.kids[e].done.includes(t)).length);function gp(n,e){if(n.actionRevision===ec)return n;let t=Array.isArray(n.archivedActions)?n.archivedActions:[],i=n.actions.map((r,o)=>({label:r,id:n.actionIds[o]})),s=Math.max(-1,...[...i,...t].map(r=>Number.isSafeInteger(r?.id)?r.id:-1),...e.flatMap(r=>n.kids[r].done.filter(Number.isSafeInteger)));return n.previousActionCredit=Object.fromEntries(e.map(r=>[r,tu(n,r)])),n.archivedActions=[...t,...i],n.actions=[...Ks],n.actionIds=Ks.map((r,o)=>s+o+1),n.actionRevision=ec,n}var Ze=n=>document.querySelector(n),Ci=["Viola","Roby"],px="Europe/Rome",xp=new URLSearchParams(location.search),Bn=Ze("#modal"),nu=Ze("#body"),Di=xp.get("prova")==="1",mx=!1,oc=!0,gx=oc&&xp.get("slitta")==="1",iu=Di?"posta-della-vigilia-prova-v2":"posta-della-vigilia-v1",su=Di?sessionStorage:localStorage,vx=()=>({version:1,actionRevision:ec,seen:!1,guideRead:!1,who:Ci[0],actions:[...Ks],actionIds:Ks.map((n,e)=>e),pin:null,sound:!1,kids:Object.fromEntries(Ci.map(n=>[n,{done:[],earned:0,letter:"",sent:!1,gifts:{}}]))});function yx(n){let e=new Set,t=Array.isArray(n.actionIds)?n.actionIds:[],i=n.actions.flatMap((l,c)=>{let h=Number.isSafeInteger(t[c])&&t[c]>=0?t[c]:c;return typeof l!="string"||!l.trim()||e.has(h)?[]:(e.add(h),[{label:l,id:h,order:c}])}),s=l=>Ci.reduce((c,h)=>c+Number(n.kids[h]?.done?.includes(l)??!1),0),r=Math.max(-1,...i.map(l=>l.id),...Array.isArray(n.archivedActions)?n.archivedActions.map(l=>Number.isSafeInteger(l?.id)?l.id:-1):[]),o=[...i].sort((l,c)=>s(c.id)-s(l.id)||l.order-c.order),a=o.slice(0,js).sort((l,c)=>l.order-c.order);o.length>js&&(n.archivedActions=[...Array.isArray(n.archivedActions)?n.archivedActions:[],...o.slice(js).map(({id:l,label:c})=>({id:l,label:c}))]);for(let l=a.length;l<js;l++)a.push({label:Ks[l],id:r+l+1});return n.actions=a.map(l=>l.label),n.actionIds=a.map(l=>l.id),n}var Xe=vx(),Ei=!1,Ai=!1,Ur=!1,_p="",ei=null,En=0,vp,nc=!0;try{let n=su.getItem(iu);if(n){let e=JSON.parse(n);e.version===1&&e.kids&&Array.isArray(e.actions)&&Ci.includes(e.who)&&(Xe=gp(yx(e),Ci),Xe.guideRead??=Xe.seen,Ai=Di&&!!e.demoDay)}}catch{nc=!1}var Mp=()=>{let n=new Intl.DateTimeFormat("it-IT",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:px}).formatToParts(new Date);return["year","month","day"].map(e=>n.find(t=>t.type===e).value).join("-")},bp="2026-12-25",ic=()=>Di?Ai:Mp()>=bp,Dr=()=>Di||Mp()<=bp;function di(n){let e=Ze("#toast");e.textContent=n,e.classList.add("shown"),clearTimeout(vp),vp=setTimeout(()=>e.classList.remove("shown"),3100)}function ni(){try{return Di&&(Xe.demoDay=Ai),su.setItem(iu,JSON.stringify(Xe)),nc=!0,!0}catch{return nc=!1,di("Questo browser non riesce a salvare i progressi."),!1}}var Ri=(n=Xe.who)=>Xe.kids[n],ti=(n=Xe.who)=>tu(Xe,n),Pi=(n=Xe.who)=>Math.max(0,ti(n)-4),Nr=n=>String(n??"").replace(/[<>&"']/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[e]),xx=n=>'<p class="kicker">'+n+"</p>";function Sp(){let n=Xe.who,e=Pi(),t=Ri();return mp({guideRead:Xe.guideRead,selected:Xe.seen,name:n,score:ti(),sent:t.sent,gifts:e,opened:Array.from({length:e},(i,s)=>t.gifts[s+1]?.opened).filter(Boolean).length,christmas:ic(),actionsOpen:Dr()})}var Fo=null;function Qs(){let n=Ze("#santa-cue");if(!n)return;let e=Sp(),t=Bn.open||Ur?"":Fo?"delivery":e.anchor,i=t?Fo==="package"?"Tocca il pacco sullo sportello.":Fo?"Tocca la busta per aprirla.":e.scene:"";n.dataset.anchor!==t&&(n.dataset.anchor=t,n.dataset.visible="false"),n.querySelector("span").textContent!==i&&(n.querySelector("span").textContent=i)}function Li(){document.body.classList.toggle("post-seen",Xe.seen);let n=Xe.who,e=ti(),t=Pi();Ze("#profiles").hidden=!oc&&!Xe.seen,Ci.forEach(s=>Ze("#"+s).setAttribute("aria-pressed",String(Xe.seen&&s===n))),Ze("#score").textContent=Xe.seen?e:"\u2013",Ze("#count").textContent=Xe.seen?t:"\u2013",Ze("#stars").textContent="\u2605".repeat(Math.min(5,e))+"\u2606".repeat(Math.max(0,5-e));let i=Sp();Ze("#next").textContent=i.short,Ze("#boardFace").dataset.santaNext=i.button??"",Ze("#letter").textContent=Ri().sent?"Lettera spedita":"La mia letterina",ei?.setGifts(t),Ze("#sound").setAttribute("aria-pressed",String(Xe.sound)),Ze("#sound").setAttribute("aria-label",(Xe.sound?"Disattiva":"Attiva")+" suono"),Qs()}function Ii(n,e,t){_p=n,En++,Bn.dataset.view=n,nu.innerHTML=xx(n==="adult"?"Area riservata \xB7 Ufficio dei grandi":"Ufficio postale \xB7 Polo Nord")+'<h2 id="modal-title">'+e+"</h2>"+t,Bn.open||Bn.showModal(),Bn.scrollTop=0,Bn.scrollLeft=0,Qs()}function ln(n,e){Ze(n).addEventListener("click",e)}ln("#close",()=>Bn.close());Bn.addEventListener("close",()=>{_p="",delete Bn.dataset.view,En++,Ei=!1,ei?.close(),document.body.classList.remove("flap-open","flap-opening"),Qs()});window.addEventListener("pagehide",()=>Ei=!1);var Oo=(n=0)=>{n&&wi("campana")};ln("#sound",()=>{Xe.sound=!Xe.sound,jh(Xe.sound),ni(),Li(),Xe.sound&&wi("campana")});Xe.sound&&document.addEventListener("pointerup",function n(e){e.target.closest("#sound")||(document.removeEventListener("pointerup",n),Xe.sound&&jh(!0))},{passive:!0});function Tp(){Xe.guideRead||(Xe.guideRead=!0,ni());let e='<p class="script">Cari Viola e Roby,</p><p>Al Polo Nord si accende una luce per ogni gentilezza. <b>Scegliete il vostro nome:</b> vi far\xF2 vedere il prossimo passo, uno alla volta.</p>'+'<div class="form-row santa-choose"><button id="beginV" class="cta">Sono Viola</button><button id="beginR" class="cta">Sono Roby</button></div>'+'<ol class="santa-guide"><li><b>Fate una buona azione.</b> Poi raccontatela a un grande: la segner\xE0 lui o lei.</li><li><b>Con 3 buone azioni</b> potete scrivermi e imbucare la vostra letterina.</li><li><b>Con 5 buone azioni</b> arriva il primo pacco. Poi ne arriva uno per ogni nuova gentilezza, fino alla decima.</li><li><b>Il 25 dicembre</b> potete togliere il nastro e scartare i regali!</li></ol><details class="settings"><summary>Le 10 buone azioni</summary><ol class="actions-list">'+Xe.actions.map(t=>"<li>"+Nr(t)+"</li>").join("")+'</ol></details><div class="sign"><span class="script">Con affetto, Babbo Natale</span><span class="stamp" aria-hidden="true">\u274B</span></div>';Li(),Ii("intro","Una lettera da Babbo Natale",e);for(let[t,i]of[["#beginV","Viola"],["#beginR","Roby"]])ln(t,()=>{Xe.seen=!0,Xe.who=i,ni(),Li(),Bn.close(),Oo(1)})}var Bo=null;function er(n,e="letter"){if(Ur||Bo||Bn.open)return;Ur=!0,Qs();let t=Ze("#delivery"),i=Ze("#stage"),s=Ze("#read-envelope");wi("sportello");let r=()=>new Promise(o=>{let a=matchMedia("(prefers-reduced-motion: reduce)").matches;t.classList.remove("flying","waiting","gift"),t.offsetWidth,t.classList.toggle("gift",e==="gift"),i.classList.add("arrival"),document.body.classList.add("flap-opening"),setTimeout(()=>{document.body.classList.add("flap-open"),wi("busta")},a?68:415),t.classList.add("flying"),setTimeout(()=>{t.classList.remove("flying"),t.classList.add("waiting"),i.classList.remove("arrival"),o()},a?272:1480)});(ei?.invite(e,()=>wi("busta"))??r()).then(()=>{Ur=!1,Bo=n,Fo=e==="gift"&&Pi()>0?"package":"envelope";let o=e==="gift"?"Guarda i pacchi":e==="guide"?"Apri la lettera di Babbo Natale":"Apri la busta";s.setAttribute("aria-label",o),s.querySelector("span").textContent=o,s.hidden=!1,Qs()}).catch(()=>{Ur=!1,Qs()})}function wp(n){let e=Bo,t=Ze("#read-envelope").getBoundingClientRect(),i=ei?.deliveryAnchor();if(Bo=null,Fo=null,Qs(),Ze("#read-envelope").hidden=!0,Ze("#delivery").classList.remove("waiting","flying","gift"),ei?.read(),n&&e){wi("lettera");let s=(i?.[0]??t.left+t.width*.5)-window.innerWidth*.5,r=(i?.[1]??t.top+t.height*.5)-window.innerHeight*.5;Bn.style.setProperty("--letter-dx",s+"px"),Bn.style.setProperty("--letter-dy",r+"px"),e()}else ei?.close(),document.body.classList.remove("flap-open","flap-opening")}ln("#read-envelope",()=>wp(!0));document.addEventListener("keydown",n=>{n.key==="Escape"&&Bo&&wp(!1)});ln("#start",()=>er(Tp,"guide"));for(let n of Ci)ln("#"+n,()=>{Xe.who=n,Xe.seen=!0,ni(),Li(),Oo()});var ru=n=>()=>{if(!Xe.seen){di("Scegli Viola o Roby sul pannello.");return}n()},Ap=n=>Xe.previousActionCredit?.[n]?'<p class="adult-note">Nel totale ci sono anche '+Xe.previousActionCredit[n]+" azioni della lista precedente.</p>":"";function ou(){let n=Xe.who;Ii("actions","Le buone azioni di "+n,'<p class="status">'+ti()+" su 10 confermate.</p>"+Ap(n)+'<p class="santa-whisper"><b>Babbo Natale:</b> scegli una gentilezza dalla lista. Quando l\u2019hai fatta, raccontala a un grande: la segner\xE0 lui o lei.</p><ul class="actions-list">'+Xe.actions.map((e,t)=>"<li>"+(Ri().done.includes(Xe.actionIds[t])?"\u2605":"\u2606")+" &nbsp; "+Nr(e)+"</li>").join("")+"</ul>")}ln("#actions",ru(()=>er(ou)));function au(){let n=Xe.who,e=Ri();if(ti()<3&&!e.sent){Ii("locked","La cassetta \xE8 ancora chiusa","<p>Fai brillare <b>3 buone azioni</b> per poter imbucare la tua letterina. Ne hai "+ti()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),ln("#todolist",ou);return}if(e.sent){Ii("letter","\xC8 partita per il Polo Nord",'<p class="status">\u2726 &nbsp; Lettera di '+n+' imbucata.</p><p style="white-space:pre-wrap">'+Nr(e.letter)+'</p><p class="script">Con affetto, '+n+'</p><p class="adult-note">La letterina resta qui nel gioco, non viene inviata online.</p>');return}Ii("letter","Caro Babbo Natale\u2026",'<form id="compose"><label for="message">Che cosa vorresti trovare sotto l\u2019albero, '+n+'?</label><textarea id="message" maxlength="1600" required placeholder="Quest\u2019anno per Natale mi piacerebbe\u2026">'+Nr(e.letter)+'</textarea><p class="script">Con affetto, '+n+'</p><button class="cta" type="submit">\u2709 &nbsp; Imbuca la letterina</button></form>'),Ze("#message").addEventListener("input",t=>{e.letter=t.target.value,ni()}),Ze("#compose").onsubmit=t=>{t.preventDefault();let i=Ze("#message").value.trim();if(!i){Ze("#message").focus();return}if(ti(n)<3){au();return}e.letter=i,e.sent=!0,ni(),Bn.close(),ei?.send(),wi("busta"),di("La letterina di "+n+" \xE8 stata imbucata!"),Li()}}ln("#letter",ru(()=>er(au)));function sc(){let n=Xe.who,e=Pi();Ii("presents","I pacchi di "+n,e?"<p>"+(ic()?"\xC8 Natale! Puoi togliere il nastro e strappare la carta di ciascun pacco.":"La cassetta li custodisce fino al 25 dicembre. Niente sbirciatine!")+'</p><div class="presents">'+Array.from({length:e},(t,i)=>'<button class="giftcard" data-pack="'+(i+1)+'"><span class="tinygift" aria-hidden="true">\u2726</span><strong>Pacco '+(i+1)+"</strong><small>"+(Ri().gifts[i+1]?.opened?"Scartato":ic()?"Da scartare":"Sigillato \xB7 25 dic")+"</small></button>").join("")+"</div>":"<p>Il primo pacco arriva alla <b>quinta buona azione</b>. Per ora ne hai "+ti()+'.</p><button id="todolist" class="cta">Vedi le buone azioni</button>'),e?nu.querySelectorAll("[data-pack]").forEach(t=>t.onclick=()=>Mx(n,+t.dataset.pack)):ln("#todolist",ou)}ln("#gifts",ru(()=>er(sc,"gift")));ln("#mailbox",()=>{!Xe.guideRead||!Xe.seen?er(Tp,"guide"):Pi()>0?er(sc,"gift"):er(au)});var _x;function Ep(){return _x??=new Promise((n,e)=>{let t=indexedDB.open(Di?"posta-della-vigilia-foto-prova-v2":"posta-della-vigilia-foto",1);t.onupgradeneeded=()=>t.result.createObjectStore("photos"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function tc(n,e,t){let i=await Ep();return new Promise((s,r)=>{let o=i.transaction("photos",n==="get"?"readonly":"readwrite"),a=o.objectStore("photos"),l=n==="get"?a.get(e):n==="put"?a.put(t,e):a.delete(e);o.oncomplete=()=>s(l.result),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}function Mx(n,e){if(e<1||e>Pi(n)||!ic()){Ii("xmas","Solo il 25 dicembre",'<p>Questo pacco non si pu\xF2 ancora scartare. Torna il giorno di Natale!</p><button id="back-presents" class="cta">Torna ai pacchi</button>'),ln("#back-presents",sc);return}let t=Ri(n).gifts[e]??={ribbon:!1,pieces:[],opened:!1};Ii("gift","Pacco "+e+" per "+n,'<div class="packing-counter"><div id="packing-wrap"></div></div><p class="center" id="gift-status" aria-live="polite"></p><div class="form-row"><button id="step-gift" class="cta"></button><button id="back-presents" class="quiet">Torna ai pacchi</button></div>');let i=En,s=Ze("#step-gift"),r=Ze("#gift-status"),o=pp({host:Ze("#packing-wrap"),gift:t,pack:e,onChange(c,h,u){s.hidden=h,s.textContent=u?"Strappa un lembo":"Sf\xECla il nastro",r.textContent=h?"Buon Natale, "+n+"!":u?"Babbo Natale: prendi un lembo di carta e tira. "+c+"% scartato.":"Babbo Natale: tira il nastro in diagonale.",ni(),h&&Li()},onSound:wi,onOpen(){ei?.ping(),Oo(2)}});s.onclick=()=>o.step(),ln("#back-presents",sc);let a=Ze("#reveal");async function l(){a.textContent="\u2726";try{let c=await tc("get",n+"-"+e);if(i!==En||!a.isConnected)return;if(c){let h=new Image,u=URL.createObjectURL(c);h.alt="Il regalo di "+n,h.onload=()=>URL.revokeObjectURL(u),h.onerror=()=>URL.revokeObjectURL(u),h.src=u,a.replaceChildren(h)}else if(Di){let h=new Image;h.alt="Il trenino di Natale, regalo dimostrativo",h.src="trenino.svg",a.replaceChildren(h)}else a.textContent="Una sorpresa ti aspetta!"}catch{a.textContent="Una sorpresa ti aspetta!"}}l()}async function yp(n,e){let t=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e+"|"+n));return Array.from(new Uint8Array(t),i=>i.toString(16).padStart(2,"0")).join("")}function bx(){Ei=!1;let n=!Xe.pin;Ii("adult",n?"Scegli il PIN dei grandi":"Entra nell\u2019area adulti","<p>"+(n?"Imposta un PIN di 4\u20138 cifre per separare i comandi dei grandi dal gioco.":"Inserisci il PIN per confermare le buone azioni e preparare i doni.")+'</p><form id="auth"><label for="pin">PIN</label><input id="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required autocomplete="off"><button type="submit" class="cta">'+(n?"Imposta PIN":"Entra")+'</button><p id="pin-msg" role="status"></p></form><p class="adult-note">Le lettere, le immagini e i progressi restano in questo browser. Usa lo stesso dispositivo e browser quando giocate. Il PIN evita modifiche accidentali, non \xE8 un account separato.</p>'),Ze("#auth").onsubmit=async e=>{e.preventDefault();let t=En,i=Ze("#pin").value,s=Ze("#pin-msg");try{if(n){let r=crypto.randomUUID(),o=await yp(i,r);if(t!==En)return;if(Xe.pin={salt:r,hash:o},!ni()){Xe.pin=null,s.textContent="Salvataggio non disponibile.";return}}else if(await yp(i,Xe.pin.salt)!==Xe.pin.hash){t===En&&(s.textContent="PIN non corretto.");return}if(t!==En)return;Ei=!0,rc(Xe.who)}catch{t===En&&(s.textContent="Non riesco a salvare il PIN in questo browser.")}}}ln("#adult",()=>{Di?(Ei=!0,rc(Xe.who)):bx()});function rc(n){if(!Ei)return;let e=Ri(n),t=js-4,i=Pi(n),s=Xe.actions.map((h,u)=>({label:h,i:u})).filter(({i:h})=>Ci.every(u=>!Ri(u).done.includes(Xe.actionIds[h]))),r=s.length&&Dr()?'<form id="extra"><label for="action-slot">Scegli una gentilezza non ancora confermata</label><select id="action-slot">'+s.map(({label:h,i:u})=>'<option value="'+u+'">'+(u+1)+". "+Nr(h)+"</option>").join("")+'</select><label for="new-action">Testo della buona azione (vale per entrambi)</label><input id="new-action" maxlength="100" required><button type="submit" class="quiet">Salva modifica</button></form>':'<p class="adult-note">La lista contiene sempre 10 azioni. Le azioni gi\xE0 confermate non si modificano.</p>';Ii("adult","Il registro di "+n,'<div class="form-row">'+Ci.map(h=>'<button class="'+(h===n?"cta":"quiet")+'" data-admin="'+h+'">'+h+"</button>").join("")+'</div><p class="status" id="parent-stats">'+ti(n)+" azioni confermate \xB7 "+i+" pacchi conquistati</p>"+Ap(n)+(Dr()?"":"<p>La raccolta delle buone azioni \xE8 terminata a Natale.</p>")+'<ul class="actions-list" id="checklist">'+Xe.actions.map((h,u)=>'<li><label><input type="checkbox" data-index="'+u+'" '+(e.done.includes(Xe.actionIds[u])?"checked ":"")+(Dr()?"":"disabled")+">"+Nr(h)+"</label></li>").join("")+'</ul><details class="settings"><summary>Personalizza i doni</summary><p class="adult-note">Carica o sostituisci una foto anche prima che il pacco sia conquistato. Comparir\xE0 solo una volta scartato a Natale.</p><label for="gift-id">Pacco per '+n+'</label><select id="gift-id">'+Array.from({length:t},(h,u)=>'<option value="'+(u+1)+'">Pacco '+(u+1)+" \xB7 "+(u+5)+" azioni</option>").join("")+'</select><label class="upload" for="upload">Immagine del regalo</label><input id="upload" type="file" accept="image/*"><button id="remove-photo" class="quiet">Rimuovi foto</button><p id="upload-msg" role="status"></p></details><details class="settings"><summary>Personalizza le buone azioni</summary>'+r+'</details><p class="adult-note">Progressi e foto sono salvati solo su questo browser. Nessun contenuto viene spedito al Polo Nord o pubblicato.</p>');let o=En;nu.querySelectorAll("[data-admin]").forEach(h=>h.onclick=()=>rc(h.dataset.admin)),Ze("#checklist").onchange=h=>{if(!Ei||!Dr()||h.target.dataset.index===void 0)return;let u=Xe.actionIds[+h.target.dataset.index];if(u===void 0)return;let m=Pi(n),f=e.done.includes(u);h.target.checked&&!f&&e.done.push(u),!h.target.checked&&f&&(e.done=e.done.filter(v=>v!==u));let g=Pi(n);g>m&&(ei?.ping(),Oo(1),di(n+" ha conquistato il pacco "+g+"!")),ti(n)===3&&h.target.checked&&!f&&di(n+" pu\xF2 imbucare la sua letterina."),ni(),Li(),Ze("#parent-stats").textContent=ti(n)+" azioni confermate \xB7 "+g+" pacchi conquistati"};let a=()=>n+"-"+Ze("#gift-id").value;async function l(){let h=a();try{let u=await tc("get",h);o===En&&h===a()&&(Ze("#upload-msg").textContent=u?"Foto presente.":"Nessuna foto ancora caricata.")}catch{o===En&&(Ze("#upload-msg").textContent="Foto non accessibili su questo browser.")}}Ze("#gift-id").onchange=l,l(),Ze("#upload").onchange=async h=>{let u=h.target.files[0];if(!u||!Ei)return;let m=a();try{if(u.size>28e6)throw Error("size");let f=await Sx(u);await tc("put",m,f),o===En&&(m===a()&&(Ze("#upload-msg").textContent="Foto salvata per il pacco "+m.split("-").at(-1)+"."),h.target.value="")}catch{o===En&&(Ze("#upload-msg").textContent="Non riesco a leggere questa immagine. Prova con un JPG o PNG sotto 28 MB.")}},ln("#remove-photo",async()=>{if(!Ei)return;let h=a();try{await tc("delete",h),o===En&&l()}catch{o===En&&(Ze("#upload-msg").textContent="Non sono riuscito a rimuovere la foto.")}});let c=Ze("#extra");if(c){let h=Ze("#action-slot"),u=Ze("#new-action"),m=()=>{u.value=Xe.actions[+h.value]??""};h.onchange=m,m(),c.onsubmit=f=>{if(f.preventDefault(),!Ei||!Dr())return;let g=+h.value,v=Xe.actionIds[g],p=u.value.trim();!p||v===void 0||Ci.some(d=>Ri(d).done.includes(v))||(Xe.actions[g]=p,ni(),rc(n),di("Buona azione aggiornata."))}}}async function Sx(n){let e=URL.createObjectURL(n);try{let t=new Image;t.src=e,await t.decode();let i=720/Math.max(t.naturalWidth,t.naturalHeight),s=Math.min(1,i),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t.naturalWidth*s)),r.height=Math.max(1,Math.round(t.naturalHeight*s));let o=r.getContext("2d");return o.fillStyle="#ffefd5",o.fillRect(0,0,r.width,r.height),o.drawImage(t,0,0,r.width,r.height),await new Promise((a,l)=>r.toBlob(c=>c?a(c):l(Error("image")),"image/jpeg",.87))}finally{URL.revokeObjectURL(e)}}function Tx(){fetch("layout-bottega.json?v=24").then(n=>n.ok?n.json():Promise.reject()).then(n=>{function e(){let t=window.innerWidth,i=window.innerHeight,s=n[t<760||t/i<.92?"-mobile":"desktop"];if(!s?.board)return;let r=s.w,o=s.h,a=m=>m.map(([f,g])=>[f*t/r,g*i/o]);function l(m,f,g,v){if(!f)return;let[[p,d],[M,x],[y,B],[E,F]]=a(f),I=M-y,b=E-y,_=p-M+y-E,R=x-B,X=F-B,O=d-x+B-F,G=I*X-b*R;if(!G)return;let K=(_*X-b*O)/G,$=(I*O-_*R)/G;Ze(m).style.transform="matrix3d("+[(M-p+K*M)/g,(x-d+K*x)/g,0,K/g,(E-p+$*E)/v,(F-d+$*F)/v,0,$/v,0,0,1,0,p,d,0,1].join(",")+")"}l("#boardFace",s.board,440,290);let c=Ze("#santa-cue"),h=(m,f,g)=>{!c||c.dataset.anchor!==m||(c.style.setProperty("--pin-x",Math.max(91,Math.min(t-91,f))+"px"),c.style.setProperty("--pin-y",Math.max(90,Math.min(i-85,g))+"px"),c.dataset.visible="true")};function u(){let m=document.body.classList.contains("flap-open"),f=s[m?"flapOpen":"flapShape"];if(!f?.length)return;let g=a(f),v=g.map(I=>I[0]),p=g.map(I=>I[1]),d=Math.min(...v),M=Math.max(...v),x=Math.min(...p),y=Math.max(...p),B=Ze("#mailbox");Object.assign(B.style,{left:d+"px",top:x+"px",width:M-d+"px",height:y-x+"px",transform:"none",clipPath:"polygon("+g.map(I=>[I[0]-d,I[1]-x].map(b=>b.toFixed(2)+"px").join(" ")).join(",")+")"});let E=(d+M)*.5,F=(x+y)*.5;Ze("#read-envelope").style.left=E+"px",Ze("#read-envelope").style.top=F+"px",Ze("#delivery").style.left=E+"px",Ze("#delivery").style.top=F+"px",h("mailbox",E,F),h("delivery",E,F),c?.dataset.anchor==="register"&&(c.dataset.visible="false")}document.body.classList.add("aligned-flat"),document.body.classList.toggle("fallback-portrait",s===n["-mobile"]),u(),window.flatFlap&&window.flatFlap.disconnect(),window.flatFlap=new MutationObserver(u),window.flatFlap.observe(document.body,{attributes:!0,attributeFilter:["class"]}),c&&window.flatFlap.observe(c,{attributes:!0,attributeFilter:["data-anchor"]})}e(),window.addEventListener("resize",e,{passive:!0})}).catch(()=>{})}oc&&document.body.classList.add("boutique-mode");try{ei=dp(Ze("#canvas"),{cinema:mx,boutique:oc,sleighTour:gx,asset:n=>/^bottega\/(vetrina|fianco)-(sinistra|destra|sinistro|destro)\.webp$/.test(n)?n+"?v=26":n}),window.sceneStats=()=>ei.stats(),document.body.classList.add("physical-ui"),document.documentElement.classList.add("scene-viewport")}catch{document.body.classList.add("no-webgl"),Tx()}Di&&(Ze("#demo-bar").hidden=!1,Ze("#demo-link").hidden=!0,Ze("#demo-day").textContent=Ai?"Torna prima di Natale":"Simula il 25 dicembre",Ze("#demo-day").setAttribute("aria-pressed",String(Ai)),ln("#demo-action",()=>{if(!Xe.seen){di("Leggi la lettera e scegli Viola o Roby.");return}let n=Ri(),e=Xe.actionIds.findIndex(i=>!n.done.includes(i));if(e<0){di("Tutte le azioni di prova sono gi\xE0 confermate.");return}n.done.push(Xe.actionIds[e]),ni(),Li();let t=ti();di(t===3?"Si \xE8 sbloccata la letterina!":t>=5?"\xC8 arrivato il pacco "+Pi()+"!":"Buona azione confermata: "+t),t>=5&&(ei?.ping(),Oo(1))}),ln("#demo-day",()=>{Ai=!Ai,ni(),Ze("#demo-day").textContent=Ai?"Torna prima di Natale":"Simula il 25 dicembre",Ze("#demo-day").setAttribute("aria-pressed",String(Ai)),di(Ai?"Nella prova \xE8 il 25 dicembre.":"Nella prova non \xE8 ancora Natale."),Li()}),ln("#demo-reset",async()=>{if(!Ur){try{let n=await Ep();await new Promise((e,t)=>{let i=n.transaction("photos","readwrite");i.objectStore("photos").clear(),i.oncomplete=e,i.onerror=t})}catch{}su.removeItem(iu),location.reload()}}));Li();nc||di("La memoria di questo browser non \xE8 disponibile.");})();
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
