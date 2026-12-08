(()=>{var Pu=1,Vl=2,Nn=3,Tn=0,Wt=1,It=2;var Mi=100;var qo=204,Yo=205;var Iu=0,rp=1,sp=2,ri=0,ap=1,op=2,lp=3,Wl=4,cp=5,hp=6,Xc="attached",up="detached",Nu=300,cr=301,hr=302,Zo=303,Ko=304,ja=306,On=1e3,gn=1001,es=1002,Rt=1003,da=1004;var Yr=1005;var Bt=1006,Xl=1007;var zn=1008;var Si=1009;var jl=1012,Du=1013,ni=1014,Un=1015,ts=1016,Uu=1017,Ou=1018,Ti=1020;var yn=1023;var wi=1026,ur=1027;var zu=1029;var Bu=1031,Fu=1033,lo=33776,co=33777,ho=33778,uo=33779,jc=35840,qc=35841,Yc=35842,Zc=35843,ku=36196,Kc=37492,Jc=37496,$c=37808,Qc=37809,eh=37810,th=37811,nh=37812,ih=37813,rh=37814,sh=37815,ah=37816,oh=37817,lh=37818,ch=37819,hh=37820,uh=37821,po=36492,dh=36494,ph=36495;var fh=36284,mh=36285,gh=36286;var dr=2300,Ai=2301,fo=2302,yh=2400,xh=2401,vh=2402;var Gu=0,qa=1,Ms=2,Hu=3e3,Ei=3001;var Mn="",qe="srgb",bt="srgb-linear",ql="display-p3",Ya="display-p3-linear",pa="linear",dt="srgb",fa="rec709",ma="p3";var Hi=7680;var Jo=35044,Vu=35048;var _h="300 es",$o=1035,pr=2e3,ga=2001,ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,ar=Math.PI/180,fr=180/Math.PI;function rn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Ot[255&r]+Ot[r>>8&255]+Ot[r>>16&255]+Ot[r>>24&255]+"-"+Ot[255&e]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[63&t|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[255&n]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function _t(r,e,t){return Math.max(e,Math.min(t,r))}function Qo(r,e){return(r%e+e)%e}function Zr(r,e,t){return(1-t)*r+t*e}function el(r){return(r&r-1)==0&&r!==0}function ya(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function bn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function lt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Tr={DEG2RAD:ar,RAD2DEG:fr,generateUUID:rn,clamp:_t,euclideanModulo:Qo,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Zr,damp:function(r,e,t,n){return Zr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Qo(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Mh=r);let e=Mh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*ar},radToDeg:function(r){return r*fr},isPowerOfTwo:el,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:ya,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,l=s(t/2),c=a(t/2),o=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(l*h,c*u,c*d,l*o);break;case"YZY":r.set(c*d,l*h,c*u,l*o);break;case"ZXZ":r.set(c*u,c*d,l*h,l*o);break;case"XZX":r.set(l*h,c*f,c*p,l*o);break;case"YXY":r.set(c*p,l*h,c*f,l*o);break;case"ZYZ":r.set(c*f,c*p,l*h,l*o);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:lt,denormalize:bn},ge=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class r{constructor(e,t,n,i,s,a,l,c,o){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,c,o)}set(e,t,n,i,s,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],y=i[0],m=i[3],x=i[6],g=i[1],v=i[4],E=i[7],P=i[2],M=i[5],S=i[8];return s[0]=a*y+l*g+c*P,s[3]=a*m+l*v+c*M,s[6]=a*x+l*E+c*S,s[1]=o*y+h*g+u*P,s[4]=o*m+h*v+u*M,s[7]=o*x+h*E+u*S,s[2]=d*y+p*g+f*P,s[5]=d*m+p*v+f*M,s[8]=d*x+p*E+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*s*h+n*l*c+i*s*o-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=h*a-l*o,d=l*c-h*s,p=o*s-a*c,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=u*y,e[1]=(i*o-h*n)*y,e[2]=(l*n-i*a)*y,e[3]=d*y,e[4]=(h*t-i*c)*y,e[5]=(i*s-l*t)*y,e[6]=p*y,e[7]=(n*c-o*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,l){let c=Math.cos(s),o=Math.sin(s);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-i*o,i*c,-i*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(mo.makeScale(e,t)),this}rotate(e){return this.premultiply(mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mo=new Ze;function Wu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ns(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function dp(){let r=ns("canvas");return r.style.display="block",r}var bh={};function Kr(r){r in bh||(bh[r]=!0,console.warn(r))}var Sh=new Ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Th=new Ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Is={[bt]:{transfer:pa,primaries:fa,toReference:r=>r,fromReference:r=>r},[qe]:{transfer:dt,primaries:fa,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Ya]:{transfer:pa,primaries:ma,toReference:r=>r.applyMatrix3(Th),fromReference:r=>r.applyMatrix3(Sh)},[ql]:{transfer:dt,primaries:ma,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Th),fromReference:r=>r.applyMatrix3(Sh).convertLinearToSRGB()}},pp=new Set([bt,Ya]),st={enabled:!0,_workingColorSpace:bt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!pp.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Is[e].toReference;return(0,Is[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Is[r].primaries},getTransfer:function(r){return r===Mn?pa:Is[r].transfer}};function or(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function go(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Vi,xa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=ns("canvas")),Vi.width=e.width,Vi.height=e.height;let n=Vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*or(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*or(t[n]/255)):t[n]=or(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fp=0,va=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=rn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?s.push(yo(i[a].image)):s.push(yo(i[a]))}else s=yo(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function yo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?xa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mp=0,Ct=class r extends ai{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,l=1023,c=1009,o=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=rn(),this.name="",this.source=new va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ei?qe:Mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case es:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case es:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qe?Ei:Hu}set encoding(e){Kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ei?qe:Mn}};Ct.DEFAULT_IMAGE=null,Ct.DEFAULT_MAPPING=Nu,Ct.DEFAULT_ANISOTROPY=1;var ct=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,o=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],y=c[2],m=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(f+m)<.1&&Math.abs(o+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(o+1)/2,E=(p+1)/2,P=(x+1)/2,M=(h+d)/4,S=(u+y)/4,C=(f+m)/4;return v>E&&v>P?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=M/n,s=S/n):E>P?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=M/i,s=C/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=S/s,i=C/s),this.set(n,i,s,t),this}let g=Math.sqrt((m-f)*(m-f)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(m-f)/g,this.y=(u-y)/g,this.z=(d-h)/g,this.w=Math.acos((o+p+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Kr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ei?qe:Mn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ct(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new va(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nl=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $t=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,l){let c=n[i+0],o=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],f=s[a+2],y=s[a+3];if(l===0)return e[t+0]=c,e[t+1]=o,e[t+2]=h,void(e[t+3]=u);if(l===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=y);if(u!==y||c!==d||o!==p||h!==f){let m=1-l,x=c*d+o*p+h*f+u*y,g=x>=0?1:-1,v=1-x*x;if(v>Number.EPSILON){let P=Math.sqrt(v),M=Math.atan2(P,x*g);m=Math.sin(m*M)/P,l=Math.sin(l*M)/P}let E=l*g;if(c=c*m+d*E,o=o*m+p*E,h=h*m+f*E,u=u*m+y*E,m===1-l){let P=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=P,o*=P,h*=P,u*=P}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let l=n[i],c=n[i+1],o=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=l*f+h*u+c*p-o*d,e[t+1]=c*f+h*d+o*u-l*p,e[t+2]=o*f+h*p+l*d-c*u,e[t+3]=h*f-l*u-c*d-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(i/2),u=l(s/2),d=c(n/2),p=c(i/2),f=c(s/2);switch(a){case"XYZ":this._x=d*h*u+o*p*f,this._y=o*p*u-d*h*f,this._z=o*h*f+d*p*u,this._w=o*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+o*p*f,this._y=o*p*u-d*h*f,this._z=o*h*f-d*p*u,this._w=o*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-o*p*f,this._y=o*p*u+d*h*f,this._z=o*h*f+d*p*u,this._w=o*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-o*p*f,this._y=o*p*u+d*h*f,this._z=o*h*f-d*p*u,this._w=o*h*u+d*p*f;break;case"YZX":this._x=d*h*u+o*p*f,this._y=o*p*u+d*h*f,this._z=o*h*f-d*p*u,this._w=o*h*u-d*p*f;break;case"XZY":this._x=d*h*u-o*p*f,this._y=o*p*u-d*h*f,this._z=o*h*f+d*p*u,this._w=o*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-o)*p,this._z=(a-i)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+o)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(s-o)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(a-i)/p,this._x=(s+o)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+i*o-s*c,this._y=i*h+a*c+s*l-n*o,this._z=s*h+a*o+n*c-i*l,this._w=a*h-n*l-i*c-s*o,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,l=a*e._w+n*e._x+i*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-l*l;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let o=Math.sqrt(c),h=Math.atan2(o,l),u=Math.sin((1-t)*h)/o,d=Math.sin(t*h)/o;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*i-l*n),h=2*(l*t-s*i),u=2*(s*n-a*t);return this.x=t+c*o+a*u-l*h,this.y=n+c*h+l*o-s*u,this.z=i+c*u+s*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=i*c-s*l,this.y=s*a-n*c,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xo.copy(this).projectOnVector(e),this.sub(xo)}reflect(e){return this.sub(xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xo=new F,wh=new $t,Lt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(s,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ns.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(e.matrixWorld),this.union(Ns)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Ds.subVectors(this.max,kr),Wi.subVectors(e.a,kr),Xi.subVectors(e.b,kr),ji.subVectors(e.c,kr),Zn.subVectors(Xi,Wi),Kn.subVectors(ji,Xi),gi.subVectors(Wi,ji);let t=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-gi.z,gi.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,gi.z,0,-gi.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-gi.y,gi.x,0];return!!vo(t,Wi,Xi,ji,Ds)&&(t=[1,0,0,0,1,0,0,0,1],!!vo(t,Wi,Xi,ji,Ds)&&(Us.crossVectors(Zn,Kn),t=[Us.x,Us.y,Us.z],vo(t,Wi,Xi,ji,Ds)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(pn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},An=[new F,new F,new F,new F,new F,new F,new F,new F],pn=new F,Ns=new Lt,Wi=new F,Xi=new F,ji=new F,Zn=new F,Kn=new F,gi=new F,kr=new F,Ds=new F,Us=new F,yi=new F;function vo(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){yi.fromArray(r,s);let l=i.x*Math.abs(yi.x)+i.y*Math.abs(yi.y)+i.z*Math.abs(yi.z),c=e.dot(yi),o=t.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var gp=new Lt,Gr=new F,_o=new F,Xt=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Gr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(_o)),this.expandByPoint(Gr.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rn=new F,Mo=new F,Os=new F,Jn=new F,bo=new F,zs=new F,So=new F,Ri=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Mo.copy(e).add(t).multiplyScalar(.5),Os.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(Mo);let s=.5*e.distanceTo(t),a=-this.direction.dot(Os),l=Jn.dot(this.direction),c=-Jn.dot(Os),o=Jn.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*c-l,d=a*l-c,f=s*h,u>=0)if(d>=-f)if(d<=f){let y=1/h;u*=y,d*=y,p=u*(u+a*d+2*l)+d*(a*u+d+2*c)+o}else d=s,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+o;else d=-s,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+o;else d<=-f?(u=Math.max(0,-(-a*s+l)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+o):d<=f?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+o):(u=Math.max(0,-(a*s+l)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+o);else d=a>0?-s:s,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Mo).addScaledVector(Os,d),p}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);let n=Rn.dot(this.direction),i=Rn.dot(Rn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return o>=0?(n=(e.min.x-d.x)*o,i=(e.max.x-d.x)*o):(n=(e.max.x-d.x)*o,i=(e.min.x-d.x)*o),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(l=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||l>i?null:((l>n||n!=n)&&(n=l),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,i,s){bo.subVectors(t,e),zs.subVectors(n,e),So.crossVectors(bo,zs);let a,l=this.direction.dot(So);if(l>0){if(i)return null;a=1}else{if(!(l<0))return null;a=-1,l=-l}Jn.subVectors(this.origin,e);let c=a*this.direction.dot(zs.crossVectors(Jn,zs));if(c<0)return null;let o=a*this.direction.dot(bo.cross(Jn));if(o<0||c+o>l)return null;let h=-a*Jn.dot(So);return h<0?null:this.at(h/l,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class r{constructor(e,t,n,i,s,a,l,c,o,h,u,d,p,f,y,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,c,o,h,u,d,p,f,y,m)}set(e,t,n,i,s,a,l,c,o,h,u,d,p,f,y,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=l,x[13]=c,x[2]=o,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=f,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/qi.setFromMatrixColumn(e,0).length(),s=1/qi.setFromMatrixColumn(e,1).length(),a=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(i),o=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=l*h,y=l*u;t[0]=c*h,t[4]=-c*u,t[8]=o,t[1]=p+f*o,t[5]=d-y*o,t[9]=-l*c,t[2]=y-d*o,t[6]=f+p*o,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,f=o*h,y=o*u;t[0]=d+y*l,t[4]=f*l-p,t[8]=a*o,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=p*l-f,t[6]=y+d*l,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,f=o*h,y=o*u;t[0]=d-y*l,t[4]=-a*u,t[8]=f+p*l,t[1]=p+f*l,t[5]=a*h,t[9]=y-d*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=l*h,y=l*u;t[0]=c*h,t[4]=f*o-p,t[8]=d*o+y,t[1]=c*u,t[5]=y*o+d,t[9]=p*o-f,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*o,f=l*c,y=l*o;t[0]=c*h,t[4]=y-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=p*u+f,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*c,p=a*o,f=l*c,y=l*o;t[0]=c*h,t[4]=-u,t[8]=o*h,t[1]=d*u+y,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=l*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,xp)}lookAt(e,t,n){let i=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),$n.crossVectors(n,Kt),$n.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),$n.crossVectors(n,Kt)),$n.normalize(),Bs.crossVectors(Kt,$n),i[0]=$n.x,i[4]=Bs.x,i[8]=Kt.x,i[1]=$n.y,i[5]=Bs.y,i[9]=Kt.y,i[2]=$n.z,i[6]=Bs.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],y=n[6],m=n[10],x=n[14],g=n[3],v=n[7],E=n[11],P=n[15],M=i[0],S=i[4],C=i[8],L=i[12],O=i[1],R=i[5],_=i[9],N=i[13],D=i[2],J=i[6],te=i[10],X=i[14],k=i[3],G=i[7],z=i[11],K=i[15];return s[0]=a*M+l*O+c*D+o*k,s[4]=a*S+l*R+c*J+o*G,s[8]=a*C+l*_+c*te+o*z,s[12]=a*L+l*N+c*X+o*K,s[1]=h*M+u*O+d*D+p*k,s[5]=h*S+u*R+d*J+p*G,s[9]=h*C+u*_+d*te+p*z,s[13]=h*L+u*N+d*X+p*K,s[2]=f*M+y*O+m*D+x*k,s[6]=f*S+y*R+m*J+x*G,s[10]=f*C+y*_+m*te+x*z,s[14]=f*L+y*N+m*X+x*K,s[3]=g*M+v*O+E*D+P*k,s[7]=g*S+v*R+E*J+P*G,s[11]=g*C+v*_+E*te+P*z,s[15]=g*L+v*N+E*X+P*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-i*o*u-s*l*d+n*o*d+i*l*p-n*c*p)+e[7]*(+t*c*p-t*o*d+s*a*d-i*a*p+i*o*h-s*c*h)+e[11]*(+t*o*u-t*l*p-s*a*u+n*a*p+s*l*h-n*o*h)+e[15]*(-i*l*h-t*c*u+t*l*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],y=e[13],m=e[14],x=e[15],g=u*m*o-y*d*o+y*c*p-l*m*p-u*c*x+l*d*x,v=f*d*o-h*m*o-f*c*p+a*m*p+h*c*x-a*d*x,E=h*y*o-f*u*o+f*l*p-a*y*p-h*l*x+a*u*x,P=f*u*c-h*y*c-f*l*d+a*y*d+h*l*m-a*u*m,M=t*g+n*v+i*E+s*P;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=g*S,e[1]=(y*d*s-u*m*s-y*i*p+n*m*p+u*i*x-n*d*x)*S,e[2]=(l*m*s-y*c*s+y*i*o-n*m*o-l*i*x+n*c*x)*S,e[3]=(u*c*s-l*d*s-u*i*o+n*d*o+l*i*p-n*c*p)*S,e[4]=v*S,e[5]=(h*m*s-f*d*s+f*i*p-t*m*p-h*i*x+t*d*x)*S,e[6]=(f*c*s-a*m*s-f*i*o+t*m*o+a*i*x-t*c*x)*S,e[7]=(a*d*s-h*c*s+h*i*o-t*d*o-a*i*p+t*c*p)*S,e[8]=E*S,e[9]=(f*u*s-h*y*s-f*n*p+t*y*p+h*n*x-t*u*x)*S,e[10]=(a*y*s-f*l*s+f*n*o-t*y*o-a*n*x+t*l*x)*S,e[11]=(h*l*s-a*u*s-h*n*o+t*u*o+a*n*p-t*l*p)*S,e[12]=P*S,e[13]=(h*y*i-f*u*i+f*n*d-t*y*d-h*n*m+t*u*m)*S,e[14]=(f*l*i-a*y*i-f*n*c+t*y*c+a*n*m-t*l*m)*S,e[15]=(a*u*i-h*l*i+h*n*c-t*u*c-a*n*d+t*l*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,l=e.y,c=e.z,o=s*a,h=s*l;return this.set(o*a+n,o*l-i*c,o*c+i*l,0,o*l+i*c,h*l+n,h*c-i*a,0,o*c-i*l,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,o=s+s,h=a+a,u=l+l,d=s*o,p=s*h,f=s*u,y=a*h,m=a*u,x=l*u,g=c*o,v=c*h,E=c*u,P=n.x,M=n.y,S=n.z;return i[0]=(1-(y+x))*P,i[1]=(p+E)*P,i[2]=(f-v)*P,i[3]=0,i[4]=(p-E)*M,i[5]=(1-(d+x))*M,i[6]=(m+g)*M,i[7]=0,i[8]=(f+v)*S,i[9]=(m-g)*S,i[10]=(1-(d+y))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=qi.set(i[0],i[1],i[2]).length(),a=qi.set(i[4],i[5],i[6]).length(),l=qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],fn.copy(this);let c=1/s,o=1/a,h=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=o,fn.elements[5]*=o,fn.elements[6]*=o,fn.elements[8]*=h,fn.elements[9]*=h,fn.elements[10]*=h,t.setFromRotationMatrix(fn),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,a,l=2e3){let c=this.elements,o=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(l===pr)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(l!==ga)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);p=-a/(a-s),f=-a*s/(a-s)}return c[0]=o,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,l=2e3){let c=this.elements,o=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*o,p=(n+i)*h,f,y;if(l===pr)f=(a+s)*u,y=-2*u;else{if(l!==ga)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);f=s*u,y=-1*u}return c[0]=2*o,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qi=new F,fn=new Fe,yp=new F(0,0,0),xp=new F(1,1,1),$n=new F,Bs=new F,Kt=new F,Eh=new Fe,Ah=new $t,Ma=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],l=i[8],c=i[1],o=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ma.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},vp=0,Rh=new F,Yi=new $t,Cn=new Fe,Fs=new F,Hr=new F,_p=new F,Mp=new $t,Ch=new F(1,0,0),Lh=new F(0,1,0),Ph=new F(0,0,1),bp={type:"added"},Sp={type:"removed"},gt=class r extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new F,t=new Ma,n=new $t,i=new F(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ze}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fs.copy(e):Fs.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Hr,Fs,this.up):Cn.lookAt(Fs,Hr,this.up),this.quaternion.setFromRotationMatrix(Cn),i&&(Cn.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(bp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,_p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let l=i[s];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(s(e.materials,this.material[c]));i.material=l}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];i.animations.push(s(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};gt.DEFAULT_UP=new F(0,1,0),gt.DEFAULT_MATRIX_AUTO_UPDATE=!0,gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new F,Ln=new F,To=new F,Pn=new F,Zi=new F,Ki=new F,Ih=new F,wo=new F,Eo=new F,Ao=new F,ks=!1,bi=class r{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mn.subVectors(e,t),i.cross(mn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){mn.subVectors(i,t),Ln.subVectors(n,t),To.subVectors(e,t);let a=mn.dot(mn),l=mn.dot(Ln),c=mn.dot(To),o=Ln.dot(Ln),h=Ln.dot(To),u=a*o-l*l;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(o*c-l*h)*d,f=(a*h-l*c)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Pn)!==null&&Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getUV(e,t,n,i,s,a,l,c){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),this.getInterpolation(e,t,n,i,s,a,l,c)}static getInterpolation(e,t,n,i,s,a,l,c){return this.getBarycoord(e,t,n,i,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Pn.x),c.addScaledVector(a,Pn.y),c.addScaledVector(l,Pn.z),c)}static isFrontFacing(e,t,n,i){return mn.subVectors(n,t),Ln.subVectors(e,t),mn.cross(Ln).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),.5*mn.cross(Ln).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,l;Zi.subVectors(i,n),Ki.subVectors(s,n),wo.subVectors(e,n);let c=Zi.dot(wo),o=Ki.dot(wo);if(c<=0&&o<=0)return t.copy(n);Eo.subVectors(e,i);let h=Zi.dot(Eo),u=Ki.dot(Eo);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*o;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Zi,a);Ao.subVectors(e,s);let p=Zi.dot(Ao),f=Ki.dot(Ao);if(f>=0&&p<=f)return t.copy(s);let y=p*o-c*f;if(y<=0&&o>=0&&f<=0)return l=o/(o-f),t.copy(n).addScaledVector(Ki,l);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Ih.subVectors(s,i),l=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(Ih,l);let x=1/(m+y+d);return a=y*x,l=d*x,t.copy(n).addScaledVector(Zi,a).addScaledVector(Ki,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Ro(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Qo(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ro(a,s,e+1/3),this.g=Ro(a,s,e),this.b=Ro(a,s,e-1/3)}return st.toWorkingColorSpace(this,i),this}setStyle(e,t=qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qe){let n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qe){return st.fromWorkingColorSpace(zt.copy(this),e),65536*Math.round(_t(255*zt.r,0,255))+256*Math.round(_t(255*zt.g,0,255))+Math.round(_t(255*zt.b,0,255))}getHexString(e=qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(zt.copy(this),t);let n=zt.r,i=zt.g,s=zt.b,a=Math.max(n,i,s),l=Math.min(n,i,s),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=qe){st.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,i=zt.b;return e!==qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Gs);let n=Zr(Qn.h,Gs.h,t),i=Zr(Qn.s,Gs.s,t),s=Zr(Qn.l,Gs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Oe;Oe.NAMES=Xu;var Tp=0,Qt=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=rn(),this.name="",this.type="Material",this.blending=1,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let l in s){let c=s[l];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ng=wp();function wp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):o<-14?(n[c]=1024>>-o-14,n[256|c]=1024>>-o-14|32768,i[c]=-o-1,i[256|c]=-o-1):o<=15?(n[c]=o+15<<10,n[256|c]=o+15<<10|32768,i[c]=13,i[256|c]=13):o<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,h=0;for(;(8388608&o)==0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,s[c]=o|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:l}}var xt=new F,Hs=new ge,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hs.fromBufferAttribute(this,t),Hs.applyMatrix3(e),this.setXY(t,Hs.x,Hs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jo&&(e.usage=this.usage),e}};var ba=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Ep=0,nn=new Fe,Co=new gt,Ji=new F,Jt=new Lt,Vr=new Lt,wt=new F,nt=class r extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?Sa:ba)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ue(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new F,1/0);if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];Vr.setFromBufferAttribute(l),this.morphTargetsRelative?(wt.addVectors(Jt.min,Vr.min),Jt.expandByPoint(wt),wt.addVectors(Jt.max,Vr.max),Jt.expandByPoint(wt)):(Jt.expandByPoint(Vr.min),Jt.expandByPoint(Vr.max))}Jt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)wt.fromBufferAttribute(l,o),c&&(Ji.fromBufferAttribute(e,o),wt.add(Ji)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,l=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*l),4));let c=this.getAttribute("tangent").array,o=[],h=[];for(let O=0;O<l;O++)o[O]=new F,h[O]=new F;let u=new F,d=new F,p=new F,f=new ge,y=new ge,m=new ge,x=new F,g=new F;function v(O,R,_){u.fromArray(i,3*O),d.fromArray(i,3*R),p.fromArray(i,3*_),f.fromArray(a,2*O),y.fromArray(a,2*R),m.fromArray(a,2*_),d.sub(u),p.sub(u),y.sub(f),m.sub(f);let N=1/(y.x*m.y-m.x*y.y);isFinite(N)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(N),g.copy(p).multiplyScalar(y.x).addScaledVector(d,-m.x).multiplyScalar(N),o[O].add(x),o[R].add(x),o[_].add(x),h[O].add(g),h[R].add(g),h[_].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let O=0,R=E.length;O<R;++O){let _=E[O],N=_.start;for(let D=N,J=N+_.count;D<J;D+=3)v(n[D+0],n[D+1],n[D+2])}let P=new F,M=new F,S=new F,C=new F;function L(O){S.fromArray(s,3*O),C.copy(S);let R=o[O];P.copy(R),P.sub(S.multiplyScalar(S.dot(R))).normalize(),M.crossVectors(C,R);let _=M.dot(h[O])<0?-1:1;c[4*O]=P.x,c[4*O+1]=P.y,c[4*O+2]=P.z,c[4*O+3]=_}for(let O=0,R=E.length;O<R;++O){let _=E[O],N=_.start;for(let D=N,J=N+_.count;D<J;D+=3)L(n[D+0]),L(n[D+1]),L(n[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new F,s=new F,a=new F,l=new F,c=new F,o=new F,h=new F,u=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,y),o.fromBufferAttribute(n,m),l.add(h),c.add(h),o.add(h),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,o.x,o.y,o.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,u=l.normalized,d=new o.constructor(c.length*h),p=0,f=0;for(let y=0,m=c.length;y<m;y++){p=l.isInterleavedBufferAttribute?c[y]*l.data.stride+l.offset:c[y]*h;for(let x=0;x<h;x++)d[f++]=o[p++]}return new Mt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let l in i){let c=e(i[l],n);t.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let c=[],o=s[l];for(let h=0,u=o.length;h<u;h++){let d=e(o[h],n);c.push(d)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,d=o.length;u<d;u++){let p=o[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let o in i){let h=i[o];this.setAttribute(o,h.clone(t))}let s=e.morphAttributes;for(let o in s){let h=[],u=s[o];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new Fe,xi=new Ri,Vs=new Xt,Dh=new F,$i=new F,Qi=new F,er=new F,Lo=new F,Ws=new F,Xs=new ge,js=new ge,qs=new ge,Uh=new F,Oh=new F,zh=new F,Ys=new F,Zs=new F,Ce=class extends gt{constructor(e=new nt,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(s&&l){Ws.set(0,0,0);for(let c=0,o=s.length;c<o;c++){let h=l[c],u=s[c];h!==0&&(Lo.fromBufferAttribute(u,e),a?Ws.addScaledVector(Lo,h):Ws.addScaledVector(Lo.sub(t),h))}t.add(Ws)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(s),xi.copy(e.ray).recast(e.near),Vs.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Vs,Dh)===null||xi.origin.distanceToSquared(Dh)>(e.far-e.near)**2))return;Nh.copy(s).invert(),xi.copy(e.ray).applyMatrix4(Nh),n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,xi)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,o=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],x=a[m.materialIndex];for(let g=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));g<v;g+=3)i=Ks(this,x,e,n,o,h,u,l.getX(g),l.getX(g+1),l.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);f<y;f+=3)i=Ks(this,a,e,n,o,h,u,l.getX(f),l.getX(f+1),l.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],x=a[m.materialIndex];for(let g=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));g<v;g+=3)i=Ks(this,x,e,n,o,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);f<y;f+=3)i=Ks(this,a,e,n,o,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Ks(r,e,t,n,i,s,a,l,c,o){r.getVertexPosition(l,$i),r.getVertexPosition(c,Qi),r.getVertexPosition(o,er);let h=(function(u,d,p,f,y,m,x,g){let v;if(v=d.side===Wt?f.intersectTriangle(x,m,y,!0,g):f.intersectTriangle(y,m,x,d.side===Tn,g),v===null)return null;Zs.copy(g),Zs.applyMatrix4(u.matrixWorld);let E=p.ray.origin.distanceTo(Zs);return E<p.near||E>p.far?null:{distance:E,point:Zs.clone(),object:u}})(r,e,t,n,$i,Qi,er,Ys);if(h){i&&(Xs.fromBufferAttribute(i,l),js.fromBufferAttribute(i,c),qs.fromBufferAttribute(i,o),h.uv=bi.getInterpolation(Ys,$i,Qi,er,Xs,js,qs,new ge)),s&&(Xs.fromBufferAttribute(s,l),js.fromBufferAttribute(s,c),qs.fromBufferAttribute(s,o),h.uv1=bi.getInterpolation(Ys,$i,Qi,er,Xs,js,qs,new ge),h.uv2=h.uv1),a&&(Uh.fromBufferAttribute(a,l),Oh.fromBufferAttribute(a,c),zh.fromBufferAttribute(a,o),h.normal=bi.getInterpolation(Ys,$i,Qi,er,Uh,Oh,zh,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:c,c:o,normal:new F,materialIndex:0};bi.getNormal($i,Qi,er,u.normal),h.face=u}return h}var Et=class r extends nt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let l=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],o=[],h=[],u=[],d=0,p=0;function f(y,m,x,g,v,E,P,M,S,C,L){let O=E/S,R=P/C,_=E/2,N=P/2,D=M/2,J=S+1,te=C+1,X=0,k=0,G=new F;for(let z=0;z<te;z++){let K=z*R-N;for(let fe=0;fe<J;fe++){let T=fe*O-_;G[y]=T*g,G[m]=K*v,G[x]=D,o.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[x]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(fe/S),u.push(1-z/C),X+=1}}for(let z=0;z<C;z++)for(let K=0;K<S;K++){let fe=d+K+J*z,T=d+K+J*(z+1),w=d+(K+1)+J*(z+1),H=d+(K+1)+J*z;c.push(fe,T,H),c.push(T,w,H),k+=6}l.addGroup(p,k,L),p+=k,d+=X}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(r){let e={};for(let t=0;t<r.length;t++){let n=mr(r[t]);for(let i in n)e[i]=n[i]}return e}function ju(r){return r.getRenderTarget()===null?r.outputColorSpace:st.workingColorSpace}var Ap={clone:mr,merge:Ht},Fn=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},rs=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=pr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vt=class extends rs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*fr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ar*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*fr*Math.atan(Math.tan(.5*ar*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ar*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/o,i*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tr=-90,il=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new vt(tr,1,e,t);i.layers=this.layers,this.add(i);let s=new vt(tr,1,e,t);s.layers=this.layers,this.add(s);let a=new vt(tr,1,e,t);a.layers=this.layers,this.add(a);let l=new vt(tr,1,e,t);l.layers=this.layers,this.add(l);let c=new vt(tr,1,e,t);c.layers=this.layers,this.add(c);let o=new vt(tr,1,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,l,c]=t;for(let o of t)this.remove(o);if(e===pr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==ga)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,c,o,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,o),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ta=class extends Ct{constructor(e,t,n,i,s,a,l,c,o,h){super(e=e!==void 0?e:[],t=t!==void 0?t:cr,n,i,s,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rl=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Kr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ei?qe:Mn),this.texture=new Ta(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Et(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:0});s.uniforms.tEquirect.value=t;let a=new Ce(i,s),l=t.minFilter;return t.minFilter===zn&&(t.minFilter=Bt),new il(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Po=new F,Rp=new F,Cp=new Ze,Dn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Po.subVectors(n,t).cross(Rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Po),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cp.getNormalMatrix(e),i=this.coplanarPoint(Po).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new Xt,Js=new F,gr=class{constructor(e=new Dn,t=new Dn,n=new Dn,i=new Dn,s=new Dn,a=new Dn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],l=i[2],c=i[3],o=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],y=i[10],m=i[11],x=i[12],g=i[13],v=i[14],E=i[15];if(n[0].setComponents(c-s,d-o,m-p,E-x).normalize(),n[1].setComponents(c+s,d+o,m+p,E+x).normalize(),n[2].setComponents(c+a,d+h,m+f,E+g).normalize(),n[3].setComponents(c-a,d-h,m-f,E-g).normalize(),n[4].setComponents(c-l,d-u,m-y,E-v).normalize(),t===pr)n[5].setComponents(c+l,d+u,m+y,E+v).normalize();else{if(t!==ga)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(l,u,y,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Js.x=i.normal.x>0?e.max.x:e.min.x,Js.y=i.normal.y>0?e.max.y:e.min.y,Js.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Js)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qu(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Lp(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let l=n.get(i);return void((!l||l.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(l,c){let o=l.array,h=l.usage,u=o.byteLength,d=r.createBuffer(),p;if(r.bindBuffer(c,d),r.bufferData(c,o,h),l.onUploadCallback(),o instanceof Float32Array)p=r.FLOAT;else if(o instanceof Uint16Array)if(l.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=r.SHORT;else if(o instanceof Uint32Array)p=r.UNSIGNED_INT;else if(o instanceof Int32Array)p=r.INT;else if(o instanceof Int8Array)p=r.BYTE;else if(o instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);p=r.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:u}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(l,c,o){let h=c.array,u=c._updateRange,d=c.updateRanges;if(r.bindBuffer(o,l),u.count===-1&&d.length===0&&r.bufferSubData(o,0,h),d.length!==0){for(let p=0,f=d.length;p<f;p++){let y=d[p];t?r.bufferSubData(o,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):r.bufferSubData(o,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}c.clearUpdateRanges()}u.count!==-1&&(t?r.bufferSubData(o,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):r.bufferSubData(o,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),c.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var Ft=class r extends nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,l=Math.floor(n),c=Math.floor(i),o=l+1,h=c+1,u=e/l,d=t/c,p=[],f=[],y=[],m=[];for(let x=0;x<h;x++){let g=x*d-a;for(let v=0;v<o;v++){let E=v*u-s;f.push(E,-g,0),y.push(0,0,1),m.push(v/l),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let g=0;g<l;g++){let v=g+o*x,E=g+o*(x+1),P=g+1+o*(x+1),M=g+1+o*x;p.push(v,E,M),p.push(E,P,M)}this.setIndex(p),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},je={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	if ( diffuseColor.a < alphaTest ) discard;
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
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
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
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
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
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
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
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},be={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},_n={basic:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Ht([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Ht([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Ht([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Ht([be.points,be.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Ht([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Ht([be.common,be.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Ht([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Ht([be.sprite,be.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Ht([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Ht([be.lights,be.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};_n.physical={uniforms:Ht([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var $s={r:0,b:0,g:0};function Pp(r,e,t,n,i,s,a){let l=new Oe(0),c,o,h=s===!0?0:1,u=null,d=0,p=null;function f(y,m){y.getRGB($s,ju(r)),n.buffers.color.setClear($s.r,$s.g,$s.b,m,a)}return{getClearColor:function(){return l},setClearColor:function(y,m=1){l.set(y),h=m,f(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,f(l,h)},render:function(y,m){let x=!1,g=m.isScene===!0?m.background:null;g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g===null?f(l,h):g&&g.isColor&&(f(g,1),x=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),g&&(g.isCubeTexture||g.mapping===ja)?(o===void 0&&(o=new Ce(new Et(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:mr(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(E,P,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=g,o.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,o.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,o.material.toneMapped=st.getTransfer(g.colorSpace)!==dt,u===g&&d===g.version&&p===r.toneMapping||(o.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),o.layers.enableAll(),y.unshift(o,o.geometry,o.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ce(new Ft(2,2),new Fn({name:"BackgroundMaterial",uniforms:mr(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=st.getTransfer(g.colorSpace)!==dt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}}}function Ip(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,l={},c=p(null),o=c,h=!1;function u(P){return n.isWebGL2?r.bindVertexArray(P):s.bindVertexArrayOES(P)}function d(P){return n.isWebGL2?r.deleteVertexArray(P):s.deleteVertexArrayOES(P)}function p(P){let M=[],S=[],C=[];for(let L=0;L<i;L++)M[L]=0,S[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:S,attributeDivisors:C,object:P,attributes:{},index:null}}function f(){let P=o.newAttributes;for(let M=0,S=P.length;M<S;M++)P[M]=0}function y(P){m(P,0)}function m(P,M){let S=o.newAttributes,C=o.enabledAttributes,L=o.attributeDivisors;S[P]=1,C[P]===0&&(r.enableVertexAttribArray(P),C[P]=1),L[P]!==M&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,M),L[P]=M)}function x(){let P=o.newAttributes,M=o.enabledAttributes;for(let S=0,C=M.length;S<C;S++)M[S]!==P[S]&&(r.disableVertexAttribArray(S),M[S]=0)}function g(P,M,S,C,L,O,R){R===!0?r.vertexAttribIPointer(P,M,S,L,O):r.vertexAttribPointer(P,M,S,C,L,O)}function v(){E(),h=!0,o!==c&&(o=c,u(o.object))}function E(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(P,M,S,C,L){let O=!1;if(a){let R=(function(_,N,D){let J=D.wireframe===!0,te=l[_.id];te===void 0&&(te={},l[_.id]=te);let X=te[N.id];X===void 0&&(X={},te[N.id]=X);let k=X[J];return k===void 0&&(k=p(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),X[J]=k),k})(C,S,M);o!==R&&(o=R,u(o.object)),O=(function(_,N,D,J){let te=o.attributes,X=N.attributes,k=0,G=D.getAttributes();for(let z in G)if(G[z].location>=0){let K=te[z],fe=X[z];if(fe===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(fe=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(fe=_.instanceColor)),K===void 0||K.attribute!==fe||fe&&K.data!==fe.data)return!0;k++}return o.attributesNum!==k||o.index!==J})(P,C,S,L),O&&(function(_,N,D,J){let te={},X=N.attributes,k=0,G=D.getAttributes();for(let z in G)if(G[z].location>=0){let K=X[z];K===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(K=_.instanceColor));let fe={};fe.attribute=K,K&&K.data&&(fe.data=K.data),te[z]=fe,k++}o.attributes=te,o.attributesNum=k,o.index=J})(P,C,S,L)}else{let R=M.wireframe===!0;o.geometry===C.id&&o.program===S.id&&o.wireframe===R||(o.geometry=C.id,o.program=S.id,o.wireframe=R,O=!0)}L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(O||h)&&(h=!1,(function(R,_,N,D){if(n.isWebGL2===!1&&(R.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let J=D.attributes,te=N.getAttributes(),X=_.defaultAttributeValues;for(let k in te){let G=te[k];if(G.location>=0){let z=J[k];if(z===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(z=R.instanceColor)),z!==void 0){let K=z.normalized,fe=z.itemSize,T=t.get(z);if(T===void 0)continue;let w=T.buffer,H=T.type,B=T.bytesPerElement,b=n.isWebGL2===!0&&(H===r.INT||H===r.UNSIGNED_INT||z.gpuType===Du);if(z.isInterleavedBufferAttribute){let q=z.data,V=q.stride,Y=z.offset;if(q.isInstancedInterleavedBuffer){for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q,q.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Q=0;Q<G.locationSize;Q++)y(G.location+Q);r.bindBuffer(r.ARRAY_BUFFER,w);for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q,fe/G.locationSize,H,K,V*B,(Y+fe/G.locationSize*Q)*B,b)}else{if(z.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)m(G.location+q,z.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let q=0;q<G.locationSize;q++)y(G.location+q);r.bindBuffer(r.ARRAY_BUFFER,w);for(let q=0;q<G.locationSize;q++)g(G.location+q,fe/G.locationSize,H,K,fe*B,fe/G.locationSize*q*B,b)}}else if(X!==void 0){let K=X[k];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(G.location,K);break;case 3:r.vertexAttrib3fv(G.location,K);break;case 4:r.vertexAttrib4fv(G.location,K);break;default:r.vertexAttrib1fv(G.location,K)}}}}x()})(P,M,S,C),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))},reset:v,resetDefaultState:E,dispose:function(){v();for(let P in l){let M=l[P];for(let S in M){let C=M[S];for(let L in C)d(C[L].object),delete C[L];delete M[S]}delete l[P]}},releaseStatesOfGeometry:function(P){if(l[P.id]===void 0)return;let M=l[P.id];for(let S in M){let C=M[S];for(let L in C)d(C[L].object),delete C[L];delete M[S]}delete l[P.id]},releaseStatesOfProgram:function(P){for(let M in l){let S=l[M];if(S[P.id]===void 0)continue;let C=S[P.id];for(let L in C)d(C[L].object),delete C[L];delete S[P.id]}},initAttributes:f,enableAttribute:y,disableUnusedAttributes:x}}function Np(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,l){r.drawArrays(s,a,l),t.update(l,s,1)},this.renderInstances=function(a,l,c){if(c===0)return;let o,h;if(i)o=r,h="drawArraysInstanced";else if(o=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",o===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");o[h](s,a,l,c),t.update(l,s,c)},this.renderMultiDraw=function(a,l,c){if(c===0)return;let o=e.get("WEBGL_multi_draw");if(o===null)for(let h=0;h<c;h++)this.render(a[h],l[h]);else{o.multiDrawArraysWEBGL(s,a,0,l,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,s,1)}}}function Dp(r,e,t){let n;function i(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=i(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=s||e.has("WEBGL_draw_buffers"),o=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),g=u>0,v=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:o,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:g&&v,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Up(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Dn,l=new Ze,c={value:null,needsUpdate:!1};function o(h,u,d,p){let f=h!==null?h.length:0,y=null;if(f!==0){if(y=c.value,p!==!0||y===null){let m=d+4*f,x=u.matrixWorldInverse;l.getNormalMatrix(x),(y===null||y.length<m)&&(y=new Float32Array(m));for(let g=0,v=d;g!==f;++g,v+=4)a.copy(h[g]).applyMatrix4(x,l),a.normal.toArray(y,v),y[v+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,o(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=o(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,y=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!y)s?o(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=s?0:n,g=4*x,v=m.clippingState||null;c.value=v,v=o(p,u,g,d);for(let E=0;E!==g;++E)v[E]=t[E];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=x}}}function Op(r){let e=new WeakMap;function t(i,s){return s===Zo?i.mapping=cr:s===Ko&&(i.mapping=hr),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Zo||s===Ko){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let l=new rl(a.height/2);return l.fromEquirectangularTexture(r,i),e.set(i,l),i.addEventListener("dispose",n),t(l.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var yr=class extends rs{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,l=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=o*this.view.offsetX,a=s+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bh=[.125,.215,.35,.446,.526,.582],Wr=20,Io=new yr,Fh=new Oe,No=null,Do=0,Uo=0,_i=(1+Math.sqrt(5))/2,nr=1/_i,kh=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,_i,nr),new F(0,_i,-nr),new F(nr,0,_i),new F(-nr,0,_i),new F(_i,nr,0),new F(-_i,nr,0)],wa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){No=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(No,Do,Uo),e.scissorTest=!1,Qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),No=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:ts,format:yn,colorSpace:bt,depthBuffer:!1},i=Gh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let l=[],c=[],o=[],h=a,u=a-4+1+Bh.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let f=1/p;d>a-4?f=Bh[d-a+4-1]:d===0&&(f=0),o.push(f);let y=1/(p-2),m=-y,x=1+y,g=[m,m,x,m,x,x,m,m,x,x,m,x],v=6,E=6,P=3,M=2,S=1,C=new Float32Array(P*E*v),L=new Float32Array(M*E*v),O=new Float32Array(S*E*v);for(let _=0;_<v;_++){let N=_%3*2/3-1,D=_>2?0:-1,J=[N,D,0,N+2/3,D,0,N+2/3,D+1,0,N,D,0,N+2/3,D+1,0,N,D+1,0];C.set(J,P*E*_),L.set(g,M*E*_);let te=[_,_,_,_,_,_];O.set(te,S*E*_)}let R=new nt;R.setAttribute("position",new Mt(C,P)),R.setAttribute("uv",new Mt(L,M)),R.setAttribute("faceIndex",new Mt(O,S)),l.push(R),h>4&&h--}return{lodPlanes:l,sizeLods:c,sigmas:o}})(s)),this._blurMaterial=(function(a,l,c){let o=new Float32Array(Wr),h=new F(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/l,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,Io)}_sceneToCubeUV(e,t,n,i){let s=new vt(90,1,t,n),a=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,o=c.autoClear,h=c.toneMapping;c.getClearColor(Fh),c.toneMapping=ri,c.autoClear=!1;let u=new pt({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),d=new Ce(new Et,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Fh),p=!0);for(let y=0;y<6;y++){let m=y%3;m===0?(s.up.set(0,a[y],0),s.lookAt(l[y],0,0)):m===1?(s.up.set(0,0,a[y]),s.lookAt(0,l[y],0)):(s.up.set(0,a[y],0),s.lookAt(0,0,l[y]));let x=this._cubeSize;Qs(i,m*x,y>2?x:0,x,x),c.setRenderTarget(i),p&&c.render(d,s),c.render(e,s)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=h,c.autoClear=o,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===cr||e.mapping===hr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ce(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let l=this._cubeSize;Qs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Io)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=kh[(i-1)%kh.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,l){let c=this._renderer,o=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ce(this._lodPlanes[i],o),u=o.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,y=isFinite(s)?1+Math.floor(3*f):Wr;y>Wr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let m=[],x=0;for(let E=0;E<Wr;++E){let P=E/f,M=Math.exp(-P*P/2);m.push(M),E===0?x+=M:E<y&&(x+=2*M)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=m,u.latitudinal.value=a==="latitudinal",l&&(u.poleAxis.value=l);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-n;let v=this._sizeLods[i];Qs(t,3*v*(i>g-4?i-g+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(h,Io)}};function Gh(r,e,t){let n=new Bn(r,e,t);return n.texture.mapping=ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Hh(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vh(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function zp(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Zo||s===Ko,l=s===cr||s===hr;if(a||l){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let c=e.get(i);return t===null&&(t=new wa(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),e.set(i,c),c.texture}if(e.has(i))return e.get(i).texture;{let c=i.image;if(a&&c&&c.height>0||l&&c&&(function(o){let h=0,u=6;for(let d=0;d<u;d++)o[d]!==void 0&&h++;return h===u})(c)){t===null&&(t=new wa(r));let o=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,o),i.addEventListener("dispose",n),o.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Bp(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fp(r,e,t,n){let i={},s=new WeakMap;function a(c){let o=c.target;o.index!==null&&e.remove(o.index);for(let u in o.attributes)e.remove(o.attributes[u]);for(let u in o.morphAttributes){let d=o.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}o.removeEventListener("dispose",a),delete i[o.id];let h=s.get(o);h&&(e.remove(h),s.delete(o)),n.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,t.memory.geometries--}function l(c){let o=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let y=h.array;d=h.version;for(let m=0,x=y.length;m<x;m+=3){let g=y[m+0],v=y[m+1],E=y[m+2];o.push(g,v,v,E,E,g)}}else{if(u===void 0)return;{let y=u.array;d=u.version;for(let m=0,x=y.length/3-1;m<x;m+=3){let g=m+0,v=m+1,E=m+2;o.push(g,v,v,E,E,g)}}}let p=new(Wu(o)?Sa:ba)(o,1);p.version=d;let f=s.get(c);f&&e.remove(f),s.set(c,p)}return{get:function(c,o){return i[o.id]===!0||(o.addEventListener("dispose",a),i[o.id]=!0,t.memory.geometries++),o},update:function(c){let o=c.attributes;for(let u in o)e.update(o[u],r.ARRAY_BUFFER);let h=c.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let o=s.get(c);if(o){let h=c.index;h!==null&&o.version<h.version&&l(c)}else l(c);return s.get(c)}}}function kp(r,e,t,n){let i=n.isWebGL2,s,a,l;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,l=c.bytesPerElement},this.render=function(c,o){r.drawElements(s,o,a,c*l),t.update(o,s,1)},this.renderInstances=function(c,o,h){if(h===0)return;let u,d;if(i)u=r,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](s,o,a,c*l,h),t.update(o,s,h)},this.renderMultiDraw=function(c,o,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(c[d]/l,o[d]);else{u.multiDrawElementsWEBGL(s,o,0,a,c,0,h);let d=0;for(let p=0;p<h;p++)d+=o[p];t.update(d,s,1)}}}function Gp(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Hp(r,e){return r[0]-e[0]}function Vp(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Wp(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new ct,l=[];for(let c=0;c<8;c++)l[c]=[c,0];return{update:function(c,o,h){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=s.get(o);if(f===void 0||f.count!==p){let N=function(){R.dispose(),s.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let x=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,E=o.morphAttributes.position||[],P=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;x===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let C=o.attributes.position.count*S,L=1;C>e.maxTextureSize&&(L=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let O=new Float32Array(C*L*4*p),R=new _a(O,C,L,p);R.type=Un,R.needsUpdate=!0;let _=4*S;for(let D=0;D<p;D++){let J=E[D],te=P[D],X=M[D],k=C*L*4*D;for(let G=0;G<J.count;G++){let z=G*_;x===!0&&(a.fromBufferAttribute(J,G),O[k+z+0]=a.x,O[k+z+1]=a.y,O[k+z+2]=a.z,O[k+z+3]=0),g===!0&&(a.fromBufferAttribute(te,G),O[k+z+4]=a.x,O[k+z+5]=a.y,O[k+z+6]=a.z,O[k+z+7]=0),v===!0&&(a.fromBufferAttribute(X,G),O[k+z+8]=a.x,O[k+z+9]=a.y,O[k+z+10]=a.z,O[k+z+11]=X.itemSize===4?a.w:1)}}f={count:p,texture:R,size:new ge(C,L)},s.set(o,f),o.addEventListener("dispose",N)}let y=0;for(let x=0;x<u.length;x++)y+=u[x];let m=o.morphTargetsRelative?1:1-y;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",u),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let d=u===void 0?0:u.length,p=n[o.id];if(p===void 0||p.length!==d){p=[];for(let g=0;g<d;g++)p[g]=[g,0];n[o.id]=p}for(let g=0;g<d;g++){let v=p[g];v[0]=g,v[1]=u[g]}p.sort(Vp);for(let g=0;g<8;g++)g<d&&p[g][1]?(l[g][0]=p[g][0],l[g][1]=p[g][1]):(l[g][0]=Number.MAX_SAFE_INTEGER,l[g][1]=0);l.sort(Hp);let f=o.morphAttributes.position,y=o.morphAttributes.normal,m=0;for(let g=0;g<8;g++){let v=l[g],E=v[0],P=v[1];E!==Number.MAX_SAFE_INTEGER&&P?(f&&o.getAttribute("morphTarget"+g)!==f[E]&&o.setAttribute("morphTarget"+g,f[E]),y&&o.getAttribute("morphNormal"+g)!==y[E]&&o.setAttribute("morphNormal"+g,y[E]),i[g]=P,m+=P):(f&&o.hasAttribute("morphTarget"+g)===!0&&o.deleteAttribute("morphTarget"+g),y&&o.hasAttribute("morphNormal"+g)===!0&&o.deleteAttribute("morphNormal"+g),i[g]=0)}let x=o.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",x),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Xp(r,e,t,n){let i=new WeakMap;function s(a){let l=a.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(a){let l=n.render.frame,c=a.geometry,o=e.get(a,c);if(i.get(o)!==l&&(e.update(o),i.set(o,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==l&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,l))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return o},dispose:function(){i=new WeakMap}}}var Ea=class extends Ct{constructor(e,t,n,i,s,a,l,c,o,h){if((h=h!==void 0?h:wi)!==wi&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=ni),n===void 0&&h===ur&&(n=Ti),super(null,i,s,a,l,c,h,n,o),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Rt,this.minFilter=c!==void 0?c:Rt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yu=new Ct,Zu=new Ea(1,1);Zu.compareFunction=515;var Ku=new _a,Ju=new nl,$u=new Ta,Wh=[],Xh=[],jh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function wr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Wh[i];if(s===void 0&&(s=new Float32Array(i),Wh[i]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,r[a].toArray(s,l)}return s}function St(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Tt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Za(r,e){let t=Xh[e];t===void 0&&(t=new Int32Array(e),Xh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function jp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function qp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2fv(this.addr,e),Tt(t,e)}}function Yp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;r.uniform3fv(this.addr,e),Tt(t,e)}}function Zp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4fv(this.addr,e),Tt(t,e)}}function Kp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;Yh.set(n),r.uniformMatrix2fv(this.addr,!1,Yh),Tt(t,n)}}function Jp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;qh.set(n),r.uniformMatrix3fv(this.addr,!1,qh),Tt(t,n)}}function $p(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;jh.set(n),r.uniformMatrix4fv(this.addr,!1,jh),Tt(t,n)}}function Qp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ef(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2iv(this.addr,e),Tt(t,e)}}function tf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;r.uniform3iv(this.addr,e),Tt(t,e)}}function nf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4iv(this.addr,e),Tt(t,e)}}function rf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function sf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2uiv(this.addr,e),Tt(t,e)}}function af(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;r.uniform3uiv(this.addr,e),Tt(t,e)}}function of(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4uiv(this.addr,e),Tt(t,e)}}function lf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Zu:Yu;t.setTexture2D(e||s,i)}function cf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ju,i)}function hf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||$u,i)}function uf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ku,i)}function df(r,e){r.uniform1fv(this.addr,e)}function pf(r,e){let t=wr(e,this.size,2);r.uniform2fv(this.addr,t)}function ff(r,e){let t=wr(e,this.size,3);r.uniform3fv(this.addr,t)}function mf(r,e){let t=wr(e,this.size,4);r.uniform4fv(this.addr,t)}function gf(r,e){let t=wr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function yf(r,e){let t=wr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function xf(r,e){let t=wr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function vf(r,e){r.uniform1iv(this.addr,e)}function _f(r,e){r.uniform2iv(this.addr,e)}function Mf(r,e){r.uniform3iv(this.addr,e)}function bf(r,e){r.uniform4iv(this.addr,e)}function Sf(r,e){r.uniform1uiv(this.addr,e)}function Tf(r,e){r.uniform2uiv(this.addr,e)}function wf(r,e){r.uniform3uiv(this.addr,e)}function Ef(r,e){r.uniform4uiv(this.addr,e)}function Af(r,e,t){let n=this.cache,i=e.length,s=Za(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Yu,s[a])}function Rf(r,e,t){let n=this.cache,i=e.length,s=Za(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ju,s[a])}function Cf(r,e,t){let n=this.cache,i=e.length,s=Za(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||$u,s[a])}function Lf(r,e,t){let n=this.cache,i=e.length,s=Za(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ku,s[a])}var sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return jp;case 35664:return qp;case 35665:return Yp;case 35666:return Zp;case 35674:return Kp;case 35675:return Jp;case 35676:return $p;case 5124:case 35670:return Qp;case 35667:case 35671:return ef;case 35668:case 35672:return tf;case 35669:case 35673:return nf;case 5125:return rf;case 36294:return sf;case 36295:return af;case 36296:return of;case 35678:case 36198:case 36298:case 36306:case 35682:return lf;case 35679:case 36299:case 36307:return cf;case 35680:case 36300:case 36308:case 36293:return hf;case 36289:case 36303:case 36311:case 36292:return uf}})(t.type)}},al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return df;case 35664:return pf;case 35665:return ff;case 35666:return mf;case 35674:return gf;case 35675:return yf;case 35676:return xf;case 5124:case 35670:return vf;case 35667:case 35671:return _f;case 35668:case 35672:return Mf;case 35669:case 35673:return bf;case 5125:return Sf;case 36294:return Tf;case 36295:return wf;case 36296:return Ef;case 35678:case 36198:case 36298:case 36306:case 35682:return Af;case 35679:case 36299:case 36307:return Rf;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return Lf}})(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let l=i[s];l.setValue(e,t[l.id],n)}}},Oo=/(\w+)(\])?(\[|\.)?/g;function Zh(r,e){r.seq.push(e),r.map[e.id]=e}function Pf(r,e,t){let n=r.name,i=n.length;for(Oo.lastIndex=0;;){let s=Oo.exec(n),a=Oo.lastIndex,l=s[1],c=s[2]==="]",o=s[3];if(c&&(l|=0),o===void 0||o==="["&&a+2===i){Zh(t,o===void 0?new sl(l,r,e):new al(l,r,e));break}{let h=t.map[l];h===void 0&&(h=new ol(l),Zh(t,h)),t=h}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Pf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let l=t[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Kh(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var If=37297,Nf=0;function Jh(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(l,c){let o=l.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,o.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${o[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Df(r,e){let t=(function(n){let i=st.getPrimaries(st.workingColorSpace),s=st.getPrimaries(n),a;switch(i===s?a="":i===ma&&s===fa?a="LinearDisplayP3ToLinearSRGB":i===fa&&s===ma&&(a="LinearSRGBToLinearDisplayP3"),n){case bt:case Ya:return[a,"LinearTransferOETF"];case qe:case ql:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Uf(r,e){let t;switch(e){case ap:t="Linear";break;case op:t="Reinhard";break;case lp:t="OptimizedCineon";break;case Wl:t="ACESFilmic";break;case hp:t="AgX";break;case cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ir(r){return r!==""}function $h(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Of=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(r){return r.replace(Of,Bf)}var zf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Bf(r,e){let t=je[e];if(t===void 0){let n=zf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return ll(t)}var Ff=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(r){return r.replace(Ff,kf)}function kf(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function tu(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gf(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,c=(function(_){let N="SHADOWMAP_TYPE_BASIC";return _.shadowMapType===Pu?N="SHADOWMAP_TYPE_PCF":_.shadowMapType===Vl?N="SHADOWMAP_TYPE_PCF_SOFT":_.shadowMapType===Nn&&(N="SHADOWMAP_TYPE_VSM"),N})(t),o=(function(_){let N="ENVMAP_TYPE_CUBE";if(_.envMap)switch(_.envMapMode){case cr:case hr:N="ENVMAP_TYPE_CUBE";break;case ja:N="ENVMAP_TYPE_CUBE_UV"}return N})(t),h=(function(_){let N="ENVMAP_MODE_REFLECTION";return _.envMap&&_.envMapMode===hr&&(N="ENVMAP_MODE_REFRACTION"),N})(t),u=(function(_){let N="ENVMAP_BLENDING_NONE";if(_.envMap)switch(_.combine){case Iu:N="ENVMAP_BLENDING_MULTIPLY";break;case rp:N="ENVMAP_BLENDING_MIX";break;case sp:N="ENVMAP_BLENDING_ADD"}return N})(t),d=(function(_){let N=_.envMapCubeUVHeight;if(N===null)return null;let D=Math.log2(N)-2,J=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,D),112)),texelHeight:J,maxMip:D}})(t),p=t.isWebGL2?"":(function(_){return[_.extensionDerivatives||_.envMapCubeUVHeight||_.bumpMap||_.normalMapTangentSpace||_.clearcoatNormalMap||_.flatShading||_.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(_.extensionFragDepth||_.logarithmicDepthBuffer)&&_.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",_.extensionDrawBuffers&&_.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(_.extensionShaderTextureLOD||_.envMap||_.transmission)&&_.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ir).join(`
`)})(t),f=(function(_){return[_.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ir).join(`
`)})(t),y=(function(_){let N=[];for(let D in _){let J=_[D];J!==!1&&N.push("#define "+D+" "+J)}return N.join(`
`)})(s),m=i.createProgram(),x,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ir).join(`
`),x.length>0&&(x+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ir).join(`
`),g.length>0&&(g+=`
`)):(x=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),g=[p,tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?je.tonemapping_pars_fragment:"",t.toneMapping!==ri?Uf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Df("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),a=ll(a),a=$h(a,t),a=Qh(a,t),l=ll(l),l=$h(l,t),l=Qh(l,t),a=eu(a),l=eu(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=v+x+a,P=v+g+l,M=Kh(i,i.VERTEX_SHADER,E),S=Kh(i,i.FRAGMENT_SHADER,P);function C(_){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(m).trim(),D=i.getShaderInfoLog(M).trim(),J=i.getShaderInfoLog(S).trim(),te=!0,X=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(te=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,M,S);else{let k=Jh(i,M,"vertex"),G=Jh(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+N+`
`+k+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):D!==""&&J!==""||(X=!1);X&&(_.diagnostics={runnable:te,programLog:N,vertexShader:{log:D,prefix:x},fragmentShader:{log:J,prefix:g}})}i.deleteShader(M),i.deleteShader(S),L=new lr(i,m),O=(function(N,D){let J={},te=N.getProgramParameter(D,N.ACTIVE_ATTRIBUTES);for(let X=0;X<te;X++){let k=N.getActiveAttrib(D,X),G=k.name,z=1;k.type===N.FLOAT_MAT2&&(z=2),k.type===N.FLOAT_MAT3&&(z=3),k.type===N.FLOAT_MAT4&&(z=4),J[G]={type:k.type,location:N.getAttribLocation(D,G),locationSize:z}}return J})(i,m)}let L,O;i.attachShader(m,M),i.attachShader(m,S),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return L===void 0&&C(this),L},this.getAttributes=function(){return O===void 0&&C(this),O};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(m,If)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nf++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var Hf=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hl(e),t.set(e,n)),n}},hl=class{constructor(e){this.id=Hf++,this.code=e,this.usedTimes=0}};function Vf(r,e,t,n,i,s,a){let l=new is,c=new cl,o=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,x,g,v,E){let P=v.fog,M=E.geometry,S=m.isMeshStandardMaterial?v.environment:null,C=(m.isMeshStandardMaterial?t:e).get(m.envMap||S),L=C&&C.mapping===ja?C.image.height:null,O=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let R=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,_=R!==void 0?R.length:0,N,D,J,te,X=0;if(M.morphAttributes.position!==void 0&&(X=1),M.morphAttributes.normal!==void 0&&(X=2),M.morphAttributes.color!==void 0&&(X=3),O){let ze=_n[O];N=ze.vertexShader,D=ze.fragmentShader}else N=m.vertexShader,D=m.fragmentShader,c.update(m),J=c.getVertexShaderID(m),te=c.getFragmentShaderID(m);let k=r.getRenderTarget(),G=E.isInstancedMesh===!0,z=E.isBatchedMesh===!0,K=!!m.map,fe=!!m.matcap,T=!!C,w=!!m.aoMap,H=!!m.lightMap,B=!!m.bumpMap,b=!!m.normalMap,q=!!m.displacementMap,V=!!m.emissiveMap,Y=!!m.metalnessMap,Q=!!m.roughnessMap,oe=m.anisotropy>0,ce=m.clearcoat>0,U=m.iridescence>0,pe=m.sheen>0,re=m.transmission>0,se=oe&&!!m.anisotropyMap,me=ce&&!!m.clearcoatMap,Se=ce&&!!m.clearcoatNormalMap,Ee=ce&&!!m.clearcoatRoughnessMap,Te=U&&!!m.iridescenceMap,De=U&&!!m.iridescenceThicknessMap,_e=pe&&!!m.sheenColorMap,Le=pe&&!!m.sheenRoughnessMap,ke=!!m.specularMap,ot=!!m.specularColorMap,Pe=!!m.specularIntensityMap,Ge=re&&!!m.transmissionMap,Xe=re&&!!m.thicknessMap,I=!!m.gradientMap,j=!!m.alphaMap,ne=m.alphaTest>0,ve=!!m.alphaHash,Me=!!m.extensions,ae=!!M.attributes.uv1,Z=!!M.attributes.uv2,Ye=!!M.attributes.uv3,Ne=ri;return m.toneMapped&&(k!==null&&k.isXRRenderTarget!==!0||(Ne=r.toneMapping)),{isWebGL2:h,shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:N,fragmentShader:D,defines:m.defines,customVertexShaderID:J,customFragmentShaderID:te,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:z,instancing:G,instancingColor:G&&E.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:k===null?r.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:bt,map:K,matcap:fe,envMap:T,envMapMode:T&&C.mapping,envMapCubeUVHeight:L,aoMap:w,lightMap:H,bumpMap:B,normalMap:b,displacementMap:d&&q,emissiveMap:V,normalMapObjectSpace:b&&m.normalMapType===1,normalMapTangentSpace:b&&m.normalMapType===0,metalnessMap:Y,roughnessMap:Q,anisotropy:oe,anisotropyMap:se,clearcoat:ce,clearcoatMap:me,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ee,iridescence:U,iridescenceMap:Te,iridescenceThicknessMap:De,sheen:pe,sheenColorMap:_e,sheenRoughnessMap:Le,specularMap:ke,specularColorMap:ot,specularIntensityMap:Pe,transmission:re,transmissionMap:Ge,thicknessMap:Xe,gradientMap:I,opaque:m.transparent===!1&&m.blending===1,alphaMap:j,alphaTest:ne,alphaHash:ve,combine:m.combine,mapUv:K&&y(m.map.channel),aoMapUv:w&&y(m.aoMap.channel),lightMapUv:H&&y(m.lightMap.channel),bumpMapUv:B&&y(m.bumpMap.channel),normalMapUv:b&&y(m.normalMap.channel),displacementMapUv:q&&y(m.displacementMap.channel),emissiveMapUv:V&&y(m.emissiveMap.channel),metalnessMapUv:Y&&y(m.metalnessMap.channel),roughnessMapUv:Q&&y(m.roughnessMap.channel),anisotropyMapUv:se&&y(m.anisotropyMap.channel),clearcoatMapUv:me&&y(m.clearcoatMap.channel),clearcoatNormalMapUv:Se&&y(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&y(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&y(m.iridescenceMap.channel),iridescenceThicknessMapUv:De&&y(m.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&y(m.sheenColorMap.channel),sheenRoughnessMapUv:Le&&y(m.sheenRoughnessMap.channel),specularMapUv:ke&&y(m.specularMap.channel),specularColorMapUv:ot&&y(m.specularColorMap.channel),specularIntensityMapUv:Pe&&y(m.specularIntensityMap.channel),transmissionMapUv:Ge&&y(m.transmissionMap.channel),thicknessMapUv:Xe&&y(m.thicknessMap.channel),alphaMapUv:j&&y(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(b||oe),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,vertexUv1s:ae,vertexUv2s:Z,vertexUv3s:Ye,pointsUvs:E.isPoints===!0&&!!M.attributes.uv&&(K||j),fog:!!P,useFog:m.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:E.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:_,morphTextureStride:X,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ne,useLegacyLights:r._useLegacyLights,decodeVideoTexture:K&&m.map.isVideoTexture===!0&&st.getTransfer(m.map.colorSpace)===dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Wt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Me&&m.extensions.derivatives===!0,extensionFragDepth:Me&&m.extensions.fragDepth===!0,extensionDrawBuffers:Me&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Me&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Me&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)x.push(g),x.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)})(x,m),(function(g,v){l.disableAll(),v.isWebGL2&&l.enable(0),v.supportsVertexTextures&&l.enable(1),v.instancing&&l.enable(2),v.instancingColor&&l.enable(3),v.matcap&&l.enable(4),v.envMap&&l.enable(5),v.normalMapObjectSpace&&l.enable(6),v.normalMapTangentSpace&&l.enable(7),v.clearcoat&&l.enable(8),v.iridescence&&l.enable(9),v.alphaTest&&l.enable(10),v.vertexColors&&l.enable(11),v.vertexAlphas&&l.enable(12),v.vertexUv1s&&l.enable(13),v.vertexUv2s&&l.enable(14),v.vertexUv3s&&l.enable(15),v.vertexTangents&&l.enable(16),v.anisotropy&&l.enable(17),v.alphaHash&&l.enable(18),v.batching&&l.enable(19),g.push(l.mask),l.disableAll(),v.fog&&l.enable(0),v.useFog&&l.enable(1),v.flatShading&&l.enable(2),v.logarithmicDepthBuffer&&l.enable(3),v.skinning&&l.enable(4),v.morphTargets&&l.enable(5),v.morphNormals&&l.enable(6),v.morphColors&&l.enable(7),v.premultipliedAlpha&&l.enable(8),v.shadowMapEnabled&&l.enable(9),v.useLegacyLights&&l.enable(10),v.doubleSided&&l.enable(11),v.flipSided&&l.enable(12),v.useDepthPacking&&l.enable(13),v.dithering&&l.enable(14),v.transmission&&l.enable(15),v.sheen&&l.enable(16),v.opaque&&l.enable(17),v.pointsUvs&&l.enable(18),v.decodeVideoTexture&&l.enable(19),g.push(l.mask)})(x,m),x.push(r.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()},getUniforms:function(m){let x=f[m.type],g;if(x){let v=_n[x];g=Ap.clone(v.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,x){let g;for(let v=0,E=o.length;v<E;v++){let P=o[v];if(P.cacheKey===x){g=P,++g.usedTimes;break}}return g===void 0&&(g=new Gf(r,x,m,s),o.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let x=o.indexOf(m);o[x]=o[o.length-1],o.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:o,dispose:function(){c.dispose()}}}function Wf(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Xf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function nu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function iu(){let r=[],e=0,t=[],n=[],i=[];function s(a,l,c,o,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:l,material:c,groupOrder:o,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=l,d.material=c,d.groupOrder=o,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,l,c,o,h,u){let d=s(a,l,c,o,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,l,c,o,h,u){let d=s(a,l,c,o,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,l=r.length;a<l;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,l){t.length>1&&t.sort(a||Xf),n.length>1&&n.sort(l||nu),i.length>1&&i.sort(l||nu)}}}function jf(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new iu,r.set(e,[i])):t>=n.length?(i=new iu,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function qf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Oe};break;case"SpotLight":t={position:new F,direction:new F,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new F,halfWidth:new F,halfHeight:new F}}return r[e.id]=t,t}}}var Yf=0;function Zf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Kf(r,e){let t=new qf,n=(function(){let c={};return{get:function(o){if(c[o.id]!==void 0)return c[o.id];let h;switch(o.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3}}return c[o.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,a=new Fe,l=new Fe;return{setup:function(c,o){let h=0,u=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,f=0,y=0,m=0,x=0,g=0,v=0,E=0,P=0,M=0,S=0;c.sort(Zf);let C=o===!0?Math.PI:1;for(let O=0,R=c.length;O<R;O++){let _=c[O],N=_.color,D=_.intensity,J=_.distance,te=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=N.r*D*C,u+=N.g*D*C,d+=N.b*D*C;else if(_.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(_.sh.coefficients[X],D);S++}else if(_.isDirectionalLight){let X=t.get(_);if(X.color.copy(_.color).multiplyScalar(_.intensity*C),_.castShadow){let k=_.shadow,G=n.get(_);G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=te,i.directionalShadowMatrix[p]=_.shadow.matrix,g++}i.directional[p]=X,p++}else if(_.isSpotLight){let X=t.get(_);X.position.setFromMatrixPosition(_.matrixWorld),X.color.copy(N).multiplyScalar(D*C),X.distance=J,X.coneCos=Math.cos(_.angle),X.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),X.decay=_.decay,i.spot[y]=X;let k=_.shadow;if(_.map&&(i.spotLightMap[P]=_.map,P++,k.updateMatrices(_),_.castShadow&&M++),i.spotLightMatrix[y]=k.matrix,_.castShadow){let G=n.get(_);G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=te,E++}y++}else if(_.isRectAreaLight){let X=t.get(_);X.color.copy(N).multiplyScalar(D),X.halfWidth.set(.5*_.width,0,0),X.halfHeight.set(0,.5*_.height,0),i.rectArea[m]=X,m++}else if(_.isPointLight){let X=t.get(_);if(X.color.copy(_.color).multiplyScalar(_.intensity*C),X.distance=_.distance,X.decay=_.decay,_.castShadow){let k=_.shadow,G=n.get(_);G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,G.shadowCameraNear=k.camera.near,G.shadowCameraFar=k.camera.far,i.pointShadow[f]=G,i.pointShadowMap[f]=te,i.pointShadowMatrix[f]=_.shadow.matrix,v++}i.point[f]=X,f++}else if(_.isHemisphereLight){let X=t.get(_);X.skyColor.copy(_.color).multiplyScalar(D*C),X.groundColor.copy(_.groundColor).multiplyScalar(D*C),i.hemi[x]=X,x++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;L.directionalLength===p&&L.pointLength===f&&L.spotLength===y&&L.rectAreaLength===m&&L.hemiLength===x&&L.numDirectionalShadows===g&&L.numPointShadows===v&&L.numSpotShadows===E&&L.numSpotMaps===P&&L.numLightProbes===S||(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=f,i.hemi.length=x,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=E+P-M,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,L.directionalLength=p,L.pointLength=f,L.spotLength=y,L.rectAreaLength=m,L.hemiLength=x,L.numDirectionalShadows=g,L.numPointShadows=v,L.numSpotShadows=E,L.numSpotMaps=P,L.numLightProbes=S,i.version=Yf++)},setupView:function(c,o){let h=0,u=0,d=0,p=0,f=0,y=o.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let g=c[m];if(g.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),h++}else if(g.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),d++}else if(g.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(y),l.identity(),a.copy(g.matrixWorld),a.premultiply(y),l.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(l),v.halfHeight.applyMatrix4(l),p++}else if(g.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(y),u++}else if(g.isHemisphereLight){let v=i.hemi[f];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(y),f++}}},state:i}}function ru(r,e){let t=new Kf(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function Jf(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new ru(r,e),t.set(n,[a])):i>=s.length?(a=new ru(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var ul=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $f(r,e,t){let n=new gr,i=new ge,s=new ge,a=new ct,l=new ul({depthPacking:3201}),c=new dl,o={},h=t.maxTextureSize,u={[Tn]:Wt,[Wt]:Tn,2:2},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new nt;f.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ce(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let x=this.type;function g(M,S){let C=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Bn(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(S,null,C,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(S,null,C,p,y,null)}function v(M,S,C,L){let O=null,R=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)O=R;else if(O=C.isPointLight===!0?c:l,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let _=O.uuid,N=S.uuid,D=o[_];D===void 0&&(D={},o[_]=D);let J=D[N];J===void 0&&(J=O.clone(),D[N]=J,S.addEventListener("dispose",P)),O=J}return O.visible=S.visible,O.wireframe=S.wireframe,O.side=L===Nn?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],O.alphaMap=S.alphaMap,O.alphaTest=S.alphaTest,O.map=S.map,O.clipShadows=S.clipShadows,O.clippingPlanes=S.clippingPlanes,O.clipIntersection=S.clipIntersection,O.displacementMap=S.displacementMap,O.displacementScale=S.displacementScale,O.displacementBias=S.displacementBias,O.wireframeLinewidth=S.wireframeLinewidth,O.linewidth=S.linewidth,C.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=C),O}function E(M,S,C,L,O){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===Nn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let _=e.update(M),N=M.material;if(Array.isArray(N)){let D=_.groups;for(let J=0,te=D.length;J<te;J++){let X=D[J],k=N[X.materialIndex];if(k&&k.visible){let G=v(M,k,L,O);M.onBeforeShadow(r,M,S,C,_,G,X),r.renderBufferDirect(C,null,_,G,M,X),M.onAfterShadow(r,M,S,C,_,G,X)}}}else if(N.visible){let D=v(M,N,L,O);M.onBeforeShadow(r,M,S,C,_,D,null),r.renderBufferDirect(C,null,_,D,M,null),M.onAfterShadow(r,M,S,C,_,D,null)}}let R=M.children;for(let _=0,N=R.length;_<N;_++)E(R[_],S,C,L,O)}function P(M){M.target.removeEventListener("dispose",P);for(let S in o){let C=o[S],L=M.target.uuid;L in C&&(C[L].dispose(),delete C[L])}}this.render=function(M,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let L=r.getRenderTarget(),O=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),_=r.state;_.setBlending(0),_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let N=x!==Nn&&this.type===Nn,D=x===Nn&&this.type!==Nn;for(let J=0,te=M.length;J<te;J++){let X=M[J],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let G=k.getFrameExtents();if(i.multiply(G),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/G.x),i.x=s.x*G.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/G.y),i.y=s.y*G.y,k.mapSize.y=s.y)),k.map===null||N===!0||D===!0){let K=this.type!==Nn?{minFilter:Rt,magFilter:Rt}:{};k.map!==null&&k.map.dispose(),k.map=new Bn(i.x,i.y,K),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();let z=k.getViewportCount();for(let K=0;K<z;K++){let fe=k.getViewport(K);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),_.viewport(a),k.updateMatrices(X,K),n=k.getFrustum(),E(S,C,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===Nn&&g(k,C),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(L,O,R)}}function Qf(r,e,t){let n=t.isWebGL2,i=new function(){let U=!1,pe=new ct,re=null,se=new ct(0,0,0,0);return{setMask:function(me){re===me||U||(r.colorMask(me,me,me,me),re=me)},setLocked:function(me){U=me},setClear:function(me,Se,Ee,Te,De){De===!0&&(me*=Te,Se*=Te,Ee*=Te),pe.set(me,Se,Ee,Te),se.equals(pe)===!1&&(r.clearColor(me,Se,Ee,Te),se.copy(pe))},reset:function(){U=!1,re=null,se.set(-1,0,0,0)}}},s=new function(){let U=!1,pe=null,re=null,se=null;return{setTest:function(me){me?B(r.DEPTH_TEST):b(r.DEPTH_TEST)},setMask:function(me){pe===me||U||(r.depthMask(me),pe=me)},setFunc:function(me){if(re!==me){switch(me){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}re=me}},setLocked:function(me){U=me},setClear:function(me){se!==me&&(r.clearDepth(me),se=me)},reset:function(){U=!1,pe=null,re=null,se=null}}},a=new function(){let U=!1,pe=null,re=null,se=null,me=null,Se=null,Ee=null,Te=null,De=null;return{setTest:function(_e){U||(_e?B(r.STENCIL_TEST):b(r.STENCIL_TEST))},setMask:function(_e){pe===_e||U||(r.stencilMask(_e),pe=_e)},setFunc:function(_e,Le,ke){re===_e&&se===Le&&me===ke||(r.stencilFunc(_e,Le,ke),re=_e,se=Le,me=ke)},setOp:function(_e,Le,ke){Se===_e&&Ee===Le&&Te===ke||(r.stencilOp(_e,Le,ke),Se=_e,Ee=Le,Te=ke)},setLocked:function(_e){U=_e},setClear:function(_e){De!==_e&&(r.clearStencil(_e),De=_e)},reset:function(){U=!1,pe=null,re=null,se=null,me=null,Se=null,Ee=null,Te=null,De=null}}},l=new WeakMap,c=new WeakMap,o={},h={},u=new WeakMap,d=[],p=null,f=!1,y=null,m=null,x=null,g=null,v=null,E=null,P=null,M=new Oe(0,0,0),S=0,C=!1,L=null,O=null,R=null,_=null,N=null,D=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,te=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),J=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),J=te>=2);let k=null,G={},z=r.getParameter(r.SCISSOR_BOX),K=r.getParameter(r.VIEWPORT),fe=new ct().fromArray(z),T=new ct().fromArray(K);function w(U,pe,re,se){let me=new Uint8Array(4),Se=r.createTexture();r.bindTexture(U,Se),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ee=0;Ee<re;Ee++)!n||U!==r.TEXTURE_3D&&U!==r.TEXTURE_2D_ARRAY?r.texImage2D(pe+Ee,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,me):r.texImage3D(pe,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,me);return Se}let H={};function B(U){o[U]!==!0&&(r.enable(U),o[U]=!0)}function b(U){o[U]!==!1&&(r.disable(U),o[U]=!1)}H[r.TEXTURE_2D]=w(r.TEXTURE_2D,r.TEXTURE_2D,1),H[r.TEXTURE_CUBE_MAP]=w(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(H[r.TEXTURE_2D_ARRAY]=w(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),H[r.TEXTURE_3D]=w(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),B(r.DEPTH_TEST),s.setFunc(3),Q(!1),oe(1),B(r.CULL_FACE),Y(0);let q={[Mi]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)q[103]=r.MIN,q[104]=r.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(q[103]=U.MIN_EXT,q[104]=U.MAX_EXT)}let V={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[qo]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Yo]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function Y(U,pe,re,se,me,Se,Ee,Te,De,_e){if(U!==0){if(f===!1&&(B(r.BLEND),f=!0),U===5)me=me||pe,Se=Se||re,Ee=Ee||se,pe===m&&me===v||(r.blendEquationSeparate(q[pe],q[me]),m=pe,v=me),re===x&&se===g&&Se===E&&Ee===P||(r.blendFuncSeparate(V[re],V[se],V[Se],V[Ee]),x=re,g=se,E=Se,P=Ee),Te.equals(M)!==!1&&De===S||(r.blendColor(Te.r,Te.g,Te.b,De),M.copy(Te),S=De),y=U,C=!1;else if(U!==y||_e!==C){if(m===Mi&&v===Mi||(r.blendEquation(r.FUNC_ADD),m=Mi,v=Mi),_e)switch(U){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U)}else switch(U){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U)}x=null,g=null,E=null,P=null,M.set(0,0,0),S=0,y=U,C=_e}}else f===!0&&(b(r.BLEND),f=!1)}function Q(U){L!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),L=U)}function oe(U){U!==0?(B(r.CULL_FACE),U!==O&&(U===1?r.cullFace(r.BACK):U===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):b(r.CULL_FACE),O=U}function ce(U,pe,re){U?(B(r.POLYGON_OFFSET_FILL),_===pe&&N===re||(r.polygonOffset(pe,re),_=pe,N=re)):b(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:B,disable:b,bindFramebuffer:function(U,pe){return h[U]!==pe&&(r.bindFramebuffer(U,pe),h[U]=pe,n&&(U===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=pe),U===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=pe)),!0)},drawBuffers:function(U,pe){let re=d,se=!1;if(U)if(re=u.get(pe),re===void 0&&(re=[],u.set(pe,re)),U.isWebGLMultipleRenderTargets){let me=U.texture;if(re.length!==me.length||re[0]!==r.COLOR_ATTACHMENT0){for(let Se=0,Ee=me.length;Se<Ee;Se++)re[Se]=r.COLOR_ATTACHMENT0+Se;re.length=me.length,se=!0}}else re[0]!==r.COLOR_ATTACHMENT0&&(re[0]=r.COLOR_ATTACHMENT0,se=!0);else re[0]!==r.BACK&&(re[0]=r.BACK,se=!0);se&&(t.isWebGL2?r.drawBuffers(re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(re))},useProgram:function(U){return p!==U&&(r.useProgram(U),p=U,!0)},setBlending:Y,setMaterial:function(U,pe){U.side===2?b(r.CULL_FACE):B(r.CULL_FACE);let re=U.side===Wt;pe&&(re=!re),Q(re),U.blending===1&&U.transparent===!1?Y(0):Y(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),i.setMask(U.colorWrite);let se=U.stencilWrite;a.setTest(se),se&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?B(r.SAMPLE_ALPHA_TO_COVERAGE):b(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Q,setCullFace:oe,setLineWidth:function(U){U!==R&&(J&&r.lineWidth(U),R=U)},setPolygonOffset:ce,setScissorTest:function(U){U?B(r.SCISSOR_TEST):b(r.SCISSOR_TEST)},activeTexture:function(U){U===void 0&&(U=r.TEXTURE0+D-1),k!==U&&(r.activeTexture(U),k=U)},bindTexture:function(U,pe,re){re===void 0&&(re=k===null?r.TEXTURE0+D-1:k);let se=G[re];se===void 0&&(se={type:void 0,texture:void 0},G[re]=se),se.type===U&&se.texture===pe||(k!==re&&(r.activeTexture(re),k=re),r.bindTexture(U,pe||H[U]),se.type=U,se.texture=pe)},unbindTexture:function(){let U=G[k];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},updateUBOMapping:function(U,pe){let re=c.get(pe);re===void 0&&(re=new WeakMap,c.set(pe,re));let se=re.get(U);se===void 0&&(se=r.getUniformBlockIndex(pe,U.name),re.set(U,se))},uniformBlockBinding:function(U,pe){let re=c.get(pe).get(U);l.get(pe)!==re&&(r.uniformBlockBinding(pe,re,U.__bindingPointIndex),l.set(pe,re))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}},scissor:function(U){fe.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),fe.copy(U))},viewport:function(U){T.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),T.copy(U))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},k=null,G={},h={},u=new WeakMap,d=[],p=null,f=!1,y=null,m=null,x=null,g=null,v=null,E=null,P=null,M=new Oe(0,0,0),S=0,C=!1,L=null,O=null,R=null,_=null,N=null,fe.set(0,0,r.canvas.width,r.canvas.height),T.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function em(r,e,t,n,i,s,a){let l=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,w){return p?new OffscreenCanvas(T,w):ns("canvas")}function y(T,w,H,B){let b=1;if((T.width>B||T.height>B)&&(b=B/Math.max(T.width,T.height)),b<1||w===!0){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let q=w?ya:Math.floor,V=q(b*T.width),Y=q(b*T.height);u===void 0&&(u=f(V,Y));let Q=H?f(V,Y):u;return Q.width=V,Q.height=Y,Q.getContext("2d").drawImage(T,0,0,V,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+V+"x"+Y+")."),Q}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T}return T}function m(T){return el(T.width)&&el(T.height)}function x(T,w){return T.generateMipmaps&&w&&T.minFilter!==Rt&&T.minFilter!==Bt}function g(T){r.generateMipmap(T)}function v(T,w,H,B,b=!1){if(l===!1)return w;if(T!==null){if(r[T]!==void 0)return r[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=w;if(w===r.RED&&(H===r.FLOAT&&(q=r.R32F),H===r.HALF_FLOAT&&(q=r.R16F),H===r.UNSIGNED_BYTE&&(q=r.R8)),w===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(q=r.R8UI),H===r.UNSIGNED_SHORT&&(q=r.R16UI),H===r.UNSIGNED_INT&&(q=r.R32UI),H===r.BYTE&&(q=r.R8I),H===r.SHORT&&(q=r.R16I),H===r.INT&&(q=r.R32I)),w===r.RG&&(H===r.FLOAT&&(q=r.RG32F),H===r.HALF_FLOAT&&(q=r.RG16F),H===r.UNSIGNED_BYTE&&(q=r.RG8)),w===r.RGBA){let V=b?pa:st.getTransfer(B);H===r.FLOAT&&(q=r.RGBA32F),H===r.HALF_FLOAT&&(q=r.RGBA16F),H===r.UNSIGNED_BYTE&&(q=V===dt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return q!==r.R16F&&q!==r.R32F&&q!==r.RG16F&&q!==r.RG32F&&q!==r.RGBA16F&&q!==r.RGBA32F||e.get("EXT_color_buffer_float"),q}function E(T,w,H){return x(T,H)===!0||T.isFramebufferTexture&&T.minFilter!==Rt&&T.minFilter!==Bt?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function P(T){return T===Rt||T===da||T===Yr?r.NEAREST:r.LINEAR}function M(T){let w=T.target;w.removeEventListener("dispose",M),(function(H){let B=n.get(H);if(B.__webglInit===void 0)return;let b=H.source,q=d.get(b);if(q){let V=q[B.__cacheKey];V.usedTimes--,V.usedTimes===0&&C(H),Object.keys(q).length===0&&d.delete(b)}n.remove(H)})(w),w.isVideoTexture&&h.delete(w)}function S(T){let w=T.target;w.removeEventListener("dispose",S),(function(H){let B=H.texture,b=n.get(H),q=n.get(B);if(q.__webglTexture!==void 0&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),H.depthTexture&&H.depthTexture.dispose(),H.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(b.__webglFramebuffer[V]))for(let Y=0;Y<b.__webglFramebuffer[V].length;Y++)r.deleteFramebuffer(b.__webglFramebuffer[V][Y]);else r.deleteFramebuffer(b.__webglFramebuffer[V]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[V])}else{if(Array.isArray(b.__webglFramebuffer))for(let V=0;V<b.__webglFramebuffer.length;V++)r.deleteFramebuffer(b.__webglFramebuffer[V]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let V=0;V<b.__webglColorRenderbuffer.length;V++)b.__webglColorRenderbuffer[V]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[V]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}if(H.isWebGLMultipleRenderTargets)for(let V=0,Y=B.length;V<Y;V++){let Q=n.get(B[V]);Q.__webglTexture&&(r.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(B[V])}n.remove(B),n.remove(H)})(w)}function C(T){let w=n.get(T);r.deleteTexture(w.__webglTexture);let H=T.source;delete d.get(H)[w.__cacheKey],a.memory.textures--}let L=0;function O(T,w){let H=n.get(T);if(T.isVideoTexture&&(function(B){let b=a.render.frame;h.get(B)!==b&&(h.set(B,b),B.update())})(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let B=T.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void te(H,T,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+w)}let R={[On]:r.REPEAT,[gn]:r.CLAMP_TO_EDGE,[es]:r.MIRRORED_REPEAT},_={[Rt]:r.NEAREST,[da]:r.NEAREST_MIPMAP_NEAREST,[Yr]:r.NEAREST_MIPMAP_LINEAR,[Bt]:r.LINEAR,[Xl]:r.LINEAR_MIPMAP_NEAREST,[zn]:r.LINEAR_MIPMAP_LINEAR},N={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function D(T,w,H){if(H?(r.texParameteri(T,r.TEXTURE_WRAP_S,R[w.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,R[w.wrapT]),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,R[w.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,_[w.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,_[w.minFilter])):(r.texParameteri(T,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(T,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),w.wrapS===gn&&w.wrapT===gn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(T,r.TEXTURE_MAG_FILTER,P(w.magFilter)),r.texParameteri(T,r.TEXTURE_MIN_FILTER,P(w.minFilter)),w.minFilter!==Rt&&w.minFilter!==Bt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,N[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===Rt||w.minFilter!==Yr&&w.minFilter!==zn||w.type===Un&&e.has("OES_texture_float_linear")===!1||l===!1&&w.type===ts&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(r.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function J(T,w){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",M));let B=w.source,b=d.get(B);b===void 0&&(b={},d.set(B,b));let q=(function(V){let Y=[];return Y.push(V.wrapS),Y.push(V.wrapT),Y.push(V.wrapR||0),Y.push(V.magFilter),Y.push(V.minFilter),Y.push(V.anisotropy),Y.push(V.internalFormat),Y.push(V.format),Y.push(V.type),Y.push(V.generateMipmaps),Y.push(V.premultiplyAlpha),Y.push(V.flipY),Y.push(V.unpackAlignment),Y.push(V.colorSpace),Y.join()})(w);if(q!==T.__cacheKey){b[q]===void 0&&(b[q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),b[q].usedTimes++;let V=b[T.__cacheKey];V!==void 0&&(b[T.__cacheKey].usedTimes--,V.usedTimes===0&&C(w)),T.__cacheKey=q,T.__webglTexture=b[q].texture}return H}function te(T,w,H){let B=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(B=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(B=r.TEXTURE_3D);let b=J(T,w),q=w.source;t.bindTexture(B,T.__webglTexture,r.TEXTURE0+H);let V=n.get(q);if(q.version!==V.__version||b===!0){t.activeTexture(r.TEXTURE0+H);let Y=st.getPrimaries(st.workingColorSpace),Q=w.colorSpace===Mn?null:st.getPrimaries(w.colorSpace),oe=w.colorSpace===Mn||Y===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ce=(function(Le){return!l&&(Le.wrapS!==gn||Le.wrapT!==gn||Le.minFilter!==Rt&&Le.minFilter!==Bt)})(w)&&m(w.image)===!1,U=y(w.image,ce,!1,i.maxTextureSize);U=fe(w,U);let pe=m(U)||l,re=s.convert(w.format,w.colorSpace),se,me=s.convert(w.type),Se=v(w.internalFormat,re,me,w.colorSpace,w.isVideoTexture);D(B,w,pe);let Ee=w.mipmaps,Te=l&&w.isVideoTexture!==!0&&Se!==ku,De=V.__version===void 0||b===!0,_e=E(w,U,pe);if(w.isDepthTexture)Se=r.DEPTH_COMPONENT,l?Se=w.type===Un?r.DEPTH_COMPONENT32F:w.type===ni?r.DEPTH_COMPONENT24:w.type===Ti?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:w.type===Un&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===wi&&Se===r.DEPTH_COMPONENT&&w.type!==jl&&w.type!==ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=ni,me=s.convert(w.type)),w.format===ur&&Se===r.DEPTH_COMPONENT&&(Se=r.DEPTH_STENCIL,w.type!==Ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Ti,me=s.convert(w.type))),De&&(Te?t.texStorage2D(r.TEXTURE_2D,1,Se,U.width,U.height):t.texImage2D(r.TEXTURE_2D,0,Se,U.width,U.height,0,re,me,null));else if(w.isDataTexture)if(Ee.length>0&&pe){Te&&De&&t.texStorage2D(r.TEXTURE_2D,_e,Se,Ee[0].width,Ee[0].height);for(let Le=0,ke=Ee.length;Le<ke;Le++)se=Ee[Le],Te?t.texSubImage2D(r.TEXTURE_2D,Le,0,0,se.width,se.height,re,me,se.data):t.texImage2D(r.TEXTURE_2D,Le,Se,se.width,se.height,0,re,me,se.data);w.generateMipmaps=!1}else Te?(De&&t.texStorage2D(r.TEXTURE_2D,_e,Se,U.width,U.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,U.width,U.height,re,me,U.data)):t.texImage2D(r.TEXTURE_2D,0,Se,U.width,U.height,0,re,me,U.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Te&&De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,_e,Se,Ee[0].width,Ee[0].height,U.depth);for(let Le=0,ke=Ee.length;Le<ke;Le++)se=Ee[Le],w.format!==yn?re!==null?Te?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Le,0,0,0,se.width,se.height,U.depth,re,se.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Le,Se,se.width,se.height,U.depth,0,se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?t.texSubImage3D(r.TEXTURE_2D_ARRAY,Le,0,0,0,se.width,se.height,U.depth,re,me,se.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Le,Se,se.width,se.height,U.depth,0,re,me,se.data)}else{Te&&De&&t.texStorage2D(r.TEXTURE_2D,_e,Se,Ee[0].width,Ee[0].height);for(let Le=0,ke=Ee.length;Le<ke;Le++)se=Ee[Le],w.format!==yn?re!==null?Te?t.compressedTexSubImage2D(r.TEXTURE_2D,Le,0,0,se.width,se.height,re,se.data):t.compressedTexImage2D(r.TEXTURE_2D,Le,Se,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?t.texSubImage2D(r.TEXTURE_2D,Le,0,0,se.width,se.height,re,me,se.data):t.texImage2D(r.TEXTURE_2D,Le,Se,se.width,se.height,0,re,me,se.data)}else if(w.isDataArrayTexture)Te?(De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,_e,Se,U.width,U.height,U.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,re,me,U.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,Se,U.width,U.height,U.depth,0,re,me,U.data);else if(w.isData3DTexture)Te?(De&&t.texStorage3D(r.TEXTURE_3D,_e,Se,U.width,U.height,U.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,re,me,U.data)):t.texImage3D(r.TEXTURE_3D,0,Se,U.width,U.height,U.depth,0,re,me,U.data);else if(w.isFramebufferTexture){if(De)if(Te)t.texStorage2D(r.TEXTURE_2D,_e,Se,U.width,U.height);else{let Le=U.width,ke=U.height;for(let ot=0;ot<_e;ot++)t.texImage2D(r.TEXTURE_2D,ot,Se,Le,ke,0,re,me,null),Le>>=1,ke>>=1}}else if(Ee.length>0&&pe){Te&&De&&t.texStorage2D(r.TEXTURE_2D,_e,Se,Ee[0].width,Ee[0].height);for(let Le=0,ke=Ee.length;Le<ke;Le++)se=Ee[Le],Te?t.texSubImage2D(r.TEXTURE_2D,Le,0,0,re,me,se):t.texImage2D(r.TEXTURE_2D,Le,Se,re,me,se);w.generateMipmaps=!1}else Te?(De&&t.texStorage2D(r.TEXTURE_2D,_e,Se,U.width,U.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,re,me,U)):t.texImage2D(r.TEXTURE_2D,0,Se,re,me,U);x(w,pe)&&g(B),V.__version=q.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function X(T,w,H,B,b,q){let V=s.convert(H.format,H.colorSpace),Y=s.convert(H.type),Q=v(H.internalFormat,V,Y,H.colorSpace);if(!n.get(w).__hasExternalTextures){let oe=Math.max(1,w.width>>q),ce=Math.max(1,w.height>>q);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?t.texImage3D(b,q,Q,oe,ce,w.depth,0,V,Y,null):t.texImage2D(b,q,Q,oe,ce,0,V,Y,null)}t.bindFramebuffer(r.FRAMEBUFFER,T),K(w)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,B,b,n.get(H).__webglTexture,0,z(w)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,B,b,n.get(H).__webglTexture,q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function k(T,w,H){if(r.bindRenderbuffer(r.RENDERBUFFER,T),w.depthBuffer&&!w.stencilBuffer){let B=l===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(H||K(w)){let b=w.depthTexture;b&&b.isDepthTexture&&(b.type===Un?B=r.DEPTH_COMPONENT32F:b.type===ni&&(B=r.DEPTH_COMPONENT24));let q=z(w);K(w)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,q,B,w.width,w.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,q,B,w.width,w.height)}else r.renderbufferStorage(r.RENDERBUFFER,B,w.width,w.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,T)}else if(w.depthBuffer&&w.stencilBuffer){let B=z(w);H&&K(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,B,r.DEPTH24_STENCIL8,w.width,w.height):K(w)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,B,r.DEPTH24_STENCIL8,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,T)}else{let B=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let b=0;b<B.length;b++){let q=B[b],V=s.convert(q.format,q.colorSpace),Y=s.convert(q.type),Q=v(q.internalFormat,V,Y,q.colorSpace),oe=z(w);H&&K(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,Q,w.width,w.height):K(w)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe,Q,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Q,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function G(T){let w=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");(function(B,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,B),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(b.depthTexture).__webglTexture&&b.depthTexture.image.width===b.width&&b.depthTexture.image.height===b.height||(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let q=n.get(b.depthTexture).__webglTexture,V=z(b);if(b.depthTexture.format===wi)K(b)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,q,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,q,0);else{if(b.depthTexture.format!==ur)throw new Error("Unknown depthTexture format");K(b)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,q,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,q,0)}})(w.__webglFramebuffer,T)}else if(H){w.__webglDepthbuffer=[];for(let B=0;B<6;B++)t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[B]),w.__webglDepthbuffer[B]=r.createRenderbuffer(),k(w.__webglDepthbuffer[B],T,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=r.createRenderbuffer(),k(w.__webglDepthbuffer,T,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function z(T){return Math.min(i.maxSamples,T.samples)}function K(T){let w=n.get(T);return l&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fe(T,w){let H=T.colorSpace,B=T.format,b=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===$o||H!==bt&&H!==Mn&&(st.getTransfer(H)===dt?l===!1?e.has("EXT_sRGB")===!0&&B===yn?(T.format=$o,T.minFilter=Bt,T.generateMipmaps=!1):w=xa.sRGBToLinear(w):B===yn&&b===Si||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}this.allocateTextureUnit=function(){let T=L;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),L+=1,T},this.resetTextureUnits=function(){L=0},this.setTexture2D=O,this.setTexture2DArray=function(T,w){let H=n.get(T);T.version>0&&H.__version!==T.version?te(H,T,w):t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(T,w){let H=n.get(T);T.version>0&&H.__version!==T.version?te(H,T,w):t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(T,w){let H=n.get(T);T.version>0&&H.__version!==T.version?(function(B,b,q){if(b.image.length!==6)return;let V=J(B,b),Y=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+q);let Q=n.get(Y);if(Y.version!==Q.__version||V===!0){t.activeTexture(r.TEXTURE0+q);let oe=st.getPrimaries(st.workingColorSpace),ce=b.colorSpace===Mn?null:st.getPrimaries(b.colorSpace),U=b.colorSpace===Mn||oe===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let pe=b.isCompressedTexture||b.image[0].isCompressedTexture,re=b.image[0]&&b.image[0].isDataTexture,se=[];for(let Pe=0;Pe<6;Pe++)se[Pe]=pe||re?re?b.image[Pe].image:b.image[Pe]:y(b.image[Pe],!1,!0,i.maxCubemapSize),se[Pe]=fe(b,se[Pe]);let me=se[0],Se=m(me)||l,Ee=s.convert(b.format,b.colorSpace),Te=s.convert(b.type),De=v(b.internalFormat,Ee,Te,b.colorSpace),_e=l&&b.isVideoTexture!==!0,Le=Q.__version===void 0||V===!0,ke,ot=E(b,me,Se);if(D(r.TEXTURE_CUBE_MAP,b,Se),pe){_e&&Le&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ot,De,me.width,me.height);for(let Pe=0;Pe<6;Pe++){ke=se[Pe].mipmaps;for(let Ge=0;Ge<ke.length;Ge++){let Xe=ke[Ge];b.format!==yn?Ee!==null?_e?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge,0,0,Xe.width,Xe.height,Ee,Xe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge,De,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge,0,0,Xe.width,Xe.height,Ee,Te,Xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge,De,Xe.width,Xe.height,0,Ee,Te,Xe.data)}}}else{ke=b.mipmaps,_e&&Le&&(ke.length>0&&ot++,t.texStorage2D(r.TEXTURE_CUBE_MAP,ot,De,se[0].width,se[0].height));for(let Pe=0;Pe<6;Pe++)if(re){_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,se[Pe].width,se[Pe].height,Ee,Te,se[Pe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,De,se[Pe].width,se[Pe].height,0,Ee,Te,se[Pe].data);for(let Ge=0;Ge<ke.length;Ge++){let Xe=ke[Ge].image[Pe].image;_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge+1,0,0,Xe.width,Xe.height,Ee,Te,Xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge+1,De,Xe.width,Xe.height,0,Ee,Te,Xe.data)}}else{_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ee,Te,se[Pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,De,Ee,Te,se[Pe]);for(let Ge=0;Ge<ke.length;Ge++){let Xe=ke[Ge];_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge+1,0,0,Ee,Te,Xe.image[Pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge+1,De,Ee,Te,Xe.image[Pe])}}}x(b,Se)&&g(r.TEXTURE_CUBE_MAP),Q.__version=Y.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version})(H,T,w):t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(T,w,H){let B=n.get(T);w!==void 0&&X(B.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&G(T)},this.setupRenderTarget=function(T){let w=T.texture,H=n.get(T),B=n.get(w);T.addEventListener("dispose",S),T.isWebGLMultipleRenderTargets!==!0&&(B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture()),B.__version=w.version,a.memory.textures++);let b=T.isWebGLCubeRenderTarget===!0,q=T.isWebGLMultipleRenderTargets===!0,V=m(T)||l;if(b){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(l&&w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let Q=0;Q<w.mipmaps.length;Q++)H.__webglFramebuffer[Y][Q]=r.createFramebuffer()}else H.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(l&&w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)H.__webglFramebuffer[Y]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(q)if(i.drawBuffers){let Y=T.texture;for(let Q=0,oe=Y.length;Q<oe;Q++){let ce=n.get(Y[Q]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&T.samples>0&&K(T)===!1){let Y=q?w:[w];H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<Y.length;Q++){let oe=Y[Q];H.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let ce=s.convert(oe.format,oe.colorSpace),U=s.convert(oe.type),pe=v(oe.internalFormat,ce,U,oe.colorSpace,T.isXRRenderTarget===!0),re=z(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,re,pe,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),k(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(b){t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture),D(r.TEXTURE_CUBE_MAP,w,V);for(let Y=0;Y<6;Y++)if(l&&w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)X(H.__webglFramebuffer[Y][Q],T,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Q);else X(H.__webglFramebuffer[Y],T,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);x(w,V)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(q){let Y=T.texture;for(let Q=0,oe=Y.length;Q<oe;Q++){let ce=Y[Q],U=n.get(ce);t.bindTexture(r.TEXTURE_2D,U.__webglTexture),D(r.TEXTURE_2D,ce,V),X(H.__webglFramebuffer,T,ce,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,0),x(ce,V)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let Y=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(l?Y=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Y,B.__webglTexture),D(Y,w,V),l&&w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)X(H.__webglFramebuffer[Q],T,w,r.COLOR_ATTACHMENT0,Y,Q);else X(H.__webglFramebuffer,T,w,r.COLOR_ATTACHMENT0,Y,0);x(w,V)&&g(Y),t.unbindTexture()}T.depthBuffer&&G(T)},this.updateRenderTargetMipmap=function(T){let w=m(T)||l,H=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let B=0,b=H.length;B<b;B++){let q=H[B];if(x(q,w)){let V=T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Y=n.get(q).__webglTexture;t.bindTexture(V,Y),g(V),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(l&&T.samples>0&&K(T)===!1){let w=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],H=T.width,B=T.height,b=r.COLOR_BUFFER_BIT,q=[],V=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=n.get(T),Q=T.isWebGLMultipleRenderTargets===!0;if(Q)for(let oe=0;oe<w.length;oe++)t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let oe=0;oe<w.length;oe++){q.push(r.COLOR_ATTACHMENT0+oe),T.depthBuffer&&q.push(V);let ce=Y.__ignoreDepthValues!==void 0&&Y.__ignoreDepthValues;if(ce===!1&&(T.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),Q&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Y.__webglColorRenderbuffer[oe]),ce===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[V]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[V])),Q){let U=n.get(w[oe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,U,0)}r.blitFramebuffer(0,0,H,B,0,0,H,B,b,r.NEAREST),o&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,q)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let oe=0;oe<w.length;oe++){t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.RENDERBUFFER,Y.__webglColorRenderbuffer[oe]);let ce=n.get(w[oe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.TEXTURE_2D,ce,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=X,this.useMultisampledRTT=K}function tm(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,l=st.getTransfer(s);if(i===Si)return r.UNSIGNED_BYTE;if(i===Uu)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ou)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===jl)return r.UNSIGNED_SHORT;if(i===Du)return r.INT;if(i===ni)return r.UNSIGNED_INT;if(i===Un)return r.FLOAT;if(i===ts)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===yn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===wi)return r.DEPTH_COMPONENT;if(i===ur)return r.DEPTH_STENCIL;if(i===$o)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===zu)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Bu)return r.RG_INTEGER;if(i===Fu)return r.RGBA_INTEGER;if(i===lo||i===co||i===ho||i===uo)if(l===dt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===lo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ho)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===lo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ho)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===jc||i===qc||i===Yc||i===Zc){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===jc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===ku)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===Kc||i===Jc){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Kc)return l===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Jc)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===$c||i===Qc||i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===$c)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qc)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eh)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===th)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nh)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ih)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rh)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sh)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ah)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oh)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lh)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ch)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hh)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uh)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===po||i===dh||i===ph){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===po)return l===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ph)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===fh||i===mh||i===gh){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===po)return a.COMPRESSED_RED_RGTC1_EXT;if(i===fh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===Ti?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var pl=class extends vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Be=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),x=this._getHandJoint(o,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;o.inputState.pinching&&d>p+f?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=p-f&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return l!==null&&(l.visible=i!==null),c!==null&&(c.visible=s!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fl=class extends ai{constructor(e,t){super();let n=this,i=null,s=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,d=null,p=null,f=null,y=t.getContextAttributes(),m=null,x=null,g=[],v=[],E=new ge,P=null,M=new vt;M.layers.enable(1),M.viewport=new ct;let S=new vt;S.layers.enable(2),S.viewport=new ct;let C=[M,S],L=new pl;L.layers.enable(1),L.layers.enable(2);let O=null,R=null;function _(z){let K=v.indexOf(z.inputSource);if(K===-1)return;let fe=g[K];fe!==void 0&&(fe.update(z.inputSource,z.frame,o||a),fe.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){i.removeEventListener("select",_),i.removeEventListener("selectstart",_),i.removeEventListener("selectend",_),i.removeEventListener("squeeze",_),i.removeEventListener("squeezestart",_),i.removeEventListener("squeezeend",_),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",D);for(let z=0;z<g.length;z++){let K=v[z];K!==null&&(v[z]=null,g[z].disconnect(K))}O=null,R=null,e.setRenderTarget(m),p=null,d=null,u=null,i=null,x=null,G.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function D(z){for(let K=0;K<z.removed.length;K++){let fe=z.removed[K],T=v.indexOf(fe);T>=0&&(v[T]=null,g[T].disconnect(fe))}for(let K=0;K<z.added.length;K++){let fe=z.added[K],T=v.indexOf(fe);if(T===-1){for(let H=0;H<g.length;H++){if(H>=v.length){v.push(fe),T=H;break}if(v[H]===null){v[H]=fe,T=H;break}}if(T===-1)break}let w=g[T];w&&w.connect(fe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=g[z];return K===void 0&&(K=new Jr,g[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=g[z];return K===void 0&&(K=new Jr,g[z]=K),K.getGripSpace()},this.getHand=function(z){let K=g[z];return K===void 0&&(K=new Jr,g[z]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){l=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(z){o=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",_),i.addEventListener("selectstart",_),i.addEventListener("selectend",_),i.addEventListener("squeeze",_),i.addEventListener("squeezestart",_),i.addEventListener("squeezeend",_),i.addEventListener("end",N),i.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:i.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Bn(p.framebufferWidth,p.framebufferHeight,{format:yn,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let K=null,fe=null,T=null;y.depth&&(T=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=y.stencil?ur:wi,fe=y.stencil?Ti:ni);let w={colorFormat:t.RGBA8,depthFormat:T,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(w),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Bn(d.textureWidth,d.textureHeight,{format:yn,type:Si,depthTexture:new Ea(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await i.requestReferenceSpace(l),G.setContext(i),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let J=new F,te=new F;function X(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;L.near=S.near=M.near=z.near,L.far=S.far=M.far=z.far,O===L.near&&R===L.far||(i.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,R=L.far);let K=z.parent,fe=L.cameras;X(L,K);for(let T=0;T<fe.length;T++)X(fe[T],K);fe.length===2?(function(T,w,H){J.setFromMatrixPosition(w.matrixWorld),te.setFromMatrixPosition(H.matrixWorld);let B=J.distanceTo(te),b=w.projectionMatrix.elements,q=H.projectionMatrix.elements,V=b[14]/(b[10]-1),Y=b[14]/(b[10]+1),Q=(b[9]+1)/b[5],oe=(b[9]-1)/b[5],ce=(b[8]-1)/b[0],U=(q[8]+1)/q[0],pe=V*ce,re=V*U,se=B/(-ce+U),me=se*-ce;w.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(me),T.translateZ(se),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert();let Se=V+se,Ee=Y+se,Te=pe-me,De=re+(B-me),_e=Q*Y/Ee*Se,Le=oe*Y/Ee*Se;T.projectionMatrix.makePerspective(Te,De,_e,Le,Se,Ee),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()})(L,M,S):L.projectionMatrix.copy(M.projectionMatrix),(function(T,w,H){H===null?T.matrix.copy(w.matrixWorld):(T.matrix.copy(H.matrixWorld),T.matrix.invert(),T.matrix.multiply(w.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*fr*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(z,L,K)},this.getCamera=function(){return L},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)};let k=null,G=new qu;G.setAnimationLoop((function(z,K){if(h=K.getViewerPose(o||a),f=K,h!==null){let fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let T=!1;fe.length!==L.cameras.length&&(L.cameras.length=0,T=!0);for(let w=0;w<fe.length;w++){let H=fe[w],B=null;if(p!==null)B=p.getViewport(H);else{let q=u.getViewSubImage(d,H);B=q.viewport,w===0&&(e.setRenderTargetTextures(x,q.colorTexture,d.ignoreDepthValues?void 0:q.depthStencilTexture),e.setRenderTarget(x))}let b=C[w];b===void 0&&(b=new vt,b.layers.enable(w),b.viewport=new ct,C[w]=b),b.matrix.fromArray(H.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.projectionMatrix.fromArray(H.projectionMatrix),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),b.viewport.set(B.x,B.y,B.width,B.height),w===0&&(L.matrix.copy(b.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),T===!0&&L.cameras.push(b)}}for(let fe=0;fe<g.length;fe++){let T=v[fe],w=g[fe];T!==null&&w!==void 0&&w.update(T,K,o||a)}k&&k(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),f=null})),this.setAnimationLoop=function(z){k=z},this.dispose=function(){}}};function im(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Wt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Wt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let l=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*l,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,ju(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,l,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(o,h){h.gradientMap&&(o.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(o,h){o.specular.value.copy(h.specular),o.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(o,h){o.metalness.value=h.metalness,h.metalnessMap&&(o.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,o.metalnessMapTransform)),o.roughness.value=h.roughness,h.roughnessMap&&(o.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,o.roughnessMapTransform)),e.get(h).envMap&&(o.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(o,h,u){o.ior.value=h.ior,h.sheen>0&&(o.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),o.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(o.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,o.sheenColorMapTransform)),h.sheenRoughnessMap&&(o.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,o.sheenRoughnessMapTransform))),h.clearcoat>0&&(o.clearcoat.value=h.clearcoat,o.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(o.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,o.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(o.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,o.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(o.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,o.clearcoatNormalMapTransform),o.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Wt&&o.clearcoatNormalScale.value.negate())),h.iridescence>0&&(o.iridescence.value=h.iridescence,o.iridescenceIOR.value=h.iridescenceIOR,o.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],o.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(o.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,o.iridescenceMapTransform)),h.iridescenceThicknessMap&&(o.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,o.iridescenceThicknessMapTransform))),h.transmission>0&&(o.transmission.value=h.transmission,o.transmissionSamplerMap.value=u.texture,o.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(o.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,o.transmissionMapTransform)),o.thickness.value=h.thickness,h.thicknessMap&&(o.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,o.thicknessMapTransform)),o.attenuationDistance.value=h.attenuationDistance,o.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(o.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(o.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,o.anisotropyMapTransform))),o.specularIntensity.value=h.specularIntensity,o.specularColor.value.copy(h.specularColor),h.specularColorMap&&(o.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,o.specularColorMapTransform)),h.specularIntensityMap&&(o.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,o.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(o,h){h.matcap&&(o.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(o,h){let u=e.get(h).light;o.referencePosition.value.setFromMatrixPosition(u.matrixWorld),o.nearDistance.value=u.shadow.camera.near,o.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(o,h){o.diffuse.value.copy(h.color),o.opacity.value=h.opacity,h.map&&(o.map.value=h.map,t(h.map,o.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(o,h){o.dashSize.value=h.dashSize,o.totalSize.value=h.dashSize+h.gapSize,o.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(o,h,u,d){o.diffuse.value.copy(h.color),o.opacity.value=h.opacity,o.size.value=h.size*u,o.scale.value=.5*d,h.map&&(o.map.value=h.map,t(h.map,o.uvTransform)),h.alphaMap&&(o.alphaMap.value=h.alphaMap,t(h.alphaMap,o.alphaMapTransform)),h.alphaTest>0&&(o.alphaTest.value=h.alphaTest)})(i,s,a,l):s.isSpriteMaterial?(function(o,h){o.diffuse.value.copy(h.color),o.opacity.value=h.opacity,o.rotation.value=h.rotation,h.map&&(o.map.value=h.map,t(h.map,o.mapTransform)),h.alphaMap&&(o.alphaMap.value=h.alphaMap,t(h.alphaMap,o.alphaMapTransform)),h.alphaTest>0&&(o.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function rm(r,e,t,n){let i={},s={},a=[],l=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(u,d,p,f){let y=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let x=f[m];if(typeof y=="number"||typeof y=="boolean"){if(x!==y)return f[m]=y,!0}else if(x.equals(y)===!1)return x.copy(y),!0}return!1}function o(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let x=m.uniforms,g=0,v=16;for(let P=0,M=x.length;P<M;P++){let S=Array.isArray(x[P])?x[P]:[x[P]];for(let C=0,L=S.length;C<L;C++){let O=S[C],R=Array.isArray(O.value)?O.value:[O.value];for(let _=0,N=R.length;_<N;_++){let D=o(R[_]),J=g%v;J!==0&&v-J<D.boundary&&(g+=v-J),O.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=g,g+=D.storage}}}let E=g%v;E>0&&(g+=v-E),m.__size=g,m.__cache={}})(u),p=(function(m){let x=(function(){for(let P=0;P<l;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=x;let g=r.createBuffer(),v=m.__size,E=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,v,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,g),g})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let y=e.render.frame;s[u.id]!==y&&((function(m){let x=i[m.id],g=m.uniforms,v=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let E=0,P=g.length;E<P;E++){let M=Array.isArray(g[E])?g[E]:[g[E]];for(let S=0,C=M.length;S<C;S++){let L=M[S];if(c(L,E,S,v)===!0){let O=L.__offset,R=Array.isArray(L.value)?L.value:[L.value],_=0;for(let N=0;N<R.length;N++){let D=R[N],J=o(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,r.bufferSubData(r.UNIFORM_BUFFER,O+_,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,_),_+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=y)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var xr=class{constructor(e={}){let{canvas:t=dp(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),f=new Int32Array(4),y=null,m=null,x=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this._useLegacyLights=!1,this.toneMapping=ri,this.toneMappingExposure=1;let v=this,E=!1,P=0,M=0,S=null,C=-1,L=null,O=new ct,R=new ct,_=null,N=new Oe(0),D=0,J=t.width,te=t.height,X=1,k=null,G=null,z=new ct(0,0,J,te),K=new ct(0,0,J,te),fe=!1,T=new gr,w=!1,H=!1,B=null,b=new Fe,q=new ge,V=new F,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Q(){return S===null?X:1}let oe,ce,U,pe,re,se,me,Se,Ee,Te,De,_e,Le,ke,ot,Pe,Ge,Xe,I,j,ne,ve,Me,ae,Z=n;function Ye(W,le){for(let he=0;he<W.length;he++){let ye=W[he],ue=t.getContext(ye,le);if(ue!==null)return ue}return null}try{let W={alpha:!0,depth:i,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",yt,!1),t.addEventListener("webglcontextcreationerror",Zt,!1),Z===null){let le=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&le.shift(),Z=Ye(le,W),Z===null)throw Ye(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Z.getShaderPrecisionFormat===void 0&&(Z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(W){throw console.error("THREE.WebGLRenderer: "+W.message),W}function Ne(){oe=new Bp(Z),ce=new Dp(Z,oe,e),oe.init(ce),ve=new tm(Z,oe,ce),U=new Qf(Z,oe,ce),pe=new Gp(Z),re=new Wf,se=new em(Z,oe,U,re,ce,ve,pe),me=new Op(v),Se=new zp(v),Ee=new Lp(Z,ce),Me=new Ip(Z,oe,Ee,ce),Te=new Fp(Z,Ee,pe,Me),De=new Xp(Z,Te,Ee,pe),I=new Wp(Z,ce,se),Pe=new Up(re),_e=new Vf(v,me,Se,oe,ce,Me,Pe),Le=new im(v,re),ke=new jf,ot=new Jf(oe,ce),Xe=new Pp(v,me,Se,U,De,d,c),Ge=new $f(v,De,ce),ae=new rm(Z,pe,ce,U),j=new Np(Z,oe,pe,ce),ne=new kp(Z,oe,pe,ce),pe.programs=_e.programs,v.capabilities=ce,v.extensions=oe,v.properties=re,v.renderLists=ke,v.shadowMap=Ge,v.state=U,v.info=pe}Ne();let ze=new fl(v,Z);function tt(W){W.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let W=pe.autoReset,le=Ge.enabled,he=Ge.autoUpdate,ye=Ge.needsUpdate,ue=Ge.type;Ne(),pe.autoReset=W,Ge.enabled=le,Ge.autoUpdate=he,Ge.needsUpdate=ye,Ge.type=ue}function Zt(W){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function pi(W){let le=W.target;le.removeEventListener("dispose",pi),(function(he){(function(ye){let ue=re.get(ye).programs;ue!==void 0&&(ue.forEach((function(we){_e.releaseProgram(we)})),ye.isShaderMaterial&&_e.releaseShaderCache(ye))})(he),re.remove(he)})(le)}function cn(W,le,he){W.transparent===!0&&W.side===2&&W.forceSinglePass===!1?(W.side=Wt,W.needsUpdate=!0,hn(W,le,he),W.side=Tn,W.needsUpdate=!0,hn(W,le,he),W.side=2):hn(W,le,he)}this.xr=ze,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let W=oe.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){let W=oe.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(W){W!==void 0&&(X=W,this.setSize(J,te,!1))},this.getSize=function(W){return W.set(J,te)},this.setSize=function(W,le,he=!0){ze.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(J=W,te=le,t.width=Math.floor(W*X),t.height=Math.floor(le*X),he===!0&&(t.style.width=W+"px",t.style.height=le+"px"),this.setViewport(0,0,W,le))},this.getDrawingBufferSize=function(W){return W.set(J*X,te*X).floor()},this.setDrawingBufferSize=function(W,le,he){J=W,te=le,X=he,t.width=Math.floor(W*he),t.height=Math.floor(le*he),this.setViewport(0,0,W,le)},this.getCurrentViewport=function(W){return W.copy(O)},this.getViewport=function(W){return W.copy(z)},this.setViewport=function(W,le,he,ye){W.isVector4?z.set(W.x,W.y,W.z,W.w):z.set(W,le,he,ye),U.viewport(O.copy(z).multiplyScalar(X).floor())},this.getScissor=function(W){return W.copy(K)},this.setScissor=function(W,le,he,ye){W.isVector4?K.set(W.x,W.y,W.z,W.w):K.set(W,le,he,ye),U.scissor(R.copy(K).multiplyScalar(X).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(W){U.setScissorTest(fe=W)},this.setOpaqueSort=function(W){k=W},this.setTransparentSort=function(W){G=W},this.getClearColor=function(W){return W.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(W=!0,le=!0,he=!0){let ye=0;if(W){let ue=!1;if(S!==null){let we=S.texture.format;ue=we===Fu||we===Bu||we===zu}if(ue){let we=S.texture.type,A=we===Si||we===ni||we===jl||we===Ti||we===Uu||we===Ou,ee=Xe.getClearColor(),$=Xe.getClearAlpha(),ie=ee.r,de=ee.g,Ae=ee.b;A?(p[0]=ie,p[1]=de,p[2]=Ae,p[3]=$,Z.clearBufferuiv(Z.COLOR,0,p)):(f[0]=ie,f[1]=de,f[2]=Ae,f[3]=$,Z.clearBufferiv(Z.COLOR,0,f))}else ye|=Z.COLOR_BUFFER_BIT}le&&(ye|=Z.DEPTH_BUFFER_BIT),he&&(ye|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",Zt,!1),ke.dispose(),ot.dispose(),re.dispose(),me.dispose(),Se.dispose(),De.dispose(),Me.dispose(),ae.dispose(),_e.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Nr),ze.removeEventListener("sessionend",Dr),B&&(B.dispose(),B=null),Dt.stop()},this.renderBufferDirect=function(W,le,he,ye,ue,we){le===null&&(le=Y);let A=ue.isMesh&&ue.matrixWorld.determinant()<0,ee=(function(rt,We,$e,Ve,Qe){We.isScene!==!0&&(We=Y),se.resetTextureUnits();let qn=We.fog,Yn=Ve.isMeshStandardMaterial?We.environment:null,Zd=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:bt,Ps=(Ve.isMeshStandardMaterial?Se:me).get(Ve.envMap||Yn),Kd=Ve.vertexColors===!0&&!!$e.attributes.color&&$e.attributes.color.itemSize===4,Jd=!!$e.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),$d=!!$e.morphAttributes.position,Qd=!!$e.morphAttributes.normal,ep=!!$e.morphAttributes.color,Gc=ri;Ve.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(Gc=v.toneMapping));let Hc=$e.morphAttributes.position||$e.morphAttributes.normal||$e.morphAttributes.color,tp=Hc!==void 0?Hc.length:0,it=re.get(Ve),np=m.state.lights;if(w===!0&&(H===!0||rt!==L)){let tn=rt===L&&Ve.id===C;Pe.setState(Ve,rt,tn)}let un=!1;Ve.version===it.__version?it.needsLights&&it.lightsStateVersion!==np.state.version||it.outputColorSpace!==Zd||Qe.isBatchedMesh&&it.batching===!1?un=!0:Qe.isBatchedMesh||it.batching!==!0?Qe.isInstancedMesh&&it.instancing===!1?un=!0:Qe.isInstancedMesh||it.instancing!==!0?Qe.isSkinnedMesh&&it.skinning===!1?un=!0:Qe.isSkinnedMesh||it.skinning!==!0?Qe.isInstancedMesh&&it.instancingColor===!0&&Qe.instanceColor===null||Qe.isInstancedMesh&&it.instancingColor===!1&&Qe.instanceColor!==null||it.envMap!==Ps||Ve.fog===!0&&it.fog!==qn?un=!0:it.numClippingPlanes===void 0||it.numClippingPlanes===Pe.numPlanes&&it.numIntersection===Pe.numIntersection?(it.vertexAlphas!==Kd||it.vertexTangents!==Jd||it.morphTargets!==$d||it.morphNormals!==Qd||it.morphColors!==ep||it.toneMapping!==Gc||ce.isWebGL2===!0&&it.morphTargetsCount!==tp)&&(un=!0):un=!0:un=!0:un=!0:un=!0:(un=!0,it.__version=Ve.version);let fi=it.currentProgram;un===!0&&(fi=hn(Ve,We,Qe));let Vc=!1,Fr=!1,so=!1,Ut=fi.getUniforms(),mi=it.uniforms;if(U.useProgram(fi.program)&&(Vc=!0,Fr=!0,so=!0),Ve.id!==C&&(C=Ve.id,Fr=!0),Vc||L!==rt){Ut.setValue(Z,"projectionMatrix",rt.projectionMatrix),Ut.setValue(Z,"viewMatrix",rt.matrixWorldInverse);let tn=Ut.map.cameraPosition;tn!==void 0&&tn.setValue(Z,V.setFromMatrixPosition(rt.matrixWorld)),ce.logarithmicDepthBuffer&&Ut.setValue(Z,"logDepthBufFC",2/(Math.log(rt.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&Ut.setValue(Z,"isOrthographic",rt.isOrthographicCamera===!0),L!==rt&&(L=rt,Fr=!0,so=!0)}if(Qe.isSkinnedMesh){Ut.setOptional(Z,Qe,"bindMatrix"),Ut.setOptional(Z,Qe,"bindMatrixInverse");let tn=Qe.skeleton;tn&&(ce.floatVertexTextures?(tn.boneTexture===null&&tn.computeBoneTexture(),Ut.setValue(Z,"boneTexture",tn.boneTexture,se)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Qe.isBatchedMesh&&(Ut.setOptional(Z,Qe,"batchingTexture"),Ut.setValue(Z,"batchingTexture",Qe._matricesTexture,se));let ao=$e.morphAttributes;(ao.position!==void 0||ao.normal!==void 0||ao.color!==void 0&&ce.isWebGL2===!0)&&I.update(Qe,$e,fi),(Fr||it.receiveShadow!==Qe.receiveShadow)&&(it.receiveShadow=Qe.receiveShadow,Ut.setValue(Z,"receiveShadow",Qe.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(mi.envMap.value=Ps,mi.flipEnvMap.value=Ps.isCubeTexture&&Ps.isRenderTargetTexture===!1?-1:1),Fr&&(Ut.setValue(Z,"toneMappingExposure",v.toneMappingExposure),it.needsLights&&(dn=so,(vn=mi).ambientLightColor.needsUpdate=dn,vn.lightProbe.needsUpdate=dn,vn.directionalLights.needsUpdate=dn,vn.directionalLightShadows.needsUpdate=dn,vn.pointLights.needsUpdate=dn,vn.pointLightShadows.needsUpdate=dn,vn.spotLights.needsUpdate=dn,vn.spotLightShadows.needsUpdate=dn,vn.rectAreaLights.needsUpdate=dn,vn.hemisphereLights.needsUpdate=dn),qn&&Ve.fog===!0&&Le.refreshFogUniforms(mi,qn),Le.refreshMaterialUniforms(mi,Ve,X,te,B),lr.upload(Z,zr(it),mi,se));var vn,dn;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(lr.upload(Z,zr(it),mi,se),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&Ut.setValue(Z,"center",Qe.center),Ut.setValue(Z,"modelViewMatrix",Qe.modelViewMatrix),Ut.setValue(Z,"normalMatrix",Qe.normalMatrix),Ut.setValue(Z,"modelMatrix",Qe.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let tn=Ve.uniformsGroups;for(let oo=0,ip=tn.length;oo<ip;oo++)if(ce.isWebGL2){let Wc=tn[oo];ae.update(Wc,fi),ae.bind(Wc,fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return fi})(W,le,he,ye,ue);U.setMaterial(ye,A);let $=he.index,ie=1;if(ye.wireframe===!0){if($=Te.getWireframeAttribute(he),$===void 0)return;ie=2}let de=he.drawRange,Ae=he.attributes.position,Re=de.start*ie,Ke=(de.start+de.count)*ie;we!==null&&(Re=Math.max(Re,we.start*ie),Ke=Math.min(Ke,(we.start+we.count)*ie)),$!==null?(Re=Math.max(Re,0),Ke=Math.min(Ke,$.count)):Ae!=null&&(Re=Math.max(Re,0),Ke=Math.min(Ke,Ae.count));let He=Ke-Re;if(He<0||He===1/0)return;let ht;Me.setup(ue,ye,ee,he,$);let Je=j;if($!==null&&(ht=Ee.get($),Je=ne,Je.setIndex(ht)),ue.isMesh)ye.wireframe===!0?(U.setLineWidth(ye.wireframeLinewidth*Q()),Je.setMode(Z.LINES)):Je.setMode(Z.TRIANGLES);else if(ue.isLine){let rt=ye.linewidth;rt===void 0&&(rt=1),U.setLineWidth(rt*Q()),ue.isLineSegments?Je.setMode(Z.LINES):ue.isLineLoop?Je.setMode(Z.LINE_LOOP):Je.setMode(Z.LINE_STRIP)}else ue.isPoints?Je.setMode(Z.POINTS):ue.isSprite&&Je.setMode(Z.TRIANGLES);if(ue.isBatchedMesh)Je.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else if(ue.isInstancedMesh)Je.renderInstances(Re,He,ue.count);else if(he.isInstancedBufferGeometry){let rt=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,We=Math.min(he.instanceCount,rt);Je.renderInstances(Re,He,We)}else Je.render(Re,He)},this.compile=function(W,le,he=null){he===null&&(he=W),m=ot.get(he),m.init(),g.push(m),he.traverseVisible((function(ue){ue.isLight&&ue.layers.test(le.layers)&&(m.pushLight(ue),ue.castShadow&&m.pushShadow(ue))})),W!==he&&W.traverseVisible((function(ue){ue.isLight&&ue.layers.test(le.layers)&&(m.pushLight(ue),ue.castShadow&&m.pushShadow(ue))})),m.setupLights(v._useLegacyLights);let ye=new Set;return W.traverse((function(ue){let we=ue.material;if(we)if(Array.isArray(we))for(let A=0;A<we.length;A++){let ee=we[A];cn(ee,he,ue),ye.add(ee)}else cn(we,he,ue),ye.add(we)})),g.pop(),m=null,ye},this.compileAsync=function(W,le,he=null){let ye=this.compile(W,le,he);return new Promise((ue=>{function we(){ye.forEach((function(A){re.get(A).currentProgram.isReady()&&ye.delete(A)})),ye.size!==0?setTimeout(we,10):ue(W)}oe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)}))};let Ir=null;function Nr(){Dt.stop()}function Dr(){Dt.start()}let Dt=new qu;function ki(W,le,he,ye){if(W.visible===!1)return;if(W.layers.test(le.layers)){if(W.isGroup)he=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(le);else if(W.isLight)m.pushLight(W),W.castShadow&&m.pushShadow(W);else if(W.isSprite){if(!W.frustumCulled||T.intersectsSprite(W)){ye&&V.setFromMatrixPosition(W.matrixWorld).applyMatrix4(b);let we=De.update(W),A=W.material;A.visible&&y.push(W,we,A,he,V.z,null)}}else if((W.isMesh||W.isLine||W.isPoints)&&(!W.frustumCulled||T.intersectsObject(W))){let we=De.update(W),A=W.material;if(ye&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),V.copy(W.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),V.copy(we.boundingSphere.center)),V.applyMatrix4(W.matrixWorld).applyMatrix4(b)),Array.isArray(A)){let ee=we.groups;for(let $=0,ie=ee.length;$<ie;$++){let de=ee[$],Ae=A[de.materialIndex];Ae&&Ae.visible&&y.push(W,we,Ae,he,V.z,de)}}else A.visible&&y.push(W,we,A,he,V.z,null)}}let ue=W.children;for(let we=0,A=ue.length;we<A;we++)ki(ue[we],le,he,ye)}function Ur(W,le,he,ye){let ue=W.opaque,we=W.transmissive,A=W.transparent;m.setupLightsView(he),w===!0&&Pe.setGlobalState(v.clippingPlanes,he),we.length>0&&(function(ee,$,ie,de){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;let Re=ce.isWebGL2;B===null&&(B=new Bn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")?ts:Si,minFilter:zn,samples:Re?4:0})),v.getDrawingBufferSize(q),Re?B.setSize(q.x,q.y):B.setSize(ya(q.x),ya(q.y));let Ke=v.getRenderTarget();v.setRenderTarget(B),v.getClearColor(N),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();let He=v.toneMapping;v.toneMapping=ri,Gi(ee,ie,de),se.updateMultisampleRenderTarget(B),se.updateRenderTargetMipmap(B);let ht=!1;for(let Je=0,rt=$.length;Je<rt;Je++){let We=$[Je],$e=We.object,Ve=We.geometry,Qe=We.material,qn=We.group;if(Qe.side===2&&$e.layers.test(de.layers)){let Yn=Qe.side;Qe.side=Wt,Qe.needsUpdate=!0,Or($e,ie,de,Ve,Qe,qn),Qe.side=Yn,Qe.needsUpdate=!0,ht=!0}}ht===!0&&(se.updateMultisampleRenderTarget(B),se.updateRenderTargetMipmap(B)),v.setRenderTarget(Ke),v.setClearColor(N,D),v.toneMapping=He})(ue,we,le,he),ye&&U.viewport(O.copy(ye)),ue.length>0&&Gi(ue,le,he),we.length>0&&Gi(we,le,he),A.length>0&&Gi(A,le,he),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Gi(W,le,he){let ye=le.isScene===!0?le.overrideMaterial:null;for(let ue=0,we=W.length;ue<we;ue++){let A=W[ue],ee=A.object,$=A.geometry,ie=ye===null?A.material:ye,de=A.group;ee.layers.test(he.layers)&&Or(ee,le,he,$,ie,de)}}function Or(W,le,he,ye,ue,we){W.onBeforeRender(v,le,he,ye,ue,we),W.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),ue.onBeforeRender(v,le,he,ye,W,we),ue.transparent===!0&&ue.side===2&&ue.forceSinglePass===!1?(ue.side=Wt,ue.needsUpdate=!0,v.renderBufferDirect(he,le,ye,ue,W,we),ue.side=Tn,ue.needsUpdate=!0,v.renderBufferDirect(he,le,ye,ue,W,we),ue.side=2):v.renderBufferDirect(he,le,ye,ue,W,we),W.onAfterRender(v,le,he,ye,ue,we)}function hn(W,le,he){le.isScene!==!0&&(le=Y);let ye=re.get(W),ue=m.state.lights,we=m.state.shadowsArray,A=ue.state.version,ee=_e.getParameters(W,ue.state,we,le,he),$=_e.getProgramCacheKey(ee),ie=ye.programs;ye.environment=W.isMeshStandardMaterial?le.environment:null,ye.fog=le.fog,ye.envMap=(W.isMeshStandardMaterial?Se:me).get(W.envMap||ye.environment),ie===void 0&&(W.addEventListener("dispose",pi),ie=new Map,ye.programs=ie);let de=ie.get($);if(de!==void 0){if(ye.currentProgram===de&&ye.lightsStateVersion===A)return Br(W,ee),de}else ee.uniforms=_e.getUniforms(W),W.onBuild(he,ee,v),W.onBeforeCompile(ee,v),de=_e.acquireProgram(ee,$),ie.set($,de),ye.uniforms=ee.uniforms;let Ae=ye.uniforms;return(W.isShaderMaterial||W.isRawShaderMaterial)&&W.clipping!==!0||(Ae.clippingPlanes=Pe.uniform),Br(W,ee),ye.needsLights=(function(Re){return Re.isMeshLambertMaterial||Re.isMeshToonMaterial||Re.isMeshPhongMaterial||Re.isMeshStandardMaterial||Re.isShadowMaterial||Re.isShaderMaterial&&Re.lights===!0})(W),ye.lightsStateVersion=A,ye.needsLights&&(Ae.ambientLightColor.value=ue.state.ambient,Ae.lightProbe.value=ue.state.probe,Ae.directionalLights.value=ue.state.directional,Ae.directionalLightShadows.value=ue.state.directionalShadow,Ae.spotLights.value=ue.state.spot,Ae.spotLightShadows.value=ue.state.spotShadow,Ae.rectAreaLights.value=ue.state.rectArea,Ae.ltc_1.value=ue.state.rectAreaLTC1,Ae.ltc_2.value=ue.state.rectAreaLTC2,Ae.pointLights.value=ue.state.point,Ae.pointLightShadows.value=ue.state.pointShadow,Ae.hemisphereLights.value=ue.state.hemi,Ae.directionalShadowMap.value=ue.state.directionalShadowMap,Ae.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Ae.spotShadowMap.value=ue.state.spotShadowMap,Ae.spotLightMatrix.value=ue.state.spotLightMatrix,Ae.spotLightMap.value=ue.state.spotLightMap,Ae.pointShadowMap.value=ue.state.pointShadowMap,Ae.pointShadowMatrix.value=ue.state.pointShadowMatrix),ye.currentProgram=de,ye.uniformsList=null,de}function zr(W){if(W.uniformsList===null){let le=W.currentProgram.getUniforms();W.uniformsList=lr.seqWithValue(le.seq,W.uniforms)}return W.uniformsList}function Br(W,le){let he=re.get(W);he.outputColorSpace=le.outputColorSpace,he.batching=le.batching,he.instancing=le.instancing,he.instancingColor=le.instancingColor,he.skinning=le.skinning,he.morphTargets=le.morphTargets,he.morphNormals=le.morphNormals,he.morphColors=le.morphColors,he.morphTargetsCount=le.morphTargetsCount,he.numClippingPlanes=le.numClippingPlanes,he.numIntersection=le.numClipIntersection,he.vertexAlphas=le.vertexAlphas,he.vertexTangents=le.vertexTangents,he.toneMapping=le.toneMapping}Dt.setAnimationLoop((function(W){Ir&&Ir(W)})),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(W){Ir=W,ze.setAnimationLoop(W),W===null?Dt.stop():Dt.start()},ze.addEventListener("sessionstart",Nr),ze.addEventListener("sessionend",Dr),this.render=function(W,le){if(le!==void 0&&le.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(le),le=ze.getCamera()),W.isScene===!0&&W.onBeforeRender(v,W,le,S),m=ot.get(W,g.length),m.init(),g.push(m),b.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),T.setFromProjectionMatrix(b),H=this.localClippingEnabled,w=Pe.init(this.clippingPlanes,H),y=ke.get(W,x.length),y.init(),x.push(y),ki(W,le,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(k,G),this.info.render.frame++,w===!0&&Pe.beginShadows();let he=m.state.shadowsArray;if(Ge.render(he,W,le),w===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Xe.render(y,W),m.setupLights(v._useLegacyLights),le.isArrayCamera){let ye=le.cameras;for(let ue=0,we=ye.length;ue<we;ue++){let A=ye[ue];Ur(y,W,A,A.viewport)}}else Ur(y,W,le);S!==null&&(se.updateMultisampleRenderTarget(S),se.updateRenderTargetMipmap(S)),W.isScene===!0&&W.onAfterRender(v,W,le),Me.resetDefaultState(),C=-1,L=null,g.pop(),m=g.length>0?g[g.length-1]:null,x.pop(),y=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(W,le,he){re.get(W.texture).__webglTexture=le,re.get(W.depthTexture).__webglTexture=he;let ye=re.get(W);ye.__hasExternalTextures=!0,ye.__hasExternalTextures&&(ye.__autoAllocateDepthBuffer=he===void 0,ye.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(W,le){let he=re.get(W);he.__webglFramebuffer=le,he.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(W,le=0,he=0){S=W,P=le,M=he;let ye=!0,ue=null,we=!1,A=!1;if(W){let ee=re.get(W);ee.__useDefaultFramebuffer!==void 0?(U.bindFramebuffer(Z.FRAMEBUFFER,null),ye=!1):ee.__webglFramebuffer===void 0?se.setupRenderTarget(W):ee.__hasExternalTextures&&se.rebindTextures(W,re.get(W.texture).__webglTexture,re.get(W.depthTexture).__webglTexture);let $=W.texture;($.isData3DTexture||$.isDataArrayTexture||$.isCompressedArrayTexture)&&(A=!0);let ie=re.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(ue=Array.isArray(ie[le])?ie[le][he]:ie[le],we=!0):ue=ce.isWebGL2&&W.samples>0&&se.useMultisampledRTT(W)===!1?re.get(W).__webglMultisampledFramebuffer:Array.isArray(ie)?ie[he]:ie,O.copy(W.viewport),R.copy(W.scissor),_=W.scissorTest}else O.copy(z).multiplyScalar(X).floor(),R.copy(K).multiplyScalar(X).floor(),_=fe;if(U.bindFramebuffer(Z.FRAMEBUFFER,ue)&&ce.drawBuffers&&ye&&U.drawBuffers(W,ue),U.viewport(O),U.scissor(R),U.setScissorTest(_),we){let ee=re.get(W.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+le,ee.__webglTexture,he)}else if(A){let ee=re.get(W.texture),$=le||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ee.__webglTexture,he||0,$)}C=-1},this.readRenderTargetPixels=function(W,le,he,ye,ue,we,A){if(!W||!W.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=re.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&A!==void 0&&(ee=ee[A]),ee){U.bindFramebuffer(Z.FRAMEBUFFER,ee);try{let $=W.texture,ie=$.format,de=$.type;if(ie!==yn&&ve.convert(ie)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ae=de===ts&&(oe.has("EXT_color_buffer_half_float")||ce.isWebGL2&&oe.has("EXT_color_buffer_float"));if(!(de===Si||ve.convert(de)===Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_TYPE)||de===Un&&(ce.isWebGL2||oe.has("OES_texture_float")||oe.has("WEBGL_color_buffer_float"))||Ae))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");le>=0&&le<=W.width-ye&&he>=0&&he<=W.height-ue&&Z.readPixels(le,he,ye,ue,ve.convert(ie),ve.convert(de),we)}finally{let $=S!==null?re.get(S).__webglFramebuffer:null;U.bindFramebuffer(Z.FRAMEBUFFER,$)}}},this.copyFramebufferToTexture=function(W,le,he=0){let ye=Math.pow(2,-he),ue=Math.floor(le.image.width*ye),we=Math.floor(le.image.height*ye);se.setTexture2D(le,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,he,0,0,W.x,W.y,ue,we),U.unbindTexture()},this.copyTextureToTexture=function(W,le,he,ye=0){let ue=le.image.width,we=le.image.height,A=ve.convert(he.format),ee=ve.convert(he.type);se.setTexture2D(he,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,he.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,he.unpackAlignment),le.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ye,W.x,W.y,ue,we,A,ee,le.image.data):le.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ye,W.x,W.y,le.mipmaps[0].width,le.mipmaps[0].height,A,le.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,ye,W.x,W.y,A,ee,le.image),ye===0&&he.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),U.unbindTexture()},this.copyTextureToTexture3D=function(W,le,he,ye,ue=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let we=W.max.x-W.min.x+1,A=W.max.y-W.min.y+1,ee=W.max.z-W.min.z+1,$=ve.convert(ye.format),ie=ve.convert(ye.type),de;if(ye.isData3DTexture)se.setTexture3D(ye,0),de=Z.TEXTURE_3D;else{if(!ye.isDataArrayTexture&&!ye.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");se.setTexture2DArray(ye,0),de=Z.TEXTURE_2D_ARRAY}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ye.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ye.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,ye.unpackAlignment);let Ae=Z.getParameter(Z.UNPACK_ROW_LENGTH),Re=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ke=Z.getParameter(Z.UNPACK_SKIP_PIXELS),He=Z.getParameter(Z.UNPACK_SKIP_ROWS),ht=Z.getParameter(Z.UNPACK_SKIP_IMAGES),Je=he.isCompressedTexture?he.mipmaps[ue]:he.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Je.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Je.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,W.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,W.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,W.min.z),he.isDataTexture||he.isData3DTexture?Z.texSubImage3D(de,ue,le.x,le.y,le.z,we,A,ee,$,ie,Je.data):he.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Z.compressedTexSubImage3D(de,ue,le.x,le.y,le.z,we,A,ee,$,Je.data)):Z.texSubImage3D(de,ue,le.x,le.y,le.z,we,A,ee,$,ie,Je),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Ae),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Re),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ke),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,He),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,ht),ue===0&&ye.generateMipmaps&&Z.generateMipmap(de),U.unbindTexture()},this.initTexture=function(W){W.isCubeTexture?se.setTextureCube(W,0):W.isData3DTexture?se.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?se.setTexture2DArray(W,0):se.setTexture2D(W,0),U.unbindTexture()},this.resetState=function(){P=0,M=0,S=null,U.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ql?"display-p3":"srgb",t.unpackColorSpace=st.workingColorSpace===Ya?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qe?Ei:Hu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ei?qe:bt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ml=class extends xr{};ml.prototype.isWebGL1Renderer=!0;var Aa=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vr=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gt=new F,as=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ig=new F,rg=new F,sg=new F,ag=new ge,og=new ge,lg=new Fe,cg=new F,hg=new F,ug=new F,dg=new ge,pg=new ge,fg=new ge;var mg=new F,gg=new F;var su=new F,au=new ct,ou=new ct,sm=new F,lu=new Fe,ea=new F,zo=new Xt,cu=new Fe,Bo=new Ri,Ra=class extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xc,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Lt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingBox.expandByPoint(ea)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingSphere.expandByPoint(ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(i),e.ray.intersectsSphere(zo)!==!1&&(cu.copy(i).invert(),Bo.copy(e.ray).applyMatrix4(cu),this.boundingBox!==null&&Bo.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Bo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===up?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;au.fromBufferAttribute(i.attributes.skinIndex,e),ou.fromBufferAttribute(i.attributes.skinWeight,e),su.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=ou.getComponent(s);if(a!==0){let l=au.getComponent(s);lu.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(sm.copy(su).applyMatrix4(lu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},os=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ls=class extends Ct{constructor(e=null,t=1,n=1,i,s,a,l,c,o=1003,h=1003,u,d){super(null,a,l,c,o,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hu=new Fe,am=new Fe,Ca=class r{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let l=e[s]?e[s].matrixWorld:am;hu.multiplyMatrices(l,t[s]),hu.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ls(t,e,e,yn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new os),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},kn=class extends Mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Fe,uu=new Fe,ta=[],du=new Lt,om=new Fe,Xr=new Ce,jr=new Xt,oi=class extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),du.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),jr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,rr),uu.multiplyMatrices(n,rr),Xr.matrixWorld=uu,Xr.raycast(e,ta);for(let a=0,l=ta.length;a<l;a++){let c=ta[a];c.instanceId=s,c.object=this,t.push(c)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var gl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var yg=new Fe,xg=new Fe,vg=new Fe,_g=new Fe,Mg=new gr,bg=new Lt,Sg=new Xt,Tg=new F,wg=new gl,Eg=new Ce;var cs=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pu=new F,fu=new F,mu=new Fe,Fo=new Ri,na=new Xt,_r=class extends gt{constructor(e=new nt,t=new cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)pu.fromBufferAttribute(t,i-1),fu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=pu.distanceTo(fu);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=s,e.ray.intersectsSphere(na)===!1)return;mu.copy(i).invert(),Fo.copy(e.ray).applyMatrix4(mu);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=new F,h=new F,u=new F,d=new F,p=this.isLineSegments?2:1,f=n.index,y=n.attributes.position;if(f!==null)for(let m=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count)-1;m<x;m+=p){let g=f.getX(m),v=f.getX(m+1);if(o.fromBufferAttribute(y,g),h.fromBufferAttribute(y,v),Fo.distanceSqToSegment(o,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(d);E<e.near||E>e.far||t.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,a.start),x=Math.min(y.count,a.start+a.count)-1;m<x;m+=p){if(o.fromBufferAttribute(y,m),h.fromBufferAttribute(y,m+1),Fo.distanceSqToSegment(o,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let g=e.ray.origin.distanceTo(d);g<e.near||g>e.far||t.push({distance:g,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}},gu=new F,yu=new F,La=class extends _r{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)gu.fromBufferAttribute(t,i),yu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gu.distanceTo(yu);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pa=class extends _r{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hs=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xu=new Fe,yl=new Ri,ia=new Xt,ra=new F,Ia=class extends gt{constructor(e=new nt,t=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=s,e.ray.intersectsSphere(ia)===!1)return;xu.copy(i).invert(),yl.copy(e.ray).applyMatrix4(xu);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=n.index,h=n.attributes.position;if(o!==null)for(let u=Math.max(0,a.start),d=Math.min(o.count,a.start+a.count);u<d;u++){let p=o.getX(u);ra.fromBufferAttribute(h,p),vu(ra,p,c,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)ra.fromBufferAttribute(h,u),vu(ra,u,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function vu(r,e,t,n,i,s,a){let l=yl.distanceSqToPoint(r);if(l<t){let c=new F;yl.closestPointToPoint(r,c),c.applyMatrix4(n);let o=i.ray.origin.distanceTo(c);if(o<i.near||o>i.far)return;s.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,object:a})}}var Vt=class extends Ct{constructor(e,t,n,i,s,a,l,c,o){super(e,t,n,i,s,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let l,c=0,o=s-1;for(;c<=o;)if(i=Math.floor(c+(o-c)/2),l=n[i]-a,l<0)c=i+1;else{if(!(l>0)){o=i;break}o=i-1}if(i=o,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),l=this.getPoint(s),c=t||(a.isVector2?new ge:new F);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,i=[],s=[],a=[],l=new F,c=new Fe;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new F)}s[0]=new F,a[0]=new F;let o=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),d<=o&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],l),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(i[p-1],i[p]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(_t(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(l,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(_t(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(l.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},us=class extends an{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t){let n=t||new ge,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let l=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=o-this.aY;c=d*h-p*u+this.aX,o=d*u+p*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends us{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let r=0,e=0,t=0,n=0;function i(s,a,l,c){r=s,e=l,t=-3*s+3*a-2*l-c,n=2*s-2*a+l+c}return{initCatmullRom:function(s,a,l,c,o){i(a,l,o*(l-s),o*(c-a))},initNonuniformCatmullRom:function(s,a,l,c,o,h,u){let d=(a-s)/o-(l-s)/(o+h)+(l-a)/h,p=(l-a)/h-(c-a)/(h+u)+(c-l)/u;d*=h,p*=h,i(a,l,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var sa=new F,ko=new Zl,Go=new Zl,Ho=new Zl,li=class extends an{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,l,c,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:h===0&&o===s-1&&(o=s-2,h=1),this.closed||o>0?l=i[(o-1)%s]:(sa.subVectors(i[0],i[1]).add(i[0]),l=sa);let u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(sa.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),ko.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,f,y,m),Go.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,f,y,m),Ho.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,f,y,m)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),Go.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Ho.initCatmullRom(l.z,u.z,d.z,c.z,this.tension));return n.set(ko.calc(h),Go.calc(h),Ho.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _u(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),l=r*r;return(2*t-2*n+s+a)*(r*l)+(-3*t+3*n-2*s-a)*l+s*r+t}function $r(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Qr(r,e,t,n,i){return(function(s,a){let l=1-s;return l*l*l*a})(r,e)+(function(s,a){let l=1-s;return 3*l*l*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Na=class extends an{constructor(e=new ge,t=new ge,n=new ge,i=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ge){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(Qr(e,i.x,s.x,a.x,l.x),Qr(e,i.y,s.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends an{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(Qr(e,i.x,s.x,a.x,l.x),Qr(e,i.y,s.y,a.y,l.y),Qr(e,i.z,s.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends an{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends an{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends an{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set($r(e,i.x,s.x,a.x),$r(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends an{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set($r(e,i.x,s.x,a.x),$r(e,i.y,s.y,a.y),$r(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),l=s-a,c=i[a===0?a:a-1],o=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(_u(l,c.x,o.x,h.x,u.x),_u(l,c.y,o.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ge().fromArray(i))}return this}},Ba=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:li,CubicBezierCurve:Na,CubicBezierCurve3:vl,EllipseCurve:us,LineCurve:Da,LineCurve3:_l,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Oa,SplineCurve:za}),Ml=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,l=this.curves[s],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],l=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ba[i.type]().fromJSON(i))}return this}},Ci=class extends Ml{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ua(this.currentPoint.clone(),new ge(e,t),new ge(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let l=new Na(this.currentPoint.clone(),new ge(e,t),new ge(n,i),new ge(s,a));return this.curves.push(l),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,i,s,a,l,c),this}absellipse(e,t,n,i,s,a,l,c){let o=new us(e,t,n,i,s,a,l,c);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mr=class r extends nt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=_t(i,0,2*Math.PI);let s=[],a=[],l=[],c=[],o=[],h=1/t,u=new F,d=new ge,p=new F,f=new F,y=new F,m=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-m,p.z=0*x,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-m,p.z=0*x,f.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(f)}for(let g=0;g<=t;g++){let v=n+g*h*i,E=Math.sin(v),P=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*E,u.y=e[M].y,u.z=e[M].x*P,a.push(u.x,u.y,u.z),d.x=g/t,d.y=M/(e.length-1),l.push(d.x,d.y);let S=c[3*M+0]*E,C=c[3*M+1],L=c[3*M+0]*P;o.push(S,C,L)}}for(let g=0;g<t;g++)for(let v=0;v<e.length-1;v++){let E=v+g*e.length,P=E,M=E+e.length,S=E+e.length+1,C=E+1;s.push(P,M,C),s.push(S,C,M)}this.setIndex(s),this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2)),this.setAttribute("normal",new Ue(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},bl=class r extends Mr{constructor(e=1,t=1,n=4,i=8){let s=new Ci;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},wn=class r extends nt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],l=[],c=[],o=new F,h=new ge;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;o.x=e*Math.cos(p),o.y=e*Math.sin(p),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class r extends nt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,l=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};let o=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,y=[],m=n/2,x=0;function g(v){let E=f,P=new ge,M=new F,S=0,C=v===!0?e:t,L=v===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,m*L,0),d.push(0,L,0),p.push(.5,.5),f++;let O=f;for(let R=0;R<=i;R++){let _=R/i*c+l,N=Math.cos(_),D=Math.sin(_);M.x=C*D,M.y=m*L,M.z=C*N,u.push(M.x,M.y,M.z),d.push(0,L,0),P.x=.5*N+.5,P.y=.5*D*L+.5,p.push(P.x,P.y),f++}for(let R=0;R<i;R++){let _=E+R,N=O+R;v===!0?h.push(N,N+1,_):h.push(N+1,N,_),S+=3}o.addGroup(x,S,v===!0?1:2),x+=S}(function(){let v=new F,E=new F,P=0,M=(t-e)/n;for(let S=0;S<=s;S++){let C=[],L=S/s,O=L*(t-e)+e;for(let R=0;R<=i;R++){let _=R/i,N=_*c+l,D=Math.sin(N),J=Math.cos(N);E.x=O*D,E.y=-L*n+m,E.z=O*J,u.push(E.x,E.y,E.z),v.set(D,M,J).normalize(),d.push(v.x,v.y,v.z),p.push(_,1-L),C.push(f++)}y.push(C)}for(let S=0;S<i;S++)for(let C=0;C<s;C++){let L=y[C][S],O=y[C+1][S],R=y[C+1][S+1],_=y[C][S+1];h.push(L,O,_),h.push(O,R,_),P+=6}o.addGroup(x,P,0),x+=P})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ds=class r extends Pt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,l=2*Math.PI){super(0,e,t,n,i,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Li=class r extends nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function l(d,p,f,y){let m=y+1,x=[];for(let g=0;g<=m;g++){x[g]=[];let v=d.clone().lerp(f,g/m),E=p.clone().lerp(f,g/m),P=m-g;for(let M=0;M<=P;M++)x[g][M]=M===0&&g===m?v:v.clone().lerp(E,M/P)}for(let g=0;g<m;g++)for(let v=0;v<2*(m-g)-1;v++){let E=Math.floor(v/2);v%2==0?(c(x[g][E+1]),c(x[g+1][E]),c(x[g][E])):(c(x[g][E+1]),c(x[g+1][E+1]),c(x[g+1][E]))}}function c(d){s.push(d.x,d.y,d.z)}function o(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,y){y<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=y/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new F,f=new F,y=new F;for(let m=0;m<t.length;m+=3)o(t[m+0],p),o(t[m+1],f),o(t[m+2],y),l(p,f,y,d)})(i),(function(d){let p=new F;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new F;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let y=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(y,1-m)}var p;(function(){let f=new F,y=new F,m=new F,x=new F,g=new ge,v=new ge,E=new ge;for(let P=0,M=0;P<s.length;P+=9,M+=6){f.set(s[P+0],s[P+1],s[P+2]),y.set(s[P+3],s[P+4],s[P+5]),m.set(s[P+6],s[P+7],s[P+8]),g.set(a[M+0],a[M+1]),v.set(a[M+2],a[M+3]),E.set(a[M+4],a[M+5]),x.copy(f).add(y).add(m).divideScalar(3);let S=u(x);h(g,M+0,f,S),h(v,M+2,y,S),h(E,M+4,m,S)}})(),(function(){for(let f=0;f<a.length;f+=6){let y=a[f+0],m=a[f+2],x=a[f+4],g=Math.max(y,m,x),v=Math.min(y,m,x);g>.9&&v<.1&&(y<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),x<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(s.slice(),3)),this.setAttribute("uv",new Ue(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Sl=class r extends Li{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},aa=new F,oa=new F,Vo=new F,la=new bi,Tl=class extends nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(ar*t),a=e.getIndex(),l=e.getAttribute("position"),c=a?a.count:l.count,o=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<c;f+=3){a?(o[0]=a.getX(f),o[1]=a.getX(f+1),o[2]=a.getX(f+2)):(o[0]=f,o[1]=f+1,o[2]=f+2);let{a:y,b:m,c:x}=la;if(y.fromBufferAttribute(l,o[0]),m.fromBufferAttribute(l,o[1]),x.fromBufferAttribute(l,o[2]),la.getNormal(Vo),u[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let v=(g+1)%3,E=u[g],P=u[v],M=la[h[g]],S=la[h[v]],C=`${E}_${P}`,L=`${P}_${E}`;L in d&&d[L]?(Vo.dot(d[L].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(S.x,S.y,S.z)),d[L]=null):C in d||(d[C]={index0:o[g],index1:o[v],normal:Vo.clone()})}}for(let f in d)if(d[f]){let{index0:y,index1:m}=d[f];aa.fromBufferAttribute(l,y),oa.fromBufferAttribute(l,m),p.push(aa.x,aa.y,aa.z),p.push(oa.x,oa.y,oa.z)}this.setAttribute("position",new Ue(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Gn=class extends Ci{constructor(e){super(e),this.uuid=rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ci().fromJSON(i))}return this}},lm=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Mu(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let l,c,o,h,u,d,p;if(n&&(s=(function(f,y,m,x){let g=[],v,E,P,M,S;for(v=0,E=y.length;v<E;v++)P=y[v]*x,M=v<E-1?y[v+1]*x:f.length,S=Mu(f,P,M,x,!1),S===S.next&&(S.steiner=!0),g.push(gm(S));for(g.sort(pm),v=0;v<g.length;v++)m=fm(g[v],m);return m})(r,e,s,t)),r.length>80*t){l=o=r[0],c=h=r[1];for(let f=t;f<i;f+=t)u=r[f],d=r[f+1],u<l&&(l=u),d<c&&(c=d),u>o&&(o=u),d>h&&(h=d);p=Math.max(o-l,h-c),p=p!==0?32767/p:0}return ps(s,a,t,l,c,p,0),a};function Mu(r,e,t,n,i){let s,a;if(i===(function(l,c,o,h){let u=0;for(let d=c,p=o-h;d<o;d+=h)u+=(l[p]-l[d])*(l[d+1]+l[p+1]),p=d;return u})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=bu(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=bu(s,r[s],r[s+1],a);return a&&Ka(a,a.next)&&(ms(a),a=a.next),a}function Pi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Ka(n,n.next)&&mt(n.prev,n,n.next)!==0)n=n.next;else{if(ms(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function ps(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=wl(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(y){let m,x,g,v,E,P,M,S,C=1;do{for(x=y,y=null,E=null,P=0;x;){for(P++,g=x,M=0,m=0;m<C&&(M++,g=g.nextZ,g);m++);for(S=C;M>0||S>0&&g;)M!==0&&(S===0||!g||x.z<=g.z)?(v=x,x=x.nextZ,M--):(v=g,g=g.nextZ,S--),E?E.nextZ=v:y=v,v.prevZ=E,E=v;x=g}E.nextZ=null,C*=2}while(P>1)})(f)})(r,n,i,s);let l,c,o=r;for(;r.prev!==r.next;)if(l=r.prev,c=r.next,s?hm(r,n,i,s):cm(r))e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),ms(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?ps(r=um(Pi(r),e,t),e,t,n,i,s,2):a===2&&dm(r,e,t,n,i,s):ps(Pi(r),e,t,n,i,s,1);break}}function cm(r){let e=r.prev,t=r,n=r.next;if(mt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,l=e.y,c=t.y,o=n.y,h=i<s?i<a?i:a:s<a?s:a,u=l<c?l<o?l:o:c<o?c:o,d=i>s?i>a?i:a:s>a?s:a,p=l>c?l>o?l:o:c>o?c:o,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&sr(i,l,s,c,a,o,f.x,f.y)&&mt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function hm(r,e,t,n){let i=r.prev,s=r,a=r.next;if(mt(i,s,a)>=0)return!1;let l=i.x,c=s.x,o=a.x,h=i.y,u=s.y,d=a.y,p=l<c?l<o?l:o:c<o?c:o,f=h<u?h<d?h:d:u<d?u:d,y=l>c?l>o?l:o:c>o?c:o,m=h>u?h>d?h:d:u>d?u:d,x=wl(p,f,e,t,n),g=wl(y,m,e,t,n),v=r.prevZ,E=r.nextZ;for(;v&&v.z>=x&&E&&E.z<=g;){if(v.x>=p&&v.x<=y&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&sr(l,h,c,u,o,d,v.x,v.y)&&mt(v.prev,v,v.next)>=0||(v=v.prevZ,E.x>=p&&E.x<=y&&E.y>=f&&E.y<=m&&E!==i&&E!==a&&sr(l,h,c,u,o,d,E.x,E.y)&&mt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;v&&v.z>=x;){if(v.x>=p&&v.x<=y&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&sr(l,h,c,u,o,d,v.x,v.y)&&mt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;E&&E.z<=g;){if(E.x>=p&&E.x<=y&&E.y>=f&&E.y<=m&&E!==i&&E!==a&&sr(l,h,c,u,o,d,E.x,E.y)&&mt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function um(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Ka(i,s)&&Qu(i,n,n.next,s)&&fs(i,s)&&fs(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ms(n),ms(n.next),n=r=s),n=n.next}while(n!==r);return Pi(n)}function dm(r,e,t,n,i,s){let a=r;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&ym(a,l)){let c=ed(a,l);return a=Pi(a,a.next),c=Pi(c,c.next),ps(a,e,t,n,i,s,0),void ps(c,e,t,n,i,s,0)}l=l.next}a=a.next}while(a!==r)}function pm(r,e){return r.x-e.x}function fm(r,e){let t=(function(i,s){let a,l=s,c=-1/0,o=i.x,h=i.y;do{if(h<=l.y&&h>=l.next.y&&l.next.y!==l.y){let m=l.x+(h-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(m<=o&&m>c&&(c=m,a=l.x<l.next.x?l:l.next,m===o))return a}l=l.next}while(l!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,y=1/0;l=a;do o>=l.x&&l.x>=d&&o!==l.x&&sr(h<p?o:c,h,d,p,h<p?c:o,h,l.x,l.y)&&(f=Math.abs(h-l.y)/(o-l.x),fs(l,i)&&(f<y||f===y&&(l.x>a.x||l.x===a.x&&mm(a,l)))&&(a=l,y=f)),l=l.next;while(l!==u);return a})(r,e);if(!t)return e;let n=ed(t,r);return Pi(n,n.next),Pi(t,t.next)}function mm(r,e){return mt(r.prev,r,e.prev)<0&&mt(e.next,r,r.next)<0}function wl(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function gm(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function sr(r,e,t,n,i,s,a,l){return(i-a)*(e-l)>=(r-a)*(s-l)&&(r-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(s-l)>=(i-a)*(n-l)}function ym(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Qu(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(fs(r,e)&&fs(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,l=(t.y+n.y)/2;do i.y>l!=i.next.y>l&&i.next.y!==i.y&&a<(i.next.x-i.x)*(l-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(mt(r.prev,r,e.prev)||mt(r,e.prev,e))||Ka(r,e)&&mt(r.prev,r,r.next)>0&&mt(e.prev,e,e.next)>0)}function mt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ka(r,e){return r.x===e.x&&r.y===e.y}function Qu(r,e,t,n){let i=ha(mt(r,e,t)),s=ha(mt(r,e,n)),a=ha(mt(t,n,r)),l=ha(mt(t,n,e));return i!==s&&a!==l||!(i!==0||!ca(r,t,e))||!(s!==0||!ca(r,n,e))||!(a!==0||!ca(t,r,n))||!(l!==0||!ca(t,e,n))}function ca(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ha(r){return r>0?1:r<0?-1:0}function fs(r,e){return mt(r.prev,r,r.next)<0?mt(r,e,r.next)>=0&&mt(r,r.prev,e)>=0:mt(r,e,r.prev)<0||mt(r,r.next,e)<0}function ed(r,e){let t=new El(r.i,r.x,r.y),n=new El(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bu(r,e,t,n){let i=new El(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ms(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function El(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var si=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Su(e),Tu(n,e);let a=e.length;t.forEach(Su);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Tu(n,t[c]);let l=lm(n,i);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};function Su(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Tu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var br=class r extends nt{constructor(e=new Gn([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let l=0,c=e.length;l<c;l++)a(e[l]);function a(l){let c=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:xm,v,E,P,M,S,C=!1;x&&(v=x.getSpacedPoints(h),C=!0,d=!1,E=x.computeFrenetFrames(h,!1),P=new F,M=new F,S=new F),d||(m=0,p=0,f=0,y=0);let L=l.extractPoints(o),O=L.shape,R=L.holes;if(!si.isClockWise(O)){O=O.reverse();for(let V=0,Y=R.length;V<Y;V++){let Q=R[V];si.isClockWise(Q)&&(R[V]=Q.reverse())}}let _=si.triangulateShape(O,R),N=O;for(let V=0,Y=R.length;V<Y;V++){let Q=R[V];O=O.concat(Q)}function D(V,Y,Q){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Y,Q)}let J=O.length,te=_.length;function X(V,Y,Q){let oe,ce,U,pe=V.x-Y.x,re=V.y-Y.y,se=Q.x-V.x,me=Q.y-V.y,Se=pe*pe+re*re,Ee=pe*me-re*se;if(Math.abs(Ee)>Number.EPSILON){let Te=Math.sqrt(Se),De=Math.sqrt(se*se+me*me),_e=Y.x-re/Te,Le=Y.y+pe/Te,ke=((Q.x-me/De-_e)*me-(Q.y+se/De-Le)*se)/(pe*me-re*se);oe=_e+pe*ke-V.x,ce=Le+re*ke-V.y;let ot=oe*oe+ce*ce;if(ot<=2)return new ge(oe,ce);U=Math.sqrt(ot/2)}else{let Te=!1;pe>Number.EPSILON?se>Number.EPSILON&&(Te=!0):pe<-Number.EPSILON?se<-Number.EPSILON&&(Te=!0):Math.sign(re)===Math.sign(me)&&(Te=!0),Te?(oe=-re,ce=pe,U=Math.sqrt(Se)):(oe=pe,ce=re,U=Math.sqrt(Se/2))}return new ge(oe/U,ce/U)}let k=[];for(let V=0,Y=N.length,Q=Y-1,oe=V+1;V<Y;V++,Q++,oe++)Q===Y&&(Q=0),oe===Y&&(oe=0),k[V]=X(N[V],N[Q],N[oe]);let G=[],z,K=k.concat();for(let V=0,Y=R.length;V<Y;V++){let Q=R[V];z=[];for(let oe=0,ce=Q.length,U=ce-1,pe=oe+1;oe<ce;oe++,U++,pe++)U===ce&&(U=0),pe===ce&&(pe=0),z[oe]=X(Q[oe],Q[U],Q[pe]);G.push(z),K=K.concat(z)}for(let V=0;V<m;V++){let Y=V/m,Q=p*Math.cos(Y*Math.PI/2),oe=f*Math.sin(Y*Math.PI/2)+y;for(let ce=0,U=N.length;ce<U;ce++){let pe=D(N[ce],k[ce],oe);w(pe.x,pe.y,-Q)}for(let ce=0,U=R.length;ce<U;ce++){let pe=R[ce];z=G[ce];for(let re=0,se=pe.length;re<se;re++){let me=D(pe[re],z[re],oe);w(me.x,me.y,-Q)}}}let fe=f+y;for(let V=0;V<J;V++){let Y=d?D(O[V],K[V],fe):O[V];C?(M.copy(E.normals[0]).multiplyScalar(Y.x),P.copy(E.binormals[0]).multiplyScalar(Y.y),S.copy(v[0]).add(M).add(P),w(S.x,S.y,S.z)):w(Y.x,Y.y,0)}for(let V=1;V<=h;V++)for(let Y=0;Y<J;Y++){let Q=d?D(O[Y],K[Y],fe):O[Y];C?(M.copy(E.normals[V]).multiplyScalar(Q.x),P.copy(E.binormals[V]).multiplyScalar(Q.y),S.copy(v[V]).add(M).add(P),w(S.x,S.y,S.z)):w(Q.x,Q.y,u/h*V)}for(let V=m-1;V>=0;V--){let Y=V/m,Q=p*Math.cos(Y*Math.PI/2),oe=f*Math.sin(Y*Math.PI/2)+y;for(let ce=0,U=N.length;ce<U;ce++){let pe=D(N[ce],k[ce],oe);w(pe.x,pe.y,u+Q)}for(let ce=0,U=R.length;ce<U;ce++){let pe=R[ce];z=G[ce];for(let re=0,se=pe.length;re<se;re++){let me=D(pe[re],z[re],oe);C?w(me.x,me.y+v[h-1].y,v[h-1].x+Q):w(me.x,me.y,u+Q)}}}function T(V,Y){let Q=V.length;for(;--Q>=0;){let oe=Q,ce=Q-1;ce<0&&(ce=V.length-1);for(let U=0,pe=h+2*m;U<pe;U++){let re=J*U,se=J*(U+1);B(Y+oe+re,Y+ce+re,Y+ce+se,Y+oe+se)}}}function w(V,Y,Q){c.push(V),c.push(Y),c.push(Q)}function H(V,Y,Q){b(V),b(Y),b(Q);let oe=i.length/3,ce=g.generateTopUV(n,i,oe-3,oe-2,oe-1);q(ce[0]),q(ce[1]),q(ce[2])}function B(V,Y,Q,oe){b(V),b(Y),b(oe),b(Y),b(Q),b(oe);let ce=i.length/3,U=g.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);q(U[0]),q(U[1]),q(U[3]),q(U[1]),q(U[2]),q(U[3])}function b(V){i.push(c[3*V+0]),i.push(c[3*V+1]),i.push(c[3*V+2])}function q(V){s.push(V.x),s.push(V.y)}(function(){let V=i.length/3;if(d){let Y=0,Q=J*Y;for(let oe=0;oe<te;oe++){let ce=_[oe];H(ce[2]+Q,ce[1]+Q,ce[0]+Q)}Y=h+2*m,Q=J*Y;for(let oe=0;oe<te;oe++){let ce=_[oe];H(ce[0]+Q,ce[1]+Q,ce[2]+Q)}}else{for(let Y=0;Y<te;Y++){let Q=_[Y];H(Q[2],Q[1],Q[0])}for(let Y=0;Y<te;Y++){let Q=_[Y];H(Q[0]+J*h,Q[1]+J*h,Q[2]+J*h)}}n.addGroup(V,i.length/3-V,0)})(),(function(){let V=i.length/3,Y=0;T(N,Y),Y+=N.length;for(let Q=0,oe=R.length;Q<oe;Q++){let ce=R[Q];T(ce,Y),Y+=ce.length}n.addGroup(V,i.length/3-V,1)})()}this.setAttribute("position",new Ue(i,3)),this.setAttribute("uv",new Ue(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let l=t[s];i.shapes.push(l.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let l=t[e.shapes[s]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ba[i.type]().fromJSON(i)),new r(n,e.options)}},xm={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],l=e[3*n],c=e[3*n+1],o=e[3*i],h=e[3*i+1];return[new ge(s,a),new ge(l,c),new ge(o,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],l=e[3*t+1],c=e[3*t+2],o=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],y=e[3*s],m=e[3*s+1],x=e[3*s+2];return Math.abs(l-h)<Math.abs(a-o)?[new ge(a,1-c),new ge(o,1-u),new ge(d,1-f),new ge(y,1-x)]:[new ge(l,1-c),new ge(h,1-u),new ge(p,1-f),new ge(m,1-x)]}},gs=class r extends Li{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Al=class r extends Li{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Rl=class r extends nt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let l=[],c=[],o=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new F,f=new ge;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let x=s+m/n*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),c.push(p.x,p.y,p.z),o.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let y=0;y<i;y++){let m=y*(n+1);for(let x=0;x<n;x++){let g=x+m,v=g,E=g+n+1,P=g+n+2,M=g+1;l.push(v,E,M),l.push(E,P,M)}}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ys=class r extends nt{constructor(e=new Gn([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],l=0,c=0;if(Array.isArray(e)===!1)o(e);else for(let h=0;h<e.length;h++)o(e[h]),this.addGroup(l,c,h),l+=c,c=0;function o(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;si.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,x=f.length;m<x;m++){let g=f[m];si.isClockWise(g)===!0&&(f[m]=g.reverse())}let y=si.triangulateShape(p,f);for(let m=0,x=f.length;m<x;m++){let g=f[m];p=p.concat(g)}for(let m=0,x=p.length;m<x;m++){let g=p[m];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let m=0,x=y.length;m<x;m++){let g=y[m],v=g[0]+u,E=g[1]+u,P=g[2]+u;n.push(v,E,P),c+=3}}this.setIndex(n),this.setAttribute("position",new Ue(i,3)),this.setAttribute("normal",new Ue(s,3)),this.setAttribute("uv",new Ue(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},jt=class r extends nt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],u=new F,d=new F,p=[],f=[],y=[],m=[];for(let x=0;x<=n;x++){let g=[],v=x/n,E=0;x===0&&a===0?E=.5/t:x===n&&c===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){let M=P/t;u.x=-e*Math.cos(i+M*s)*Math.sin(a+v*l),u.y=e*Math.cos(a+v*l),u.z=e*Math.sin(i+M*s)*Math.sin(a+v*l),f.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(M+E,1-v),g.push(o++)}h.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let v=h[x][g+1],E=h[x][g],P=h[x+1][g],M=h[x+1][g+1];(x!==0||a>0)&&p.push(v,E,M),(x!==n-1||c<Math.PI)&&p.push(E,P,M)}this.setIndex(p),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Cl=class r extends Li{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},qt=class r extends nt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],o=[],h=new F,u=new F,d=new F;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let y=f/i*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),l.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),o.push(f/i),o.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let y=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,x=(i+1)*(p-1)+f,g=(i+1)*p+f;a.push(y,m,g),a.push(m,x,g)}this.setIndex(a),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ll=class r extends nt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],o=[],h=[],u=new F,d=new F,p=new F,f=new F,y=new F,m=new F,x=new F;for(let v=0;v<=n;++v){let E=v/n*s*Math.PI*2;g(E,s,a,e,p),g(E+.01,s,a,e,f),m.subVectors(f,p),x.addVectors(f,p),y.crossVectors(m,x),x.crossVectors(y,m),y.normalize(),x.normalize();for(let P=0;P<=i;++P){let M=P/i*Math.PI*2,S=-t*Math.cos(M),C=t*Math.sin(M);u.x=p.x+(S*x.x+C*y.x),u.y=p.y+(S*x.y+C*y.y),u.z=p.z+(S*x.z+C*y.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),o.push(d.x,d.y,d.z),h.push(v/n),h.push(P/i)}}for(let v=1;v<=n;v++)for(let E=1;E<=i;E++){let P=(i+1)*(v-1)+(E-1),M=(i+1)*v+(E-1),S=(i+1)*v+E,C=(i+1)*(v-1)+E;l.push(P,M,C),l.push(M,S,C)}function g(v,E,P,M,S){let C=Math.cos(v),L=Math.sin(v),O=P/E*v,R=Math.cos(O);S.x=M*(2+R)*.5*C,S.y=M*(2+R)*L*.5,S.z=M*Math.sin(O)*.5}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ii=class r extends nt{constructor(e=new Oa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new F,c=new F,o=new ge,h=new F,u=[],d=[],p=[],f=[];function y(m){h=e.getPointAt(m/t,h);let x=a.normals[m],g=a.binormals[m];for(let v=0;v<=i;v++){let E=v/i*Math.PI*2,P=Math.sin(E),M=-Math.cos(E);c.x=M*x.x+P*g.x,c.y=M*x.y+P*g.y,c.z=M*x.z+P*g.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,u.push(l.x,l.y,l.z)}}(function(){for(let m=0;m<t;m++)y(m);y(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let x=0;x<=i;x++)o.x=m/t,o.y=x/i,p.push(o.x,o.y)})(),(function(){for(let m=1;m<=t;m++)for(let x=1;x<=i;x++){let g=(i+1)*(m-1)+(x-1),v=(i+1)*m+(x-1),E=(i+1)*m+x,P=(i+1)*(m-1)+x;f.push(g,v,P),f.push(v,E,P)}})()})(),this.setIndex(f),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Pl=class extends nt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new F,s=new F;if(e.index!==null){let a=e.attributes.position,l=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:l.count,materialIndex:0}]);for(let o=0,h=c.length;o<h;++o){let u=c[o],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let y=0;y<3;y++){let m=l.getX(p+y),x=l.getX(p+(y+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,x),wu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let l=0,c=a.count/3;l<c;l++)for(let o=0;o<3;o++){let h=3*l+o,u=3*l+(o+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),wu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function wu(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Ag=Object.freeze({__proto__:null,BoxGeometry:Et,CapsuleGeometry:bl,CircleGeometry:wn,ConeGeometry:ds,CylinderGeometry:Pt,DodecahedronGeometry:Sl,EdgesGeometry:Tl,ExtrudeGeometry:br,IcosahedronGeometry:gs,LatheGeometry:Mr,OctahedronGeometry:Al,PlaneGeometry:Ft,PolyhedronGeometry:Li,RingGeometry:Rl,ShapeGeometry:ys,SphereGeometry:jt,TetrahedronGeometry:Cl,TorusGeometry:qt,TorusKnotGeometry:Ll,TubeGeometry:Ii,WireframeGeometry:Pl});var at=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kt=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ua(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function vm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function _m(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,i){return r[n]-r[i]})),t}function Eu(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let l=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[l+c]}return i}function td(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var ci=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let l=t[1];e<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Il=class extends ci{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,l=i[s],c=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case xh:s=e,l=2*t-n;break;case vh:s=i.length-2,l=t+i[s]-i[s+1];break;default:s=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xh:a=e,c=2*n-t;break;case vh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let o=.5*(n-t),h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),y=f*f,m=y*f,x=-d*m+2*d*y-d*f,g=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*y+.5*f,E=p*m-p*y;for(let P=0;P!==l;++P)s[P]=x*a[h+P]+g*a[o+P]+v*a[c+P]+E*a[u+P];return s}},Nl=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==l;++d)s[d]=a[o+d]*u+a[c+d]*h;return s}},Dl=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Il(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case Ai:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Ai;case this.InterpolantFactoryMethodSmooth:return fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(i!==void 0&&vm(i))for(let l=0,c=i.length;l!==c;++l){let o=i[l];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fo,s=e.length-1,a=1;for(let l=1;l<s;++l){let c=!1,o=e[l];if(o!==e[l+1]&&(l!==1||o!==e[0]))if(i)c=!0;else{let h=l*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let h=l*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};sn.prototype.TimeBufferType=Float32Array,sn.prototype.ValueBufferType=Float32Array,sn.prototype.DefaultInterpolation=Ai;var ei=class extends sn{};ei.prototype.ValueTypeName="bool",ei.prototype.ValueBufferType=Array,ei.prototype.DefaultInterpolation=dr,ei.prototype.InterpolantFactoryMethodLinear=void 0,ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends sn{};Fa.prototype.ValueTypeName="color";var Hn=class extends sn{};Hn.prototype.ValueTypeName="number";var Ul=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(i-t),o=e*l;for(let h=o+l;o!==h;o+=4)$t.slerpFlat(s,0,a,o-l,a,o,c);return s}},Sn=class extends sn{InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}};Sn.prototype.ValueTypeName="quaternion",Sn.prototype.DefaultInterpolation=Ai,Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends sn{};ti.prototype.ValueTypeName="string",ti.prototype.ValueBufferType=Array,ti.prototype.DefaultInterpolation=dr,ti.prototype.InterpolantFactoryMethodLinear=void 0,ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Vn=class extends sn{};Vn.prototype.ValueTypeName="vector";var ka=class{constructor(e,t=-1,n,i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=rn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(Mm(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(sn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let l=0;l<s;l++){let c=[],o=[];c.push((l+s-1)%s,l,(l+1)%s),o.push(0,1,0);let h=_m(c);c=Eu(c,1,h),o=Eu(o,1,h),i||c[0]!==0||(c.push(s),o.push(o[0])),a.push(new Hn(".morphTargetInfluences["+t[l].name+"]",c,o).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,c=e.length;l<c;l++){let o=e[l],h=o.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(o)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let y=[],m=[];td(d,y,m,p),y.length!==0&&f.push(new h(u,y,m))}},i=[],s=e.name||"default",a=e.fps||30,l=e.blendMode,c=e.length||-1,o=e.hierarchy||[];for(let h=0;h<o.length;h++){let u=o[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let y=[],m=[];for(let x=0;x!==u[p].morphTargets.length;++x){let g=u[p];y.push(g.time),m.push(g.morphTarget===f?1:0)}i.push(new Hn(".morphTargetInfluence["+f+"]",y,m))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(Vn,d+".position",u,"pos",i),n(Sn,d+".quaternion",u,"rot",i),n(Vn,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,l)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Mm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hn;case"vector":case"vector2":case"vector3":case"vector4":return Vn;case"color":return Fa;case"quaternion":return Sn;case"bool":case"boolean":return ei;case"string":return ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];td(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var ii={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Ol=class{constructor(e,t,n){let i=this,s,a=!1,l=0,c=0,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,l,c),a=!0},this.itemEnd=function(h){l++,i.onProgress!==void 0&&i.onProgress(h,l,c),l===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=o.length;u<d;u+=2){let p=o[u],f=o[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},bm=new Ol,Wn=class{constructor(e){this.manager=e!==void 0?e:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var In={},zl=class extends Error{constructor(e,t){super(e),this.response=t}},xs=class extends Wn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ii.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(In[e]!==void 0)return void In[e].push({onLoad:t,onProgress:n,onError:i});In[e]=[],In[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),l=this.mimeType,c=this.responseType;fetch(a).then((o=>{if(o.status===200||o.status===0){if(o.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let h=In[e],u=o.body.getReader(),d=o.headers.get("Content-Length")||o.headers.get("X-File-Size"),p=d?parseInt(d):0,f=p!==0,y=0,m=new ReadableStream({start(x){(function g(){u.read().then((({done:v,value:E})=>{if(v)x.close();else{y+=E.byteLength;let P=new ProgressEvent("progress",{lengthComputable:f,loaded:y,total:p});for(let M=0,S=h.length;M<S;M++){let C=h[M];C.onProgress&&C.onProgress(P)}x.enqueue(E),g()}}))})()}});return new Response(m)}throw new zl(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)})).then((o=>{switch(c){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then((h=>new DOMParser().parseFromString(h,l)));case"json":return o.json();default:if(l===void 0)return o.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return o.arrayBuffer().then((p=>d.decode(p)))}}})).then((o=>{ii.add(e,o);let h=In[e];delete In[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(o)}})).catch((o=>{let h=In[e];if(h===void 0)throw this.manager.itemError(e),o;delete In[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(o)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Bl=class extends Wn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ii.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let l=ns("img");function c(){h(),ii.add(e,this),t&&t(this),s.manager.itemEnd(e)}function o(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",o,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}};var Ga=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let s=new Ct,a=new Bl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)}),n,i),s}},Sr=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},vs=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wo=new Fe,Au=new F,Ru=new F,_s=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),Wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=class extends _s{constructor(){super(new vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*fr*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ha=class extends Sr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Fl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cu=new Fe,qr=new F,Xo=new F,kl=class extends _s{constructor(){super(new vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(qr),Xo.copy(n.position),Xo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xo),n.updateMatrixWorld(),i.makeTranslation(-qr.x,-qr.y,-qr.z),Cu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu)}},Va=class extends Sr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gl=class extends _s{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Wa=class extends Wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ii.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((o=>{t&&t(o),s.manager.itemEnd(e)})).catch((o=>{i&&i(o)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader;let c=fetch(e,l).then((function(o){return o.blob()})).then((function(o){return createImageBitmap(o,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(o){return ii.add(e,o),t&&t(o),s.manager.itemEnd(e),o})).catch((function(o){i&&i(o),ii.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));ii.add(e,c),s.manager.itemStart(e)}};var Rg=new Fe,Cg=new Fe,Lg=new Fe;var Pg=new F,Ig=new $t,Ng=new F,Dg=new F;var Ug=new F,Og=new $t,zg=new F,Bg=new F;var Kl="\\[\\]\\.:\\/",Sm=new RegExp("["+Kl+"]","g"),jo="[^"+Kl+"]",Tm="[^"+Kl.replace("\\.","")+"]",wm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",jo)+/(WCOD+)?/.source.replace("WCOD",Tm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo)+"$"),Em=["material","materials","bones","map"],ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Em.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(o!==void 0){if(e[o]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[o]}}let a=e[i];if(a===void 0){let o=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",e)}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=class{constructor(r,e,t){let n=t||ut.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray],ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fg=new Float32Array(1);var Xa=class{constructor(e,t,n=0,i=1/0){this.ray=new Ri(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Hl(e,this,n,t),n.sort(Lu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Hl(e[i],this,n,t);return n.sort(Lu),n}};function Lu(r,e){return r.distance-e.distance}function Hl(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,a=i.length;s<a;s++)Hl(i[s],e,t,!0)}}var kg=new ge;var Gg=new F,Hg=new F;var Vg=new F;var Wg=new F,Xg=new Fe,jg=new Fe;var qg=new F,Yg=new Oe,Zg=new Oe;var Kg=new F,Jg=new F,$g=new F;var Qg=new F,e0=new rs;var t0=new Lt;var n0=new F;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Er={cityhall:{lat:37.199565,lon:126.8314048,address:"\uACBD\uAE30\uB3C4 \uD654\uC131\uC2DC \uB9CC\uC138\uAD6C \uB0A8\uC591\uC74D \uC2DC\uCCAD\uB85C 159",source:"https://www.hscity.go.kr/www/intro/ctyhllInfo/ctyhllGdcc/ctyhllGdcc01.jsp",coordinatesSource:"https://findby.co.kr/details/18274-415913210146-st-69820969a50871f49556ca23"},"ai-center":{lat:37.200207,lon:126.8299881,address:"\uACBD\uAE30\uB3C4 \uD654\uC131\uC2DC \uB9CC\uC138\uAD6C \uB0A8\uC591\uC74D \uB0A8\uC591\uB85C 708",source:"https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode=1051&q_bbscttSn=20260325180603290",coordinatesSource:"https://ko.findby.co.kr/details/18274-415913210014-st-6982096ea50871f49556f8b2",displayOffset:{x:-85,y:0}},gibae:{lat:37.224281,lon:126.9845292,address:"\uACBD\uAE30\uB3C4 \uD654\uC131\uC2DC \uD6A8\uD589\uAD6C \uAE30\uC548\uB0A8\uB85C 62",source:"https://www.hscity.go.kr/town/dept/BD_selectDeptCntnts.do?q_cntntsTy=directions&q_deptCode=57500120000",coordinatesSource:"https://ko.findby.co.kr/details/18341-415933210011-st-69820a5ca50871f4955e9455"},stadium:{lat:37.1375437,lon:126.9242565,address:"\uACBD\uAE30\uB3C4 \uD654\uC131\uC2DC \uB9CC\uC138\uAD6C \uD5A5\uB0A8\uC74D \uD5A5\uB0A8\uB85C 470",source:"https://tour.hscity.go.kr/NEW/2exp/town16.jsp",coordinatesSource:"https://ko.findby.co.kr/details/18588-415913210121-st-69820a27a50871f4955cea51"},tomb:{lat:37.21222,lon:126.99056,source:"https://royal.khs.go.kr/ROYAL/contents/R707000000.do?ilIdx=20231030072351914906&schGroupCode=rtm",coordinatesSource:"https://en.wikipedia.org/wiki/Yunggeolleung",displayOffset:{x:0,y:12}}};function Am({lat:r,lon:e}){return{x:550+(e-Er.cityhall.lon)*2300,y:333-(r-Er.cityhall.lat)*2300/Math.cos(Er.cityhall.lat*Math.PI/180)}}function Yt(r){let e=Er[r],t=Am(e);return{x:t.x+(e.displayOffset?.x||0),y:t.y+(e.displayOffset?.y||0),geoAnchor:t,locationId:r}}function Jl(r,e,{box:t,orb:n,label:i}){let s="#d7d7d0",a="#efeee7",l="#467b80",c="#425c60",o=new Be;o.name=e==="cityhall"?"cityhall-photo-campus":"ai-center-photo-four-floors",r.add(o);let h=new Map,u=C=>(h.has(C)||h.set(C,new at({color:C,roughness:.67})),h.get(C));function d(C,L,O,R,_,N,D){let J=new Ce(new Pt(N,N,D,40),u(L));return J.position.set(O,R,_),C.add(J),J}function p(C,L,O,R,_){let N=new Gn;L.forEach(([te,X],k)=>k?N.lineTo(te,-X):N.moveTo(te,-X)),N.closePath();let D=new br(N,{depth:R,bevelEnabled:!1});D.rotateX(-Math.PI/2);let J=new Ce(D,u(_));return J.position.y=O,C.add(J),J}function f(C,L,O,R,_,N=1.1){t(C,l,L,_,O,R,N,.09);for(let D=L-R/2;D<=L+R/2;D+=1.15)t(C,"#b6c2ba",D,_,O+.07,.055,N,.06);t(C,a,L,_+N/2+.13,O+.08,R+.12,.18,.18)}function y(C,L,O,R=9,_=2){t(C,"#9ba6a3",L,.04,O,R*1.4+.6,.06,_*2.8);for(let N=0;N<_;N++)for(let D=0;D<=R;D++)t(C,"#f3eedb",L-R*.7+D*1.4,.09,O+(N-(_-1)/2)*2.8,.035,.03,2.3);for(let N=0;N<R;N+=2){let D=O+(N%3===0?1:-1)*(_-1)*1.4;t(C,N%3?"#eef0e8":"#7b969b",L-R*.7+N*1.4+.7,.4,D,.9,.6,1.8),t(C,"#456e79",L-R*.7+N*1.4+.7,.77,D,.8,.22,.9)}}if(e==="cityhall"){o.scale.setScalar(.62),t(o,"#ccd4c4",0,-.07,3,49,.14,46),p(o,[[-21,-8],[21,-8],[16,-1],[8,1],[3,2],[-3,2],[-8,1],[-16,-1]],0,8.6,s);for(let D=0;D<5;D++){let J=.95+D*1.55,te=new Be;te.name="cityhall-storey-"+(D+1),o.add(te);for(let X of[-1,1])f(te,X*9,1.05,11.5,J,.95),f(te,X*17,-.8,3.2,J,.95),t(te,a,X*11,J+.75,.9,17,.22,.5)}for(let D of[-1,1])for(let J=0;J<4;J++)t(o,a,D*(16+J*1.45),8.8-J*.62,-5.1+J*.7,2.1,.3,7-J*.8);t(o,"#e9e8e1",0,5.2,-.2,5.2,10.4,7.2),f(o,0,3.45,2.4,4.8,6.2),t(o,a,0,10.6,-.2,6,.45,7.7);let L=d(o,"#6e9692",0,10.92,-.2,.65,.07);L.name="cityhall-roof-emblem",t(o,"#bfc9be",0,1,4.2,4,2,3.2),t(o,a,0,2.2,5.7,6,.25,3.2);for(let D of[-2.5,2.5])t(o,a,D,1.05,6.8,.25,2.1,.25);i(o,"\uD654\uC131\uD2B9\uB840\uC2DC\uCCAD",0,9.5,3.55,7.7,"#244c4b");let O=new Be;O.name="cityhall-civil-wing",O.position.set(-18,0,5.2),O.rotation.y=-.55,o.add(O),t(O,s,0,2.8,0,9.5,5.6,7.2);for(let D=0;D<3;D++)f(O,0,3.66,7.8,1+D*1.65,1.05);t(O,a,0,5.8,0,10,.3,7.8),i(O,"\uBBFC\uC6D0\uB3D9",0,5,3.8,5);let R=new Be;R.name="cityhall-council-wing",R.position.set(18,0,5.4),o.add(R);let _=[[-4,-4],[2,-4]];for(let D=0;D<=20;D++){let J=-Math.PI/2+D*Math.PI/20;_.push([2+4*Math.cos(J),4*Math.sin(J)])}_.push([-4,4]),p(R,_,0,5.8,s),t(R,a,0,6,0,9,.3,9),f(R,1,4.2,6.5,3.3,4.2),t(R,a,-3.1,3.3,4.35,.4,5,.3),i(R,"\uC758\uD68C\uB3D9",0,5.3,4.4,5),t(o,s,9,2.2,-14,17,4.4,4);for(let D=0;D<3;D++)f(o,9,-11.95,15,.8+D*1.25,.8);i(o,"\uBCC4\uAD00\uB3D9",9,5,-14,7),t(o,"#e8e1cd",12,1.5,-20,12,3,4.6),t(o,"#a7b784",12,3.15,-20,12.6,.3,5),i(o,"\uC9C1\uC7A5\uC5B4\uB9B0\uC774\uC9D1",12,3.8,-20,8),t(o,"#e1e2d6",0,.02,12,11,.05,24),t(o,"#bfc9ba",0,.04,12,2.2,.04,24),y(o,-10,15,8,2),y(o,12,15,7,2),y(o,-8,-15,8,1),d(o,"#dce2d8",0,.18,13,3.4,.36),d(o,"#7e9690",0,1.8,13,.45,3.1);let N=new Ce(new qt(1.15,.17,8,32),u("#d5d8cf"));N.position.set(0,3.5,13),o.add(N);for(let D of[-2,0,2])d(o,"#b8c1b7",D,.2,9.2,.45,.4),d(o,"#a5b4b2",D,4,9.2,.045,7.5),t(o,D===0?"#fbfaf2":"#8ab1c0",D+.45,7.1,9.2,.9,.65,.025);for(let D of[-22,-6,6,23])for(let J of[10,20])d(o,"#8b7d64",D,.9,J,.13,1.8),n(o,"#719568",D,2.1,J,1.6,1.5,1.5);return i(o,"\uC2DC\uCCAD \uC911\uC559\uAD11\uC7A5",0,.2,22,8),{w:29,d:13,h:7,entrance:{x:0,z:5.4},blocks:[{x:0,z:-2,w:26,d:7,h:7},{x:-11.2,z:3.2,w:7,d:6,h:4},{x:11.2,z:3.3,w:7,d:6,h:4},{x:5.6,z:-8.7,w:11,d:3,h:3}]}}let m=12,x=8.2,g=2.1,v=10.8,E=new Gn;E.moveTo(-m/2,-x/2),E.lineTo(m/2,-x/2),E.lineTo(m/2,x/2),E.lineTo(-m/2+g,x/2),E.quadraticCurveTo(-m/2,x/2,-m/2,x/2-g),E.closePath();function P(C,L,O){let R=new br(E,{depth:L,bevelEnabled:!1,curveSegments:20});R.rotateX(Math.PI/2);let _=new Ce(R,u(O));return _.position.y=C+L,o.add(_),_}for(let C=0;C<4;C++){let L=P(C*2.7,2.68,s);L.name="ai-center-storey-"+(C+1),P(C*2.7+.06,.09,"#a4aaa7")}for(let C=0;C<3;C++)for(let L of[-2.9,-.2,2.6,4.8])t(o,c,L,1.45+C*2.7,4.12,.46,1.55,.05),t(o,"#90adb6",L+.06,1.45+C*2.7,4.16,.19,1.4,.025),t(o,"#edefe7",L-.27,1.45+C*2.7,4.18,.08,1.8,.12);f(o,.8,4.14,10.1,9.45,1.7);for(let C=0;C<=14;C++){let L=C*Math.PI/2/14,O=-3.9-2.12*Math.sin(L),R=2+2.12*Math.cos(L),_=t(o,l,O,9.45,R,.34,1.7,.07);_.rotation.y=-L;let N=t(o,"#abb6b3",O,9.45,R,.04,1.8,.1);N.rotation.y=-L}for(let C=0;C<3;C++)for(let L of[-2.9,-.6,1.1]){let O=t(o,c,-6.06,1.5+C*2.7,L,.06,1.5,.45);O.name="narrow-side-window"}P(10.8,.35,"#c1c5bf"),P(11.15,.25,"#d9d9d1"),t(o,"#4f6469",1.3,1.25,4.22,3.6,2.5,.12),t(o,"#cbd3cc",1.3,2.9,5.1,7,.35,2.5);for(let C of[-1.9,4.5])t(o,"#b5bdb7",C,1.4,5.9,.24,2.8,.28);for(let C=0;C<5;C++)t(o,"#c5cac1",1.3,.12+C*.1,7-C*.35,4,.2+C*.2,.5);let M=t(o,"#b5beb5",5,.3,6.7,1.5,.15,4.6);M.rotation.x=-.12;for(let C of[4.2,5.8]){t(o,"#717e7d",C,1.1,6.7,.05,.05,4.8);for(let L of[4.7,6.7,8.7])t(o,"#8d9996",C,.6,L,.04,1.1,.04)}i(o,"AI\uD601\uC2E0\uC13C\uD130",.2,10.65,4.22,7.7,"#334c53"),i(o,"\uC2A4\uB9C8\uD2B8\uB3C4\uC2DC \uD1B5\uD569\uC6B4\uC601\uC13C\uD130",.5,3.4,5.3,6.4,"#4c6667"),t(o,"#d7dcd1",0,-.08,2,15,.15,16),y(o,-.5,10.2,8,1);let S=new Be;S.name="yellow-campus-bus",S.position.set(-8.7,0,6.5),o.add(S),t(S,"#ddbd44",0,1.05,0,2.1,1.5,5),t(S,"#5a8288",0,1.6,.1,2.14,.55,3.8);for(let C of[-1.6,1.6])for(let L of[-1,1])d(S,"#334548",L,.4,C,.35,.25).rotation.z=Math.PI/2;return{w:12.5,d:9,h:11.5,entrance:{x:1.3,z:8.1},blocks:[{x:0,z:0,w:12.5,d:8.5,h:11.5}]}}var nd=[[1284,214,32,5.2,6],[1270,550,25,5.5,6]],$l=[[1042,214,36,44],[1114,465,78,36],[1050,560,34,45],[1242,550,27,43]],bs=(r,e,t=0)=>$l.some(([n,i,s,a])=>Math.abs(r-n)<s/2+t&&Math.abs(e-i)<a/2+t);var id=[[1010,180],[1325,180],[1325,610],[1030,610],[1010,430]],rd=[[[980,272],[1310,272]],[[1080,430],[1310,430]],[[950,595],[1310,595]],[[1310,272],[1310,595]],[[1195,272],[1195,595]],[[1080,390],[1080,595]],[[980,272],[980,390],[950,595]],[[1100,254],[1100,272]],[[1210,269],[1210,272]],[[1148,342],[1148,390]],[[1250,386],[1250,430]],[[1235,519],[1195,519]],[[1082,337],[1080,390]],[[1080,494],[1195,494]],[[1080,576],[1195,576]],[[1172,535],[1195,535]]];function Ql(r,e,t){let n=1/0;for(let i=1;i<t.length;i++){let[s,a]=t[i-1],[l,c]=t[i],o=l-s,h=c-a,u=Math.max(0,Math.min(1,((r-s)*o+(e-a)*h)/(o*o+h*h||1)));n=Math.min(n,Math.hypot(r-s-u*o,e-a-u*h))}return n}function Di(r,e,t=16){return rd.some(n=>Ql(r,e,n)<t)}function sd(r){r.save(),r.lineCap="round",r.lineJoin="round";for(let e of rd)r.beginPath(),e.forEach((t,n)=>n?r.lineTo(...t):r.moveTo(...t)),r.strokeStyle="#d6d5cb",r.lineWidth=23,r.stroke(),r.strokeStyle="#788087",r.lineWidth=13,r.stroke(),r.strokeStyle="#eee9d1",r.lineWidth=.8,r.setLineDash([7,9]),r.stroke(),r.setLineDash([]);for(let[e,t]of[[1195,430],[1080,430],[1195,494],[1195,576]]){r.fillStyle="#eeeade";for(let n=-3;n<=3;n++)r.fillRect(e-5,t+n*3,10,1.5)}r.restore()}function Ss(r,e,t,n=.36){return t.rx&&t.rz?((r-t.x)/(t.rx+n))**2+((e-t.z)/(t.rz+n))**2<1:t.r?Math.hypot(r-t.x,e-t.z)<t.r+n:Math.abs(r-t.x)<t.w+n&&Math.abs(e-t.z)<t.d+n}function ad(r,e,t,n){let i=Math.max(1,Math.ceil(Math.hypot(e,t)/.18));for(let s=0;s<i;s++){let a=r.x+e/i,l=r.z+t/i;n(a,l)?(r.x=a,r.z=l):(n(a,r.z)&&(r.x=a),n(r.x,l)&&(r.z=l))}return r}var $a=[[344.3,783.3],[350.2,783.4],[356.9,757],[375.9,734.8],[212.1,577.4],[205.1,563],[189.8,563.4],[192.4,560.3],[210.5,562.8],[213.6,558],[208.4,534],[193.2,504.8],[202,497.2],[202,491.3],[171.6,493.2],[158.5,505.6],[170.9,493.3],[204.6,488.2],[215.7,471.9],[236,465.9],[239.5,469.3],[228.2,452.2],[208.6,443.1],[179.7,455.6],[169.1,453.5],[153.2,461.4],[154.8,458.2],[144,462],[134.9,459.3],[136.4,454.7],[152.8,446.9],[160.3,436.1],[143.4,386],[151.2,389.1],[147.5,389.6],[151,399.4],[157.9,398.8],[174.7,366.4],[180.2,363.2],[172.3,357],[157.7,359],[141.9,380.7],[134.4,379.1],[146,360],[136.6,358],[145.7,338.7],[159.8,275.2],[156.4,252.6],[130.4,211.1],[129,194.4],[132.7,192.7],[127.1,171.9],[141.5,153.8],[144.1,141.6],[138.3,129],[96.4,91.6],[126.7,115.3],[128.1,110],[152.4,103.3],[160.4,90.8],[161,79.7],[131.9,75.9],[96.9,86.6],[88.7,97.5],[96.8,85.9],[131.7,75.2],[161.6,76.2],[161.8,116.9],[178.3,121.3],[191.8,106.4],[212.4,108.3],[204.3,124.3],[192.3,131.7],[184.8,130],[196.5,168],[202.1,174.5],[210.2,173.8],[219.1,162.6],[243.6,163.6],[258.8,172.5],[270.1,171.5],[283.4,180],[305.3,176.9],[324.8,196.1],[339.8,182.2],[342.5,185],[350.3,180.4],[353.3,184.7],[377.2,183.7],[378.2,197.5],[391.6,196.8],[394.8,207.9],[399.3,207.9],[400.3,199.3],[414.5,199.3],[419.4,205.9],[420.3,232],[429.2,238.5],[435.2,250.7],[443.4,241.8],[424.7,224],[424.6,206.1],[450,210.8],[447.2,180],[458.6,168.8],[452.5,147],[465.2,136.9],[493.6,148.9],[498.9,145.5],[492.1,139.9],[482.7,119.9],[484.3,73],[504.2,75.1],[516.9,82],[527.7,95.8],[535.6,118.5],[553.8,120.6],[563.9,141.9],[575,147.8],[570.7,152.9],[575.9,167],[585.4,174.9],[583.6,162],[589.5,154.6],[585.9,150],[595.8,144.2],[603.1,131.5],[619.5,132.2],[643.4,119.4],[617.7,131.1],[613.2,112.7],[616.2,106.9],[639.5,111.8],[651,96.9],[676.1,105.6],[701.1,79.4],[711.7,83.3],[731.2,81.1],[739.6,96.4],[755.2,107.9],[763.2,120.1],[760.1,135.2],[768.5,164],[779.8,175.4],[804.5,173.7],[812,178.6],[818.3,197.9],[825.7,203.4],[828.9,222.2],[851.7,236.2],[859.9,252.7],[874.3,250.9],[881.9,243],[890.9,245],[896.8,238.2],[900.6,245.2],[917.8,252.1],[921.8,261.8],[927.1,259.7],[932.1,249.5],[943.6,258.3],[973.9,265.2],[977.1,247.9],[992,244.2],[1002.6,232],[1007,220.5],[1016.4,211.3],[1017.2,201.5],[1020.5,202.7],[1012.9,229.9],[1017.9,234.8],[1028.1,242.3],[1041.7,238.4],[1045.5,240.9],[1043.4,246.5],[1075.4,221.7],[1079.9,250.4],[1092.7,255.1],[1101.4,270.5],[1123.5,287.2],[1160.5,278.2],[1190.8,277.8],[1231.6,290.2],[1253.5,280],[1264.4,277.8],[1266.9,281.8],[1266.7,294.8],[1279.3,314],[1267.3,335.6],[1284,351.8],[1287.4,360.3],[1284.1,375],[1286.8,389.2],[1280.3,397.4],[1271.6,400.4],[1259.9,417],[1224.5,419.5],[1226.9,430.3],[1213.9,441.7],[1215.7,476.9],[1212.5,484.8],[1201.8,487.5],[1181.2,487.5],[1158.5,494.8],[1150.9,482.4],[1146.3,457.4],[1138.5,448.5],[1095.3,436.9],[1084,415.1],[1085.8,378.5],[1072.3,374.2],[1075.3,357.9],[1069.8,335.9],[1061.2,334.8],[1052.5,340.9],[1029.1,344.3],[1008,333.6],[987,331.8],[981.1,338.8],[942.3,352.9],[946.6,368.6],[943.4,372.7],[938,370.9],[930.3,381.3],[936,385.8],[930.2,393.5],[922.3,395.2],[925.5,389.8],[922.8,387.1],[913.2,402],[927.8,408.9],[937.7,419.9],[964,423.1],[981.6,431.1],[992.3,448.5],[993.6,454.8],[987.2,464.3],[995.1,481.3],[997.1,498],[1005.1,509.8],[964.2,527.7],[927.8,533.3],[919,540.8],[922,556.2],[913.4,566],[919,570.3],[922,567.3],[921.6,570.3],[911.5,571.1],[914.2,578.8],[923.4,578.8],[925.3,582.6],[914,585.8],[920.4,593],[917.8,620.9],[921,627.4],[914.1,639.3],[925.1,649.7],[921.8,654.2],[916.6,646.6],[903.1,645.9],[916.1,670.9],[902.9,675.5],[908.5,684.2],[917.5,688.4],[916,695.3],[890.1,689.9],[869.5,692.5],[855,685.6],[843.2,700.9],[809.6,697.9],[807.1,717.4],[790,720.3],[770.1,714.9],[763.3,699.7],[744.2,708.1],[731.9,706.1],[725,697.9],[711.6,696],[711,684.8],[692.5,698.4],[662.4,702.8],[648.2,742.4],[601.2,822.4],[588.9,837.8],[568.5,849.1],[468.4,851.6],[462.7,817.7],[450.2,806.5],[362.1,806.4],[358,802.4],[358.1,791.2],[344.3,783.3]],Rr=[[38,381],[68,371],[104,388],[125,420],[112,459],[75,473],[40,448],[29,410],[38,381]],Ts=[["\uC1A1\uC0B0",331,230],["\uB0A8\uC591",550,280],["\uBD09\uB2F4",800,195],["\uD5A5\uB0A8",764,575],["\uC6B0\uC815",485,730],["\uC7A5\uC548",665,755],["\uBCD1\uC810",985,260],["\uB3D9\uD0C4",1180,295]],Oi=[[90,450],[195,450],[270,395],[340,345],[540,385],[690,375],[815,355],[980,355],[980,390],[1125,390],[1240,400]],Rm=[[[945,270],[940,355]],[[550,367],[540,385]],[[795,289],[815,355]],[[Yt("stadium").x,Yt("stadium").y+34],[690,375]],[[1100,254],[1125,390]],[[500,699],[540,385]],[[650,724],[690,375]],[[1235,519],[1240,400]],[[1085,384],[1125,390]],[[77,451],[90,450]],[[1210,269],[1240,400]],[[1150,384],[1125,390]],[[Yt("tomb").x,Yt("tomb").y+34],[930,355]],[[205,579],[195,450]],[[155,379],[195,450]],[[930,380],[930,355]],[[1250,389],[1240,400]]],od=["cityhall","ai-center","gibae","stadium","tomb"].map(r=>{let e=Yt(r);return[e.x,e.y]}).concat([[945,230],[795,255],[1100,220],[500,665],[650,690],[1235,485],[1085,350],[77,417],[1210,235],[1150,350],[205,545],[155,345]]),ec={x:159,y:580};function Ja(r,e){r.beginPath(),e.forEach((t,n)=>n?r.lineTo(...t):r.moveTo(...t)),r.closePath()}function Ar(r,e,t=$a){let n=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let[a,l]=t[i],[c,o]=t[s];l>e!=o>e&&r<(c-a)*(e-l)/(o-l)+a&&(n=!n)}return n}function Ui(r,e,t=Oi){let n=1/0;for(let i=1;i<t.length;i++){let[s,a]=t[i-1],[l,c]=t[i],o=l-s,h=c-a,u=Math.max(0,Math.min(1,((r-s)*o+(e-a)*h)/(o*o+h*h||1)));n=Math.min(n,Math.hypot(r-s-u*o,e-a-u*h))}return n}var ld=[[305,0],[1353,0],[1353,1e3],[530,1e3],[520,830],[680,690],[680,490],[480,240],[305,150]];function Xn(r,e){return Ar(r,e,ld)||Di(r,e,16)||Ar(r,e)||Ar(r,e,id)||Ar(r,e,Rr)||Ui(r,e)<23||Rm.some(t=>Ui(r,e,t)<25)||od.some(t=>Math.hypot(r-t[0],e-t[1])<58)}function cd(r,e,t){let n=r.createLinearGradient(0,0,e,t);n.addColorStop(0,"#8fced8"),n.addColorStop(1,"#5eb5c9"),r.fillStyle=n,r.fillRect(0,0,e,t),r.fillStyle="#dce5ce",Ja(r,ld),r.fill();for(let s=20;s<370;s+=47)for(let a=35;a<t;a+=53)Xn(s,a)||(r.strokeStyle="#e5f9f03a",r.lineWidth=2,r.beginPath(),r.moveTo(s,a),r.quadraticCurveTo(s+7,a+5,s+14,a),r.stroke());for(let s of[$a,Rr]){Ja(r,s);let a=r.createLinearGradient(200,0,1e3,0);a.addColorStop(0,"#b8d6a0"),a.addColorStop(1,"#dce5ce"),r.fillStyle=a,r.fill(),s===Rr&&(r.strokeStyle="#e1d5ad",r.lineWidth=9,r.lineJoin="round",r.stroke())}r.save(),Ja(r,$a),r.clip();let i=r.createLinearGradient(300,0,1250,780);i.addColorStop(0,"#b4d59d"),i.addColorStop(.5,"#c2daaa"),i.addColorStop(1,"#dce5ce"),r.fillStyle=i,r.fillRect(0,0,e,t);for(let s=470;s<790;s+=39)for(let a=340;a<800;a+=58)r.fillStyle=(a+s)%3?"#cbd7a2":"#adc58a",r.fillRect(a,s,50,30),r.strokeStyle="#97b57a",r.lineWidth=1,r.strokeRect(a,s,50,30);r.restore();for(let[s,a]of od){let l=r.createRadialGradient(s,a,0,s,a,65);l.addColorStop(0,"#bdd5a680"),l.addColorStop(1,"#bdd5a600"),r.fillStyle=l,r.fillRect(s-65,a-65,130,130)}r.fillStyle="#387c90",r.font="700 33px sans-serif",r.fillText("\uC11C \uD574",67,740),r.font="18px sans-serif",r.fillText("WEST SEA",55,770),r.fillStyle="#8b9c87",r.font="16px sans-serif",r.fillText("\uC218\uC6D0",920,110),r.fillText("\uC624\uC0B0",1040,505),r.fillText("\uD3C9\uD0DD",880,890),r.fillText("\uC2DC\uD654\uD638",275,120)}function hd(r){r.save(),r.lineJoin="round",r.lineCap="round";for(let e of[$a,Rr])Ja(r,e),r.strokeStyle="#fff8dfdd",r.lineWidth=5.4,r.stroke(),r.strokeStyle="#367d72",r.lineWidth=2.4,r.stroke();r.restore()}var At=1.35,ws=.8,Ie={width:1353,height:1e3,scale:.18*At,shore:170};var Cm=[{type:"temple",x:945,y:230},{type:"bldg",stage:0,x:550,y:333},{type:"bldg",stage:1,x:795,y:255},{type:"bldg",stage:2,x:740,y:535},{type:"bldg",stage:4,x:1100,y:220},{type:"bldg",stage:5,x:500,y:665},{type:"bldg",stage:6,x:650,y:690},{type:"bldg",stage:7,x:1235,y:485},{type:"bldg",stage:8,x:1082,y:310},{type:"bldg",stage:9,x:77,y:417},{type:"goal",x:1210,y:235},{type:"gtx",x:1148,y:306},{type:"tomb",x:895,y:285},{type:"lake",x:1125,y:535,r:40,name:"\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"},{type:"lake",x:450,y:510,r:60,name:"\uD654\uC131\uD638"},{type:"tower",x:205,y:545,name:"\uAD81\uD3C9\uD56D \uC804\uB9DD\uB300"},{type:"tower",x:155,y:345,name:"\uC804\uACE1\uD56D \uC804\uB9DD\uB300"},{type:"boat2",x:150,y:570},{type:"boat2",x:70,y:300},{type:"signpost",x:550,y:420,label:"\uC11C\uD574\uC548 \u2190  \xB7  \uB3D9\uD0C4 \u2192"},{type:"signpost",x:760,y:430,label:"\uBD09\uB2F4 \u2191  \xB7  \uD5A5\uB0A8 \u2193"},{type:"signpost",x:1190,y:415,label:"\uB3D9\uD0C4\uC5ED \u2191  \xB7  \uD638\uC218\uACF5\uC6D0 \u2193"},{type:"fossils",x:360,y:290},{type:"memorial",x:650,y:600},{type:"fortress",x:310,y:405},{type:"wetlands",x:560,y:190},{type:"vineyard",x:460,y:260},{type:"agcenter",x:700,y:780}],ud=[{key:"birth",x:550,y:367},{key:"school",x:795,y:289},{key:"youth",x:740,y:569},{key:"marry",x:990,y:344},{key:"home",x:1100,y:254},{key:"old",x:500,y:699},{key:"kimchi",x:650,y:724},{key:"trash",x:1235,y:519},{key:"plant",x:1082,y:344},{key:"sea",x:77,y:451},{key:"trash2",x:1160,y:494}],dd=["\uD654\uC131\uC2DC\uCCAD","\uBD09\uB2F4 \uD559\uAD50","\uD654\uC131\uC885\uD569\uACBD\uAE30\uD0C0\uC6B4","\uBCD1\uC810 \uC6E8\uB529\uD640","\uB3D9\uD0C4 \uB3C4\uC2DC\uACC4\uD68D\uC13C\uD130","\uC6B0\uC815 \uB178\uC778\uBCF5\uC9C0\uAD00","\uC7A5\uC548 \uD589\uBCF5\uBCF5\uC9C0\uC13C\uD130","\uB3D9\uD0C4 \uC790\uC6D0\uC21C\uD658\uC13C\uD130","\uB3D9\uD0C4 \uC5EC\uC6B8\uACF5\uC6D0","\uC81C\uBD80\uB3C4 \uC548\uB0B4\uC18C","\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0 \uC548\uB0B4\uC18C"];function ft(r,e){return{x:(r-Ie.width/2)*Ie.scale,z:(e-Ie.height/2)*Ie.scale}}function En(r,e){return{x:r/Ie.scale+Ie.width/2,y:e/Ie.scale+Ie.height/2}}function pd(){return Cm.map(r=>({...r,...r.type==="bldg"&&r.stage===0?Yt("cityhall"):r.type==="bldg"&&r.stage===2?Yt("stadium"):r.type==="tomb"?Yt("tomb"):{}})).concat({type:"office",id:"ai-center",name:"AI\uD601\uC2E0\uC13C\uD130",...Yt("ai-center")},{type:"office",id:"gibae",name:"\uAE30\uBC30\uB3D9 \uC8FC\uBBFC\uC13C\uD130",...Yt("gibae")})}function Cr(r){r.beginPath(),Oi.forEach((e,t)=>t?r.lineTo(...e):r.moveTo(...e))}function fd(){return Oi.slice(1).flatMap((r,e)=>{let t=Oi[e],n=Math.ceil(Math.hypot(r[0]-t[0],r[1]-t[1])/5);return Array.from({length:n},(i,s)=>({x:t[0]+(r[0]-t[0])*s/n,y:t[1]+(r[1]-t[1])*s/n}))}).concat([{x:Oi.at(-1)[0],y:Oi.at(-1)[1]}])}var Es={wetlands:{name:"\uBE44\uBD09\uC2B5\uC9C0\uACF5\uC6D0",description:"\uC2DC\uD654\uD638 \uC218\uC9C8 \uAC1C\uC120\uACFC \uC0DD\uD0DC \uBCF4\uC804\uC744 \uC704\uD574 \uC870\uC131\uB41C \uC778\uACF5\uC2B5\uC9C0\uB97C \uD14C\uB9C8\uB85C \uD588\uC5B4\uC694. \uAC08\uB300 \uAD70\uB77D\uACFC \uBB3C\uC0C8 \uC11C\uC2DD\uC9C0, \uAD00\uCC30 \uB370\uD06C \uC0AC\uC774\uB97C \uAC78\uC5B4\uBCF4\uC138\uC694. \uC2E4\uC81C \uC704\uCE58\uC640 \uCD95\uCC99\uC744 \uB2E8\uC21C\uD654\uD55C \uAC8C\uC784 \uACF5\uAC04\uC785\uB2C8\uB2E4."},vineyard:{name:"\uC1A1\uC0B0\uD3EC\uB3C4\uBC2D",description:"\uD654\uC131 \uC1A1\uC0B0\uC758 \uD3EC\uB3C4 \uC7AC\uBC30 \uD48D\uACBD\uC744 \uD14C\uB9C8\uB85C \uD55C \uD3EC\uB3C4\uBC2D\uC774\uC5D0\uC694. \uC9C0\uC9C0\uB300\uC5D0 \uBED7\uC740 \uB369\uAD74\uACFC \uD3EC\uB3C4\uC1A1\uC774, \uBC2D \uC0AC\uC774\uC758 \uC791\uC5C5\uAE38\uC744 \uD45C\uD604\uD588\uC5B4\uC694."},agcenter:{name:"\uC7A5\uC548\uBA74 \uB18D\uC5C5\uAE30\uC220\uC13C\uD130",description:"\uC7A5\uC548\uBA74 \uD48D\uBB34\uAE3880\uBC88\uAE38 53-20\uC5D0 \uC788\uB294 \uD654\uC131\uC2DC \uB18D\uC5C5\uAE30\uC220\uC13C\uD130\uB97C \uD14C\uB9C8\uB85C \uD588\uC5B4\uC694. \uB18D\uC5C5 \uAE30\uC220 \uBCF4\uAE09\uACFC \uB18D\uC5C5\uC778 \uAD50\uC721\uC744 \uC0C1\uC9D5\uD558\uB294 \uBCF8\uAD00\xB7\uC628\uC2E4\xB7\uC2DC\uD5D8 \uC7AC\uBC30 \uAD6C\uC5ED\uC785\uB2C8\uB2E4. \uAC74\uBB3C\uC740 \uAC8C\uC784\uC6A9 \uBAA8\uD615\uC774\uC5D0\uC694."}};function md(r,e,{architecture:t,box:n,orb:i,block:s,label:a}){let l=Es[r.type];if(!l)return!1;if(e.name=r.type+"-landmark",r.type==="wetlands"){n(e,"#b6c796",0,.06,0,17,.12,13);for(let c of[-4.3,4.3])i(e,"#719f95",c,.08,-.5,3.5,.1,4.8),s(r.x+c/Ie.scale,r.y-.5/Ie.scale,6.2,8.5,.2);for(let c=0;c<72;c++){let o=c%2?-1:1,h=o*(2.5+c%5*.9),u=-4.9+c%12*.83;n(e,"#8e9b57",h,.55,u,.035,1.1,.035),i(e,"#a89264",h,1.1,u,.06,.22,.06)}for(let c=0;c<38;c++)n(e,"#b9a681",0,.28,-6+c*.32,2,.18,.29);for(let c=0;c<44;c++)n(e,"#b9a681",-7+c*.32,.28,1.5,.29,.18,2);for(let c of[-5,4.7]){n(e,"#c8b38b",0,.26,c,3.4,.2,2);for(let o of[-1.5,1.5])n(e,"#796f56",o,.83,c,.07,1.1,.07)}for(let c of[-5,5])i(e,"#f2ecdc",c,.27,-2,.16,.12,.26),i(e,"#f2ecdc",c,.48,-1.8,.07,.18,.07)}else if(r.type==="vineyard"){n(e,"#b8bc8a",0,.05,0,16,.1,12),n(e,"#d2c1a2",0,.1,0,2.6,.05,12);for(let c of[-5.6,-3.1,3.1,5.6]){n(e,"#8d7857",c,.12,0,.8,.13,10),s(r.x+c/Ie.scale,r.y,.65,10,1.7);for(let o of[-4.5,-1.5,1.5,4.5]){n(e,"#8a806a",c,.85,o,.08,1.7,.08),i(e,"#709051",c,1.65,o,.67,.24,1.2);for(let h=0;h<5;h++)i(e,h%2?"#745c8d":"#516e39",c+.25*(h%2?1:-1),1.23-h%3*.1,o+h*.13,.09,.15,.09)}n(e,"#7a765a",c,1.6,0,.05,.05,10)}n(e,"#b79865",-6,.5,5.1,1.2,.7,.85),n(e,"#6c844e",-6,.9,5.1,1,.15,.65)}else{t.building(e,{w:8.5,d:5.3,h:5.8,style:"civic"}),t.canopy(e,3,2,3,2.8),s(r.x,r.y,8.5,5.3,6);let c=new at({color:"#a1caca",transparent:!0,opacity:.65,roughness:.22,side:It}),o=new Ce(new Pt(2.2,2.2,7,14,1,!0,-Math.PI/2,Math.PI),c);o.rotation.x=-Math.PI/2,o.position.set(7.1,.15,-.7),e.add(o);for(let h of[-4,-2,0,2.6]){let u=new Ce(new qt(2.2,.045,5,18,Math.PI),new at({color:"#dce3d7"}));u.position.set(7.1,.15,h),e.add(u)}s(r.x+7.1/Ie.scale,r.y-.7/Ie.scale,4.4,7,2.5);for(let h of[4.8,6.4])for(let u of[-6,-4,-2,2,4,6]){n(e,"#9c8261",u,.12,h,1.5,.15,.9);for(let d=0;d<3;d++)i(e,"#799550",u-.4+d*.4,.33,h,.18,.25,.2)}}return a(e,l.name,0,r.type==="agcenter"?6.7:2.8,0,9,"#456c54"),!0}var zi=[[1040,230],[1042,370],[1042,430],[990,500],[995,600],[1020,710]],Lm=18,tc=[{name:"\uBD81\uCABD \uB3CC\uB2E4\uB9AC",x:1040+84/140,y:272,ux:1,uy:0,halfLength:23,halfWidth:11.5},{name:"\uC911\uC559 \uB3CC\uB2E4\uB9AC",x:1042,y:390,ux:1,uy:0,halfLength:23,halfWidth:23},{name:"\uB0A8\uCABD \uB3CC\uB2E4\uB9AC",x:994.75,y:595,ux:1,uy:0,halfLength:23,halfWidth:11.5}];var Qa=(r,e,t=0)=>Ql(r,e,zi)<Lm/2+t;function gd(r,e){return tc.some(t=>{let n=r-t.x,i=e-t.y;return Math.abs(n*t.ux+i*t.uy)<=t.halfLength+2&&Math.abs(-n*t.uy+i*t.ux)<=t.halfWidth})}var nc=(r,e)=>Qa(r,e,2)&&!gd(r,e);function yd(r){r.save(),r.lineCap="round",r.lineJoin="round";for(let[e,t]of[[40,"#b3c49a"],[28,"#d7ceb0"],[22,"#8bb4a9"],[18,"#67b5bd"]])r.beginPath(),zi.forEach((n,i)=>i?r.lineTo(...n):r.moveTo(...n)),r.strokeStyle=t,r.lineWidth=e,r.stroke();r.restore()}function xd({town:r,group:e,box:t,label:n,landmarks:i}){let s=e(0,0);s.name="osan-stream-bridges";for(let d of tc){let p=e(d.x,d.y);p.name="stone-bridge-"+tc.indexOf(d),p.userData.crossing=d.name;let f=d.halfLength*2*Ie.scale,y=d.halfWidth*2*Ie.scale;t(p,"#999b91",0,.09,0,f,.18,y);for(let x=-f/2+.38,g=0;x<f/2;x+=.78,g++)for(let v=-y/2+.3;v<y/2;v+=.62){let E=t(p,(g+Math.round(v*10))%3?"#c5c4b7":"#b3b5ad",x,.195,v,.75,.035,.59);E.userData.stonePaving=!0}for(let x of[-1,1]){let g=x*(y/2+.14);t(p,"#b0b2a6",0,.52,g,f,.65,.24),t(p,"#dddbcd",0,.88,g,f+.18,.13,.34);for(let v=-f/2+.2;v<f/2;v+=1.05)t(p,"#989d93",v,.45,g,.035,.5,.26),t(p,"#d3d1c3",v,.98,g,.35,.3,.38)}for(let x of[-1,1])t(p,"#9da394",x*f*.32,-.26,0,.5,.55,y*.9);let m=e(d.x+30,d.y-16);n(m,d.name,0,1.5,0,6,"#656b61")}let a=new Be;a.name="osan-water-flow",r.add(a);let l=[];for(let d=0;d<20;d++){let p=new Ce(new Ft(.04,.6),new pt({color:"#ddf6e5",transparent:!0,opacity:.48,depthWrite:!1}));p.rotation.x=-Math.PI/2,a.add(p),l.push(p)}let c=zi.slice(1).map((d,p)=>Math.hypot(d[0]-zi[p][0],d[1]-zi[p][1])),o=c.reduce((d,p)=>d+p,0),h=e(1061,405);n(h,"\uC624\uC0B0\uCC9C",0,1.4,0,7,"#367c86");let u=ft(1061,405);return i.push({key:"stream-osan",label:"\uC624\uC0B0\uCC9C",kind:"landmark",x:u.x,z:u.z,mapX:1061,mapY:405,description:"\uB3D9\uD0C4\uC5EC\uC6B8\uACF5\uC6D0 \uC11C\uCABD\uC758 \uD558\uCC9C\uC744 \uD14C\uB9C8\uB85C \uD55C \uC624\uC0B0\uCC9C\uC785\uB2C8\uB2E4. \uBB3C\uC0B4\uC740 \uC9C0\uB3C4 \uC704\uCABD\uC5D0\uC11C \uC544\uB798\uCABD\uC73C\uB85C \uD750\uB974\uACE0, \uB3C4\uB85C\uC640 \uB9CC\uB098\uB294 \uACF3\uC758 \uB2E4\uB9AC\uB85C \uAC74\uB110 \uC218 \uC788\uC5B4\uC694. \uC2E4\uC81C \uD558\uCC9C \uACBD\uB85C\uB97C \uB2E8\uC21C\uD654\uD55C \uAC8C\uC784 \uC9C0\uB3C4\uC785\uB2C8\uB2E4."}),{animate(d,p){l.forEach((f,y)=>{let m=(y/l.length*o+(p?0:d*8))%o,x=0;for(;x<c.length-1&&m>c[x];)m-=c[x++];let g=zi[x],v=zi[x+1],E=m/c[x],P=g[0]+(v[0]-g[0])*E+Math.sin(y*3)*4,M=g[1]+(v[1]-g[1])*E,S=ft(P,M);f.position.set(S.x,.12,S.z),f.rotation.z=-Math.atan2(v[0]-g[0],v[1]-g[1]),f.visible=!gd(P,M)})}}}function vd(r){r.save();let e=412,t=()=>(e=e*1664525+1013904223>>>0,e/4294967296);for(let n=0;n<100;n++){let i=920+t()*460,s=125+t()*600,a=20+t()*65,l=r.createRadialGradient(i,s,0,i,s,a);l.addColorStop(0,n%3?"#97b58535":"#afc39b44"),l.addColorStop(1,"#b9c9a500"),r.fillStyle=l,r.fillRect(i-a,s-a,a*2,a*2)}for(let[n,i,s,a]of $l)r.fillStyle="#c2d3ab",r.beginPath(),r.roundRect(n-s/2,i-a/2,s,a,8),r.fill(),r.strokeStyle="#b4c79a",r.lineWidth=1,r.stroke();r.strokeStyle="#e4dcc3",r.lineWidth=8,r.beginPath(),r.moveTo(1080,465),r.lineTo(1146,465),r.lineTo(1146,494),r.stroke();for(let[n,i,s,a]of[[1100,246,48,15],[1210,263,58,14],[1150,375,78,20],[1250,384,70,17]])r.fillStyle="#d6d6c477",r.beginPath(),r.roundRect(n-s/2,i-a/2,s,a,6),r.fill();r.restore()}function _d({scene:r,town:e,groundCanvas:t,tree:n,flowers:i,obstacles:s,doors:a,landmarks:l}){let c=document.createElement("canvas");c.width=2048,c.height=1792;let o=c.getContext("2d"),h=1800,u=1575,d=c.width/h;o.fillStyle="#dce5ce",o.fillRect(0,0,c.width,c.height),o.fillStyle="#80c4d0",o.beginPath(),o.moveTo(0,0),o.lineTo((h/2-75)*d,0),o.bezierCurveTo((h/2-180)*d,u*.3*d,(h/2-90)*d,u*.65*d,(h/2-45)*d,u*d),o.lineTo(0,u*d),o.closePath(),o.fill();let p=902,f=()=>(p=p*1664525+1013904223>>>0,p/4294967296);for(let S=0;S<130;S++){let C=(h/2-40+f()*600)*d,L=f()*u*d,O=(20+f()*75)*d,R=o.createRadialGradient(C,L,0,C,L,O);R.addColorStop(0,"#9fb98b50"),R.addColorStop(1,"#c7d7ba00"),o.fillStyle=R,o.fillRect(C-O,L-O,2*O,2*O)}let y=Ie.width*Ie.scale,m=Ie.height*Ie.scale;o.drawImage(t,(h-y)/2*d,(u-m)/2*d,y*d,m*d);let x=new Vt(c);x.colorSpace=qe;let g=new Ce(new Ft(h,u,36,32),new at({map:x,roughness:1}));g.name="continuous-surrounding-ground",g.rotation.x=-Math.PI/2,g.position.y=-.09,g.receiveShadow=!0,r.add(g);let v=new jt(1,20,12),E=new at({color:"#a7bf94",roughness:1}),P=[[148,-52,25,37,3.8],[163,12,36,30,5],[137,63,29,35,3.2],[85,112,40,24,4],[36,-119,42,26,5.5],[-10,-124,37,30,4],[195,-95,55,44,10]].map(([S,C,L,O,R])=>[S*At,C*At,L*At,O*At,R]);for(let[S,C,L,O,R]of P){let _=new Ce(v,E);_.position.set(S,-.1,C),_.scale.set(L,R,O),e.add(_)}let M=[];for(let S=0;S<210;S++){let C=990+f()*340,L=155+f()*490,O=ft(C,L);if(!(bs(C,L,8)||!Xn(C,L)||Di(C,L,22)||Ui(C,L)<43)&&!s.some(R=>Ss(O.x,O.z,R,2.5))&&![...a,...l].some(R=>Math.hypot(O.x-R.x,O.z-R.z)<5)&&(n(C,L,.65+f()*.45,!1,!0,S%11===0),M.push({x:C,y:L}),M.length>=32))break}for(let S=0;S<80;S++){let C=S%3,L=C===0?{x:136+f()*58,z:-90+f()*190}:C===1?{x:-5+f()*135,z:-105-f()*35}:{x:50+f()*120,z:102+f()*25};L.x*=At,L.z*=At;let O=En(L.x,L.z);(()=>{let R=n(O.x,O.y,.7+f()*.8,!1,!1);R&&(R.position.y=Math.max(0,...P.map(([_,N,D,J,te])=>{let X=((L.x-_)/D)**2+((L.z-N)/J)**2;return X<1?te*Math.sqrt(1-X)-.1:0})))})()}for(let S=0;S<38;S++){let C=S*2.399,L=13+f()*5,O=450+Math.cos(C)*L/Ie.scale,R=510+Math.sin(C)*L*.8/Ie.scale,_=ft(O,R);Xn(O,R)&&!s.some(N=>Ss(_.x,_.z,N,1.5))&&Ui(O,R)>30&&i(O,R,S%3?"#d5c8a6":"#c6cea7")}return{planted:M.length}}function Pm(r,e,t){let n=r.x,i=3*r.size,s=r.z,a=e.x-t.x,l=e.y-t.y,c=e.z-t.z,o=a*a+l*l+c*c;if(o<.01)return!1;let h=((n-t.x)*a+(i-t.y)*l+(s-t.z)*c)/o;if(h<0||h>1.15)return!1;let u=Math.max(0,Math.min(1,h)),d=2.5*r.size+.65;return Math.hypot(n-t.x-a*u,i-t.y-l*u,s-t.z-c*u)<d}function Md(r){let e=[],t=r.map(()=>1);function n(s,a){let l=s.geometry.clone(),c=new Float32Array(a.length).fill(1),o=new kn(c,1);o.setUsage(Vu),l.setAttribute("treeVisibility",o),s.geometry=l;let h=s.material.clone();h.onBeforeCompile=u=>{u.vertexShader=`attribute float treeVisibility; varying float vTreeVisibility;
`+u.vertexShader,u.vertexShader=u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTreeVisibility = treeVisibility;`),u.fragmentShader=`varying float vTreeVisibility;
`+u.fragmentShader,u.fragmentShader=u.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float stipple = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898,78.233))) * 43758.5453);
if(stipple > vTreeVisibility) discard;`)},h.customProgramCacheKey=()=>"tree-sight-fade-v1",s.material=h,e.push({attribute:o,ids:a.map(u=>u.userData.sightTree)})}function i(s,a,l){for(let c=0;c<r.length;c++){let o=Pm(r[c],s,a)?.08:1;t[c]+=(o-t[c])*Math.min(1,Math.max(0,l)*(o<t[c]?16:5))}for(let{attribute:c,ids:o}of e){let h=!1;o.forEach((u,d)=>{Math.abs(c.array[d]-t[u])>.002&&(c.array[d]=t[u],h=!0)}),h&&(c.needsUpdate=!0)}}return{bind:n,update:i,opacity:t}}function eo(r=.12,e=4){let t=new Et(1,1,1,e,e,e),n=t.attributes.position,i=t.attributes.normal,s=new F,a=new F,l=new F,c=.5-r;for(let o=0;o<n.count;o++){s.fromBufferAttribute(n,o);for(let h of["x","y","z"]){let u=s[h],d=Math.round(Math.abs(u)*e);s[h]=d===0?0:Math.sign(u)*(c+r*(d-1)/(e/2-1))}a.copy(s).clampScalar(-c,c),l.copy(s).sub(a).normalize(),s.copy(a).addScaledVector(l,r),n.setXYZ(o,s.x,s.y,s.z),i.setXYZ(o,l.x,l.y,l.z)}return t}function bd(){let r=[[-.5,.66],[-.44,.71],[-.34,.7],[.25,.25],[.43,.11],[.49,.035]],e=32,t=[],n=[];for(let[l,c]of r)for(let o=0;o<e;o++){let h=o/e*Math.PI*2,u=Math.cos(h),d=Math.sin(h);t.push(Math.sign(u)*Math.pow(Math.abs(u),.34)*c,l,Math.sign(d)*Math.pow(Math.abs(d),.34)*c)}for(let l=0;l<r.length-1;l++)for(let c=0;c<e;c++){let o=l*e+c,h=l*e+(c+1)%e,u=o+e,d=h+e;n.push(o,u,h,h,u,d)}let i=t.length/3;t.push(0,-.5,0);let s=t.length/3;t.push(0,.5,0);for(let l=0;l<e;l++){n.push(i,l,(l+1)%e);let c=(r.length-1)*e+l,o=(r.length-1)*e+(l+1)%e;n.push(s,o,c)}let a=new nt;return a.setAttribute("position",new Ue(t,3)),a.setIndex(n),a.computeVertexNormals(),a}function Sd(){let r=new Et(1,1,1),e=new Ft(1,1),t=new Map,n=new Map,i=[];function s(M,S=.7){let C=M+S;return t.has(C)||t.set(C,new at({color:M,roughness:S})),t.get(C)}function a(M,S,C,L,O,R,_,N){let D=new Ce(r,s(S));return D.position.set(C,L,O),D.scale.set(R,_,N),M.add(D),D}function l(M,S,C){let L=M+S+":"+C;if(n.has(L))return n.get(L);let O=document.createElement("canvas"),R=document.createElement("canvas");O.width=R.width=S*48,O.height=R.height=C*48;let _=O.getContext("2d"),N=R.getContext("2d");_.fillStyle=M==="glass"?"#73949f":M==="brick"?"#c0a397":"#e3e3dc",_.fillRect(0,0,O.width,O.height),N.fillStyle="#000",N.fillRect(0,0,O.width,O.height);for(let X=0;X<C;X++)for(let k=0;k<S;k++){let G=k*48,z=X*48,K=M==="glass"?3:10;_.fillStyle="#a6adb0",_.fillRect(G+K-2,z+7,48-K*2+4,33),_.fillStyle=(k+X)%3?"#496a79":"#6d939e",_.fillRect(G+K,z+9,48-K*2,27),_.fillStyle="#adc0c1",_.fillRect(G+K+2,z+10,3,24),_.fillStyle="#c8d3cd",_.fillRect(G+23,z+9,2,27),_.fillStyle="#737f81",_.fillRect(G+K-2,z+38,48-K*2+4,3),_.fillStyle="#c9ccc7",_.fillRect(G,z+45,48,2),(k*13+X*7)%5<2&&(N.fillStyle=(k+X)%3?"#ffe3a1":"#d1e8ed",N.fillRect(G+K,z+9,48-K*2,27))}let D=new Vt(O),J=new Vt(R);D.colorSpace=J.colorSpace=qe;let te=new at({map:D,emissiveMap:J,emissive:"#ffffff",emissiveIntensity:.02,roughness:M==="glass"?.32:.68,metalness:M==="glass"?.18:0});return i.push(te),n.set(L,te),te}function c(M,{w:S=10,d:C=7,h:L=9,style:O="stone",x:R=0,z:_=0,base:N=.2}={}){let D=new Be;D.position.set(R,N,_),M.add(D),a(D,O==="brick"?"#b5a093":"#e1e2db",0,L/2,0,S,L,C);let J=Math.max(1,Math.round(L/1.7));for(let[te,X,k,G]of[[!0,S,C/2+.012,0],[!0,S,-C/2-.012,Math.PI],[!1,C,S/2+.012,Math.PI/2],[!1,C,-S/2-.012,-Math.PI/2]]){let z=new Ce(e,l(O,Math.max(2,Math.round(X/1.35)),J));z.scale.set(X-.18,L-.35,1),te?z.position.set(0,L/2,k):z.position.set(k,L/2,0),z.rotation.y=G,D.add(z)}for(let te of[-S/2+.09,S/2-.09])a(D,"#f5f4ed",te,L/2,0,.18,L+.1,C+.12);a(D,"#aab4b1",0,L+.08,0,S+.32,.24,C+.32),a(D,"#596b70",0,L+.3,0,S*.56,.3,C*.58),a(D,"#b5c0bc",-S*.23,L+.65,0,S*.22,.55,C*.3);for(let te=0;te<2;te++)a(D,"#687f84",S*.16+te*.55,L+.55,-C*.12,.4,.22,.8);return D}function o(M,S,C,L=4,O=3){a(M,"#dfe5df",0,O,L,S,.17,C);for(let R of[-S/2+.2,S/2-.2])a(M,"#577276",R,O/2,L+C/2-.2,.12,O,.12)}function h(M,S,C,L=1.5){a(M,"#314e57",0,L,C,S,2.5,.15);for(let O=-S/2+.3;O<S/2;O+=.9)a(M,"#cbd2cc",O,L,C+.09,.045,2.5,.05);a(M,"#cabba3",0,.2,C+.6,S+.8,.3,1.3)}function u(M,S,C,L,O){a(M,"#8d9d9d",S,C,L,O,.055,.055);for(let R=-O/2;R<=O/2;R+=.55)a(M,"#a8b6b2",S+R,C-.3,L,.035,.6,.035)}function d(M,{x:S=0,z:C=0,h:L=21,w:O=5.2,d:R=6,accent:_="#657d89"}={}){let N=c(M,{x:S,z:C,w:O,d:R,h:L});for(let D of[-O*.32,O*.32]){a(N,_,D,L/2,R/2+.05,.32,L,.14);for(let J=2;J<L-1;J+=1.7)a(N,"#c2c9c5",D,J,R/2+.3,1.2,.12,.65),u(N,D,J+.48,R/2+.58,1.12)}return a(N,"#d7dcd6",0,L+.5,0,O*.7,.8,R*.72),N}function p(M,S){let C=10.8,L=7.5,O=7.5,R=S===8||S===10;R&&(C=7.4,L=5.2,O=3.5),S===4&&(O=12),S===1&&(O=8.5),S===7&&(O=5.8);let _=[0,4,8,10].includes(S)?"glass":[1,5,6].includes(S)?"brick":"stone";if(c(M,{w:C,d:L,h:O,style:_}),h(M,C*.45,L/2+.06),o(M,R?C+1:5.8,2,L/2+.8,R?3.1:3.5),a(M,"#bdc5bd",0,.06,1,C+2,.12,L+4),S===0){for(let N of[-3.7,3.7])a(M,"#f0eee5",N,O/2,L/2+.12,.5,O,.3);a(M,"#557e8b",0,O+.7,0,4,1,L*.6)}if(S===1)for(let N=0;N<3;N++)a(M,["#bf916c","#748b8a","#b4b196"][N],-3.7+N*3.7,O*.53,L/2+.12,.32,O-.5,.16);if(S===7){for(let N=0;N<4;N++){let D=a(M,"#274f6c",-3+N*2,O+.55,0,1.8,.12,3);D.rotation.x=-.15}for(let N of[-3,3])a(M,"#6f8982",N,1.4,L/2+.1,2.5,2.7,.2)}if(R||S===5)for(let N=-C/2+.3;N<C/2;N+=.6)a(M,"#9d8262",N,O*.6,-L/2-.08,.1,O*.7,.15);return{w:C,d:L,h:O+1}}let f=new Map,y=document.createElement("canvas");y.width=512,y.height=256;let m=y.getContext("2d");m.fillStyle="#465359",m.fillRect(0,0,512,256);for(let M=0;M<512;M+=16)m.fillStyle="#68757a",m.fillRect(M,0,4,256),m.fillStyle="#303d44",m.fillRect(M+9,0,3,256);for(let M=0;M<256;M+=32)m.fillStyle="#8b969366",m.fillRect(0,M,512,2);let x=new Vt(y);x.colorSpace=qe;let g=new at({map:x,roughness:.76,side:It});function v(M,S,C,L,O=2){let R=S+":"+C+":"+O,_=f.get(R);if(!_){let D=[],J=[],te=[];for(let G=0;G<=16;G++)for(let z=0;z<=24;z++){let K=(z/24-.5)*S,fe=(G/16-.5)*C,T=Math.abs(K)/(S/2),w=Math.abs(fe)/(C/2),H=O*Math.max(0,Math.min(1-w,(1-T)*1.6))+.28*Math.pow(Math.max(T,w),8);D.push(K,H,fe),J.push(z/24,G/16)}for(let G=0;G<16;G++)for(let z=0;z<24;z++){let K=G*25+z;te.push(K,K+24+1,K+1,K+1,K+24+1,K+24+2)}_=new nt,_.setAttribute("position",new Ue(D,3)),_.setAttribute("uv",new Ue(J,2)),_.setIndex(te),_.computeVertexNormals(),f.set(R,_)}let N=new Ce(_,g);N.material.side=It,N.position.y=L,M.add(N);for(let D=-S/2+.15;D<S/2;D+=.28)for(let J of[-1,1]){let te=a(M,"#657173",D,L+.17,J*C/2,.11,.11,.24);te.rotation.x=J*.15}return a(M,"#536365",0,L+O+.12,0,S*.38,.18,.18),N}function E(M){a(M,"#b6b5a5",0,.22,0,11,.44,8),a(M,"#e3e0cc",0,2.1,0,8.7,3.6,5.8);for(let S of[-4.5,-1.5,1.5,4.5])for(let C of[-3,3]){a(M,"#895646",S,2.2,C,.26,4,.26),a(M,"#c3bca8",S,.6,C,.55,.3,.55);for(let L=0;L<3;L++)a(M,L%2?"#69856a":"#a66e4d",S,3.7+L*.16,C,.7+L*.18,.13,.8)}for(let S of[-3,0,3]){a(M,"#526d65",S,2.1,3.03,2.5,2.8,.08);for(let C=-4;C<=4;C++)a(M,"#b6c4ab",S+C*.25,2.1,3.1,.035,2.7,.035);for(let C=.8;C<3.5;C+=.27)a(M,"#9fb49c",S,C,3.12,2.45,.035,.03)}for(let S of[3.65,3.95])a(M,"#567461",0,S,3.2,9.8,.18,.25);v(M,11.8,8.8,4.05,2.15);for(let S=0;S<4;S++)a(M,"#c9c6b6",0,.08+S*.07,5-S*.35,3.8,.16+S*.1,.6);return{w:9.4,d:6.2,h:6.4}}function P(M){for(let S of i)S.emissiveIntensity=M?.65:.02}return{box:a,building:c,civic:p,apartment:d,canopy:o,storefront:h,tiledRoof:v,temple:E,rail:u,setNight:P,material:s}}var Im=[[1080,390],[1195,390],[1195,272],[1310,272],[1310,595],[1080,595]];function Td(){let r=Im.map(([s,a])=>ft(s,a)),e=[];for(let s=0;s<r.length;s++){let a=r[s],l=r[(s+r.length-1)%r.length],c=r[(s+1)%r.length],o=1.2,h=Math.hypot(l.x-a.x,l.z-a.z),u=Math.hypot(c.x-a.x,c.z-a.z),d={x:a.x+(l.x-a.x)/h*o,z:a.z+(l.z-a.z)/h*o},p={x:a.x+(c.x-a.x)/u*o,z:a.z+(c.z-a.z)/u*o};for(let f=0;f<=8;f++){let y=f/8;e.push({x:(1-y)**2*d.x+2*(1-y)*y*a.x+y*y*p.x,z:(1-y)**2*d.z+2*(1-y)*y*a.z+y*y*p.z})}}e.push(e[0]);let t=[0];for(let s=1;s<e.length;s++)t.push(t[s-1]+Math.hypot(e[s].x-e[s-1].x,e[s].z-e[s-1].z));let n=t.at(-1);function i(s){s=(s%n+n)%n;let a=1;for(;a<t.length-1&&t[a]<s;)a++;let l=e[a-1],c=e[a],o=(s-t[a-1])/(t[a]-t[a-1]||1);return{x:l.x+(c.x-l.x)*o,z:l.z+(c.z-l.z)*o,yaw:Math.atan2(c.x-l.x,c.z-l.z)}}return{points:e,total:n,sample:i}}function wd({scene:r,town:e,architecture:t,group:n,block:i,label:s,lamp:a,tree:l,beginStructure:c}){for(let[_,N,D,J,te]of nd){let X=n(_,N),k=c(X);t.apartment(X,{h:D,w:J,d:te,accent:_%2?"#697c85":"#526e7f"}),i(_,N,J,te,D+1),k()}let o=new Be;o.name="city-landmark-animation",r.add(o);let h=ft(1125,535),u=new Be;u.position.set(h.x,.25,h.z),o.add(u);let d=[],p=new Pt(.045,.075,1,6),f=["#91d6f0","#a58bea","#c6abf7"];for(let _=-10;_<=10;_++){let N=new at({color:"#d3edf2",emissive:f[(_+12)%3],emissiveIntensity:.15,transparent:!0,opacity:.8,roughness:.2}),D=new Ce(p,N);D.position.x=_*.34,D.userData.phase=_*.8,u.add(D),d.push(D)}let y=new Ce(new jt(.9,16,12),new pt({color:"#a7cad7",wireframe:!0,transparent:!0,opacity:.6}));y.position.set(0,1.6,0),u.add(y);let m=new Ce(new qt(1.05,.035,6,40),new pt({color:"#aecce2"}));m.rotation.x=-Math.PI/2,m.position.y=.15,u.add(m);let x=Td(),g=new Be;g.name="dongtan-loop-track",e.add(g);for(let _=0;_<x.total;_+=.65){let N=x.sample(_),D=new Be;D.position.set(N.x,0,N.z),D.rotation.y=N.yaw,g.add(D),t.box(D,"#a5a797",0,.025,0,1.25,.04,.13)}for(let _=1;_<x.points.length;_++){let N=x.points[_-1],D=x.points[_],J=Math.hypot(D.x-N.x,D.z-N.z),te=new Be;te.position.set((N.x+D.x)/2,0,(N.z+D.z)/2),te.rotation.y=Math.atan2(D.x-N.x,D.z-N.z),g.add(te);for(let X of[-.45,.45])t.box(te,"#89938d",X,.055,0,.055,.06,J+.025)}let v=n(1204,320),E=c(v);t.canopy(v,4,1.7,0,2.8),t.box(v,"#c1c8c2",0,.14,0,4,.28,1.7),s(v,"\uB3D9\uD0C4 \uC21C\uD658\uAE30\uCC28",0,2.5,1,8,"#637579"),E();let P=new Be;P.name="dongtan-loop-train",o.add(P);let M=[];for(let _=-1;_<=1;_++){let N=new Be;N.position.x=_*2.6,P.add(N),M.push(N);let D=new Ce(new Et(2.4,1.65,1.3),new at({color:"#e9eeeb",roughness:.38,metalness:.18}));D.position.y=1.1,N.add(D);for(let J of[-.66,.66]){t.box(N,"#304f60",0,1.35,J,2.05,.76,.035);for(let te of[-.58,.58])t.box(N,"#a7b9b9",te,1.35,J,.06,.76,.055)}t.box(N,"#748b8e",0,2.03,0,1.4,.17,.8),t.box(N,"#758e9b",0,.4,0,2.3,.13,1.34);for(let J of[-.65,.65])for(let te of[-.6,.6]){let X=new Ce(new Pt(.22,.22,.15,10),t.material("#35444a"));X.rotation.x=Math.PI/2,X.position.set(J,.25,te),N.add(X)}}let S=n(110,477);S.name="jebu-coastal-rocks";let C=new gs(1,1);for(let[_,N,D,J]of[[0,0,5,1.3],[2,1,3.3,1.1],[-1.8,-1,2.4,.9],[3.5,3,1.1,.7]]){let te=new Ce(C,t.material("#a39b87"));te.position.set(_,D*.43,N),te.scale.set(J,D*.57,J*.8),te.rotation.set(.13*_,.8*_,.1*_),S.add(te)}s(n(100,505),"\uC81C\uBD80\uB3C4 \uD574\uC548 \uBC14\uC704",0,2,0,8,"#586e74");for(let[_,N]of[[1042,450],[1100,450],[1280,450],[1270,480],[1040,510]])l(_,N,1.05,!1,!0,!0),a(_+8,N);let L=!1;function O(_){L=!!_;for(let N=0;N<d.length;N++)d[N].material.color.set(L?f[N%3]:"#d3edf2"),d[N].material.emissiveIntensity=L?1.4:.15;y.material.color.set(L?"#d0aaff":"#a7cad7"),m.material.color.set(L?"#b7a2ff":"#aecce2")}function R(_,N){let D=N?0:_;for(let J=0;J<d.length;J++){let te=.55+(1-Math.abs(J-10)/12)*1.8+.35*Math.sin(D*1.7+J*.6);d[J].scale.y=te,d[J].position.y=te/2}M.forEach((J,te)=>{let X=x.sample(D*2.1-te*2.7+25);J.position.set(X.x,.12,X.z),J.rotation.y=X.yaw+Math.PI/2}),y.rotation.y=N?0:D*.06}return R(0,!0),{setNight:O,animate:R}}function Ed(r,e){let t=Sd(),n=pd(e),i=new Be;i.name="landscape",r.add(i);let s=new Et(1,1,1),a=eo(.12,6),l=new jt(1,16,12),c=new Pt(1,1,1,16),o=bd(),h=[],u=new Map,d=[],p=[],f=[],y=[],m=[],x=[],g=[],v=fd(),E=[],P=[],M=[],S=771,C=()=>(S=S*1664525+1013904223>>>0,S/4294967296),L=I=>(u.has(I)||u.set(I,new at({color:I,roughness:.84})),u.get(I));function O(I,j,ne,ve,Me,ae,Z,Ye,Ne){let ze=new Ce(j,L(ne));return ze.position.set(ve,Me,ae),ze.scale.set(Z,Ye,Ne),I.add(ze),ze}let R=(I,j,ne,ve,Me,ae,Z,Ye)=>O(I,ae>=.8&&Z>=.5&&Ye>=.07&&ae<30?a:s,j,ne,ve,Me,ae,Z,Ye),_=(I,j,ne,ve,Me,ae,Z,Ye)=>O(I,l,j,ne,ve,Me,ae,Z,Ye);function N(I,j,ne=i){let ve=new Be,Me=ft(I,j);return ve.position.set(Me.x,0,Me.z),ne.add(ve),ve}function D(I,j,ne,ve,Me=8){let ae=ft(I,j),Z={x:ae.x,z:ae.z,w:ne/2,d:ve/2,h:Me};d.push(Z),Me>3&&p.push(Z)}function J(I){let j=d.length,ne=x.length,ve=g.length;return()=>{let Me=ws,ae=I.position;I.scale.multiplyScalar(Me),I.userData.outdoorBuildingScale=Me;for(let Z of d.slice(j)){Z.x=ae.x+(Z.x-ae.x)*Me,Z.z=ae.z+(Z.z-ae.z)*Me;for(let Ye of["w","d","h","r","rx","rz","minY"])Number.isFinite(Z[Ye])&&(Z[Ye]*=Me)}for(let Z of[...x.slice(ne),...g.slice(ve)])Z.x=ae.x+(Z.x-ae.x)*Me,Z.z=ae.z+(Z.z-ae.z)*Me}}function te(I,j,ne,ve=0){let Me=ft(I,j);d.push({x:Me.x,z:Me.z,r:ne,h:ve})}function X(I,j,ne,ve,Me,ae=7,Z="#275b54"){if(ae>=6||["\uC6A9\uC8FC\uC0AC","\uC735\uAC74\uB989","\uC9C0\uD558\uC5ED \uCD9C\uC785\uAD6C"].includes(j)){if(j==="\uC9C0\uD558\uC5ED \uCD9C\uC785\uAD6C")return;h.push({parent:I,text:j,x:ne,y:ve,z:Me,region:Ts.some(yt=>yt[0]===j)||["\uC81C\uBD80\uB3C4","\uAD81\uD3C9\uD56D","\uC804\uACE1\uD56D"].includes(j)});return}ae>1.5&&(ae*=.72);let Ye=document.createElement("canvas");Ye.width=768,Ye.height=128;let Ne=Ye.getContext("2d");Ne.fillStyle=Z,Ne.beginPath(),Ne.roundRect(0,0,768,128,42),Ne.fill(),Ne.strokeStyle="#ffffff66",Ne.lineWidth=4,Ne.beginPath(),Ne.roundRect(10,10,748,108,34),Ne.stroke(),Ne.fillStyle="#fffdf2",Ne.textAlign="center",Ne.textBaseline="middle",Ne.font='bold 58px "Malgun Gothic","Noto Sans CJK KR",sans-serif',Ne.fillText(j,384,68,720);let ze=new Vt(Ye);ze.colorSpace=qe;let tt=new Ce(new Ft(ae,ae/6),new pt({map:ze,transparent:!0,side:It}));return tt.position.set(ne,ve,Me),I.add(tt),tt}function k(I,j,ne=0){let ve=N(I,j);ve.rotation.y=ne;for(let Me of[-1,1])R(ve,"#425d62",Me*.95,.4,0,.14,.8,.8),R(ve,"#425d62",Me*.95,.9,-.32,.12,1,.12);for(let Me=0;Me<4;Me++)R(ve,"#c68b57",0,.73,-.3+Me*.2,2.3,.12,.16);for(let Me=0;Me<3;Me++)R(ve,"#dfaa76",0,1+Me*.2,-.37,2.3,.14,.12);te(I,j,1.15)}function G(I,j){let ne=N(I,j);O(ne,c,"#486466",0,1.65,0,.07,3.3,.07),R(ne,"#486466",.23,3.3,0,.6,.09,.09),_(ne,"#ffe9ad",.48,3.17,0,.2,.23,.2),R(ne,"#497576",.48,3.43,0,.55,.1,.5)}function z(I,j,ne=1,ve=!1,Me=!0,ae=!1){if(Di(I,j,14)||Qa(I,j,12)||bs(I,j,5))return;E.push(ft(I,j)),P.push(ft(I,j));let Z=N(I,j);Z.scale.setScalar(ne),O(Z,c,"#86654d",0,1.6,0,.17,3.2,.23);for(let Ne=0;Ne<5;Ne++){let ze=Ne*2.4,tt=Ne===4?0:.85;_(Z,ae?["#bb734e","#c29a52","#aa5948"][Ne%3]:ve?["#f6bad0","#ffdae5","#efadc7"][Ne%3]:["#91bd7c","#6ba789","#b0ce87"][Ne%3],Math.cos(ze)*tt,3+(Ne===4?.9:C()*.4),Math.sin(ze)*tt,1.3,1.4,1.3)}let Ye=M.length;return M.push({...ft(I,j),size:ne}),Z.traverse(Ne=>{Ne.isMesh&&(Ne.userData.sightTree=Ye)}),Me&&te(I,j,.3*ne),Z}function K(I,j,ne="#f5bc89"){P.push(ft(I,j));let ve=N(I,j);for(let Me=0;Me<9;Me++){let ae=Me*2.4,Z=.25+C()*.8;_(ve,"#73945d",Math.cos(ae)*Z,.18,Math.sin(ae)*Z,.35,.25,.3),_(ve,Me%3?ne:"#fff5c5",Math.cos(ae)*Z,.4,Math.sin(ae)*Z,.14,.12,.13)}}function fe(I){let j=N(I.x,I.y);j.rotation.y=I.rot?Math.PI/2:0;for(let ne=-2;ne<=2;ne++)R(j,"#fff5dd",ne*.7,.65,0,.13,1.3,.15);for(let ne=-2;ne<=2;ne++)_(j,"#fff5dd",ne*.7,1.3,0,.11,.12,.11);R(j,"#e9d8b4",0,.45,0,3.5,.12,.12),R(j,"#e9d8b4",0,1.05,0,3.5,.12,.12)}let T=ud.map((I,j)=>({...n.find(ne=>ne.type==="bldg"&&ne.stage===j),key:I.key,label:dd[j],index:j})).filter(I=>Number.isFinite(I.x)),w=n.filter(I=>["office","bldg","goal","gtx","tomb","house","tower","lake","fossils","memorial","fortress","temple","wetlands","vineyard","agcenter"].includes(I.type)),H=w.filter(I=>I.type!=="lake"&&I.x<1010).map(I=>{let j=I.y+(I.type==="shop"?-25:I.type==="arcade"?22:34),ne=I.x,ve=v.reduce((Me,ae)=>Math.hypot(Me.x-ne,Me.y-j)<Math.hypot(ae.x-ne,ae.y-j)?Me:ae);return{x:ne,y:j,end:ve}}),B=document.createElement("canvas");B.width=Ie.width*2,B.height=Ie.height*2;let b=B.getContext("2d");b.scale(2,2),cd(b,Ie.width,Ie.height),vd(b),yd(b);let q=(I,j,ne=Ie.width/2,ve=j)=>{b.beginPath(),b.moveTo(ne,ve),b.lineTo(I,j)};b.lineCap="round",b.lineJoin="round";for(let I of H)b.strokeStyle="#c3b999",b.lineWidth=21,q(I.x,I.y,I.end.x,I.end.y),b.stroke(),b.strokeStyle="#eadfc0",b.lineWidth=16,q(I.x,I.y,I.end.x,I.end.y),b.stroke();b.strokeStyle="#c7cbb7",b.lineWidth=62,Cr(b),b.stroke(),b.strokeStyle="#f6ead2",b.lineWidth=55,Cr(b),b.stroke(),b.strokeStyle="#646e78",b.lineWidth=46,Cr(b),b.stroke(),b.strokeStyle="#717b82",b.lineWidth=38,Cr(b),b.stroke(),b.strokeStyle="#f5d479",b.lineWidth=2,b.setLineDash([16,14]),Cr(b),b.stroke(),b.setLineDash([]);let V=[[[210,560],[270,395]],[[540,385],[650,500],[740,570]],[[540,385],[500,700],[650,725],[740,570]],[[1240,400],[1235,519],[1160,494]]];for(let I of V)b.beginPath(),I.forEach((j,ne)=>ne?b.lineTo(...j):b.moveTo(...j)),b.strokeStyle="#f3e5c5",b.lineWidth=16,b.stroke(),b.strokeStyle="#c7bc98",b.lineWidth=1,b.stroke();sd(b),b.fillStyle="#f7efd9";for(let I=334;I<=376;I+=6)b.fillRect(922,I,16,3);b.font='700 25px "Malgun Gothic",sans-serif',b.textAlign="center";for(let[I,j,ne]of Ts)b.fillStyle="#ffffffcc",b.beginPath(),b.roundRect(j-43,ne-19,86,34,10),b.fill(),b.fillStyle="#3a6956",b.fillText(I,j,ne+6);b.font="700 18px sans-serif",b.fillStyle="#357685";for(let[I,j,ne]of[["\uC81C\uBD80\uB3C4",77,495],["\uAD81\uD3C9\uD56D",205,605],["\uC804\uACE1\uD56D",160,302],["\uD654\uC131\uD638",450,514]])b.fillText(I,j,ne);hd(b);let Y=new Vt(B);Y.colorSpace=qe,Y.anisotropy=4;let Q=new Ce(new Ft(Ie.width*Ie.scale,Ie.height*Ie.scale),new at({map:Y,roughness:1}));Q.rotation.x=-Math.PI/2,Q.receiveShadow=!0,i.add(Q);for(let I=545;I<590;I+=7){let j=N(205,I);R(j,"#d5b888",0,.09,0,4,.18,1.22)}function oe(I){let j=N(I.x,I.y),ne=I.index,ve=J(j);if(j.userData.entryKey=I.key,ne===0){let Ne=Jl(j,"cityhall",{box:R,orb:_,label:X});for(let tt of Ne.blocks)D(I.x+tt.x/Ie.scale,I.y+tt.z/Ie.scale,tt.w,tt.d,tt.h);let ze=ft(I.x,I.y);x.push({key:I.key,label:I.label,index:ne,x:ze.x+Ne.entrance.x,z:ze.z+Ne.entrance.z,bx:ze.x,bz:ze.z,mapX:I.x,mapY:I.y,kind:"mission"}),ve();return}if(ne===2){j.name="hwaseong-sports-complex",O(j,c,"#b78a70",0,.12,0,6.3,.24,4.6);for(let[tt,yt,Zt,pi]of[[4.8,.9,1.15,"#bfc9cc"],[4.8,.28,2.2,"#e6efec"]]){let cn=new Ce(new qt(tt,yt,8,48),L(pi));cn.rotation.x=-Math.PI/2,cn.scale.set(1.25,.87,1),cn.position.y=Zt,j.add(cn)}R(j,"#4f985f",0,.28,0,7.5,.1,4.3);for(let tt of[-3.6,3.6])R(j,"#f6f4df",tt,.35,0,.04,.04,4),R(j,"#eef3ea",tt,1.05,0,.08,1.4,1.7);for(let tt of[-2,2])R(j,"#f6f4df",0,.35,tt,7.2,.04,.04);R(j,"#f6f4df",0,.35,0,.04,.04,4);let Ne=new Ce(new qt(.75,.025,4,32),L("#f6f4df"));Ne.rotation.x=-Math.PI/2,Ne.position.y=.35,j.add(Ne);for(let tt of[-5.6,5.6])for(let yt of[-3.5,3.5])O(j,c,"#718188",tt,3.2,yt,.075,6.4,.075),R(j,"#fff5cb",tt,6.35,yt,1.3,.5,.18);R(j,"#41636b",0,1.4,4.4,5.2,2.8,.6),X(j,"\uD654\uC131\uC885\uD569\uACBD\uAE30\uD0C0\uC6B4",0,2.25,4.8,9,"#345e77"),D(I.x,I.y,13,10,6.6);let ze=ft(I.x,I.y);x.push({key:I.key,label:I.label,index:ne,x:ze.x,z:ze.z+7,bx:ze.x,bz:ze.z,mapX:I.x,mapY:I.y,kind:"mission"}),ve();return}let{w:Me,d:ae,h:Z}=t.civic(j,ne);X(j,I.label,0,Math.min(Z-1,4.8),ae/2+.22,ne===8||ne===10?6.4:8.2,"#3e666c"),D(I.x,I.y,Me,ae,Z);let Ye=ft(I.x,I.y);x.push({key:I.key,label:I.label,index:ne,x:Ye.x,z:Ye.z+ae/2+2.3,bx:Ye.x,bz:Ye.z,mapX:I.x,mapY:I.y,kind:"mission"}),G(I.x-Me/Ie.scale/2-7,I.y+20),K(I.x+Me/Ie.scale/2+9,I.y+20,ne%2?"#d6acb2":"#d8c7a1"),ve()}T.forEach(oe);let ce={temple:"\uC815\uC870\uC758 \uD6A8\uC2EC\uACFC \uC0AC\uB3C4\uC138\uC790 \uCD94\uBAA8\uC758 \uC5ED\uC0AC\uB97C \uC9C0\uB2CC \uC6A9\uC8FC\uC0AC\uB97C \uD14C\uB9C8\uB85C \uD55C \uC804\uD1B5 \uAC74\uCD95\uC785\uB2C8\uB2E4. \uAE30\uC640 \uCC98\uB9C8\xB7\uB2E8\uCCAD\xB7\uCC3D\uD638\uB97C \uD45C\uD604\uD55C \uAC8C\uC784 \uBAA8\uD615\uC73C\uB85C, \uC2E4\uC81C \uAC74\uCD95\uC758 \uC815\uBC00 \uBCF5\uC6D0\uC740 \uC544\uB2D9\uB2C8\uB2E4.",fortress:"\uC11C\uC2E0\uBA74 \uAD6C\uBD09\uC0B0\uC758 \uD654\uC131 \uB2F9\uC131\uC744 \uD14C\uB9C8\uB85C \uD55C \uC0B0\uC131\uC785\uB2C8\uB2E4. \uD074\uB9AD\uD558\uBA74 \uB2F9\uD56D\uC131\uACFC\uC758 \uAD00\uACC4\uC640 \uC5ED\uC0AC \uC548\uB0B4\uB97C \uBCFC \uC218 \uC788\uC5B4\uC694. \uAC8C\uC784 \uBC30\uCE58\uB294 \uC2E4\uC81C \uC704\uCE58\xB7\uCD95\uCC99\uACFC \uB2E4\uB985\uB2C8\uB2E4.",fossils:"\uC1A1\uC0B0\uC758 \uACF5\uB8E1\uC54C \uD654\uC11D\uACFC \uC9C0\uC9C8 \uD0D0\uBC29\uC744 \uD14C\uB9C8\uB85C \uD55C \uC7A5\uC18C\uC608\uC694. \uB3C4\uC2DC \uC6B4\uC601\uC5D0\uC11C \uD0D0\uBC29\uB85C\uC640 \uD654\uC11D \uBCF4\uD638\uC2DC\uC124\uC744 \uAD00\uB9AC\uD560 \uC218 \uC788\uC5B4\uC694.",memorial:"\uB3C5\uB9BD\uC6B4\uB3D9\uC758 \uC5ED\uC0AC\uC640 \uD76C\uC0DD\uC790\uB97C \uAE30\uC5B5\uD558\uB294 \uC81C\uC554\uB9AC \uC21C\uAD6D \uC720\uC801\uC774\uC5D0\uC694. \uBCF4\uC874\xB7\uAD00\uB78C \uD658\uACBD\uACFC \uC5ED\uC0AC \uD574\uC124\uC744 \uC6B4\uC601\uD560 \uC218 \uC788\uC5B4\uC694.",goal:"\uB3D9\uCABD \uB3D9\uD0C4\uC5D0 \uC790\uB9AC\uD55C \uAFC8\uC758 \uC544\uD30C\uD2B8\uC608\uC694.",gtx:"\uB3D9\uD0C4\uC5ED\uC740 SRT\uC640 GTX-A\uB97C \uC774\uC6A9\uD558\uB294 \uC9C0\uD558\uC5ED\uC785\uB2C8\uB2E4. \uAC8C\uC784\uC5D0\uC11C\uB294 \uCD9C\uC785\uAD6C\uC640 \uD658\uC2B9\uAD11\uC7A5\uC73C\uB85C \uD45C\uD604\uD588\uC5B4\uC694.",tomb:"\uC735\uB989\uACFC \uAC74\uB989\uC758 \uBD09\uBD84, \uC804\uD1B5 \uAC74\uCD95, \uC232\uAE38\uC744 \uD14C\uB9C8\uB85C \uB9CC\uB4E0 \uC5ED\uC0AC \uC0B0\uCC45 \uACF5\uAC04\uC774\uC5D0\uC694.",tower:"\uC11C\uCABD \uC804\uACE1\uD56D\xB7\uAD81\uD3C9\uD56D\uC744 \uD14C\uB9C8\uB85C \uB9CC\uB4E0 \uD574\uC548 \uC804\uB9DD\uB300\uC608\uC694."},U=0;for(let I of n){let j=N(I.x,I.y),ne=ft(I.x,I.y),ve=J(j),Me=["office","fortress","fossils","memorial","goal","gtx","temple","tomb","tower","house","agcenter"].includes(I.type);if(Es[I.type])md(I,j,{architecture:t,box:R,orb:_,block:D,label:X}),g.push({key:I.type+"-place",label:Es[I.type].name,kind:"landmark",x:ne.x,z:ne.z+8,mapX:I.x,mapY:I.y,description:Es[I.type].description});else if(I.type==="office"){if(j.name=I.id,j.userData.entryKey=I.id,I.id==="ai-center"){let ae=Jl(j,"ai-center",{box:R,orb:_,label:X});for(let Z of ae.blocks)D(I.x+Z.x/Ie.scale,I.y+Z.z/Ie.scale,Z.w,Z.d,Z.h);x.push({key:I.id,label:I.name,kind:"office",x:ne.x+ae.entrance.x,z:ne.z+ae.entrance.z,bx:ne.x,bz:ne.z,mapX:I.x,mapY:I.y}),ve();continue}t.building(j,{w:7.6,d:5.6,h:I.id==="ai-center"?6.8:5,style:"glass"}),t.canopy(j,4.2,2,3.4,2.8),t.storefront(j,3.5,2.88),D(I.x,I.y,7.6,5.6,7),X(j,I.name,0,7.8,0,8),x.push({key:I.id,label:I.name,kind:"office",x:ne.x,z:ne.z+4.5,bx:ne.x,bz:ne.z,mapX:I.x,mapY:I.y})}else if(I.type==="fortress"){j.name="dangseong-fortress",_(j,"#78926c",0,0,0,5,.7,3.5);for(let ae=0;ae<24;ae++){if(ae===5||ae===6)continue;let Z=ae*Math.PI/12,Ye=Math.cos(Z)*4.6,Ne=Math.sin(Z)*3,ze=R(j,ae%2?"#a19b88":"#8c8d80",Ye,.75,Ne,1.1,.8,.55);ze.rotation.y=-Z+Math.PI/2}X(j,"\uD654\uC131 \uB2F9\uC131(\uB2F9\uD56D\uC131)",0,2.8,3.7,11,"#666e55"),D(I.x,I.y,10,7,2)}else if(I.type==="fossils"){j.name="fossil-visitor-centre",R(j,"#d0b28e",0,.1,0,10,.2,7),R(j,"#dcd5c2",0,1.4,-1.5,7,2.8,3),R(j,"#80917c",0,2.9,-1.5,7.5,.3,3.6);for(let[ae,Z]of[[-2,1.4],[0,1.9],[2,1.4]])_(j,"#ccb999",ae,.7,Z,.6,.85,.5);for(let ae=0;ae<8;ae++)R(j,"#b59b79",-4+ae*1.1,.22,3.4,1,.15,1.1);X(j,"\uACF5\uB8E1\uC54C\uD654\uC11D\uC0B0\uC9C0",0,2.4,2.8,10,"#756243"),D(I.x,I.y,10,7,3.5)}else if(I.type==="memorial"){j.name="jeamri-memorial",R(j,"#d2d5c9",0,.1,0,9,.2,7),R(j,"#7e8b8a",0,2,0,1.1,4,.8),R(j,"#b5bcb4",0,4.1,0,1.6,.2,1.1);for(let ae of[-3,3])_(j,"#71906b",ae,.6,0,1,.65,1),R(j,"#bba98a",ae,.4,2,1.5,.2,.65);X(j,"\uC81C\uC554\uB9AC \uC21C\uAD6D \uC720\uC801",0,2.8,3.6,10,"#55695e"),D(I.x,I.y,9,7,4.5)}else if(I.type==="goal"){j.name="dongtan-apartment-courtyard";for(let[ae,Z,Ye]of[[-4.5,24,"#6d818a"],[4.5,29,"#4d7185"]])t.apartment(j,{x:ae,h:Z,w:5.2,d:6,accent:Ye}),D(I.x+ae/Ie.scale,I.y,5.2,6,Z+1);t.box(j,"#ccc9ba",0,.07,0,2.8,.14,12),t.canopy(j,2.6,1.7,5,2.7),X(j,"\uB3D9\uD0C4 \uC2E0\uB3C4\uC2DC \uC544\uD30C\uD2B8",0,3.2,5.9,8,"#4b6570")}else if(I.type==="gtx"){j.name="dongtan-station-entrance",t.box(j,"#c4cbd0",0,.1,0,16,.2,10),t.building(j,{w:10.5,d:6.5,h:3,style:"glass"}),t.storefront(j,6,3.3),t.canopy(j,13,8,0,3.5);for(let ae of[-4.8,4.8])t.box(j,"#78929a",ae,1.6,3.7,.17,3.2,.17);X(j,"\uB3D9\uD0C4\uC5ED \xB7 SRT / GTX-A",0,3.15,4.1,11,"#365d81"),X(j,"\uC9C0\uD558\uC5ED \uCD9C\uC785\uAD6C",0,1.9,3.5,5,"#456e7d"),D(I.x,I.y,10.5,6.5,4)}else if(I.type==="temple"){j.name="yongjusa-temple";let ae=t.temple(j);D(I.x,I.y,ae.w,ae.d,ae.h),X(j,"\uC6A9\uC8FC\uC0AC",0,3.7,3.4,3.2,"#465d50")}else if(I.type==="tomb"){_(j,"#7baf62",0,.5,-2,5,2.8,4),_(j,"#8bb76e",5,.4,-4,3.8,2.2,3.2);for(let ae of[-1,1])R(j,"#a45342",ae*3.4,2.3,4,.3,4.6,.3),R(j,"#874539",ae*3.4,.2,4,.65,.4,.65);R(j,"#a7503f",0,4.3,4,7.5,.35,.4),R(j,"#555b62",0,4.6,4,8,.35,1.3),X(j,"\uC735\uAC74\uB989",0,3.7,4.25,3.5,"#854a3c");for(let ae of[-1.5,1.5])R(j,"#995842",ae,1,0,.18,2,.18);t.tiledRoof(j,5.8,3.4,2.1,.9),D(I.x,I.y-12,11,8,3);for(let ae of[-1,1])O(j,c,"#d7d3bd",ae*2.7,.6,2,.4,1.2,.4)}else if(I.type==="tower"){for(let ae of[-1,1])for(let Z of[-1.3,1.3])R(j,"#9f805c",ae*1.3,3,Z,.18,6,.18);R(j,"#d8bb87",0,5.7,0,3.4,.35,3.4),O(j,o,"#567b79",0,7,0,3,2,3);for(let ae of[-1.6,1.6])R(j,"#b29467",0,6.25,ae,3.2,.12,.12);D(I.x,I.y,3.5,3.5,8)}else if(I.type==="lake"){let ae=Math.max(25,Math.min(90,Number(I.r)||52))*Ie.scale;O(j,c,"#d0d5b4",0,.04,0,ae+.55,.14,ae*.8+.55);let Z=new wn(ae,64);Z.rotateX(-Math.PI/2),Z.scale(1,1,.8);let Ye=new Ce(Z,new at({color:"#69bdc8",roughness:.25,metalness:.2}));Ye.position.set(ne.x,.15,ne.z),r.add(Ye),f.push({mesh:Ye,base:new Float32Array(Z.attributes.position.array)}),d.push({x:ne.x,z:ne.z,rx:ae,rz:ae*.8,kind:"lake"});for(let Ne=0;Ne<(I.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?0:8);Ne++){let ze=Ne*2.4;_(j,"#aaa98b",Math.cos(ze)*(ae+.6),.25,Math.sin(ze)*(ae*.8+.6),.4,.4,.45)}for(let Ne=0;Ne<(I.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?0:7);Ne++){let ze=Ne*2.4;O(j,c,"#82ae75",Math.cos(ze)*ae*.65,.22,Math.sin(ze)*ae*.5,.35,.025,.29),_(j,"#f1b4c5",Math.cos(ze)*ae*.65,.3,Math.sin(ze)*ae*.5,.12,.09,.12)}if(I.name!=="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"&&k(I.x-(ae+3)/Ie.scale,I.y,-Math.PI/2),X(j,I.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?"\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0 \xB7 \uB8E8\uB098\uC1FC":I.name||"\uD654\uC131\uC758 \uD638\uC218",0,2,ae*.8+.7,9,"#2e7485"),I.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"){let Ne=new Gn;Ne.absellipse(0,0,ae+2.1,ae*.8+2.1,0,Math.PI*2,!1,0);let ze=new Ci;ze.absellipse(0,0,ae+.65,ae*.8+.65,0,Math.PI*2,!0,0),Ne.holes.push(ze);let tt=new Ce(new ys(Ne,96),L("#c6b79c"));tt.rotation.x=-Math.PI/2,tt.position.y=.18,j.add(tt);for(let yt=0;yt<36;yt++){let Zt=yt*Math.PI/18;t.box(j,"#e0d3b9",Math.cos(Zt)*(ae+1.35),.2,Math.sin(Zt)*(ae*.8+1.35),.1,.025,.75).rotation.y=-Zt}for(let[yt,Zt]of[[1094,492],[1155,492],[1094,578],[1155,578]])G(yt,Zt)}g.push({key:"lake-"+g.length,label:I.name||"\uD638\uC218",kind:"landmark",x:ne.x,z:ne.z+ae+1.6,mapX:I.x,mapY:I.y,description:I.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?"\uD638\uC218\uC640 \uC218\uBCC0 \uC0B0\uCC45\uB85C, \uBD84\uC218\uB97C \uD14C\uB9C8\uB85C \uD45C\uD604\uD55C \uB3D9\uD0C4\uC758 \uACF5\uC6D0\uC774\uC5D0\uC694.":"\uD654\uC131 \uC11C\uBD80\uC758 \uB113\uC740 \uD638\uC218\uC640 \uC2B5\uC9C0 \uACBD\uAD00\uC744 \uD14C\uB9C8\uB85C \uD45C\uD604\uD588\uC5B4\uC694."})}else if(I.type==="tree")z(I.x,I.y,Math.max(.6,Math.min(1.6,I.s||1)),I.y>450&&I.y<700&&I.x<480);else if(I.type==="bench")k(I.x,I.y);else if(I.type==="lamp")G(I.x,I.y);else if(I.type==="flower")K(I.x,I.y,/^#[0-9a-f]{6}$/i.test(I.col)?I.col:"#f3b1be");else if(I.type==="fence")fe(I);else if(I.type==="bridge"){for(let ae=0;ae<15;ae++)R(j,"#bf9a68",-3+ae*.43,.3,0,.4,.5,2.7);for(let ae of[-1.35,1.35]){R(j,"#9c7a52",0,1.1,ae,6.5,.12,.12);for(let Z=0;Z<6;Z++)R(j,"#9c7a52",-3+Z*1.2,.8,ae,.12,1.5,.12)}}else if(I.type==="boat2"){let ae=new Be;ae.position.copy(j.position),r.add(ae),O(ae,o,"#c88458",0,.27,0,1.3,.7,2.3),R(ae,"#f5e8cf",0,.7,0,1.3,.4,2.5),O(ae,c,"#947c59",0,1.8,0,.045,2.8,.045);let Z=new Ce(new Ft(1.3,1.8),new at({color:"#fff4d0",side:It}));Z.position.set(.6,2,0),ae.add(Z),y.push(ae)}else if(I.type==="car"){R(j,"#e4b854",0,.65,0,1.7,.7,3),R(j,"#9fc7c9",0,1.2,-.1,1.4,.65,1.5);for(let ae of[-.85,.85])for(let Z of[-.95,.95])_(j,"#425263",ae,.35,Z,.22,.3,.3);te(I.x,I.y,1.6)}else if(I.type==="signpost")R(j,"#927957",0,1,0,.12,2,.12),X(j,String(I.label||"\uC0B0\uCC45\uAE38").slice(0,24),0,1.9,.1,3.4,"#547b68");else if(I.type==="house")R(j,"#efe0c1",0,2,0,5,4,4),O(j,o,"#d8977e",0,5,0,4.1,2.5,3.4),R(j,"#6c9ca5",-1.2,2,2.05,1,1.3,.1),R(j,"#92765b",.8,1.1,2.05,1,2.2,.1),D(I.x,I.y,5.5,4.5,6);else if(I.type==="worker"&&I.kind==="farm")for(let ae=0;ae<5;ae++){R(j,"#947351",0,.06,-2+ae*.8,4,.12,.45);for(let Z=0;Z<6;Z++)_(j,"#90b867",-1.7+Z*.65,.27,-2+ae*.8,.23,.22,.23)}if(["goal","gtx","tomb","tower","fossils","memorial","fortress","temple"].includes(I.type)){let ae={temple:"\uC6A9\uC8FC\uC0AC",fortress:"\uD654\uC131 \uB2F9\uC131(\uB2F9\uD56D\uC131)",fossils:"\uACE0\uC815\uB9AC \uACF5\uB8E1\uC54C\uD654\uC11D\uC0B0\uC9C0",memorial:"\uC81C\uC554\uB9AC 3\xB71\uC6B4\uB3D9 \uC21C\uAD6D \uC720\uC801",goal:"\uB3D9\uD0C4 \uC2E0\uB3C4\uC2DC \uC544\uD30C\uD2B8",gtx:"\uB3D9\uD0C4\uC5ED \xB7 SRT / GTX-A",tomb:"\uC735\uAC74\uB989",tower:I.name||"\uD574\uC548 \uC804\uB9DD\uB300 "+(I.type==="tower"?++U:"")};j.userData.entryKey=I.type+"-"+g.length,g.push({key:I.type+"-"+g.length,label:ae[I.type],kind:"landmark",x:ne.x,z:ne.z+(I.type==="tower"?3.5:6.5),mapX:I.x,mapY:I.y,description:ce[I.type]})}Me&&ve()}let pe=xd({town:i,group:N,box:R,label:X,landmarks:g});function re(I,j,ne=0){return!!(bs(I,j,8)||Qa(I,j,22)||!Xn(I,j)||Ui(I,j)<42||Di(I,j,20+ne)||w.some(ve=>Math.hypot(I-ve.x,j-ve.y)<(ve.type==="lake"?(ve.r||52)+25:60)+ne)||v.some(ve=>Math.hypot(I-ve.x,j-ve.y)<40+ne))}for(let I=0;I<175;I++){let j=230+C()*1060,ne=140+C()*650;re(j,ne)||z(j,ne,.7+C()*.65,I%9===0)}for(let I=0;I<180;I++){let j=230+C()*1060,ne=140+C()*650;re(j,ne,-12)||K(j,ne,["#efb7c9","#faf2b6","#bbd2ef"][I%3])}for(let I=10;I<v.length;I+=25){let j=v[I];Xn(j.x,j.y+32)&&G(j.x,j.y+32)}for(let[I,j,ne]of Ts){let ve=N(j,ne);X(ve,I,0,2.8,0,10,"#356c5e")}for(let[I,j,ne]of[["\uC81C\uBD80\uB3C4",77,485],["\uAD81\uD3C9\uD56D",205,615],["\uC804\uACE1\uD56D",150,300]]){let ve=N(j,ne);X(ve,I,0,3,0,8,"#3c7f91")}let se=wd({scene:r,town:i,architecture:t,group:N,block:D,label:X,lamp:G,tree:z,beginStructure:J}),me=_d({scene:r,town:i,groundCanvas:B,tree:z,flowers:K,obstacles:d,doors:x,landmarks:g}),Se=ft(1e3,390);i.updateMatrixWorld(!0);let Ee=h.map(I=>{let j=I.parent.localToWorld(new F(I.x,I.y,I.z)),ne=new Lt().setFromObject(I.parent);return{text:I.text,region:I.region,x:j.x,z:j.z,y:Math.max(j.y,ne.isEmpty()?j.y:ne.max.y+.65)}}),Te=Yt("tomb"),De=ft(Te.x,Te.y),_e=ws;p.push({x:De.x,z:De.z+4*_e,w:4.1*_e,d:.7*_e,minY:4.05*_e,h:4.95*_e});for(let I of[-1,1])p.push({x:De.x+I*3.4*_e,z:De.z+4*_e,w:.25*_e,d:.25*_e,minY:0,h:4.8*_e});i.traverse(I=>{if(!I.isMesh)return;let j=I;for(;j&&!j.userData.entryKey;)j=j.parent;j&&(I.userData.entryKey=j.userData.entryKey)});let Le=Md(M);i.updateMatrixWorld(!0);let ke=new Map;i.traverse(I=>{if(!I.isMesh||I.material.map||I.parent?.name==="osan-water-flow")return;let j=I.geometry.uuid+I.material.uuid+(I.userData.sightTree!==void 0?":tree":"");ke.has(j)||ke.set(j,[]),ke.get(j).push(I)});for(let I of ke.values()){let j=new oi(I[0].geometry,I[0].material,I.length);j.userData.entryKeys=I.map(ne=>ne.userData.entryKey||null),I.forEach((ne,ve)=>{j.setMatrixAt(ve,ne.matrixWorld),ne.removeFromParent()}),I[0].userData.sightTree!==void 0&&Le.bind(j,I),j.castShadow=!0,j.receiveShadow=!0,r.add(j)}function ot(I,j){let ne=En(I,j);return ne.x<12||ne.x>Ie.width-12||ne.y<12||ne.y>Ie.height-12||!Xn(ne.x,ne.y)||nc(ne.x,ne.y)?!1:!d.some(ve=>Ss(I,j,ve))}function Pe(I){if(ot(I.x,I.z))return I;for(let j=1;j<=14;j+=.75)for(let ne=0;ne<Math.PI*2;ne+=Math.PI/12){let ve={x:I.x+Math.cos(ne)*j,z:I.z+Math.sin(ne)*j};if(ot(ve.x,ve.z))return ve}return Se}for(let I of[...x,...g]){let j=Pe(I);I.x=j.x,I.z=j.z}function Ge(I,j){if(pe.animate(I,j),se.animate(I,j),!j){for(let ne of f){let ve=ne.mesh.geometry.attributes.position;for(let Me=0;Me<ve.count;Me++){let ae=ne.base[Me*3],Z=ne.base[Me*3+2];ve.array[Me*3+1]=ne.base[Me*3+1]+Math.sin(ae*.6+Z*.25+I*1.25)*(ne.ocean?.035:.018)}ve.needsUpdate=!0}y.forEach((ne,ve)=>{ne.position.y=.15+Math.sin(I*1.2+ve)*.07,ne.rotation.z=Math.sin(I+ve)*.035}),m.forEach((ne,ve)=>{ne.position.x+=Math.sin(I*.02+ve)*8e-4})}}function Xe(I,j){let ne=En(I,j);return Ar(ne.x,ne.y,Rr)?"\uC81C\uBD80\uB3C4 \xB7 \uC11C\uD574 \uBC14\uB2F7\uAE38":ne.x<270?ne.y>480?"\uAD81\uD3C9\uD56D \xB7 \uC11C\uD574\uC548":"\uC804\uACE1\uD56D \xB7 \uC11C\uD574\uC548":Ts.reduce((Me,ae)=>Math.hypot(Me[1]-ne.x,Me[2]-ne.y)<Math.hypot(ae[1]-ne.x,ae[2]-ne.y)?Me:ae)[0]+" \xB7 \uD654\uC131 \uD0D0\uD5D8\uAE38"}return{naturalContext:me,sceneLabels:Ee,setNight:I=>{t.setNight(I),se.setNight(I)},dock:ft(ec.x,ec.y),bounds:{minX:(12-Ie.width/2)*Ie.scale,maxX:(Ie.width/2-12)*Ie.scale,minZ:(12-Ie.height/2)*Ie.scale,maxZ:(Ie.height/2-12)*Ie.scale},isWater:(I,j)=>{let ne=En(I,j);return ne.x<280&&!Xn(ne.x,ne.y)||nc(ne.x,ne.y)},visibility:Le,layout:n,treasurePlants:P,tacticalTrees:E,doors:x,landmarks:g,obstacles:d,cameraBlocks:p,start:Pe(Se),allowed:ot,safeSpawn:Pe,animate:Ge,region:Xe,groundCanvas:B}}function ic(r,e){if(e===Gu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ms||e===qa){let t=r.getIndex();if(t===null){let a=[],l=r.getAttribute("position");if(l!==void 0){for(let c=0;c<l.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Ms)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var to=class extends Wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hc(t)}),this.register(function(t){return new vc(t)}),this.register(function(t){return new _c(t)}),this.register(function(t){return new Mc(t)}),this.register(function(t){return new dc(t)}),this.register(function(t){return new pc(t)}),this.register(function(t){return new fc(t)}),this.register(function(t){return new mc(t)}),this.register(function(t){return new cc(t)}),this.register(function(t){return new gc(t)}),this.register(function(t){return new uc(t)}),this.register(function(t){return new xc(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new oc(t)}),this.register(function(t){return new bc(t)}),this.register(function(t){return new Sc(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let o=hi.extractUrlBase(e);a=hi.resolveURL(o,this.path)}else a=hi.extractUrlBase(e);this.manager.itemStart(e);let l=function(o){i?i(o):console.error(o),s.manager.itemError(e),s.manager.itemEnd(e)},c=new xs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(o){try{s.parse(o,a,function(h){t(h),s.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},l={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Pd){try{a[et.KHR_BINARY_GLTF]=new Tc(e)}catch(u){i&&i(u);return}s=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new Pc(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](o);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new lc;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new wc(s,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new Ec;break;case et.KHR_MESH_QUANTIZATION:a[u]=new Ac;break;default:d.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}o.setExtensions(a),o.setPlugins(l),o.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Nm(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},oc=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],o,h=new Oe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],bt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":o=new Ni(h),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new Va(h),o.distance=u;break;case"spot":o=new Ha(h),o.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,o.angle=c.spot.outerConeAngle,o.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return o.position.set(0,0,0),o.decay=2,di(o,c),c.intensity!==void 0&&(o.intensity=c.intensity),o.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(o),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(c){return n._getNodeRef(t.cache,l,c)})}},lc=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return pt}extendParams(e,t,n){let i=[];e.color=new Oe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],bt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,qe))}return Promise.all(i)}},cc=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},hc=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let l=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(l,l)}return Promise.all(s)}},uc=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},dc=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let l=a.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],bt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,qe)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},pc=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},fc=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let l=a.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(l[0],l[1],l[2],bt),Promise.all(s)}},mc=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},gc=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let l=a.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(l[0],l[1],l[2],bt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,qe)),Promise.all(s)}},yc=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},xc=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},vc=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},_c=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=i.images[a.source],c=n.textureLoader;if(l.uri){let o=n.options.manager.getHandler(l.uri);o!==null&&(c=o)}return this.detectSupport().then(function(o){if(o)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Mc=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=i.images[a.source],c=n.textureLoader;if(l.uri){let o=n.options.manager.getHandler(l.uri);o!==null&&(c=o)}return this.detectSupport().then(function(o){if(o)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},bc=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){let c=i.byteOffset||0,o=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(l,c,o);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Sc=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let o of i.primitives)if(o.mode!==on.TRIANGLES&&o.mode!==on.TRIANGLE_STRIP&&o.mode!==on.TRIANGLE_FAN&&o.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],c={};for(let o in a)l.push(this.parser.getDependency("accessor",a[o]).then(h=>(c[o]=h,c[o])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(o=>{let h=o.pop(),u=h.isGroup?h.children:[h],d=o[0].count,p=[];for(let f of u){let y=new Fe,m=new F,x=new $t,g=new F(1,1,1),v=new oi(f.geometry,f.material,d);for(let E=0;E<d;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,E),c.SCALE&&g.fromBufferAttribute(c.SCALE,E),v.setMatrixAt(E,y.compose(m,x,g));for(let E in c)if(E==="_COLOR_0"){let P=c[E];v.instanceColor=new kn(P.array,P.itemSize,P.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&f.geometry.setAttribute(E,c[E]);gt.prototype.copy.call(v,f),this.parser.assignFinalMaterial(v),p.push(v)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Pd="glTF",As=12,Ad={JSON:1313821514,BIN:5130562},Tc=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,As),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-As,s=new DataView(e,As),a=0;for(;a<i;){let l=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Ad.JSON){let o=new Uint8Array(e,As+a,l);this.content=n.decode(o)}else if(c===Ad.BIN){let o=As+a;this.body=e.slice(o,o+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},c={},o={};for(let h in a){let u=Cc[h]||h.toLowerCase();l[u]=a[h]}for(let h in e.attributes){let u=Cc[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Lr[d.componentType];o[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let y=p.attributes[f],m=c[f];m!==void 0&&(y.normalized=m)}u(p)},l,o,bt,d)})})}},Ec=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ac=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},no=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=l*2,o=l*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,f=e*o,y=f-o,m=-2*p+3*d,x=p-d,g=1-m,v=x-d+u;for(let E=0;E!==l;E++){let P=a[y+E+l],M=a[y+E+c]*h,S=a[f+E+l],C=a[f+E]*h;s[E]=g*P+v*M+m*S+x*C}return s}},Dm=new $t,Rc=class extends no{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Dm.fromArray(s).normalize().toArray(s),s}},on={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rd={9728:Rt,9729:Bt,9984:da,9985:Xl,9986:Yr,9987:zn},Cd={33071:gn,33648:es,10497:On},rc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Um={CUBICSPLINE:void 0,LINEAR:Ai,STEP:dr},sc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Om(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Tn})),r.DefaultMaterial}function Bi(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function di(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zm(r,e,t){let n=!1,i=!1,s=!1;for(let o=0,h=e.length;o<h;o++){let u=e[o];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],l=[],c=[];for(let o=0,h=e.length;o<h;o++){let u=e[o];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;l.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(c)]).then(function(o){let h=o[0],u=o[1],d=o[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Bm(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fm(r){let e,t=r.extensions&&r.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ac(t.attributes):e=r.indices+":"+ac(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ac(r.targets[n]);return e}function ac(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Lc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function km(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Gm=new Fe,Pc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Nm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&s<98?this.textureLoader=new Ga(this.options.manager):this.textureLoader=new Wa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Bi(s,l,i),di(l,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(l)})).then(function(){e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let l=0,c=a.length;l<c;l++)e[a[l]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,l)=>{let c=this.associations.get(a);c!=null&&this.associations.set(l,c);for(let[o,h]of a.children.entries())s(h,l.children[o])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(hi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=rc[i.type],l=Lr[i.componentType],c=i.normalized===!0,o=new l(i.count*a);return Promise.resolve(new Mt(o,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let l=a[0],c=rc[i.type],o=Lr[i.componentType],h=o.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,y,m;if(p&&p!==u){let x=Math.floor(d/p),g="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,v=t.cache.get(g);v||(y=new o(l,x*p,i.count*p/h),v=new ss(y,p/h),t.cache.add(g,v)),m=new as(v,c,d%p/h,f)}else l===null?y=new o(i.count*c):y=new o(l,d,i.count*c),m=new Mt(y,c,f);if(i.sparse!==void 0){let x=rc.SCALAR,g=Lr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,P=new g(a[1],v,i.sparse.count*x),M=new o(a[2],E,i.sparse.count*c);l!==null&&(m=new Mt(m.array.slice(),m.itemSize,m.normalized));for(let S=0,C=P.length;S<C;S++){let L=P[S];if(m.setX(L,M[S*c]),c>=2&&m.setY(L,M[S*c+1]),c>=3&&m.setZ(L,M[S*c+2]),c>=4&&m.setW(L,M[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],l=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(l=c)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],l=s.images[t],c=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let o=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Rd[d.magFilter]||Bt,h.minFilter=Rd[d.minFilter]||zn,h.wrapS=Cd[d.wrapS]||On,h.wrapT=Cd[d.wrapT]||On,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=o,o}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],l=self.URL||self.webkitURL,c=a.uri||"",o=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){o=!0;let d=new Blob([u],{type:a.mimeType});return c=l.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(y){let m=new Ct(y);m.needsUpdate=!0,d(m)}),t.load(hi.resolveURL(u,s.path),f,void 0,p)})}).then(function(u){return o===!0&&l.revokeObjectURL(c),u.userData.mimeType=a.mimeType||km(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[et.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let c=s.associations.get(a);a=s.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,c=this.cache.get(l);c||(c=new hs,Qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(l,c)),n=c}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,c=this.cache.get(l);c||(c=new cs,Qt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(l,c)),n=c}if(i||s||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let c=this.cache.get(l);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(l,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return at}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,l={},c=s.extensions||{},o=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=i[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),o.push(u.extendParams(l,s,t))}else{let u=s.pbrMetallicRoughness||{};if(l.color=new Oe(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],bt),l.opacity=d[3]}u.baseColorTexture!==void 0&&o.push(t.assignTexture(l,"map",u.baseColorTexture,qe)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(o.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),o.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),o.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=It);let h=s.alphaMode||sc.OPAQUE;if(h===sc.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===sc.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==pt&&(o.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new ge(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;l.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==pt&&(o.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==pt){let u=s.emissiveFactor;l.emissive=new Oe().setRGB(u[0],u[1],u[2],bt)}return s.emissiveTexture!==void 0&&a!==pt&&o.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,qe)),Promise.all(o).then(function(){let u=new a(l);return s.name&&(u.name=s.name),di(u,s),t.associations.set(u,{materials:e}),s.extensions&&Bi(i,u,s),u})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(l){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(c){return Ld(c,l,t)})}let a=[];for(let l=0,c=e.length;l<c;l++){let o=e[l],h=Fm(o),u=i[h];if(u)a.push(u.promise);else{let d;o.extensions&&o.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=s(o):d=Ld(new nt,o,t),i[h]={primitive:o,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,l=[];for(let c=0,o=a.length;c<o;c++){let h=a[c].material===void 0?Om(this.cache):this.getDependency("material",a[c].material);l.push(h)}return l.push(t.loadGeometries(a)),Promise.all(l).then(function(c){let o=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let y=h[p],m=a[p],x,g=o[p];if(m.mode===on.TRIANGLES||m.mode===on.TRIANGLE_STRIP||m.mode===on.TRIANGLE_FAN||m.mode===void 0)x=s.isSkinnedMesh===!0?new Ra(y,g):new Ce(y,g),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),m.mode===on.TRIANGLE_STRIP?x.geometry=ic(x.geometry,qa):m.mode===on.TRIANGLE_FAN&&(x.geometry=ic(x.geometry,Ms));else if(m.mode===on.LINES)x=new La(y,g);else if(m.mode===on.LINE_STRIP)x=new _r(y,g);else if(m.mode===on.LINE_LOOP)x=new Pa(y,g);else if(m.mode===on.POINTS)x=new Ia(y,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&Bm(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),di(x,s),m.extensions&&Bi(i,x,m),t.assignFinalMaterial(x),u.push(x)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Bi(i,u[0],s),u[0];let d=new Be;s.extensions&&Bi(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new vt(Tr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new yr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,l=[],c=[];for(let o=0,h=a.length;o<h;o++){let u=a[o];if(u){l.push(u);let d=new Fe;s!==null&&d.fromArray(s.array,o*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[o])}return new Ca(l,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],l=[],c=[],o=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],f=i.samplers[p.sampler],y=p.target,m=y.node,x=i.parameters!==void 0?i.parameters[f.input]:f.input,g=i.parameters!==void 0?i.parameters[f.output]:f.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",g)),o.push(f),h.push(y))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(o),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],y=u[3],m=u[4],x=[];for(let g=0,v=d.length;g<v;g++){let E=d[g],P=p[g],M=f[g],S=y[g],C=m[g];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let L=n._createAnimationTracks(E,P,M,S,C);if(L)for(let O=0;O<L.length;O++)x.push(L[O])}return new ka(s,void 0,x)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let c=0,o=i.weights.length;c<o;c++)l.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],l=i.children||[];for(let o=0,h=l.length;o<h;o++)a.push(n.getDependency("node",l[o]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(o){let h=o[0],u=o[1],d=o[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Gm)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",l=[],c=i._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(e)});return c&&l.push(c),s.camera!==void 0&&l.push(i.getDependency("camera",s.camera).then(function(o){return i._getNodeRef(i.cameraCache,s.camera,o)})),i._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(e)}).forEach(function(o){l.push(o)}),this.nodeCache[e]=Promise.all(l).then(function(o){let h;if(s.isBone===!0?h=new os:o.length>1?h=new Be:o.length===1?h=o[0]:h=new gt,h!==o[0])for(let u=0,d=o.length;u<d;u++)h.add(o[u]);if(s.name&&(h.userData.name=s.name,h.name=a),di(h,s),s.extensions&&Bi(n,h,s),s.matrix!==void 0){let u=new Fe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Be;n.name&&(s.name=i.createUniqueName(n.name)),di(s,n),n.extensions&&Bi(t,s,n);let a=n.nodes||[],l=[];for(let c=0,o=a.length;c<o;c++)l.push(i.getDependency("node",a[c]));return Promise.all(l).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let o=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Qt||d instanceof Ct)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=o(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],l=e.name?e.name:e.uuid,c=[];ui[s.path]===ui.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(l);let o;switch(ui[s.path]){case ui.weights:o=Hn;break;case ui.rotation:o=Sn;break;case ui.position:case ui.scale:o=Vn;break;default:n.itemSize===1?o=Hn:o=Vn;break}let h=i.interpolation!==void 0?Um[i.interpolation]:Ai,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let f=new o(c[d]+"."+ui[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Lc(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Sn?Rc:no;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hm(r,e,t){let n=e.attributes,i=new Lt;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],c=l.min,o=l.max;if(c!==void 0&&o!==void 0){if(i.set(new F(c[0],c[1],c[2]),new F(o[0],o[1],o[2])),l.normalized){let h=Lc(Lr[l.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let l=new F,c=new F;for(let o=0,h=s.length;o<h;o++){let u=s[o];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let y=Lc(Lr[d.componentType]);c.multiplyScalar(y)}l.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}r.boundingBox=i;let a=new Xt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Ld(r,e,t){let n=e.attributes,i=[];function s(a,l){return t.getDependency("accessor",a).then(function(c){r.setAttribute(l,c)})}for(let a in n){let l=Cc[a]||a.toLowerCase();l in r.attributes||i.push(s(n[a],l))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(l){r.setIndex(l)});i.push(a)}return st.workingColorSpace!==bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),di(r,e),Hm(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?zm(r,e.targets,t):r})}var Rs=new Map,Nc=[],i1=new wn(.42,24),r1=new pt({color:"#41644d",transparent:!0,opacity:.14,depthWrite:!1}),Ic=0;function Vm(r){return new Promise((e,t)=>{Nc.push({task:r,resolve:e,reject:t}),Id()})}function Id(){for(;Ic<4&&Nc.length;){let r=Nc.shift();Ic++,Promise.resolve().then(r.task).then(r.resolve,r.reject).finally(()=>{Ic--,Id()})}}function Wm(r){if(!Rs.has(r)){let e=r==="koriyo"?"./assets/koriyo-sculpt/koriyo.glb":"./assets/sculpt/"+r+".glb",t=Vm(async()=>{let n=await fetch(new URL(e+"?v=24",document.baseURI),{signal:AbortSignal.timeout(25e3)});if(!n.ok)throw Error("Model download failed: "+r);let i=await n.arrayBuffer();return await new Promise((s,a)=>new to().parse(i,"",l=>s(l.scene),a))});Rs.set(r,t),t.catch(()=>{Rs.get(r)===t&&Rs.delete(r)})}return Rs.get(r)}function Xm(r){let e={};r.traverse(n=>{let i=n.name.toLowerCase().replace(/[^a-z]/g,"");["body","head","lefthip","righthip","leftshoulder","rightshoulder"].includes(i)&&(e[i]=n),n.castShadow=!1});let t=new Map(Object.values(e).map(n=>[n,{position:n.position.clone(),rotation:n.rotation.clone()}]));return{nodes:e,animate(n,i,s,a=!1,l=!1){for(let[h,u]of t)h.position.copy(u.position),h.rotation.copy(u.rotation);let c=e.body,o=e.head;c&&(c.position.y+=i?Math.abs(Math.sin(s))*.025:Math.sin(n*2)*.008,c.rotation.z+=i?Math.sin(s)*.018:0),o&&(o.rotation.z+=Math.sin(n*1.4)*.018);for(let[h,u]of["left","right"].entries()){let d=e[u+"hip"],p=e[u+"shoulder"],f=i?Math.sin(s+h*Math.PI):0;d&&(d.rotation.x+=f*.32),p&&(p.rotation.x-=f*.35,l&&(p.rotation.x-=.65*Math.max(0,Math.sin(n*13))),h===1&&a&&(p.rotation.z+=2+Math.sin(n*10)*.16,p.rotation.x-=.25))}}}}async function Nd(r,e){try{let t=await Wm(r),n=t.clone(!0),i=Xm(n);return e.body.clear(),e.body.position.y=0,e.body.rotation.z=0,e.body.add(n),e.animate=(s,a,l,c,o)=>i.animate(s,a,l,c,o),e.source="Blender sculpt",e.rig=i,!0}catch(t){return typeof window<"u"&&console.warn("Using lightweight character:",r,t.message),!1}}function Dd(r,e,t,n=96,i=28){let s=new li(r.map(([d,p])=>new F(d,p,0)),!0,"centripetal"),a=[],l=[];function c(d,p,f){a.push(d,p,f)}c(e[0],e[1],t);for(let d=1;d<i;d++){let p=d/i*Math.PI,f=Math.sin(p),y=t*Math.cos(p);for(let m=0;m<n;m++){let x=s.getPointAt(m/n);c(e[0]+(x.x-e[0])*f,e[1]+(x.y-e[1])*f,y)}}let o=a.length/3;c(e[0],e[1],-t);for(let d=0;d<n;d++)l.push(0,1+(d+1)%n,1+d);for(let d=0;d<i-2;d++)for(let p=0;p<n;p++){let f=1+d*n+p,y=1+d*n+(p+1)%n,m=f+n,x=y+n;l.push(f,y,m,y,x,m)}let h=1+(i-2)*n;for(let d=0;d<n;d++)l.push(o,h+d,h+(d+1)%n);let u=new nt;return u.setAttribute("position",new Ue(a,3)),u.setIndex(l),u.computeVertexNormals(),u}function Ud(r,e){r.computeBoundingBox();let t=r.boundingBox,n=t.getSize(new F),i=r.attributes.position,s=[];for(let u=0;u<i.count;u++)s.push((i.getX(u)-t.min.x)/n.x,(i.getY(u)-t.min.y)/n.y);r.setAttribute("uv",new Ue(s,2));let a=256,l=new Uint8Array(a*a*4),c=[255,210,77],o=[255,165,59];for(let u=0;u<a;u++)for(let d=0;d<a;d++){let p=e(t.min.x+(d+.5)/a*n.x,t.min.y+(u+.5)/a*n.y),f=(u*a+d)*4;for(let y=0;y<3;y++)l[f+y]=Math.round(c[y]+(o[y]-c[y])*p);l[f+3]=255}let h=new ls(l,a,a);return h.colorSpace=qe,h.magFilter=Bt,h.minFilter=zn,h.generateMipmaps=!0,h.needsUpdate=!0,new Ce(r,new kt({map:h,roughness:.44,clearcoat:.16,clearcoatRoughness:.3}))}function Od(r="koriyo"){let e=r==="trex",t=r==="alkong",n=r==="dalkong",i=e?"#79b68e":t?"#efa4ae":"#ffd24a",s=e?"#bbd6ad":t?"#fff0db":"#fff3cb",a=e?"#397e61":t?"#df718f":"#f69c20",l=new Be,c=new Be,o=new Be,h=new Map;l.name=r,c.name=r+"-body",l.add(c),c.add(o),o.name=r+"-head",o.position.y=e?2.02:1.99;let u=new jt(1,32,24);function d(R,_=!1){let N=R+_;return h.has(N)||h.set(N,new kt({color:R,roughness:_?.21:.51,clearcoat:_?.3:.12,clearcoatRoughness:.4})),h.get(N)}function p(R,_,N,D,J,te,X,k,G){let z=new Ce(u,d(_));return z.position.set(N,D,J),z.scale.set(te,X,k),z.name=G||"",R.add(z),z}function f(R,_,N,D=.02){let J=new li(_.map(X=>new F(...X))),te=new Ce(new Ii(J,40,D,10,!1),d(N));return R.add(te),te}function y(R,_,N,D,J){let te=new Ce(Dd(_,[0,0],D,112,36),d(N));return te.name=J,R.add(te),te}let m=[[0,.79],[.17,.72],[.3,.52],[.58,.45],[.77,.4],[.82,.26],[.75,.07],[.7,-.16],[.66,-.35],[.5,-.5],[.26,-.58],[0,-.6],[-.26,-.58],[-.5,-.5],[-.66,-.35],[-.7,-.16],[-.75,.07],[-.82,.26],[-.77,.4],[-.58,.45],[-.3,.52],[-.17,.72]];if(e)p(o,i,0,.07,-.06,.66,.73,.56,"trex-round-skull"),p(o,i,0,-.26,.4,.57,.31,.34,"trex-wide-snout"),p(o,"#89c098",0,-.39,.43,.49,.17,.3,"trex-lower-jaw");else if(n){p(o,i,0,-.02,0,.72,.63,.55,"dalkong-face");let R=[],_=[],N=28,D=80;for(let k=0;k<=N;k++)for(let G=0;G<=D;G++){let z=G/D*Math.PI*2,K=k/N*Math.PI/2,fe=.04+Math.max(0,Math.sin(z))*.25+.025*Math.cos(z*5);R.push(.77*Math.sin(K)*Math.cos(z),fe+(.78-fe)*Math.cos(K),.59*Math.sin(K)*Math.sin(z))}for(let k=0;k<N;k++)for(let G=0;G<D;G++){let z=k*(D+1)+G,K=z+D+1;_.push(z,K,z+1,K,K+1,z+1)}let J=new nt;J.setAttribute("position",new Ue(R,3)),J.setIndex(_),J.computeVertexNormals();let te=new Ce(J,d("#fff3ce"));te.material.side=It,o.add(te),te.name="dalkong-egg-helmet";let X=[];for(let k=0;k<=80;k++){let G=k/80*Math.PI*2;X.push([.77*Math.cos(G),.04+Math.max(0,Math.sin(G))*.25+.025*Math.cos(G*5),.59*Math.sin(G)])}f(o,X,"#ad8041",.018);for(let[k,G,z]of[[.9,.7,"#9fbe70"],[1.8,1.05,"#f0bc3e"],[2.9,.65,"#a9c77c"],[4.1,1.15,"#ecc13c"],[5.3,.8,"#9db867"],[.2,1.2,"#eeb739"]]){let K=new F(Math.sin(G)*Math.cos(k),Math.cos(G),Math.sin(G)*Math.sin(k));p(o,z,.78*K.x,.04+Math.max(0,Math.sin(k))*.25+(.75-Math.max(0,Math.sin(k))*.25)*K.y,.6*K.z,.12,.145,.012,"egg-shell-spot").quaternion.setFromUnitVectors(new F(0,0,1),K)}p(o,"#f3c245",0,.77,-.03,.1,.14,.1,"egg-crest")}else{let R=y(o,m,i,.56,r+"-star-head");if(!t){let _=(D,J)=>Math.max(Tr.smoothstep(J,.62,.63),1-Tr.smoothstep(Math.pow((Math.abs(D)-.72)/.15,2)+Math.pow((J-.29)/.19,2),.97,1.03)),N=Ud(R.geometry,_);R.material=N.material}}if(!e)for(let R of[-1,1]){let _=p(o,s,R*.62,-.29,.22,.13,.17,.11,"cream-cheek");_.rotation.y=R*.55}let x=[];for(let R of[-1,1]){let _=new Be;if(o.add(_),_.position.set(R*(e?.265:.28),e?.09:-.015,e?.477:.514),_.rotation.y=R*.22,x.push(_),p(_,e?"#497c51":"#aa7543",0,0,0,.176,.202,.043,"eye-outline"),p(_,"#fffdf4",0,0,.025,.16,.186,.039,"eye-white"),p(_,e?"#72934f":"#9b6234",R*-.012,-.012,.055,.122,.153,.029,"iris"),p(_,"#523b29",R*-.012,-.012,.077,.079,.112,.018,"pupil"),p(_,"#ffffff",-.035,.052,.094,.039,.046,.009,"eye-highlight"),p(_,"#ffe5ac",.04,-.064,.095,.016,.019,.007),t&&f(o,[[R*.39,.13,.52],[R*.44,.17,.5],[R*.47,.22,.46]],"#855041",.022),e){let D=p(o,a,R*.27,.32,.46,.22,.063,.073,"trex-brow");D.rotation.z=R*.3}else{let D=p(o,t?"#cb7685":"#bc8039",R*.28,.265,.47,.085,.025,.024);D.rotation.z=-R*.18}let N=p(o,t?"#e67f94":e?"#5a9f76":"#efae6d",R*(e?.48:.43),-.22,e?.51:.46,.085,.052,.018,"blush");N.rotation.y=R*.35}if(e){for(let R of[-1,1]){p(o,"#3f7d5c",R*.2,-.16,.715,.045,.028,.014,"nostril");let _=new Ce(new ds(.055,.14,16),d("#fff2d9"));_.rotation.z=Math.PI,_.position.set(R*.39,-.38,.65),o.add(_)}f(o,[[-.39,-.4,.65],[-.2,-.435,.71],[0,-.44,.74],[.2,-.435,.71],[.39,-.4,.65]],"#4d8062",.013)}else{p(o,s,0,-.34,.5,.25,.19,.105,"muzzle");for(let R of[-1,1])p(o,"#8a5831",R*.05,-.245,.593,.021,.017,.012,"nostril");n?f(o,[[-.12,-.365,.592],[0,-.41,.615],[.12,-.365,.592]],"#88552f",.014):(y(o,[[-.13,.035],[0,.015],[.13,.035],[.09,-.06],[0,-.085],[-.09,-.06]],"#90473a",.014,"happy-mouth").position.set(0,-.345,.607),p(o,"#f79d9c",0,-.415,.617,.075,.029,.008,"tongue"),p(o,"#fff9e9",0,-.335,.618,.09,.022,.009,"smile"))}if(p(c,i,0,1.04,0,e?.43:.35,e?.56:.43,e?.36:.29,"round-torso"),p(c,i,0,1.45,0,.21,.2,.22,"neck"),e&&p(c,s,0,1.06,.307,.31,.42,.065,"trex-belly"),!t&&!e)for(let R of[-1,1])p(c,a,R*.3,1.15,.1,.055,.11,.14,"body-spot");if(t){let R=new Mr([new ge(.27,1.32),new ge(.29,1.22),new ge(.36,1.05),new ge(.49,.83),new ge(.56,.74),new ge(.56,.69),new ge(.5,.67)],64),_=new Ce(R,d("#fff0df"));_.material.side=It,c.add(_),_.name="alkong-bell-dress";let N=[];for(let D=0;D<=64;D++){let J=D/64*Math.PI*2;N.push([Math.cos(J)*.54,.695,Math.sin(J)*.54])}f(c,N,"#bc8a4c",.025);for(let D of[-1,1])f(c,[[D*.25,1.33,.12],[D*.21,1.4,.23],[D*.15,1.31,.29]],"#b79250",.027);for(let[D,J,te,X]of[[.19,.9,.455,.15],[-.26,.77,.44,.1],[-.12,1.13,.325,.065]]){let k=y(c,[[0,-1],[-.9,-.05],[-1,.5],[-.55,.85],[0,.45],[.55,.85],[1,.5],[.9,-.05]],"#e281a0",.08,"dress-heart");k.scale.set(X,X,X),k.position.set(D,J,te)}}let g=new Be;t&&g.scale.setScalar(.6),g.position.set(0,.75,-.2),c.add(g),g.name=r+"-tail";let v=new li([new F(0,0,0),new F(.13,-.08,-.36),new F(.45,-.12,-.7),new F(.77,-.04,-.91),new F(.98,.18,-.98)]),E=new Ii(v,44,1,18,!1),P=E.attributes.position;for(let R=0;R<P.count;R++){let _=Math.floor(R/19)/44,N=v.getPointAt(_),D=(e?.24:t?.12:.18)*(1-_)+.025;P.setXYZ(R,N.x+(P.getX(R)-N.x)*D,N.y+(P.getY(R)-N.y)*D,N.z+(P.getZ(R)-N.z)*D)}E.computeVertexNormals();let M=new Ce(E,d(i));if(g.add(M),p(g,i,.98,.18,-.98,.035,.035,.035),!t&&!e)for(let R of[.52,.76]){let _=v.getPointAt(R);p(g,a,_.x,_.y+.09,_.z,.1,.045,.1,"tail-spot")}if(e){for(let R=0;R<5;R++){let _=p(c,a,0,2.69-R*.33,-.22-R*.066,.09,.13,.13,"back-spine");R===0&&(_.position.z=-.14)}for(let R of[.35,.55,.75,.9]){let _=v.getPointAt(R);p(g,a,_.x,_.y+.1,_.z,.08,.12,.08,"tail-spine")}}let S=[-1,1].map(R=>{let _=new Be;_.position.set(R*(e?.38:.3),1.35,0),c.add(_),p(_,i,R*.08,-.2,.015,.115,e?.23:.27,.13),p(_,i,R*.12,-.39,.06,.14,.14,.13);for(let N=0;N<3;N++)p(_,i,R*(.07+N*.045),-.46,.13,.034,.058,.037);return _.rotation.z=R*(t?.2:.06),_}),C=[-1,1].map(R=>{let _=new Be;if(_.position.set(R*(e?.23:.19),.39,0),c.add(_),p(_,i,0,0,0,e?.17:.125,.3,.15),p(_,i,R*.025,-.23,.1,e?.24:.185,.13,.25),e)for(let N=0;N<3;N++)p(_,s,(N-1)*.11,-.245,.3,.045,.037,.066);return _}),L=new Ce(new wn(.6,40),new pt({color:"#496142",transparent:!0,opacity:.15,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.position.y=.05,l.add(L);function O(R,_,N,D){c.position.y=_?Math.abs(Math.sin(N))*.045:Math.sin(R*2)*.012,c.rotation.z=_?Math.sin(N)*.02:0,o.rotation.z=Math.sin(R*1.3)*.02,o.rotation.y=Math.sin(R*.7)*.025,g.rotation.y=Math.sin(R*2.4)*.12,x.forEach(J=>J.scale.y=R%5>4.8?Math.max(.12,Math.abs(R%5-4.9)*10):1),S.forEach((J,te)=>{J.rotation.x=_?Math.sin(N+te*Math.PI)*.4:0,J.rotation.z=te===1&&D?2+Math.sin(R*12)*.18:(te?1:-1)*(t?.2:.06)}),C.forEach((J,te)=>{J.position.z=_?Math.sin(N+te*Math.PI)*.2:0,J.position.y=.39+(_?Math.max(0,Math.sin(N+te*Math.PI))*.12:0)})}return{root:l,body:c,animate:O}}function zd(r){let e=Od(r);return e.ready=Nd(r,e),e}function Bd({canvas:r,isBlocked:e,onRotate:t,onPan:n=()=>{},isOverview:i=()=>!1,getDistance:s,setDistance:a}){let l=new Map,c=0,o=!1,h=()=>{let[p,f]=[...l.values()];return p&&f?{span:Math.hypot(p.x-f.x,p.y-f.y),x:(p.x+f.x)/2,y:(p.y+f.y)/2}:null};function u(){let p=[...l.keys()];l.clear(),c=0;for(let f of p)try{r.releasePointerCapture?.(f)}catch{}}r.onpointerdown=p=>{e()||p.pointerType==="mouse"&&p.button!==0||(l.size||(o=!1),l.set(p.pointerId,{x:p.clientX,y:p.clientY}),r.setPointerCapture(p.pointerId),c=h()?.span||0,l.size>=2&&(o=!0))},r.onpointermove=p=>{let f=l.get(p.pointerId);if(!f)return;if(e()){u();return}let y=h(),m=p.clientX-f.x,x=p.clientY-f.y;if(f.x=p.clientX,f.y=p.clientY,l.size>=2){let g=h();c>8&&g.span>8&&a(s()*c/g.span),i()&&y&&n(g.x-y.x,g.y-y.y),c=g.span}else i()?(n(m,x),o=!0):t(m,x)};function d(p){l.delete(p.pointerId),c=h()?.span||0}return r.onpointerup=r.onpointercancel=r.onlostpointercapture=d,r.onwheel=p=>{p.preventDefault(),e()||a(s()*Math.exp(Math.max(-200,Math.min(200,p.deltaY))*.0018))},{release:u,get suppressClick(){return o}}}function Fd(r,e,t,{top:n=125,bottom:i=170,limit:s=6,exclude:a=[]}={}){let l=[];for(let c of r){let o=c.w??Math.min(156,Math.max(46,Array.from(c.text).reduce((u,d)=>u+(d.charCodeAt(0)>255?11.8:6.4),16))),h=c.h??24;for(let u of[0,-h-8,-2*(h+8),h+8,2*(h+8)]){let p={x:c.clampX?Math.max(8,Math.min(e-o-8,c.x-o/2)):c.x-o/2,y:c.y+u-h,w:o,h};if(!(p.x<8||p.x+o>e-8||p.y<n||p.y+h>t-i)&&!a.some(f=>p.x<f.x+f.w+6&&p.x+p.w+6>f.x&&p.y<f.y+f.h+6&&p.y+p.h+6>f.y)&&!l.some(f=>p.x<f.x+f.w+6&&p.x+p.w+6>f.x&&p.y<f.y+f.h+5&&p.y+p.h+5>f.y)){l.push({...c,...p});break}}if(l.length>=s)break}return l}var kd={cityhall:{name:"\uC2DC\uCCAD \xB7 \uC6DC \uC6B0\uB4DC",wood:"#b78e63",accent:"#496d68",wall:"#e3e6df",floor:"#dedfd7",fabric:"#647f79",metal:"#536166",rug:"#bdc8bd",light:"#fff0cd"},"ai-center":{name:"AI\uC13C\uD130 \xB7 \uC2A4\uB9C8\uD2B8 \uBE14\uB8E8",wood:"#b5a78b",accent:"#4a819a",wall:"#dfe8eb",floor:"#d4e0e4",fabric:"#52788b",metal:"#435a68",rug:"#a6c4d2",light:"#e3f6ff"},gibae:{name:"\uAE30\uBC30\uB3D9 \xB7 \uADF8\uB9B0 \uB77C\uC6B4\uC9C0",wood:"#c7a16f",accent:"#698052",wall:"#e7e9dc",floor:"#e4dfce",fabric:"#85936c",metal:"#63715d",rug:"#c4d0aa",light:"#fff3d7"},stadium:{name:"\uACBD\uAE30\uD0C0\uC6B4 \xB7 \uC2A4\uD3EC\uCE20 \uC624\uB80C\uC9C0",wood:"#ba926b",accent:"#ae7250",wall:"#e8e4dc",floor:"#e0ded7",fabric:"#727b83",metal:"#53616c",rug:"#d4c3ac",light:"#fff1de"}},jm=r=>kd[r]||kd.gibae;function Gd({buildingId:r,obstacles:e}){let t=jm(r),n=new Map,i=[],s=new Set,a=[],l=[],c=new Et(1,1,1),o=eo(.12,4),h=new jt(1,10,7),u=new Pt(1,1,1,12);[c,o,h,u].forEach(T=>s.add(T));function d(T){let w=document.createElement("canvas");w.width=w.height=128;let H=w.getContext("2d");H.fillStyle=T==="wood"?"#e4c5a2":"#d6d6cf",H.fillRect(0,0,128,128);for(let b=0;b<90;b++){if(H.strokeStyle=T==="wood"?b%3?"#8e68431c":"#fff1d232":"#ffffff22",H.lineWidth=T==="wood"?.6:1,H.beginPath(),T==="wood"){let q=b*1.6;H.moveTo(0,q),H.bezierCurveTo(30,q+Math.sin(b)*2,90,q-1,128,q+1)}else H.moveTo(b*2,0),H.lineTo(b*2,128);H.stroke()}let B=new Vt(w);return B.colorSpace=qe,B.wrapS=B.wrapT=On,i.push(B),B}let p=d("wood"),f=d("fabric");function y(T,w="solid"){let H=T+w;if(!n.has(H)){let B={color:T,roughness:w==="metal"?.38:w==="fabric"?.94:.68,metalness:w==="metal"?.55:0};w==="wood"&&(B.map=p),w==="fabric"&&(B.map=f),w==="glass"&&Object.assign(B,{transparent:!0,opacity:.16,depthWrite:!1,roughness:.18,metalness:.1,side:It}),w==="light"&&Object.assign(B,{emissive:T,emissiveIntensity:.35}),n.set(H,new at(B))}return n.get(H)}function m(T,w,H,B,b,q,V,Y,Q,oe="solid"){let ce=new Ce(w,y(H,oe));return ce.position.set(B,b,q),ce.scale.set(V,Y,Q),ce.castShadow=oe!=="glass"&&oe!=="light",ce.receiveShadow=!0,T.add(ce),ce}let x=(T,w,H,B,b,q,V,Y,Q="solid")=>m(T,Q==="glass"?c:o,w,H,B,b,q,V,Y,Q),g=(T,w,H,B,b,q,V,Y="solid")=>m(T,u,w,H,B,b,q,V,q,Y);function v(T){for(;T&&!Number.isInteger(T.userData.floor);)T=T.parent;return T?.userData.floor??0}function E(T,w,H,B,b,q,V){let Y=new Be;Y.name="prop-"+w,Y.position.set(H,0,B),Y.userData.propKind=w,T.add(Y);let Q=v(T),oe={kind:w,x:H,z:B,w:b,d:q,color:V||t.accent,group:Y,f:Q};return(a[Q]??(a[Q]=[])).push(oe),{g:Y,f:Q,record:oe}}function P(T,w,H,B,b){e[T].push({x:w,z:H,w:B,d:b})}function M(T,w,H,B,b){let{g:q}=E(T,"rug",w,H,B,b,t.rug);x(q,t.rug,0,.09,0,B,.035,b,"fabric");for(let V of[-1,1])x(q,t.accent,V*(B/2-.16),.112,0,.035,.01,b-.3)}function S(T,w,H,B=5,b=2,q=v(T)){let{g:V}=E(T,"desk",w,H,B,b,t.wood);P(q,w,H,B,b),x(V,t.wood,0,1.65,0,B,.18,b,"wood"),x(V,"#f0ede5",0,1.52,0,B-.12,.08,b-.08),x(V,t.metal,0,1.08,b*.32,B-.35,.75,.06,"metal");for(let Y of[-1,1])for(let Q of[-1,1])x(V,t.metal,Y*(B/2-.18),.78,Q*(b/2-.18),.08,1.5,.08,"metal"),g(V,"#29373d",Y*(B/2-.18),.05,Q*(b/2-.18),.08,.08);if(B>=4&&b<3){x(V,"#e2e4df",B/2-.65,.88,0,.9,1.35,b*.65);for(let Y of[.58,1.03])x(V,t.metal,B/2-.65,Y,b*.34,.3,.035,.035,"metal");x(V,"#4c5e60",-B/2+.45,1.76,-b/2+.3,.3,.035,.12)}}function C(T,w,H,B=0){let{g:b,f:q,record:V}=E(T,"chair",w,H,1.25,1.25,t.fabric);b.rotation.y=B,V.yaw=B,P(q,w,H,.9,.9),x(b,t.fabric,0,.94,0,1.1,.22,1,"fabric"),x(b,t.fabric,0,1.63,-.43,1.05,1.2,.17,"fabric"),x(b,t.metal,0,1.61,-.54,.12,1.1,.07,"metal"),g(b,"#b5bfc0",0,.49,0,.065,.75,"metal");for(let Y of[-1,1])x(b,t.metal,Y*.62,1.2,0,.1,.6,.09,"metal"),x(b,"#344650",Y*.62,1.46,.03,.15,.1,.7);for(let Y=0;Y<5;Y++){let Q=Y*Math.PI*2/5,oe=x(b,t.metal,Math.sin(Q)*.26,.17,Math.cos(Q)*.26,.07,.08,.63,"metal");oe.rotation.y=Q;let ce=g(b,"#29393e",Math.sin(Q)*.53,.12,Math.cos(Q)*.53,.1,.12);ce.rotation.z=Math.PI/2}}function L(T,w,H){let{g:B}=E(T,"monitor",w,H,1.7,.8);x(B,"#263640",0,2.38,0,1.75,1.05,.12),x(B,"#79b5c6",0,2.38,.075,1.58,.88,.025,"light"),x(B,"#d5eceb",-.49,2.55,.095,.32,.12,.015);for(let b=0;b<3;b++)x(B,b===1?t.accent:"#c3e0dc",.14,2.58-b*.18,.095,.75,.045,.012);x(B,t.metal,0,1.95,0,.11,.5,.11,"metal"),x(B,t.metal,0,1.78,.06,.72,.05,.43,"metal"),x(B,"#4d6169",0,1.78,.58,1.05,.05,.35);for(let b=0;b<8;b++)x(B,"#bcc8c5",-.42+b*.12,1.812,.58,.055,.012,.2);x(B,"#a4b7b9",.82,1.78,.6,.22,.08,.32)}function O(T,w,H,B=v(T),b=t.accent){let{g:q}=E(T,"shelf",w,H,3.6,1.2,t.wood);P(B,w,H,3.6,1.2),x(q,t.wood,0,1.8,-.51,3.6,3.6,.13,"wood");for(let V of[-1.72,1.72])x(q,t.wood,V,1.8,0,.16,3.6,1.15,"wood");for(let V of[.15,1.25,2.35,3.5])x(q,t.wood,0,V,0,3.6,.14,1.15,"wood");for(let V=0;V<3;V++)for(let Y=0;Y<6;Y++){let Q=-1.4+Y*.49,oe=.65+V*1.1;x(q,[b,"#e3d9c0","#6f8894"][Y%3],Q,oe,.12,.3,.8,.65),x(q,"#f0eee3",Q,oe+.17,.46,.18,.09,.015)}}function R(T,w,H,B=!1){let{g:b,f:q}=E(T,B?"tree":"plant",w,H,B?1.7:1.1,B?1.7:1.1);P(q,w,H,B?1.1:.8,B?1.1:.8),g(b,"#eee9dc",0,.46,0,B?.62:.48,.92),g(b,"#685c47",0,.91,0,B?.54:.4,.03),g(b,"#7c7054",0,B?1.9:1.3,0,.055,B?2.3:1.1);for(let V=0;V<(B?11:7);V++){let Y=V*2.4,Q=B?.65:.38,oe=1.2+V*(B?.18:.12),ce=m(b,h,V%2?"#5f9068":"#83ab77",Math.sin(Y)*Q,oe,Math.cos(Y)*Q,.22,.55,.32);ce.rotation.z=Math.sin(Y)*.65,ce.rotation.y=Y}}function _(T,w,H,B=9){let{g:b}=E(T,"window",w,H,B,.4);x(b,"#c5e2e8",0,2.9,-.1,B,3.4,.08,"light"),x(b,"#b6d6de",0,2.9,.05,B,3.4,.06,"glass");for(let q of[-1,1])x(b,t.metal,q*B/2,2.9,.12,.09,3.55,.13,"metal"),x(b,t.metal,0,2.9+q*1.72,.12,B,.09,.13,"metal");for(let q of[-B/6,B/6])x(b,t.metal,q,2.9,.15,.06,3.4,.1,"metal");x(b,t.wood,0,1.14,.2,B+.3,.15,.55,"wood");for(let q=0;q<5;q++){let V=x(b,"#f2efe4",0,4.45-q*.16,.24,B-.15,.08,.24);V.rotation.x=-.2}for(let q of[-B*.26,B*.25])x(b,"#94b8b0",q,1.8,-.04,B*.14,1.1,.025),x(b,"#bad1c0",q+.5,2.05,-.03,B*.11,1.35,.02)}function N(T,w,H,B){let b=new Be;b.name="glass-partition",b.userData.overviewHide=!0,T.add(b),x(b,"#b8d6db",w,2.95,H,B,3.4,.065,"glass");for(let q of[-1,1])x(b,t.metal,w+q*B/2,2.9,H,.07,3.5,.1,"metal");x(b,t.metal,w,4.66,H,B,.07,.1,"metal"),x(b,"#d6e4df",w,2.2,H+.05,B,.09,.015)}function D(T,w,H,B){let{g:b,f:q,record:V}=E(T,"door",w,H,4.2,.18);b.userData.dynamic=!0,b.userData.roomDoor=B;for(let Q of[-1,1])x(b,t.metal,Q*2.05,2.4,0,.12,4.8,.18,"metal");x(b,t.metal,0,4.8,0,4.25,.15,.2,"metal");let Y=[];for(let Q of[-1,1]){let oe=new Be;oe.position.x=Q*.98,b.add(oe),x(oe,"#a4cdd4",0,2.35,0,1.92,4.6,.07,"glass");for(let ce of[-1,1])x(oe,t.metal,ce*.93,2.35,0,.05,4.6,.09,"metal");x(oe,"#cedfdf",0,2.05,.045,1.9,.12,.015),x(oe,"#4e7279",-Q*.67,2.2,.09,.06,.55,.06,"metal"),Y.push({leaf:oe,sx:Q})}return b.traverse(Q=>{Q.userData.roomDoor=B,Q.castShadow=!1}),l.push({f:q,x:w,z:H,g:b,record:V,leaves:Y,open:0}),b}function J(T,w,H){let{g:B,f:b}=E(T,"sofa",w,H,3.5,1.7,t.fabric);P(b,w,H,3.5,1.7),x(B,t.fabric,0,.72,0,3.5,1.1,1.7,"fabric"),x(B,t.fabric,0,1.4,-.63,3.5,1.15,.38,"fabric");for(let q of[-1.1,0,1.1])x(B,"#c5d1c1",q,1.3,-.32,.95,.65,.22,"fabric");for(let q of[-1.65,1.65])x(B,t.wood,q,1,0,.2,.85,1.8,"wood")}function te(T,w,H,B="printer"){let{g:b,f:q}=E(T,B,w,H,2,1.2);P(q,w,H,2,1.2),x(b,t.wood,0,.65,0,2,1.3,1.2,"wood"),x(b,"#e2e7e4",0,1.65,0,1.7,.7,1),x(b,"#324f5c",0,1.98,0,1.4,.07,.65),x(b,"#dae5df",0,1.42,.6,1.1,.08,.55),x(b,t.accent,.58,1.8,.52,.25,.15,.04,"light")}function X(T,w,H){let{g:B,f:b}=E(T,"podium",w,H,2.4,1.3);P(b,w,H,2.4,1.3),x(B,t.wood,0,1.25,0,2.1,2.5,1.15,"wood"),x(B,t.metal,0,2.55,0,2.5,.15,1.5,"metal"),g(B,"#263c43",.7,2.9,0,.035,.6,"metal"),x(B,t.accent,0,1.7,.6,1.2,.5,.06)}function k(T,w,H,B=!1){let{g:b,f:q}=E(T,B?"display":"server-rack",w,H,1.8,.8);P(q,w,H,1.8,.8),x(b,"#263d48",0,2.2,0,1.8,4,.8);for(let V=0;V<6;V++)x(b,B?"#73b8c5":"#506976",0,.7+V*.55,.43,1.55,.35,.04,B?"light":"metal"),x(b,"#a5d89b",.58,.7+V*.55,.47,.07,.05,.02,"light")}function G(T,w,H){let B=new Be;B.name="ceiling-light",B.userData.ceiling=!0,T.add(B),x(B,t.metal,w,5.55,H,5,.13,.5,"metal"),x(B,t.light,w,5.47,H,4.8,.04,.37,"light");for(let b of[-1,1])x(B,t.metal,w+b*2,5.85,H,.035,.5,.035,"metal")}function z(T,w,H,B=!1){for(let b of l){let q=B||b.f===w&&Math.hypot(T.x-b.x,T.z-b.z)<6.5?1:0;b.open+=(q-b.open)*Math.min(1,H*8),b.record.open=b.open;for(let{leaf:V,sx:Y}of b.leaves)V.position.x=Y*(.98+b.open*2.05)}}function K(T,w){let H=(a[w]||[]).slice().sort((B,b)=>(B.kind==="rug"?-1:0)-(b.kind==="rug"?-1:0));for(let B of H){T.save(),T.translate(B.x,B.z),B.yaw&&T.rotate(B.yaw);let b=B.w,q=B.d;if(B.kind==="plant"||B.kind==="tree"){T.fillStyle="#ede7db",T.beginPath(),T.arc(0,0,b*.45,0,Math.PI*2),T.fill();for(let V=0;V<6;V++)T.fillStyle=V%2?"#68936c":"#8eae77",T.beginPath(),T.ellipse(Math.sin(V*2.4)*b*.26,Math.cos(V*2.4)*b*.26,b*.22,b*.4,V,0,Math.PI*2),T.fill()}else if(B.kind==="door"){T.fillStyle="#8db8c4";let V=(B.open||0)*2.05;for(let Y of[-1,1])T.fillRect(Y*(.98+V)-.96,-.06,1.92,.12)}else{if(T.fillStyle=B.kind==="rug"?t.rug:"#243d4922",T.fillRect(-b/2+.12,-q/2+.18,b,q),T.fillStyle=B.kind==="monitor"?"#355d6b":B.kind==="window"?"#9ec7d6":B.color,T.fillRect(-b/2,-q/2,b,q),T.strokeStyle=B.kind==="rug"?t.accent:"#516c6844",T.lineWidth=.05,T.strokeRect(-b/2,-q/2,b,q),B.kind==="desk"){T.strokeStyle="#e8cfab",T.lineWidth=.025;for(let V=0;V<5;V++)T.beginPath(),T.moveTo(-b/2+.1,-q/2+.2+V*q/6),T.lineTo(b/2-.1,-q/2+.2+V*q/6),T.stroke()}if(B.kind==="shelf")for(let V=0;V<7;V++)T.fillStyle=V%2?t.accent:"#eee6d5",T.fillRect(-1.5+V*.45,-.38,.25,.7);if(B.kind==="sofa"){T.strokeStyle="#dde4d5";for(let V=-1;V<=1;V++)T.strokeRect(V,-.5,.9,1)}if(B.kind==="window"){T.strokeStyle=t.metal;for(let V=-1;V<=1;V++)T.beginPath(),T.moveTo(V*b/3,-.2),T.lineTo(V*b/3,.2),T.stroke()}}T.restore()}}function fe(){s.forEach(T=>T.dispose()),n.forEach(T=>T.dispose()),i.forEach(T=>T.dispose())}return{theme:t,desk:S,chair:C,monitor:L,shelf:O,plant:R,window:_,glassPartition:N,door:D,rug:M,sofa:J,cabinet:te,podium:X,rack:k,ceilingLight:G,animate:z,draw2D:K,props:a,dispose:fe}}function Hd(r){r.updateWorldMatrix(!0,!0);let e=r.matrixWorld.clone().invert(),t=new Map;r.traverse(n=>{if(!n.isMesh||n.material.transparent||n.material.map||n.isInstancedMesh)return;let i=n;for(;i&&i!==r;){if(i.userData.dynamic||i.userData.ceiling||i.userData.overviewHide||i.name==="collectible-document")return;i=i.parent}let s=n.geometry.uuid+n.material.uuid,a=t.get(s)||[];a.push(n),t.set(s,a)});for(let n of t.values()){if(n.length<3)continue;let i=new oi(n[0].geometry,n[0].material,n.length);i.name="interior-static-batch",i.castShadow=!0,i.receiveShadow=!0,n.forEach((s,a)=>{i.setMatrixAt(a,e.clone().multiply(s.matrixWorld)),s.removeFromParent()}),r.add(i)}}var Pr=[{id:"cityhall",key:"birth",name:"\uD654\uC131\uC2DC\uCCAD",short:"\uC2DC\uCCAD",icon:"\u{1F3DB}",color:"#437b72",subtitle:"\uBCF8\uAD00 \xB7 \uBBFC\uC6D0\uB3D9 \xB7 \uC758\uD68C\uB3D9 \xB7 \uBCC4\uAD00",levels:["B1","1F","2F","3F","4F","5F"],entryFloor:2},{id:"ai-center",key:"ai-center",name:"AI\uD601\uC2E0\uC13C\uD130",short:"AI\uC13C\uD130",icon:"\u2733",color:"#497e9d",subtitle:"\uC0AC\uC9C4\uC744 \uBC18\uC601\uD55C 4\uCE35 AI\uD601\uC2E0\uC13C\uD130",levels:["1F","2F","3F","4F"],entryFloor:3},{id:"gibae",key:"gibae",name:"\uAE30\uBC30\uB3D9 \uC8FC\uBBFC\uC13C\uD130",short:"\uAE30\uBC30\uB3D9",icon:"\u{1F33F}",color:"#8a9655",subtitle:"\uC774\uC6C3\uACFC \uC5F0\uACB0\uB418\uB294 \uC0DD\uD65C \uACF5\uAC04",levels:["1F","2F","3F"],entryFloor:0},{id:"stadium",key:"youth",name:"\uD5A5\uB0A8 \uC885\uD569\uACBD\uAE30\uD0C0\uC6B4",short:"\uACBD\uAE30\uD0C0\uC6B4",icon:"\u{1F3DF}",color:"#b18a59",subtitle:"\uD568\uAED8 \uB3C4\uC804\uD558\uB294 \uD65C\uAE30\uCC2C \uACF5\uAC04",levels:["1F","2F","3F"],entryFloor:0}],Dc=[{id:"meeting",name:"\uD68C\uC758\uC2E4",floor:0,side:0,color:"#899b98",icon:"\u25A4",desc:"\u3137\uC790\uD615 \uCC45\uC0C1\uACFC \uD504\uB85C\uC81D\uD130\uAC00 \uC788\uB294 \uD68C\uC758 \uACF5\uAC04",docs:[["\uD68C\uC758 \uC548\uAC74\uC11C","\uB2E4\uC74C \uD68C\uC758\uC5D0\uC11C \uB2E4\uB8F0 \uC8FC\uC81C\uB97C \uBAA8\uC740 \uBB38\uC11C\uC608\uC694.","\uD68C\uC758 \uBAA9\uC801 \uC815\uB9AC|\uB17C\uC758\uD560 \uC548\uAC74 \uD655\uC778|\uCC38\uC11D\uC790 \uC5ED\uD560 \uB098\uB204\uAE30"],["\uD68C\uC758 \uACB0\uACFC \uAE30\uB85D","\uD68C\uC758\uAC00 \uB05D\uB09C \uB4A4 \uACB0\uC815\uD55C \uC77C\uC744 \uC815\uB9AC\uD588\uC5B4\uC694.","\uC8FC\uC694 \uB17C\uC758 \uC694\uC57D|\uACB0\uC815 \uC0AC\uD56D \uAE30\uB85D|\uB2E4\uC74C \uC77C\uC815 \uD655\uC778"]]},{id:"press",name:"\uD64D\uBCF4\uC5B8\uB860\uBC29",floor:0,side:1,color:"#d4a584",icon:"\u25C9",desc:"\uBCF4\uB3C4\uC790\uB8CC\uC640 \uD64D\uBCF4 \uCF58\uD150\uCE20\uB97C \uC900\uBE44\uD558\uB294 \uBC29",docs:[["\uD64D\uBCF4 \uCF58\uD150\uCE20 \uAE30\uD68D\uC548","\uD654\uC131 SIA \uCEF4\uD37C\uB2C8\uB97C \uC18C\uAC1C\uD558\uB294 \uCF58\uD150\uCE20 \uACC4\uD68D\uC774\uC5D0\uC694.","\uB204\uAD6C\uC5D0\uAC8C \uC804\uD560\uC9C0 \uC815\uD558\uAE30|\uD575\uC2EC \uBA54\uC2DC\uC9C0 \uD55C \uC904 \uC4F0\uAE30|\uC0AC\uC9C4\uACFC \uBB38\uAD6C \uAD6C\uC131\uD558\uAE30"],["\uBCF4\uB3C4\uC790\uB8CC \uCD08\uC548","\uC54C\uB9AC\uACE0 \uC2F6\uC740 \uC18C\uC2DD\uC744 \uC77D\uAE30 \uC27D\uAC8C \uC815\uB9AC\uD574\uC694.","\uC81C\uBAA9\uACFC \uCCAB \uBB38\uC7A5 \uB2E4\uB4EC\uAE30|\uC77C\uC2DC\uC640 \uC7A5\uC18C \uD655\uC778|\uC0AC\uC2E4\uACFC \uC758\uACAC \uAD6C\uBD84\uD558\uAE30"]]},{id:"haida",name:"\uD558\uC774\uB2E4\uBC29",floor:1,side:0,color:"#93acbb",icon:"\u2733",desc:"H-AIDA\uC758 \uD611\uB825 \uC544\uC774\uB514\uC5B4\uAC00 \uBAA8\uC774\uB294 \uBC29",docs:[["H-AIDA \uD611\uB825 \uBA54\uBAA8","\uD568\uAED8\uD560 \uC77C\uC744 \uCC3E\uB294 \uAC8C\uC784\uC6A9 \uD611\uB825 \uBA54\uBAA8\uC608\uC694.","\uCC38\uC5EC\uC790\uC758 \uC0DD\uAC01 \uB4E3\uAE30|\uD611\uB825\uD560 \uC8FC\uC81C \uCC3E\uAE30|\uC5ED\uD560\uACFC \uC77C\uC815\uC744 \uC815\uB9AC\uD558\uAE30"],["H-AIDA \uC815\uB840\uD68C\uC758 \uC790\uB8CC","\uC815\uB840\uD68C\uC758 \uC900\uBE44 \uC21C\uC11C\uB97C \uBAA8\uC544\uB450\uC5C8\uC5B4\uC694.","\uC548\uAC74 \uCDE8\uD569|\uC790\uB8CC \uAC80\uD1A0|\uD6C4\uC18D \uACFC\uC81C \uAE30\uB85D"]]},{id:"challenge",name:"AI\uD654\uC131\uCC4C\uB9B0\uC9C0\uBC29",floor:1,side:1,color:"#a8b783",icon:"\u2691",desc:"\uBB38\uC81C\uB97C \uBC1C\uACAC\uD558\uACE0 \uD574\uACB0\uCC45\uC744 \uC2E4\uD5D8\uD558\uB294 \uBC29",docs:[["AI\uD654\uC131\uCC4C\uB9B0\uC9C0 \uC81C\uC548\uC11C","\uC791\uC740 \uBB38\uC81C\uB97C \uD574\uACB0\uD558\uB294 \uC544\uC774\uB514\uC5B4\uB97C \uC81C\uC548\uD574\uC694.","\uC77C\uC0C1\uC758 \uBD88\uD3B8 \uCC3E\uAE30|\uD574\uACB0 \uC544\uC774\uB514\uC5B4 \uB9CC\uB4E4\uAE30|\uC791\uAC8C \uC2E4\uD5D8\uD558\uACE0 \uB3CC\uC544\uBCF4\uAE30"],["\uCC4C\uB9B0\uC9C0 \uBC1C\uD45C \uB178\uD2B8","\uB3C4\uC804\uC758 \uACFC\uC815\uC744 \uC774\uC57C\uAE30\uB85C \uC815\uB9AC\uD588\uC5B4\uC694.","\uBB38\uC81C\uC640 \uBAA9\uD45C \uC124\uBA85|\uC2E4\uD5D8 \uACB0\uACFC \uC18C\uAC1C|\uB2E4\uC74C \uAC1C\uC120\uC810 \uC81C\uC2DC"]]},{id:"council",name:"\uC758\uD68C\uBC29",floor:2,side:0,color:"#ad9cbb",icon:"\u2696",desc:"\uC9C8\uBB38\uACFC \uB2F5\uBCC0, \uBCF4\uACE0 \uC790\uB8CC\uB97C \uC815\uB9AC\uD558\uB294 \uBC29",docs:[["\uC758\uD68C \uC124\uBA85 \uC790\uB8CC","\uC124\uBA85\uC744 \uAC04\uACB0\uD558\uAC8C \uC815\uB9AC\uD558\uB294 \uC5F0\uC2B5 \uBB38\uC11C\uC608\uC694.","\uD575\uC2EC \uB0B4\uC6A9\uC744 \uBA3C\uC800 \uB9D0\uD558\uAE30|\uADFC\uAC70\uC640 \uC218\uCE58 \uD655\uC778|\uC9C8\uBB38\uC5D0 \uB9DE\uCDB0 \uC124\uBA85\uD558\uAE30"],["\uC608\uC0C1 \uC9C8\uC758 \uBA54\uBAA8","\uC5EC\uB7EC \uAD00\uC810\uC758 \uC9C8\uBB38\uC744 \uC0DD\uAC01\uD574 \uBCF4\uB294 \uBA54\uBAA8\uC608\uC694.","\uC608\uC0C1 \uC9C8\uBB38 \uBAA8\uC73C\uAE30|\uD655\uC778\uD560 \uC790\uB8CC \uD45C\uC2DC|\uB2F5\uBCC0\uC758 \uADFC\uAC70 \uC815\uB9AC"]]},{id:"personal",name:"\uAC1C\uC120\uBC29",floor:2,side:1,color:"#c1b08d",icon:"\u2726",desc:"\uC5C5\uBB34\uC758 \uBD88\uD3B8\uC744 \uBC1C\uACAC\uD558\uACE0 \uAC1C\uC120\uC548\uC744 \uC2E4\uD5D8\uD558\uB294 \uBC29",docs:[["\uC5C5\uBB34 \uAC1C\uC120 \uACC4\uD68D\uC11C","\uBC18\uBCF5\uB418\uB294 \uBD88\uD3B8\uC744 \uCC3E\uC544 \uB354 \uB098\uC740 \uBC29\uBC95\uC744 \uC124\uACC4\uD574\uC694.","\uBD88\uD3B8\uD55C \uC5C5\uBB34 \uACFC\uC815 \uAE30\uB85D|\uAC1C\uC120 \uBAA9\uD45C\uC640 \uBC29\uBC95 \uC815\uD558\uAE30|\uC791\uAC8C \uC2DC\uD5D8\uD560 \uC77C\uC815 \uC138\uC6B0\uAE30"],["\uAC1C\uC120 \uACB0\uACFC \uAE30\uB85D","\uBC14\uAFB8\uAE30 \uC804\uACFC \uD6C4\uB97C \uBE44\uAD50\uD558\uBA70 \uB2E4\uC74C \uAC1C\uC120\uC810\uC744 \uCC3E\uC544\uC694.","\uAC1C\uC120 \uC804\uD6C4 \uACB0\uACFC \uBE44\uAD50|\uC0AC\uC6A9\uC790 \uC758\uACAC \uD655\uC778|\uB2E4\uC74C\uC5D0 \uBC14\uAFC0 \uC810 \uC815\uB9AC"]]}],Uc={organization:"https://www.hscity.go.kr/www/intro/ctyhllInfo/orgnztInfo/orgnztInfo01.jsp",floors:"https://www.hscity.go.kr/www/intro/ctyhllInfo/ctyhllGdcc/ctyhllGdcc01.jsp",checked:"2026-12-08"},qm=[["\uACF5\uBCF4\xB7\uAC10\uC0AC\xB7\uC804\uB7B5","#689c9d","\uC18C\uC2DD\uC744 \uC804\uD558\uACE0 \uC2DC\uC815\uC758 \uBC29\uD5A5\uC744 \uC810\uAC80",["\uC5B8\uB860\uB2F4\uB2F9\uAD00","\uD64D\uBCF4\uB2F4\uB2F9\uAD00","\uAC10\uC0AC\uAD00","\uD2B8\uB7A8\uAC74\uC124\uCD94\uC9C4\uB2E8","\uAE30\uBCF8\uC0AC\uD68C\uB2F4\uB2F9\uAD00"]],["\uAE30\uD68D\uC870\uC815\uC2E4","#7696ba","\uACC4\uD68D\uACFC \uC81C\uB3C4, \uC815\uBCF4 \uAE30\uBC18\uC744 \uC815\uBE44",["\uC815\uCC45\uAE30\uD68D\uAD00","\uADE0\uD615\uBC1C\uC804\uACFC","\uC758\uD68C\uBC95\uBB34\uACFC","\uAD70\uACF5\uD56D\uB300\uC751\uACFC","\uC815\uBCF4\uD1B5\uC2E0\uACFC"]],["\uC548\uC804\uAC74\uC124\uC2E4","#c48d69","\uC548\uC804\uD55C \uB3C4\uC2DC\uC640 \uC0DD\uD65C \uAE30\uBC18\uC744 \uC870\uC131",["\uC548\uC804\uC815\uCC45\uACFC","\uC7AC\uB09C\uB300\uC751\uACFC","\uAC74\uC124\uACFC","\uB3C4\uB85C\uACFC"]],["\uC790\uCE58\uD589\uC815\uAD6D","#7fa68c","\uC2DC\uBBFC\uACFC \uD589\uC815\uC744 \uC5F0\uACB0",["\uD589\uC815\uC9C0\uC6D0\uACFC","\uC790\uCE58\uBD84\uAD8C\uACFC","\uC2DC\uBBFC\uD611\uB825\uACFC","\uC778\uC0AC\uACFC","\uBBFC\uC6D0\uC5EC\uAD8C\uACFC","\uD589\uC815\uC885\uD569\uAD00\uCC30\uAD00"]],["\uC7AC\uC815\uAD6D","#b6a16e","\uB3C4\uC2DC \uC0B4\uB9BC\uACFC \uACF5\uACF5\uC7AC\uC0B0\uC744 \uAD00\uB9AC",["\uC608\uC0B0\uC7AC\uC815\uACFC","\uC138\uC815\uACFC","\uC9D5\uC218\uACFC","\uD68C\uACC4\uACFC","\uC7AC\uC0B0\uAD00\uB9AC\uACFC"]],["\uB3CC\uBD04\uBCF5\uC9C0\uAD6D","#ba8caa","\uB3CC\uBD04\uACFC \uC77C\uC0C1 \uC9C0\uC6D0\uC744 \uD568\uAED8 \uC124\uACC4",["\uBCF5\uC9C0\uC815\uCC45\uACFC","\uD1B5\uD569\uB3CC\uBD04\uACFC","\uC7A5\uC560\uC778\uBCF5\uC9C0\uACFC","\uC911\uC7A5\uB144\uB178\uC778\uACFC","\uC704\uC0DD\uC815\uCC45\uACFC"]],["\uC131\uD3C9\uB4F1\uAC00\uC871\uAD6D","#bca1c0","\uAC00\uC871\uACFC \uC138\uB300\uC758 \uC131\uC7A5\uC744 \uC9C0\uC6D0",["\uC800\uCD9C\uC0DD\uB300\uC751\uACFC","\uC601\uC720\uC544\uBCF4\uC721\uACFC","\uC544\uB3D9\uCE5C\uD654\uACFC","\uCCAD\uB144\uCCAD\uC18C\uB144\uACFC","\uC774\uC8FC\uBBFC\uC9C0\uC6D0\uACFC"]],["\uB18D\uC815\uD574\uC591\uAD6D","#9baa71","\uB18D\uC5C5\uACFC \uBC14\uB2E4, \uC0DD\uBA85 \uC790\uC6D0\uC744 \uC5F0\uACB0",["\uB18D\uC5C5\uC815\uCC45\uACFC","\uB18D\uC2DD\uD488\uC720\uD1B5\uACFC","\uCD95\uC0B0\uC815\uCC45\uACFC","\uB3D9\uBB3C\uBCF4\uD638\uACFC","\uD574\uC591\uC218\uC0B0\uACFC"]],["\uAD50\uD1B5\uAD6D","#719eb8","\uD3B8\uB9AC\uD55C \uC774\uB3D9\uC744 \uC124\uACC4",["\uCCA0\uB3C4\uC804\uB7B5\uACFC","\uC8FC\uCC28\uBB3C\uB958\uACFC","\uCC28\uB7C9\uB4F1\uB85D\uACFC"]],["\uB3C4\uC2DC\uC815\uCC45\uC2E4","#8d9daa","\uB3C4\uC2DC \uACF5\uAC04\uC758 \uBBF8\uB798\uB97C \uACC4\uD68D",["\uB3C4\uC2DC\uC815\uCC45\uACFC","\uB3C4\uC2DC\uACC4\uD68D\uC0C1\uC784\uAE30\uD68D\uB2E8","\uB3C4\uC2DC\uAC1C\uBC1C\uACFC","\uC2E0\uB3C4\uC2DC\uC870\uC131\uACFC","\uD1A0\uC9C0\uC815\uBCF4\uACFC"]],["\uAE30\uC5C5\uD22C\uC790\uC2E4","#bd996f","\uAE30\uC5C5\uACFC \uC9C0\uC5ED\uACBD\uC81C\uC758 \uC131\uC7A5\uC744 \uC9C0\uC6D0",["\uAE30\uC5C5\uC9C0\uC6D0\uACFC","\uD22C\uC790\uC720\uCE58\uACFC","\uC9C0\uC5ED\uACBD\uC81C\uACFC","\uB178\uC0AC\uD611\uB825\uACFC"]],["\uBB38\uD654\uAD00\uAD11\uAD6D","#c19382","\uBB38\uD654\uC640 \uC5ED\uC0AC\uB97C \uBC1C\uACAC",["\uBB38\uD654\uC608\uC220\uACFC","\uBB38\uD654\uC720\uC0B0\uACFC","\uB3C5\uB9BD\uAE30\uB150\uAD00","\uAD00\uAD11\uC9C4\uD765\uACFC"]],["\uAD50\uC721\uCCB4\uC721\uAD6D","#82abac","\uBC30\uC6C0\uACFC \uAC74\uAC15\uD55C \uB3C4\uC804\uC744 \uC9C0\uC6D0",["\uAD50\uC721\uC9C0\uC6D0\uACFC","\uD3C9\uC0DD\uD559\uC2B5\uACFC","\uB3C4\uC11C\uAD00\uC815\uCC45\uACFC","\uCCB4\uC721\uC9C4\uD765\uACFC","\uC804\uAD6D\uCCB4\uC804\uCD94\uC9C4\uB2E8"]],["\uC8FC\uD0DD\uAD6D","#aa9b85","\uC0B4\uAE30 \uC88B\uC740 \uC8FC\uAC70 \uD658\uACBD\uC744 \uC870\uC131",["\uC8FC\uD0DD\uC815\uCC45\uACFC","\uACF5\uB3D9\uC8FC\uD0DD\uACFC","\uAC74\uCD95\uACFC","\uACF5\uACF5\uAC74\uCD95\uACFC"]],["\uAE30\uD6C4\uC5D0\uB108\uC9C0\uD658\uACBD\uAD6D","#83a98a","\uC9C0\uC18D \uAC00\uB2A5\uD55C \uB3C4\uC2DC \uD658\uACBD\uC744 \uC124\uACC4",["\uAE30\uD6C4\uD658\uACBD\uC815\uCC45\uACFC","\uC2E0\uC7AC\uC0DD\uC5D0\uB108\uC9C0\uACFC","\uBB3C\uD658\uACBD\uC0DD\uD0DC\uACFC","\uC790\uC6D0\uC21C\uD658\uACFC","\uD658\uACBD\uC9C0\uB3C4\uACFC"]]],Ym={0:["\uB3C4\uC2DC\uAC1C\uBC1C\uACFC","\uC2E0\uB3C4\uC2DC\uC870\uC131\uACFC"],1:["\uAC10\uC0AC\uAD00","\uC9D5\uC218\uACFC","\uC138\uC815\uACFC","\uB3C4\uC2DC\uACC4\uD68D\uC0C1\uC784\uAE30\uD68D\uB2E8","\uC7A5\uC560\uC778\uBCF5\uC9C0\uACFC","\uC911\uC7A5\uB144\uB178\uC778\uACFC","\uC704\uC0DD\uC815\uCC45\uACFC","\uACF5\uB3D9\uC8FC\uD0DD\uACFC","\uC774\uC8FC\uBBFC\uC9C0\uC6D0\uACFC","\uD1A0\uC9C0\uC815\uBCF4\uACFC","\uBBFC\uC6D0\uC5EC\uAD8C\uACFC"],2:["\uC815\uCC45\uAE30\uD68D\uAD00","\uD589\uC815\uC9C0\uC6D0\uACFC","\uB3C4\uB85C\uACFC","\uAC74\uC124\uACFC","\uD658\uACBD\uC9C0\uB3C4\uACFC","\uC7AC\uC0B0\uAD00\uB9AC\uACFC"],3:["\uC815\uBCF4\uD1B5\uC2E0\uACFC","\uD589\uC815\uC885\uD569\uAD00\uCC30\uAD00","\uCCAD\uB144\uCCAD\uC18C\uB144\uACFC","\uC800\uCD9C\uC0DD\uB300\uC751\uACFC","\uD64D\uBCF4\uB2F4\uB2F9\uAD00","\uC5B8\uB860\uB2F4\uB2F9\uAD00","\uD1B5\uD569\uB3CC\uBD04\uACFC","\uC8FC\uCC28\uBB3C\uB958\uACFC","\uADE0\uD615\uBC1C\uC804\uACFC","\uC758\uD68C\uBC95\uBB34\uACFC","\uC544\uB3D9\uCE5C\uD654\uACFC","\uC601\uC720\uC544\uBCF4\uC721\uACFC","\uAD70\uACF5\uD56D\uB300\uC751\uACFC","\uC2DC\uBBFC\uD611\uB825\uACFC"],4:["\uAE30\uD6C4\uD658\uACBD\uC815\uCC45\uACFC","\uC790\uCE58\uBD84\uAD8C\uACFC","\uC790\uC6D0\uC21C\uD658\uACFC","\uAC74\uCD95\uACFC","\uAE30\uBCF8\uC0AC\uD68C\uB2F4\uB2F9\uAD00","\uC778\uC0AC\uACFC","\uC8FC\uD0DD\uC815\uCC45\uACFC","\uD68C\uACC4\uACFC","\uC608\uC0B0\uC7AC\uC815\uACFC"],5:["\uC548\uC804\uC815\uCC45\uACFC","\uBCF5\uC9C0\uC815\uCC45\uACFC","\uC7AC\uB09C\uB300\uC751\uACFC","\uB3C4\uC2DC\uC815\uCC45\uACFC"]},Zm=["\uC758\uD68C\uBC95\uBB34\uACFC","\uC544\uB3D9\uCE5C\uD654\uACFC","\uC601\uC720\uC544\uBCF4\uC721\uACFC","\uAD70\uACF5\uD56D\uB300\uC751\uACFC","\uC2DC\uBBFC\uD611\uB825\uACFC","\uB3C4\uB85C\uACFC","\uAC74\uC124\uACFC","\uD658\uACBD\uC9C0\uB3C4\uACFC","\uC7AC\uC0B0\uAD00\uB9AC\uACFC"],Km=["\uACF5\uB3D9\uC8FC\uD0DD\uACFC","\uC774\uC8FC\uBBFC\uC9C0\uC6D0\uACFC","\uD1A0\uC9C0\uC815\uBCF4\uACFC","\uBBFC\uC6D0\uC5EC\uAD8C\uACFC"];function jn(r,e,t,n,i,s,a="\uAC8C\uC784\uC6A9 \uAD50\uB958 \uACF5\uAC04"){return{id:r,name:e,floor:t,group:n,color:i,icon:"\u25A3",location:a,desc:n+" \xB7 "+s+"\uD558\uB294 \uD0D0\uD5D8\uBC29",docs:[[e+" \uC5C5\uBB34 \uB178\uD2B8",s+"\uD558\uB294 \uACFC\uC815\uC758 \uD575\uC2EC\uC744 \uCC3E\uB294 \uAC8C\uC784\uC6A9 \uBB38\uC11C\uC608\uC694.","\uC2DC\uBBFC\uC758 \uBD88\uD3B8\uACFC \uC694\uAD6C \uC815\uB9AC|\uD655\uC778\uD560 \uC790\uB8CC\uC640 \uD611\uB825 \uACFC\uC81C \uCC3E\uAE30|\uC2E4\uD589\uD560 \uC791\uC740 \uACFC\uC81C \uC81C\uC548"],[e+" \uD611\uC5C5 \uAE30\uB85D","\uBD80\uC11C \uC0AC\uC774\uC758 \uD611\uB825\uC744 \uC815\uB9AC\uD558\uB294 \uAC8C\uC784\uC6A9 \uAE30\uB85D\uC774\uC5D0\uC694.","\uD568\uAED8 \uD574\uACB0\uD560 \uBB38\uC81C \uC815\uB9AC|\uC5ED\uD560\uACFC \uC9C4\uD589 \uC77C\uC815 \uD655\uC778|\uACB0\uACFC\uC640 \uB2E4\uC74C \uAC1C\uC120\uC810 \uAE30\uB85D"]]}}var Vd=qm.flatMap(([r,e,t,n],i)=>n.map((s,a)=>{let l=Object.entries(Ym).find(([,o])=>o.includes(s)),c=l?Number(l[0]):1+i%5;return jn("dept-"+s,s,c,r,e,t,l?Zm.includes(s)?"\uBCC4\uAD00":Km.includes(s)?"\uBBFC\uC6D0\uB3D9":"\uBCF8\uAD00":"\uC678\uBD80 \uBD80\uC11C \xB7 \uAC8C\uC784\uC6A9 \uAD50\uB958 \uACF5\uAC04")})),Jm=Dc.map(r=>({...r,floor:{meeting:2,press:3,haida:3,challenge:4,council:2,personal:4}[r.id],group:"SIA \uC5C5\uBB34\uBC29",location:"\uAC8C\uC784\uC6A9 \uC5C5\uBB34 \uACF5\uAC04"})),$m=Dc.map(r=>({...r,floor:{meeting:3,press:0,haida:2,challenge:3,council:1,personal:2}[r.id],group:"SIA \uC5C5\uBB34\uBC29",location:"\uAC8C\uC784\uC6A9 \uC5C5\uBB34 \uACF5\uAC04"})),Qm=[jn("server","\uC11C\uBC84\uC2E4",0,"\uAE30\uBC18\uC2DC\uC124","#7995a6","\uB3C4\uC2DC \uB370\uC774\uD130\uB97C \uC548\uC804\uD558\uAC8C \uC5F0\uACB0","\uACF5\uC2DD \uC548\uB0B4 1\uCE35 \xB7 \uAC00\uC0C1 \uCCB4\uD5D8"),jn("control","\uAD00\uC81C\uC13C\uD130",1,"\uB3C4\uC2DC\uAD00\uC81C","#6b9da1","\uB3C4\uC2DC \uC0C1\uD669\uC744 \uC0B4\uD53C\uACE0 \uB300\uC751","\uACF5\uC2DD \uC548\uB0B4 2\uCE35 \xB7 \uAC00\uC0C1 \uCCB4\uD5D8"),jn("ai-strategy","AI\uC2A4\uB9C8\uD2B8\uC804\uB7B5\uC2E4",2,"AI \uC804\uB7B5","#7b9fae","AI\uB85C \uB3C4\uC2DC \uBB38\uC81C\uB97C \uD574\uACB0","\uACF5\uC2DD \uC548\uB0B4 3\uCE35"),jn("ai-hub","AI\uD5C8\uBE0C",2,"AI \uD611\uB825","#9eacc1","\uC544\uC774\uB514\uC5B4\uC640 \uD611\uB825 \uACFC\uC81C\uB97C \uACF5\uC720","3\uCE35 \xB7 \uAC8C\uC784\uC6A9 \uBC30\uCE58"),jn("mobility","\uB300\uC911\uAD50\uD1B5\uACFC",3,"\uAD50\uD1B5\uAD6D","#7eacc0","\uD3B8\uB9AC\uD55C \uB300\uC911\uAD50\uD1B5\uC744 \uC124\uACC4","\uACF5\uC2DD \uC548\uB0B4 4\uCE35"),jn("industry","\uCCA8\uB2E8\uC0B0\uC5C5\uACFC",3,"\uAE30\uC5C5\uD22C\uC790\uC2E4","#ad9cc0","\uBBF8\uB798 \uC0B0\uC5C5\uACFC \uD601\uC2E0\uC744 \uC9C0\uC6D0","\uACF5\uC2DD \uC548\uB0B4 4\uCE35"),jn("transport","\uAD50\uD1B5\uC815\uCC45\uACFC",3,"\uAD50\uD1B5\uAD6D","#7dabb9","\uC774\uB3D9 \uC815\uCC45\uACFC \uAD50\uD1B5 \uCCB4\uACC4\uB97C \uC124\uACC4","\uACF5\uC2DD \uC548\uB0B4 4\uCE35"),jn("ai-lab","AI\uB7A9",3,"AI \uAD50\uC721","#99b57f","\uC2E4\uC2B5\uC73C\uB85C AI \uD65C\uC6A9 \uBC29\uBC95\uC744 \uD559\uC2B5","4\uCE35 \xB7 \uAC8C\uC784\uC6A9 \uBC30\uCE58")];function eg(r){let e={};return r.map(t=>{let n=e[t.floor]||0;return e[t.floor]=n+1,{...t,zone:Math.floor(n/2),side:n%2}})}var Wd=Object.fromEntries(Pr.map(r=>[r.id,eg(r.id==="cityhall"?[...Jm,...Vd]:r.id==="ai-center"?[...$m,...Qm]:Dc.map(e=>({...e,group:"SIA \uC5C5\uBB34\uBC29",location:"\uAC8C\uC784\uC6A9 \uC5C5\uBB34 \uACF5\uAC04"})))]));var xn=r=>Wd[r]||[],io=r=>Pr.find(e=>e.id===r),ln=(r,e)=>io(r)?.levels[e]||"",Fi=(r,e)=>[...new Set(xn(r).filter(t=>t.floor===e).map(t=>t.zone))],ro=(r,e,t)=>xn(r).filter(n=>n.floor===e&&n.zone===t),Oc="hwaseong:sia-company:v1";function zc(r,e,t){return`${r}:${e}:${t}`}var en=Pr.flatMap(r=>xn(r.id).flatMap(e=>e.docs.map((t,n)=>({id:zc(r.id,e.id,n),title:t[0],intro:t[1],steps:t[2].split("|"),building:r.id,buildingName:r.name,room:e.id,roomName:e.name,floor:e.floor,zone:e.zone,icon:e.icon,index:n})))),Xd=Object.values(Wd).reduce((r,e)=>r+e.length,0),g1=Vd.length+4;function jd(r){try{let e=JSON.parse(r.getItem(Oc)||"{}"),t=io(e.building);return{found:[...new Set((Array.isArray(e.found)?e.found:[]).filter(n=>en.some(i=>i.id===n)))],building:t?.id||null,floor:t&&Number.isInteger(e.floor)&&e.floor>=0&&e.floor<t.levels.length?e.floor:0,zone:Number.isInteger(e.zone)&&e.zone>=0?e.zone:0}}catch{return{found:[],building:null,floor:0,zone:0}}}function qd(r,e){return!en.some(t=>t.id===e)||r.found.includes(e)?!1:(r.found.push(e),!0)}function Yd(r,e,t,n="gibae",i=0){return e>7?null:ro(n,t,i).find(s=>s.side===(r<0?0:1))||null}function Bc(r,e,t,n=.42){return r<-23.4||r>23.4||e<-12.4||e>14?!1:!t.some(i=>Math.abs(r-i.x)<i.w/2+n&&Math.abs(e-i.z)<i.d/2+n)}function Fc(r,e,t){let a=(E,P)=>[Math.max(0,Math.min(96,Math.round((E+24)/.5))),Math.max(0,Math.min(54,Math.round((P+13)/.5)))],l=(E,P)=>({x:E*.5-24,z:P*.5-13}),c=(E,P)=>P*97+E,[o,h]=a(r.x,r.z),[u,d]=a(e.x,e.z),p=[{x:o,z:h,g:0,f:0}],f=new Map([[c(o,h),0]]),y=new Map,m=null;for(;p.length;){let E=0;for(let M=1;M<p.length;M++)p[M].f<p[E].f&&(E=M);let P=p.splice(E,1)[0];if(P.x===u&&P.z===d){m=P;break}for(let[M,S]of[[1,0],[-1,0],[0,1],[0,-1]]){let C=P.x+M,L=P.z+S;if(C<0||C>=97||L<0||L>=55)continue;let O=l(C,L);if(!Bc(O.x,O.z,t))continue;let R=c(C,L),_=P.g+1;_>=(f.get(R)??1/0)||(f.set(R,_),y.set(R,c(P.x,P.z)),p.push({x:C,z:L,g:_,f:_+Math.abs(C-u)+Math.abs(L-d)}))}}if(!m)return[];let x=[],g=c(u,d),v=c(o,h);for(;g!==v;)if(x.push(l(g%97,Math.floor(g/97))),g=y.get(g),g===void 0)return[];return x.reverse()}var Cs=14;function kc(r,e="gibae",t={}){let n=io(e),i=n.levels.length,s=xn(e).filter(X=>X.zone===(t[X.floor]??0)),a=new Be;a.name="sia-dollhouse",r.add(a);let l=[],c=Array.from({length:i},()=>[]),o=[],h=[],u=new Map,d=[],p=[],f=new Et(1,1,1),y=new Pt(1,1,1,12),m=e,x=X=>(u.has(X)||u.set(X,new at({color:X,roughness:.75})),u.get(X));function g(X,k,G,z,K,fe,T,w,H=!1,B=0){let b=new Ce(f,x(k));return b.position.set(G,z,K),b.scale.set(fe,T,w),X.add(b),H&&c[B].push({x:G,z:K,w:fe,d:w}),b}function v(X,k,G,z,K,fe,T){let w=new Ce(y,x(k));return w.position.set(G,z,K),w.scale.set(fe,T,fe),X.add(w),w}function E(X,k,G,z,K,fe=8,T=1.2,w="#325b5b"){let H=document.createElement("canvas");H.width=1024,H.height=192;let B=H.getContext("2d");B.fillStyle="#173e43",B.fillRect(0,0,1024,192),B.fillStyle="#ffffff",B.textAlign="center",B.textBaseline="middle",B.font='800 88px "Malgun Gothic",sans-serif',B.fillText(k,512,96,970);let b=new Vt(H);b.colorSpace=qe,p.push(b);let q=new Ft(fe,T);d.push(q);let V=new Ce(q,new pt({map:b,side:It,toneMapped:!1}));return V.position.set(G,z,K),X.add(V),V}let P=Gd({buildingId:e,obstacles:c}),M=P.theme,{desk:S,chair:C,monitor:L,shelf:O,plant:R}=P;a.userData.interiorTheme=M.name;function _(X,k,G,z,K,fe,T){let w=new Be;w.name="collectible-document",w.position.set(z,fe,K),w.userData.document={room:k.id,index:G},X.add(w),g(w,k.color,0,0,0,1,.13,.75),g(w,"#fffdf1",0,.09,.03,.86,.025,.6);for(let B=0;B<3;B++)g(w,"#a6b4b0",-.04,.108,-.16+B*.14,.58,.008,.022);let H=new Ce(new qt(.72,.025,6,28),new pt({color:"#ffdc80",transparent:!0,opacity:.7}));H.rotation.x=-Math.PI/2,H.position.y=.15,w.add(H),o.push({room:k.id,floor:k.floor,zone:k.zone,index:G,mesh:w,x:z,z:K,approach:T,y:fe})}for(let X=0;X<i;X++){let k=new Be;k.position.y=X*Cs,k.name="floor-"+X,k.userData.floor=X,a.add(k),l.push(k),g(k,"#c4c8c4",0,-.22,1,49,.45,28),g(k,M.floor,0,.02,1,48,.06,27);for(let G=-24;G<=24;G+=3)g(k,"#d5dad4",G,.055,1,.022,.015,27);for(let G=-12;G<=14;G+=3)g(k,"#d5dad4",0,.055,G,48,.015,.022);g(k,M.wall,0,.55,-13,48,1.1,.22,!0,X),g(k,M.wall,0,4.98,-13,48,.4,.25);for(let G of[-24,-12,0,12,24])g(k,M.wall,G,2.8,-13,.3,4.6,.35);g(k,"#d6dfd7",-24,2.55,1,.22,5.1,28,!0,X),g(k,"#d6dfd7",24,2.55,1,.22,5.1,28,!0,X),g(k,"#e4e7df",0,2.55,-3,.25,5.1,20,!0,X),g(k,M.rug,0,.07,10.5,48,.035,6),g(k,M.accent,0,.08,13,48,.02,.12);for(let G of[-18,-6,6,18])P.plant(k,G,13.1,!0);for(let G of s.filter(z=>z.floor===X)){let z=G.side?12:-12;for(let K of[-1,1])g(k,G.color,z+K*7,.6,7,10,1.2,.18,!0,X);for(let K of[-1,1])P.glassPartition(k,z+K*7,7,9.8);P.door(k,z,7,G.id),E(k,G.name,z,5.9,7.2,13,2.2,M.accent);for(let K of[-1,1])P.window(k,z+K*6,-12.85,10.5);if(P.rug(k,z,-3.2,19,15.5),h.push({room:G.id,floor:X,zone:G.zone,x:z,z:7.7,target:{x:z,z:3.5}}),P.ceilingLight(k,z-5,-3),P.ceilingLight(k,z+5,-3),g(k,M.wood,z,5.1,-12.7,23,.2,.35),g(k,M.accent,z,5.15,7,23,.12,.2),G.id==="meeting"){S(k,z-5,-4,2,10,X),S(k,z+5,-4,2,10,X),S(k,z,-9,12,2,X);for(let fe of[-7,-4,-1])C(k,z-7,fe,-Math.PI/2),C(k,z+7,fe,Math.PI/2);for(let fe of[z-3,z,z+3])C(k,fe,-11,0);g(k,"#3a5359",z+9,2.8,-8,4.7,3.2,.16),g(k,"#eff5ed",z+9,2.8,-7.9,4.4,2.9,.02),E(k,"SIA \xB7 \uD68C\uC758",z+9,3,-7.85,3.8,.8),g(k,"#d4dada",z,5.25,-1,1.3,.4,1),v(k,"#657c7b",z,5.7,-1,.04,.7),g(k,"#6fa4a3",z,5.22,-.47,.35,.2,.04);let K=g(k,"#bdcfca",z-10,2.1,-8,.1,4,6);K.material=new at({color:"#b8d7d4",transparent:!0,opacity:.28});for(let fe of[-10,-7,-5])g(k,"#839a94",z-9.9,1.8,fe,.05,.12,1.8);O(k,z-9.6,2,X,G.color),R(k,z+9.8,3.7,!0),P.cabinet(k,z+9.4,-3),_(k,G,0,z-5,-3,1.8,{x:z-3.4,z:-3}),_(k,G,1,z-9.6,2.8,1.5,{x:z-9.5,z:4.5})}else{S(k,z-3,-3,5,2,X),C(k,z-3,-5.1,0),L(k,z-3,-3.25),S(k,z+5,-6,4.2,2,X),C(k,z+5,-8,0),L(k,z+5,-6.2),O(k,z-9.5,-9,X,G.color),O(k,z+9.5,2,X,G.color),R(k,z-9,3),g(k,"#f8faf3",z+3,3.25,-12.8,8,2.2,.12),E(k,G.id==="haida"?"H-AIDA":G.id==="challenge"?"AI \xB7 CHALLENGE":G.id==="council"?"SIA \xB7 COUNCIL":G.id==="press"?"SIA \xB7 PRESS":G.id==="personal"?"SIA \xB7 IMPROVEMENT":G.name,z+3,3.5,-12.7,7.5,.85);for(let K=0;K<5;K++)g(k,G.color,z+.3+K*1.2,2.8,-12.6,.8,.13,.04);if(G.id==="server"||G.id==="control")for(let K=0;K<3;K++)P.rack(k,z-8+K*2.4,-10,G.id==="control");if((G.group==="\uC7AC\uC815\uAD6D"||G.group==="\uC790\uCE58\uD589\uC815\uAD6D")&&(g(k,G.color,z+4,1.1,-10,8,2.2,1.2,!0,X),E(k,"\uC548\uB0B4 \xB7 "+G.name,z+4,1.8,-9.35,6,.7)),(G.id==="personal"||G.id==="haida")&&P.sofa(k,z-7,0),G.id==="council"&&P.podium(k,z+1,-10),["server","control"].includes(G.id)||P.cabinet(k,z+9.5,-10),G.id==="press"&&(g(k,"#263d49",z-8,2.2,-10,2.5,1.7,.15),E(k,"NEWS",z-8,2.2,-9.9,2,.6)),G.id==="challenge")for(let K=0;K<3;K++)g(k,["#e4b16d","#89b4a0","#b0a5cc"][K],z+7+K*.7,1.9,-6,.4,.4,.4);_(k,G,0,z-3,-2.7,1.8,{x:z-3,z:-.9}),_(k,G,1,z+9.5,2.8,1.5,{x:z+9.5,z:4.5})}}g(k,"#829994",0,.09,11,3.7,.12,3.2),E(k,"\u2195  "+ln(e,X),0,1.5,12.3,3,1);for(let G of[-1.8,1.8])g(k,"#b3c5ba",G,1.2,11,.12,2.4,3.2);if(E(k,n.short+" \xB7 "+ln(e,X),0,6.5,-13,15,1.2,"#315e58"),Fi(e,X).length>1)for(let G of[-1,1]){let z=g(k,"#639990",G*21.8,.12,11.2,2.1,.12,3.2);z.userData.zoneStep=G,E(k,G<0?"\uC774\uC804 \uAD6C\uC5ED":"\uB2E4\uC74C \uAD6C\uC5ED",G*20.8,2.2,12.3,4.6,.8)}}l.forEach(Hd);function N(X,k=!1){l.forEach((G,z)=>{G.visible=k||z===X,G.position.y=k?z*Cs:0,G.traverse(K=>{(K.userData.ceiling||K.userData.overviewHide)&&(K.visible=!k)})}),a.position.set(0,0,0)}function D(X,k=[]){m=X;for(let G of o)G.id=zc(X,G.room,G.index),G.mesh.visible=!k.includes(G.id),G.mesh.userData.documentId=G.id,G.mesh.traverse(z=>z.userData.documentId=G.id)}function J(X,k={x:0,z:11},G=0,z=.016,K=!1){P.animate(k,G,z,K);for(let fe of o)fe.mesh.visible&&(fe.mesh.children.at(-1).rotation.z=X*.7,fe.mesh.children.at(-1).material.opacity=.45+Math.sin(X*2)*.18)}function te(){let X=new Set,k=new Set,G=new Set;a.traverse(z=>{if(z.isInstancedMesh&&z.dispose(),z.geometry&&X.add(z.geometry),z.material)for(let K of Array.isArray(z.material)?z.material:[z.material])k.add(K),K.map&&G.add(K.map)}),X.forEach(z=>z.dispose()),k.forEach(z=>z.dispose()),G.forEach(z=>z.dispose()),P.dispose(),a.removeFromParent()}return{theme:M,drawFloor2D:P.draw2D,root:a,floors:l,obstacles:c,targets:o,roomDoors:h,setFloor:N,setBuilding:D,animate:J,dispose:te,allowed:(X,k,G)=>Bc(X,k,c[G]),spawn:{x:-12,z:3.5}}}var xe=r=>document.getElementById(r),Ls=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);document.body.classList.add("welcome");xe("reload").onclick=()=>location.reload();try{tg()}catch(r){xe("welcome").hidden=!0,xe("error").hidden=!1,xe("error-text").textContent=r.message,console.error(r)}function tg(){let r;try{r=localStorage}catch{r={getItem:()=>null,setItem:()=>{throw Error("Storage unavailable")}}}let e=jd(r),t=new vr,n=new vr,i=new vt(47,1,.1,1800);t.name="hwaseong-outdoors",n.name="sia-interior",t.background=new Oe("#c5e2df"),t.fog=new Aa("#d3e5d9",.0011/At),n.background=new Oe("#dbe4d7");let s;try{s=new xr({canvas:xe("world"),antialias:!0,powerPreference:"low-power"}),s.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),s.outputColorSpace=qe,s.toneMapping=Wl,s.toneMappingExposure=1.12,s.shadowMap.enabled=!0,s.shadowMap.type=Vl,s.shadowMap.autoUpdate=!1}catch(A){s=null,console.warn("2D fallback:",A.message)}function a(A,ee){A.add(new vs(ee?"#fffdf2":"#fff5db","#a0b298",ee?2.1:2));let $=new Ni("#fff5dc",ee?1.9:2);$.position.set(-40,80,60),ee||$.position.multiplyScalar(At),$.castShadow=!!s,$.shadow.mapSize.set(1024,1024),Object.assign($.shadow.camera,{left:ee?-35:-140*At,right:ee?35:140*At,top:ee?35:130*At,bottom:ee?-35:-130*At,near:1,far:300*At}),A.add($)}a(t,!1),a(n,!0);let l=Ed(t,r),c=zd("koriyo"),o=kc(n),h={};c.root.scale.setScalar(.65),t.add(c.root);let u=c.root.position,d=Pr.map(A=>{let ee=l.doors.find($=>$.key===A.key);if(!ee)throw Error("\uAC74\uBB3C \uC785\uAD6C \uB204\uB77D: "+A.name);return{...A,point:ee}}),p=l.safeSpawn({x:d[0].point.x+3,z:d[0].point.z+3});u.set(p.x,0,p.z);let f=null,y=0,m=0,x=!1,g=!1,v=!1,E=!1,P=!1,M=31,S=.12,C=.95,L=0,O=0,R=0,_=0,N=0,D=!1,J=null,te=[],X=null,k=null,G=null,z=0,K=!1,fe={x:u.x,z:u.z},T=31,w=new F(0,0,-3),H=new Set,B={x:0,y:0},b=xe("panel"),q=xe("panel-body"),V=new Xa,Y=new ge,Q=new F,oe=d.map(A=>Ee(A.name,"building-label",()=>Ye(A))),ce=[],U=[],pe=()=>xn(f?.id||"gibae"),re=A=>pe().find(ee=>ee.id===A),se=A=>h[A]??0;function me(){[...ce,...U].forEach(A=>A.remove()),ce=o.targets.map(A=>Ee("\u25A4 "+re(A.room).docs[A.index][0],"document-label",()=>yt(A))),U=o.roomDoors.map(A=>Ee(re(A.room).name,"room-label",()=>tt(A.room)))}function Se(){o.dispose(),o=kc(n,f?.id||"gibae",h),o.setBuilding(f?.id||"gibae",e.found),o.setFloor(y,v),me(),s&&(s.shadowMap.needsUpdate=!0)}me();function Ee(A,ee,$){let ie=document.createElement("button");return ie.className="scene-label "+ee,ie.textContent=A,ie.onclick=$,ie.hidden=!0,xe("labels").append(ie),ie}function Te(A){xe("toast").textContent=A,xe("toast").hidden=!1,clearTimeout(z),z=setTimeout(()=>xe("toast").hidden=!0,3300)}function De(){e.building=f?.id||null,e.floor=y,e.zone=m;try{r.setItem(Oc,JSON.stringify(e))}catch{K||(K=!0,Te("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC9C4\uD589 \uAE30\uB85D\uC744 \uC800\uC7A5\uD560 \uC218 \uC5C6\uC5B4\uC694."))}}function _e(){H.clear(),B.x=B.y=0,xe("stick").style.transform="",Dr?.release()}function Le(){let A=e.found.length;if(xe("count").textContent=A,xe("progress").style.width=A/en.length*100+"%",f){o.setBuilding(f.id,e.found);let ee=en.filter(ie=>ie.building===f.id),$=ee.filter(ie=>e.found.includes(ie.id)).length;xe("task-title").textContent=$===ee.length?"\uC774 \uAC74\uBB3C\uC758 \uBB38\uC11C\uB97C \uBAA8\uB450 \uCC3E\uC558\uC5B4\uC694!":f.short+" \uBB38\uC11C "+$+" / "+ee.length,xe("task-detail").textContent=v?"\uAC01 \uCE35\uC758 \uC120\uD0DD \uAD6C\uC5ED\uC744 \uD3BC\uCCD0\uBD05\uB2C8\uB2E4. \uCE35 \uBC84\uD2BC\uC73C\uB85C \uB3CC\uC544\uAC00\uC138\uC694.":X?"\uCF54\uB9AC\uC694\uAC00 \uC120\uD0DD\uD55C \uC7A5\uC18C\uB85C \uC774\uB3D9 \uC911\uC774\uC5D0\uC694.":"\uBE5B\uB098\uB294 \uBB38\uC11C\uB97C \uB204\uB974\uAC70\uB098 \uAC00\uAE4C\uC774\uC5D0\uC11C E\uB97C \uB20C\uB7EC\uC694."}else xe("task-title").textContent=A===en.length?"SIA \uBB38\uC11C \uD0D0\uD5D8\uC744 \uC644\uC131\uD588\uC5B4\uC694!":"\uAC74\uBB3C \uC548\uC758 \uC774\uC57C\uAE30\uB97C \uCC3E\uC544\uBCF4\uC138\uC694",xe("task-detail").textContent="\uAC74\uBB3C \uC774\uB984\uC744 \uB204\uB974\uAC70\uB098 \uC785\uAD6C\uC5D0\uC11C \uB4E4\uC5B4\uAC00\uC138\uC694."}function ke(){f?(k=Yd(u.x,u.z,y,f.id,m),xe("location").textContent=f.name,xe("room-name").textContent=v?"\uCE35 \uD3BC\uCCD0\uBCF4\uAE30":ln(f.id,y)+" \xB7 "+(k?.name||"\uC5F0\uACB0 \uBCF5\uB3C4")):(xe("location").textContent="\uD654\uC131\uC2DC \uC9C0\uB3C4",xe("room-name").textContent=l.region(u.x,u.z).split(" \xB7 ")[0])}function ot(A,ee="SIA COMPANY"){_e(),te=[],X=null,g=!0,xe("panel-title").textContent=A,xe("panel-kicker").textContent=ee,q.replaceChildren(),b.open||b.showModal()}function Pe(){b.close(),g=!1,_e()}xe("panel-close").onclick=Pe,b.addEventListener("close",()=>{g=!1,_e()}),b.addEventListener("click",A=>{if(A.target===b){let ee=b.getBoundingClientRect();(A.clientX<ee.left||A.clientX>ee.right||A.clientY<ee.top||A.clientY>ee.bottom)&&Pe()}});function Ge(){if(W=-1/0,xe("room-view").hidden=!f,xe("room-view").setAttribute("aria-pressed",String(E)),xe("room-view").textContent=E?"\uB113\uAC8C \uBCF4\uAE30":"\uAC00\uAE4C\uC774 \uBCF4\uAE30",xe("floor-tools").hidden=xe("exit").hidden=xe("zone-tools").hidden=!f,xe("explore").innerHTML=f?"<span>\u25A5</span><b>\uBD80\uC11C \uCC3E\uAE30</b>":"<span>\u2316</span><b>\uAC74\uBB3C \uCC3E\uAE30</b>",xe("view").textContent=P?"\uBCF5\uADC0":"\uC804\uCCB4",xe("view").setAttribute("aria-pressed",String(P)),document.body.classList.toggle("dollhouse",v),document.body.classList.toggle("indoors",!!f),f){xe("floor-tools").innerHTML=f.levels.map(($,ie)=>`<button data-floor="${ie}" aria-pressed="${!v&&ie===y}">${$}</button>`).join("")+'<button id="all-floors" aria-pressed="'+v+'" aria-label="\uAC74\uBB3C \uC804\uCCB4 \uCE35 \uD3BC\uCCD0\uBCF4\uAE30">\u25A5</button>',document.querySelectorAll("[data-floor]").forEach($=>$.onclick=()=>j(Number($.dataset.floor))),xe("all-floors").onclick=ve;let A=Fi(f.id,y),ee=ro(f.id,y,m);xe("zone-tools").innerHTML='<div class="zone-heading"><button id="zone-prev" aria-label="\uC774\uC804 \uBD80\uC11C \uAD6C\uC5ED" '+(m===A[0]?"disabled":"")+">\u2190</button><span>"+ln(f.id,y)+" \xB7 "+(m+1)+" / "+A.length+' \uAD6C\uC5ED</span><button id="zone-next" aria-label="\uB2E4\uC74C \uBD80\uC11C \uAD6C\uC5ED" '+(m===A.at(-1)?"disabled":"")+'>\u2192</button></div><div class="room-directory">'+ee.map($=>'<button data-room-shortcut="'+$.id+'"><small>'+($.side?"\uC624\uB978\uCABD \uBC29":"\uC67C\uCABD \uBC29")+"</small><b>"+Ls($.name)+"</b></button>").join("")+"</div>",xe("zone-prev").onclick=()=>ne(m-1),xe("zone-next").onclick=()=>ne(m+1),xe("zone-tools").hidden=v,xe("zone-tools").querySelectorAll("[data-room-shortcut]").forEach($=>$.onclick=()=>tt($.dataset.roomShortcut))}xe("context-action").hidden=!0,Le(),ke()}function Xe(A){Pe(),_e(),te=[],X=null,fe={x:A.point.x,z:A.point.z},f||(T=Math.min(M,45)),f=A,y=A.entryFloor,m=0,h={},v=!1,E=!1,P=!1,Se(),n.add(c.root),u.set(o.spawn.x,0,o.spawn.z),M=38,S=.04,C=1.03,c.root.visible=!0,Ge(),De(),s&&(s.shadowMap.needsUpdate=!0),Te(A.name+" \xB7 \uD68C\uC758\uC2E4\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694.")}function I(){if(!f)return;_e(),te=[],X=null,t.add(c.root);let A=l.safeSpawn(fe);u.set(A.x,0,A.z),f=null,v=!1,P=!1,c.root.visible=!0,M=T,S=.12,C=.95,Ge(),De(),s&&(s.shadowMap.needsUpdate=!0)}function j(A){!f||A<0||A>=f.levels.length||(_e(),te=[],X=null,y=A,m=se(A),v=!1,P=!1,o.setFloor(A),c.root.visible=!0,u.set(0,0,11),M=E?20:42,S=0,C=E?.62:1.05,Ge(),De(),s&&(s.shadowMap.needsUpdate=!0))}function ne(A){!f||!Fi(f.id,y).includes(A)||(_e(),te=[],X=null,m=A,h[y]=A,v=!1,P=!1,Se(),c.root.visible=!0,u.set(0,0,11),M=E?20:42,S=0,C=E?.62:1.05,Ge(),De())}function ve(){if(f){if(v){j(y);return}_e(),te=[],X=null,v=!0,E=!1,o.setFloor(y,!0),c.root.visible=!1,P=!1,S=.08,C=.38,M=Me(),Ge(),s&&(s.shadowMap.needsUpdate=!0)}}function Me(){let A=(f.levels.length-1)*Cs+7,ee=innerWidth/innerHeight;return Math.max(65,Math.hypot(A,28)/(2*Math.tan(i.fov*Math.PI/360))*1.24,52/(2*Math.tan(i.fov*Math.PI/360)*ee)*1.2)}function ae(){if(!s)return 310*At;let A=Math.tan(i.fov*Math.PI/360),ee=innerWidth/innerHeight,$=Ie.width*Ie.scale/2,ie=Ie.height*Ie.scale/2;return Math.max($/(A*ee)+ie*Math.cos(1.2),ie*Math.sin(1.2)/A+ie*Math.cos(1.2))*1.25}function Z(){return Math.max(600,ae()*1.4)}function Ye(A){if(!x)return;let ee=Er[A.id];ot(A.name,"VISIT \xB7 "+A.subtitle);let $=e.found.filter(ie=>ie.startsWith(A.id+":")).length;q.innerHTML=`<div class="completion"><strong>${A.icon} ${$}<small> / ${xn(A.id).length*2}</small></strong><p>${A.levels.length}\uAC1C \uCE35, ${xn(A.id).length}\uAC1C \uBD80\uC11C\xB7\uC5C5\uBB34\uBC29\uC5D0 \uBB38\uC11C\uAC00 \uB193\uC5EC \uC788\uC5B4\uC694.</p></div><p class="place-address">\u2316 ${ee.address}<br><a href="${ee.source}" target="_blank" rel="noopener">\uC2E4\uC81C \uC704\uCE58 \uD655\uC778 \u2197</a></p><p class="intro-text">\uBB38\uC744 \uC5F4\uBA74 \uD68C\uC758\uC2E4\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uCF54\uB9AC\uC694\uB97C \uC6C0\uC9C1\uC5EC \uCC45\uC0C1\uACFC \uCC45\uC7A5\uC744 \uC0B4\uD3B4\uBCF4\uACE0, \uBE5B\uB098\uB294 \uBB38\uC11C\uB97C \uCC3E\uC544\uBCF4\uC138\uC694.</p><div class="button-row"><button class="primary" id="enter-building">\uAC74\uBB3C \uB4E4\uC5B4\uAC00\uAE30</button><button class="secondary" id="go-entrance">\uC785\uAD6C\uB85C \uC774\uB3D9</button></div><p class="notice">\uC8FC\uC694 4\uAC1C \uAC74\uBB3C\uC758 \uBC29\uD5A5\uACFC \uAC70\uB9AC\uB294 \uACF5\uAC1C \uC8FC\uC18C \uC88C\uD45C\uB97C \uAE30\uC900\uC73C\uB85C \uBCF4\uC815\uD588\uC2B5\uB2C8\uB2E4. \uC2DC\uCCAD\uACFC AI\uD601\uC2E0\uC13C\uD130 \uC0AC\uC774 \uAC04\uACA9\uC740 \uCD9C\uC785\uC744 \uC704\uD574 \uD655\uB300\uD588\uC2B5\uB2C8\uB2E4. \uC678\uAD00\uC740 \uC81C\uACF5\uB41C \uC0AC\uC9C4\uC744 \uBC18\uC601\uD588\uC2B5\uB2C8\uB2E4. \uBD80\uC11C\uBA85\xB7\uCE35\uC218\uB294 \uACF5\uC2DD \uC548\uB0B4\uB97C \uCC38\uACE0\uD558\uACE0, \uBC29\uACFC \uD1B5\uB85C\uB294 \uAC8C\uC784\uC6A9\uC73C\uB85C \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.</p>`,xe("enter-building").onclick=()=>Xe(A),xe("go-entrance").onclick=()=>{Pe(),f&&I();let ie=l.safeSpawn(A.point);u.set(ie.x,0,ie.z),P=!1,M=30,Ge(),Te(A.name+" \uC785\uAD6C \xB7 \uB4E4\uC5B4\uAC00\uAE30 \uBC84\uD2BC\uC744 \uB20C\uB7EC\uBCF4\uC138\uC694.")}}function Ne(){ot("\uC5B4\uB290 \uAC74\uBB3C\uB85C \uAC08\uAE4C\uC694?","HWASEONG \xB7 4 BUILDINGS"),q.innerHTML=d.map(A=>`<button class="building-card" data-building="${A.id}"><span class="building-icon">${A.icon}</span><span class="building-copy"><b>${A.name}</b><small>${A.subtitle}</small></span><em>${e.found.filter(ee=>ee.startsWith(A.id+":")).length} / ${xn(A.id).length*2}</em></button>`).join("")+'<p class="notice">\uC2DC\uCCAD\xB7AI\uD601\uC2E0\uC13C\uD130\xB7\uAE30\uBC30\uB3D9\xB7\uC885\uD569\uACBD\uAE30\uD0C0\uC6B4\uC758 \uC704\uCE58\uB97C \uACF5\uAC1C \uC8FC\uC18C \uC88C\uD45C \uAE30\uC900\uC73C\uB85C \uBCF4\uC815\uD588\uC2B5\uB2C8\uB2E4. \uBD81\uCABD\uC774 \uC9C0\uB3C4 \uC704\uCABD\uC785\uB2C8\uB2E4. \uC778\uC811 \uAC74\uBB3C \uAC04\uACA9, \uB3C4\uB85C\uC640 \uB098\uBA38\uC9C0 \uBC30\uACBD \uC2DC\uC124\uC740 \uAC8C\uC784\uC5D0 \uB9DE\uAC8C \uC870\uC815\uD588\uC2B5\uB2C8\uB2E4.</p>',q.querySelectorAll("[data-building]").forEach(A=>A.onclick=()=>Ye(d.find(ee=>ee.id===A.dataset.building)))}function ze(){if(!f)return Ne();ot(f.short+" \xB7 \uBD80\uC11C\xB7\uBC29 \uCC3E\uAE30",xn(f.id).length+" ROOMS"),q.innerHTML='<label class="search-label" for="room-search">\uBD80\uC11C\xB7\uBC29 \uAC80\uC0C9</label><input id="room-search" type="search" placeholder="\uBD80\uC11C \uC774\uB984\uC744 \uC785\uB825\uD558\uC138\uC694" autocomplete="off"><div class="tabs" id="room-filters"><button data-room-floor="all" class="active">\uBAA8\uB4E0 \uCE35</button>'+f.levels.map(($,ie)=>`<button data-room-floor="${ie}">${$}</button>`).join("")+'</div><p id="room-results" role="status"></p><div id="room-list"></div><p class="notice">\uACF5\uC2DD \uBD80\uC11C\uBA85\uACFC \uCCAD\uC0AC \uC548\uB0B4\uB97C \uCC38\uACE0\uD588\uC2B5\uB2C8\uB2E4. \uBC29\xB7\uAD6C\uC5ED\uC740 \uD0D0\uD5D8\uC744 \uC704\uD55C \uAC00\uC0C1 \uBC30\uCE58\uC774\uBA70 \uC678\uBD80 \uC18C\uC7AC \uBD80\uC11C\uB294 \uAD50\uB958 \uACF5\uAC04\uC73C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4. \uC774\uB984\uC744 \uB204\uB974\uBA74 \uD574\uB2F9 \uAD6C\uC5ED\uC758 \uBCF5\uB3C4\uC5D0\uC11C \uCD9C\uBC1C\uD574 \uBB38\uC73C\uB85C \uAC78\uC5B4\uAC11\uB2C8\uB2E4.</p><p class="source-links"><a href="'+Uc.floors+'" target="_blank" rel="noopener">\uACF5\uC2DD \uCCAD\uC0AC \uC548\uB0B4</a> \xB7 <a href="'+Uc.organization+'" target="_blank" rel="noopener">\uACF5\uC2DD \uC870\uC9C1\uB3C4</a></p>';let A="all";function ee(){let $=xe("room-search").value.replace(/\s/g,"").toLowerCase(),ie=pe().filter(de=>(A==="all"||de.floor===Number(A))&&(de.name+de.group).replace(/\s/g,"").toLowerCase().includes($));xe("room-results").textContent=ie.length+"\uAC1C \uBD80\uC11C\xB7\uC5C5\uBB34\uBC29",xe("room-list").innerHTML=ie.map(de=>{let Ae=e.found.filter(Re=>Re.startsWith(f.id+":"+de.id+":")).length;return`<button class="room-card" data-room="${de.id}"><span>${de.icon}</span><div><b>${ln(f.id,de.floor)} \xB7 ${de.name}</b><small>${de.group} \xB7 ${de.zone+1}\uAD6C\uC5ED<br>${de.location}</small></div><em>${Ae} / 2</em></button>`}).join("")||'<p class="empty-result">\uAC80\uC0C9\uB41C \uBD80\uC11C\uAC00 \uC5C6\uC5B4\uC694. \uB2E4\uB978 \uC774\uB984\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694.</p>',q.querySelectorAll("[data-room]").forEach(de=>de.onclick=()=>{let Ae=de.dataset.room;Pe(),tt(Ae)})}xe("room-search").oninput=ee,q.querySelectorAll("[data-room-floor]").forEach($=>$.onclick=()=>{A=$.dataset.roomFloor,q.querySelectorAll("[data-room-floor]").forEach(ie=>ie.classList.toggle("active",ie===$)),ee()}),ee()}function tt(A){let ee=pe().find(de=>de.id===A);if(!f||!ee||g)return;(v||ee.floor!==y)&&j(ee.floor),ee.zone!==m&&ne(ee.zone);let $=o.roomDoors.find(de=>de.room===A),ie=Fc(u,$.target,o.obstacles[y]);if(!ie.length&&Math.hypot(u.x-$.target.x,u.z-$.target.z)>.8)return Te("\uC774\uB3D9 \uACF5\uAC04\uC744 \uC870\uAE08 \uD655\uBCF4\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC\uC8FC\uC138\uC694.");te=ie,X={type:"room",id:A},P=!1,M=E?20:34,Le()}function yt(A){if(!x||!f||g||e.found.includes(A.id)||A.floor!==y||v)return;if(Math.hypot(u.x-A.approach.x,u.z-A.approach.z)<2)return pi(A);let ee=Fc(u,A.approach,o.obstacles[y]);if(!ee.length)return Te("\uCC45\uC0C1 \uC548\uCABD \uD1B5\uB85C\uB85C \uC870\uAE08 \uC774\uB3D9\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC\uBCF4\uC138\uC694.");te=ee,X={type:"document",id:A.id},P=!1,M=E?20:33,Le()}function Zt(A,ee=!1){ot(ee?"\uC0C8 \uBB38\uC11C\uB97C \uCC3E\uC558\uC5B4\uC694!":"\uC218\uC9D1\uD55C \uBB38\uC11C","DOCUMENT ARCHIVE"),q.innerHTML=`<div class="doc-cover"><small>HWASEONG SIA COMPANY</small><h3>${Ls(A.title)}</h3><p>${A.buildingName} \xB7 ${ln(A.building,A.floor)} ${A.roomName}</p></div><div class="doc-detail"><p>${Ls(A.intro)}</p><ul>${A.steps.map($=>"<li>"+Ls($)+"</li>").join("")}</ul></div><div class="button-row"><button id="continue" class="primary">${ee?"\uACC4\uC18D \uCC3E\uC544\uBCF4\uAE30":"\uD0D0\uD5D8\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30"}</button><button id="archive-back" class="secondary">\uBB38\uC11C\uD568</button></div><p class="notice">\uAC8C\uC784\uC744 \uC704\uD55C \uAC00\uC0C1 \uBB38\uC11C\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD589\uC815 \uBB38\uC11C\uB098 \uBE44\uACF5\uAC1C \uC5C5\uBB34 \uC790\uB8CC\uAC00 \uC544\uB2D9\uB2C8\uB2E4.</p>`,xe("continue").onclick=Pe,xe("archive-back").onclick=cn}function pi(A){return!f||v||A.floor!==y||Math.hypot(u.x-A.approach.x,u.z-A.approach.z)>2.3||!qd(e,A.id)?!1:(te=[],X=null,A.mesh.visible=!1,Le(),De(),Zt(en.find(ee=>ee.id===A.id),!0),!0)}function cn(){ot("SIA \uBB38\uC11C\uD568","YOUR DOCUMENT COLLECTION");let A="all";q.innerHTML=`<div class="completion"><strong>${e.found.length}<small> / ${en.length}</small></strong><p>${e.found.length===en.length?"\uBAA8\uB4E0 \uBB38\uC11C\uB97C \uBAA8\uC558\uC5B4\uC694. SIA \uAE30\uB85D \uD0D0\uD5D8\uAC00\uAC00 \uB418\uC5C8\uC5B4\uC694!":"\uCC3E\uC740 \uBB38\uC11C\uB294 \uC5B8\uC81C\uB4E0 \uB2E4\uC2DC \uD3BC\uCCD0\uBCFC \uC218 \uC788\uC5B4\uC694."}</p></div><div class="tabs"><button class="active" data-filter="all">\uC804\uCCB4</button>${Pr.map($=>`<button data-filter="${$.id}">${$.short}</button>`).join("")}</div><div id="archive-list"></div><p class="notice">\uC9C4\uD589 \uAE30\uB85D\uC740 \uD604\uC7AC \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uC790\uB3D9 \uC800\uC7A5\uB429\uB2C8\uB2E4.</p>`;function ee(){let $=en.filter(ie=>A==="all"||ie.building===A);xe("archive-list").innerHTML=$.map(ie=>{let de=e.found.includes(ie.id);return`<button class="doc-card ${de?"":"locked"}" data-document="${ie.id}"><span class="doc-icon">${de?"\u25A4":"\u25C7"}</span><span><b>${Ls(ie.title)}</b><small>${ie.buildingName} \xB7 ${ln(ie.building,ie.floor)} ${ie.roomName} \xB7 ${de?"\uC218\uC9D1 \uC644\uB8CC":"\uC544\uC9C1 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694"}</small></span></button>`}).join(""),q.querySelectorAll("[data-document]").forEach(ie=>ie.onclick=()=>{let de=en.find(Ae=>Ae.id===ie.dataset.document);e.found.includes(de.id)?Zt(de):Te(de.buildingName+" "+ln(de.building,de.floor)+" "+de.roomName+"\uC5D0\uC11C \uCC3E\uC544\uBCF4\uC138\uC694.")})}q.querySelectorAll("[data-filter]").forEach($=>$.onclick=()=>{A=$.dataset.filter,q.querySelectorAll("[data-filter]").forEach(ie=>ie.classList.toggle("active",ie===$)),ee()}),ee()}function Ir(){ot("\uB098\uC758 SIA \uD0D0\uD5D8","MENU & CONTROLS"),q.innerHTML='<div class="button-row"><button id="menu-buildings" class="primary">\uAC74\uBB3C \uCC3E\uAE30</button><button id="menu-archive" class="secondary">\uBB38\uC11C\uD568</button></div>'+[["\uC774\uB3D9","\uC870\uC791\uD310 \xB7 WASD \xB7 \uBC29\uD5A5\uD0A4"],["\uB2EC\uB9AC\uAE30","Shift \uD0A4"],["\uC785\uC7A5\xB7\uBB38\uC11C \uC218\uC9D1","\uC0B4\uD3B4\uBCF4\uAE30 \xB7 E \uD0A4"],["\uBB38\uC11C\uB85C \uAC78\uC5B4\uAC00\uAE30","\uBE5B\uB098\uB294 \uBB38\uC11C\uB098 \uC774\uB984 \uD074\uB9AD"],["\uBC29\uC73C\uB85C \uC774\uB3D9","\uBC29 \uB458\uB7EC\uBCF4\uAE30 \xB7 \uBB38 \uC774\uB984 \uD074\uB9AD"],["\uCE35 \uC774\uB3D9","\uC624\uB978\uCABD \uCE35 \uBC84\uD2BC \xB7 \uC22B\uC790 \uD0A4"],["\uBD80\uC11C \uAD6C\uC5ED","\uC544\uB798 \uC774\uC804\xB7\uB2E4\uC74C \uAD6C\uC5ED \xB7 \uBD80\uC11C \uAC80\uC0C9"],["\uC720\uB9AC \uC790\uB3D9\uBB38","\uAC00\uAE4C\uC774 \uAC00\uBA74 \uBB38\uC774 \uC5F4\uB824\uC694"],["\uC2E4\uB0B4 \uAC00\uAE4C\uC774 \uBCF4\uAE30","\uAC00\uAE4C\uC774 \uBCF4\uAE30 \uBC84\uD2BC \xB7 \uB4DC\uB798\uADF8\uB85C \uD68C\uC804"],["\uAC74\uBB3C \uC804\uCCB4 \uBCF4\uAE30","\uC624\uB978\uCABD \u25A5 \uBC84\uD2BC"],["\uBC14\uAE65\uC73C\uB85C \uB098\uAC00\uAE30","\u2197 \uBC16\uC73C\uB85C \uBC84\uD2BC"],["\uCE74\uBA54\uB77C","\uB4DC\uB798\uADF8 \uD68C\uC804 \xB7 \uB450 \uC190\uAC00\uB77D / \uD720 \uD655\uB300"]].map(([A,ee])=>`<div class="help-row"><b>${A}</b><span>${ee}</span></div>`).join("")+(s?"":'<p class="reduced-notice">\uD604\uC7AC \uD658\uACBD\uC5D0\uC11C\uB294 2D \uD654\uBA74\uC73C\uB85C \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4. \uC774\uB3D9\uACFC \uBB38\uC11C \uC218\uC9D1\uC740 \uADF8\uB300\uB85C \uC774\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.</p>')+'<p class="notice">\uD654\uC131 SIA \uCEF4\uD37C\uB2C8\uB294 \uAC00\uC0C1\uC758 \uBB38\uC11C \uD0D0\uD5D8 \uAC8C\uC784\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uC778\uBB3C\uC774\uB098 \uBE44\uACF5\uAC1C \uBB38\uC11C\uB97C \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p><p><a href="https://tkooya-09.github.io/#game">AI \uC791\uC5C5\uC2E4\uB85C \uB3CC\uC544\uAC00\uAE30 \u2197</a></p>',xe("menu-buildings").onclick=Ne,xe("menu-archive").onclick=cn}function Nr(){if(!x||g)return;if(v){j(y);return}if(!f){let $=d.reduce((ie,de)=>Math.hypot(ie.point.x-u.x,ie.point.z-u.z)<Math.hypot(de.point.x-u.x,de.point.z-u.z)?ie:de);Math.hypot(u.x-$.point.x,u.z-$.point.z)<4?Xe($):Ne();return}if(u.z>8&&Math.abs(u.x)>20&&Fi(f.id,y).length>1){ne(m+(u.x<0?-1:1));return}let A=o.targets.filter($=>$.floor===y&&!e.found.includes($.id));if(!A.length){Te("\uC774 \uAD6C\uC5ED\uC758 \uBB38\uC11C\uB97C \uBAA8\uB450 \uCC3E\uC558\uC5B4\uC694. \uB2E4\uC74C \uAD6C\uC5ED\uC774\uB098 \uB2E4\uB978 \uCE35\uC744 \uB458\uB7EC\uBCF4\uC138\uC694.");return}let ee=A.reduce(($,ie)=>Math.hypot($.approach.x-u.x,$.approach.z-u.z)<Math.hypot(ie.approach.x-u.x,ie.approach.z-u.z)?$:ie);yt(ee)}xe("explore").onclick=()=>f?ze():Ne(),xe("interact").onclick=xe("context-action").onclick=Nr,xe("collection").onclick=xe("collection-top").onclick=cn,xe("menu").onclick=Ir,xe("exit").onclick=I,xe("room-view").onclick=()=>{f&&(v&&j(y),E=!E,P=!1,M=E?20:38,C=E?.62:1.03,Ge())},xe("view").onclick=()=>{if(v)return j(y);P=!P,P?(f&&(E=!1),M=f?innerWidth<600?82:65:ae(),S=0,C=1.2,w.set(0,0,-3)):(M=f?33:31,C=.95),Ge()},xe("zoom-in").onclick=()=>M=Math.max(f?17:15,M*.8),xe("zoom-out").onclick=()=>M=Math.min(f?125:Z(),M*1.25);let Dr=Bd({canvas:xe("world"),isBlocked:()=>!x||g,onRotate:(A,ee)=>{S-=A*.004,C=Math.max(.45,Math.min(1.4,C+ee*.003))},isOverview:()=>P&&!f,onPan:(A,ee)=>{w.x=Math.max(l.bounds.minX,Math.min(l.bounds.maxX,w.x-A*M/innerHeight)),w.z=Math.max(l.bounds.minZ,Math.min(l.bounds.maxZ,w.z-ee*M/innerHeight))},getDistance:()=>M,setDistance:A=>M=Math.max(f?17:15,Math.min(f?125:Z(),A))}),Dt=null;xe("world").addEventListener("pointerdown",A=>{Dt={x:A.clientX,y:A.clientY,moved:!1}}),xe("world").addEventListener("pointermove",A=>{Dt&&Math.hypot(A.clientX-Dt.x,A.clientY-Dt.y)>7&&(Dt.moved=!0)}),xe("world").addEventListener("pointerup",A=>{if(!(!Dt||Dt.moved||Dr.suppressClick||g||!x||v)){if(Dt=null,!s){if(f&&G){let ee=(A.clientX-G.ox)/G.s,$=(A.clientY-G.oy)/G.s,ie=o.targets.find(de=>de.floor===y&&!e.found.includes(de.id)&&Math.hypot(ee-de.x,$-de.z)<2.5);ie&&yt(ie)}return}Y.set(A.clientX/innerWidth*2-1,-A.clientY/innerHeight*2+1),V.setFromCamera(Y,i);for(let ee of V.intersectObjects((f?n:t).children,!0)){let $=ee.object.userData.documentId,ie=ee.object.userData.roomDoor,de=ee.object.userData.entryKeys?.[ee.instanceId]||ee.object.userData.entryKey;if(f&&$){let Ae=o.targets.find(Re=>Re.id===$);if(Ae){yt(Ae);break}}if(f&&ie){tt(ie);break}if(!f&&de){let Ae=d.find(Re=>Re.key===de);if(Ae){Ye(Ae);break}}}}});let ki=null;function Ur(A){let ee=xe("pad").getBoundingClientRect(),$=A.clientX-ee.left-ee.width/2,ie=A.clientY-ee.top-ee.height/2,de=ee.width*.33,Ae=Math.hypot($,ie),Re=Math.min(1,de/(Ae||1));B.x=$*Re/de,B.y=ie*Re/de,xe("stick").style.transform=`translate(${$*Re}px,${ie*Re}px)`,te=[],X=null}xe("pad").onpointerdown=A=>{!x||g||v||(ki=A.pointerId,xe("pad").setPointerCapture(A.pointerId),Ur(A))},xe("pad").onpointermove=A=>{A.pointerId===ki&&Ur(A)};function Gi(){ki=null,B.x=B.y=0,xe("stick").style.transform=""}xe("pad").onpointerup=xe("pad").onpointercancel=xe("pad").onlostpointercapture=Gi,document.querySelectorAll("[data-move]").forEach(A=>{A.onkeydown=ee=>{(ee.key===" "||ee.key==="Enter")&&(ee.preventDefault(),H.add("arrow"+A.dataset.move))},A.onkeyup=A.onblur=()=>H.delete("arrow"+A.dataset.move)}),window.addEventListener("keydown",A=>{if(g||!x||A.target?.matches?.("input,textarea,select"))return;let ee=A.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," "].includes(ee)&&A.preventDefault(),H.add(ee),["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(ee)&&(te=[],X=null),A.repeat||(ee==="e"&&Nr(),ee==="m"&&xe("view").click(),/^[1-6]$/.test(ee)&&f&&j(Number(ee)-1))}),window.addEventListener("keyup",A=>H.delete(A.key.toLowerCase())),window.addEventListener("blur",_e),document.addEventListener("visibilitychange",()=>{_e(),R=0,x&&De()}),window.addEventListener("pagehide",()=>{x&&De()}),xe("start").onclick=()=>{x=!0,xe("welcome").hidden=!0,document.body.classList.remove("welcome");let A=d.find(ie=>ie.id===e.building),ee=e.floor,$=e.zone;A?(Xe(A),j(ee),Fi(A.id,ee).includes($)&&ne($)):s||(P=!0,M=ae(),Ge()),s||Te("\uC774 \uD658\uACBD\uC5D0\uC11C\uB294 2D \uD654\uBA74\uC73C\uB85C \uD0D0\uD5D8\uC744 \uC2DC\uC791\uD574\uC694.")};function Or(){i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),v&&f?M=Me():P&&!f&&(M=ae()),s?s.setSize(innerWidth,innerHeight,!1):(xe("world").width=innerWidth,xe("world").height=innerHeight)}window.addEventListener("resize",Or),Or(),xe("world").addEventListener("webglcontextlost",A=>{A.preventDefault(),D=!0,_e(),Te("\uD654\uBA74\uC744 \uBCF5\uAD6C\uD558\uACE0 \uC788\uC5B4\uC694. \uC9C4\uD589 \uAE30\uB85D\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4.")}),xe("world").addEventListener("webglcontextrestored",()=>{D=!1,R=0,s&&(s.shadowMap.needsUpdate=!0)});let hn=document.createElementNS("http://www.w3.org/2000/svg","svg");hn.id="label-lines",hn.setAttribute("aria-hidden","true"),xe("labels").prepend(hn);let zr=document.createElement("canvas").getContext("2d"),Br=[],W=-1/0;function le(){if(hn.replaceChildren(),[...oe,...ce,...U].forEach($=>$.hidden=!0),!x||g)return;let A=[];function ee($,ie,de,Ae,Re,Ke){let He,ht;if(s){if(Q.set(de,Ae,Re).project(i),Q.z<-1||Q.z>1)return;He=(Q.x+1)*innerWidth/2,ht=(1-Q.y)*innerHeight/2}else if(G)if(f)He=G.ox+de*G.s,ht=G.oy+Re*G.s;else{let We=En(de,Re);He=G.ox+We.x*G.s,ht=G.oy+We.y*G.s}else return;let Je=$.classList.contains("document-label")?14:16;zr.font="800 "+Je+"px sans-serif";let rt=Math.min(innerWidth-24,Math.ceil(zr.measureText(ie).width)+28);A.push({button:$,text:ie,x:He,y:ht,anchorX:He,anchorY:ht,priority:Ke,w:rt,h:42,clampX:!0})}f&&!v?(o.roomDoors.forEach(($,ie)=>{$.floor===y&&ee(U[ie],re($.room).name,$.x,6.2,$.z,0)}),o.targets.forEach(($,ie)=>{$.floor===y&&!e.found.includes($.id)&&(P||!s||Math.hypot(u.x-$.x,u.z-$.z)<19)&&ee(ce[ie],ce[ie].textContent,$.x,2.4,$.z,1)})):f||d.forEach(($,ie)=>{(P||Math.hypot(u.x-$.point.x,u.z-$.point.z)<60)&&ee(oe[ie],$.name,$.point.x,9,$.point.z,0)}),A.sort(($,ie)=>$.priority-ie.priority),O-W>.25&&(W=O,Br=["hud","location-bar","task-card","floor-tools","view-tools","zone-tools","actions","pad","room-view","exit","context-action"].flatMap($=>{let ie=xe($);if(ie.hidden||getComputedStyle(ie).display==="none")return[];let de=ie.getBoundingClientRect();return de.width&&de.height?[{x:de.left,y:de.top,w:de.width,h:de.height}]:[]}));for(let $ of Fd(A,innerWidth,innerHeight,{top:74,bottom:16,limit:8,exclude:Br})){$.button.hidden=!1,$.button.style.left=$.x+"px",$.button.style.top=$.y+"px",$.button.style.width=$.w+"px",$.button.style.maxWidth=$.w+"px",$.button.style.height=$.h+"px";let ie=Math.max($.x+8,Math.min($.x+$.w-8,$.anchorX)),de=$.anchorY>$.y+$.h?$.y+$.h:$.anchorY<$.y?$.y:$.anchorY;if(Math.hypot(ie-$.anchorX,de-$.anchorY)>12){let Ae=document.createElementNS("http://www.w3.org/2000/svg","line");for(let[Ke,He]of Object.entries({x1:ie,y1:de,x2:$.anchorX,y2:$.anchorY}))Ae.setAttribute(Ke,He);hn.append(Ae);let Re=document.createElementNS("http://www.w3.org/2000/svg","circle");Re.setAttribute("cx",$.anchorX),Re.setAttribute("cy",$.anchorY),Re.setAttribute("r",4),hn.append(Re)}}}function he(){let A=xe("world").getContext("2d");if(!A)return;let ee=innerWidth,$=innerHeight;if(A.fillStyle="#dce6d8",A.fillRect(0,0,ee,$),!f){let He=Math.min(ee/Ie.width,($-220)/Ie.height)*(310*At/M),ht=En(P?w.x:u.x,P?w.z:u.z),Je=ee/2-ht.x*He,rt=$*.5-ht.y*He;G={s:He,ox:Je,oy:rt},A.drawImage(l.groundCanvas,Je,rt,Ie.width*He,Ie.height*He),d.forEach($e=>{let Ve=Je+$e.point.mapX*He,Qe=rt+$e.point.mapY*He,qn=He/Ie.scale*ws;if(A.save(),A.translate(Ve,Qe),A.scale(qn,qn),$e.id==="cityhall"){A.fillStyle="#aebeb3",A.fillRect(-15,-13,30,30),A.fillStyle="#56696b",A.beginPath(),A.moveTo(-13,-5),A.lineTo(13,-5),A.lineTo(10,0),A.lineTo(2,2),A.lineTo(-2,2),A.lineTo(-10,0),A.closePath(),A.fill(),A.fillStyle="#377d86",A.fillRect(-11,1,5,5),A.beginPath(),A.arc(11,3,3.5,-Math.PI/2,Math.PI/2),A.fill(),A.fillRect(1,-10,11,2.5),A.fillStyle="#e3e5d7",A.fillRect(-1.2,3,2.4,13),A.beginPath(),A.arc(0,9,2.1,0,Math.PI*2),A.fill(),A.strokeStyle="#eef1dd",A.lineWidth=.12;for(let Yn=-10;Yn<=10;Yn+=1.4)A.beginPath(),A.moveTo(Yn,11),A.lineTo(Yn,15),A.stroke()}else $e.id==="ai-center"?(A.fillStyle="#c5cbc5",A.beginPath(),A.roundRect(-6,-4,12,8,[0,0,0,2]),A.fill(),A.strokeStyle="#446a78",A.lineWidth=.65,A.beginPath(),A.moveTo(-3.8,3.6),A.lineTo(5.7,3.6),A.stroke(),A.fillStyle="#eff0e8",A.fillRect(-2,4,6,2),A.fillStyle="#ddbd44",A.fillRect(-9,3,2,4.8),A.font="2px sans-serif",A.fillStyle="#31565e",A.textAlign="center",A.fillText("4F",0,1)):(A.fillStyle=$e.color,A.fillRect(-4,-3,8,6));A.restore()});let We=En(u.x,u.z);ue(A,Je+We.x*He,rt+We.y*He,9);return}if(v){G=null;let He=Math.min((ee-80)/50,($-250)/(f.levels.length*38));for(let ht=f.levels.length-1;ht>=0;ht--){let Je=130+(f.levels.length-1-ht)*38*He;ye(A,ht,He,ee/2,Je+13*He,!1)}return}let ie=Math.min(ee/28,($-230)/27)*(33/M),de=P?0:u.x,Ae=P?0:u.z,Re=ee/2-de*ie,Ke=$*.56-Ae*ie;G={s:ie,ox:Re,oy:Ke},ye(A,y,ie,Re,Ke,!0),ue(A,Re+u.x*ie,Ke+u.z*ie,Math.max(8,ie*.6))}function ye(A,ee,$,ie,de,Ae){A.save(),A.translate(ie,de),A.scale($,$),A.fillStyle="#b5c7bc",A.fillRect(-24,-13,48,27);for(let Re of ro(f.id,ee,se(ee))){let Ke=Re.side?12:-12;A.fillStyle=o.theme.floor,A.fillRect(Ke-11.8,-12.8,23.6,19.7),A.fillStyle=Re.color,A.fillRect(Ke-11.8,-12.8,23.6,.35),A.strokeStyle="#dbdfd5",A.lineWidth=.04;for(let He=Ke-12;He<=Ke+12;He+=3)A.beginPath(),A.moveTo(He,-13),A.lineTo(He,7),A.stroke();for(let He=-13;He<=7;He+=3)A.beginPath(),A.moveTo(Ke-12,He),A.lineTo(Ke+12,He),A.stroke();A.fillStyle=Re.color,A.fillRect(Ke-12,6.8,10,.3),A.fillRect(Ke+2,6.8,10,.3),A.fillStyle="#496a5d",A.textAlign="center",A.font="1.1px sans-serif",A.fillText(ln(f.id,ee)+" \xB7 "+Re.name,Ke,-11.8)}if(A.fillStyle="#e4e9df",A.fillRect(-24,7,48,7),A.fillStyle="#91b5a2",A.fillRect(-1.8,9.4,3.6,3.2),A.fillStyle="#416356",A.font="1.2px sans-serif",A.textAlign="center",A.fillText("\u2195 "+ln(f.id,ee),0,11.3),o.drawFloor2D(A,ee),Ae)for(let Re of o.targets.filter(Ke=>Ke.floor===ee&&!e.found.includes(Ke.id)))A.fillStyle="#e0b75d",A.beginPath(),A.arc(Re.x,Re.z,1+.1*Math.sin(O*3),0,Math.PI*2),A.fill(),A.fillStyle="#fff8dc",A.fillRect(Re.x-.45,Re.z-.4,.9,.8),A.strokeStyle="#bd9650",A.lineWidth=.08,A.strokeRect(Re.x-.45,Re.z-.4,.9,.8);A.restore()}function ue(A,ee,$,ie){A.fillStyle="#476f6940",A.beginPath(),A.ellipse(ee,$+ie*.8,ie*.8,ie*.35,0,0,Math.PI*2),A.fill(),A.fillStyle="#f7c74a",A.strokeStyle="#fff5cf",A.lineWidth=2,A.beginPath();for(let de=0;de<10;de++){let Ae=de*Math.PI/5-Math.PI/2,Re=de%2?ie*.76:ie*1.12;de?A.lineTo(ee+Math.cos(Ae)*Re,$+Math.sin(Ae)*Re):A.moveTo(ee+Math.cos(Ae)*Re,$+Math.sin(Ae)*Re)}A.closePath(),A.fill(),A.stroke(),A.fillStyle="#735836";for(let de of[-1,1])A.beginPath(),A.arc(ee+de*ie*.25,$,ie*.09,0,Math.PI*2),A.fill()}function we(A){requestAnimationFrame(we);let ee=R?Math.min(.05,Math.max(0,(A-R)/1e3)):0;if(R=A,D||document.hidden)return;O+=ee;let $=!1;if(x&&!g&&!v){let Re=B.x+(H.has("d")||H.has("arrowright")?1:0)-(H.has("a")||H.has("arrowleft")?1:0),Ke=B.y+(H.has("s")||H.has("arrowdown")?1:0)-(H.has("w")||H.has("arrowup")?1:0),He=Math.hypot(Re,Ke),ht=0,Je=0,rt=f?H.has("shift")?6:4.2:H.has("shift")?8:5.5;if(He>.04){He>1&&(Re/=He,Ke/=He);let We=!s||P?0:S;ht=(Re*Math.cos(We)+Ke*Math.sin(We))*rt*ee,Je=(-Re*Math.sin(We)+Ke*Math.cos(We))*rt*ee,$=!0}else if(te.length){let We=te[0],$e=Math.hypot(We.x-u.x,We.z-u.z),Ve=Math.min($e,rt*ee);$e>.001&&(ht=(We.x-u.x)/$e*Ve,Je=(We.z-u.z)/$e*Ve,$=!0),$e<=rt*ee+.01&&te.shift()}if($){let We={x:u.x,z:u.z};ad(u,ht,Je,f?($e,Ve)=>o.allowed($e,Ve,y):l.allowed),c.body.rotation.y=Math.atan2(ht,Je),L+=ee*8,X&&Math.hypot(u.x-We.x,u.z-We.z)<1e-4&&ee>0&&(te=[],X=null,Te("\uD1B5\uB85C\uB97C \uC0B4\uD3B4\uBCF4\uACE0 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."))}if(X&&!te.length){let We=X;if(X=null,We.type==="document"){let $e=o.targets.find(Ve=>Ve.id===We.id);$e&&pi($e)}Le()}if(_+=ee,N+=ee,_>.2)if(_=0,ke(),xe("context-action").hidden=!0,f)J=o.targets.filter(We=>We.floor===y&&!e.found.includes(We.id)).sort((We,$e)=>Math.hypot(We.approach.x-u.x,We.approach.z-u.z)-Math.hypot($e.approach.x-u.x,$e.approach.z-u.z))[0],J&&Math.hypot(J.approach.x-u.x,J.approach.z-u.z)<2.3&&(xe("context-action").hidden=!1,xe("context-action").textContent="\u25A4 \uBB38\uC11C \uCC3E\uAE30 \xB7 E");else{let We=d.find($e=>Math.hypot(u.x-$e.point.x,u.z-$e.point.z)<4);We&&(xe("context-action").hidden=!1,xe("context-action").textContent=We.name+" \uB4E4\uC5B4\uAC00\uAE30 \xB7 E")}N>4&&(N=0,De())}c.animate(O,$,L,!1,!1),f?o.animate(O,u,y,ee,v):l.animate(O,matchMedia("(prefers-reduced-motion: reduce)").matches);let ie=u.x,de=u.z,Ae=1;x?(v?(ie=0,de=0,Ae=((f.levels.length-1)*Cs+6)/2):P&&(ie=f?0:w.x,de=f?0:w.z,Ae=0),i.position.set(ie+Math.sin(S)*Math.cos(C)*M,Ae+Math.sin(C)*M,de+Math.cos(S)*Math.cos(C)*M),i.lookAt(ie,Ae,de)):(ie=d[0].point.x,de=d[0].point.z-4,Ae=0,i.position.set(ie+45,75,de+50),i.lookAt(ie,0,de)),i.updateMatrixWorld(),f||l.visibility.update(i.position,{x:u.x,y:1,z:u.z},ee),s?s.render(f?n:t,i):he(),le()}xe("total-count").textContent=" / "+en.length,xe("welcome-room-count").textContent=Xd+"\uAC1C \uBD80\uC11C\xB7\uC5C5\uBB34\uBC29",xe("welcome-doc-count").textContent=en.length+"\uAC1C \uBB38\uC11C",s&&(s.shadowMap.needsUpdate=!0),Ge(),xe("start").disabled=!1,xe("start").textContent=e.found.length?"\uC774\uC5B4\uC11C \uD0D0\uD5D8\uD558\uAE30":"\uCF54\uB9AC\uC694\uC640 \uCD9C\uADFC\uD558\uAE30",requestAnimationFrame(we)}})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
