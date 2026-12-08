(()=>{var Ru=1,kl=2,Pn=3,bn=0,Gt=1,Ut=2;var gi=100;var Wo=204,Xo=205;var Cu=0,Qd=1,ep=2,Qn=0,tp=1,np=2,ip=3,Gl=4,rp=5,sp=6,Hc="attached",ap="detached",Lu=300,sr=301,ar=302,jo=303,qo=304,Va=306,bi=1e3,fn=1001,Yr=1002,Tt=1003,ca=1004;var Hr=1005;var Pt=1006,Hl=1007;var Dn=1008;var xi=1009;var Vl=1012,Pu=1013,Jn=1014,Nn=1015,Zr=1016,Iu=1017,Nu=1018,_i=1020;var mn=1023;var vi=1026,or=1027;var Du=1029;var Uu=1031,Ou=1033,so=33776,ao=33777,oo=33778,lo=33779,Vc=35840,Wc=35841,Xc=35842,jc=35843,zu=36196,qc=37492,Yc=37496,Zc=37808,Kc=37809,Jc=37810,$c=37811,Qc=37812,eh=37813,th=37814,nh=37815,ih=37816,rh=37817,sh=37818,ah=37819,oh=37820,lh=37821,co=36492,ch=36494,hh=36495;var uh=36284,dh=36285,ph=36286;var lr=2300,Si=2301,ho=2302,fh=2400,mh=2401,gh=2402;var Bu=0,Wa=1,ms=2,Fu=3e3,Mi=3001;var _n="",qe="srgb",xt="srgb-linear",Wl="display-p3",Xa="display-p3-linear",ha="linear",lt="srgb",ua="rec709",da="p3";var Bi=7680;var Yo=35044,ku=35048;var yh="300 es",Zo=1035,cr=2e3,pa=2001,ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,nr=Math.PI/180,hr=180/Math.PI;function en(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Ct[255&r]+Ct[r>>8&255]+Ct[r>>16&255]+Ct[r>>24&255]+"-"+Ct[255&e]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[63&t|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[255&n]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function gt(r,e,t){return Math.max(e,Math.min(t,r))}function Ko(r,e){return(r%e+e)%e}function Vr(r,e,t){return(1-t)*r+t*e}function Jo(r){return(r&r-1)==0&&r!==0}function fa(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function vn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function it(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Mr={DEG2RAD:nr,RAD2DEG:hr,generateUUID:en,clamp:gt,euclideanModulo:Ko,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Vr,damp:function(r,e,t,n){return Vr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Ko(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(xh=r);let e=xh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*nr},radToDeg:function(r){return r*hr},isPowerOfTwo:Jo,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:fa,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,l=s(t/2),c=a(t/2),o=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(l*h,c*u,c*d,l*o);break;case"YZY":r.set(c*d,l*h,c*u,l*o);break;case"ZXZ":r.set(c*u,c*d,l*h,l*o);break;case"XZX":r.set(l*h,c*f,c*p,l*o);break;case"YXY":r.set(c*p,l*h,c*f,l*o);break;case"ZYZ":r.set(c*f,c*p,l*h,l*o);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:it,denormalize:vn},pe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class r{constructor(e,t,n,i,s,a,l,c,o){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,c,o)}set(e,t,n,i,s,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],y=i[0],m=i[3],_=i[6],g=i[1],x=i[4],T=i[7],C=i[2],S=i[5],b=i[8];return s[0]=a*y+l*g+c*C,s[3]=a*m+l*x+c*S,s[6]=a*_+l*T+c*b,s[1]=o*y+h*g+u*C,s[4]=o*m+h*x+u*S,s[7]=o*_+h*T+u*b,s[2]=d*y+p*g+f*C,s[5]=d*m+p*x+f*S,s[8]=d*_+p*T+f*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*s*h+n*l*c+i*s*o-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=h*a-l*o,d=l*c-h*s,p=o*s-a*c,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=u*y,e[1]=(i*o-h*n)*y,e[2]=(l*n-i*a)*y,e[3]=d*y,e[4]=(h*t-i*c)*y,e[5]=(i*s-l*t)*y,e[6]=p*y,e[7]=(n*c-o*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,l){let c=Math.cos(s),o=Math.sin(s);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-i*o,i*c,-i*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(uo.makeScale(e,t)),this}rotate(e){return this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uo=new je;function Gu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Kr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function op(){let r=Kr("canvas");return r.style.display="block",r}var _h={};function Wr(r){r in _h||(_h[r]=!0,console.warn(r))}var vh=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Mh=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Cs={[xt]:{transfer:ha,primaries:ua,toReference:r=>r,fromReference:r=>r},[qe]:{transfer:lt,primaries:ua,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Xa]:{transfer:ha,primaries:da,toReference:r=>r.applyMatrix3(Mh),fromReference:r=>r.applyMatrix3(vh)},[Wl]:{transfer:lt,primaries:da,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Mh),fromReference:r=>r.applyMatrix3(vh).convertLinearToSRGB()}},lp=new Set([xt,Xa]),et={enabled:!0,_workingColorSpace:xt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!lp.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Cs[e].toReference;return(0,Cs[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Cs[r].primaries},getTransfer:function(r){return r===_n?ha:Cs[r].transfer}};function ir(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function po(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Fi,ma=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fi===void 0&&(Fi=Kr("canvas")),Fi.width=e.width,Fi.height=e.height;let n=Fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*ir(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ir(t[n]/255)):t[n]=ir(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,ga=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=en(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?s.push(fo(i[a].image)):s.push(fo(i[a]))}else s=fo(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function fo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ma.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hp=0,wt=class r extends ti{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,l=1023,c=1009,o=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=en(),this.name="",this.source=new ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Wr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Mi?qe:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Wr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qe?Mi:Fu}set encoding(e){Wr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Mi?qe:_n}};wt.DEFAULT_IMAGE=null,wt.DEFAULT_MAPPING=Lu,wt.DEFAULT_ANISOTROPY=1;var rt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,o=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],y=c[2],m=c[6],_=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(f+m)<.1&&Math.abs(o+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(o+1)/2,T=(p+1)/2,C=(_+1)/2,S=(h+d)/4,b=(u+y)/4,R=(f+m)/4;return x>T&&x>C?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=S/n,s=b/n):T>C?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=S/i,s=R/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=b/s,i=R/s),this.set(n,i,s,t),this}let g=Math.sqrt((m-f)*(m-f)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(m-f)/g,this.y=(u-y)/g,this.z=(d-h)/g,this.w=Math.acos((o+p+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Wr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Mi?qe:_n),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new wt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ga(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qo=class extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,l){let c=n[i+0],o=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],f=s[a+2],y=s[a+3];if(l===0)return e[t+0]=c,e[t+1]=o,e[t+2]=h,void(e[t+3]=u);if(l===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=y);if(u!==y||c!==d||o!==p||h!==f){let m=1-l,_=c*d+o*p+h*f+u*y,g=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let C=Math.sqrt(x),S=Math.atan2(C,_*g);m=Math.sin(m*S)/C,l=Math.sin(l*S)/C}let T=l*g;if(c=c*m+d*T,o=o*m+p*T,h=h*m+f*T,u=u*m+y*T,m===1-l){let C=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=C,o*=C,h*=C,u*=C}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let l=n[i],c=n[i+1],o=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=l*f+h*u+c*p-o*d,e[t+1]=c*f+h*d+o*u-l*p,e[t+2]=o*f+h*p+l*d-c*u,e[t+3]=h*f-l*u-c*d-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(i/2),u=l(s/2),d=c(n/2),p=c(i/2),f=c(s/2);switch(a){case"XYZ":this._x=d*h*u+o*p*f,this._y=o*p*u-d*h*f,this._z=o*h*f+d*p*u,this._w=o*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+o*p*f,this._y=o*p*u-d*h*f,this._z=o*h*f-d*p*u,this._w=o*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-o*p*f,this._y=o*p*u+d*h*f,this._z=o*h*f+d*p*u,this._w=o*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-o*p*f,this._y=o*p*u+d*h*f,this._z=o*h*f-d*p*u,this._w=o*h*u+d*p*f;break;case"YZX":this._x=d*h*u+o*p*f,this._y=o*p*u+d*h*f,this._z=o*h*f-d*p*u,this._w=o*h*u-d*p*f;break;case"XZY":this._x=d*h*u-o*p*f,this._y=o*p*u-d*h*f,this._z=o*h*f+d*p*u,this._w=o*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-o)*p,this._z=(a-i)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+o)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(s-o)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(a-i)/p,this._x=(s+o)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+i*o-s*c,this._y=i*h+a*c+s*l-n*o,this._z=s*h+a*o+n*c-i*l,this._w=a*h-n*l-i*c-s*o,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,l=a*e._w+n*e._x+i*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-l*l;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let o=Math.sqrt(c),h=Math.atan2(o,l),u=Math.sin((1-t)*h)/o,d=Math.sin(t*h)/o;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*i-l*n),h=2*(l*t-s*i),u=2*(s*n-a*t);return this.x=t+c*o+a*u-l*h,this.y=n+c*h+l*o-s*u,this.z=i+c*u+s*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=i*c-s*l,this.y=s*a-n*c,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mo.copy(this).projectOnVector(e),this.sub(mo)}reflect(e){return this.sub(mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mo=new z,bh=new Yt,At=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(s,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ls.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(e.matrixWorld),this.union(Ls)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Ps.subVectors(this.max,Dr),ki.subVectors(e.a,Dr),Gi.subVectors(e.b,Dr),Hi.subVectors(e.c,Dr),Wn.subVectors(Gi,ki),Xn.subVectors(Hi,Gi),ui.subVectors(ki,Hi);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ui.z,ui.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ui.z,0,-ui.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ui.y,ui.x,0];return!!go(t,ki,Gi,Hi,Ps)&&(t=[1,0,0,0,1,0,0,0,1],!!go(t,ki,Gi,Hi,Ps)&&(Is.crossVectors(Wn,Xn),t=[Is.x,Is.y,Is.z],go(t,ki,Gi,Hi,Ps)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(un).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wn=[new z,new z,new z,new z,new z,new z,new z,new z],un=new z,Ls=new At,ki=new z,Gi=new z,Hi=new z,Wn=new z,Xn=new z,ui=new z,Dr=new z,Ps=new z,Is=new z,di=new z;function go(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){di.fromArray(r,s);let l=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),c=e.dot(di),o=t.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var up=new At,Ur=new z,yo=new z,Ht=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Ur,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(yo)),this.expandByPoint(Ur.copy(e.center).sub(yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},An=new z,xo=new z,Ns=new z,jn=new z,_o=new z,Ds=new z,vo=new z,Ti=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){xo.copy(e).add(t).multiplyScalar(.5),Ns.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(xo);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ns),l=jn.dot(this.direction),c=-jn.dot(Ns),o=jn.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*c-l,d=a*l-c,f=s*h,u>=0)if(d>=-f)if(d<=f){let y=1/h;u*=y,d*=y,p=u*(u+a*d+2*l)+d*(a*u+d+2*c)+o}else d=s,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+o;else d=-s,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+o;else d<=-f?(u=Math.max(0,-(-a*s+l)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+o):d<=f?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+o):(u=Math.max(0,-(a*s+l)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+o);else d=a>0?-s:s,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xo).addScaledVector(Ns,d),p}intersectSphere(e,t){An.subVectors(e.center,this.origin);let n=An.dot(this.direction),i=An.dot(An)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return o>=0?(n=(e.min.x-d.x)*o,i=(e.max.x-d.x)*o):(n=(e.max.x-d.x)*o,i=(e.min.x-d.x)*o),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(l=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||l>i?null:((l>n||n!=n)&&(n=l),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,i,s){_o.subVectors(t,e),Ds.subVectors(n,e),vo.crossVectors(_o,Ds);let a,l=this.direction.dot(vo);if(l>0){if(i)return null;a=1}else{if(!(l<0))return null;a=-1,l=-l}jn.subVectors(this.origin,e);let c=a*this.direction.dot(Ds.crossVectors(jn,Ds));if(c<0)return null;let o=a*this.direction.dot(_o.cross(jn));if(o<0||c+o>l)return null;let h=-a*jn.dot(vo);return h<0?null:this.at(h/l,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class r{constructor(e,t,n,i,s,a,l,c,o,h,u,d,p,f,y,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,c,o,h,u,d,p,f,y,m)}set(e,t,n,i,s,a,l,c,o,h,u,d,p,f,y,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=a,_[9]=l,_[13]=c,_[2]=o,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=f,_[11]=y,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Vi.setFromMatrixColumn(e,0).length(),s=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(i),o=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=l*h,y=l*u;t[0]=c*h,t[4]=-c*u,t[8]=o,t[1]=p+f*o,t[5]=d-y*o,t[9]=-l*c,t[2]=y-d*o,t[6]=f+p*o,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,f=o*h,y=o*u;t[0]=d+y*l,t[4]=f*l-p,t[8]=a*o,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=p*l-f,t[6]=y+d*l,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,f=o*h,y=o*u;t[0]=d-y*l,t[4]=-a*u,t[8]=f+p*l,t[1]=p+f*l,t[5]=a*h,t[9]=y-d*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=l*h,y=l*u;t[0]=c*h,t[4]=f*o-p,t[8]=d*o+y,t[1]=c*u,t[5]=y*o+d,t[9]=p*o-f,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*o,f=l*c,y=l*o;t[0]=c*h,t[4]=y-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=p*u+f,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*c,p=a*o,f=l*c,y=l*o;t[0]=c*h,t[4]=-u,t[8]=o*h,t[1]=d*u+y,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=l*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dp,e,pp)}lookAt(e,t,n){let i=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),qn.crossVectors(n,jt),qn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),qn.crossVectors(n,jt)),qn.normalize(),Us.crossVectors(jt,qn),i[0]=qn.x,i[4]=Us.x,i[8]=jt.x,i[1]=qn.y,i[5]=Us.y,i[9]=jt.y,i[2]=qn.z,i[6]=Us.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],y=n[6],m=n[10],_=n[14],g=n[3],x=n[7],T=n[11],C=n[15],S=i[0],b=i[4],R=i[8],E=i[12],U=i[1],A=i[5],M=i[9],P=i[13],I=i[2],B=i[6],F=i[10],k=i[14],O=i[3],q=i[7],W=i[11],Y=i[15];return s[0]=a*S+l*U+c*I+o*O,s[4]=a*b+l*A+c*B+o*q,s[8]=a*R+l*M+c*F+o*W,s[12]=a*E+l*P+c*k+o*Y,s[1]=h*S+u*U+d*I+p*O,s[5]=h*b+u*A+d*B+p*q,s[9]=h*R+u*M+d*F+p*W,s[13]=h*E+u*P+d*k+p*Y,s[2]=f*S+y*U+m*I+_*O,s[6]=f*b+y*A+m*B+_*q,s[10]=f*R+y*M+m*F+_*W,s[14]=f*E+y*P+m*k+_*Y,s[3]=g*S+x*U+T*I+C*O,s[7]=g*b+x*A+T*B+C*q,s[11]=g*R+x*M+T*F+C*W,s[15]=g*E+x*P+T*k+C*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-i*o*u-s*l*d+n*o*d+i*l*p-n*c*p)+e[7]*(+t*c*p-t*o*d+s*a*d-i*a*p+i*o*h-s*c*h)+e[11]*(+t*o*u-t*l*p-s*a*u+n*a*p+s*l*h-n*o*h)+e[15]*(-i*l*h-t*c*u+t*l*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],y=e[13],m=e[14],_=e[15],g=u*m*o-y*d*o+y*c*p-l*m*p-u*c*_+l*d*_,x=f*d*o-h*m*o-f*c*p+a*m*p+h*c*_-a*d*_,T=h*y*o-f*u*o+f*l*p-a*y*p-h*l*_+a*u*_,C=f*u*c-h*y*c-f*l*d+a*y*d+h*l*m-a*u*m,S=t*g+n*x+i*T+s*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/S;return e[0]=g*b,e[1]=(y*d*s-u*m*s-y*i*p+n*m*p+u*i*_-n*d*_)*b,e[2]=(l*m*s-y*c*s+y*i*o-n*m*o-l*i*_+n*c*_)*b,e[3]=(u*c*s-l*d*s-u*i*o+n*d*o+l*i*p-n*c*p)*b,e[4]=x*b,e[5]=(h*m*s-f*d*s+f*i*p-t*m*p-h*i*_+t*d*_)*b,e[6]=(f*c*s-a*m*s-f*i*o+t*m*o+a*i*_-t*c*_)*b,e[7]=(a*d*s-h*c*s+h*i*o-t*d*o-a*i*p+t*c*p)*b,e[8]=T*b,e[9]=(f*u*s-h*y*s-f*n*p+t*y*p+h*n*_-t*u*_)*b,e[10]=(a*y*s-f*l*s+f*n*o-t*y*o-a*n*_+t*l*_)*b,e[11]=(h*l*s-a*u*s-h*n*o+t*u*o+a*n*p-t*l*p)*b,e[12]=C*b,e[13]=(h*y*i-f*u*i+f*n*d-t*y*d-h*n*m+t*u*m)*b,e[14]=(f*l*i-a*y*i-f*n*c+t*y*c+a*n*m-t*l*m)*b,e[15]=(a*u*i-h*l*i+h*n*c-t*u*c-a*n*d+t*l*d)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,l=e.y,c=e.z,o=s*a,h=s*l;return this.set(o*a+n,o*l-i*c,o*c+i*l,0,o*l+i*c,h*l+n,h*c-i*a,0,o*c-i*l,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,o=s+s,h=a+a,u=l+l,d=s*o,p=s*h,f=s*u,y=a*h,m=a*u,_=l*u,g=c*o,x=c*h,T=c*u,C=n.x,S=n.y,b=n.z;return i[0]=(1-(y+_))*C,i[1]=(p+T)*C,i[2]=(f-x)*C,i[3]=0,i[4]=(p-T)*S,i[5]=(1-(d+_))*S,i[6]=(m+g)*S,i[7]=0,i[8]=(f+x)*b,i[9]=(m-g)*b,i[10]=(1-(d+y))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Vi.set(i[0],i[1],i[2]).length(),a=Vi.set(i[4],i[5],i[6]).length(),l=Vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],dn.copy(this);let c=1/s,o=1/a,h=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=o,dn.elements[5]*=o,dn.elements[6]*=o,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,t.setFromRotationMatrix(dn),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,a,l=2e3){let c=this.elements,o=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(l===cr)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(l!==pa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);p=-a/(a-s),f=-a*s/(a-s)}return c[0]=o,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,l=2e3){let c=this.elements,o=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*o,p=(n+i)*h,f,y;if(l===cr)f=(a+s)*u,y=-2*u;else{if(l!==pa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);f=s*u,y=-1*u}return c[0]=2*o,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vi=new z,dn=new Be,dp=new z(0,0,0),pp=new z(1,1,1),qn=new z,Us=new z,jt=new z,Sh=new Be,Th=new Yt,xa=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],l=i[8],c=i[1],o=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xa.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},fp=0,wh=new z,Wi=new Yt,En=new Be,Os=new z,Or=new z,mp=new z,gp=new Yt,Ah=new z(1,0,0),Eh=new z(0,1,0),Rh=new z(0,0,1),yp={type:"added"},xp={type:"removed"},ut=class r extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=en(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new z,t=new xa,n=new Yt,i=new z(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new je}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return wh.copy(e).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Os.copy(e):Os.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(Or,Os,this.up):En.lookAt(Os,Or,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Wi.setFromRotationMatrix(En),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(yp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let l=i[s];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(s(e.materials,this.material[c]));i.material=l}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];i.animations.push(s(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ut.DEFAULT_UP=new z(0,1,0),ut.DEFAULT_MATRIX_AUTO_UPDATE=!0,ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new z,Rn=new z,Mo=new z,Cn=new z,Xi=new z,ji=new z,Ch=new z,bo=new z,So=new z,To=new z,zs=!1,yi=class r{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pn.subVectors(e,t),i.cross(pn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){pn.subVectors(i,t),Rn.subVectors(n,t),Mo.subVectors(e,t);let a=pn.dot(pn),l=pn.dot(Rn),c=pn.dot(Mo),o=Rn.dot(Rn),h=Rn.dot(Mo),u=a*o-l*l;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(o*c-l*h)*d,f=(a*h-l*c)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Cn)!==null&&Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getUV(e,t,n,i,s,a,l,c){return zs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zs=!0),this.getInterpolation(e,t,n,i,s,a,l,c)}static getInterpolation(e,t,n,i,s,a,l,c){return this.getBarycoord(e,t,n,i,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Cn.x),c.addScaledVector(a,Cn.y),c.addScaledVector(l,Cn.z),c)}static isFrontFacing(e,t,n,i){return pn.subVectors(n,t),Rn.subVectors(e,t),pn.cross(Rn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),.5*pn.cross(Rn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return zs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zs=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,l;Xi.subVectors(i,n),ji.subVectors(s,n),bo.subVectors(e,n);let c=Xi.dot(bo),o=ji.dot(bo);if(c<=0&&o<=0)return t.copy(n);So.subVectors(e,i);let h=Xi.dot(So),u=ji.dot(So);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*o;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Xi,a);To.subVectors(e,s);let p=Xi.dot(To),f=ji.dot(To);if(f>=0&&p<=f)return t.copy(s);let y=p*o-c*f;if(y<=0&&o>=0&&f<=0)return l=o/(o-f),t.copy(n).addScaledVector(ji,l);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Ch.subVectors(s,i),l=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(Ch,l);let _=1/(m+y+d);return a=y*_,l=d*_,t.copy(n).addScaledVector(Xi,a).addScaledVector(ji,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function wo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Ko(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=wo(a,s,e+1/3),this.g=wo(a,s,e),this.b=wo(a,s,e-1/3)}return et.toWorkingColorSpace(this,i),this}setStyle(e,t=qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qe){let n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qe){return et.fromWorkingColorSpace(Lt.copy(this),e),65536*Math.round(gt(255*Lt.r,0,255))+256*Math.round(gt(255*Lt.g,0,255))+Math.round(gt(255*Lt.b,0,255))}getHexString(e=qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Lt.copy(this),t);let n=Lt.r,i=Lt.g,s=Lt.b,a=Math.max(n,i,s),l=Math.min(n,i,s),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=qe){et.fromWorkingColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,i=Lt.b;return e!==qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(Bs);let n=Vr(Yn.h,Bs.h,t),i=Vr(Yn.s,Bs.s,t),s=Vr(Yn.l,Bs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Oe;Oe.NAMES=Hu;var _p=0,Zt=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=en(),this.name="",this.type="Material",this.blending=1,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let l in s){let c=s[l];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},at=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zm=vp();function vp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):o<-14?(n[c]=1024>>-o-14,n[256|c]=1024>>-o-14|32768,i[c]=-o-1,i[256|c]=-o-1):o<=15?(n[c]=o+15<<10,n[256|c]=o+15<<10|32768,i[c]=13,i[256|c]=13):o<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,h=0;for(;(8388608&o)==0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,s[c]=o|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:l}}var ft=new z,Fs=new pe,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fs.fromBufferAttribute(this,t),Fs.applyMatrix3(e),this.setXY(t,Fs.x,Fs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yo&&(e.usage=this.usage),e}};var _a=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var va=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Mp=0,Qt=new Be,Ao=new ut,qi=new z,qt=new At,zr=new At,Mt=new z,Je=class r extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=en(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gu(e)?va:_a)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return Ao.lookAt(e),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ue(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new At);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new z,1/0);if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];zr.setFromBufferAttribute(l),this.morphTargetsRelative?(Mt.addVectors(qt.min,zr.min),qt.expandByPoint(Mt),Mt.addVectors(qt.max,zr.max),qt.expandByPoint(Mt)):(qt.expandByPoint(zr.min),qt.expandByPoint(zr.max))}qt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Mt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Mt));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)Mt.fromBufferAttribute(l,o),c&&(qi.fromBufferAttribute(e,o),Mt.add(qi)),i=Math.max(i,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,l=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*l),4));let c=this.getAttribute("tangent").array,o=[],h=[];for(let U=0;U<l;U++)o[U]=new z,h[U]=new z;let u=new z,d=new z,p=new z,f=new pe,y=new pe,m=new pe,_=new z,g=new z;function x(U,A,M){u.fromArray(i,3*U),d.fromArray(i,3*A),p.fromArray(i,3*M),f.fromArray(a,2*U),y.fromArray(a,2*A),m.fromArray(a,2*M),d.sub(u),p.sub(u),y.sub(f),m.sub(f);let P=1/(y.x*m.y-m.x*y.y);isFinite(P)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(P),g.copy(p).multiplyScalar(y.x).addScaledVector(d,-m.x).multiplyScalar(P),o[U].add(_),o[A].add(_),o[M].add(_),h[U].add(g),h[A].add(g),h[M].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let U=0,A=T.length;U<A;++U){let M=T[U],P=M.start;for(let I=P,B=P+M.count;I<B;I+=3)x(n[I+0],n[I+1],n[I+2])}let C=new z,S=new z,b=new z,R=new z;function E(U){b.fromArray(s,3*U),R.copy(b);let A=o[U];C.copy(A),C.sub(b.multiplyScalar(b.dot(A))).normalize(),S.crossVectors(R,A);let M=S.dot(h[U])<0?-1:1;c[4*U]=C.x,c[4*U+1]=C.y,c[4*U+2]=C.z,c[4*U+3]=M}for(let U=0,A=T.length;U<A;++U){let M=T[U],P=M.start;for(let I=P,B=P+M.count;I<B;I+=3)E(n[I+0]),E(n[I+1]),E(n[I+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new z,s=new z,a=new z,l=new z,c=new z,o=new z,h=new z,u=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,y),o.fromBufferAttribute(n,m),l.add(h),c.add(h),o.add(h),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,o.x,o.y,o.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,u=l.normalized,d=new o.constructor(c.length*h),p=0,f=0;for(let y=0,m=c.length;y<m;y++){p=l.isInterleavedBufferAttribute?c[y]*l.data.stride+l.offset:c[y]*h;for(let _=0;_<h;_++)d[f++]=o[p++]}return new yt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let l in i){let c=e(i[l],n);t.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let c=[],o=s[l];for(let h=0,u=o.length;h<u;h++){let d=e(o[h],n);c.push(d)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,d=o.length;u<d;u++){let p=o[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let o in i){let h=i[o];this.setAttribute(o,h.clone(t))}let s=e.morphAttributes;for(let o in s){let h=[],u=s[o];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lh=new Be,pi=new Ti,ks=new Ht,Ph=new z,Yi=new z,Zi=new z,Ki=new z,Eo=new z,Gs=new z,Hs=new pe,Vs=new pe,Ws=new pe,Ih=new z,Nh=new z,Dh=new z,Xs=new z,js=new z,Re=class extends ut{constructor(e=new Je,t=new at){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(s&&l){Gs.set(0,0,0);for(let c=0,o=s.length;c<o;c++){let h=l[c],u=s[c];h!==0&&(Eo.fromBufferAttribute(u,e),a?Gs.addScaledVector(Eo,h):Gs.addScaledVector(Eo.sub(t),h))}t.add(Gs)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(s),pi.copy(e.ray).recast(e.near),ks.containsPoint(pi.origin)===!1&&(pi.intersectSphere(ks,Ph)===null||pi.origin.distanceToSquared(Ph)>(e.far-e.near)**2))return;Lh.copy(s).invert(),pi.copy(e.ray).applyMatrix4(Lh),n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,pi)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,o=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],_=a[m.materialIndex];for(let g=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));g<x;g+=3)i=qs(this,_,e,n,o,h,u,l.getX(g),l.getX(g+1),l.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);f<y;f+=3)i=qs(this,a,e,n,o,h,u,l.getX(f),l.getX(f+1),l.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],_=a[m.materialIndex];for(let g=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));g<x;g+=3)i=qs(this,_,e,n,o,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);f<y;f+=3)i=qs(this,a,e,n,o,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function qs(r,e,t,n,i,s,a,l,c,o){r.getVertexPosition(l,Yi),r.getVertexPosition(c,Zi),r.getVertexPosition(o,Ki);let h=(function(u,d,p,f,y,m,_,g){let x;if(x=d.side===Gt?f.intersectTriangle(_,m,y,!0,g):f.intersectTriangle(y,m,_,d.side===bn,g),x===null)return null;js.copy(g),js.applyMatrix4(u.matrixWorld);let T=p.ray.origin.distanceTo(js);return T<p.near||T>p.far?null:{distance:T,point:js.clone(),object:u}})(r,e,t,n,Yi,Zi,Ki,Xs);if(h){i&&(Hs.fromBufferAttribute(i,l),Vs.fromBufferAttribute(i,c),Ws.fromBufferAttribute(i,o),h.uv=yi.getInterpolation(Xs,Yi,Zi,Ki,Hs,Vs,Ws,new pe)),s&&(Hs.fromBufferAttribute(s,l),Vs.fromBufferAttribute(s,c),Ws.fromBufferAttribute(s,o),h.uv1=yi.getInterpolation(Xs,Yi,Zi,Ki,Hs,Vs,Ws,new pe),h.uv2=h.uv1),a&&(Ih.fromBufferAttribute(a,l),Nh.fromBufferAttribute(a,c),Dh.fromBufferAttribute(a,o),h.normal=yi.getInterpolation(Xs,Yi,Zi,Ki,Ih,Nh,Dh,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:c,c:o,normal:new z,materialIndex:0};yi.getNormal(Yi,Zi,Ki,u.normal),h.face=u}return h}var It=class r extends Je{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let l=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],o=[],h=[],u=[],d=0,p=0;function f(y,m,_,g,x,T,C,S,b,R,E){let U=T/b,A=C/R,M=T/2,P=C/2,I=S/2,B=b+1,F=R+1,k=0,O=0,q=new z;for(let W=0;W<F;W++){let Y=W*A-P;for(let ue=0;ue<B;ue++){let N=ue*U-M;q[y]=N*g,q[m]=Y*x,q[_]=I,o.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[_]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(ue/b),u.push(1-W/R),k+=1}}for(let W=0;W<R;W++)for(let Y=0;Y<b;Y++){let ue=d+Y+B*W,N=d+Y+B*(W+1),L=d+(Y+1)+B*(W+1),$=d+(Y+1)+B*W;c.push(ue,N,$),c.push(N,L,$),O+=6}l.addGroup(p,O,E),p+=O,d+=k}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Bt(r){let e={};for(let t=0;t<r.length;t++){let n=ur(r[t]);for(let i in n)e[i]=n[i]}return e}function Vu(r){return r.getRenderTarget()===null?r.outputColorSpace:et.workingColorSpace}var bp={clone:ur,merge:Bt},On=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$r=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=cr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mt=class extends $r{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*hr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*nr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*hr*Math.atan(Math.tan(.5*nr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*nr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/o,i*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,el=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mt(Ji,1,e,t);i.layers=this.layers,this.add(i);let s=new mt(Ji,1,e,t);s.layers=this.layers,this.add(s);let a=new mt(Ji,1,e,t);a.layers=this.layers,this.add(a);let l=new mt(Ji,1,e,t);l.layers=this.layers,this.add(l);let c=new mt(Ji,1,e,t);c.layers=this.layers,this.add(c);let o=new mt(Ji,1,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,l,c]=t;for(let o of t)this.remove(o);if(e===cr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==pa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,c,o,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,o),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ma=class extends wt{constructor(e,t,n,i,s,a,l,c,o,h){super(e=e!==void 0?e:[],t=t!==void 0?t:sr,n,i,s,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Wr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Mi?qe:_n),this.texture=new Ma(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new It(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:0});s.uniforms.tEquirect.value=t;let a=new Re(i,s),l=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Pt),new el(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ro=new z,Sp=new z,Tp=new je,In=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ro.subVectors(n,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ro),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tp.getNormalMatrix(e),i=this.coplanarPoint(Ro).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new Ht,Ys=new z,dr=class{constructor(e=new In,t=new In,n=new In,i=new In,s=new In,a=new In){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],l=i[2],c=i[3],o=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],y=i[10],m=i[11],_=i[12],g=i[13],x=i[14],T=i[15];if(n[0].setComponents(c-s,d-o,m-p,T-_).normalize(),n[1].setComponents(c+s,d+o,m+p,T+_).normalize(),n[2].setComponents(c+a,d+h,m+f,T+g).normalize(),n[3].setComponents(c-a,d-h,m-f,T-g).normalize(),n[4].setComponents(c-l,d-u,m-y,T-x).normalize(),t===cr)n[5].setComponents(c+l,d+u,m+y,T+x).normalize();else{if(t!==pa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(l,u,y,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ys.x=i.normal.x>0?e.max.x:e.min.x,Ys.y=i.normal.y>0?e.max.y:e.min.y,Ys.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wu(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function wp(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let l=n.get(i);return void((!l||l.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(l,c){let o=l.array,h=l.usage,u=o.byteLength,d=r.createBuffer(),p;if(r.bindBuffer(c,d),r.bufferData(c,o,h),l.onUploadCallback(),o instanceof Float32Array)p=r.FLOAT;else if(o instanceof Uint16Array)if(l.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=r.SHORT;else if(o instanceof Uint32Array)p=r.UNSIGNED_INT;else if(o instanceof Int32Array)p=r.INT;else if(o instanceof Int8Array)p=r.BYTE;else if(o instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);p=r.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:u}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(l,c,o){let h=c.array,u=c._updateRange,d=c.updateRanges;if(r.bindBuffer(o,l),u.count===-1&&d.length===0&&r.bufferSubData(o,0,h),d.length!==0){for(let p=0,f=d.length;p<f;p++){let y=d[p];t?r.bufferSubData(o,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):r.bufferSubData(o,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}c.clearUpdateRanges()}u.count!==-1&&(t?r.bufferSubData(o,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):r.bufferSubData(o,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),c.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var Nt=class r extends Je{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,l=Math.floor(n),c=Math.floor(i),o=l+1,h=c+1,u=e/l,d=t/c,p=[],f=[],y=[],m=[];for(let _=0;_<h;_++){let g=_*d-a;for(let x=0;x<o;x++){let T=x*u-s;f.push(T,-g,0),y.push(0,0,1),m.push(x/l),m.push(1-_/c)}}for(let _=0;_<c;_++)for(let g=0;g<l;g++){let x=g+o*_,T=g+o*(_+1),C=g+1+o*(_+1),S=g+1+o*_;p.push(x,T,S),p.push(T,C,S)}this.setIndex(p),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Xe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},be={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},xn={basic:{uniforms:Bt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Bt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Bt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Bt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Bt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Bt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Bt([be.points,be.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Bt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Bt([be.common,be.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Bt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Bt([be.sprite,be.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Bt([be.common,be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Bt([be.lights,be.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};xn.physical={uniforms:Bt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Zs={r:0,b:0,g:0};function Ap(r,e,t,n,i,s,a){let l=new Oe(0),c,o,h=s===!0?0:1,u=null,d=0,p=null;function f(y,m){y.getRGB(Zs,Vu(r)),n.buffers.color.setClear(Zs.r,Zs.g,Zs.b,m,a)}return{getClearColor:function(){return l},setClearColor:function(y,m=1){l.set(y),h=m,f(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,f(l,h)},render:function(y,m){let _=!1,g=m.isScene===!0?m.background:null;g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g===null?f(l,h):g&&g.isColor&&(f(g,1),_=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Va)?(o===void 0&&(o=new Re(new It(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:ur(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(T,C,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=g,o.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,o.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,o.material.toneMapped=et.getTransfer(g.colorSpace)!==lt,u===g&&d===g.version&&p===r.toneMapping||(o.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),o.layers.enableAll(),y.unshift(o,o.geometry,o.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Re(new Nt(2,2),new On({name:"BackgroundMaterial",uniforms:ur(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=et.getTransfer(g.colorSpace)!==lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}}}function Ep(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,l={},c=p(null),o=c,h=!1;function u(C){return n.isWebGL2?r.bindVertexArray(C):s.bindVertexArrayOES(C)}function d(C){return n.isWebGL2?r.deleteVertexArray(C):s.deleteVertexArrayOES(C)}function p(C){let S=[],b=[],R=[];for(let E=0;E<i;E++)S[E]=0,b[E]=0,R[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:b,attributeDivisors:R,object:C,attributes:{},index:null}}function f(){let C=o.newAttributes;for(let S=0,b=C.length;S<b;S++)C[S]=0}function y(C){m(C,0)}function m(C,S){let b=o.newAttributes,R=o.enabledAttributes,E=o.attributeDivisors;b[C]=1,R[C]===0&&(r.enableVertexAttribArray(C),R[C]=1),E[C]!==S&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,S),E[C]=S)}function _(){let C=o.newAttributes,S=o.enabledAttributes;for(let b=0,R=S.length;b<R;b++)S[b]!==C[b]&&(r.disableVertexAttribArray(b),S[b]=0)}function g(C,S,b,R,E,U,A){A===!0?r.vertexAttribIPointer(C,S,b,E,U):r.vertexAttribPointer(C,S,b,R,E,U)}function x(){T(),h=!0,o!==c&&(o=c,u(o.object))}function T(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(C,S,b,R,E){let U=!1;if(a){let A=(function(M,P,I){let B=I.wireframe===!0,F=l[M.id];F===void 0&&(F={},l[M.id]=F);let k=F[P.id];k===void 0&&(k={},F[P.id]=k);let O=k[B];return O===void 0&&(O=p(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),k[B]=O),O})(R,b,S);o!==A&&(o=A,u(o.object)),U=(function(M,P,I,B){let F=o.attributes,k=P.attributes,O=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let Y=F[W],ue=k[W];if(ue===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),Y===void 0||Y.attribute!==ue||ue&&Y.data!==ue.data)return!0;O++}return o.attributesNum!==O||o.index!==B})(C,R,b,E),U&&(function(M,P,I,B){let F={},k=P.attributes,O=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let Y=k[W];Y===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));let ue={};ue.attribute=Y,Y&&Y.data&&(ue.data=Y.data),F[W]=ue,O++}o.attributes=F,o.attributesNum=O,o.index=B})(C,R,b,E)}else{let A=S.wireframe===!0;o.geometry===R.id&&o.program===b.id&&o.wireframe===A||(o.geometry=R.id,o.program=b.id,o.wireframe=A,U=!0)}E!==null&&t.update(E,r.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,(function(A,M,P,I){if(n.isWebGL2===!1&&(A.isInstancedMesh||I.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let B=I.attributes,F=P.getAttributes(),k=M.defaultAttributeValues;for(let O in F){let q=F[O];if(q.location>=0){let W=B[O];if(W===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let Y=W.normalized,ue=W.itemSize,N=t.get(W);if(N===void 0)continue;let L=N.buffer,$=N.type,ae=N.bytesPerElement,G=n.isWebGL2===!0&&($===r.INT||$===r.UNSIGNED_INT||W.gpuType===Pu);if(W.isInterleavedBufferAttribute){let oe=W.data,K=oe.stride,J=W.offset;if(oe.isInstancedInterleavedBuffer){for(let te=0;te<q.locationSize;te++)m(q.location+te,oe.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let te=0;te<q.locationSize;te++)y(q.location+te);r.bindBuffer(r.ARRAY_BUFFER,L);for(let te=0;te<q.locationSize;te++)g(q.location+te,ue/q.locationSize,$,Y,K*ae,(J+ue/q.locationSize*te)*ae,G)}else{if(W.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe,W.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let oe=0;oe<q.locationSize;oe++)y(q.location+oe);r.bindBuffer(r.ARRAY_BUFFER,L);for(let oe=0;oe<q.locationSize;oe++)g(q.location+oe,ue/q.locationSize,$,Y,ue*ae,ue/q.locationSize*oe*ae,G)}}else if(k!==void 0){let Y=k[O];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(q.location,Y);break;case 3:r.vertexAttrib3fv(q.location,Y);break;case 4:r.vertexAttrib4fv(q.location,Y);break;default:r.vertexAttrib1fv(q.location,Y)}}}}_()})(C,S,b,R),E!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))},reset:x,resetDefaultState:T,dispose:function(){x();for(let C in l){let S=l[C];for(let b in S){let R=S[b];for(let E in R)d(R[E].object),delete R[E];delete S[b]}delete l[C]}},releaseStatesOfGeometry:function(C){if(l[C.id]===void 0)return;let S=l[C.id];for(let b in S){let R=S[b];for(let E in R)d(R[E].object),delete R[E];delete S[b]}delete l[C.id]},releaseStatesOfProgram:function(C){for(let S in l){let b=l[S];if(b[C.id]===void 0)continue;let R=b[C.id];for(let E in R)d(R[E].object),delete R[E];delete b[C.id]}},initAttributes:f,enableAttribute:y,disableUnusedAttributes:_}}function Rp(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,l){r.drawArrays(s,a,l),t.update(l,s,1)},this.renderInstances=function(a,l,c){if(c===0)return;let o,h;if(i)o=r,h="drawArraysInstanced";else if(o=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",o===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");o[h](s,a,l,c),t.update(l,s,c)},this.renderMultiDraw=function(a,l,c){if(c===0)return;let o=e.get("WEBGL_multi_draw");if(o===null)for(let h=0;h<c;h++)this.render(a[h],l[h]);else{o.multiDrawArraysWEBGL(s,a,0,l,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,s,1)}}}function Cp(r,e,t){let n;function i(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=i(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=s||e.has("WEBGL_draw_buffers"),o=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),g=u>0,x=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:o,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:g,floatFragmentTextures:x,floatVertexTextures:g&&x,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Lp(r){let e=this,t=null,n=0,i=!1,s=!1,a=new In,l=new je,c={value:null,needsUpdate:!1};function o(h,u,d,p){let f=h!==null?h.length:0,y=null;if(f!==0){if(y=c.value,p!==!0||y===null){let m=d+4*f,_=u.matrixWorldInverse;l.getNormalMatrix(_),(y===null||y.length<m)&&(y=new Float32Array(m));for(let g=0,x=d;g!==f;++g,x+=4)a.copy(h[g]).applyMatrix4(_,l),a.normal.toArray(y,x),y[x+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,o(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=o(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,y=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!y)s?o(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=s?0:n,g=4*_,x=m.clippingState||null;c.value=x,x=o(p,u,g,d);for(let T=0;T!==g;++T)x[T]=t[T];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=_}}}function Pp(r){let e=new WeakMap;function t(i,s){return s===jo?i.mapping=sr:s===qo&&(i.mapping=ar),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===jo||s===qo){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let l=new tl(a.height/2);return l.fromEquirectangularTexture(r,i),e.set(i,l),i.addEventListener("dispose",n),t(l.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var pr=class extends $r{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,l=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=o*this.view.offsetX,a=s+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=[.125,.215,.35,.446,.526,.582],Br=20,Co=new pr,Oh=new Oe,Lo=null,Po=0,Io=0,mi=(1+Math.sqrt(5))/2,$i=1/mi,zh=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,mi,$i),new z(0,mi,-$i),new z($i,0,mi),new z(-$i,0,mi),new z(mi,$i,0),new z(-mi,$i,0)],ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Lo=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Po,Io),e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:Zr,format:mn,colorSpace:xt,depthBuffer:!1},i=Bh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let l=[],c=[],o=[],h=a,u=a-4+1+Uh.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let f=1/p;d>a-4?f=Uh[d-a+4-1]:d===0&&(f=0),o.push(f);let y=1/(p-2),m=-y,_=1+y,g=[m,m,_,m,_,_,m,m,_,_,m,_],x=6,T=6,C=3,S=2,b=1,R=new Float32Array(C*T*x),E=new Float32Array(S*T*x),U=new Float32Array(b*T*x);for(let M=0;M<x;M++){let P=M%3*2/3-1,I=M>2?0:-1,B=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];R.set(B,C*T*M),E.set(g,S*T*M);let F=[M,M,M,M,M,M];U.set(F,b*T*M)}let A=new Je;A.setAttribute("position",new yt(R,C)),A.setAttribute("uv",new yt(E,S)),A.setAttribute("faceIndex",new yt(U,b)),l.push(A),h>4&&h--}return{lodPlanes:l,sizeLods:c,sigmas:o}})(s)),this._blurMaterial=(function(a,l,c){let o=new Float32Array(Br),h=new z(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/l,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,Co)}_sceneToCubeUV(e,t,n,i){let s=new mt(90,1,t,n),a=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,o=c.autoClear,h=c.toneMapping;c.getClearColor(Oh),c.toneMapping=Qn,c.autoClear=!1;let u=new at({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),d=new Re(new It,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Oh),p=!0);for(let y=0;y<6;y++){let m=y%3;m===0?(s.up.set(0,a[y],0),s.lookAt(l[y],0,0)):m===1?(s.up.set(0,0,a[y]),s.lookAt(0,l[y],0)):(s.up.set(0,a[y],0),s.lookAt(0,0,l[y]));let _=this._cubeSize;Ks(i,m*_,y>2?_:0,_,_),c.setRenderTarget(i),p&&c.render(d,s),c.render(e,s)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=h,c.autoClear=o,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===sr||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Re(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let l=this._cubeSize;Ks(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Co)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=zh[(i-1)%zh.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,l){let c=this._renderer,o=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Re(this._lodPlanes[i],o),u=o.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,y=isFinite(s)?1+Math.floor(3*f):Br;y>Br&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let m=[],_=0;for(let T=0;T<Br;++T){let C=T/f,S=Math.exp(-C*C/2);m.push(S),T===0?_+=S:T<y&&(_+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=m,u.latitudinal.value=a==="latitudinal",l&&(u.poleAxis.value=l);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-n;let x=this._sizeLods[i];Ks(t,3*x*(i>g-4?i-g+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(h,Co)}};function Bh(r,e,t){let n=new Un(r,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ks(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Fh(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function kh(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function Ip(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===jo||s===qo,l=s===sr||s===ar;if(a||l){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let c=e.get(i);return t===null&&(t=new ba(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),e.set(i,c),c.texture}if(e.has(i))return e.get(i).texture;{let c=i.image;if(a&&c&&c.height>0||l&&c&&(function(o){let h=0,u=6;for(let d=0;d<u;d++)o[d]!==void 0&&h++;return h===u})(c)){t===null&&(t=new ba(r));let o=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,o),i.addEventListener("dispose",n),o.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Np(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Dp(r,e,t,n){let i={},s=new WeakMap;function a(c){let o=c.target;o.index!==null&&e.remove(o.index);for(let u in o.attributes)e.remove(o.attributes[u]);for(let u in o.morphAttributes){let d=o.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}o.removeEventListener("dispose",a),delete i[o.id];let h=s.get(o);h&&(e.remove(h),s.delete(o)),n.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,t.memory.geometries--}function l(c){let o=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let y=h.array;d=h.version;for(let m=0,_=y.length;m<_;m+=3){let g=y[m+0],x=y[m+1],T=y[m+2];o.push(g,x,x,T,T,g)}}else{if(u===void 0)return;{let y=u.array;d=u.version;for(let m=0,_=y.length/3-1;m<_;m+=3){let g=m+0,x=m+1,T=m+2;o.push(g,x,x,T,T,g)}}}let p=new(Gu(o)?va:_a)(o,1);p.version=d;let f=s.get(c);f&&e.remove(f),s.set(c,p)}return{get:function(c,o){return i[o.id]===!0||(o.addEventListener("dispose",a),i[o.id]=!0,t.memory.geometries++),o},update:function(c){let o=c.attributes;for(let u in o)e.update(o[u],r.ARRAY_BUFFER);let h=c.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let o=s.get(c);if(o){let h=c.index;h!==null&&o.version<h.version&&l(c)}else l(c);return s.get(c)}}}function Up(r,e,t,n){let i=n.isWebGL2,s,a,l;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,l=c.bytesPerElement},this.render=function(c,o){r.drawElements(s,o,a,c*l),t.update(o,s,1)},this.renderInstances=function(c,o,h){if(h===0)return;let u,d;if(i)u=r,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](s,o,a,c*l,h),t.update(o,s,h)},this.renderMultiDraw=function(c,o,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(c[d]/l,o[d]);else{u.multiDrawElementsWEBGL(s,o,0,a,c,0,h);let d=0;for(let p=0;p<h;p++)d+=o[p];t.update(d,s,1)}}}function Op(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function zp(r,e){return r[0]-e[0]}function Bp(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Fp(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new rt,l=[];for(let c=0;c<8;c++)l[c]=[c,0];return{update:function(c,o,h){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=s.get(o);if(f===void 0||f.count!==p){let P=function(){A.dispose(),s.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,T=o.morphAttributes.position||[],C=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;_===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let R=o.attributes.position.count*b,E=1;R>e.maxTextureSize&&(E=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let U=new Float32Array(R*E*4*p),A=new ya(U,R,E,p);A.type=Nn,A.needsUpdate=!0;let M=4*b;for(let I=0;I<p;I++){let B=T[I],F=C[I],k=S[I],O=R*E*4*I;for(let q=0;q<B.count;q++){let W=q*M;_===!0&&(a.fromBufferAttribute(B,q),U[O+W+0]=a.x,U[O+W+1]=a.y,U[O+W+2]=a.z,U[O+W+3]=0),g===!0&&(a.fromBufferAttribute(F,q),U[O+W+4]=a.x,U[O+W+5]=a.y,U[O+W+6]=a.z,U[O+W+7]=0),x===!0&&(a.fromBufferAttribute(k,q),U[O+W+8]=a.x,U[O+W+9]=a.y,U[O+W+10]=a.z,U[O+W+11]=k.itemSize===4?a.w:1)}}f={count:p,texture:A,size:new pe(R,E)},s.set(o,f),o.addEventListener("dispose",P)}let y=0;for(let _=0;_<u.length;_++)y+=u[_];let m=o.morphTargetsRelative?1:1-y;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",u),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let d=u===void 0?0:u.length,p=n[o.id];if(p===void 0||p.length!==d){p=[];for(let g=0;g<d;g++)p[g]=[g,0];n[o.id]=p}for(let g=0;g<d;g++){let x=p[g];x[0]=g,x[1]=u[g]}p.sort(Bp);for(let g=0;g<8;g++)g<d&&p[g][1]?(l[g][0]=p[g][0],l[g][1]=p[g][1]):(l[g][0]=Number.MAX_SAFE_INTEGER,l[g][1]=0);l.sort(zp);let f=o.morphAttributes.position,y=o.morphAttributes.normal,m=0;for(let g=0;g<8;g++){let x=l[g],T=x[0],C=x[1];T!==Number.MAX_SAFE_INTEGER&&C?(f&&o.getAttribute("morphTarget"+g)!==f[T]&&o.setAttribute("morphTarget"+g,f[T]),y&&o.getAttribute("morphNormal"+g)!==y[T]&&o.setAttribute("morphNormal"+g,y[T]),i[g]=C,m+=C):(f&&o.hasAttribute("morphTarget"+g)===!0&&o.deleteAttribute("morphTarget"+g),y&&o.hasAttribute("morphNormal"+g)===!0&&o.deleteAttribute("morphNormal"+g),i[g]=0)}let _=o.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",_),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function kp(r,e,t,n){let i=new WeakMap;function s(a){let l=a.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(a){let l=n.render.frame,c=a.geometry,o=e.get(a,c);if(i.get(o)!==l&&(e.update(o),i.set(o,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==l&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,l))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return o},dispose:function(){i=new WeakMap}}}var Sa=class extends wt{constructor(e,t,n,i,s,a,l,c,o,h){if((h=h!==void 0?h:vi)!==vi&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vi&&(n=Jn),n===void 0&&h===or&&(n=_i),super(null,i,s,a,l,c,h,n,o),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Tt,this.minFilter=c!==void 0?c:Tt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xu=new wt,ju=new Sa(1,1);ju.compareFunction=515;var qu=new ya,Yu=new Qo,Zu=new Ma,Gh=[],Hh=[],Vh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function br(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Gh[i];if(s===void 0&&(s=new Float32Array(i),Gh[i]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,r[a].toArray(s,l)}return s}function _t(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function vt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ja(r,e){let t=Hh[e];t===void 0&&(t=new Int32Array(e),Hh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Gp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Hp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;r.uniform2fv(this.addr,e),vt(t,e)}}function Vp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;r.uniform3fv(this.addr,e),vt(t,e)}}function Wp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;r.uniform4fv(this.addr,e),vt(t,e)}}function Xp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Xh.set(n),r.uniformMatrix2fv(this.addr,!1,Xh),vt(t,n)}}function jp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Wh.set(n),r.uniformMatrix3fv(this.addr,!1,Wh),vt(t,n)}}function qp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Vh.set(n),r.uniformMatrix4fv(this.addr,!1,Vh),vt(t,n)}}function Yp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Zp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;r.uniform2iv(this.addr,e),vt(t,e)}}function Kp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;r.uniform3iv(this.addr,e),vt(t,e)}}function Jp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;r.uniform4iv(this.addr,e),vt(t,e)}}function $p(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Qp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;r.uniform2uiv(this.addr,e),vt(t,e)}}function ef(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;r.uniform3uiv(this.addr,e),vt(t,e)}}function tf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;r.uniform4uiv(this.addr,e),vt(t,e)}}function nf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?ju:Xu;t.setTexture2D(e||s,i)}function rf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Yu,i)}function sf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zu,i)}function af(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qu,i)}function of(r,e){r.uniform1fv(this.addr,e)}function lf(r,e){let t=br(e,this.size,2);r.uniform2fv(this.addr,t)}function cf(r,e){let t=br(e,this.size,3);r.uniform3fv(this.addr,t)}function hf(r,e){let t=br(e,this.size,4);r.uniform4fv(this.addr,t)}function uf(r,e){let t=br(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function df(r,e){let t=br(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function pf(r,e){let t=br(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ff(r,e){r.uniform1iv(this.addr,e)}function mf(r,e){r.uniform2iv(this.addr,e)}function gf(r,e){r.uniform3iv(this.addr,e)}function yf(r,e){r.uniform4iv(this.addr,e)}function xf(r,e){r.uniform1uiv(this.addr,e)}function _f(r,e){r.uniform2uiv(this.addr,e)}function vf(r,e){r.uniform3uiv(this.addr,e)}function Mf(r,e){r.uniform4uiv(this.addr,e)}function bf(r,e,t){let n=this.cache,i=e.length,s=ja(t,i);_t(n,s)||(r.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Xu,s[a])}function Sf(r,e,t){let n=this.cache,i=e.length,s=ja(t,i);_t(n,s)||(r.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Yu,s[a])}function Tf(r,e,t){let n=this.cache,i=e.length,s=ja(t,i);_t(n,s)||(r.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Zu,s[a])}function wf(r,e,t){let n=this.cache,i=e.length,s=ja(t,i);_t(n,s)||(r.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||qu,s[a])}var nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Gp;case 35664:return Hp;case 35665:return Vp;case 35666:return Wp;case 35674:return Xp;case 35675:return jp;case 35676:return qp;case 5124:case 35670:return Yp;case 35667:case 35671:return Zp;case 35668:case 35672:return Kp;case 35669:case 35673:return Jp;case 5125:return $p;case 36294:return Qp;case 36295:return ef;case 36296:return tf;case 35678:case 36198:case 36298:case 36306:case 35682:return nf;case 35679:case 36299:case 36307:return rf;case 35680:case 36300:case 36308:case 36293:return sf;case 36289:case 36303:case 36311:case 36292:return af}})(t.type)}},il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return of;case 35664:return lf;case 35665:return cf;case 35666:return hf;case 35674:return uf;case 35675:return df;case 35676:return pf;case 5124:case 35670:return ff;case 35667:case 35671:return mf;case 35668:case 35672:return gf;case 35669:case 35673:return yf;case 5125:return xf;case 36294:return _f;case 36295:return vf;case 36296:return Mf;case 35678:case 36198:case 36298:case 36306:case 35682:return bf;case 35679:case 36299:case 36307:return Sf;case 35680:case 36300:case 36308:case 36293:return Tf;case 36289:case 36303:case 36311:case 36292:return wf}})(t.type)}},rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let l=i[s];l.setValue(e,t[l.id],n)}}},No=/(\w+)(\])?(\[|\.)?/g;function jh(r,e){r.seq.push(e),r.map[e.id]=e}function Af(r,e,t){let n=r.name,i=n.length;for(No.lastIndex=0;;){let s=No.exec(n),a=No.lastIndex,l=s[1],c=s[2]==="]",o=s[3];if(c&&(l|=0),o===void 0||o==="["&&a+2===i){jh(t,o===void 0?new nl(l,r,e):new il(l,r,e));break}{let h=t.map[l];h===void 0&&(h=new rl(l),jh(t,h)),t=h}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Af(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let l=t[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function qh(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Ef=37297,Rf=0;function Yh(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(l,c){let o=l.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,o.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${o[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Cf(r,e){let t=(function(n){let i=et.getPrimaries(et.workingColorSpace),s=et.getPrimaries(n),a;switch(i===s?a="":i===da&&s===ua?a="LinearDisplayP3ToLinearSRGB":i===ua&&s===da&&(a="LinearSRGBToLinearDisplayP3"),n){case xt:case Xa:return[a,"LinearTransferOETF"];case qe:case Wl:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Lf(r,e){let t;switch(e){case tp:t="Linear";break;case np:t="Reinhard";break;case ip:t="OptimizedCineon";break;case Gl:t="ACESFilmic";break;case sp:t="AgX";break;case rp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Qi(r){return r!==""}function Zh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pf=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(r){return r.replace(Pf,Nf)}var If=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Nf(r,e){let t=Xe[e];if(t===void 0){let n=If.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return sl(t)}var Df=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(r){return r.replace(Df,Uf)}function Uf(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function $h(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Of(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,c=(function(M){let P="SHADOWMAP_TYPE_BASIC";return M.shadowMapType===Ru?P="SHADOWMAP_TYPE_PCF":M.shadowMapType===kl?P="SHADOWMAP_TYPE_PCF_SOFT":M.shadowMapType===Pn&&(P="SHADOWMAP_TYPE_VSM"),P})(t),o=(function(M){let P="ENVMAP_TYPE_CUBE";if(M.envMap)switch(M.envMapMode){case sr:case ar:P="ENVMAP_TYPE_CUBE";break;case Va:P="ENVMAP_TYPE_CUBE_UV"}return P})(t),h=(function(M){let P="ENVMAP_MODE_REFLECTION";return M.envMap&&M.envMapMode===ar&&(P="ENVMAP_MODE_REFRACTION"),P})(t),u=(function(M){let P="ENVMAP_BLENDING_NONE";if(M.envMap)switch(M.combine){case Cu:P="ENVMAP_BLENDING_MULTIPLY";break;case Qd:P="ENVMAP_BLENDING_MIX";break;case ep:P="ENVMAP_BLENDING_ADD"}return P})(t),d=(function(M){let P=M.envMapCubeUVHeight;if(P===null)return null;let I=Math.log2(P)-2,B=1/P;return{texelWidth:1/(3*Math.max(Math.pow(2,I),112)),texelHeight:B,maxMip:I}})(t),p=t.isWebGL2?"":(function(M){return[M.extensionDerivatives||M.envMapCubeUVHeight||M.bumpMap||M.normalMapTangentSpace||M.clearcoatNormalMap||M.flatShading||M.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(M.extensionFragDepth||M.logarithmicDepthBuffer)&&M.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",M.extensionDrawBuffers&&M.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(M.extensionShaderTextureLOD||M.envMap||M.transmission)&&M.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Qi).join(`
`)})(t),f=(function(M){return[M.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Qi).join(`
`)})(t),y=(function(M){let P=[];for(let I in M){let B=M[I];B!==!1&&P.push("#define "+I+" "+B)}return P.join(`
`)})(s),m=i.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Qi).join(`
`),_.length>0&&(_+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Qi).join(`
`),g.length>0&&(g+=`
`)):(_=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),g=[p,$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Lf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Cf("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qi).join(`
`)),a=sl(a),a=Zh(a,t),a=Kh(a,t),l=sl(l),l=Zh(l,t),l=Kh(l,t),a=Jh(a),l=Jh(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+_+a,C=x+g+l,S=qh(i,i.VERTEX_SHADER,T),b=qh(i,i.FRAGMENT_SHADER,C);function R(M){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(m).trim(),I=i.getShaderInfoLog(S).trim(),B=i.getShaderInfoLog(b).trim(),F=!0,k=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,S,b);else{let O=Yh(i,S,"vertex"),q=Yh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+P+`
`+O+`
`+q)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):I!==""&&B!==""||(k=!1);k&&(M.diagnostics={runnable:F,programLog:P,vertexShader:{log:I,prefix:_},fragmentShader:{log:B,prefix:g}})}i.deleteShader(S),i.deleteShader(b),E=new rr(i,m),U=(function(P,I){let B={},F=P.getProgramParameter(I,P.ACTIVE_ATTRIBUTES);for(let k=0;k<F;k++){let O=P.getActiveAttrib(I,k),q=O.name,W=1;O.type===P.FLOAT_MAT2&&(W=2),O.type===P.FLOAT_MAT3&&(W=3),O.type===P.FLOAT_MAT4&&(W=4),B[q]={type:O.type,location:P.getAttribLocation(I,q),locationSize:W}}return B})(i,m)}let E,U;i.attachShader(m,S),i.attachShader(m,b),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return E===void 0&&R(this),E},this.getAttributes=function(){return U===void 0&&R(this),U};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(m,Ef)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rf++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=b,this}var zf=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ol(e),t.set(e,n)),n}},ol=class{constructor(e){this.id=zf++,this.code=e,this.usedTimes=0}};function Bf(r,e,t,n,i,s,a){let l=new Jr,c=new al,o=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,_,g,x,T){let C=x.fog,S=T.geometry,b=m.isMeshStandardMaterial?x.environment:null,R=(m.isMeshStandardMaterial?t:e).get(m.envMap||b),E=R&&R.mapping===Va?R.image.height:null,U=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let A=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,M=A!==void 0?A.length:0,P,I,B,F,k=0;if(S.morphAttributes.position!==void 0&&(k=1),S.morphAttributes.normal!==void 0&&(k=2),S.morphAttributes.color!==void 0&&(k=3),U){let Fe=xn[U];P=Fe.vertexShader,I=Fe.fragmentShader}else P=m.vertexShader,I=m.fragmentShader,c.update(m),B=c.getVertexShaderID(m),F=c.getFragmentShaderID(m);let O=r.getRenderTarget(),q=T.isInstancedMesh===!0,W=T.isBatchedMesh===!0,Y=!!m.map,ue=!!m.matcap,N=!!R,L=!!m.aoMap,$=!!m.lightMap,ae=!!m.bumpMap,G=!!m.normalMap,oe=!!m.displacementMap,K=!!m.emissiveMap,J=!!m.metalnessMap,te=!!m.roughnessMap,ce=m.anisotropy>0,le=m.clearcoat>0,D=m.iridescence>0,he=m.sheen>0,ne=m.transmission>0,se=ce&&!!m.anisotropyMap,de=le&&!!m.clearcoatMap,Me=le&&!!m.clearcoatNormalMap,_e=le&&!!m.clearcoatRoughnessMap,Te=D&&!!m.iridescenceMap,Ee=D&&!!m.iridescenceThicknessMap,Ae=he&&!!m.sheenColorMap,Ce=he&&!!m.sheenRoughnessMap,ze=!!m.specularMap,tt=!!m.specularColorMap,Pe=!!m.specularIntensityMap,We=ne&&!!m.transmissionMap,w=ne&&!!m.thicknessMap,X=!!m.gradientMap,ee=!!m.alphaMap,Se=m.alphaTest>0,ve=!!m.alphaHash,ie=!!m.extensions,ge=!!S.attributes.uv1,Q=!!S.attributes.uv2,Ne=!!S.attributes.uv3,Ve=Qn;return m.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(Ve=r.toneMapping)),{isWebGL2:h,shaderID:U,shaderType:m.type,shaderName:m.name,vertexShader:P,fragmentShader:I,defines:m.defines,customVertexShaderID:B,customFragmentShaderID:F,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:W,instancing:q,instancingColor:q&&T.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:O===null?r.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xt,map:Y,matcap:ue,envMap:N,envMapMode:N&&R.mapping,envMapCubeUVHeight:E,aoMap:L,lightMap:$,bumpMap:ae,normalMap:G,displacementMap:d&&oe,emissiveMap:K,normalMapObjectSpace:G&&m.normalMapType===1,normalMapTangentSpace:G&&m.normalMapType===0,metalnessMap:J,roughnessMap:te,anisotropy:ce,anisotropyMap:se,clearcoat:le,clearcoatMap:de,clearcoatNormalMap:Me,clearcoatRoughnessMap:_e,iridescence:D,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:he,sheenColorMap:Ae,sheenRoughnessMap:Ce,specularMap:ze,specularColorMap:tt,specularIntensityMap:Pe,transmission:ne,transmissionMap:We,thicknessMap:w,gradientMap:X,opaque:m.transparent===!1&&m.blending===1,alphaMap:ee,alphaTest:Se,alphaHash:ve,combine:m.combine,mapUv:Y&&y(m.map.channel),aoMapUv:L&&y(m.aoMap.channel),lightMapUv:$&&y(m.lightMap.channel),bumpMapUv:ae&&y(m.bumpMap.channel),normalMapUv:G&&y(m.normalMap.channel),displacementMapUv:oe&&y(m.displacementMap.channel),emissiveMapUv:K&&y(m.emissiveMap.channel),metalnessMapUv:J&&y(m.metalnessMap.channel),roughnessMapUv:te&&y(m.roughnessMap.channel),anisotropyMapUv:se&&y(m.anisotropyMap.channel),clearcoatMapUv:de&&y(m.clearcoatMap.channel),clearcoatNormalMapUv:Me&&y(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&y(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&y(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&y(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&y(m.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&y(m.sheenRoughnessMap.channel),specularMapUv:ze&&y(m.specularMap.channel),specularColorMapUv:tt&&y(m.specularColorMap.channel),specularIntensityMapUv:Pe&&y(m.specularIntensityMap.channel),transmissionMapUv:We&&y(m.transmissionMap.channel),thicknessMapUv:w&&y(m.thicknessMap.channel),alphaMapUv:ee&&y(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(G||ce),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,vertexUv1s:ge,vertexUv2s:Q,vertexUv3s:Ne,pointsUvs:T.isPoints===!0&&!!S.attributes.uv&&(Y||ee),fog:!!C,useFog:m.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:T.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:M,morphTextureStride:k,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ve,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Y&&m.map.isVideoTexture===!0&&et.getTransfer(m.map.colorSpace)===lt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Gt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:ie&&m.extensions.derivatives===!0,extensionFragDepth:ie&&m.extensions.fragDepth===!0,extensionDrawBuffers:ie&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:ie&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ie&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)_.push(g),_.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)})(_,m),(function(g,x){l.disableAll(),x.isWebGL2&&l.enable(0),x.supportsVertexTextures&&l.enable(1),x.instancing&&l.enable(2),x.instancingColor&&l.enable(3),x.matcap&&l.enable(4),x.envMap&&l.enable(5),x.normalMapObjectSpace&&l.enable(6),x.normalMapTangentSpace&&l.enable(7),x.clearcoat&&l.enable(8),x.iridescence&&l.enable(9),x.alphaTest&&l.enable(10),x.vertexColors&&l.enable(11),x.vertexAlphas&&l.enable(12),x.vertexUv1s&&l.enable(13),x.vertexUv2s&&l.enable(14),x.vertexUv3s&&l.enable(15),x.vertexTangents&&l.enable(16),x.anisotropy&&l.enable(17),x.alphaHash&&l.enable(18),x.batching&&l.enable(19),g.push(l.mask),l.disableAll(),x.fog&&l.enable(0),x.useFog&&l.enable(1),x.flatShading&&l.enable(2),x.logarithmicDepthBuffer&&l.enable(3),x.skinning&&l.enable(4),x.morphTargets&&l.enable(5),x.morphNormals&&l.enable(6),x.morphColors&&l.enable(7),x.premultipliedAlpha&&l.enable(8),x.shadowMapEnabled&&l.enable(9),x.useLegacyLights&&l.enable(10),x.doubleSided&&l.enable(11),x.flipSided&&l.enable(12),x.useDepthPacking&&l.enable(13),x.dithering&&l.enable(14),x.transmission&&l.enable(15),x.sheen&&l.enable(16),x.opaque&&l.enable(17),x.pointsUvs&&l.enable(18),x.decodeVideoTexture&&l.enable(19),g.push(l.mask)})(_,m),_.push(r.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=f[m.type],g;if(_){let x=xn[_];g=bp.clone(x.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,_){let g;for(let x=0,T=o.length;x<T;x++){let C=o[x];if(C.cacheKey===_){g=C,++g.usedTimes;break}}return g===void 0&&(g=new Of(r,_,m,s),o.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let _=o.indexOf(m);o[_]=o[o.length-1],o.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:o,dispose:function(){c.dispose()}}}function Ff(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function kf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Qh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function eu(){let r=[],e=0,t=[],n=[],i=[];function s(a,l,c,o,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:l,material:c,groupOrder:o,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=l,d.material=c,d.groupOrder=o,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,l,c,o,h,u){let d=s(a,l,c,o,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,l,c,o,h,u){let d=s(a,l,c,o,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,l=r.length;a<l;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,l){t.length>1&&t.sort(a||kf),n.length>1&&n.sort(l||Qh),i.length>1&&i.sort(l||Qh)}}}function Gf(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new eu,r.set(e,[i])):t>=n.length?(i=new eu,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Hf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Oe};break;case"SpotLight":t={position:new z,direction:new z,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new z,halfWidth:new z,halfHeight:new z}}return r[e.id]=t,t}}}var Vf=0;function Wf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Xf(r,e){let t=new Hf,n=(function(){let c={};return{get:function(o){if(c[o.id]!==void 0)return c[o.id];let h;switch(o.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3}}return c[o.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,a=new Be,l=new Be;return{setup:function(c,o){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,f=0,y=0,m=0,_=0,g=0,x=0,T=0,C=0,S=0,b=0;c.sort(Wf);let R=o===!0?Math.PI:1;for(let U=0,A=c.length;U<A;U++){let M=c[U],P=M.color,I=M.intensity,B=M.distance,F=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=P.r*I*R,u+=P.g*I*R,d+=P.b*I*R;else if(M.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(M.sh.coefficients[k],I);b++}else if(M.isDirectionalLight){let k=t.get(M);if(k.color.copy(M.color).multiplyScalar(M.intensity*R),M.castShadow){let O=M.shadow,q=n.get(M);q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=M.shadow.matrix,g++}i.directional[p]=k,p++}else if(M.isSpotLight){let k=t.get(M);k.position.setFromMatrixPosition(M.matrixWorld),k.color.copy(P).multiplyScalar(I*R),k.distance=B,k.coneCos=Math.cos(M.angle),k.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),k.decay=M.decay,i.spot[y]=k;let O=M.shadow;if(M.map&&(i.spotLightMap[C]=M.map,C++,O.updateMatrices(M),M.castShadow&&S++),i.spotLightMatrix[y]=O.matrix,M.castShadow){let q=n.get(M);q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=F,T++}y++}else if(M.isRectAreaLight){let k=t.get(M);k.color.copy(P).multiplyScalar(I),k.halfWidth.set(.5*M.width,0,0),k.halfHeight.set(0,.5*M.height,0),i.rectArea[m]=k,m++}else if(M.isPointLight){let k=t.get(M);if(k.color.copy(M.color).multiplyScalar(M.intensity*R),k.distance=M.distance,k.decay=M.decay,M.castShadow){let O=M.shadow,q=n.get(M);q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,i.pointShadow[f]=q,i.pointShadowMap[f]=F,i.pointShadowMatrix[f]=M.shadow.matrix,x++}i.point[f]=k,f++}else if(M.isHemisphereLight){let k=t.get(M);k.skyColor.copy(M.color).multiplyScalar(I*R),k.groundColor.copy(M.groundColor).multiplyScalar(I*R),i.hemi[_]=k,_++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;E.directionalLength===p&&E.pointLength===f&&E.spotLength===y&&E.rectAreaLength===m&&E.hemiLength===_&&E.numDirectionalShadows===g&&E.numPointShadows===x&&E.numSpotShadows===T&&E.numSpotMaps===C&&E.numLightProbes===b||(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=f,i.hemi.length=_,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=T+C-S,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=b,E.directionalLength=p,E.pointLength=f,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=_,E.numDirectionalShadows=g,E.numPointShadows=x,E.numSpotShadows=T,E.numSpotMaps=C,E.numLightProbes=b,i.version=Vf++)},setupView:function(c,o){let h=0,u=0,d=0,p=0,f=0,y=o.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let g=c[m];if(g.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),h++}else if(g.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),d++}else if(g.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),l.identity(),a.copy(g.matrixWorld),a.premultiply(y),l.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(l),x.halfHeight.applyMatrix4(l),p++}else if(g.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),u++}else if(g.isHemisphereLight){let x=i.hemi[f];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(y),f++}}},state:i}}function tu(r,e){let t=new Xf(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function jf(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new tu(r,e),t.set(n,[a])):i>=s.length?(a=new tu(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var ll=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qf(r,e,t){let n=new dr,i=new pe,s=new pe,a=new rt,l=new ll({depthPacking:3201}),c=new cl,o={},h=t.maxTextureSize,u={[bn]:Gt,[Gt]:bn,2:2},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Je;f.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Re(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let _=this.type;function g(S,b){let R=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Un(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(b,null,R,d,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(b,null,R,p,y,null)}function x(S,b,R,E){let U=null,A=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)U=A;else if(U=R.isPointLight===!0?c:l,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let M=U.uuid,P=b.uuid,I=o[M];I===void 0&&(I={},o[M]=I);let B=I[P];B===void 0&&(B=U.clone(),I[P]=B,b.addEventListener("dispose",C)),U=B}return U.visible=b.visible,U.wireframe=b.wireframe,U.side=E===Pn?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:u[b.side],U.alphaMap=b.alphaMap,U.alphaTest=b.alphaTest,U.map=b.map,U.clipShadows=b.clipShadows,U.clippingPlanes=b.clippingPlanes,U.clipIntersection=b.clipIntersection,U.displacementMap=b.displacementMap,U.displacementScale=b.displacementScale,U.displacementBias=b.displacementBias,U.wireframeLinewidth=b.wireframeLinewidth,U.linewidth=b.linewidth,R.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=R),U}function T(S,b,R,E,U){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Pn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let M=e.update(S),P=S.material;if(Array.isArray(P)){let I=M.groups;for(let B=0,F=I.length;B<F;B++){let k=I[B],O=P[k.materialIndex];if(O&&O.visible){let q=x(S,O,E,U);S.onBeforeShadow(r,S,b,R,M,q,k),r.renderBufferDirect(R,null,M,q,S,k),S.onAfterShadow(r,S,b,R,M,q,k)}}}else if(P.visible){let I=x(S,P,E,U);S.onBeforeShadow(r,S,b,R,M,I,null),r.renderBufferDirect(R,null,M,I,S,null),S.onAfterShadow(r,S,b,R,M,I,null)}}let A=S.children;for(let M=0,P=A.length;M<P;M++)T(A[M],b,R,E,U)}function C(S){S.target.removeEventListener("dispose",C);for(let b in o){let R=o[b],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}this.render=function(S,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let E=r.getRenderTarget(),U=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),M=r.state;M.setBlending(0),M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let P=_!==Pn&&this.type===Pn,I=_===Pn&&this.type!==Pn;for(let B=0,F=S.length;B<F;B++){let k=S[B],O=k.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let q=O.getFrameExtents();if(i.multiply(q),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/q.x),i.x=s.x*q.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/q.y),i.y=s.y*q.y,O.mapSize.y=s.y)),O.map===null||P===!0||I===!0){let Y=this.type!==Pn?{minFilter:Tt,magFilter:Tt}:{};O.map!==null&&O.map.dispose(),O.map=new Un(i.x,i.y,Y),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();let W=O.getViewportCount();for(let Y=0;Y<W;Y++){let ue=O.getViewport(Y);a.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),M.viewport(a),O.updateMatrices(k,Y),n=O.getFrustum(),T(b,R,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===Pn&&g(O,R),O.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(E,U,A)}}function Yf(r,e,t){let n=t.isWebGL2,i=new function(){let D=!1,he=new rt,ne=null,se=new rt(0,0,0,0);return{setMask:function(de){ne===de||D||(r.colorMask(de,de,de,de),ne=de)},setLocked:function(de){D=de},setClear:function(de,Me,_e,Te,Ee){Ee===!0&&(de*=Te,Me*=Te,_e*=Te),he.set(de,Me,_e,Te),se.equals(he)===!1&&(r.clearColor(de,Me,_e,Te),se.copy(he))},reset:function(){D=!1,ne=null,se.set(-1,0,0,0)}}},s=new function(){let D=!1,he=null,ne=null,se=null;return{setTest:function(de){de?ae(r.DEPTH_TEST):G(r.DEPTH_TEST)},setMask:function(de){he===de||D||(r.depthMask(de),he=de)},setFunc:function(de){if(ne!==de){switch(de){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}ne=de}},setLocked:function(de){D=de},setClear:function(de){se!==de&&(r.clearDepth(de),se=de)},reset:function(){D=!1,he=null,ne=null,se=null}}},a=new function(){let D=!1,he=null,ne=null,se=null,de=null,Me=null,_e=null,Te=null,Ee=null;return{setTest:function(Ae){D||(Ae?ae(r.STENCIL_TEST):G(r.STENCIL_TEST))},setMask:function(Ae){he===Ae||D||(r.stencilMask(Ae),he=Ae)},setFunc:function(Ae,Ce,ze){ne===Ae&&se===Ce&&de===ze||(r.stencilFunc(Ae,Ce,ze),ne=Ae,se=Ce,de=ze)},setOp:function(Ae,Ce,ze){Me===Ae&&_e===Ce&&Te===ze||(r.stencilOp(Ae,Ce,ze),Me=Ae,_e=Ce,Te=ze)},setLocked:function(Ae){D=Ae},setClear:function(Ae){Ee!==Ae&&(r.clearStencil(Ae),Ee=Ae)},reset:function(){D=!1,he=null,ne=null,se=null,de=null,Me=null,_e=null,Te=null,Ee=null}}},l=new WeakMap,c=new WeakMap,o={},h={},u=new WeakMap,d=[],p=null,f=!1,y=null,m=null,_=null,g=null,x=null,T=null,C=null,S=new Oe(0,0,0),b=0,R=!1,E=null,U=null,A=null,M=null,P=null,I=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,F=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=F>=2);let O=null,q={},W=r.getParameter(r.SCISSOR_BOX),Y=r.getParameter(r.VIEWPORT),ue=new rt().fromArray(W),N=new rt().fromArray(Y);function L(D,he,ne,se){let de=new Uint8Array(4),Me=r.createTexture();r.bindTexture(D,Me),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _e=0;_e<ne;_e++)!n||D!==r.TEXTURE_3D&&D!==r.TEXTURE_2D_ARRAY?r.texImage2D(he+_e,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage3D(he,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,de);return Me}let $={};function ae(D){o[D]!==!0&&(r.enable(D),o[D]=!0)}function G(D){o[D]!==!1&&(r.disable(D),o[D]=!1)}$[r.TEXTURE_2D]=L(r.TEXTURE_2D,r.TEXTURE_2D,1),$[r.TEXTURE_CUBE_MAP]=L(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&($[r.TEXTURE_2D_ARRAY]=L(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),$[r.TEXTURE_3D]=L(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ae(r.DEPTH_TEST),s.setFunc(3),te(!1),ce(1),ae(r.CULL_FACE),J(0);let oe={[gi]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)oe[103]=r.MIN,oe[104]=r.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(oe[103]=D.MIN_EXT,oe[104]=D.MAX_EXT)}let K={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Wo]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Xo]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function J(D,he,ne,se,de,Me,_e,Te,Ee,Ae){if(D!==0){if(f===!1&&(ae(r.BLEND),f=!0),D===5)de=de||he,Me=Me||ne,_e=_e||se,he===m&&de===x||(r.blendEquationSeparate(oe[he],oe[de]),m=he,x=de),ne===_&&se===g&&Me===T&&_e===C||(r.blendFuncSeparate(K[ne],K[se],K[Me],K[_e]),_=ne,g=se,T=Me,C=_e),Te.equals(S)!==!1&&Ee===b||(r.blendColor(Te.r,Te.g,Te.b,Ee),S.copy(Te),b=Ee),y=D,R=!1;else if(D!==y||Ae!==R){if(m===gi&&x===gi||(r.blendEquation(r.FUNC_ADD),m=gi,x=gi),Ae)switch(D){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D)}else switch(D){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D)}_=null,g=null,T=null,C=null,S.set(0,0,0),b=0,y=D,R=Ae}}else f===!0&&(G(r.BLEND),f=!1)}function te(D){E!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),E=D)}function ce(D){D!==0?(ae(r.CULL_FACE),D!==U&&(D===1?r.cullFace(r.BACK):D===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):G(r.CULL_FACE),U=D}function le(D,he,ne){D?(ae(r.POLYGON_OFFSET_FILL),M===he&&P===ne||(r.polygonOffset(he,ne),M=he,P=ne)):G(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:ae,disable:G,bindFramebuffer:function(D,he){return h[D]!==he&&(r.bindFramebuffer(D,he),h[D]=he,n&&(D===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=he),D===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=he)),!0)},drawBuffers:function(D,he){let ne=d,se=!1;if(D)if(ne=u.get(he),ne===void 0&&(ne=[],u.set(he,ne)),D.isWebGLMultipleRenderTargets){let de=D.texture;if(ne.length!==de.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let Me=0,_e=de.length;Me<_e;Me++)ne[Me]=r.COLOR_ATTACHMENT0+Me;ne.length=de.length,se=!0}}else ne[0]!==r.COLOR_ATTACHMENT0&&(ne[0]=r.COLOR_ATTACHMENT0,se=!0);else ne[0]!==r.BACK&&(ne[0]=r.BACK,se=!0);se&&(t.isWebGL2?r.drawBuffers(ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ne))},useProgram:function(D){return p!==D&&(r.useProgram(D),p=D,!0)},setBlending:J,setMaterial:function(D,he){D.side===2?G(r.CULL_FACE):ae(r.CULL_FACE);let ne=D.side===Gt;he&&(ne=!ne),te(ne),D.blending===1&&D.transparent===!1?J(0):J(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),i.setMask(D.colorWrite);let se=D.stencilWrite;a.setTest(se),se&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(r.SAMPLE_ALPHA_TO_COVERAGE):G(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:te,setCullFace:ce,setLineWidth:function(D){D!==A&&(B&&r.lineWidth(D),A=D)},setPolygonOffset:le,setScissorTest:function(D){D?ae(r.SCISSOR_TEST):G(r.SCISSOR_TEST)},activeTexture:function(D){D===void 0&&(D=r.TEXTURE0+I-1),O!==D&&(r.activeTexture(D),O=D)},bindTexture:function(D,he,ne){ne===void 0&&(ne=O===null?r.TEXTURE0+I-1:O);let se=q[ne];se===void 0&&(se={type:void 0,texture:void 0},q[ne]=se),se.type===D&&se.texture===he||(O!==ne&&(r.activeTexture(ne),O=ne),r.bindTexture(D,he||$[D]),se.type=D,se.texture=he)},unbindTexture:function(){let D=q[O];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},updateUBOMapping:function(D,he){let ne=c.get(he);ne===void 0&&(ne=new WeakMap,c.set(he,ne));let se=ne.get(D);se===void 0&&(se=r.getUniformBlockIndex(he,D.name),ne.set(D,se))},uniformBlockBinding:function(D,he){let ne=c.get(he).get(D);l.get(he)!==ne&&(r.uniformBlockBinding(he,ne,D.__bindingPointIndex),l.set(he,ne))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}},scissor:function(D){ue.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),ue.copy(D))},viewport:function(D){N.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),N.copy(D))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},O=null,q={},h={},u=new WeakMap,d=[],p=null,f=!1,y=null,m=null,_=null,g=null,x=null,T=null,C=null,S=new Oe(0,0,0),b=0,R=!1,E=null,U=null,A=null,M=null,P=null,ue.set(0,0,r.canvas.width,r.canvas.height),N.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function Zf(r,e,t,n,i,s,a){let l=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(N,L){return p?new OffscreenCanvas(N,L):Kr("canvas")}function y(N,L,$,ae){let G=1;if((N.width>ae||N.height>ae)&&(G=ae/Math.max(N.width,N.height)),G<1||L===!0){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){let oe=L?fa:Math.floor,K=oe(G*N.width),J=oe(G*N.height);u===void 0&&(u=f(K,J));let te=$?f(K,J):u;return te.width=K,te.height=J,te.getContext("2d").drawImage(N,0,0,K,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+K+"x"+J+")."),te}return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N}return N}function m(N){return Jo(N.width)&&Jo(N.height)}function _(N,L){return N.generateMipmaps&&L&&N.minFilter!==Tt&&N.minFilter!==Pt}function g(N){r.generateMipmap(N)}function x(N,L,$,ae,G=!1){if(l===!1)return L;if(N!==null){if(r[N]!==void 0)return r[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let oe=L;if(L===r.RED&&($===r.FLOAT&&(oe=r.R32F),$===r.HALF_FLOAT&&(oe=r.R16F),$===r.UNSIGNED_BYTE&&(oe=r.R8)),L===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(oe=r.R8UI),$===r.UNSIGNED_SHORT&&(oe=r.R16UI),$===r.UNSIGNED_INT&&(oe=r.R32UI),$===r.BYTE&&(oe=r.R8I),$===r.SHORT&&(oe=r.R16I),$===r.INT&&(oe=r.R32I)),L===r.RG&&($===r.FLOAT&&(oe=r.RG32F),$===r.HALF_FLOAT&&(oe=r.RG16F),$===r.UNSIGNED_BYTE&&(oe=r.RG8)),L===r.RGBA){let K=G?ha:et.getTransfer(ae);$===r.FLOAT&&(oe=r.RGBA32F),$===r.HALF_FLOAT&&(oe=r.RGBA16F),$===r.UNSIGNED_BYTE&&(oe=K===lt?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT_4_4_4_4&&(oe=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(oe=r.RGB5_A1)}return oe!==r.R16F&&oe!==r.R32F&&oe!==r.RG16F&&oe!==r.RG32F&&oe!==r.RGBA16F&&oe!==r.RGBA32F||e.get("EXT_color_buffer_float"),oe}function T(N,L,$){return _(N,$)===!0||N.isFramebufferTexture&&N.minFilter!==Tt&&N.minFilter!==Pt?Math.log2(Math.max(L.width,L.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?L.mipmaps.length:1}function C(N){return N===Tt||N===ca||N===Hr?r.NEAREST:r.LINEAR}function S(N){let L=N.target;L.removeEventListener("dispose",S),(function($){let ae=n.get($);if(ae.__webglInit===void 0)return;let G=$.source,oe=d.get(G);if(oe){let K=oe[ae.__cacheKey];K.usedTimes--,K.usedTimes===0&&R($),Object.keys(oe).length===0&&d.delete(G)}n.remove($)})(L),L.isVideoTexture&&h.delete(L)}function b(N){let L=N.target;L.removeEventListener("dispose",b),(function($){let ae=$.texture,G=n.get($),oe=n.get(ae);if(oe.__webglTexture!==void 0&&(r.deleteTexture(oe.__webglTexture),a.memory.textures--),$.depthTexture&&$.depthTexture.dispose(),$.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(G.__webglFramebuffer[K]))for(let J=0;J<G.__webglFramebuffer[K].length;J++)r.deleteFramebuffer(G.__webglFramebuffer[K][J]);else r.deleteFramebuffer(G.__webglFramebuffer[K]);G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer[K])}else{if(Array.isArray(G.__webglFramebuffer))for(let K=0;K<G.__webglFramebuffer.length;K++)r.deleteFramebuffer(G.__webglFramebuffer[K]);else r.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&r.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let K=0;K<G.__webglColorRenderbuffer.length;K++)G.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(G.__webglColorRenderbuffer[K]);G.__webglDepthRenderbuffer&&r.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if($.isWebGLMultipleRenderTargets)for(let K=0,J=ae.length;K<J;K++){let te=n.get(ae[K]);te.__webglTexture&&(r.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(ae[K])}n.remove(ae),n.remove($)})(L)}function R(N){let L=n.get(N);r.deleteTexture(L.__webglTexture);let $=N.source;delete d.get($)[L.__cacheKey],a.memory.textures--}let E=0;function U(N,L){let $=n.get(N);if(N.isVideoTexture&&(function(ae){let G=a.render.frame;h.get(ae)!==G&&(h.set(ae,G),ae.update())})(N),N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){let ae=N.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ae.complete!==!1)return void F($,N,L);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+L)}let A={[bi]:r.REPEAT,[fn]:r.CLAMP_TO_EDGE,[Yr]:r.MIRRORED_REPEAT},M={[Tt]:r.NEAREST,[ca]:r.NEAREST_MIPMAP_NEAREST,[Hr]:r.NEAREST_MIPMAP_LINEAR,[Pt]:r.LINEAR,[Hl]:r.LINEAR_MIPMAP_NEAREST,[Dn]:r.LINEAR_MIPMAP_LINEAR},P={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function I(N,L,$){if($?(r.texParameteri(N,r.TEXTURE_WRAP_S,A[L.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,A[L.wrapT]),N!==r.TEXTURE_3D&&N!==r.TEXTURE_2D_ARRAY||r.texParameteri(N,r.TEXTURE_WRAP_R,A[L.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,M[L.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,M[L.minFilter])):(r.texParameteri(N,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(N,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),N!==r.TEXTURE_3D&&N!==r.TEXTURE_2D_ARRAY||r.texParameteri(N,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),L.wrapS===fn&&L.wrapT===fn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(N,r.TEXTURE_MAG_FILTER,C(L.magFilter)),r.texParameteri(N,r.TEXTURE_MIN_FILTER,C(L.minFilter)),L.minFilter!==Tt&&L.minFilter!==Pt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),L.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,P[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(L.magFilter===Tt||L.minFilter!==Hr&&L.minFilter!==Dn||L.type===Nn&&e.has("OES_texture_float_linear")===!1||l===!1&&L.type===Zr&&e.has("OES_texture_half_float_linear")===!1)return;(L.anisotropy>1||n.get(L).__currentAnisotropy)&&(r.texParameterf(N,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy)}}function B(N,L){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,L.addEventListener("dispose",S));let ae=L.source,G=d.get(ae);G===void 0&&(G={},d.set(ae,G));let oe=(function(K){let J=[];return J.push(K.wrapS),J.push(K.wrapT),J.push(K.wrapR||0),J.push(K.magFilter),J.push(K.minFilter),J.push(K.anisotropy),J.push(K.internalFormat),J.push(K.format),J.push(K.type),J.push(K.generateMipmaps),J.push(K.premultiplyAlpha),J.push(K.flipY),J.push(K.unpackAlignment),J.push(K.colorSpace),J.join()})(L);if(oe!==N.__cacheKey){G[oe]===void 0&&(G[oe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,$=!0),G[oe].usedTimes++;let K=G[N.__cacheKey];K!==void 0&&(G[N.__cacheKey].usedTimes--,K.usedTimes===0&&R(L)),N.__cacheKey=oe,N.__webglTexture=G[oe].texture}return $}function F(N,L,$){let ae=r.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ae=r.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ae=r.TEXTURE_3D);let G=B(N,L),oe=L.source;t.bindTexture(ae,N.__webglTexture,r.TEXTURE0+$);let K=n.get(oe);if(oe.version!==K.__version||G===!0){t.activeTexture(r.TEXTURE0+$);let J=et.getPrimaries(et.workingColorSpace),te=L.colorSpace===_n?null:et.getPrimaries(L.colorSpace),ce=L.colorSpace===_n||J===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let le=(function(Ce){return!l&&(Ce.wrapS!==fn||Ce.wrapT!==fn||Ce.minFilter!==Tt&&Ce.minFilter!==Pt)})(L)&&m(L.image)===!1,D=y(L.image,le,!1,i.maxTextureSize);D=ue(L,D);let he=m(D)||l,ne=s.convert(L.format,L.colorSpace),se,de=s.convert(L.type),Me=x(L.internalFormat,ne,de,L.colorSpace,L.isVideoTexture);I(ae,L,he);let _e=L.mipmaps,Te=l&&L.isVideoTexture!==!0&&Me!==zu,Ee=K.__version===void 0||G===!0,Ae=T(L,D,he);if(L.isDepthTexture)Me=r.DEPTH_COMPONENT,l?Me=L.type===Nn?r.DEPTH_COMPONENT32F:L.type===Jn?r.DEPTH_COMPONENT24:L.type===_i?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:L.type===Nn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),L.format===vi&&Me===r.DEPTH_COMPONENT&&L.type!==Vl&&L.type!==Jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),L.type=Jn,de=s.convert(L.type)),L.format===or&&Me===r.DEPTH_COMPONENT&&(Me=r.DEPTH_STENCIL,L.type!==_i&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),L.type=_i,de=s.convert(L.type))),Ee&&(Te?t.texStorage2D(r.TEXTURE_2D,1,Me,D.width,D.height):t.texImage2D(r.TEXTURE_2D,0,Me,D.width,D.height,0,ne,de,null));else if(L.isDataTexture)if(_e.length>0&&he){Te&&Ee&&t.texStorage2D(r.TEXTURE_2D,Ae,Me,_e[0].width,_e[0].height);for(let Ce=0,ze=_e.length;Ce<ze;Ce++)se=_e[Ce],Te?t.texSubImage2D(r.TEXTURE_2D,Ce,0,0,se.width,se.height,ne,de,se.data):t.texImage2D(r.TEXTURE_2D,Ce,Me,se.width,se.height,0,ne,de,se.data);L.generateMipmaps=!1}else Te?(Ee&&t.texStorage2D(r.TEXTURE_2D,Ae,Me,D.width,D.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,D.width,D.height,ne,de,D.data)):t.texImage2D(r.TEXTURE_2D,0,Me,D.width,D.height,0,ne,de,D.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Te&&Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ae,Me,_e[0].width,_e[0].height,D.depth);for(let Ce=0,ze=_e.length;Ce<ze;Ce++)se=_e[Ce],L.format!==mn?ne!==null?Te?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ce,0,0,0,se.width,se.height,D.depth,ne,se.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ce,Me,se.width,se.height,D.depth,0,se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ce,0,0,0,se.width,se.height,D.depth,ne,de,se.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ce,Me,se.width,se.height,D.depth,0,ne,de,se.data)}else{Te&&Ee&&t.texStorage2D(r.TEXTURE_2D,Ae,Me,_e[0].width,_e[0].height);for(let Ce=0,ze=_e.length;Ce<ze;Ce++)se=_e[Ce],L.format!==mn?ne!==null?Te?t.compressedTexSubImage2D(r.TEXTURE_2D,Ce,0,0,se.width,se.height,ne,se.data):t.compressedTexImage2D(r.TEXTURE_2D,Ce,Me,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?t.texSubImage2D(r.TEXTURE_2D,Ce,0,0,se.width,se.height,ne,de,se.data):t.texImage2D(r.TEXTURE_2D,Ce,Me,se.width,se.height,0,ne,de,se.data)}else if(L.isDataArrayTexture)Te?(Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ae,Me,D.width,D.height,D.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ne,de,D.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,Me,D.width,D.height,D.depth,0,ne,de,D.data);else if(L.isData3DTexture)Te?(Ee&&t.texStorage3D(r.TEXTURE_3D,Ae,Me,D.width,D.height,D.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ne,de,D.data)):t.texImage3D(r.TEXTURE_3D,0,Me,D.width,D.height,D.depth,0,ne,de,D.data);else if(L.isFramebufferTexture){if(Ee)if(Te)t.texStorage2D(r.TEXTURE_2D,Ae,Me,D.width,D.height);else{let Ce=D.width,ze=D.height;for(let tt=0;tt<Ae;tt++)t.texImage2D(r.TEXTURE_2D,tt,Me,Ce,ze,0,ne,de,null),Ce>>=1,ze>>=1}}else if(_e.length>0&&he){Te&&Ee&&t.texStorage2D(r.TEXTURE_2D,Ae,Me,_e[0].width,_e[0].height);for(let Ce=0,ze=_e.length;Ce<ze;Ce++)se=_e[Ce],Te?t.texSubImage2D(r.TEXTURE_2D,Ce,0,0,ne,de,se):t.texImage2D(r.TEXTURE_2D,Ce,Me,ne,de,se);L.generateMipmaps=!1}else Te?(Ee&&t.texStorage2D(r.TEXTURE_2D,Ae,Me,D.width,D.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,ne,de,D)):t.texImage2D(r.TEXTURE_2D,0,Me,ne,de,D);_(L,he)&&g(ae),K.__version=oe.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function k(N,L,$,ae,G,oe){let K=s.convert($.format,$.colorSpace),J=s.convert($.type),te=x($.internalFormat,K,J,$.colorSpace);if(!n.get(L).__hasExternalTextures){let ce=Math.max(1,L.width>>oe),le=Math.max(1,L.height>>oe);G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?t.texImage3D(G,oe,te,ce,le,L.depth,0,K,J,null):t.texImage2D(G,oe,te,ce,le,0,K,J,null)}t.bindFramebuffer(r.FRAMEBUFFER,N),Y(L)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ae,G,n.get($).__webglTexture,0,W(L)):(G===r.TEXTURE_2D||G>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ae,G,n.get($).__webglTexture,oe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function O(N,L,$){if(r.bindRenderbuffer(r.RENDERBUFFER,N),L.depthBuffer&&!L.stencilBuffer){let ae=l===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if($||Y(L)){let G=L.depthTexture;G&&G.isDepthTexture&&(G.type===Nn?ae=r.DEPTH_COMPONENT32F:G.type===Jn&&(ae=r.DEPTH_COMPONENT24));let oe=W(L);Y(L)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe,ae,L.width,L.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,ae,L.width,L.height)}else r.renderbufferStorage(r.RENDERBUFFER,ae,L.width,L.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,N)}else if(L.depthBuffer&&L.stencilBuffer){let ae=W(L);$&&Y(L)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,r.DEPTH24_STENCIL8,L.width,L.height):Y(L)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,r.DEPTH24_STENCIL8,L.width,L.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,N)}else{let ae=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let G=0;G<ae.length;G++){let oe=ae[G],K=s.convert(oe.format,oe.colorSpace),J=s.convert(oe.type),te=x(oe.internalFormat,K,J,oe.colorSpace),ce=W(L);$&&Y(L)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,te,L.width,L.height):Y(L)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,te,L.width,L.height):r.renderbufferStorage(r.RENDERBUFFER,te,L.width,L.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function q(N){let L=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!L.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");(function(ae,G){if(G&&G.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,ae),!G.depthTexture||!G.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(G.depthTexture).__webglTexture&&G.depthTexture.image.width===G.width&&G.depthTexture.image.height===G.height||(G.depthTexture.image.width=G.width,G.depthTexture.image.height=G.height,G.depthTexture.needsUpdate=!0),U(G.depthTexture,0);let oe=n.get(G.depthTexture).__webglTexture,K=W(G);if(G.depthTexture.format===vi)Y(G)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0);else{if(G.depthTexture.format!==or)throw new Error("Unknown depthTexture format");Y(G)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0)}})(L.__webglFramebuffer,N)}else if($){L.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer[ae]),L.__webglDepthbuffer[ae]=r.createRenderbuffer(),O(L.__webglDepthbuffer[ae],N,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer=r.createRenderbuffer(),O(L.__webglDepthbuffer,N,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(N){return Math.min(i.maxSamples,N.samples)}function Y(N){let L=n.get(N);return l&&N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function ue(N,L){let $=N.colorSpace,ae=N.format,G=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===Zo||$!==xt&&$!==_n&&(et.getTransfer($)===lt?l===!1?e.has("EXT_sRGB")===!0&&ae===mn?(N.format=Zo,N.minFilter=Pt,N.generateMipmaps=!1):L=ma.sRGBToLinear(L):ae===mn&&G===xi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),L}this.allocateTextureUnit=function(){let N=E;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),E+=1,N},this.resetTextureUnits=function(){E=0},this.setTexture2D=U,this.setTexture2DArray=function(N,L){let $=n.get(N);N.version>0&&$.__version!==N.version?F($,N,L):t.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+L)},this.setTexture3D=function(N,L){let $=n.get(N);N.version>0&&$.__version!==N.version?F($,N,L):t.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+L)},this.setTextureCube=function(N,L){let $=n.get(N);N.version>0&&$.__version!==N.version?(function(ae,G,oe){if(G.image.length!==6)return;let K=B(ae,G),J=G.source;t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture,r.TEXTURE0+oe);let te=n.get(J);if(J.version!==te.__version||K===!0){t.activeTexture(r.TEXTURE0+oe);let ce=et.getPrimaries(et.workingColorSpace),le=G.colorSpace===_n?null:et.getPrimaries(G.colorSpace),D=G.colorSpace===_n||ce===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,G.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,G.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let he=G.isCompressedTexture||G.image[0].isCompressedTexture,ne=G.image[0]&&G.image[0].isDataTexture,se=[];for(let Pe=0;Pe<6;Pe++)se[Pe]=he||ne?ne?G.image[Pe].image:G.image[Pe]:y(G.image[Pe],!1,!0,i.maxCubemapSize),se[Pe]=ue(G,se[Pe]);let de=se[0],Me=m(de)||l,_e=s.convert(G.format,G.colorSpace),Te=s.convert(G.type),Ee=x(G.internalFormat,_e,Te,G.colorSpace),Ae=l&&G.isVideoTexture!==!0,Ce=te.__version===void 0||K===!0,ze,tt=T(G,de,Me);if(I(r.TEXTURE_CUBE_MAP,G,Me),he){Ae&&Ce&&t.texStorage2D(r.TEXTURE_CUBE_MAP,tt,Ee,de.width,de.height);for(let Pe=0;Pe<6;Pe++){ze=se[Pe].mipmaps;for(let We=0;We<ze.length;We++){let w=ze[We];G.format!==mn?_e!==null?Ae?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,We,0,0,w.width,w.height,_e,w.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,We,Ee,w.width,w.height,0,w.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,We,0,0,w.width,w.height,_e,Te,w.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,We,Ee,w.width,w.height,0,_e,Te,w.data)}}}else{ze=G.mipmaps,Ae&&Ce&&(ze.length>0&&tt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,tt,Ee,se[0].width,se[0].height));for(let Pe=0;Pe<6;Pe++)if(ne){Ae?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,se[Pe].width,se[Pe].height,_e,Te,se[Pe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,se[Pe].width,se[Pe].height,0,_e,Te,se[Pe].data);for(let We=0;We<ze.length;We++){let w=ze[We].image[Pe].image;Ae?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,We+1,0,0,w.width,w.height,_e,Te,w.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,We+1,Ee,w.width,w.height,0,_e,Te,w.data)}}else{Ae?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,_e,Te,se[Pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,_e,Te,se[Pe]);for(let We=0;We<ze.length;We++){let w=ze[We];Ae?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,We+1,0,0,_e,Te,w.image[Pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,We+1,Ee,_e,Te,w.image[Pe])}}}_(G,Me)&&g(r.TEXTURE_CUBE_MAP),te.__version=J.version,G.onUpdate&&G.onUpdate(G)}ae.__version=G.version})($,N,L):t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+L)},this.rebindTextures=function(N,L,$){let ae=n.get(N);L!==void 0&&k(ae.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&q(N)},this.setupRenderTarget=function(N){let L=N.texture,$=n.get(N),ae=n.get(L);N.addEventListener("dispose",b),N.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=L.version,a.memory.textures++);let G=N.isWebGLCubeRenderTarget===!0,oe=N.isWebGLMultipleRenderTargets===!0,K=m(N)||l;if(G){$.__webglFramebuffer=[];for(let J=0;J<6;J++)if(l&&L.mipmaps&&L.mipmaps.length>0){$.__webglFramebuffer[J]=[];for(let te=0;te<L.mipmaps.length;te++)$.__webglFramebuffer[J][te]=r.createFramebuffer()}else $.__webglFramebuffer[J]=r.createFramebuffer()}else{if(l&&L.mipmaps&&L.mipmaps.length>0){$.__webglFramebuffer=[];for(let J=0;J<L.mipmaps.length;J++)$.__webglFramebuffer[J]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(oe)if(i.drawBuffers){let J=N.texture;for(let te=0,ce=J.length;te<ce;te++){let le=n.get(J[te]);le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&N.samples>0&&Y(N)===!1){let J=oe?L:[L];$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let te=0;te<J.length;te++){let ce=J[te];$.__webglColorRenderbuffer[te]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[te]);let le=s.convert(ce.format,ce.colorSpace),D=s.convert(ce.type),he=x(ce.internalFormat,le,D,ce.colorSpace,N.isXRRenderTarget===!0),ne=W(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,he,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+te,r.RENDERBUFFER,$.__webglColorRenderbuffer[te])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),O($.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(G){t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),I(r.TEXTURE_CUBE_MAP,L,K);for(let J=0;J<6;J++)if(l&&L.mipmaps&&L.mipmaps.length>0)for(let te=0;te<L.mipmaps.length;te++)k($.__webglFramebuffer[J][te],N,L,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,te);else k($.__webglFramebuffer[J],N,L,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);_(L,K)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){let J=N.texture;for(let te=0,ce=J.length;te<ce;te++){let le=J[te],D=n.get(le);t.bindTexture(r.TEXTURE_2D,D.__webglTexture),I(r.TEXTURE_2D,le,K),k($.__webglFramebuffer,N,le,r.COLOR_ATTACHMENT0+te,r.TEXTURE_2D,0),_(le,K)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let J=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(l?J=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(J,ae.__webglTexture),I(J,L,K),l&&L.mipmaps&&L.mipmaps.length>0)for(let te=0;te<L.mipmaps.length;te++)k($.__webglFramebuffer[te],N,L,r.COLOR_ATTACHMENT0,J,te);else k($.__webglFramebuffer,N,L,r.COLOR_ATTACHMENT0,J,0);_(L,K)&&g(J),t.unbindTexture()}N.depthBuffer&&q(N)},this.updateRenderTargetMipmap=function(N){let L=m(N)||l,$=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let ae=0,G=$.length;ae<G;ae++){let oe=$[ae];if(_(oe,L)){let K=N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,J=n.get(oe).__webglTexture;t.bindTexture(K,J),g(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(N){if(l&&N.samples>0&&Y(N)===!1){let L=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],$=N.width,ae=N.height,G=r.COLOR_BUFFER_BIT,oe=[],K=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=n.get(N),te=N.isWebGLMultipleRenderTargets===!0;if(te)for(let ce=0;ce<L.length;ce++)t.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,J.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let ce=0;ce<L.length;ce++){oe.push(r.COLOR_ATTACHMENT0+ce),N.depthBuffer&&oe.push(K);let le=J.__ignoreDepthValues!==void 0&&J.__ignoreDepthValues;if(le===!1&&(N.depthBuffer&&(G|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&(G|=r.STENCIL_BUFFER_BIT)),te&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,J.__webglColorRenderbuffer[ce]),le===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[K]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[K])),te){let D=n.get(L[ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,D,0)}r.blitFramebuffer(0,0,$,ae,0,0,$,ae,G,r.NEAREST),o&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,oe)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),te)for(let ce=0;ce<L.length;ce++){t.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,J.__webglColorRenderbuffer[ce]);let le=n.get(L[ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,J.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,le,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=k,this.useMultisampledRTT=Y}function Kf(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,l=et.getTransfer(s);if(i===xi)return r.UNSIGNED_BYTE;if(i===Iu)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Nu)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Vl)return r.UNSIGNED_SHORT;if(i===Pu)return r.INT;if(i===Jn)return r.UNSIGNED_INT;if(i===Nn)return r.FLOAT;if(i===Zr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===mn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===vi)return r.DEPTH_COMPONENT;if(i===or)return r.DEPTH_STENCIL;if(i===Zo)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Du)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Uu)return r.RG_INTEGER;if(i===Ou)return r.RGBA_INTEGER;if(i===so||i===ao||i===oo||i===lo)if(l===lt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===so)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===so)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Vc||i===Wc||i===Xc||i===jc){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Vc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===zu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===qc||i===Yc){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===qc)return l===lt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Yc)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===Zc||i===Kc||i===Jc||i===$c||i===Qc||i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===Zc)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$c)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qc)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eh)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===th)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nh)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ih)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rh)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sh)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oh)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lh)return l===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===co||i===ch||i===hh){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===co)return l===lt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ch)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===uh||i===dh||i===ph){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===co)return a.COMPRESSED_RED_RGTC1_EXT;if(i===uh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ph)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===_i?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var hl=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ge=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jf={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),_=this._getHandJoint(o,y);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;o.inputState.pinching&&d>p+f?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=p-f&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return l!==null&&(l.visible=i!==null),c!==null&&(c.visible=s!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ul=class extends ti{constructor(e,t){super();let n=this,i=null,s=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,d=null,p=null,f=null,y=t.getContextAttributes(),m=null,_=null,g=[],x=[],T=new pe,C=null,S=new mt;S.layers.enable(1),S.viewport=new rt;let b=new mt;b.layers.enable(2),b.viewport=new rt;let R=[S,b],E=new hl;E.layers.enable(1),E.layers.enable(2);let U=null,A=null;function M(W){let Y=x.indexOf(W.inputSource);if(Y===-1)return;let ue=g[Y];ue!==void 0&&(ue.update(W.inputSource,W.frame,o||a),ue.dispatchEvent({type:W.type,data:W.inputSource}))}function P(){i.removeEventListener("select",M),i.removeEventListener("selectstart",M),i.removeEventListener("selectend",M),i.removeEventListener("squeeze",M),i.removeEventListener("squeezestart",M),i.removeEventListener("squeezeend",M),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",I);for(let W=0;W<g.length;W++){let Y=x[W];Y!==null&&(x[W]=null,g[W].disconnect(Y))}U=null,A=null,e.setRenderTarget(m),p=null,d=null,u=null,i=null,_=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function I(W){for(let Y=0;Y<W.removed.length;Y++){let ue=W.removed[Y],N=x.indexOf(ue);N>=0&&(x[N]=null,g[N].disconnect(ue))}for(let Y=0;Y<W.added.length;Y++){let ue=W.added[Y],N=x.indexOf(ue);if(N===-1){for(let $=0;$<g.length;$++){if($>=x.length){x.push(ue),N=$;break}if(x[$]===null){x[$]=ue,N=$;break}}if(N===-1)break}let L=g[N];L&&L.connect(ue)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=g[W];return Y===void 0&&(Y=new Xr,g[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=g[W];return Y===void 0&&(Y=new Xr,g[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=g[W];return Y===void 0&&(Y=new Xr,g[W]=Y),Y.getHandSpace()},this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(W){o=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",M),i.addEventListener("selectstart",M),i.addEventListener("selectend",M),i.addEventListener("squeeze",M),i.addEventListener("squeezestart",M),i.addEventListener("squeezeend",M),i.addEventListener("end",P),i.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Y={antialias:i.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,Y),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Un(p.framebufferWidth,p.framebufferHeight,{format:mn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let Y=null,ue=null,N=null;y.depth&&(N=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=y.stencil?or:vi,ue=y.stencil?_i:Jn);let L={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(L),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Un(d.textureWidth,d.textureHeight,{format:mn,type:xi,depthTexture:new Sa(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=d.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await i.requestReferenceSpace(l),q.setContext(i),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let B=new z,F=new z;function k(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;E.near=b.near=S.near=W.near,E.far=b.far=S.far=W.far,U===E.near&&A===E.far||(i.updateRenderState({depthNear:E.near,depthFar:E.far}),U=E.near,A=E.far);let Y=W.parent,ue=E.cameras;k(E,Y);for(let N=0;N<ue.length;N++)k(ue[N],Y);ue.length===2?(function(N,L,$){B.setFromMatrixPosition(L.matrixWorld),F.setFromMatrixPosition($.matrixWorld);let ae=B.distanceTo(F),G=L.projectionMatrix.elements,oe=$.projectionMatrix.elements,K=G[14]/(G[10]-1),J=G[14]/(G[10]+1),te=(G[9]+1)/G[5],ce=(G[9]-1)/G[5],le=(G[8]-1)/G[0],D=(oe[8]+1)/oe[0],he=K*le,ne=K*D,se=ae/(-le+D),de=se*-le;L.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(de),N.translateZ(se),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert();let Me=K+se,_e=J+se,Te=he-de,Ee=ne+(ae-de),Ae=te*J/_e*Me,Ce=ce*J/_e*Me;N.projectionMatrix.makePerspective(Te,Ee,Ae,Ce,Me,_e),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()})(E,S,b):E.projectionMatrix.copy(S.projectionMatrix),(function(N,L,$){$===null?N.matrix.copy(L.matrixWorld):(N.matrix.copy($.matrixWorld),N.matrix.invert(),N.matrix.multiply(L.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(L.projectionMatrix),N.projectionMatrixInverse.copy(L.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=2*hr*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)})(W,E,Y)},this.getCamera=function(){return E},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)};let O=null,q=new Wu;q.setAnimationLoop((function(W,Y){if(h=Y.getViewerPose(o||a),f=Y,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let N=!1;ue.length!==E.cameras.length&&(E.cameras.length=0,N=!0);for(let L=0;L<ue.length;L++){let $=ue[L],ae=null;if(p!==null)ae=p.getViewport($);else{let oe=u.getViewSubImage(d,$);ae=oe.viewport,L===0&&(e.setRenderTargetTextures(_,oe.colorTexture,d.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(_))}let G=R[L];G===void 0&&(G=new mt,G.layers.enable(L),G.viewport=new rt,R[L]=G),G.matrix.fromArray($.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray($.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ae.x,ae.y,ae.width,ae.height),L===0&&(E.matrix.copy(G.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),N===!0&&E.cameras.push(G)}}for(let ue=0;ue<g.length;ue++){let N=x[ue],L=g[ue];N!==null&&L!==void 0&&L.update(N,Y,o||a)}O&&O(W,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),f=null})),this.setAnimationLoop=function(W){O=W},this.dispose=function(){}}};function $f(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Gt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Gt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let l=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*l,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Vu(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,l,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(o,h){h.gradientMap&&(o.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(o,h){o.specular.value.copy(h.specular),o.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(o,h){o.metalness.value=h.metalness,h.metalnessMap&&(o.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,o.metalnessMapTransform)),o.roughness.value=h.roughness,h.roughnessMap&&(o.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,o.roughnessMapTransform)),e.get(h).envMap&&(o.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(o,h,u){o.ior.value=h.ior,h.sheen>0&&(o.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),o.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(o.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,o.sheenColorMapTransform)),h.sheenRoughnessMap&&(o.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,o.sheenRoughnessMapTransform))),h.clearcoat>0&&(o.clearcoat.value=h.clearcoat,o.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(o.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,o.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(o.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,o.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(o.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,o.clearcoatNormalMapTransform),o.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gt&&o.clearcoatNormalScale.value.negate())),h.iridescence>0&&(o.iridescence.value=h.iridescence,o.iridescenceIOR.value=h.iridescenceIOR,o.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],o.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(o.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,o.iridescenceMapTransform)),h.iridescenceThicknessMap&&(o.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,o.iridescenceThicknessMapTransform))),h.transmission>0&&(o.transmission.value=h.transmission,o.transmissionSamplerMap.value=u.texture,o.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(o.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,o.transmissionMapTransform)),o.thickness.value=h.thickness,h.thicknessMap&&(o.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,o.thicknessMapTransform)),o.attenuationDistance.value=h.attenuationDistance,o.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(o.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(o.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,o.anisotropyMapTransform))),o.specularIntensity.value=h.specularIntensity,o.specularColor.value.copy(h.specularColor),h.specularColorMap&&(o.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,o.specularColorMapTransform)),h.specularIntensityMap&&(o.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,o.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(o,h){h.matcap&&(o.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(o,h){let u=e.get(h).light;o.referencePosition.value.setFromMatrixPosition(u.matrixWorld),o.nearDistance.value=u.shadow.camera.near,o.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(o,h){o.diffuse.value.copy(h.color),o.opacity.value=h.opacity,h.map&&(o.map.value=h.map,t(h.map,o.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(o,h){o.dashSize.value=h.dashSize,o.totalSize.value=h.dashSize+h.gapSize,o.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(o,h,u,d){o.diffuse.value.copy(h.color),o.opacity.value=h.opacity,o.size.value=h.size*u,o.scale.value=.5*d,h.map&&(o.map.value=h.map,t(h.map,o.uvTransform)),h.alphaMap&&(o.alphaMap.value=h.alphaMap,t(h.alphaMap,o.alphaMapTransform)),h.alphaTest>0&&(o.alphaTest.value=h.alphaTest)})(i,s,a,l):s.isSpriteMaterial?(function(o,h){o.diffuse.value.copy(h.color),o.opacity.value=h.opacity,o.rotation.value=h.rotation,h.map&&(o.map.value=h.map,t(h.map,o.mapTransform)),h.alphaMap&&(o.alphaMap.value=h.alphaMap,t(h.alphaMap,o.alphaMapTransform)),h.alphaTest>0&&(o.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Qf(r,e,t,n){let i={},s={},a=[],l=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(u,d,p,f){let y=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let _=f[m];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return f[m]=y,!0}else if(_.equals(y)===!1)return _.copy(y),!0}return!1}function o(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let _=m.uniforms,g=0,x=16;for(let C=0,S=_.length;C<S;C++){let b=Array.isArray(_[C])?_[C]:[_[C]];for(let R=0,E=b.length;R<E;R++){let U=b[R],A=Array.isArray(U.value)?U.value:[U.value];for(let M=0,P=A.length;M<P;M++){let I=o(A[M]),B=g%x;B!==0&&x-B<I.boundary&&(g+=x-B),U.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=g,g+=I.storage}}}let T=g%x;T>0&&(g+=x-T),m.__size=g,m.__cache={}})(u),p=(function(m){let _=(function(){for(let C=0;C<l;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=_;let g=r.createBuffer(),x=m.__size,T=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,x,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,g),g})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let y=e.render.frame;s[u.id]!==y&&((function(m){let _=i[m.id],g=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let T=0,C=g.length;T<C;T++){let S=Array.isArray(g[T])?g[T]:[g[T]];for(let b=0,R=S.length;b<R;b++){let E=S[b];if(c(E,T,b,x)===!0){let U=E.__offset,A=Array.isArray(E.value)?E.value:[E.value],M=0;for(let P=0;P<A.length;P++){let I=A[P],B=o(I);typeof I=="number"||typeof I=="boolean"?(E.__data[0]=I,r.bufferSubData(r.UNIFORM_BUFFER,U+M,E.__data)):I.isMatrix3?(E.__data[0]=I.elements[0],E.__data[1]=I.elements[1],E.__data[2]=I.elements[2],E.__data[3]=0,E.__data[4]=I.elements[3],E.__data[5]=I.elements[4],E.__data[6]=I.elements[5],E.__data[7]=0,E.__data[8]=I.elements[6],E.__data[9]=I.elements[7],E.__data[10]=I.elements[8],E.__data[11]=0):(I.toArray(E.__data,M),M+=B.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=y)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var fr=class{constructor(e={}){let{canvas:t=op(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),f=new Int32Array(4),y=null,m=null,_=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this._useLegacyLights=!1,this.toneMapping=Qn,this.toneMappingExposure=1;let x=this,T=!1,C=0,S=0,b=null,R=-1,E=null,U=new rt,A=new rt,M=null,P=new Oe(0),I=0,B=t.width,F=t.height,k=1,O=null,q=null,W=new rt(0,0,B,F),Y=new rt(0,0,B,F),ue=!1,N=new dr,L=!1,$=!1,ae=null,G=new Be,oe=new pe,K=new z,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function te(){return b===null?k:1}let ce,le,D,he,ne,se,de,Me,_e,Te,Ee,Ae,Ce,ze,tt,Pe,We,w,X,ee,Se,ve,ie,ge,Q=n;function Ne(V,v){for(let H=0;H<V.length;H++){let Z=V[H],j=t.getContext(Z,v);if(j!==null)return j}return null}try{let V={alpha:!0,depth:i,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",Xt,!1),t.addEventListener("webglcontextcreationerror",oi,!1),Q===null){let v=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&v.shift(),Q=Ne(v,V),Q===null)throw Ne(v)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Q.getShaderPrecisionFormat===void 0&&(Q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}function Ve(){ce=new Np(Q),le=new Cp(Q,ce,e),ce.init(le),ve=new Kf(Q,ce,le),D=new Yf(Q,ce,le),he=new Op(Q),ne=new Ff,se=new Zf(Q,ce,D,ne,le,ve,he),de=new Pp(x),Me=new Ip(x),_e=new wp(Q,le),ie=new Ep(Q,ce,_e,le),Te=new Dp(Q,_e,he,ie),Ee=new kp(Q,Te,_e,he),X=new Fp(Q,le,se),Pe=new Lp(ne),Ae=new Bf(x,de,Me,ce,le,ie,Pe),Ce=new $f(x,ne),ze=new Gf,tt=new jf(ce,le),w=new Ap(x,de,Me,D,Ee,d,c),We=new qf(x,Ee,le),ge=new Qf(Q,he,le,D),ee=new Rp(Q,ce,he,le),Se=new Up(Q,ce,he,le),he.programs=Ae.programs,x.capabilities=le,x.extensions=ce,x.properties=ne,x.renderLists=ze,x.shadowMap=We,x.state=D,x.info=he}Ve();let Fe=new ul(x,Q);function pt(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let V=he.autoReset,v=We.enabled,H=We.autoUpdate,Z=We.needsUpdate,j=We.type;Ve(),he.autoReset=V,We.enabled=v,We.autoUpdate=H,We.needsUpdate=Z,We.type=j}function oi(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function an(V){let v=V.target;v.removeEventListener("dispose",an),(function(H){(function(Z){let j=ne.get(Z).programs;j!==void 0&&(j.forEach((function(re){Ae.releaseProgram(re)})),Z.isShaderMaterial&&Ae.releaseShaderCache(Z))})(H),ne.remove(H)})(v)}function ws(V,v,H){V.transparent===!0&&V.side===2&&V.forceSinglePass===!1?(V.side=Gt,V.needsUpdate=!0,zi(V,v,H),V.side=bn,V.needsUpdate=!0,zi(V,v,H),V.side=2):zi(V,v,H)}this.xr=Fe,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let V=ce.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=ce.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(V){V!==void 0&&(k=V,this.setSize(B,F,!1))},this.getSize=function(V){return V.set(B,F)},this.setSize=function(V,v,H=!0){Fe.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(B=V,F=v,t.width=Math.floor(V*k),t.height=Math.floor(v*k),H===!0&&(t.style.width=V+"px",t.style.height=v+"px"),this.setViewport(0,0,V,v))},this.getDrawingBufferSize=function(V){return V.set(B*k,F*k).floor()},this.setDrawingBufferSize=function(V,v,H){B=V,F=v,k=H,t.width=Math.floor(V*H),t.height=Math.floor(v*H),this.setViewport(0,0,V,v)},this.getCurrentViewport=function(V){return V.copy(U)},this.getViewport=function(V){return V.copy(W)},this.setViewport=function(V,v,H,Z){V.isVector4?W.set(V.x,V.y,V.z,V.w):W.set(V,v,H,Z),D.viewport(U.copy(W).multiplyScalar(k).floor())},this.getScissor=function(V){return V.copy(Y)},this.setScissor=function(V,v,H,Z){V.isVector4?Y.set(V.x,V.y,V.z,V.w):Y.set(V,v,H,Z),D.scissor(A.copy(Y).multiplyScalar(k).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(V){D.setScissorTest(ue=V)},this.setOpaqueSort=function(V){O=V},this.setTransparentSort=function(V){q=V},this.getClearColor=function(V){return V.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor.apply(w,arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha.apply(w,arguments)},this.clear=function(V=!0,v=!0,H=!0){let Z=0;if(V){let j=!1;if(b!==null){let re=b.texture.format;j=re===Ou||re===Uu||re===Du}if(j){let re=b.texture.type,xe=re===xi||re===Jn||re===Vl||re===_i||re===Iu||re===Nu,me=w.getClearColor(),ye=w.getClearAlpha(),Le=me.r,we=me.g,De=me.b;xe?(p[0]=Le,p[1]=we,p[2]=De,p[3]=ye,Q.clearBufferuiv(Q.COLOR,0,p)):(f[0]=Le,f[1]=we,f[2]=De,f[3]=ye,Q.clearBufferiv(Q.COLOR,0,f))}else Z|=Q.COLOR_BUFFER_BIT}v&&(Z|=Q.DEPTH_BUFFER_BIT),H&&(Z|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",Xt,!1),t.removeEventListener("webglcontextcreationerror",oi,!1),ze.dispose(),tt.dispose(),ne.dispose(),de.dispose(),Me.dispose(),Ee.dispose(),ie.dispose(),ge.dispose(),Ae.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Rr),Fe.removeEventListener("sessionend",on),ae&&(ae.dispose(),ae=null),ln.stop()},this.renderBufferDirect=function(V,v,H,Z,j,re){v===null&&(v=J);let xe=j.isMesh&&j.matrixWorld.determinant()<0,me=(function(dt,St,kt,Ze,Ke){St.isScene!==!0&&(St=J),se.resetTextureUnits();let Ir=St.fog,to=Ze.isMeshStandardMaterial?St.environment:null,Wd=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:xt,Rs=(Ze.isMeshStandardMaterial?Me:de).get(Ze.envMap||to),Xd=Ze.vertexColors===!0&&!!kt.attributes.color&&kt.attributes.color.itemSize===4,jd=!!kt.attributes.tangent&&(!!Ze.normalMap||Ze.anisotropy>0),qd=!!kt.morphAttributes.position,Yd=!!kt.morphAttributes.normal,Zd=!!kt.morphAttributes.color,Bc=Qn;Ze.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Bc=x.toneMapping));let Fc=kt.morphAttributes.position||kt.morphAttributes.normal||kt.morphAttributes.color,Kd=Fc!==void 0?Fc.length:0,Qe=ne.get(Ze),Jd=m.state.lights;if(L===!0&&($===!0||dt!==E)){let $t=dt===E&&Ze.id===R;Pe.setState(Ze,dt,$t)}let cn=!1;Ze.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Jd.state.version||Qe.outputColorSpace!==Wd||Ke.isBatchedMesh&&Qe.batching===!1?cn=!0:Ke.isBatchedMesh||Qe.batching!==!0?Ke.isInstancedMesh&&Qe.instancing===!1?cn=!0:Ke.isInstancedMesh||Qe.instancing!==!0?Ke.isSkinnedMesh&&Qe.skinning===!1?cn=!0:Ke.isSkinnedMesh||Qe.skinning!==!0?Ke.isInstancedMesh&&Qe.instancingColor===!0&&Ke.instanceColor===null||Ke.isInstancedMesh&&Qe.instancingColor===!1&&Ke.instanceColor!==null||Qe.envMap!==Rs||Ze.fog===!0&&Qe.fog!==Ir?cn=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===Pe.numPlanes&&Qe.numIntersection===Pe.numIntersection?(Qe.vertexAlphas!==Xd||Qe.vertexTangents!==jd||Qe.morphTargets!==qd||Qe.morphNormals!==Yd||Qe.morphColors!==Zd||Qe.toneMapping!==Bc||le.isWebGL2===!0&&Qe.morphTargetsCount!==Kd)&&(cn=!0):cn=!0:cn=!0:cn=!0:cn=!0:(cn=!0,Qe.__version=Ze.version);let ci=Qe.currentProgram;cn===!0&&(ci=zi(Ze,St,Ke));let kc=!1,Nr=!1,no=!1,Rt=ci.getUniforms(),hi=Qe.uniforms;if(D.useProgram(ci.program)&&(kc=!0,Nr=!0,no=!0),Ze.id!==R&&(R=Ze.id,Nr=!0),kc||E!==dt){Rt.setValue(Q,"projectionMatrix",dt.projectionMatrix),Rt.setValue(Q,"viewMatrix",dt.matrixWorldInverse);let $t=Rt.map.cameraPosition;$t!==void 0&&$t.setValue(Q,K.setFromMatrixPosition(dt.matrixWorld)),le.logarithmicDepthBuffer&&Rt.setValue(Q,"logDepthBufFC",2/(Math.log(dt.far+1)/Math.LN2)),(Ze.isMeshPhongMaterial||Ze.isMeshToonMaterial||Ze.isMeshLambertMaterial||Ze.isMeshBasicMaterial||Ze.isMeshStandardMaterial||Ze.isShaderMaterial)&&Rt.setValue(Q,"isOrthographic",dt.isOrthographicCamera===!0),E!==dt&&(E=dt,Nr=!0,no=!0)}if(Ke.isSkinnedMesh){Rt.setOptional(Q,Ke,"bindMatrix"),Rt.setOptional(Q,Ke,"bindMatrixInverse");let $t=Ke.skeleton;$t&&(le.floatVertexTextures?($t.boneTexture===null&&$t.computeBoneTexture(),Rt.setValue(Q,"boneTexture",$t.boneTexture,se)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ke.isBatchedMesh&&(Rt.setOptional(Q,Ke,"batchingTexture"),Rt.setValue(Q,"batchingTexture",Ke._matricesTexture,se));let io=kt.morphAttributes;(io.position!==void 0||io.normal!==void 0||io.color!==void 0&&le.isWebGL2===!0)&&X.update(Ke,kt,ci),(Nr||Qe.receiveShadow!==Ke.receiveShadow)&&(Qe.receiveShadow=Ke.receiveShadow,Rt.setValue(Q,"receiveShadow",Ke.receiveShadow)),Ze.isMeshGouraudMaterial&&Ze.envMap!==null&&(hi.envMap.value=Rs,hi.flipEnvMap.value=Rs.isCubeTexture&&Rs.isRenderTargetTexture===!1?-1:1),Nr&&(Rt.setValue(Q,"toneMappingExposure",x.toneMappingExposure),Qe.needsLights&&(hn=no,(yn=hi).ambientLightColor.needsUpdate=hn,yn.lightProbe.needsUpdate=hn,yn.directionalLights.needsUpdate=hn,yn.directionalLightShadows.needsUpdate=hn,yn.pointLights.needsUpdate=hn,yn.pointLightShadows.needsUpdate=hn,yn.spotLights.needsUpdate=hn,yn.spotLightShadows.needsUpdate=hn,yn.rectAreaLights.needsUpdate=hn,yn.hemisphereLights.needsUpdate=hn),Ir&&Ze.fog===!0&&Ce.refreshFogUniforms(hi,Ir),Ce.refreshMaterialUniforms(hi,Ze,k,F,ae),rr.upload(Q,Lr(Qe),hi,se));var yn,hn;if(Ze.isShaderMaterial&&Ze.uniformsNeedUpdate===!0&&(rr.upload(Q,Lr(Qe),hi,se),Ze.uniformsNeedUpdate=!1),Ze.isSpriteMaterial&&Rt.setValue(Q,"center",Ke.center),Rt.setValue(Q,"modelViewMatrix",Ke.modelViewMatrix),Rt.setValue(Q,"normalMatrix",Ke.normalMatrix),Rt.setValue(Q,"modelMatrix",Ke.matrixWorld),Ze.isShaderMaterial||Ze.isRawShaderMaterial){let $t=Ze.uniformsGroups;for(let ro=0,$d=$t.length;ro<$d;ro++)if(le.isWebGL2){let Gc=$t[ro];ge.update(Gc,ci),ge.bind(Gc,ci)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ci})(V,v,H,Z,j);D.setMaterial(Z,xe);let ye=H.index,Le=1;if(Z.wireframe===!0){if(ye=Te.getWireframeAttribute(H),ye===void 0)return;Le=2}let we=H.drawRange,De=H.attributes.position,He=we.start*Le,ke=(we.start+we.count)*Le;re!==null&&(He=Math.max(He,re.start*Le),ke=Math.min(ke,(re.start+re.count)*Le)),ye!==null?(He=Math.max(He,0),ke=Math.min(ke,ye.count)):De!=null&&(He=Math.max(He,0),ke=Math.min(ke,De.count));let $e=ke-He;if($e<0||$e===1/0)return;let Et;ie.setup(j,Z,me,H,ye);let ot=ee;if(ye!==null&&(Et=_e.get(ye),ot=Se,ot.setIndex(Et)),j.isMesh)Z.wireframe===!0?(D.setLineWidth(Z.wireframeLinewidth*te()),ot.setMode(Q.LINES)):ot.setMode(Q.TRIANGLES);else if(j.isLine){let dt=Z.linewidth;dt===void 0&&(dt=1),D.setLineWidth(dt*te()),j.isLineSegments?ot.setMode(Q.LINES):j.isLineLoop?ot.setMode(Q.LINE_LOOP):ot.setMode(Q.LINE_STRIP)}else j.isPoints?ot.setMode(Q.POINTS):j.isSprite&&ot.setMode(Q.TRIANGLES);if(j.isBatchedMesh)ot.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)ot.renderInstances(He,$e,j.count);else if(H.isInstancedBufferGeometry){let dt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,St=Math.min(H.instanceCount,dt);ot.renderInstances(He,$e,St)}else ot.render(He,$e)},this.compile=function(V,v,H=null){H===null&&(H=V),m=tt.get(H),m.init(),g.push(m),H.traverseVisible((function(j){j.isLight&&j.layers.test(v.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))})),V!==H&&V.traverseVisible((function(j){j.isLight&&j.layers.test(v.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))})),m.setupLights(x._useLegacyLights);let Z=new Set;return V.traverse((function(j){let re=j.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let me=re[xe];ws(me,H,j),Z.add(me)}else ws(re,H,j),Z.add(re)})),g.pop(),m=null,Z},this.compileAsync=function(V,v,H=null){let Z=this.compile(V,v,H);return new Promise((j=>{function re(){Z.forEach((function(xe){ne.get(xe).currentProgram.isReady()&&Z.delete(xe)})),Z.size!==0?setTimeout(re,10):j(V)}ce.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)}))};let Oi=null;function Rr(){ln.stop()}function on(){ln.start()}let ln=new Wu;function Cr(V,v,H,Z){if(V.visible===!1)return;if(V.layers.test(v.layers)){if(V.isGroup)H=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(v);else if(V.isLight)m.pushLight(V),V.castShadow&&m.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||N.intersectsSprite(V)){Z&&K.setFromMatrixPosition(V.matrixWorld).applyMatrix4(G);let re=Ee.update(V),xe=V.material;xe.visible&&y.push(V,re,xe,H,K.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||N.intersectsObject(V))){let re=Ee.update(V),xe=V.material;if(Z&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),K.copy(V.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),K.copy(re.boundingSphere.center)),K.applyMatrix4(V.matrixWorld).applyMatrix4(G)),Array.isArray(xe)){let me=re.groups;for(let ye=0,Le=me.length;ye<Le;ye++){let we=me[ye],De=xe[we.materialIndex];De&&De.visible&&y.push(V,re,De,H,K.z,we)}}else xe.visible&&y.push(V,re,xe,H,K.z,null)}}let j=V.children;for(let re=0,xe=j.length;re<xe;re++)Cr(j[re],v,H,Z)}function As(V,v,H,Z){let j=V.opaque,re=V.transmissive,xe=V.transparent;m.setupLightsView(H),L===!0&&Pe.setGlobalState(x.clippingPlanes,H),re.length>0&&(function(me,ye,Le,we){if((Le.isScene===!0?Le.overrideMaterial:null)!==null)return;let He=le.isWebGL2;ae===null&&(ae=new Un(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")?Zr:xi,minFilter:Dn,samples:He?4:0})),x.getDrawingBufferSize(oe),He?ae.setSize(oe.x,oe.y):ae.setSize(fa(oe.x),fa(oe.y));let ke=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(P),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear();let $e=x.toneMapping;x.toneMapping=Qn,li(me,Le,we),se.updateMultisampleRenderTarget(ae),se.updateRenderTargetMipmap(ae);let Et=!1;for(let ot=0,dt=ye.length;ot<dt;ot++){let St=ye[ot],kt=St.object,Ze=St.geometry,Ke=St.material,Ir=St.group;if(Ke.side===2&&kt.layers.test(we.layers)){let to=Ke.side;Ke.side=Gt,Ke.needsUpdate=!0,Es(kt,Le,we,Ze,Ke,Ir),Ke.side=to,Ke.needsUpdate=!0,Et=!0}}Et===!0&&(se.updateMultisampleRenderTarget(ae),se.updateRenderTargetMipmap(ae)),x.setRenderTarget(ke),x.setClearColor(P,I),x.toneMapping=$e})(j,re,v,H),Z&&D.viewport(U.copy(Z)),j.length>0&&li(j,v,H),re.length>0&&li(re,v,H),xe.length>0&&li(xe,v,H),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function li(V,v,H){let Z=v.isScene===!0?v.overrideMaterial:null;for(let j=0,re=V.length;j<re;j++){let xe=V[j],me=xe.object,ye=xe.geometry,Le=Z===null?xe.material:Z,we=xe.group;me.layers.test(H.layers)&&Es(me,v,H,ye,Le,we)}}function Es(V,v,H,Z,j,re){V.onBeforeRender(x,v,H,Z,j,re),V.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),j.onBeforeRender(x,v,H,Z,V,re),j.transparent===!0&&j.side===2&&j.forceSinglePass===!1?(j.side=Gt,j.needsUpdate=!0,x.renderBufferDirect(H,v,Z,j,V,re),j.side=bn,j.needsUpdate=!0,x.renderBufferDirect(H,v,Z,j,V,re),j.side=2):x.renderBufferDirect(H,v,Z,j,V,re),V.onAfterRender(x,v,H,Z,j,re)}function zi(V,v,H){v.isScene!==!0&&(v=J);let Z=ne.get(V),j=m.state.lights,re=m.state.shadowsArray,xe=j.state.version,me=Ae.getParameters(V,j.state,re,v,H),ye=Ae.getProgramCacheKey(me),Le=Z.programs;Z.environment=V.isMeshStandardMaterial?v.environment:null,Z.fog=v.fog,Z.envMap=(V.isMeshStandardMaterial?Me:de).get(V.envMap||Z.environment),Le===void 0&&(V.addEventListener("dispose",an),Le=new Map,Z.programs=Le);let we=Le.get(ye);if(we!==void 0){if(Z.currentProgram===we&&Z.lightsStateVersion===xe)return Pr(V,me),we}else me.uniforms=Ae.getUniforms(V),V.onBuild(H,me,x),V.onBeforeCompile(me,x),we=Ae.acquireProgram(me,ye),Le.set(ye,we),Z.uniforms=me.uniforms;let De=Z.uniforms;return(V.isShaderMaterial||V.isRawShaderMaterial)&&V.clipping!==!0||(De.clippingPlanes=Pe.uniform),Pr(V,me),Z.needsLights=(function(He){return He.isMeshLambertMaterial||He.isMeshToonMaterial||He.isMeshPhongMaterial||He.isMeshStandardMaterial||He.isShadowMaterial||He.isShaderMaterial&&He.lights===!0})(V),Z.lightsStateVersion=xe,Z.needsLights&&(De.ambientLightColor.value=j.state.ambient,De.lightProbe.value=j.state.probe,De.directionalLights.value=j.state.directional,De.directionalLightShadows.value=j.state.directionalShadow,De.spotLights.value=j.state.spot,De.spotLightShadows.value=j.state.spotShadow,De.rectAreaLights.value=j.state.rectArea,De.ltc_1.value=j.state.rectAreaLTC1,De.ltc_2.value=j.state.rectAreaLTC2,De.pointLights.value=j.state.point,De.pointLightShadows.value=j.state.pointShadow,De.hemisphereLights.value=j.state.hemi,De.directionalShadowMap.value=j.state.directionalShadowMap,De.directionalShadowMatrix.value=j.state.directionalShadowMatrix,De.spotShadowMap.value=j.state.spotShadowMap,De.spotLightMatrix.value=j.state.spotLightMatrix,De.spotLightMap.value=j.state.spotLightMap,De.pointShadowMap.value=j.state.pointShadowMap,De.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.currentProgram=we,Z.uniformsList=null,we}function Lr(V){if(V.uniformsList===null){let v=V.currentProgram.getUniforms();V.uniformsList=rr.seqWithValue(v.seq,V.uniforms)}return V.uniformsList}function Pr(V,v){let H=ne.get(V);H.outputColorSpace=v.outputColorSpace,H.batching=v.batching,H.instancing=v.instancing,H.instancingColor=v.instancingColor,H.skinning=v.skinning,H.morphTargets=v.morphTargets,H.morphNormals=v.morphNormals,H.morphColors=v.morphColors,H.morphTargetsCount=v.morphTargetsCount,H.numClippingPlanes=v.numClippingPlanes,H.numIntersection=v.numClipIntersection,H.vertexAlphas=v.vertexAlphas,H.vertexTangents=v.vertexTangents,H.toneMapping=v.toneMapping}ln.setAnimationLoop((function(V){Oi&&Oi(V)})),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(V){Oi=V,Fe.setAnimationLoop(V),V===null?ln.stop():ln.start()},Fe.addEventListener("sessionstart",Rr),Fe.addEventListener("sessionend",on),this.render=function(V,v){if(v!==void 0&&v.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(v),v=Fe.getCamera()),V.isScene===!0&&V.onBeforeRender(x,V,v,b),m=tt.get(V,g.length),m.init(),g.push(m),G.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),N.setFromProjectionMatrix(G),$=this.localClippingEnabled,L=Pe.init(this.clippingPlanes,$),y=ze.get(V,_.length),y.init(),_.push(y),Cr(V,v,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(O,q),this.info.render.frame++,L===!0&&Pe.beginShadows();let H=m.state.shadowsArray;if(We.render(H,V,v),L===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),w.render(y,V),m.setupLights(x._useLegacyLights),v.isArrayCamera){let Z=v.cameras;for(let j=0,re=Z.length;j<re;j++){let xe=Z[j];As(y,V,xe,xe.viewport)}}else As(y,V,v);b!==null&&(se.updateMultisampleRenderTarget(b),se.updateRenderTargetMipmap(b)),V.isScene===!0&&V.onAfterRender(x,V,v),ie.resetDefaultState(),R=-1,E=null,g.pop(),m=g.length>0?g[g.length-1]:null,_.pop(),y=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(V,v,H){ne.get(V.texture).__webglTexture=v,ne.get(V.depthTexture).__webglTexture=H;let Z=ne.get(V);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=H===void 0,Z.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(V,v){let H=ne.get(V);H.__webglFramebuffer=v,H.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(V,v=0,H=0){b=V,C=v,S=H;let Z=!0,j=null,re=!1,xe=!1;if(V){let me=ne.get(V);me.__useDefaultFramebuffer!==void 0?(D.bindFramebuffer(Q.FRAMEBUFFER,null),Z=!1):me.__webglFramebuffer===void 0?se.setupRenderTarget(V):me.__hasExternalTextures&&se.rebindTextures(V,ne.get(V.texture).__webglTexture,ne.get(V.depthTexture).__webglTexture);let ye=V.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(xe=!0);let Le=ne.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(j=Array.isArray(Le[v])?Le[v][H]:Le[v],re=!0):j=le.isWebGL2&&V.samples>0&&se.useMultisampledRTT(V)===!1?ne.get(V).__webglMultisampledFramebuffer:Array.isArray(Le)?Le[H]:Le,U.copy(V.viewport),A.copy(V.scissor),M=V.scissorTest}else U.copy(W).multiplyScalar(k).floor(),A.copy(Y).multiplyScalar(k).floor(),M=ue;if(D.bindFramebuffer(Q.FRAMEBUFFER,j)&&le.drawBuffers&&Z&&D.drawBuffers(V,j),D.viewport(U),D.scissor(A),D.setScissorTest(M),re){let me=ne.get(V.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+v,me.__webglTexture,H)}else if(xe){let me=ne.get(V.texture),ye=v||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,me.__webglTexture,H||0,ye)}R=-1},this.readRenderTargetPixels=function(V,v,H,Z,j,re,xe){if(!V||!V.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=ne.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&xe!==void 0&&(me=me[xe]),me){D.bindFramebuffer(Q.FRAMEBUFFER,me);try{let ye=V.texture,Le=ye.format,we=ye.type;if(Le!==mn&&ve.convert(Le)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let De=we===Zr&&(ce.has("EXT_color_buffer_half_float")||le.isWebGL2&&ce.has("EXT_color_buffer_float"));if(!(we===xi||ve.convert(we)===Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)||we===Nn&&(le.isWebGL2||ce.has("OES_texture_float")||ce.has("WEBGL_color_buffer_float"))||De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");v>=0&&v<=V.width-Z&&H>=0&&H<=V.height-j&&Q.readPixels(v,H,Z,j,ve.convert(Le),ve.convert(we),re)}finally{let ye=b!==null?ne.get(b).__webglFramebuffer:null;D.bindFramebuffer(Q.FRAMEBUFFER,ye)}}},this.copyFramebufferToTexture=function(V,v,H=0){let Z=Math.pow(2,-H),j=Math.floor(v.image.width*Z),re=Math.floor(v.image.height*Z);se.setTexture2D(v,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,H,0,0,V.x,V.y,j,re),D.unbindTexture()},this.copyTextureToTexture=function(V,v,H,Z=0){let j=v.image.width,re=v.image.height,xe=ve.convert(H.format),me=ve.convert(H.type);se.setTexture2D(H,0),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,H.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,H.unpackAlignment),v.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Z,V.x,V.y,j,re,xe,me,v.image.data):v.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Z,V.x,V.y,v.mipmaps[0].width,v.mipmaps[0].height,xe,v.mipmaps[0].data):Q.texSubImage2D(Q.TEXTURE_2D,Z,V.x,V.y,xe,me,v.image),Z===0&&H.generateMipmaps&&Q.generateMipmap(Q.TEXTURE_2D),D.unbindTexture()},this.copyTextureToTexture3D=function(V,v,H,Z,j=0){if(x.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let re=V.max.x-V.min.x+1,xe=V.max.y-V.min.y+1,me=V.max.z-V.min.z+1,ye=ve.convert(Z.format),Le=ve.convert(Z.type),we;if(Z.isData3DTexture)se.setTexture3D(Z,0),we=Q.TEXTURE_3D;else{if(!Z.isDataArrayTexture&&!Z.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");se.setTexture2DArray(Z,0),we=Q.TEXTURE_2D_ARRAY}Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,Z.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,Z.unpackAlignment);let De=Q.getParameter(Q.UNPACK_ROW_LENGTH),He=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),ke=Q.getParameter(Q.UNPACK_SKIP_PIXELS),$e=Q.getParameter(Q.UNPACK_SKIP_ROWS),Et=Q.getParameter(Q.UNPACK_SKIP_IMAGES),ot=H.isCompressedTexture?H.mipmaps[j]:H.image;Q.pixelStorei(Q.UNPACK_ROW_LENGTH,ot.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ot.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,V.min.x),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,V.min.y),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,V.min.z),H.isDataTexture||H.isData3DTexture?Q.texSubImage3D(we,j,v.x,v.y,v.z,re,xe,me,ye,Le,ot.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Q.compressedTexSubImage3D(we,j,v.x,v.y,v.z,re,xe,me,ye,ot.data)):Q.texSubImage3D(we,j,v.x,v.y,v.z,re,xe,me,ye,Le,ot),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,De),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,He),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,ke),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,$e),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,Et),j===0&&Z.generateMipmaps&&Q.generateMipmap(we),D.unbindTexture()},this.initTexture=function(V){V.isCubeTexture?se.setTextureCube(V,0):V.isData3DTexture?se.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?se.setTexture2DArray(V,0):se.setTexture2D(V,0),D.unbindTexture()},this.resetState=function(){C=0,S=0,b=null,D.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Wl?"display-p3":"srgb",t.unpackColorSpace=et.workingColorSpace===Xa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qe?Mi:Fu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Mi?qe:xt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},dl=class extends fr{};dl.prototype.isWebGL1Renderer=!0;var Ta=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mr=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=en()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zt=new z,es=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Km=new z,Jm=new z,$m=new z,Qm=new pe,eg=new pe,tg=new Be,ng=new z,ig=new z,rg=new z,sg=new pe,ag=new pe,og=new pe;var lg=new z,cg=new z;var nu=new z,iu=new rt,ru=new rt,em=new z,su=new Be,Js=new z,Do=new Ht,au=new Be,Uo=new Ti,wa=class extends Re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hc,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new At),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Js),this.boundingBox.expandByPoint(Js)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Js),this.boundingSphere.expandByPoint(Js)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),e.ray.intersectsSphere(Do)!==!1&&(au.copy(i).invert(),Uo.copy(e.ray).applyMatrix4(au),this.boundingBox!==null&&Uo.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Uo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;iu.fromBufferAttribute(i.attributes.skinIndex,e),ru.fromBufferAttribute(i.attributes.skinWeight,e),nu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=ru.getComponent(s);if(a!==0){let l=iu.getComponent(s);su.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(em.copy(nu).applyMatrix4(su),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},ts=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},ns=class extends wt{constructor(e=null,t=1,n=1,i,s,a,l,c,o=1003,h=1003,u,d){super(null,a,l,c,o,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ou=new Be,tm=new Be,Aa=class r{constructor(e=[],t=[]){this.uuid=en(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let l=e[s]?e[s].matrixWorld:tm;ou.multiplyMatrices(l,t[s]),ou.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ns(t,e,e,mn,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new ts),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let l=n[i];e.boneInverses.push(l.toArray())}return e}},zn=class extends yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new Be,lu=new Be,$s=[],cu=new At,nm=new Be,Fr=new Re,kr=new Ht,gr=class extends Re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new At),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),cu.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),kr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,er),lu.multiplyMatrices(n,er),Fr.matrixWorld=lu,Fr.raycast(e,$s);for(let a=0,l=$s.length;a<l;a++){let c=$s[a];c.instanceId=s,c.object=this,t.push(c)}$s.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var pl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var hg=new Be,ug=new Be,dg=new Be,pg=new Be,fg=new dr,mg=new At,gg=new Ht,yg=new z,xg=new pl,_g=new Re;var is=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hu=new z,uu=new z,du=new Be,Oo=new Ti,Qs=new Ht,yr=class extends ut{constructor(e=new Je,t=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)hu.fromBufferAttribute(t,i-1),uu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=hu.distanceTo(uu);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(i),Qs.radius+=s,e.ray.intersectsSphere(Qs)===!1)return;du.copy(i).invert(),Oo.copy(e.ray).applyMatrix4(du);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=new z,h=new z,u=new z,d=new z,p=this.isLineSegments?2:1,f=n.index,y=n.attributes.position;if(f!==null)for(let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count)-1;m<_;m+=p){let g=f.getX(m),x=f.getX(m+1);if(o.fromBufferAttribute(y,g),h.fromBufferAttribute(y,x),Oo.distanceSqToSegment(o,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(d);T<e.near||T>e.far||t.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,a.start),_=Math.min(y.count,a.start+a.count)-1;m<_;m+=p){if(o.fromBufferAttribute(y,m),h.fromBufferAttribute(y,m+1),Oo.distanceSqToSegment(o,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let g=e.ray.origin.distanceTo(d);g<e.near||g>e.far||t.push({distance:g,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}},pu=new z,fu=new z,Ea=class extends yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)pu.fromBufferAttribute(t,i),fu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pu.distanceTo(fu);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends yr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rs=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mu=new Be,fl=new Ti,ea=new Ht,ta=new z,Ca=class extends ut{constructor(e=new Je,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=s,e.ray.intersectsSphere(ea)===!1)return;mu.copy(i).invert(),fl.copy(e.ray).applyMatrix4(mu);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=n.index,h=n.attributes.position;if(o!==null)for(let u=Math.max(0,a.start),d=Math.min(o.count,a.start+a.count);u<d;u++){let p=o.getX(u);ta.fromBufferAttribute(h,p),gu(ta,p,c,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)ta.fromBufferAttribute(h,u),gu(ta,u,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function gu(r,e,t,n,i,s,a){let l=fl.distanceSqToPoint(r);if(l<t){let c=new z;fl.closestPointToPoint(r,c),c.applyMatrix4(n);let o=i.ray.origin.distanceTo(c);if(o<i.near||o>i.far)return;s.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,object:a})}}var Kt=class extends wt{constructor(e,t,n,i,s,a,l,c,o){super(e,t,n,i,s,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let l,c=0,o=s-1;for(;c<=o;)if(i=Math.floor(c+(o-c)/2),l=n[i]-a,l<0)c=i+1;else{if(!(l>0)){o=i;break}o=i-1}if(i=o,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),l=this.getPoint(s),c=t||(a.isVector2?new pe:new z);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new z,i=[],s=[],a=[],l=new z,c=new Be;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new z)}s[0]=new z,a[0]=new z;let o=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),d<=o&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],l),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(i[p-1],i[p]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(gt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(l,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(gt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(l.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ss=class extends nn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t){let n=t||new pe,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let l=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=o-this.aY;c=d*h-p*u+this.aX,o=d*u+p*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ml=class extends ss{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jl(){let r=0,e=0,t=0,n=0;function i(s,a,l,c){r=s,e=l,t=-3*s+3*a-2*l-c,n=2*s-2*a+l+c}return{initCatmullRom:function(s,a,l,c,o){i(a,l,o*(l-s),o*(c-a))},initNonuniformCatmullRom:function(s,a,l,c,o,h,u){let d=(a-s)/o-(l-s)/(o+h)+(l-a)/h,p=(l-a)/h-(c-a)/(h+u)+(c-l)/u;d*=h,p*=h,i(a,l,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var na=new z,zo=new jl,Bo=new jl,Fo=new jl,ni=class extends nn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,l,c,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:h===0&&o===s-1&&(o=s-2,h=1),this.closed||o>0?l=i[(o-1)%s]:(na.subVectors(i[0],i[1]).add(i[0]),l=na);let u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(na.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=na),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),zo.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,f,y,m),Bo.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,f,y,m),Fo.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,f,y,m)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),Bo.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Fo.initCatmullRom(l.z,u.z,d.z,c.z,this.tension));return n.set(zo.calc(h),Bo.calc(h),Fo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yu(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),l=r*r;return(2*t-2*n+s+a)*(r*l)+(-3*t+3*n-2*s-a)*l+s*r+t}function jr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function qr(r,e,t,n,i){return(function(s,a){let l=1-s;return l*l*l*a})(r,e)+(function(s,a){let l=1-s;return 3*l*l*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var La=class extends nn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(qr(e,i.x,s.x,a.x,l.x),qr(e,i.y,s.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends nn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(qr(e,i.x,s.x,a.x,l.x),qr(e,i.y,s.y,a.y,l.y),qr(e,i.z,s.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends nn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends nn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends nn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(jr(e,i.x,s.x,a.x),jr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends nn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(jr(e,i.x,s.x,a.x),jr(e,i.y,s.y,a.y),jr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),l=s-a,c=i[a===0?a:a-1],o=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(yu(l,c.x,o.x,h.x,u.x),yu(l,c.y,o.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}},Ua=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:ni,CubicBezierCurve:La,CubicBezierCurve3:gl,EllipseCurve:ss,LineCurve:Pa,LineCurve3:yl,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:Na,SplineCurve:Da}),xl=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,l=this.curves[s],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],l=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ua[i.type]().fromJSON(i))}return this}},wi=class extends xl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Pa(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ia(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let l=new La(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(s,a));return this.curves.push(l),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,i,s,a,l,c),this}absellipse(e,t,n,i,s,a,l,c){let o=new ss(e,t,n,i,s,a,l,c);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xr=class r extends Je{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=gt(i,0,2*Math.PI);let s=[],a=[],l=[],c=[],o=[],h=1/t,u=new z,d=new pe,p=new z,f=new z,y=new z,m=0,_=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,p.x=1*_,p.y=-m,p.z=0*_,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,p.x=1*_,p.y=-m,p.z=0*_,f.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(f)}for(let g=0;g<=t;g++){let x=n+g*h*i,T=Math.sin(x),C=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*T,u.y=e[S].y,u.z=e[S].x*C,a.push(u.x,u.y,u.z),d.x=g/t,d.y=S/(e.length-1),l.push(d.x,d.y);let b=c[3*S+0]*T,R=c[3*S+1],E=c[3*S+0]*C;o.push(b,R,E)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){let T=x+g*e.length,C=T,S=T+e.length,b=T+e.length+1,R=T+1;s.push(C,S,R),s.push(b,R,S)}this.setIndex(s),this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2)),this.setAttribute("normal",new Ue(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},_l=class r extends xr{constructor(e=1,t=1,n=4,i=8){let s=new wi;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Sn=class r extends Je{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],l=[],c=[],o=new z,h=new pe;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;o.x=e*Math.cos(p),o.y=e*Math.sin(p),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class r extends Je{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,l=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};let o=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,y=[],m=n/2,_=0;function g(x){let T=f,C=new pe,S=new z,b=0,R=x===!0?e:t,E=x===!0?1:-1;for(let A=1;A<=i;A++)u.push(0,m*E,0),d.push(0,E,0),p.push(.5,.5),f++;let U=f;for(let A=0;A<=i;A++){let M=A/i*c+l,P=Math.cos(M),I=Math.sin(M);S.x=R*I,S.y=m*E,S.z=R*P,u.push(S.x,S.y,S.z),d.push(0,E,0),C.x=.5*P+.5,C.y=.5*I*E+.5,p.push(C.x,C.y),f++}for(let A=0;A<i;A++){let M=T+A,P=U+A;x===!0?h.push(P,P+1,M):h.push(P+1,P,M),b+=3}o.addGroup(_,b,x===!0?1:2),_+=b}(function(){let x=new z,T=new z,C=0,S=(t-e)/n;for(let b=0;b<=s;b++){let R=[],E=b/s,U=E*(t-e)+e;for(let A=0;A<=i;A++){let M=A/i,P=M*c+l,I=Math.sin(P),B=Math.cos(P);T.x=U*I,T.y=-E*n+m,T.z=U*B,u.push(T.x,T.y,T.z),x.set(I,S,B).normalize(),d.push(x.x,x.y,x.z),p.push(M,1-E),R.push(f++)}y.push(R)}for(let b=0;b<i;b++)for(let R=0;R<s;R++){let E=y[R][b],U=y[R+1][b],A=y[R+1][b+1],M=y[R][b+1];h.push(E,U,M),h.push(U,A,M),C+=6}o.addGroup(_,C,0),_+=C})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},as=class r extends Ft{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,l=2*Math.PI){super(0,e,t,n,i,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ai=class r extends Je{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function l(d,p,f,y){let m=y+1,_=[];for(let g=0;g<=m;g++){_[g]=[];let x=d.clone().lerp(f,g/m),T=p.clone().lerp(f,g/m),C=m-g;for(let S=0;S<=C;S++)_[g][S]=S===0&&g===m?x:x.clone().lerp(T,S/C)}for(let g=0;g<m;g++)for(let x=0;x<2*(m-g)-1;x++){let T=Math.floor(x/2);x%2==0?(c(_[g][T+1]),c(_[g+1][T]),c(_[g][T])):(c(_[g][T+1]),c(_[g+1][T+1]),c(_[g+1][T]))}}function c(d){s.push(d.x,d.y,d.z)}function o(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,y){y<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=y/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new z,f=new z,y=new z;for(let m=0;m<t.length;m+=3)o(t[m+0],p),o(t[m+1],f),o(t[m+2],y),l(p,f,y,d)})(i),(function(d){let p=new z;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new z;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let y=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(y,1-m)}var p;(function(){let f=new z,y=new z,m=new z,_=new z,g=new pe,x=new pe,T=new pe;for(let C=0,S=0;C<s.length;C+=9,S+=6){f.set(s[C+0],s[C+1],s[C+2]),y.set(s[C+3],s[C+4],s[C+5]),m.set(s[C+6],s[C+7],s[C+8]),g.set(a[S+0],a[S+1]),x.set(a[S+2],a[S+3]),T.set(a[S+4],a[S+5]),_.copy(f).add(y).add(m).divideScalar(3);let b=u(_);h(g,S+0,f,b),h(x,S+2,y,b),h(T,S+4,m,b)}})(),(function(){for(let f=0;f<a.length;f+=6){let y=a[f+0],m=a[f+2],_=a[f+4],g=Math.max(y,m,_),x=Math.min(y,m,_);g>.9&&x<.1&&(y<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),_<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(s.slice(),3)),this.setAttribute("uv",new Ue(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},vl=class r extends Ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ia=new z,ra=new z,ko=new z,sa=new yi,Ml=class extends Je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(nr*t),a=e.getIndex(),l=e.getAttribute("position"),c=a?a.count:l.count,o=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<c;f+=3){a?(o[0]=a.getX(f),o[1]=a.getX(f+1),o[2]=a.getX(f+2)):(o[0]=f,o[1]=f+1,o[2]=f+2);let{a:y,b:m,c:_}=sa;if(y.fromBufferAttribute(l,o[0]),m.fromBufferAttribute(l,o[1]),_.fromBufferAttribute(l,o[2]),sa.getNormal(ko),u[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let x=(g+1)%3,T=u[g],C=u[x],S=sa[h[g]],b=sa[h[x]],R=`${T}_${C}`,E=`${C}_${T}`;E in d&&d[E]?(ko.dot(d[E].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(b.x,b.y,b.z)),d[E]=null):R in d||(d[R]={index0:o[g],index1:o[x],normal:ko.clone()})}}for(let f in d)if(d[f]){let{index0:y,index1:m}=d[f];ia.fromBufferAttribute(l,y),ra.fromBufferAttribute(l,m),p.push(ia.x,ia.y,ia.z),p.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new Ue(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Bn=class extends wi{constructor(e){super(e),this.uuid=en(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new wi().fromJSON(i))}return this}},im=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=xu(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let l,c,o,h,u,d,p;if(n&&(s=(function(f,y,m,_){let g=[],x,T,C,S,b;for(x=0,T=y.length;x<T;x++)C=y[x]*_,S=x<T-1?y[x+1]*_:f.length,b=xu(f,C,S,_,!1),b===b.next&&(b.steiner=!0),g.push(um(b));for(g.sort(lm),x=0;x<g.length;x++)m=cm(g[x],m);return m})(r,e,s,t)),r.length>80*t){l=o=r[0],c=h=r[1];for(let f=t;f<i;f+=t)u=r[f],d=r[f+1],u<l&&(l=u),d<c&&(c=d),u>o&&(o=u),d>h&&(h=d);p=Math.max(o-l,h-c),p=p!==0?32767/p:0}return os(s,a,t,l,c,p,0),a};function xu(r,e,t,n,i){let s,a;if(i===(function(l,c,o,h){let u=0;for(let d=c,p=o-h;d<o;d+=h)u+=(l[p]-l[d])*(l[d+1]+l[p+1]),p=d;return u})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=_u(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=_u(s,r[s],r[s+1],a);return a&&qa(a,a.next)&&(cs(a),a=a.next),a}function Ei(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!qa(n,n.next)&&ht(n.prev,n,n.next)!==0)n=n.next;else{if(cs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function os(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=bl(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(y){let m,_,g,x,T,C,S,b,R=1;do{for(_=y,y=null,T=null,C=0;_;){for(C++,g=_,S=0,m=0;m<R&&(S++,g=g.nextZ,g);m++);for(b=R;S>0||b>0&&g;)S!==0&&(b===0||!g||_.z<=g.z)?(x=_,_=_.nextZ,S--):(x=g,g=g.nextZ,b--),T?T.nextZ=x:y=x,x.prevZ=T,T=x;_=g}T.nextZ=null,R*=2}while(C>1)})(f)})(r,n,i,s);let l,c,o=r;for(;r.prev!==r.next;)if(l=r.prev,c=r.next,s?sm(r,n,i,s):rm(r))e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),cs(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?os(r=am(Ei(r),e,t),e,t,n,i,s,2):a===2&&om(r,e,t,n,i,s):os(Ei(r),e,t,n,i,s,1);break}}function rm(r){let e=r.prev,t=r,n=r.next;if(ht(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,l=e.y,c=t.y,o=n.y,h=i<s?i<a?i:a:s<a?s:a,u=l<c?l<o?l:o:c<o?c:o,d=i>s?i>a?i:a:s>a?s:a,p=l>c?l>o?l:o:c>o?c:o,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&tr(i,l,s,c,a,o,f.x,f.y)&&ht(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function sm(r,e,t,n){let i=r.prev,s=r,a=r.next;if(ht(i,s,a)>=0)return!1;let l=i.x,c=s.x,o=a.x,h=i.y,u=s.y,d=a.y,p=l<c?l<o?l:o:c<o?c:o,f=h<u?h<d?h:d:u<d?u:d,y=l>c?l>o?l:o:c>o?c:o,m=h>u?h>d?h:d:u>d?u:d,_=bl(p,f,e,t,n),g=bl(y,m,e,t,n),x=r.prevZ,T=r.nextZ;for(;x&&x.z>=_&&T&&T.z<=g;){if(x.x>=p&&x.x<=y&&x.y>=f&&x.y<=m&&x!==i&&x!==a&&tr(l,h,c,u,o,d,x.x,x.y)&&ht(x.prev,x,x.next)>=0||(x=x.prevZ,T.x>=p&&T.x<=y&&T.y>=f&&T.y<=m&&T!==i&&T!==a&&tr(l,h,c,u,o,d,T.x,T.y)&&ht(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=y&&x.y>=f&&x.y<=m&&x!==i&&x!==a&&tr(l,h,c,u,o,d,x.x,x.y)&&ht(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;T&&T.z<=g;){if(T.x>=p&&T.x<=y&&T.y>=f&&T.y<=m&&T!==i&&T!==a&&tr(l,h,c,u,o,d,T.x,T.y)&&ht(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function am(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!qa(i,s)&&Ku(i,n,n.next,s)&&ls(i,s)&&ls(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),cs(n),cs(n.next),n=r=s),n=n.next}while(n!==r);return Ei(n)}function om(r,e,t,n,i,s){let a=r;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&dm(a,l)){let c=Ju(a,l);return a=Ei(a,a.next),c=Ei(c,c.next),os(a,e,t,n,i,s,0),void os(c,e,t,n,i,s,0)}l=l.next}a=a.next}while(a!==r)}function lm(r,e){return r.x-e.x}function cm(r,e){let t=(function(i,s){let a,l=s,c=-1/0,o=i.x,h=i.y;do{if(h<=l.y&&h>=l.next.y&&l.next.y!==l.y){let m=l.x+(h-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(m<=o&&m>c&&(c=m,a=l.x<l.next.x?l:l.next,m===o))return a}l=l.next}while(l!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,y=1/0;l=a;do o>=l.x&&l.x>=d&&o!==l.x&&tr(h<p?o:c,h,d,p,h<p?c:o,h,l.x,l.y)&&(f=Math.abs(h-l.y)/(o-l.x),ls(l,i)&&(f<y||f===y&&(l.x>a.x||l.x===a.x&&hm(a,l)))&&(a=l,y=f)),l=l.next;while(l!==u);return a})(r,e);if(!t)return e;let n=Ju(t,r);return Ei(n,n.next),Ei(t,t.next)}function hm(r,e){return ht(r.prev,r,e.prev)<0&&ht(e.next,r,r.next)<0}function bl(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function um(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function tr(r,e,t,n,i,s,a,l){return(i-a)*(e-l)>=(r-a)*(s-l)&&(r-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(s-l)>=(i-a)*(n-l)}function dm(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Ku(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(ls(r,e)&&ls(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,l=(t.y+n.y)/2;do i.y>l!=i.next.y>l&&i.next.y!==i.y&&a<(i.next.x-i.x)*(l-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(ht(r.prev,r,e.prev)||ht(r,e.prev,e))||qa(r,e)&&ht(r.prev,r,r.next)>0&&ht(e.prev,e,e.next)>0)}function ht(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function qa(r,e){return r.x===e.x&&r.y===e.y}function Ku(r,e,t,n){let i=oa(ht(r,e,t)),s=oa(ht(r,e,n)),a=oa(ht(t,n,r)),l=oa(ht(t,n,e));return i!==s&&a!==l||!(i!==0||!aa(r,t,e))||!(s!==0||!aa(r,n,e))||!(a!==0||!aa(t,r,n))||!(l!==0||!aa(t,e,n))}function aa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function oa(r){return r>0?1:r<0?-1:0}function ls(r,e){return ht(r.prev,r,r.next)<0?ht(r,e,r.next)>=0&&ht(r,r.prev,e)>=0:ht(r,e,r.prev)<0||ht(r,r.next,e)<0}function Ju(r,e){let t=new Sl(r.i,r.x,r.y),n=new Sl(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function _u(r,e,t,n){let i=new Sl(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function cs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Sl(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ei=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];vu(e),Mu(n,e);let a=e.length;t.forEach(vu);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Mu(n,t[c]);let l=im(n,i);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};function vu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Mu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var _r=class r extends Je{constructor(e=new Bn([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let l=0,c=e.length;l<c;l++)a(e[l]);function a(l){let c=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:pm,x,T,C,S,b,R=!1;_&&(x=_.getSpacedPoints(h),R=!0,d=!1,T=_.computeFrenetFrames(h,!1),C=new z,S=new z,b=new z),d||(m=0,p=0,f=0,y=0);let E=l.extractPoints(o),U=E.shape,A=E.holes;if(!ei.isClockWise(U)){U=U.reverse();for(let K=0,J=A.length;K<J;K++){let te=A[K];ei.isClockWise(te)&&(A[K]=te.reverse())}}let M=ei.triangulateShape(U,A),P=U;for(let K=0,J=A.length;K<J;K++){let te=A[K];U=U.concat(te)}function I(K,J,te){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(J,te)}let B=U.length,F=M.length;function k(K,J,te){let ce,le,D,he=K.x-J.x,ne=K.y-J.y,se=te.x-K.x,de=te.y-K.y,Me=he*he+ne*ne,_e=he*de-ne*se;if(Math.abs(_e)>Number.EPSILON){let Te=Math.sqrt(Me),Ee=Math.sqrt(se*se+de*de),Ae=J.x-ne/Te,Ce=J.y+he/Te,ze=((te.x-de/Ee-Ae)*de-(te.y+se/Ee-Ce)*se)/(he*de-ne*se);ce=Ae+he*ze-K.x,le=Ce+ne*ze-K.y;let tt=ce*ce+le*le;if(tt<=2)return new pe(ce,le);D=Math.sqrt(tt/2)}else{let Te=!1;he>Number.EPSILON?se>Number.EPSILON&&(Te=!0):he<-Number.EPSILON?se<-Number.EPSILON&&(Te=!0):Math.sign(ne)===Math.sign(de)&&(Te=!0),Te?(ce=-ne,le=he,D=Math.sqrt(Me)):(ce=he,le=ne,D=Math.sqrt(Me/2))}return new pe(ce/D,le/D)}let O=[];for(let K=0,J=P.length,te=J-1,ce=K+1;K<J;K++,te++,ce++)te===J&&(te=0),ce===J&&(ce=0),O[K]=k(P[K],P[te],P[ce]);let q=[],W,Y=O.concat();for(let K=0,J=A.length;K<J;K++){let te=A[K];W=[];for(let ce=0,le=te.length,D=le-1,he=ce+1;ce<le;ce++,D++,he++)D===le&&(D=0),he===le&&(he=0),W[ce]=k(te[ce],te[D],te[he]);q.push(W),Y=Y.concat(W)}for(let K=0;K<m;K++){let J=K/m,te=p*Math.cos(J*Math.PI/2),ce=f*Math.sin(J*Math.PI/2)+y;for(let le=0,D=P.length;le<D;le++){let he=I(P[le],O[le],ce);L(he.x,he.y,-te)}for(let le=0,D=A.length;le<D;le++){let he=A[le];W=q[le];for(let ne=0,se=he.length;ne<se;ne++){let de=I(he[ne],W[ne],ce);L(de.x,de.y,-te)}}}let ue=f+y;for(let K=0;K<B;K++){let J=d?I(U[K],Y[K],ue):U[K];R?(S.copy(T.normals[0]).multiplyScalar(J.x),C.copy(T.binormals[0]).multiplyScalar(J.y),b.copy(x[0]).add(S).add(C),L(b.x,b.y,b.z)):L(J.x,J.y,0)}for(let K=1;K<=h;K++)for(let J=0;J<B;J++){let te=d?I(U[J],Y[J],ue):U[J];R?(S.copy(T.normals[K]).multiplyScalar(te.x),C.copy(T.binormals[K]).multiplyScalar(te.y),b.copy(x[K]).add(S).add(C),L(b.x,b.y,b.z)):L(te.x,te.y,u/h*K)}for(let K=m-1;K>=0;K--){let J=K/m,te=p*Math.cos(J*Math.PI/2),ce=f*Math.sin(J*Math.PI/2)+y;for(let le=0,D=P.length;le<D;le++){let he=I(P[le],O[le],ce);L(he.x,he.y,u+te)}for(let le=0,D=A.length;le<D;le++){let he=A[le];W=q[le];for(let ne=0,se=he.length;ne<se;ne++){let de=I(he[ne],W[ne],ce);R?L(de.x,de.y+x[h-1].y,x[h-1].x+te):L(de.x,de.y,u+te)}}}function N(K,J){let te=K.length;for(;--te>=0;){let ce=te,le=te-1;le<0&&(le=K.length-1);for(let D=0,he=h+2*m;D<he;D++){let ne=B*D,se=B*(D+1);ae(J+ce+ne,J+le+ne,J+le+se,J+ce+se)}}}function L(K,J,te){c.push(K),c.push(J),c.push(te)}function $(K,J,te){G(K),G(J),G(te);let ce=i.length/3,le=g.generateTopUV(n,i,ce-3,ce-2,ce-1);oe(le[0]),oe(le[1]),oe(le[2])}function ae(K,J,te,ce){G(K),G(J),G(ce),G(J),G(te),G(ce);let le=i.length/3,D=g.generateSideWallUV(n,i,le-6,le-3,le-2,le-1);oe(D[0]),oe(D[1]),oe(D[3]),oe(D[1]),oe(D[2]),oe(D[3])}function G(K){i.push(c[3*K+0]),i.push(c[3*K+1]),i.push(c[3*K+2])}function oe(K){s.push(K.x),s.push(K.y)}(function(){let K=i.length/3;if(d){let J=0,te=B*J;for(let ce=0;ce<F;ce++){let le=M[ce];$(le[2]+te,le[1]+te,le[0]+te)}J=h+2*m,te=B*J;for(let ce=0;ce<F;ce++){let le=M[ce];$(le[0]+te,le[1]+te,le[2]+te)}}else{for(let J=0;J<F;J++){let te=M[J];$(te[2],te[1],te[0])}for(let J=0;J<F;J++){let te=M[J];$(te[0]+B*h,te[1]+B*h,te[2]+B*h)}}n.addGroup(K,i.length/3-K,0)})(),(function(){let K=i.length/3,J=0;N(P,J),J+=P.length;for(let te=0,ce=A.length;te<ce;te++){let le=A[te];N(le,J),J+=le.length}n.addGroup(K,i.length/3-K,1)})()}this.setAttribute("position",new Ue(i,3)),this.setAttribute("uv",new Ue(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let l=t[s];i.shapes.push(l.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let l=t[e.shapes[s]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ua[i.type]().fromJSON(i)),new r(n,e.options)}},pm={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],l=e[3*n],c=e[3*n+1],o=e[3*i],h=e[3*i+1];return[new pe(s,a),new pe(l,c),new pe(o,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],l=e[3*t+1],c=e[3*t+2],o=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],y=e[3*s],m=e[3*s+1],_=e[3*s+2];return Math.abs(l-h)<Math.abs(a-o)?[new pe(a,1-c),new pe(o,1-u),new pe(d,1-f),new pe(y,1-_)]:[new pe(l,1-c),new pe(h,1-u),new pe(p,1-f),new pe(m,1-_)]}},hs=class r extends Ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Tl=class r extends Ai{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},wl=class r extends Je{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let l=[],c=[],o=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new z,f=new pe;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let _=s+m/n*a;p.x=u*Math.cos(_),p.y=u*Math.sin(_),c.push(p.x,p.y,p.z),o.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let y=0;y<i;y++){let m=y*(n+1);for(let _=0;_<n;_++){let g=_+m,x=g,T=g+n+1,C=g+n+2,S=g+1;l.push(x,T,S),l.push(T,C,S)}}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},us=class r extends Je{constructor(e=new Bn([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],l=0,c=0;if(Array.isArray(e)===!1)o(e);else for(let h=0;h<e.length;h++)o(e[h]),this.addGroup(l,c,h),l+=c,c=0;function o(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;ei.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=f.length;m<_;m++){let g=f[m];ei.isClockWise(g)===!0&&(f[m]=g.reverse())}let y=ei.triangulateShape(p,f);for(let m=0,_=f.length;m<_;m++){let g=f[m];p=p.concat(g)}for(let m=0,_=p.length;m<_;m++){let g=p[m];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let m=0,_=y.length;m<_;m++){let g=y[m],x=g[0]+u,T=g[1]+u,C=g[2]+u;n.push(x,T,C),c+=3}}this.setIndex(n),this.setAttribute("position",new Ue(i,3)),this.setAttribute("normal",new Ue(s,3)),this.setAttribute("uv",new Ue(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Vt=class r extends Je{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],u=new z,d=new z,p=[],f=[],y=[],m=[];for(let _=0;_<=n;_++){let g=[],x=_/n,T=0;_===0&&a===0?T=.5/t:_===n&&c===Math.PI&&(T=-.5/t);for(let C=0;C<=t;C++){let S=C/t;u.x=-e*Math.cos(i+S*s)*Math.sin(a+x*l),u.y=e*Math.cos(a+x*l),u.z=e*Math.sin(i+S*s)*Math.sin(a+x*l),f.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(S+T,1-x),g.push(o++)}h.push(g)}for(let _=0;_<n;_++)for(let g=0;g<t;g++){let x=h[_][g+1],T=h[_][g],C=h[_+1][g],S=h[_+1][g+1];(_!==0||a>0)&&p.push(x,T,S),(_!==n-1||c<Math.PI)&&p.push(T,C,S)}this.setIndex(p),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Al=class r extends Ai{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Wt=class r extends Je{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],o=[],h=new z,u=new z,d=new z;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let y=f/i*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),l.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),o.push(f/i),o.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let y=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,_=(i+1)*(p-1)+f,g=(i+1)*p+f;a.push(y,m,g),a.push(m,_,g)}this.setIndex(a),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},El=class r extends Je{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],o=[],h=[],u=new z,d=new z,p=new z,f=new z,y=new z,m=new z,_=new z;for(let x=0;x<=n;++x){let T=x/n*s*Math.PI*2;g(T,s,a,e,p),g(T+.01,s,a,e,f),m.subVectors(f,p),_.addVectors(f,p),y.crossVectors(m,_),_.crossVectors(y,m),y.normalize(),_.normalize();for(let C=0;C<=i;++C){let S=C/i*Math.PI*2,b=-t*Math.cos(S),R=t*Math.sin(S);u.x=p.x+(b*_.x+R*y.x),u.y=p.y+(b*_.y+R*y.y),u.z=p.z+(b*_.z+R*y.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),o.push(d.x,d.y,d.z),h.push(x/n),h.push(C/i)}}for(let x=1;x<=n;x++)for(let T=1;T<=i;T++){let C=(i+1)*(x-1)+(T-1),S=(i+1)*x+(T-1),b=(i+1)*x+T,R=(i+1)*(x-1)+T;l.push(C,S,R),l.push(S,b,R)}function g(x,T,C,S,b){let R=Math.cos(x),E=Math.sin(x),U=C/T*x,A=Math.cos(U);b.x=S*(2+A)*.5*R,b.y=S*(2+A)*E*.5,b.z=S*Math.sin(U)*.5}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ri=class r extends Je{constructor(e=new Na(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new z,c=new z,o=new pe,h=new z,u=[],d=[],p=[],f=[];function y(m){h=e.getPointAt(m/t,h);let _=a.normals[m],g=a.binormals[m];for(let x=0;x<=i;x++){let T=x/i*Math.PI*2,C=Math.sin(T),S=-Math.cos(T);c.x=S*_.x+C*g.x,c.y=S*_.y+C*g.y,c.z=S*_.z+C*g.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,u.push(l.x,l.y,l.z)}}(function(){for(let m=0;m<t;m++)y(m);y(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let _=0;_<=i;_++)o.x=m/t,o.y=_/i,p.push(o.x,o.y)})(),(function(){for(let m=1;m<=t;m++)for(let _=1;_<=i;_++){let g=(i+1)*(m-1)+(_-1),x=(i+1)*m+(_-1),T=(i+1)*m+_,C=(i+1)*(m-1)+_;f.push(g,x,C),f.push(x,T,C)}})()})(),this.setIndex(f),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Rl=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new z,s=new z;if(e.index!==null){let a=e.attributes.position,l=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:l.count,materialIndex:0}]);for(let o=0,h=c.length;o<h;++o){let u=c[o],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let y=0;y<3;y++){let m=l.getX(p+y),_=l.getX(p+(y+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,_),bu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let l=0,c=a.count/3;l<c;l++)for(let o=0;o<3;o++){let h=3*l+o,u=3*l+(o+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),bu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function bu(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var vg=Object.freeze({__proto__:null,BoxGeometry:It,CapsuleGeometry:_l,CircleGeometry:Sn,ConeGeometry:as,CylinderGeometry:Ft,DodecahedronGeometry:vl,EdgesGeometry:Ml,ExtrudeGeometry:_r,IcosahedronGeometry:hs,LatheGeometry:xr,OctahedronGeometry:Tl,PlaneGeometry:Nt,PolyhedronGeometry:Ai,RingGeometry:wl,ShapeGeometry:us,SphereGeometry:Vt,TetrahedronGeometry:Al,TorusGeometry:Wt,TorusKnotGeometry:El,TubeGeometry:Ri,WireframeGeometry:Rl});var nt=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dt=class extends nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function la(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function fm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function mm(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,i){return r[n]-r[i]})),t}function Su(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let l=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[l+c]}return i}function $u(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var ii=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let l=t[1];e<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends ii{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,l=i[s],c=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case mh:s=e,l=2*t-n;break;case gh:s=i.length-2,l=t+i[s]-i[s+1];break;default:s=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:a=e,c=2*n-t;break;case gh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let o=.5*(n-t),h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),y=f*f,m=y*f,_=-d*m+2*d*y-d*f,g=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*f+1,x=(-1-p)*m+(1.5+p)*y+.5*f,T=p*m-p*y;for(let C=0;C!==l;++C)s[C]=_*a[h+C]+g*a[o+C]+x*a[c+C]+T*a[u+C];return s}},Ll=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==l;++d)s[d]=a[o+d]*u+a[c+d]*h;return s}},Pl=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case Si:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(i!==void 0&&fm(i))for(let l=0,c=i.length;l!==c;++l){let o=i[l];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ho,s=e.length-1,a=1;for(let l=1;l<s;++l){let c=!1,o=e[l];if(o!==e[l+1]&&(l!==1||o!==e[0]))if(i)c=!0;else{let h=l*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let h=l*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};tn.prototype.TimeBufferType=Float32Array,tn.prototype.ValueBufferType=Float32Array,tn.prototype.DefaultInterpolation=Si;var Zn=class extends tn{};Zn.prototype.ValueTypeName="bool",Zn.prototype.ValueBufferType=Array,Zn.prototype.DefaultInterpolation=lr,Zn.prototype.InterpolantFactoryMethodLinear=void 0,Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends tn{};Oa.prototype.ValueTypeName="color";var Fn=class extends tn{};Fn.prototype.ValueTypeName="number";var Il=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(i-t),o=e*l;for(let h=o+l;o!==h;o+=4)Yt.slerpFlat(s,0,a,o-l,a,o,c);return s}},Mn=class extends tn{InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};Mn.prototype.ValueTypeName="quaternion",Mn.prototype.DefaultInterpolation=Si,Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends tn{};Kn.prototype.ValueTypeName="string",Kn.prototype.ValueBufferType=Array,Kn.prototype.DefaultInterpolation=lr,Kn.prototype.InterpolantFactoryMethodLinear=void 0,Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends tn{};kn.prototype.ValueTypeName="vector";var za=class{constructor(e,t=-1,n,i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=en(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(gm(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(tn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let l=0;l<s;l++){let c=[],o=[];c.push((l+s-1)%s,l,(l+1)%s),o.push(0,1,0);let h=mm(c);c=Su(c,1,h),o=Su(o,1,h),i||c[0]!==0||(c.push(s),o.push(o[0])),a.push(new Fn(".morphTargetInfluences["+t[l].name+"]",c,o).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,c=e.length;l<c;l++){let o=e[l],h=o.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(o)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let y=[],m=[];$u(d,y,m,p),y.length!==0&&f.push(new h(u,y,m))}},i=[],s=e.name||"default",a=e.fps||30,l=e.blendMode,c=e.length||-1,o=e.hierarchy||[];for(let h=0;h<o.length;h++){let u=o[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let y=[],m=[];for(let _=0;_!==u[p].morphTargets.length;++_){let g=u[p];y.push(g.time),m.push(g.morphTarget===f?1:0)}i.push(new Fn(".morphTargetInfluence["+f+"]",y,m))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(kn,d+".position",u,"pos",i),n(Mn,d+".quaternion",u,"rot",i),n(kn,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,l)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function gm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fn;case"vector":case"vector2":case"vector3":case"vector4":return kn;case"color":return Oa;case"quaternion":return Mn;case"bool":case"boolean":return Zn;case"string":return Kn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];$u(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var $n={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Nl=class{constructor(e,t,n){let i=this,s,a=!1,l=0,c=0,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,l,c),a=!0},this.itemEnd=function(h){l++,i.onProgress!==void 0&&i.onProgress(h,l,c),l===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=o.length;u<d;u+=2){let p=o[u],f=o[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},ym=new Nl,Gn=class{constructor(e){this.manager=e!==void 0?e:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Gn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ln={},Dl=class extends Error{constructor(e,t){super(e),this.response=t}},ds=class extends Gn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=$n.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(Ln[e]!==void 0)return void Ln[e].push({onLoad:t,onProgress:n,onError:i});Ln[e]=[],Ln[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),l=this.mimeType,c=this.responseType;fetch(a).then((o=>{if(o.status===200||o.status===0){if(o.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let h=Ln[e],u=o.body.getReader(),d=o.headers.get("Content-Length")||o.headers.get("X-File-Size"),p=d?parseInt(d):0,f=p!==0,y=0,m=new ReadableStream({start(_){(function g(){u.read().then((({done:x,value:T})=>{if(x)_.close();else{y+=T.byteLength;let C=new ProgressEvent("progress",{lengthComputable:f,loaded:y,total:p});for(let S=0,b=h.length;S<b;S++){let R=h[S];R.onProgress&&R.onProgress(C)}_.enqueue(T),g()}}))})()}});return new Response(m)}throw new Dl(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)})).then((o=>{switch(c){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then((h=>new DOMParser().parseFromString(h,l)));case"json":return o.json();default:if(l===void 0)return o.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return o.arrayBuffer().then((p=>d.decode(p)))}}})).then((o=>{$n.add(e,o);let h=Ln[e];delete Ln[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(o)}})).catch((o=>{let h=Ln[e];if(h===void 0)throw this.manager.itemError(e),o;delete Ln[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(o)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ul=class extends Gn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$n.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let l=Kr("img");function c(){h(),$n.add(e,this),t&&t(this),s.manager.itemEnd(e)}function o(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",o,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}};var Ba=class extends Gn{constructor(e){super(e)}load(e,t,n,i){let s=new wt,a=new Ul(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)}),n,i),s}},vr=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ps=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Go=new Be,Tu=new z,wu=new z,fs=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wu),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ol=class extends fs{constructor(){super(new mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*hr*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Fa=class extends vr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ol}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Au=new Be,Gr=new z,Ho=new z,zl=class extends fs{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gr),Ho.copy(n.position),Ho.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ho),n.updateMatrixWorld(),i.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Au.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au)}},ka=class extends vr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bl=class extends fs{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Bl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ri=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ga=class extends Gn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$n.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((o=>{t&&t(o),s.manager.itemEnd(e)})).catch((o=>{i&&i(o)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader;let c=fetch(e,l).then((function(o){return o.blob()})).then((function(o){return createImageBitmap(o,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(o){return $n.add(e,o),t&&t(o),s.manager.itemEnd(e),o})).catch((function(o){i&&i(o),$n.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));$n.add(e,c),s.manager.itemStart(e)}};var Mg=new Be,bg=new Be,Sg=new Be;var Tg=new z,wg=new Yt,Ag=new z,Eg=new z;var Rg=new z,Cg=new Yt,Lg=new z,Pg=new z;var ql="\\[\\]\\.:\\/",xm=new RegExp("["+ql+"]","g"),Vo="[^"+ql+"]",_m="[^"+ql.replace("\\.","")+"]",vm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Vo)+/(WCOD+)?/.source.replace("WCOD",_m)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vo)+"$"),Mm=["material","materials","bones","map"],st=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Mm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(o!==void 0){if(e[o]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[o]}}let a=e[i];if(a===void 0){let o=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",e)}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=class{constructor(r,e,t){let n=t||st.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray],st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ig=new Float32Array(1);var Ha=class{constructor(e,t,n=0,i=1/0){this.ray=new Ti(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Fl(e,this,n,t),n.sort(Eu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Fl(e[i],this,n,t);return n.sort(Eu),n}};function Eu(r,e){return r.distance-e.distance}function Fl(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,a=i.length;s<a;s++)Fl(i[s],e,t,!0)}}var Ng=new pe;var Dg=new z,Ug=new z;var Og=new z;var zg=new z,Bg=new Be,Fg=new Be;var kg=new z,Gg=new Oe,Hg=new Oe;var Vg=new z,Wg=new z,Xg=new z;var jg=new z,qg=new $r;var Yg=new At;var Zg=new z;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Yl(r,e,{box:t,orb:n,label:i}){let s="#d7d7d0",a="#efeee7",l="#467b80",c="#425c60",o=new Ge;o.name=e==="cityhall"?"cityhall-photo-campus":"ai-center-photo-four-floors",r.add(o);let h=new Map,u=R=>(h.has(R)||h.set(R,new nt({color:R,roughness:.67})),h.get(R));function d(R,E,U,A,M,P,I){let B=new Re(new Ft(P,P,I,40),u(E));return B.position.set(U,A,M),R.add(B),B}function p(R,E,U,A,M){let P=new Bn;E.forEach(([F,k],O)=>O?P.lineTo(F,-k):P.moveTo(F,-k)),P.closePath();let I=new _r(P,{depth:A,bevelEnabled:!1});I.rotateX(-Math.PI/2);let B=new Re(I,u(M));return B.position.y=U,R.add(B),B}function f(R,E,U,A,M,P=1.1){t(R,l,E,M,U,A,P,.09);for(let I=E-A/2;I<=E+A/2;I+=1.15)t(R,"#b6c2ba",I,M,U+.07,.055,P,.06);t(R,a,E,M+P/2+.13,U+.08,A+.12,.18,.18)}function y(R,E,U,A=9,M=2){t(R,"#9ba6a3",E,.04,U,A*1.4+.6,.06,M*2.8);for(let P=0;P<M;P++)for(let I=0;I<=A;I++)t(R,"#f3eedb",E-A*.7+I*1.4,.09,U+(P-(M-1)/2)*2.8,.035,.03,2.3);for(let P=0;P<A;P+=2){let I=U+(P%3===0?1:-1)*(M-1)*1.4;t(R,P%3?"#eef0e8":"#7b969b",E-A*.7+P*1.4+.7,.4,I,.9,.6,1.8),t(R,"#456e79",E-A*.7+P*1.4+.7,.77,I,.8,.22,.9)}}if(e==="cityhall"){o.scale.setScalar(.62),t(o,"#ccd4c4",0,-.07,3,49,.14,46),p(o,[[-21,-8],[21,-8],[16,-1],[8,1],[3,2],[-3,2],[-8,1],[-16,-1]],0,8.6,s);for(let I=0;I<5;I++){let B=.95+I*1.55,F=new Ge;F.name="cityhall-storey-"+(I+1),o.add(F);for(let k of[-1,1])f(F,k*9,1.05,11.5,B,.95),f(F,k*17,-.8,3.2,B,.95),t(F,a,k*11,B+.75,.9,17,.22,.5)}for(let I of[-1,1])for(let B=0;B<4;B++)t(o,a,I*(16+B*1.45),8.8-B*.62,-5.1+B*.7,2.1,.3,7-B*.8);t(o,"#e9e8e1",0,5.2,-.2,5.2,10.4,7.2),f(o,0,3.45,2.4,4.8,6.2),t(o,a,0,10.6,-.2,6,.45,7.7);let E=d(o,"#6e9692",0,10.92,-.2,.65,.07);E.name="cityhall-roof-emblem",t(o,"#bfc9be",0,1,4.2,4,2,3.2),t(o,a,0,2.2,5.7,6,.25,3.2);for(let I of[-2.5,2.5])t(o,a,I,1.05,6.8,.25,2.1,.25);i(o,"\uD654\uC131\uD2B9\uB840\uC2DC\uCCAD",0,9.5,3.55,7.7,"#244c4b");let U=new Ge;U.name="cityhall-civil-wing",U.position.set(-18,0,5.2),U.rotation.y=-.55,o.add(U),t(U,s,0,2.8,0,9.5,5.6,7.2);for(let I=0;I<3;I++)f(U,0,3.66,7.8,1+I*1.65,1.05);t(U,a,0,5.8,0,10,.3,7.8),i(U,"\uBBFC\uC6D0\uB3D9",0,5,3.8,5);let A=new Ge;A.name="cityhall-council-wing",A.position.set(18,0,5.4),o.add(A);let M=[[-4,-4],[2,-4]];for(let I=0;I<=20;I++){let B=-Math.PI/2+I*Math.PI/20;M.push([2+4*Math.cos(B),4*Math.sin(B)])}M.push([-4,4]),p(A,M,0,5.8,s),t(A,a,0,6,0,9,.3,9),f(A,1,4.2,6.5,3.3,4.2),t(A,a,-3.1,3.3,4.35,.4,5,.3),i(A,"\uC758\uD68C\uB3D9",0,5.3,4.4,5),t(o,s,9,2.2,-14,17,4.4,4);for(let I=0;I<3;I++)f(o,9,-11.95,15,.8+I*1.25,.8);i(o,"\uBCC4\uAD00\uB3D9",9,5,-14,7),t(o,"#e8e1cd",12,1.5,-20,12,3,4.6),t(o,"#a7b784",12,3.15,-20,12.6,.3,5),i(o,"\uC9C1\uC7A5\uC5B4\uB9B0\uC774\uC9D1",12,3.8,-20,8),t(o,"#e1e2d6",0,.02,12,11,.05,24),t(o,"#bfc9ba",0,.04,12,2.2,.04,24),y(o,-10,15,8,2),y(o,12,15,7,2),y(o,-8,-15,8,1),d(o,"#dce2d8",0,.18,13,3.4,.36),d(o,"#7e9690",0,1.8,13,.45,3.1);let P=new Re(new Wt(1.15,.17,8,32),u("#d5d8cf"));P.position.set(0,3.5,13),o.add(P);for(let I of[-2,0,2])d(o,"#b8c1b7",I,.2,9.2,.45,.4),d(o,"#a5b4b2",I,4,9.2,.045,7.5),t(o,I===0?"#fbfaf2":"#8ab1c0",I+.45,7.1,9.2,.9,.65,.025);for(let I of[-22,-6,6,23])for(let B of[10,20])d(o,"#8b7d64",I,.9,B,.13,1.8),n(o,"#719568",I,2.1,B,1.6,1.5,1.5);return i(o,"\uC2DC\uCCAD \uC911\uC559\uAD11\uC7A5",0,.2,22,8),{w:29,d:13,h:7,entrance:{x:0,z:5.4},blocks:[{x:0,z:-2,w:26,d:7,h:7},{x:-11.2,z:3.2,w:7,d:6,h:4},{x:11.2,z:3.3,w:7,d:6,h:4},{x:5.6,z:-8.7,w:11,d:3,h:3}]}}let m=12,_=8.2,g=2.1,x=10.8,T=new Bn;T.moveTo(-m/2,-_/2),T.lineTo(m/2,-_/2),T.lineTo(m/2,_/2),T.lineTo(-m/2+g,_/2),T.quadraticCurveTo(-m/2,_/2,-m/2,_/2-g),T.closePath();function C(R,E,U){let A=new _r(T,{depth:E,bevelEnabled:!1,curveSegments:20});A.rotateX(Math.PI/2);let M=new Re(A,u(U));return M.position.y=R+E,o.add(M),M}for(let R=0;R<4;R++){let E=C(R*2.7,2.68,s);E.name="ai-center-storey-"+(R+1),C(R*2.7+.06,.09,"#a4aaa7")}for(let R=0;R<3;R++)for(let E of[-2.9,-.2,2.6,4.8])t(o,c,E,1.45+R*2.7,4.12,.46,1.55,.05),t(o,"#90adb6",E+.06,1.45+R*2.7,4.16,.19,1.4,.025),t(o,"#edefe7",E-.27,1.45+R*2.7,4.18,.08,1.8,.12);f(o,.8,4.14,10.1,9.45,1.7);for(let R=0;R<=14;R++){let E=R*Math.PI/2/14,U=-3.9-2.12*Math.sin(E),A=2+2.12*Math.cos(E),M=t(o,l,U,9.45,A,.34,1.7,.07);M.rotation.y=-E;let P=t(o,"#abb6b3",U,9.45,A,.04,1.8,.1);P.rotation.y=-E}for(let R=0;R<3;R++)for(let E of[-2.9,-.6,1.1]){let U=t(o,c,-6.06,1.5+R*2.7,E,.06,1.5,.45);U.name="narrow-side-window"}C(10.8,.35,"#c1c5bf"),C(11.15,.25,"#d9d9d1"),t(o,"#4f6469",1.3,1.25,4.22,3.6,2.5,.12),t(o,"#cbd3cc",1.3,2.9,5.1,7,.35,2.5);for(let R of[-1.9,4.5])t(o,"#b5bdb7",R,1.4,5.9,.24,2.8,.28);for(let R=0;R<5;R++)t(o,"#c5cac1",1.3,.12+R*.1,7-R*.35,4,.2+R*.2,.5);let S=t(o,"#b5beb5",5,.3,6.7,1.5,.15,4.6);S.rotation.x=-.12;for(let R of[4.2,5.8]){t(o,"#717e7d",R,1.1,6.7,.05,.05,4.8);for(let E of[4.7,6.7,8.7])t(o,"#8d9996",R,.6,E,.04,1.1,.04)}i(o,"AI\uD601\uC2E0\uC13C\uD130",.2,10.65,4.22,7.7,"#334c53"),i(o,"\uC2A4\uB9C8\uD2B8\uB3C4\uC2DC \uD1B5\uD569\uC6B4\uC601\uC13C\uD130",.5,3.4,5.3,6.4,"#4c6667"),t(o,"#d7dcd1",0,-.08,2,15,.15,16),y(o,-.5,10.2,8,1);let b=new Ge;b.name="yellow-campus-bus",b.position.set(-8.7,0,6.5),o.add(b),t(b,"#ddbd44",0,1.05,0,2.1,1.5,5),t(b,"#5a8288",0,1.6,.1,2.14,.55,3.8);for(let R of[-1.6,1.6])for(let E of[-1,1])d(b,"#334548",E,.4,R,.35,.25).rotation.z=Math.PI/2;return{w:12.5,d:9,h:11.5,entrance:{x:1.3,z:8.1},blocks:[{x:0,z:0,w:12.5,d:8.5,h:11.5}]}}var Qu=[[1284,214,32,5.2,6],[1270,550,25,5.5,6]],Zl=[[1042,214,36,44],[1114,465,78,36],[1050,560,34,45],[1242,550,27,43]],gs=(r,e,t=0)=>Zl.some(([n,i,s,a])=>Math.abs(r-n)<s/2+t&&Math.abs(e-i)<a/2+t);var ed=[[1010,180],[1325,180],[1325,610],[1030,610],[1010,430]],td=[[[980,272],[1310,272]],[[1080,430],[1310,430]],[[950,595],[1310,595]],[[1310,272],[1310,595]],[[1195,272],[1195,595]],[[1080,390],[1080,595]],[[980,272],[980,390],[950,595]],[[1100,254],[1100,272]],[[1210,269],[1210,272]],[[1148,342],[1148,390]],[[1250,386],[1250,430]],[[1235,519],[1195,519]],[[1082,337],[1080,390]],[[1080,494],[1195,494]],[[1080,576],[1195,576]],[[1172,535],[1195,535]]];function Kl(r,e,t){let n=1/0;for(let i=1;i<t.length;i++){let[s,a]=t[i-1],[l,c]=t[i],o=l-s,h=c-a,u=Math.max(0,Math.min(1,((r-s)*o+(e-a)*h)/(o*o+h*h||1)));n=Math.min(n,Math.hypot(r-s-u*o,e-a-u*h))}return n}function Li(r,e,t=16){return td.some(n=>Kl(r,e,n)<t)}function nd(r){r.save(),r.lineCap="round",r.lineJoin="round";for(let e of td)r.beginPath(),e.forEach((t,n)=>n?r.lineTo(...t):r.moveTo(...t)),r.strokeStyle="#d6d5cb",r.lineWidth=23,r.stroke(),r.strokeStyle="#788087",r.lineWidth=13,r.stroke(),r.strokeStyle="#eee9d1",r.lineWidth=.8,r.setLineDash([7,9]),r.stroke(),r.setLineDash([]);for(let[e,t]of[[1195,430],[1080,430],[1195,494],[1195,576]]){r.fillStyle="#eeeade";for(let n=-3;n<=3;n++)r.fillRect(e-5,t+n*3,10,1.5)}r.restore()}function ys(r,e,t,n=.36){return t.rx&&t.rz?((r-t.x)/(t.rx+n))**2+((e-t.z)/(t.rz+n))**2<1:t.r?Math.hypot(r-t.x,e-t.z)<t.r+n:Math.abs(r-t.x)<t.w+n&&Math.abs(e-t.z)<t.d+n}function id(r,e,t,n){let i=Math.max(1,Math.ceil(Math.hypot(e,t)/.18));for(let s=0;s<i;s++){let a=r.x+e/i,l=r.z+t/i;n(a,l)?(r.x=a,r.z=l):(n(a,r.z)&&(r.x=a),n(r.x,l)&&(r.z=l))}return r}var Za=[[344.3,783.3],[350.2,783.4],[356.9,757],[375.9,734.8],[212.1,577.4],[205.1,563],[189.8,563.4],[192.4,560.3],[210.5,562.8],[213.6,558],[208.4,534],[193.2,504.8],[202,497.2],[202,491.3],[171.6,493.2],[158.5,505.6],[170.9,493.3],[204.6,488.2],[215.7,471.9],[236,465.9],[239.5,469.3],[228.2,452.2],[208.6,443.1],[179.7,455.6],[169.1,453.5],[153.2,461.4],[154.8,458.2],[144,462],[134.9,459.3],[136.4,454.7],[152.8,446.9],[160.3,436.1],[143.4,386],[151.2,389.1],[147.5,389.6],[151,399.4],[157.9,398.8],[174.7,366.4],[180.2,363.2],[172.3,357],[157.7,359],[141.9,380.7],[134.4,379.1],[146,360],[136.6,358],[145.7,338.7],[159.8,275.2],[156.4,252.6],[130.4,211.1],[129,194.4],[132.7,192.7],[127.1,171.9],[141.5,153.8],[144.1,141.6],[138.3,129],[96.4,91.6],[126.7,115.3],[128.1,110],[152.4,103.3],[160.4,90.8],[161,79.7],[131.9,75.9],[96.9,86.6],[88.7,97.5],[96.8,85.9],[131.7,75.2],[161.6,76.2],[161.8,116.9],[178.3,121.3],[191.8,106.4],[212.4,108.3],[204.3,124.3],[192.3,131.7],[184.8,130],[196.5,168],[202.1,174.5],[210.2,173.8],[219.1,162.6],[243.6,163.6],[258.8,172.5],[270.1,171.5],[283.4,180],[305.3,176.9],[324.8,196.1],[339.8,182.2],[342.5,185],[350.3,180.4],[353.3,184.7],[377.2,183.7],[378.2,197.5],[391.6,196.8],[394.8,207.9],[399.3,207.9],[400.3,199.3],[414.5,199.3],[419.4,205.9],[420.3,232],[429.2,238.5],[435.2,250.7],[443.4,241.8],[424.7,224],[424.6,206.1],[450,210.8],[447.2,180],[458.6,168.8],[452.5,147],[465.2,136.9],[493.6,148.9],[498.9,145.5],[492.1,139.9],[482.7,119.9],[484.3,73],[504.2,75.1],[516.9,82],[527.7,95.8],[535.6,118.5],[553.8,120.6],[563.9,141.9],[575,147.8],[570.7,152.9],[575.9,167],[585.4,174.9],[583.6,162],[589.5,154.6],[585.9,150],[595.8,144.2],[603.1,131.5],[619.5,132.2],[643.4,119.4],[617.7,131.1],[613.2,112.7],[616.2,106.9],[639.5,111.8],[651,96.9],[676.1,105.6],[701.1,79.4],[711.7,83.3],[731.2,81.1],[739.6,96.4],[755.2,107.9],[763.2,120.1],[760.1,135.2],[768.5,164],[779.8,175.4],[804.5,173.7],[812,178.6],[818.3,197.9],[825.7,203.4],[828.9,222.2],[851.7,236.2],[859.9,252.7],[874.3,250.9],[881.9,243],[890.9,245],[896.8,238.2],[900.6,245.2],[917.8,252.1],[921.8,261.8],[927.1,259.7],[932.1,249.5],[943.6,258.3],[973.9,265.2],[977.1,247.9],[992,244.2],[1002.6,232],[1007,220.5],[1016.4,211.3],[1017.2,201.5],[1020.5,202.7],[1012.9,229.9],[1017.9,234.8],[1028.1,242.3],[1041.7,238.4],[1045.5,240.9],[1043.4,246.5],[1075.4,221.7],[1079.9,250.4],[1092.7,255.1],[1101.4,270.5],[1123.5,287.2],[1160.5,278.2],[1190.8,277.8],[1231.6,290.2],[1253.5,280],[1264.4,277.8],[1266.9,281.8],[1266.7,294.8],[1279.3,314],[1267.3,335.6],[1284,351.8],[1287.4,360.3],[1284.1,375],[1286.8,389.2],[1280.3,397.4],[1271.6,400.4],[1259.9,417],[1224.5,419.5],[1226.9,430.3],[1213.9,441.7],[1215.7,476.9],[1212.5,484.8],[1201.8,487.5],[1181.2,487.5],[1158.5,494.8],[1150.9,482.4],[1146.3,457.4],[1138.5,448.5],[1095.3,436.9],[1084,415.1],[1085.8,378.5],[1072.3,374.2],[1075.3,357.9],[1069.8,335.9],[1061.2,334.8],[1052.5,340.9],[1029.1,344.3],[1008,333.6],[987,331.8],[981.1,338.8],[942.3,352.9],[946.6,368.6],[943.4,372.7],[938,370.9],[930.3,381.3],[936,385.8],[930.2,393.5],[922.3,395.2],[925.5,389.8],[922.8,387.1],[913.2,402],[927.8,408.9],[937.7,419.9],[964,423.1],[981.6,431.1],[992.3,448.5],[993.6,454.8],[987.2,464.3],[995.1,481.3],[997.1,498],[1005.1,509.8],[964.2,527.7],[927.8,533.3],[919,540.8],[922,556.2],[913.4,566],[919,570.3],[922,567.3],[921.6,570.3],[911.5,571.1],[914.2,578.8],[923.4,578.8],[925.3,582.6],[914,585.8],[920.4,593],[917.8,620.9],[921,627.4],[914.1,639.3],[925.1,649.7],[921.8,654.2],[916.6,646.6],[903.1,645.9],[916.1,670.9],[902.9,675.5],[908.5,684.2],[917.5,688.4],[916,695.3],[890.1,689.9],[869.5,692.5],[855,685.6],[843.2,700.9],[809.6,697.9],[807.1,717.4],[790,720.3],[770.1,714.9],[763.3,699.7],[744.2,708.1],[731.9,706.1],[725,697.9],[711.6,696],[711,684.8],[692.5,698.4],[662.4,702.8],[648.2,742.4],[601.2,822.4],[588.9,837.8],[568.5,849.1],[468.4,851.6],[462.7,817.7],[450.2,806.5],[362.1,806.4],[358,802.4],[358.1,791.2],[344.3,783.3]],Tr=[[38,381],[68,371],[104,388],[125,420],[112,459],[75,473],[40,448],[29,410],[38,381]],xs=[["\uC1A1\uC0B0",331,230],["\uB0A8\uC591",550,280],["\uBD09\uB2F4",800,195],["\uD5A5\uB0A8",745,600],["\uC6B0\uC815",485,730],["\uC7A5\uC548",665,755],["\uBCD1\uC810",985,260],["\uB3D9\uD0C4",1180,295]],Ii=[[90,450],[195,450],[270,395],[340,345],[540,385],[690,375],[815,355],[980,355],[980,390],[1125,390],[1240,400]],bm=[[[945,270],[940,355]],[[550,367],[540,385]],[[795,289],[815,355]],[[740,569],[690,375]],[[1100,254],[1125,390]],[[500,699],[540,385]],[[650,724],[690,375]],[[1235,519],[1240,400]],[[1085,384],[1125,390]],[[77,451],[90,450]],[[1210,269],[1240,400]],[[1150,384],[1125,390]],[[895,319],[815,355]],[[205,579],[195,450]],[[155,379],[195,450]],[[930,380],[930,355]],[[1250,389],[1240,400]]],rd=[[945,230],[550,333],[795,255],[740,535],[1100,220],[500,665],[650,690],[1235,485],[1085,350],[77,417],[1210,235],[1150,350],[205,545],[155,345]],Jl={x:159,y:580};function Ya(r,e){r.beginPath(),e.forEach((t,n)=>n?r.lineTo(...t):r.moveTo(...t)),r.closePath()}function Sr(r,e,t=Za){let n=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let[a,l]=t[i],[c,o]=t[s];l>e!=o>e&&r<(c-a)*(e-l)/(o-l)+a&&(n=!n)}return n}function Pi(r,e,t=Ii){let n=1/0;for(let i=1;i<t.length;i++){let[s,a]=t[i-1],[l,c]=t[i],o=l-s,h=c-a,u=Math.max(0,Math.min(1,((r-s)*o+(e-a)*h)/(o*o+h*h||1)));n=Math.min(n,Math.hypot(r-s-u*o,e-a-u*h))}return n}var sd=[[305,0],[1353,0],[1353,1e3],[530,1e3],[520,830],[680,690],[680,490],[480,240],[305,150]];function Hn(r,e){return Sr(r,e,sd)||Li(r,e,16)||Sr(r,e)||Sr(r,e,ed)||Sr(r,e,Tr)||Pi(r,e)<23||bm.some(t=>Pi(r,e,t)<25)||rd.some(t=>Math.hypot(r-t[0],e-t[1])<58)}function ad(r,e,t){let n=r.createLinearGradient(0,0,e,t);n.addColorStop(0,"#8fced8"),n.addColorStop(1,"#5eb5c9"),r.fillStyle=n,r.fillRect(0,0,e,t),r.fillStyle="#dce5ce",Ya(r,sd),r.fill();for(let s=20;s<370;s+=47)for(let a=35;a<t;a+=53)Hn(s,a)||(r.strokeStyle="#e5f9f03a",r.lineWidth=2,r.beginPath(),r.moveTo(s,a),r.quadraticCurveTo(s+7,a+5,s+14,a),r.stroke());for(let s of[Za,Tr]){Ya(r,s);let a=r.createLinearGradient(200,0,1e3,0);a.addColorStop(0,"#b8d6a0"),a.addColorStop(1,"#dce5ce"),r.fillStyle=a,r.fill(),s===Tr&&(r.strokeStyle="#e1d5ad",r.lineWidth=9,r.lineJoin="round",r.stroke())}r.save(),Ya(r,Za),r.clip();let i=r.createLinearGradient(300,0,1250,780);i.addColorStop(0,"#b4d59d"),i.addColorStop(.5,"#c2daaa"),i.addColorStop(1,"#dce5ce"),r.fillStyle=i,r.fillRect(0,0,e,t);for(let s=470;s<790;s+=39)for(let a=340;a<800;a+=58)r.fillStyle=(a+s)%3?"#cbd7a2":"#adc58a",r.fillRect(a,s,50,30),r.strokeStyle="#97b57a",r.lineWidth=1,r.strokeRect(a,s,50,30);r.restore();for(let[s,a]of rd){let l=r.createRadialGradient(s,a,0,s,a,65);l.addColorStop(0,"#bdd5a680"),l.addColorStop(1,"#bdd5a600"),r.fillStyle=l,r.fillRect(s-65,a-65,130,130)}r.fillStyle="#387c90",r.font="700 33px sans-serif",r.fillText("\uC11C \uD574",67,740),r.font="18px sans-serif",r.fillText("WEST SEA",55,770),r.fillStyle="#8b9c87",r.font="16px sans-serif",r.fillText("\uC218\uC6D0",920,110),r.fillText("\uC624\uC0B0",1040,505),r.fillText("\uD3C9\uD0DD",880,890),r.fillText("\uC2DC\uD654\uD638",275,120)}function od(r){r.save(),r.lineJoin="round",r.lineCap="round";for(let e of[Za,Tr])Ya(r,e),r.strokeStyle="#fff8dfdd",r.lineWidth=5.4,r.stroke(),r.strokeStyle="#367d72",r.lineWidth=2.4,r.stroke();r.restore()}var bt=1.35,_s=.8,Ie={width:1353,height:1e3,scale:.18*bt,shore:170};var Sm=[{type:"temple",x:945,y:230},{type:"bldg",stage:0,x:550,y:333},{type:"bldg",stage:1,x:795,y:255},{type:"bldg",stage:2,x:740,y:535},{type:"bldg",stage:4,x:1100,y:220},{type:"bldg",stage:5,x:500,y:665},{type:"bldg",stage:6,x:650,y:690},{type:"bldg",stage:7,x:1235,y:485},{type:"bldg",stage:8,x:1082,y:310},{type:"bldg",stage:9,x:77,y:417},{type:"goal",x:1210,y:235},{type:"gtx",x:1148,y:306},{type:"tomb",x:895,y:285},{type:"lake",x:1125,y:535,r:40,name:"\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"},{type:"lake",x:450,y:510,r:60,name:"\uD654\uC131\uD638"},{type:"tower",x:205,y:545,name:"\uAD81\uD3C9\uD56D \uC804\uB9DD\uB300"},{type:"tower",x:155,y:345,name:"\uC804\uACE1\uD56D \uC804\uB9DD\uB300"},{type:"boat2",x:150,y:570},{type:"boat2",x:70,y:300},{type:"signpost",x:550,y:420,label:"\uC11C\uD574\uC548 \u2190  \xB7  \uB3D9\uD0C4 \u2192"},{type:"signpost",x:760,y:430,label:"\uBD09\uB2F4 \u2191  \xB7  \uD5A5\uB0A8 \u2193"},{type:"signpost",x:1190,y:415,label:"\uB3D9\uD0C4\uC5ED \u2191  \xB7  \uD638\uC218\uACF5\uC6D0 \u2193"},{type:"fossils",x:360,y:290},{type:"memorial",x:650,y:600},{type:"fortress",x:310,y:405},{type:"wetlands",x:560,y:190},{type:"vineyard",x:460,y:260},{type:"agcenter",x:700,y:780}],ld=[{key:"birth",x:550,y:367},{key:"school",x:795,y:289},{key:"youth",x:740,y:569},{key:"marry",x:990,y:344},{key:"home",x:1100,y:254},{key:"old",x:500,y:699},{key:"kimchi",x:650,y:724},{key:"trash",x:1235,y:519},{key:"plant",x:1082,y:344},{key:"sea",x:77,y:451},{key:"trash2",x:1160,y:494}],cd=["\uD654\uC131\uC2DC\uCCAD","\uBD09\uB2F4 \uD559\uAD50","\uD654\uC131\uC885\uD569\uACBD\uAE30\uD0C0\uC6B4","\uBCD1\uC810 \uC6E8\uB529\uD640","\uB3D9\uD0C4 \uB3C4\uC2DC\uACC4\uD68D\uC13C\uD130","\uC6B0\uC815 \uB178\uC778\uBCF5\uC9C0\uAD00","\uC7A5\uC548 \uD589\uBCF5\uBCF5\uC9C0\uC13C\uD130","\uB3D9\uD0C4 \uC790\uC6D0\uC21C\uD658\uC13C\uD130","\uB3D9\uD0C4 \uC5EC\uC6B8\uACF5\uC6D0","\uC81C\uBD80\uB3C4 \uC548\uB0B4\uC18C","\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0 \uC548\uB0B4\uC18C"];function ct(r,e){return{x:(r-Ie.width/2)*Ie.scale,z:(e-Ie.height/2)*Ie.scale}}function Tn(r,e){return{x:r/Ie.scale+Ie.width/2,y:e/Ie.scale+Ie.height/2}}function hd(){return Sm.map(r=>({...r})).concat({type:"office",id:"ai-center",name:"AI\uD601\uC2E0\uC13C\uD130",x:405,y:350},{type:"office",id:"gibae",name:"\uAE30\uBC30\uB3D9 \uC8FC\uBBFC\uC13C\uD130",x:840,y:290})}function wr(r){r.beginPath(),Ii.forEach((e,t)=>t?r.lineTo(...e):r.moveTo(...e))}function ud(){return Ii.slice(1).flatMap((r,e)=>{let t=Ii[e],n=Math.ceil(Math.hypot(r[0]-t[0],r[1]-t[1])/5);return Array.from({length:n},(i,s)=>({x:t[0]+(r[0]-t[0])*s/n,y:t[1]+(r[1]-t[1])*s/n}))}).concat([{x:Ii.at(-1)[0],y:Ii.at(-1)[1]}])}var vs={wetlands:{name:"\uBE44\uBD09\uC2B5\uC9C0\uACF5\uC6D0",description:"\uC2DC\uD654\uD638 \uC218\uC9C8 \uAC1C\uC120\uACFC \uC0DD\uD0DC \uBCF4\uC804\uC744 \uC704\uD574 \uC870\uC131\uB41C \uC778\uACF5\uC2B5\uC9C0\uB97C \uD14C\uB9C8\uB85C \uD588\uC5B4\uC694. \uAC08\uB300 \uAD70\uB77D\uACFC \uBB3C\uC0C8 \uC11C\uC2DD\uC9C0, \uAD00\uCC30 \uB370\uD06C \uC0AC\uC774\uB97C \uAC78\uC5B4\uBCF4\uC138\uC694. \uC2E4\uC81C \uC704\uCE58\uC640 \uCD95\uCC99\uC744 \uB2E8\uC21C\uD654\uD55C \uAC8C\uC784 \uACF5\uAC04\uC785\uB2C8\uB2E4."},vineyard:{name:"\uC1A1\uC0B0\uD3EC\uB3C4\uBC2D",description:"\uD654\uC131 \uC1A1\uC0B0\uC758 \uD3EC\uB3C4 \uC7AC\uBC30 \uD48D\uACBD\uC744 \uD14C\uB9C8\uB85C \uD55C \uD3EC\uB3C4\uBC2D\uC774\uC5D0\uC694. \uC9C0\uC9C0\uB300\uC5D0 \uBED7\uC740 \uB369\uAD74\uACFC \uD3EC\uB3C4\uC1A1\uC774, \uBC2D \uC0AC\uC774\uC758 \uC791\uC5C5\uAE38\uC744 \uD45C\uD604\uD588\uC5B4\uC694."},agcenter:{name:"\uC7A5\uC548\uBA74 \uB18D\uC5C5\uAE30\uC220\uC13C\uD130",description:"\uC7A5\uC548\uBA74 \uD48D\uBB34\uAE3880\uBC88\uAE38 53-20\uC5D0 \uC788\uB294 \uD654\uC131\uC2DC \uB18D\uC5C5\uAE30\uC220\uC13C\uD130\uB97C \uD14C\uB9C8\uB85C \uD588\uC5B4\uC694. \uB18D\uC5C5 \uAE30\uC220 \uBCF4\uAE09\uACFC \uB18D\uC5C5\uC778 \uAD50\uC721\uC744 \uC0C1\uC9D5\uD558\uB294 \uBCF8\uAD00\xB7\uC628\uC2E4\xB7\uC2DC\uD5D8 \uC7AC\uBC30 \uAD6C\uC5ED\uC785\uB2C8\uB2E4. \uAC74\uBB3C\uC740 \uAC8C\uC784\uC6A9 \uBAA8\uD615\uC774\uC5D0\uC694."}};function dd(r,e,{architecture:t,box:n,orb:i,block:s,label:a}){let l=vs[r.type];if(!l)return!1;if(e.name=r.type+"-landmark",r.type==="wetlands"){n(e,"#b6c796",0,.06,0,17,.12,13);for(let c of[-4.3,4.3])i(e,"#719f95",c,.08,-.5,3.5,.1,4.8),s(r.x+c/Ie.scale,r.y-.5/Ie.scale,6.2,8.5,.2);for(let c=0;c<72;c++){let o=c%2?-1:1,h=o*(2.5+c%5*.9),u=-4.9+c%12*.83;n(e,"#8e9b57",h,.55,u,.035,1.1,.035),i(e,"#a89264",h,1.1,u,.06,.22,.06)}for(let c=0;c<38;c++)n(e,"#b9a681",0,.28,-6+c*.32,2,.18,.29);for(let c=0;c<44;c++)n(e,"#b9a681",-7+c*.32,.28,1.5,.29,.18,2);for(let c of[-5,4.7]){n(e,"#c8b38b",0,.26,c,3.4,.2,2);for(let o of[-1.5,1.5])n(e,"#796f56",o,.83,c,.07,1.1,.07)}for(let c of[-5,5])i(e,"#f2ecdc",c,.27,-2,.16,.12,.26),i(e,"#f2ecdc",c,.48,-1.8,.07,.18,.07)}else if(r.type==="vineyard"){n(e,"#b8bc8a",0,.05,0,16,.1,12),n(e,"#d2c1a2",0,.1,0,2.6,.05,12);for(let c of[-5.6,-3.1,3.1,5.6]){n(e,"#8d7857",c,.12,0,.8,.13,10),s(r.x+c/Ie.scale,r.y,.65,10,1.7);for(let o of[-4.5,-1.5,1.5,4.5]){n(e,"#8a806a",c,.85,o,.08,1.7,.08),i(e,"#709051",c,1.65,o,.67,.24,1.2);for(let h=0;h<5;h++)i(e,h%2?"#745c8d":"#516e39",c+.25*(h%2?1:-1),1.23-h%3*.1,o+h*.13,.09,.15,.09)}n(e,"#7a765a",c,1.6,0,.05,.05,10)}n(e,"#b79865",-6,.5,5.1,1.2,.7,.85),n(e,"#6c844e",-6,.9,5.1,1,.15,.65)}else{t.building(e,{w:8.5,d:5.3,h:5.8,style:"civic"}),t.canopy(e,3,2,3,2.8),s(r.x,r.y,8.5,5.3,6);let c=new nt({color:"#a1caca",transparent:!0,opacity:.65,roughness:.22,side:Ut}),o=new Re(new Ft(2.2,2.2,7,14,1,!0,-Math.PI/2,Math.PI),c);o.rotation.x=-Math.PI/2,o.position.set(7.1,.15,-.7),e.add(o);for(let h of[-4,-2,0,2.6]){let u=new Re(new Wt(2.2,.045,5,18,Math.PI),new nt({color:"#dce3d7"}));u.position.set(7.1,.15,h),e.add(u)}s(r.x+7.1/Ie.scale,r.y-.7/Ie.scale,4.4,7,2.5);for(let h of[4.8,6.4])for(let u of[-6,-4,-2,2,4,6]){n(e,"#9c8261",u,.12,h,1.5,.15,.9);for(let d=0;d<3;d++)i(e,"#799550",u-.4+d*.4,.33,h,.18,.25,.2)}}return a(e,l.name,0,r.type==="agcenter"?6.7:2.8,0,9,"#456c54"),!0}var Ni=[[1040,230],[1042,370],[1042,430],[990,500],[995,600],[1020,710]],Tm=18,$l=[{name:"\uBD81\uCABD \uB3CC\uB2E4\uB9AC",x:1040+84/140,y:272,ux:1,uy:0,halfLength:23,halfWidth:11.5},{name:"\uC911\uC559 \uB3CC\uB2E4\uB9AC",x:1042,y:390,ux:1,uy:0,halfLength:23,halfWidth:23},{name:"\uB0A8\uCABD \uB3CC\uB2E4\uB9AC",x:994.75,y:595,ux:1,uy:0,halfLength:23,halfWidth:11.5}];var Ka=(r,e,t=0)=>Kl(r,e,Ni)<Tm/2+t;function pd(r,e){return $l.some(t=>{let n=r-t.x,i=e-t.y;return Math.abs(n*t.ux+i*t.uy)<=t.halfLength+2&&Math.abs(-n*t.uy+i*t.ux)<=t.halfWidth})}var Ql=(r,e)=>Ka(r,e,2)&&!pd(r,e);function fd(r){r.save(),r.lineCap="round",r.lineJoin="round";for(let[e,t]of[[40,"#b3c49a"],[28,"#d7ceb0"],[22,"#8bb4a9"],[18,"#67b5bd"]])r.beginPath(),Ni.forEach((n,i)=>i?r.lineTo(...n):r.moveTo(...n)),r.strokeStyle=t,r.lineWidth=e,r.stroke();r.restore()}function md({town:r,group:e,box:t,label:n,landmarks:i}){let s=e(0,0);s.name="osan-stream-bridges";for(let d of $l){let p=e(d.x,d.y);p.name="stone-bridge-"+$l.indexOf(d),p.userData.crossing=d.name;let f=d.halfLength*2*Ie.scale,y=d.halfWidth*2*Ie.scale;t(p,"#999b91",0,.09,0,f,.18,y);for(let _=-f/2+.38,g=0;_<f/2;_+=.78,g++)for(let x=-y/2+.3;x<y/2;x+=.62){let T=t(p,(g+Math.round(x*10))%3?"#c5c4b7":"#b3b5ad",_,.195,x,.75,.035,.59);T.userData.stonePaving=!0}for(let _ of[-1,1]){let g=_*(y/2+.14);t(p,"#b0b2a6",0,.52,g,f,.65,.24),t(p,"#dddbcd",0,.88,g,f+.18,.13,.34);for(let x=-f/2+.2;x<f/2;x+=1.05)t(p,"#989d93",x,.45,g,.035,.5,.26),t(p,"#d3d1c3",x,.98,g,.35,.3,.38)}for(let _ of[-1,1])t(p,"#9da394",_*f*.32,-.26,0,.5,.55,y*.9);let m=e(d.x+30,d.y-16);n(m,d.name,0,1.5,0,6,"#656b61")}let a=new Ge;a.name="osan-water-flow",r.add(a);let l=[];for(let d=0;d<20;d++){let p=new Re(new Nt(.04,.6),new at({color:"#ddf6e5",transparent:!0,opacity:.48,depthWrite:!1}));p.rotation.x=-Math.PI/2,a.add(p),l.push(p)}let c=Ni.slice(1).map((d,p)=>Math.hypot(d[0]-Ni[p][0],d[1]-Ni[p][1])),o=c.reduce((d,p)=>d+p,0),h=e(1061,405);n(h,"\uC624\uC0B0\uCC9C",0,1.4,0,7,"#367c86");let u=ct(1061,405);return i.push({key:"stream-osan",label:"\uC624\uC0B0\uCC9C",kind:"landmark",x:u.x,z:u.z,mapX:1061,mapY:405,description:"\uB3D9\uD0C4\uC5EC\uC6B8\uACF5\uC6D0 \uC11C\uCABD\uC758 \uD558\uCC9C\uC744 \uD14C\uB9C8\uB85C \uD55C \uC624\uC0B0\uCC9C\uC785\uB2C8\uB2E4. \uBB3C\uC0B4\uC740 \uC9C0\uB3C4 \uC704\uCABD\uC5D0\uC11C \uC544\uB798\uCABD\uC73C\uB85C \uD750\uB974\uACE0, \uB3C4\uB85C\uC640 \uB9CC\uB098\uB294 \uACF3\uC758 \uB2E4\uB9AC\uB85C \uAC74\uB110 \uC218 \uC788\uC5B4\uC694. \uC2E4\uC81C \uD558\uCC9C \uACBD\uB85C\uB97C \uB2E8\uC21C\uD654\uD55C \uAC8C\uC784 \uC9C0\uB3C4\uC785\uB2C8\uB2E4."}),{animate(d,p){l.forEach((f,y)=>{let m=(y/l.length*o+(p?0:d*8))%o,_=0;for(;_<c.length-1&&m>c[_];)m-=c[_++];let g=Ni[_],x=Ni[_+1],T=m/c[_],C=g[0]+(x[0]-g[0])*T+Math.sin(y*3)*4,S=g[1]+(x[1]-g[1])*T,b=ct(C,S);f.position.set(b.x,.12,b.z),f.rotation.z=-Math.atan2(x[0]-g[0],x[1]-g[1]),f.visible=!pd(C,S)})}}}function gd(r){r.save();let e=412,t=()=>(e=e*1664525+1013904223>>>0,e/4294967296);for(let n=0;n<100;n++){let i=920+t()*460,s=125+t()*600,a=20+t()*65,l=r.createRadialGradient(i,s,0,i,s,a);l.addColorStop(0,n%3?"#97b58535":"#afc39b44"),l.addColorStop(1,"#b9c9a500"),r.fillStyle=l,r.fillRect(i-a,s-a,a*2,a*2)}for(let[n,i,s,a]of Zl)r.fillStyle="#c2d3ab",r.beginPath(),r.roundRect(n-s/2,i-a/2,s,a,8),r.fill(),r.strokeStyle="#b4c79a",r.lineWidth=1,r.stroke();r.strokeStyle="#e4dcc3",r.lineWidth=8,r.beginPath(),r.moveTo(1080,465),r.lineTo(1146,465),r.lineTo(1146,494),r.stroke();for(let[n,i,s,a]of[[1100,246,48,15],[1210,263,58,14],[1150,375,78,20],[1250,384,70,17]])r.fillStyle="#d6d6c477",r.beginPath(),r.roundRect(n-s/2,i-a/2,s,a,6),r.fill();r.restore()}function yd({scene:r,town:e,groundCanvas:t,tree:n,flowers:i,obstacles:s,doors:a,landmarks:l}){let c=document.createElement("canvas");c.width=2048,c.height=1792;let o=c.getContext("2d"),h=1800,u=1575,d=c.width/h;o.fillStyle="#dce5ce",o.fillRect(0,0,c.width,c.height),o.fillStyle="#80c4d0",o.beginPath(),o.moveTo(0,0),o.lineTo((h/2-75)*d,0),o.bezierCurveTo((h/2-180)*d,u*.3*d,(h/2-90)*d,u*.65*d,(h/2-45)*d,u*d),o.lineTo(0,u*d),o.closePath(),o.fill();let p=902,f=()=>(p=p*1664525+1013904223>>>0,p/4294967296);for(let b=0;b<130;b++){let R=(h/2-40+f()*600)*d,E=f()*u*d,U=(20+f()*75)*d,A=o.createRadialGradient(R,E,0,R,E,U);A.addColorStop(0,"#9fb98b50"),A.addColorStop(1,"#c7d7ba00"),o.fillStyle=A,o.fillRect(R-U,E-U,2*U,2*U)}let y=Ie.width*Ie.scale,m=Ie.height*Ie.scale;o.drawImage(t,(h-y)/2*d,(u-m)/2*d,y*d,m*d);let _=new Kt(c);_.colorSpace=qe;let g=new Re(new Nt(h,u,36,32),new nt({map:_,roughness:1}));g.name="continuous-surrounding-ground",g.rotation.x=-Math.PI/2,g.position.y=-.09,g.receiveShadow=!0,r.add(g);let x=new Vt(1,20,12),T=new nt({color:"#a7bf94",roughness:1}),C=[[148,-52,25,37,3.8],[163,12,36,30,5],[137,63,29,35,3.2],[85,112,40,24,4],[36,-119,42,26,5.5],[-10,-124,37,30,4],[195,-95,55,44,10]].map(([b,R,E,U,A])=>[b*bt,R*bt,E*bt,U*bt,A]);for(let[b,R,E,U,A]of C){let M=new Re(x,T);M.position.set(b,-.1,R),M.scale.set(E,A,U),e.add(M)}let S=[];for(let b=0;b<210;b++){let R=990+f()*340,E=155+f()*490,U=ct(R,E);if(!(gs(R,E,8)||!Hn(R,E)||Li(R,E,22)||Pi(R,E)<43)&&!s.some(A=>ys(U.x,U.z,A,2.5))&&![...a,...l].some(A=>Math.hypot(U.x-A.x,U.z-A.z)<5)&&(n(R,E,.65+f()*.45,!1,!0,b%11===0),S.push({x:R,y:E}),S.length>=32))break}for(let b=0;b<80;b++){let R=b%3,E=R===0?{x:136+f()*58,z:-90+f()*190}:R===1?{x:-5+f()*135,z:-105-f()*35}:{x:50+f()*120,z:102+f()*25};E.x*=bt,E.z*=bt;let U=Tn(E.x,E.z);(()=>{let A=n(U.x,U.y,.7+f()*.8,!1,!1);A&&(A.position.y=Math.max(0,...C.map(([M,P,I,B,F])=>{let k=((E.x-M)/I)**2+((E.z-P)/B)**2;return k<1?F*Math.sqrt(1-k)-.1:0})))})()}for(let b=0;b<38;b++){let R=b*2.399,E=13+f()*5,U=450+Math.cos(R)*E/Ie.scale,A=510+Math.sin(R)*E*.8/Ie.scale,M=ct(U,A);Hn(U,A)&&!s.some(P=>ys(M.x,M.z,P,1.5))&&Pi(U,A)>30&&i(U,A,b%3?"#d5c8a6":"#c6cea7")}return{planted:S.length}}function wm(r,e,t){let n=r.x,i=3*r.size,s=r.z,a=e.x-t.x,l=e.y-t.y,c=e.z-t.z,o=a*a+l*l+c*c;if(o<.01)return!1;let h=((n-t.x)*a+(i-t.y)*l+(s-t.z)*c)/o;if(h<0||h>1.15)return!1;let u=Math.max(0,Math.min(1,h)),d=2.5*r.size+.65;return Math.hypot(n-t.x-a*u,i-t.y-l*u,s-t.z-c*u)<d}function xd(r){let e=[],t=r.map(()=>1);function n(s,a){let l=s.geometry.clone(),c=new Float32Array(a.length).fill(1),o=new zn(c,1);o.setUsage(ku),l.setAttribute("treeVisibility",o),s.geometry=l;let h=s.material.clone();h.onBeforeCompile=u=>{u.vertexShader=`attribute float treeVisibility; varying float vTreeVisibility;
`+u.vertexShader,u.vertexShader=u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTreeVisibility = treeVisibility;`),u.fragmentShader=`varying float vTreeVisibility;
`+u.fragmentShader,u.fragmentShader=u.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float stipple = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898,78.233))) * 43758.5453);
if(stipple > vTreeVisibility) discard;`)},h.customProgramCacheKey=()=>"tree-sight-fade-v1",s.material=h,e.push({attribute:o,ids:a.map(u=>u.userData.sightTree)})}function i(s,a,l){for(let c=0;c<r.length;c++){let o=wm(r[c],s,a)?.08:1;t[c]+=(o-t[c])*Math.min(1,Math.max(0,l)*(o<t[c]?16:5))}for(let{attribute:c,ids:o}of e){let h=!1;o.forEach((u,d)=>{Math.abs(c.array[d]-t[u])>.002&&(c.array[d]=t[u],h=!0)}),h&&(c.needsUpdate=!0)}}return{bind:n,update:i,opacity:t}}function _d(r=.12,e=4){let t=new It(1,1,1,e,e,e),n=t.attributes.position,i=t.attributes.normal,s=new z,a=new z,l=new z,c=.5-r;for(let o=0;o<n.count;o++){s.fromBufferAttribute(n,o);for(let h of["x","y","z"]){let u=s[h],d=Math.round(Math.abs(u)*e);s[h]=d===0?0:Math.sign(u)*(c+r*(d-1)/(e/2-1))}a.copy(s).clampScalar(-c,c),l.copy(s).sub(a).normalize(),s.copy(a).addScaledVector(l,r),n.setXYZ(o,s.x,s.y,s.z),i.setXYZ(o,l.x,l.y,l.z)}return t}function vd(){let r=[[-.5,.66],[-.44,.71],[-.34,.7],[.25,.25],[.43,.11],[.49,.035]],e=32,t=[],n=[];for(let[l,c]of r)for(let o=0;o<e;o++){let h=o/e*Math.PI*2,u=Math.cos(h),d=Math.sin(h);t.push(Math.sign(u)*Math.pow(Math.abs(u),.34)*c,l,Math.sign(d)*Math.pow(Math.abs(d),.34)*c)}for(let l=0;l<r.length-1;l++)for(let c=0;c<e;c++){let o=l*e+c,h=l*e+(c+1)%e,u=o+e,d=h+e;n.push(o,u,h,h,u,d)}let i=t.length/3;t.push(0,-.5,0);let s=t.length/3;t.push(0,.5,0);for(let l=0;l<e;l++){n.push(i,l,(l+1)%e);let c=(r.length-1)*e+l,o=(r.length-1)*e+(l+1)%e;n.push(s,o,c)}let a=new Je;return a.setAttribute("position",new Ue(t,3)),a.setIndex(n),a.computeVertexNormals(),a}function Md(){let r=new It(1,1,1),e=new Nt(1,1),t=new Map,n=new Map,i=[];function s(S,b=.7){let R=S+b;return t.has(R)||t.set(R,new nt({color:S,roughness:b})),t.get(R)}function a(S,b,R,E,U,A,M,P){let I=new Re(r,s(b));return I.position.set(R,E,U),I.scale.set(A,M,P),S.add(I),I}function l(S,b,R){let E=S+b+":"+R;if(n.has(E))return n.get(E);let U=document.createElement("canvas"),A=document.createElement("canvas");U.width=A.width=b*48,U.height=A.height=R*48;let M=U.getContext("2d"),P=A.getContext("2d");M.fillStyle=S==="glass"?"#73949f":S==="brick"?"#c0a397":"#e3e3dc",M.fillRect(0,0,U.width,U.height),P.fillStyle="#000",P.fillRect(0,0,U.width,U.height);for(let k=0;k<R;k++)for(let O=0;O<b;O++){let q=O*48,W=k*48,Y=S==="glass"?3:10;M.fillStyle="#a6adb0",M.fillRect(q+Y-2,W+7,48-Y*2+4,33),M.fillStyle=(O+k)%3?"#496a79":"#6d939e",M.fillRect(q+Y,W+9,48-Y*2,27),M.fillStyle="#adc0c1",M.fillRect(q+Y+2,W+10,3,24),M.fillStyle="#c8d3cd",M.fillRect(q+23,W+9,2,27),M.fillStyle="#737f81",M.fillRect(q+Y-2,W+38,48-Y*2+4,3),M.fillStyle="#c9ccc7",M.fillRect(q,W+45,48,2),(O*13+k*7)%5<2&&(P.fillStyle=(O+k)%3?"#ffe3a1":"#d1e8ed",P.fillRect(q+Y,W+9,48-Y*2,27))}let I=new Kt(U),B=new Kt(A);I.colorSpace=B.colorSpace=qe;let F=new nt({map:I,emissiveMap:B,emissive:"#ffffff",emissiveIntensity:.02,roughness:S==="glass"?.32:.68,metalness:S==="glass"?.18:0});return i.push(F),n.set(E,F),F}function c(S,{w:b=10,d:R=7,h:E=9,style:U="stone",x:A=0,z:M=0,base:P=.2}={}){let I=new Ge;I.position.set(A,P,M),S.add(I),a(I,U==="brick"?"#b5a093":"#e1e2db",0,E/2,0,b,E,R);let B=Math.max(1,Math.round(E/1.7));for(let[F,k,O,q]of[[!0,b,R/2+.012,0],[!0,b,-R/2-.012,Math.PI],[!1,R,b/2+.012,Math.PI/2],[!1,R,-b/2-.012,-Math.PI/2]]){let W=new Re(e,l(U,Math.max(2,Math.round(k/1.35)),B));W.scale.set(k-.18,E-.35,1),F?W.position.set(0,E/2,O):W.position.set(O,E/2,0),W.rotation.y=q,I.add(W)}for(let F of[-b/2+.09,b/2-.09])a(I,"#f5f4ed",F,E/2,0,.18,E+.1,R+.12);a(I,"#aab4b1",0,E+.08,0,b+.32,.24,R+.32),a(I,"#596b70",0,E+.3,0,b*.56,.3,R*.58),a(I,"#b5c0bc",-b*.23,E+.65,0,b*.22,.55,R*.3);for(let F=0;F<2;F++)a(I,"#687f84",b*.16+F*.55,E+.55,-R*.12,.4,.22,.8);return I}function o(S,b,R,E=4,U=3){a(S,"#dfe5df",0,U,E,b,.17,R);for(let A of[-b/2+.2,b/2-.2])a(S,"#577276",A,U/2,E+R/2-.2,.12,U,.12)}function h(S,b,R,E=1.5){a(S,"#314e57",0,E,R,b,2.5,.15);for(let U=-b/2+.3;U<b/2;U+=.9)a(S,"#cbd2cc",U,E,R+.09,.045,2.5,.05);a(S,"#cabba3",0,.2,R+.6,b+.8,.3,1.3)}function u(S,b,R,E,U){a(S,"#8d9d9d",b,R,E,U,.055,.055);for(let A=-U/2;A<=U/2;A+=.55)a(S,"#a8b6b2",b+A,R-.3,E,.035,.6,.035)}function d(S,{x:b=0,z:R=0,h:E=21,w:U=5.2,d:A=6,accent:M="#657d89"}={}){let P=c(S,{x:b,z:R,w:U,d:A,h:E});for(let I of[-U*.32,U*.32]){a(P,M,I,E/2,A/2+.05,.32,E,.14);for(let B=2;B<E-1;B+=1.7)a(P,"#c2c9c5",I,B,A/2+.3,1.2,.12,.65),u(P,I,B+.48,A/2+.58,1.12)}return a(P,"#d7dcd6",0,E+.5,0,U*.7,.8,A*.72),P}function p(S,b){let R=10.8,E=7.5,U=7.5,A=b===8||b===10;A&&(R=7.4,E=5.2,U=3.5),b===4&&(U=12),b===1&&(U=8.5),b===7&&(U=5.8);let M=[0,4,8,10].includes(b)?"glass":[1,5,6].includes(b)?"brick":"stone";if(c(S,{w:R,d:E,h:U,style:M}),h(S,R*.45,E/2+.06),o(S,A?R+1:5.8,2,E/2+.8,A?3.1:3.5),a(S,"#bdc5bd",0,.06,1,R+2,.12,E+4),b===0){for(let P of[-3.7,3.7])a(S,"#f0eee5",P,U/2,E/2+.12,.5,U,.3);a(S,"#557e8b",0,U+.7,0,4,1,E*.6)}if(b===1)for(let P=0;P<3;P++)a(S,["#bf916c","#748b8a","#b4b196"][P],-3.7+P*3.7,U*.53,E/2+.12,.32,U-.5,.16);if(b===7){for(let P=0;P<4;P++){let I=a(S,"#274f6c",-3+P*2,U+.55,0,1.8,.12,3);I.rotation.x=-.15}for(let P of[-3,3])a(S,"#6f8982",P,1.4,E/2+.1,2.5,2.7,.2)}if(A||b===5)for(let P=-R/2+.3;P<R/2;P+=.6)a(S,"#9d8262",P,U*.6,-E/2-.08,.1,U*.7,.15);return{w:R,d:E,h:U+1}}let f=new Map,y=document.createElement("canvas");y.width=512,y.height=256;let m=y.getContext("2d");m.fillStyle="#465359",m.fillRect(0,0,512,256);for(let S=0;S<512;S+=16)m.fillStyle="#68757a",m.fillRect(S,0,4,256),m.fillStyle="#303d44",m.fillRect(S+9,0,3,256);for(let S=0;S<256;S+=32)m.fillStyle="#8b969366",m.fillRect(0,S,512,2);let _=new Kt(y);_.colorSpace=qe;let g=new nt({map:_,roughness:.76,side:Ut});function x(S,b,R,E,U=2){let A=b+":"+R+":"+U,M=f.get(A);if(!M){let I=[],B=[],F=[];for(let q=0;q<=16;q++)for(let W=0;W<=24;W++){let Y=(W/24-.5)*b,ue=(q/16-.5)*R,N=Math.abs(Y)/(b/2),L=Math.abs(ue)/(R/2),$=U*Math.max(0,Math.min(1-L,(1-N)*1.6))+.28*Math.pow(Math.max(N,L),8);I.push(Y,$,ue),B.push(W/24,q/16)}for(let q=0;q<16;q++)for(let W=0;W<24;W++){let Y=q*25+W;F.push(Y,Y+24+1,Y+1,Y+1,Y+24+1,Y+24+2)}M=new Je,M.setAttribute("position",new Ue(I,3)),M.setAttribute("uv",new Ue(B,2)),M.setIndex(F),M.computeVertexNormals(),f.set(A,M)}let P=new Re(M,g);P.material.side=Ut,P.position.y=E,S.add(P);for(let I=-b/2+.15;I<b/2;I+=.28)for(let B of[-1,1]){let F=a(S,"#657173",I,E+.17,B*R/2,.11,.11,.24);F.rotation.x=B*.15}return a(S,"#536365",0,E+U+.12,0,b*.38,.18,.18),P}function T(S){a(S,"#b6b5a5",0,.22,0,11,.44,8),a(S,"#e3e0cc",0,2.1,0,8.7,3.6,5.8);for(let b of[-4.5,-1.5,1.5,4.5])for(let R of[-3,3]){a(S,"#895646",b,2.2,R,.26,4,.26),a(S,"#c3bca8",b,.6,R,.55,.3,.55);for(let E=0;E<3;E++)a(S,E%2?"#69856a":"#a66e4d",b,3.7+E*.16,R,.7+E*.18,.13,.8)}for(let b of[-3,0,3]){a(S,"#526d65",b,2.1,3.03,2.5,2.8,.08);for(let R=-4;R<=4;R++)a(S,"#b6c4ab",b+R*.25,2.1,3.1,.035,2.7,.035);for(let R=.8;R<3.5;R+=.27)a(S,"#9fb49c",b,R,3.12,2.45,.035,.03)}for(let b of[3.65,3.95])a(S,"#567461",0,b,3.2,9.8,.18,.25);x(S,11.8,8.8,4.05,2.15);for(let b=0;b<4;b++)a(S,"#c9c6b6",0,.08+b*.07,5-b*.35,3.8,.16+b*.1,.6);return{w:9.4,d:6.2,h:6.4}}function C(S){for(let b of i)b.emissiveIntensity=S?.65:.02}return{box:a,building:c,civic:p,apartment:d,canopy:o,storefront:h,tiledRoof:x,temple:T,rail:u,setNight:C,material:s}}var Am=[[1080,390],[1195,390],[1195,272],[1310,272],[1310,595],[1080,595]];function bd(){let r=Am.map(([s,a])=>ct(s,a)),e=[];for(let s=0;s<r.length;s++){let a=r[s],l=r[(s+r.length-1)%r.length],c=r[(s+1)%r.length],o=1.2,h=Math.hypot(l.x-a.x,l.z-a.z),u=Math.hypot(c.x-a.x,c.z-a.z),d={x:a.x+(l.x-a.x)/h*o,z:a.z+(l.z-a.z)/h*o},p={x:a.x+(c.x-a.x)/u*o,z:a.z+(c.z-a.z)/u*o};for(let f=0;f<=8;f++){let y=f/8;e.push({x:(1-y)**2*d.x+2*(1-y)*y*a.x+y*y*p.x,z:(1-y)**2*d.z+2*(1-y)*y*a.z+y*y*p.z})}}e.push(e[0]);let t=[0];for(let s=1;s<e.length;s++)t.push(t[s-1]+Math.hypot(e[s].x-e[s-1].x,e[s].z-e[s-1].z));let n=t.at(-1);function i(s){s=(s%n+n)%n;let a=1;for(;a<t.length-1&&t[a]<s;)a++;let l=e[a-1],c=e[a],o=(s-t[a-1])/(t[a]-t[a-1]||1);return{x:l.x+(c.x-l.x)*o,z:l.z+(c.z-l.z)*o,yaw:Math.atan2(c.x-l.x,c.z-l.z)}}return{points:e,total:n,sample:i}}function Sd({scene:r,town:e,architecture:t,group:n,block:i,label:s,lamp:a,tree:l,beginStructure:c}){for(let[M,P,I,B,F]of Qu){let k=n(M,P),O=c(k);t.apartment(k,{h:I,w:B,d:F,accent:M%2?"#697c85":"#526e7f"}),i(M,P,B,F,I+1),O()}let o=new Ge;o.name="city-landmark-animation",r.add(o);let h=ct(1125,535),u=new Ge;u.position.set(h.x,.25,h.z),o.add(u);let d=[],p=new Ft(.045,.075,1,6),f=["#91d6f0","#a58bea","#c6abf7"];for(let M=-10;M<=10;M++){let P=new nt({color:"#d3edf2",emissive:f[(M+12)%3],emissiveIntensity:.15,transparent:!0,opacity:.8,roughness:.2}),I=new Re(p,P);I.position.x=M*.34,I.userData.phase=M*.8,u.add(I),d.push(I)}let y=new Re(new Vt(.9,16,12),new at({color:"#a7cad7",wireframe:!0,transparent:!0,opacity:.6}));y.position.set(0,1.6,0),u.add(y);let m=new Re(new Wt(1.05,.035,6,40),new at({color:"#aecce2"}));m.rotation.x=-Math.PI/2,m.position.y=.15,u.add(m);let _=bd(),g=new Ge;g.name="dongtan-loop-track",e.add(g);for(let M=0;M<_.total;M+=.65){let P=_.sample(M),I=new Ge;I.position.set(P.x,0,P.z),I.rotation.y=P.yaw,g.add(I),t.box(I,"#a5a797",0,.025,0,1.25,.04,.13)}for(let M=1;M<_.points.length;M++){let P=_.points[M-1],I=_.points[M],B=Math.hypot(I.x-P.x,I.z-P.z),F=new Ge;F.position.set((P.x+I.x)/2,0,(P.z+I.z)/2),F.rotation.y=Math.atan2(I.x-P.x,I.z-P.z),g.add(F);for(let k of[-.45,.45])t.box(F,"#89938d",k,.055,0,.055,.06,B+.025)}let x=n(1204,320),T=c(x);t.canopy(x,4,1.7,0,2.8),t.box(x,"#c1c8c2",0,.14,0,4,.28,1.7),s(x,"\uB3D9\uD0C4 \uC21C\uD658\uAE30\uCC28",0,2.5,1,8,"#637579"),T();let C=new Ge;C.name="dongtan-loop-train",o.add(C);let S=[];for(let M=-1;M<=1;M++){let P=new Ge;P.position.x=M*2.6,C.add(P),S.push(P);let I=new Re(new It(2.4,1.65,1.3),new nt({color:"#e9eeeb",roughness:.38,metalness:.18}));I.position.y=1.1,P.add(I);for(let B of[-.66,.66]){t.box(P,"#304f60",0,1.35,B,2.05,.76,.035);for(let F of[-.58,.58])t.box(P,"#a7b9b9",F,1.35,B,.06,.76,.055)}t.box(P,"#748b8e",0,2.03,0,1.4,.17,.8),t.box(P,"#758e9b",0,.4,0,2.3,.13,1.34);for(let B of[-.65,.65])for(let F of[-.6,.6]){let k=new Re(new Ft(.22,.22,.15,10),t.material("#35444a"));k.rotation.x=Math.PI/2,k.position.set(B,.25,F),P.add(k)}}let b=n(110,477);b.name="jebu-coastal-rocks";let R=new hs(1,1);for(let[M,P,I,B]of[[0,0,5,1.3],[2,1,3.3,1.1],[-1.8,-1,2.4,.9],[3.5,3,1.1,.7]]){let F=new Re(R,t.material("#a39b87"));F.position.set(M,I*.43,P),F.scale.set(B,I*.57,B*.8),F.rotation.set(.13*M,.8*M,.1*M),b.add(F)}s(n(100,505),"\uC81C\uBD80\uB3C4 \uD574\uC548 \uBC14\uC704",0,2,0,8,"#586e74");for(let[M,P]of[[1042,450],[1100,450],[1280,450],[1270,480],[1040,510]])l(M,P,1.05,!1,!0,!0),a(M+8,P);let E=!1;function U(M){E=!!M;for(let P=0;P<d.length;P++)d[P].material.color.set(E?f[P%3]:"#d3edf2"),d[P].material.emissiveIntensity=E?1.4:.15;y.material.color.set(E?"#d0aaff":"#a7cad7"),m.material.color.set(E?"#b7a2ff":"#aecce2")}function A(M,P){let I=P?0:M;for(let B=0;B<d.length;B++){let F=.55+(1-Math.abs(B-10)/12)*1.8+.35*Math.sin(I*1.7+B*.6);d[B].scale.y=F,d[B].position.y=F/2}S.forEach((B,F)=>{let k=_.sample(I*2.1-F*2.7+25);B.position.set(k.x,.12,k.z),B.rotation.y=k.yaw+Math.PI/2}),y.rotation.y=P?0:I*.06}return A(0,!0),{setNight:U,animate:A}}function Td(r,e){let t=Md(),n=hd(e),i=new Ge;i.name="landscape",r.add(i);let s=new It(1,1,1),a=_d(.12,6),l=new Vt(1,16,12),c=new Ft(1,1,1,16),o=vd(),h=[],u=new Map,d=[],p=[],f=[],y=[],m=[],_=[],g=[],x=ud(),T=[],C=[],S=[],b=771,R=()=>(b=b*1664525+1013904223>>>0,b/4294967296),E=w=>(u.has(w)||u.set(w,new nt({color:w,roughness:.84})),u.get(w));function U(w,X,ee,Se,ve,ie,ge,Q,Ne){let Ve=new Re(X,E(ee));return Ve.position.set(Se,ve,ie),Ve.scale.set(ge,Q,Ne),w.add(Ve),Ve}let A=(w,X,ee,Se,ve,ie,ge,Q)=>U(w,ie>=.8&&ge>=.5&&Q>=.07&&ie<30?a:s,X,ee,Se,ve,ie,ge,Q),M=(w,X,ee,Se,ve,ie,ge,Q)=>U(w,l,X,ee,Se,ve,ie,ge,Q);function P(w,X,ee=i){let Se=new Ge,ve=ct(w,X);return Se.position.set(ve.x,0,ve.z),ee.add(Se),Se}function I(w,X,ee,Se,ve=8){let ie=ct(w,X),ge={x:ie.x,z:ie.z,w:ee/2,d:Se/2,h:ve};d.push(ge),ve>3&&p.push(ge)}function B(w){let X=d.length,ee=_.length,Se=g.length;return()=>{let ve=_s,ie=w.position;w.scale.multiplyScalar(ve),w.userData.outdoorBuildingScale=ve;for(let ge of d.slice(X)){ge.x=ie.x+(ge.x-ie.x)*ve,ge.z=ie.z+(ge.z-ie.z)*ve;for(let Q of["w","d","h","r","rx","rz","minY"])Number.isFinite(ge[Q])&&(ge[Q]*=ve)}for(let ge of[..._.slice(ee),...g.slice(Se)])ge.x=ie.x+(ge.x-ie.x)*ve,ge.z=ie.z+(ge.z-ie.z)*ve}}function F(w,X,ee,Se=0){let ve=ct(w,X);d.push({x:ve.x,z:ve.z,r:ee,h:Se})}function k(w,X,ee,Se,ve,ie=7,ge="#275b54"){if(ie>=6||["\uC6A9\uC8FC\uC0AC","\uC735\uAC74\uB989","\uC9C0\uD558\uC5ED \uCD9C\uC785\uAD6C"].includes(X)){if(X==="\uC9C0\uD558\uC5ED \uCD9C\uC785\uAD6C")return;h.push({parent:w,text:X,x:ee,y:Se,z:ve,region:xs.some(pt=>pt[0]===X)||["\uC81C\uBD80\uB3C4","\uAD81\uD3C9\uD56D","\uC804\uACE1\uD56D"].includes(X)});return}ie>1.5&&(ie*=.72);let Q=document.createElement("canvas");Q.width=768,Q.height=128;let Ne=Q.getContext("2d");Ne.fillStyle=ge,Ne.beginPath(),Ne.roundRect(0,0,768,128,42),Ne.fill(),Ne.strokeStyle="#ffffff66",Ne.lineWidth=4,Ne.beginPath(),Ne.roundRect(10,10,748,108,34),Ne.stroke(),Ne.fillStyle="#fffdf2",Ne.textAlign="center",Ne.textBaseline="middle",Ne.font='bold 58px "Malgun Gothic","Noto Sans CJK KR",sans-serif',Ne.fillText(X,384,68,720);let Ve=new Kt(Q);Ve.colorSpace=qe;let Fe=new Re(new Nt(ie,ie/6),new at({map:Ve,transparent:!0,side:Ut}));return Fe.position.set(ee,Se,ve),w.add(Fe),Fe}function O(w,X,ee=0){let Se=P(w,X);Se.rotation.y=ee;for(let ve of[-1,1])A(Se,"#425d62",ve*.95,.4,0,.14,.8,.8),A(Se,"#425d62",ve*.95,.9,-.32,.12,1,.12);for(let ve=0;ve<4;ve++)A(Se,"#c68b57",0,.73,-.3+ve*.2,2.3,.12,.16);for(let ve=0;ve<3;ve++)A(Se,"#dfaa76",0,1+ve*.2,-.37,2.3,.14,.12);F(w,X,1.15)}function q(w,X){let ee=P(w,X);U(ee,c,"#486466",0,1.65,0,.07,3.3,.07),A(ee,"#486466",.23,3.3,0,.6,.09,.09),M(ee,"#ffe9ad",.48,3.17,0,.2,.23,.2),A(ee,"#497576",.48,3.43,0,.55,.1,.5)}function W(w,X,ee=1,Se=!1,ve=!0,ie=!1){if(Li(w,X,14)||Ka(w,X,12)||gs(w,X,5))return;T.push(ct(w,X)),C.push(ct(w,X));let ge=P(w,X);ge.scale.setScalar(ee),U(ge,c,"#86654d",0,1.6,0,.17,3.2,.23);for(let Ne=0;Ne<5;Ne++){let Ve=Ne*2.4,Fe=Ne===4?0:.85;M(ge,ie?["#bb734e","#c29a52","#aa5948"][Ne%3]:Se?["#f6bad0","#ffdae5","#efadc7"][Ne%3]:["#91bd7c","#6ba789","#b0ce87"][Ne%3],Math.cos(Ve)*Fe,3+(Ne===4?.9:R()*.4),Math.sin(Ve)*Fe,1.3,1.4,1.3)}let Q=S.length;return S.push({...ct(w,X),size:ee}),ge.traverse(Ne=>{Ne.isMesh&&(Ne.userData.sightTree=Q)}),ve&&F(w,X,.3*ee),ge}function Y(w,X,ee="#f5bc89"){C.push(ct(w,X));let Se=P(w,X);for(let ve=0;ve<9;ve++){let ie=ve*2.4,ge=.25+R()*.8;M(Se,"#73945d",Math.cos(ie)*ge,.18,Math.sin(ie)*ge,.35,.25,.3),M(Se,ve%3?ee:"#fff5c5",Math.cos(ie)*ge,.4,Math.sin(ie)*ge,.14,.12,.13)}}function ue(w){let X=P(w.x,w.y);X.rotation.y=w.rot?Math.PI/2:0;for(let ee=-2;ee<=2;ee++)A(X,"#fff5dd",ee*.7,.65,0,.13,1.3,.15);for(let ee=-2;ee<=2;ee++)M(X,"#fff5dd",ee*.7,1.3,0,.11,.12,.11);A(X,"#e9d8b4",0,.45,0,3.5,.12,.12),A(X,"#e9d8b4",0,1.05,0,3.5,.12,.12)}let N=ld.map((w,X)=>({...n.find(ee=>ee.type==="bldg"&&ee.stage===X),key:w.key,label:cd[X],index:X})).filter(w=>Number.isFinite(w.x)),L=n.filter(w=>["office","bldg","goal","gtx","tomb","house","tower","lake","fossils","memorial","fortress","temple","wetlands","vineyard","agcenter"].includes(w.type)),$=L.filter(w=>w.type!=="lake"&&w.x<1010).map(w=>{let X=w.y+(w.type==="shop"?-25:w.type==="arcade"?22:34),ee=w.x,Se=x.reduce((ve,ie)=>Math.hypot(ve.x-ee,ve.y-X)<Math.hypot(ie.x-ee,ie.y-X)?ve:ie);return{x:ee,y:X,end:Se}}),ae=document.createElement("canvas");ae.width=Ie.width*2,ae.height=Ie.height*2;let G=ae.getContext("2d");G.scale(2,2),ad(G,Ie.width,Ie.height),gd(G),fd(G);let oe=(w,X,ee=Ie.width/2,Se=X)=>{G.beginPath(),G.moveTo(ee,Se),G.lineTo(w,X)};G.lineCap="round",G.lineJoin="round";for(let w of $)G.strokeStyle="#c3b999",G.lineWidth=21,oe(w.x,w.y,w.end.x,w.end.y),G.stroke(),G.strokeStyle="#eadfc0",G.lineWidth=16,oe(w.x,w.y,w.end.x,w.end.y),G.stroke();G.strokeStyle="#c7cbb7",G.lineWidth=62,wr(G),G.stroke(),G.strokeStyle="#f6ead2",G.lineWidth=55,wr(G),G.stroke(),G.strokeStyle="#646e78",G.lineWidth=46,wr(G),G.stroke(),G.strokeStyle="#717b82",G.lineWidth=38,wr(G),G.stroke(),G.strokeStyle="#f5d479",G.lineWidth=2,G.setLineDash([16,14]),wr(G),G.stroke(),G.setLineDash([]);let K=[[[210,560],[270,395]],[[540,385],[650,500],[740,570]],[[540,385],[500,700],[650,725],[740,570]],[[1240,400],[1235,519],[1160,494]]];for(let w of K)G.beginPath(),w.forEach((X,ee)=>ee?G.lineTo(...X):G.moveTo(...X)),G.strokeStyle="#f3e5c5",G.lineWidth=16,G.stroke(),G.strokeStyle="#c7bc98",G.lineWidth=1,G.stroke();nd(G),G.fillStyle="#f7efd9";for(let w=334;w<=376;w+=6)G.fillRect(922,w,16,3);G.font='700 25px "Malgun Gothic",sans-serif',G.textAlign="center";for(let[w,X,ee]of xs)G.fillStyle="#ffffffcc",G.beginPath(),G.roundRect(X-43,ee-19,86,34,10),G.fill(),G.fillStyle="#3a6956",G.fillText(w,X,ee+6);G.font="700 18px sans-serif",G.fillStyle="#357685";for(let[w,X,ee]of[["\uC81C\uBD80\uB3C4",77,495],["\uAD81\uD3C9\uD56D",205,605],["\uC804\uACE1\uD56D",160,302],["\uD654\uC131\uD638",450,514]])G.fillText(w,X,ee);od(G);let J=new Kt(ae);J.colorSpace=qe,J.anisotropy=4;let te=new Re(new Nt(Ie.width*Ie.scale,Ie.height*Ie.scale),new nt({map:J,roughness:1}));te.rotation.x=-Math.PI/2,te.receiveShadow=!0,i.add(te);for(let w=545;w<590;w+=7){let X=P(205,w);A(X,"#d5b888",0,.09,0,4,.18,1.22)}function ce(w){let X=P(w.x,w.y),ee=w.index,Se=B(X);if(X.userData.entryKey=w.key,ee===0){let Ne=Yl(X,"cityhall",{box:A,orb:M,label:k});for(let Fe of Ne.blocks)I(w.x+Fe.x/Ie.scale,w.y+Fe.z/Ie.scale,Fe.w,Fe.d,Fe.h);let Ve=ct(w.x,w.y);_.push({key:w.key,label:w.label,index:ee,x:Ve.x+Ne.entrance.x,z:Ve.z+Ne.entrance.z,bx:Ve.x,bz:Ve.z,mapX:w.x,mapY:w.y,kind:"mission"}),Se();return}if(ee===2){X.name="hwaseong-sports-complex",U(X,c,"#b78a70",0,.12,0,6.3,.24,4.6);for(let[Fe,pt,Xt,oi]of[[4.8,.9,1.15,"#bfc9cc"],[4.8,.28,2.2,"#e6efec"]]){let an=new Re(new Wt(Fe,pt,8,48),E(oi));an.rotation.x=-Math.PI/2,an.scale.set(1.25,.87,1),an.position.y=Xt,X.add(an)}A(X,"#4f985f",0,.28,0,7.5,.1,4.3);for(let Fe of[-3.6,3.6])A(X,"#f6f4df",Fe,.35,0,.04,.04,4),A(X,"#eef3ea",Fe,1.05,0,.08,1.4,1.7);for(let Fe of[-2,2])A(X,"#f6f4df",0,.35,Fe,7.2,.04,.04);A(X,"#f6f4df",0,.35,0,.04,.04,4);let Ne=new Re(new Wt(.75,.025,4,32),E("#f6f4df"));Ne.rotation.x=-Math.PI/2,Ne.position.y=.35,X.add(Ne);for(let Fe of[-5.6,5.6])for(let pt of[-3.5,3.5])U(X,c,"#718188",Fe,3.2,pt,.075,6.4,.075),A(X,"#fff5cb",Fe,6.35,pt,1.3,.5,.18);A(X,"#41636b",0,1.4,4.4,5.2,2.8,.6),k(X,"\uD654\uC131\uC885\uD569\uACBD\uAE30\uD0C0\uC6B4",0,2.25,4.8,9,"#345e77"),I(w.x,w.y,13,10,6.6);let Ve=ct(w.x,w.y);_.push({key:w.key,label:w.label,index:ee,x:Ve.x,z:Ve.z+7,bx:Ve.x,bz:Ve.z,mapX:w.x,mapY:w.y,kind:"mission"}),Se();return}let{w:ve,d:ie,h:ge}=t.civic(X,ee);k(X,w.label,0,Math.min(ge-1,4.8),ie/2+.22,ee===8||ee===10?6.4:8.2,"#3e666c"),I(w.x,w.y,ve,ie,ge);let Q=ct(w.x,w.y);_.push({key:w.key,label:w.label,index:ee,x:Q.x,z:Q.z+ie/2+2.3,bx:Q.x,bz:Q.z,mapX:w.x,mapY:w.y,kind:"mission"}),q(w.x-ve/Ie.scale/2-7,w.y+20),Y(w.x+ve/Ie.scale/2+9,w.y+20,ee%2?"#d6acb2":"#d8c7a1"),Se()}N.forEach(ce);let le={temple:"\uC815\uC870\uC758 \uD6A8\uC2EC\uACFC \uC0AC\uB3C4\uC138\uC790 \uCD94\uBAA8\uC758 \uC5ED\uC0AC\uB97C \uC9C0\uB2CC \uC6A9\uC8FC\uC0AC\uB97C \uD14C\uB9C8\uB85C \uD55C \uC804\uD1B5 \uAC74\uCD95\uC785\uB2C8\uB2E4. \uAE30\uC640 \uCC98\uB9C8\xB7\uB2E8\uCCAD\xB7\uCC3D\uD638\uB97C \uD45C\uD604\uD55C \uAC8C\uC784 \uBAA8\uD615\uC73C\uB85C, \uC2E4\uC81C \uAC74\uCD95\uC758 \uC815\uBC00 \uBCF5\uC6D0\uC740 \uC544\uB2D9\uB2C8\uB2E4.",fortress:"\uC11C\uC2E0\uBA74 \uAD6C\uBD09\uC0B0\uC758 \uD654\uC131 \uB2F9\uC131\uC744 \uD14C\uB9C8\uB85C \uD55C \uC0B0\uC131\uC785\uB2C8\uB2E4. \uD074\uB9AD\uD558\uBA74 \uB2F9\uD56D\uC131\uACFC\uC758 \uAD00\uACC4\uC640 \uC5ED\uC0AC \uC548\uB0B4\uB97C \uBCFC \uC218 \uC788\uC5B4\uC694. \uAC8C\uC784 \uBC30\uCE58\uB294 \uC2E4\uC81C \uC704\uCE58\xB7\uCD95\uCC99\uACFC \uB2E4\uB985\uB2C8\uB2E4.",fossils:"\uC1A1\uC0B0\uC758 \uACF5\uB8E1\uC54C \uD654\uC11D\uACFC \uC9C0\uC9C8 \uD0D0\uBC29\uC744 \uD14C\uB9C8\uB85C \uD55C \uC7A5\uC18C\uC608\uC694. \uB3C4\uC2DC \uC6B4\uC601\uC5D0\uC11C \uD0D0\uBC29\uB85C\uC640 \uD654\uC11D \uBCF4\uD638\uC2DC\uC124\uC744 \uAD00\uB9AC\uD560 \uC218 \uC788\uC5B4\uC694.",memorial:"\uB3C5\uB9BD\uC6B4\uB3D9\uC758 \uC5ED\uC0AC\uC640 \uD76C\uC0DD\uC790\uB97C \uAE30\uC5B5\uD558\uB294 \uC81C\uC554\uB9AC \uC21C\uAD6D \uC720\uC801\uC774\uC5D0\uC694. \uBCF4\uC874\xB7\uAD00\uB78C \uD658\uACBD\uACFC \uC5ED\uC0AC \uD574\uC124\uC744 \uC6B4\uC601\uD560 \uC218 \uC788\uC5B4\uC694.",goal:"\uB3D9\uCABD \uB3D9\uD0C4\uC5D0 \uC790\uB9AC\uD55C \uAFC8\uC758 \uC544\uD30C\uD2B8\uC608\uC694.",gtx:"\uB3D9\uD0C4\uC5ED\uC740 SRT\uC640 GTX-A\uB97C \uC774\uC6A9\uD558\uB294 \uC9C0\uD558\uC5ED\uC785\uB2C8\uB2E4. \uAC8C\uC784\uC5D0\uC11C\uB294 \uCD9C\uC785\uAD6C\uC640 \uD658\uC2B9\uAD11\uC7A5\uC73C\uB85C \uD45C\uD604\uD588\uC5B4\uC694.",tomb:"\uC735\uB989\uACFC \uAC74\uB989\uC758 \uBD09\uBD84, \uC804\uD1B5 \uAC74\uCD95, \uC232\uAE38\uC744 \uD14C\uB9C8\uB85C \uB9CC\uB4E0 \uC5ED\uC0AC \uC0B0\uCC45 \uACF5\uAC04\uC774\uC5D0\uC694.",tower:"\uC11C\uCABD \uC804\uACE1\uD56D\xB7\uAD81\uD3C9\uD56D\uC744 \uD14C\uB9C8\uB85C \uB9CC\uB4E0 \uD574\uC548 \uC804\uB9DD\uB300\uC608\uC694."},D=0;for(let w of n){let X=P(w.x,w.y),ee=ct(w.x,w.y),Se=B(X),ve=["office","fortress","fossils","memorial","goal","gtx","temple","tomb","tower","house","agcenter"].includes(w.type);if(vs[w.type])dd(w,X,{architecture:t,box:A,orb:M,block:I,label:k}),g.push({key:w.type+"-place",label:vs[w.type].name,kind:"landmark",x:ee.x,z:ee.z+8,mapX:w.x,mapY:w.y,description:vs[w.type].description});else if(w.type==="office"){if(X.name=w.id,X.userData.entryKey=w.id,w.id==="ai-center"){let ie=Yl(X,"ai-center",{box:A,orb:M,label:k});for(let ge of ie.blocks)I(w.x+ge.x/Ie.scale,w.y+ge.z/Ie.scale,ge.w,ge.d,ge.h);_.push({key:w.id,label:w.name,kind:"office",x:ee.x+ie.entrance.x,z:ee.z+ie.entrance.z,bx:ee.x,bz:ee.z,mapX:w.x,mapY:w.y}),Se();continue}t.building(X,{w:7.6,d:5.6,h:w.id==="ai-center"?6.8:5,style:"glass"}),t.canopy(X,4.2,2,3.4,2.8),t.storefront(X,3.5,2.88),I(w.x,w.y,7.6,5.6,7),k(X,w.name,0,7.8,0,8),_.push({key:w.id,label:w.name,kind:"office",x:ee.x,z:ee.z+4.5,bx:ee.x,bz:ee.z,mapX:w.x,mapY:w.y})}else if(w.type==="fortress"){X.name="dangseong-fortress",M(X,"#78926c",0,0,0,5,.7,3.5);for(let ie=0;ie<24;ie++){if(ie===5||ie===6)continue;let ge=ie*Math.PI/12,Q=Math.cos(ge)*4.6,Ne=Math.sin(ge)*3,Ve=A(X,ie%2?"#a19b88":"#8c8d80",Q,.75,Ne,1.1,.8,.55);Ve.rotation.y=-ge+Math.PI/2}k(X,"\uD654\uC131 \uB2F9\uC131(\uB2F9\uD56D\uC131)",0,2.8,3.7,11,"#666e55"),I(w.x,w.y,10,7,2)}else if(w.type==="fossils"){X.name="fossil-visitor-centre",A(X,"#d0b28e",0,.1,0,10,.2,7),A(X,"#dcd5c2",0,1.4,-1.5,7,2.8,3),A(X,"#80917c",0,2.9,-1.5,7.5,.3,3.6);for(let[ie,ge]of[[-2,1.4],[0,1.9],[2,1.4]])M(X,"#ccb999",ie,.7,ge,.6,.85,.5);for(let ie=0;ie<8;ie++)A(X,"#b59b79",-4+ie*1.1,.22,3.4,1,.15,1.1);k(X,"\uACF5\uB8E1\uC54C\uD654\uC11D\uC0B0\uC9C0",0,2.4,2.8,10,"#756243"),I(w.x,w.y,10,7,3.5)}else if(w.type==="memorial"){X.name="jeamri-memorial",A(X,"#d2d5c9",0,.1,0,9,.2,7),A(X,"#7e8b8a",0,2,0,1.1,4,.8),A(X,"#b5bcb4",0,4.1,0,1.6,.2,1.1);for(let ie of[-3,3])M(X,"#71906b",ie,.6,0,1,.65,1),A(X,"#bba98a",ie,.4,2,1.5,.2,.65);k(X,"\uC81C\uC554\uB9AC \uC21C\uAD6D \uC720\uC801",0,2.8,3.6,10,"#55695e"),I(w.x,w.y,9,7,4.5)}else if(w.type==="goal"){X.name="dongtan-apartment-courtyard";for(let[ie,ge,Q]of[[-4.5,24,"#6d818a"],[4.5,29,"#4d7185"]])t.apartment(X,{x:ie,h:ge,w:5.2,d:6,accent:Q}),I(w.x+ie/Ie.scale,w.y,5.2,6,ge+1);t.box(X,"#ccc9ba",0,.07,0,2.8,.14,12),t.canopy(X,2.6,1.7,5,2.7),k(X,"\uB3D9\uD0C4 \uC2E0\uB3C4\uC2DC \uC544\uD30C\uD2B8",0,3.2,5.9,8,"#4b6570")}else if(w.type==="gtx"){X.name="dongtan-station-entrance",t.box(X,"#c4cbd0",0,.1,0,16,.2,10),t.building(X,{w:10.5,d:6.5,h:3,style:"glass"}),t.storefront(X,6,3.3),t.canopy(X,13,8,0,3.5);for(let ie of[-4.8,4.8])t.box(X,"#78929a",ie,1.6,3.7,.17,3.2,.17);k(X,"\uB3D9\uD0C4\uC5ED \xB7 SRT / GTX-A",0,3.15,4.1,11,"#365d81"),k(X,"\uC9C0\uD558\uC5ED \uCD9C\uC785\uAD6C",0,1.9,3.5,5,"#456e7d"),I(w.x,w.y,10.5,6.5,4)}else if(w.type==="temple"){X.name="yongjusa-temple";let ie=t.temple(X);I(w.x,w.y,ie.w,ie.d,ie.h),k(X,"\uC6A9\uC8FC\uC0AC",0,3.7,3.4,3.2,"#465d50")}else if(w.type==="tomb"){M(X,"#7baf62",0,.5,-2,5,2.8,4),M(X,"#8bb76e",5,.4,-4,3.8,2.2,3.2);for(let ie of[-1,1])A(X,"#a45342",ie*3.4,2.3,4,.3,4.6,.3),A(X,"#874539",ie*3.4,.2,4,.65,.4,.65);A(X,"#a7503f",0,4.3,4,7.5,.35,.4),A(X,"#555b62",0,4.6,4,8,.35,1.3),k(X,"\uC735\uAC74\uB989",0,3.7,4.25,3.5,"#854a3c");for(let ie of[-1.5,1.5])A(X,"#995842",ie,1,0,.18,2,.18);t.tiledRoof(X,5.8,3.4,2.1,.9),I(w.x,w.y-12,11,8,3);for(let ie of[-1,1])U(X,c,"#d7d3bd",ie*2.7,.6,2,.4,1.2,.4)}else if(w.type==="tower"){for(let ie of[-1,1])for(let ge of[-1.3,1.3])A(X,"#9f805c",ie*1.3,3,ge,.18,6,.18);A(X,"#d8bb87",0,5.7,0,3.4,.35,3.4),U(X,o,"#567b79",0,7,0,3,2,3);for(let ie of[-1.6,1.6])A(X,"#b29467",0,6.25,ie,3.2,.12,.12);I(w.x,w.y,3.5,3.5,8)}else if(w.type==="lake"){let ie=Math.max(25,Math.min(90,Number(w.r)||52))*Ie.scale;U(X,c,"#d0d5b4",0,.04,0,ie+.55,.14,ie*.8+.55);let ge=new Sn(ie,64);ge.rotateX(-Math.PI/2),ge.scale(1,1,.8);let Q=new Re(ge,new nt({color:"#69bdc8",roughness:.25,metalness:.2}));Q.position.set(ee.x,.15,ee.z),r.add(Q),f.push({mesh:Q,base:new Float32Array(ge.attributes.position.array)}),d.push({x:ee.x,z:ee.z,rx:ie,rz:ie*.8,kind:"lake"});for(let Ne=0;Ne<(w.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?0:8);Ne++){let Ve=Ne*2.4;M(X,"#aaa98b",Math.cos(Ve)*(ie+.6),.25,Math.sin(Ve)*(ie*.8+.6),.4,.4,.45)}for(let Ne=0;Ne<(w.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?0:7);Ne++){let Ve=Ne*2.4;U(X,c,"#82ae75",Math.cos(Ve)*ie*.65,.22,Math.sin(Ve)*ie*.5,.35,.025,.29),M(X,"#f1b4c5",Math.cos(Ve)*ie*.65,.3,Math.sin(Ve)*ie*.5,.12,.09,.12)}if(w.name!=="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"&&O(w.x-(ie+3)/Ie.scale,w.y,-Math.PI/2),k(X,w.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?"\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0 \xB7 \uB8E8\uB098\uC1FC":w.name||"\uD654\uC131\uC758 \uD638\uC218",0,2,ie*.8+.7,9,"#2e7485"),w.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"){let Ne=new Bn;Ne.absellipse(0,0,ie+2.1,ie*.8+2.1,0,Math.PI*2,!1,0);let Ve=new wi;Ve.absellipse(0,0,ie+.65,ie*.8+.65,0,Math.PI*2,!0,0),Ne.holes.push(Ve);let Fe=new Re(new us(Ne,96),E("#c6b79c"));Fe.rotation.x=-Math.PI/2,Fe.position.y=.18,X.add(Fe);for(let pt=0;pt<36;pt++){let Xt=pt*Math.PI/18;t.box(X,"#e0d3b9",Math.cos(Xt)*(ie+1.35),.2,Math.sin(Xt)*(ie*.8+1.35),.1,.025,.75).rotation.y=-Xt}for(let[pt,Xt]of[[1094,492],[1155,492],[1094,578],[1155,578]])q(pt,Xt)}g.push({key:"lake-"+g.length,label:w.name||"\uD638\uC218",kind:"landmark",x:ee.x,z:ee.z+ie+1.6,mapX:w.x,mapY:w.y,description:w.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?"\uD638\uC218\uC640 \uC218\uBCC0 \uC0B0\uCC45\uB85C, \uBD84\uC218\uB97C \uD14C\uB9C8\uB85C \uD45C\uD604\uD55C \uB3D9\uD0C4\uC758 \uACF5\uC6D0\uC774\uC5D0\uC694.":"\uD654\uC131 \uC11C\uBD80\uC758 \uB113\uC740 \uD638\uC218\uC640 \uC2B5\uC9C0 \uACBD\uAD00\uC744 \uD14C\uB9C8\uB85C \uD45C\uD604\uD588\uC5B4\uC694."})}else if(w.type==="tree")W(w.x,w.y,Math.max(.6,Math.min(1.6,w.s||1)),w.y>450&&w.y<700&&w.x<480);else if(w.type==="bench")O(w.x,w.y);else if(w.type==="lamp")q(w.x,w.y);else if(w.type==="flower")Y(w.x,w.y,/^#[0-9a-f]{6}$/i.test(w.col)?w.col:"#f3b1be");else if(w.type==="fence")ue(w);else if(w.type==="bridge"){for(let ie=0;ie<15;ie++)A(X,"#bf9a68",-3+ie*.43,.3,0,.4,.5,2.7);for(let ie of[-1.35,1.35]){A(X,"#9c7a52",0,1.1,ie,6.5,.12,.12);for(let ge=0;ge<6;ge++)A(X,"#9c7a52",-3+ge*1.2,.8,ie,.12,1.5,.12)}}else if(w.type==="boat2"){let ie=new Ge;ie.position.copy(X.position),r.add(ie),U(ie,o,"#c88458",0,.27,0,1.3,.7,2.3),A(ie,"#f5e8cf",0,.7,0,1.3,.4,2.5),U(ie,c,"#947c59",0,1.8,0,.045,2.8,.045);let ge=new Re(new Nt(1.3,1.8),new nt({color:"#fff4d0",side:Ut}));ge.position.set(.6,2,0),ie.add(ge),y.push(ie)}else if(w.type==="car"){A(X,"#e4b854",0,.65,0,1.7,.7,3),A(X,"#9fc7c9",0,1.2,-.1,1.4,.65,1.5);for(let ie of[-.85,.85])for(let ge of[-.95,.95])M(X,"#425263",ie,.35,ge,.22,.3,.3);F(w.x,w.y,1.6)}else if(w.type==="signpost")A(X,"#927957",0,1,0,.12,2,.12),k(X,String(w.label||"\uC0B0\uCC45\uAE38").slice(0,24),0,1.9,.1,3.4,"#547b68");else if(w.type==="house")A(X,"#efe0c1",0,2,0,5,4,4),U(X,o,"#d8977e",0,5,0,4.1,2.5,3.4),A(X,"#6c9ca5",-1.2,2,2.05,1,1.3,.1),A(X,"#92765b",.8,1.1,2.05,1,2.2,.1),I(w.x,w.y,5.5,4.5,6);else if(w.type==="worker"&&w.kind==="farm")for(let ie=0;ie<5;ie++){A(X,"#947351",0,.06,-2+ie*.8,4,.12,.45);for(let ge=0;ge<6;ge++)M(X,"#90b867",-1.7+ge*.65,.27,-2+ie*.8,.23,.22,.23)}if(["goal","gtx","tomb","tower","fossils","memorial","fortress","temple"].includes(w.type)){let ie={temple:"\uC6A9\uC8FC\uC0AC",fortress:"\uD654\uC131 \uB2F9\uC131(\uB2F9\uD56D\uC131)",fossils:"\uACE0\uC815\uB9AC \uACF5\uB8E1\uC54C\uD654\uC11D\uC0B0\uC9C0",memorial:"\uC81C\uC554\uB9AC 3\xB71\uC6B4\uB3D9 \uC21C\uAD6D \uC720\uC801",goal:"\uB3D9\uD0C4 \uC2E0\uB3C4\uC2DC \uC544\uD30C\uD2B8",gtx:"\uB3D9\uD0C4\uC5ED \xB7 SRT / GTX-A",tomb:"\uC735\uAC74\uB989",tower:w.name||"\uD574\uC548 \uC804\uB9DD\uB300 "+(w.type==="tower"?++D:"")};X.userData.entryKey=w.type+"-"+g.length,g.push({key:w.type+"-"+g.length,label:ie[w.type],kind:"landmark",x:ee.x,z:ee.z+(w.type==="tower"?3.5:6.5),mapX:w.x,mapY:w.y,description:le[w.type]})}ve&&Se()}let he=md({town:i,group:P,box:A,label:k,landmarks:g});function ne(w,X,ee=0){return!!(gs(w,X,8)||Ka(w,X,22)||!Hn(w,X)||Pi(w,X)<42||Li(w,X,20+ee)||L.some(Se=>Math.hypot(w-Se.x,X-Se.y)<(Se.type==="lake"?(Se.r||52)+25:60)+ee)||x.some(Se=>Math.hypot(w-Se.x,X-Se.y)<40+ee))}for(let w=0;w<175;w++){let X=230+R()*1060,ee=140+R()*650;ne(X,ee)||W(X,ee,.7+R()*.65,w%9===0)}for(let w=0;w<180;w++){let X=230+R()*1060,ee=140+R()*650;ne(X,ee,-12)||Y(X,ee,["#efb7c9","#faf2b6","#bbd2ef"][w%3])}for(let w=10;w<x.length;w+=25){let X=x[w];Hn(X.x,X.y+32)&&q(X.x,X.y+32)}for(let[w,X,ee]of xs){let Se=P(X,ee);k(Se,w,0,2.8,0,10,"#356c5e")}for(let[w,X,ee]of[["\uC81C\uBD80\uB3C4",77,485],["\uAD81\uD3C9\uD56D",205,615],["\uC804\uACE1\uD56D",150,300]]){let Se=P(X,ee);k(Se,w,0,3,0,8,"#3c7f91")}let se=Sd({scene:r,town:i,architecture:t,group:P,block:I,label:k,lamp:q,tree:W,beginStructure:B}),de=yd({scene:r,town:i,groundCanvas:ae,tree:W,flowers:Y,obstacles:d,doors:_,landmarks:g}),Me=ct(1e3,390);i.updateMatrixWorld(!0);let _e=h.map(w=>{let X=w.parent.localToWorld(new z(w.x,w.y,w.z)),ee=new At().setFromObject(w.parent);return{text:w.text,region:w.region,x:X.x,z:X.z,y:Math.max(X.y,ee.isEmpty()?X.y:ee.max.y+.65)}}),Te=ct(895,285),Ee=_s;p.push({x:Te.x,z:Te.z+4*Ee,w:4.1*Ee,d:.7*Ee,minY:4.05*Ee,h:4.95*Ee});for(let w of[-1,1])p.push({x:Te.x+w*3.4*Ee,z:Te.z+4*Ee,w:.25*Ee,d:.25*Ee,minY:0,h:4.8*Ee});i.traverse(w=>{if(!w.isMesh)return;let X=w;for(;X&&!X.userData.entryKey;)X=X.parent;X&&(w.userData.entryKey=X.userData.entryKey)});let Ae=xd(S);i.updateMatrixWorld(!0);let Ce=new Map;i.traverse(w=>{if(!w.isMesh||w.material.map||w.parent?.name==="osan-water-flow")return;let X=w.geometry.uuid+w.material.uuid+(w.userData.sightTree!==void 0?":tree":"");Ce.has(X)||Ce.set(X,[]),Ce.get(X).push(w)});for(let w of Ce.values()){let X=new gr(w[0].geometry,w[0].material,w.length);X.userData.entryKeys=w.map(ee=>ee.userData.entryKey||null),w.forEach((ee,Se)=>{X.setMatrixAt(Se,ee.matrixWorld),ee.removeFromParent()}),w[0].userData.sightTree!==void 0&&Ae.bind(X,w),X.castShadow=!0,X.receiveShadow=!0,r.add(X)}function ze(w,X){let ee=Tn(w,X);return ee.x<12||ee.x>Ie.width-12||ee.y<12||ee.y>Ie.height-12||!Hn(ee.x,ee.y)||Ql(ee.x,ee.y)?!1:!d.some(Se=>ys(w,X,Se))}function tt(w){if(ze(w.x,w.z))return w;for(let X=1;X<=14;X+=.75)for(let ee=0;ee<Math.PI*2;ee+=Math.PI/12){let Se={x:w.x+Math.cos(ee)*X,z:w.z+Math.sin(ee)*X};if(ze(Se.x,Se.z))return Se}return Me}for(let w of[..._,...g]){let X=tt(w);w.x=X.x,w.z=X.z}function Pe(w,X){if(he.animate(w,X),se.animate(w,X),!X){for(let ee of f){let Se=ee.mesh.geometry.attributes.position;for(let ve=0;ve<Se.count;ve++){let ie=ee.base[ve*3],ge=ee.base[ve*3+2];Se.array[ve*3+1]=ee.base[ve*3+1]+Math.sin(ie*.6+ge*.25+w*1.25)*(ee.ocean?.035:.018)}Se.needsUpdate=!0}y.forEach((ee,Se)=>{ee.position.y=.15+Math.sin(w*1.2+Se)*.07,ee.rotation.z=Math.sin(w+Se)*.035}),m.forEach((ee,Se)=>{ee.position.x+=Math.sin(w*.02+Se)*8e-4})}}function We(w,X){let ee=Tn(w,X);return Sr(ee.x,ee.y,Tr)?"\uC81C\uBD80\uB3C4 \xB7 \uC11C\uD574 \uBC14\uB2F7\uAE38":ee.x<270?ee.y>480?"\uAD81\uD3C9\uD56D \xB7 \uC11C\uD574\uC548":"\uC804\uACE1\uD56D \xB7 \uC11C\uD574\uC548":xs.reduce((ve,ie)=>Math.hypot(ve[1]-ee.x,ve[2]-ee.y)<Math.hypot(ie[1]-ee.x,ie[2]-ee.y)?ve:ie)[0]+" \xB7 \uD654\uC131 \uD0D0\uD5D8\uAE38"}return{naturalContext:de,sceneLabels:_e,setNight:w=>{t.setNight(w),se.setNight(w)},dock:ct(Jl.x,Jl.y),bounds:{minX:(12-Ie.width/2)*Ie.scale,maxX:(Ie.width/2-12)*Ie.scale,minZ:(12-Ie.height/2)*Ie.scale,maxZ:(Ie.height/2-12)*Ie.scale},isWater:(w,X)=>{let ee=Tn(w,X);return ee.x<280&&!Hn(ee.x,ee.y)||Ql(ee.x,ee.y)},visibility:Ae,layout:n,treasurePlants:C,tacticalTrees:T,doors:_,landmarks:g,obstacles:d,cameraBlocks:p,start:tt(Me),allowed:ze,safeSpawn:tt,animate:Pe,region:We,groundCanvas:ae}}function ec(r,e){if(e===Bu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===ms||e===Wa){let t=r.getIndex();if(t===null){let a=[],l=r.getAttribute("position");if(l!==void 0){for(let c=0;c<l.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===ms)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Ja=class extends Gn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new oc(t)}),this.register(function(t){return new gc(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new xc(t)}),this.register(function(t){return new cc(t)}),this.register(function(t){return new hc(t)}),this.register(function(t){return new uc(t)}),this.register(function(t){return new dc(t)}),this.register(function(t){return new ac(t)}),this.register(function(t){return new pc(t)}),this.register(function(t){return new lc(t)}),this.register(function(t){return new mc(t)}),this.register(function(t){return new fc(t)}),this.register(function(t){return new rc(t)}),this.register(function(t){return new _c(t)}),this.register(function(t){return new vc(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let o=ri.extractUrlBase(e);a=ri.resolveURL(o,this.path)}else a=ri.extractUrlBase(e);this.manager.itemStart(e);let l=function(o){i?i(o):console.error(o),s.manager.itemError(e),s.manager.itemEnd(e)},c=new ds(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(o){try{s.parse(o,a,function(h){t(h),s.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},l={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cd){try{a[Ye.KHR_BINARY_GLTF]=new Mc(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new Rc(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](o);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:a[u]=new sc;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[u]=new bc(s,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[u]=new Sc;break;case Ye.KHR_MESH_QUANTIZATION:a[u]=new Tc;break;default:d.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}o.setExtensions(a),o.setPlugins(l),o.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Em(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rc=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],o,h=new Oe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],xt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":o=new Ci(h),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new ka(h),o.distance=u;break;case"spot":o=new Fa(h),o.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,o.angle=c.spot.outerConeAngle,o.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return o.position.set(0,0,0),o.decay=2,ai(o,c),c.intensity!==void 0&&(o.intensity=c.intensity),o.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(o),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(c){return n._getNodeRef(t.cache,l,c)})}},sc=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return at}extendParams(e,t,n){let i=[];e.color=new Oe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],xt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,qe))}return Promise.all(i)}},ac=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},oc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let l=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(l,l)}return Promise.all(s)}},lc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},cc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let l=a.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],xt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,qe)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},hc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},uc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let l=a.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(l[0],l[1],l[2],xt),Promise.all(s)}},dc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},pc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let l=a.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(l[0],l[1],l[2],xt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,qe)),Promise.all(s)}},fc=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},mc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},gc=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},yc=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=i.images[a.source],c=n.textureLoader;if(l.uri){let o=n.options.manager.getHandler(l.uri);o!==null&&(c=o)}return this.detectSupport().then(function(o){if(o)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xc=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],l=i.images[a.source],c=n.textureLoader;if(l.uri){let o=n.options.manager.getHandler(l.uri);o!==null&&(c=o)}return this.detectSupport().then(function(o){if(o)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},_c=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){let c=i.byteOffset||0,o=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(l,c,o);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},vc=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let o of i.primitives)if(o.mode!==rn.TRIANGLES&&o.mode!==rn.TRIANGLE_STRIP&&o.mode!==rn.TRIANGLE_FAN&&o.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],c={};for(let o in a)l.push(this.parser.getDependency("accessor",a[o]).then(h=>(c[o]=h,c[o])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(o=>{let h=o.pop(),u=h.isGroup?h.children:[h],d=o[0].count,p=[];for(let f of u){let y=new Be,m=new z,_=new Yt,g=new z(1,1,1),x=new gr(f.geometry,f.material,d);for(let T=0;T<d;T++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&_.fromBufferAttribute(c.ROTATION,T),c.SCALE&&g.fromBufferAttribute(c.SCALE,T),x.setMatrixAt(T,y.compose(m,_,g));for(let T in c)if(T==="_COLOR_0"){let C=c[T];x.instanceColor=new zn(C.array,C.itemSize,C.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&f.geometry.setAttribute(T,c[T]);ut.prototype.copy.call(x,f),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Cd="glTF",Ms=12,wd={JSON:1313821514,BIN:5130562},Mc=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ms),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ms,s=new DataView(e,Ms),a=0;for(;a<i;){let l=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===wd.JSON){let o=new Uint8Array(e,Ms+a,l);this.content=n.decode(o)}else if(c===wd.BIN){let o=Ms+a;this.body=e.slice(o,o+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},c={},o={};for(let h in a){let u=Ac[h]||h.toLowerCase();l[u]=a[h]}for(let h in e.attributes){let u=Ac[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Ar[d.componentType];o[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let y=p.attributes[f],m=c[f];m!==void 0&&(y.normalized=m)}u(p)},l,o,xt,d)})})}},Sc=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Tc=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},$a=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=l*2,o=l*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,f=e*o,y=f-o,m=-2*p+3*d,_=p-d,g=1-m,x=_-d+u;for(let T=0;T!==l;T++){let C=a[y+T+l],S=a[y+T+c]*h,b=a[f+T+l],R=a[f+T]*h;s[T]=g*C+x*S+m*b+_*R}return s}},Rm=new Yt,wc=class extends $a{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Rm.fromArray(s).normalize().toArray(s),s}},rn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ad={9728:Tt,9729:Pt,9984:ca,9985:Hl,9986:Hr,9987:Dn},Ed={33071:fn,33648:Yr,10497:bi},tc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ac={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},si={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cm={CUBICSPLINE:void 0,LINEAR:Si,STEP:lr},nc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lm(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bn})),r.DefaultMaterial}function Di(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ai(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Pm(r,e,t){let n=!1,i=!1,s=!1;for(let o=0,h=e.length;o<h;o++){let u=e[o];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],l=[],c=[];for(let o=0,h=e.length;o<h;o++){let u=e[o];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;l.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(c)]).then(function(o){let h=o[0],u=o[1],d=o[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Im(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Nm(r){let e,t=r.extensions&&r.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ic(t.attributes):e=r.indices+":"+ic(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ic(r.targets[n]);return e}function ic(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Ec(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dm(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Um=new Be,Rc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Em,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&s<98?this.textureLoader=new Ba(this.options.manager):this.textureLoader=new Ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ds(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Di(s,l,i),ai(l,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(l)})).then(function(){e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let l=0,c=a.length;l<c;l++)e[a[l]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,l)=>{let c=this.associations.get(a);c!=null&&this.associations.set(l,c);for(let[o,h]of a.children.entries())s(h,l.children[o])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(ri.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=tc[i.type],l=Ar[i.componentType],c=i.normalized===!0,o=new l(i.count*a);return Promise.resolve(new yt(o,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let l=a[0],c=tc[i.type],o=Ar[i.componentType],h=o.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,y,m;if(p&&p!==u){let _=Math.floor(d/p),g="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,x=t.cache.get(g);x||(y=new o(l,_*p,i.count*p/h),x=new Qr(y,p/h),t.cache.add(g,x)),m=new es(x,c,d%p/h,f)}else l===null?y=new o(i.count*c):y=new o(l,d,i.count*c),m=new yt(y,c,f);if(i.sparse!==void 0){let _=tc.SCALAR,g=Ar[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,C=new g(a[1],x,i.sparse.count*_),S=new o(a[2],T,i.sparse.count*c);l!==null&&(m=new yt(m.array.slice(),m.itemSize,m.normalized));for(let b=0,R=C.length;b<R;b++){let E=C[b];if(m.setX(E,S[b*c]),c>=2&&m.setY(E,S[b*c+1]),c>=3&&m.setZ(E,S[b*c+2]),c>=4&&m.setW(E,S[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],l=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(l=c)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],l=s.images[t],c=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let o=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Ad[d.magFilter]||Pt,h.minFilter=Ad[d.minFilter]||Dn,h.wrapS=Ed[d.wrapS]||bi,h.wrapT=Ed[d.wrapT]||bi,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=o,o}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],l=self.URL||self.webkitURL,c=a.uri||"",o=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){o=!0;let d=new Blob([u],{type:a.mimeType});return c=l.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(y){let m=new wt(y);m.needsUpdate=!0,d(m)}),t.load(ri.resolveURL(u,s.path),f,void 0,p)})}).then(function(u){return o===!0&&l.revokeObjectURL(c),u.userData.mimeType=a.mimeType||Dm(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let c=s.associations.get(a);a=s.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,c=this.cache.get(l);c||(c=new rs,Zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(l,c)),n=c}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,c=this.cache.get(l);c||(c=new is,Zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(l,c)),n=c}if(i||s||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let c=this.cache.get(l);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(l,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return nt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,l={},c=s.extensions||{},o=[];if(c[Ye.KHR_MATERIALS_UNLIT]){let u=i[Ye.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),o.push(u.extendParams(l,s,t))}else{let u=s.pbrMetallicRoughness||{};if(l.color=new Oe(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],xt),l.opacity=d[3]}u.baseColorTexture!==void 0&&o.push(t.assignTexture(l,"map",u.baseColorTexture,qe)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(o.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),o.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),o.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=Ut);let h=s.alphaMode||nc.OPAQUE;if(h===nc.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===nc.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==at&&(o.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new pe(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;l.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==at&&(o.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==at){let u=s.emissiveFactor;l.emissive=new Oe().setRGB(u[0],u[1],u[2],xt)}return s.emissiveTexture!==void 0&&a!==at&&o.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,qe)),Promise.all(o).then(function(){let u=new a(l);return s.name&&(u.name=s.name),ai(u,s),t.associations.set(u,{materials:e}),s.extensions&&Di(i,u,s),u})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(l){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(c){return Rd(c,l,t)})}let a=[];for(let l=0,c=e.length;l<c;l++){let o=e[l],h=Nm(o),u=i[h];if(u)a.push(u.promise);else{let d;o.extensions&&o.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=s(o):d=Rd(new Je,o,t),i[h]={primitive:o,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,l=[];for(let c=0,o=a.length;c<o;c++){let h=a[c].material===void 0?Lm(this.cache):this.getDependency("material",a[c].material);l.push(h)}return l.push(t.loadGeometries(a)),Promise.all(l).then(function(c){let o=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let y=h[p],m=a[p],_,g=o[p];if(m.mode===rn.TRIANGLES||m.mode===rn.TRIANGLE_STRIP||m.mode===rn.TRIANGLE_FAN||m.mode===void 0)_=s.isSkinnedMesh===!0?new wa(y,g):new Re(y,g),_.isSkinnedMesh===!0&&_.normalizeSkinWeights(),m.mode===rn.TRIANGLE_STRIP?_.geometry=ec(_.geometry,Wa):m.mode===rn.TRIANGLE_FAN&&(_.geometry=ec(_.geometry,ms));else if(m.mode===rn.LINES)_=new Ea(y,g);else if(m.mode===rn.LINE_STRIP)_=new yr(y,g);else if(m.mode===rn.LINE_LOOP)_=new Ra(y,g);else if(m.mode===rn.POINTS)_=new Ca(y,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&Im(_,s),_.name=t.createUniqueName(s.name||"mesh_"+e),ai(_,s),m.extensions&&Di(i,_,m),t.assignFinalMaterial(_),u.push(_)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Di(i,u[0],s),u[0];let d=new Ge;s.extensions&&Di(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mt(Mr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new pr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,l=[],c=[];for(let o=0,h=a.length;o<h;o++){let u=a[o];if(u){l.push(u);let d=new Be;s!==null&&d.fromArray(s.array,o*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[o])}return new Aa(l,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],l=[],c=[],o=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],f=i.samplers[p.sampler],y=p.target,m=y.node,_=i.parameters!==void 0?i.parameters[f.input]:f.input,g=i.parameters!==void 0?i.parameters[f.output]:f.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",_)),c.push(this.getDependency("accessor",g)),o.push(f),h.push(y))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(o),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],y=u[3],m=u[4],_=[];for(let g=0,x=d.length;g<x;g++){let T=d[g],C=p[g],S=f[g],b=y[g],R=m[g];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let E=n._createAnimationTracks(T,C,S,b,R);if(E)for(let U=0;U<E.length;U++)_.push(E[U])}return new za(s,void 0,_)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let c=0,o=i.weights.length;c<o;c++)l.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],l=i.children||[];for(let o=0,h=l.length;o<h;o++)a.push(n.getDependency("node",l[o]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(o){let h=o[0],u=o[1],d=o[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Um)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",l=[],c=i._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(e)});return c&&l.push(c),s.camera!==void 0&&l.push(i.getDependency("camera",s.camera).then(function(o){return i._getNodeRef(i.cameraCache,s.camera,o)})),i._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(e)}).forEach(function(o){l.push(o)}),this.nodeCache[e]=Promise.all(l).then(function(o){let h;if(s.isBone===!0?h=new ts:o.length>1?h=new Ge:o.length===1?h=o[0]:h=new ut,h!==o[0])for(let u=0,d=o.length;u<d;u++)h.add(o[u]);if(s.name&&(h.userData.name=s.name,h.name=a),ai(h,s),s.extensions&&Di(n,h,s),s.matrix!==void 0){let u=new Be;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ge;n.name&&(s.name=i.createUniqueName(n.name)),ai(s,n),n.extensions&&Di(t,s,n);let a=n.nodes||[],l=[];for(let c=0,o=a.length;c<o;c++)l.push(i.getDependency("node",a[c]));return Promise.all(l).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let o=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Zt||d instanceof wt)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=o(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],l=e.name?e.name:e.uuid,c=[];si[s.path]===si.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(l);let o;switch(si[s.path]){case si.weights:o=Fn;break;case si.rotation:o=Mn;break;case si.position:case si.scale:o=kn;break;default:n.itemSize===1?o=Fn:o=kn;break}let h=i.interpolation!==void 0?Cm[i.interpolation]:Si,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let f=new o(c[d]+"."+si[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ec(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Mn?wc:$a;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Om(r,e,t){let n=e.attributes,i=new At;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],c=l.min,o=l.max;if(c!==void 0&&o!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(o[0],o[1],o[2])),l.normalized){let h=Ec(Ar[l.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let l=new z,c=new z;for(let o=0,h=s.length;o<h;o++){let u=s[o];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let y=Ec(Ar[d.componentType]);c.multiplyScalar(y)}l.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}r.boundingBox=i;let a=new Ht;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Rd(r,e,t){let n=e.attributes,i=[];function s(a,l){return t.getDependency("accessor",a).then(function(c){r.setAttribute(l,c)})}for(let a in n){let l=Ac[a]||a.toLowerCase();l in r.attributes||i.push(s(n[a],l))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(l){r.setIndex(l)});i.push(a)}return et.workingColorSpace!==xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),ai(r,e),Om(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Pm(r,e.targets,t):r})}var bs=new Map,Lc=[],j0=new Sn(.42,24),q0=new at({color:"#41644d",transparent:!0,opacity:.14,depthWrite:!1}),Cc=0;function zm(r){return new Promise((e,t)=>{Lc.push({task:r,resolve:e,reject:t}),Ld()})}function Ld(){for(;Cc<4&&Lc.length;){let r=Lc.shift();Cc++,Promise.resolve().then(r.task).then(r.resolve,r.reject).finally(()=>{Cc--,Ld()})}}function Bm(r){if(!bs.has(r)){let e=r==="koriyo"?"./assets/koriyo-sculpt/koriyo.glb":"./assets/sculpt/"+r+".glb",t=zm(async()=>{let n=await fetch(new URL(e+"?v=24",document.baseURI),{signal:AbortSignal.timeout(25e3)});if(!n.ok)throw Error("Model download failed: "+r);let i=await n.arrayBuffer();return await new Promise((s,a)=>new Ja().parse(i,"",l=>s(l.scene),a))});bs.set(r,t),t.catch(()=>{bs.get(r)===t&&bs.delete(r)})}return bs.get(r)}function Fm(r){let e={};r.traverse(n=>{let i=n.name.toLowerCase().replace(/[^a-z]/g,"");["body","head","lefthip","righthip","leftshoulder","rightshoulder"].includes(i)&&(e[i]=n),n.castShadow=!1});let t=new Map(Object.values(e).map(n=>[n,{position:n.position.clone(),rotation:n.rotation.clone()}]));return{nodes:e,animate(n,i,s,a=!1,l=!1){for(let[h,u]of t)h.position.copy(u.position),h.rotation.copy(u.rotation);let c=e.body,o=e.head;c&&(c.position.y+=i?Math.abs(Math.sin(s))*.025:Math.sin(n*2)*.008,c.rotation.z+=i?Math.sin(s)*.018:0),o&&(o.rotation.z+=Math.sin(n*1.4)*.018);for(let[h,u]of["left","right"].entries()){let d=e[u+"hip"],p=e[u+"shoulder"],f=i?Math.sin(s+h*Math.PI):0;d&&(d.rotation.x+=f*.32),p&&(p.rotation.x-=f*.35,l&&(p.rotation.x-=.65*Math.max(0,Math.sin(n*13))),h===1&&a&&(p.rotation.z+=2+Math.sin(n*10)*.16,p.rotation.x-=.25))}}}}async function Pd(r,e){try{let t=await Bm(r),n=t.clone(!0),i=Fm(n);return e.body.clear(),e.body.position.y=0,e.body.rotation.z=0,e.body.add(n),e.animate=(s,a,l,c,o)=>i.animate(s,a,l,c,o),e.source="Blender sculpt",e.rig=i,!0}catch(t){return typeof window<"u"&&console.warn("Using lightweight character:",r,t.message),!1}}function Id(r,e,t,n=96,i=28){let s=new ni(r.map(([d,p])=>new z(d,p,0)),!0,"centripetal"),a=[],l=[];function c(d,p,f){a.push(d,p,f)}c(e[0],e[1],t);for(let d=1;d<i;d++){let p=d/i*Math.PI,f=Math.sin(p),y=t*Math.cos(p);for(let m=0;m<n;m++){let _=s.getPointAt(m/n);c(e[0]+(_.x-e[0])*f,e[1]+(_.y-e[1])*f,y)}}let o=a.length/3;c(e[0],e[1],-t);for(let d=0;d<n;d++)l.push(0,1+(d+1)%n,1+d);for(let d=0;d<i-2;d++)for(let p=0;p<n;p++){let f=1+d*n+p,y=1+d*n+(p+1)%n,m=f+n,_=y+n;l.push(f,y,m,y,_,m)}let h=1+(i-2)*n;for(let d=0;d<n;d++)l.push(o,h+d,h+(d+1)%n);let u=new Je;return u.setAttribute("position",new Ue(a,3)),u.setIndex(l),u.computeVertexNormals(),u}function Nd(r,e){r.computeBoundingBox();let t=r.boundingBox,n=t.getSize(new z),i=r.attributes.position,s=[];for(let u=0;u<i.count;u++)s.push((i.getX(u)-t.min.x)/n.x,(i.getY(u)-t.min.y)/n.y);r.setAttribute("uv",new Ue(s,2));let a=256,l=new Uint8Array(a*a*4),c=[255,210,77],o=[255,165,59];for(let u=0;u<a;u++)for(let d=0;d<a;d++){let p=e(t.min.x+(d+.5)/a*n.x,t.min.y+(u+.5)/a*n.y),f=(u*a+d)*4;for(let y=0;y<3;y++)l[f+y]=Math.round(c[y]+(o[y]-c[y])*p);l[f+3]=255}let h=new ns(l,a,a);return h.colorSpace=qe,h.magFilter=Pt,h.minFilter=Dn,h.generateMipmaps=!0,h.needsUpdate=!0,new Re(r,new Dt({map:h,roughness:.44,clearcoat:.16,clearcoatRoughness:.3}))}function Dd(r="koriyo"){let e=r==="trex",t=r==="alkong",n=r==="dalkong",i=e?"#79b68e":t?"#efa4ae":"#ffd24a",s=e?"#bbd6ad":t?"#fff0db":"#fff3cb",a=e?"#397e61":t?"#df718f":"#f69c20",l=new Ge,c=new Ge,o=new Ge,h=new Map;l.name=r,c.name=r+"-body",l.add(c),c.add(o),o.name=r+"-head",o.position.y=e?2.02:1.99;let u=new Vt(1,32,24);function d(A,M=!1){let P=A+M;return h.has(P)||h.set(P,new Dt({color:A,roughness:M?.21:.51,clearcoat:M?.3:.12,clearcoatRoughness:.4})),h.get(P)}function p(A,M,P,I,B,F,k,O,q){let W=new Re(u,d(M));return W.position.set(P,I,B),W.scale.set(F,k,O),W.name=q||"",A.add(W),W}function f(A,M,P,I=.02){let B=new ni(M.map(k=>new z(...k))),F=new Re(new Ri(B,40,I,10,!1),d(P));return A.add(F),F}function y(A,M,P,I,B){let F=new Re(Id(M,[0,0],I,112,36),d(P));return F.name=B,A.add(F),F}let m=[[0,.79],[.17,.72],[.3,.52],[.58,.45],[.77,.4],[.82,.26],[.75,.07],[.7,-.16],[.66,-.35],[.5,-.5],[.26,-.58],[0,-.6],[-.26,-.58],[-.5,-.5],[-.66,-.35],[-.7,-.16],[-.75,.07],[-.82,.26],[-.77,.4],[-.58,.45],[-.3,.52],[-.17,.72]];if(e)p(o,i,0,.07,-.06,.66,.73,.56,"trex-round-skull"),p(o,i,0,-.26,.4,.57,.31,.34,"trex-wide-snout"),p(o,"#89c098",0,-.39,.43,.49,.17,.3,"trex-lower-jaw");else if(n){p(o,i,0,-.02,0,.72,.63,.55,"dalkong-face");let A=[],M=[],P=28,I=80;for(let O=0;O<=P;O++)for(let q=0;q<=I;q++){let W=q/I*Math.PI*2,Y=O/P*Math.PI/2,ue=.04+Math.max(0,Math.sin(W))*.25+.025*Math.cos(W*5);A.push(.77*Math.sin(Y)*Math.cos(W),ue+(.78-ue)*Math.cos(Y),.59*Math.sin(Y)*Math.sin(W))}for(let O=0;O<P;O++)for(let q=0;q<I;q++){let W=O*(I+1)+q,Y=W+I+1;M.push(W,Y,W+1,Y,Y+1,W+1)}let B=new Je;B.setAttribute("position",new Ue(A,3)),B.setIndex(M),B.computeVertexNormals();let F=new Re(B,d("#fff3ce"));F.material.side=Ut,o.add(F),F.name="dalkong-egg-helmet";let k=[];for(let O=0;O<=80;O++){let q=O/80*Math.PI*2;k.push([.77*Math.cos(q),.04+Math.max(0,Math.sin(q))*.25+.025*Math.cos(q*5),.59*Math.sin(q)])}f(o,k,"#ad8041",.018);for(let[O,q,W]of[[.9,.7,"#9fbe70"],[1.8,1.05,"#f0bc3e"],[2.9,.65,"#a9c77c"],[4.1,1.15,"#ecc13c"],[5.3,.8,"#9db867"],[.2,1.2,"#eeb739"]]){let Y=new z(Math.sin(q)*Math.cos(O),Math.cos(q),Math.sin(q)*Math.sin(O));p(o,W,.78*Y.x,.04+Math.max(0,Math.sin(O))*.25+(.75-Math.max(0,Math.sin(O))*.25)*Y.y,.6*Y.z,.12,.145,.012,"egg-shell-spot").quaternion.setFromUnitVectors(new z(0,0,1),Y)}p(o,"#f3c245",0,.77,-.03,.1,.14,.1,"egg-crest")}else{let A=y(o,m,i,.56,r+"-star-head");if(!t){let M=(I,B)=>Math.max(Mr.smoothstep(B,.62,.63),1-Mr.smoothstep(Math.pow((Math.abs(I)-.72)/.15,2)+Math.pow((B-.29)/.19,2),.97,1.03)),P=Nd(A.geometry,M);A.material=P.material}}if(!e)for(let A of[-1,1]){let M=p(o,s,A*.62,-.29,.22,.13,.17,.11,"cream-cheek");M.rotation.y=A*.55}let _=[];for(let A of[-1,1]){let M=new Ge;if(o.add(M),M.position.set(A*(e?.265:.28),e?.09:-.015,e?.477:.514),M.rotation.y=A*.22,_.push(M),p(M,e?"#497c51":"#aa7543",0,0,0,.176,.202,.043,"eye-outline"),p(M,"#fffdf4",0,0,.025,.16,.186,.039,"eye-white"),p(M,e?"#72934f":"#9b6234",A*-.012,-.012,.055,.122,.153,.029,"iris"),p(M,"#523b29",A*-.012,-.012,.077,.079,.112,.018,"pupil"),p(M,"#ffffff",-.035,.052,.094,.039,.046,.009,"eye-highlight"),p(M,"#ffe5ac",.04,-.064,.095,.016,.019,.007),t&&f(o,[[A*.39,.13,.52],[A*.44,.17,.5],[A*.47,.22,.46]],"#855041",.022),e){let I=p(o,a,A*.27,.32,.46,.22,.063,.073,"trex-brow");I.rotation.z=A*.3}else{let I=p(o,t?"#cb7685":"#bc8039",A*.28,.265,.47,.085,.025,.024);I.rotation.z=-A*.18}let P=p(o,t?"#e67f94":e?"#5a9f76":"#efae6d",A*(e?.48:.43),-.22,e?.51:.46,.085,.052,.018,"blush");P.rotation.y=A*.35}if(e){for(let A of[-1,1]){p(o,"#3f7d5c",A*.2,-.16,.715,.045,.028,.014,"nostril");let M=new Re(new as(.055,.14,16),d("#fff2d9"));M.rotation.z=Math.PI,M.position.set(A*.39,-.38,.65),o.add(M)}f(o,[[-.39,-.4,.65],[-.2,-.435,.71],[0,-.44,.74],[.2,-.435,.71],[.39,-.4,.65]],"#4d8062",.013)}else{p(o,s,0,-.34,.5,.25,.19,.105,"muzzle");for(let A of[-1,1])p(o,"#8a5831",A*.05,-.245,.593,.021,.017,.012,"nostril");n?f(o,[[-.12,-.365,.592],[0,-.41,.615],[.12,-.365,.592]],"#88552f",.014):(y(o,[[-.13,.035],[0,.015],[.13,.035],[.09,-.06],[0,-.085],[-.09,-.06]],"#90473a",.014,"happy-mouth").position.set(0,-.345,.607),p(o,"#f79d9c",0,-.415,.617,.075,.029,.008,"tongue"),p(o,"#fff9e9",0,-.335,.618,.09,.022,.009,"smile"))}if(p(c,i,0,1.04,0,e?.43:.35,e?.56:.43,e?.36:.29,"round-torso"),p(c,i,0,1.45,0,.21,.2,.22,"neck"),e&&p(c,s,0,1.06,.307,.31,.42,.065,"trex-belly"),!t&&!e)for(let A of[-1,1])p(c,a,A*.3,1.15,.1,.055,.11,.14,"body-spot");if(t){let A=new xr([new pe(.27,1.32),new pe(.29,1.22),new pe(.36,1.05),new pe(.49,.83),new pe(.56,.74),new pe(.56,.69),new pe(.5,.67)],64),M=new Re(A,d("#fff0df"));M.material.side=Ut,c.add(M),M.name="alkong-bell-dress";let P=[];for(let I=0;I<=64;I++){let B=I/64*Math.PI*2;P.push([Math.cos(B)*.54,.695,Math.sin(B)*.54])}f(c,P,"#bc8a4c",.025);for(let I of[-1,1])f(c,[[I*.25,1.33,.12],[I*.21,1.4,.23],[I*.15,1.31,.29]],"#b79250",.027);for(let[I,B,F,k]of[[.19,.9,.455,.15],[-.26,.77,.44,.1],[-.12,1.13,.325,.065]]){let O=y(c,[[0,-1],[-.9,-.05],[-1,.5],[-.55,.85],[0,.45],[.55,.85],[1,.5],[.9,-.05]],"#e281a0",.08,"dress-heart");O.scale.set(k,k,k),O.position.set(I,B,F)}}let g=new Ge;t&&g.scale.setScalar(.6),g.position.set(0,.75,-.2),c.add(g),g.name=r+"-tail";let x=new ni([new z(0,0,0),new z(.13,-.08,-.36),new z(.45,-.12,-.7),new z(.77,-.04,-.91),new z(.98,.18,-.98)]),T=new Ri(x,44,1,18,!1),C=T.attributes.position;for(let A=0;A<C.count;A++){let M=Math.floor(A/19)/44,P=x.getPointAt(M),I=(e?.24:t?.12:.18)*(1-M)+.025;C.setXYZ(A,P.x+(C.getX(A)-P.x)*I,P.y+(C.getY(A)-P.y)*I,P.z+(C.getZ(A)-P.z)*I)}T.computeVertexNormals();let S=new Re(T,d(i));if(g.add(S),p(g,i,.98,.18,-.98,.035,.035,.035),!t&&!e)for(let A of[.52,.76]){let M=x.getPointAt(A);p(g,a,M.x,M.y+.09,M.z,.1,.045,.1,"tail-spot")}if(e){for(let A=0;A<5;A++){let M=p(c,a,0,2.69-A*.33,-.22-A*.066,.09,.13,.13,"back-spine");A===0&&(M.position.z=-.14)}for(let A of[.35,.55,.75,.9]){let M=x.getPointAt(A);p(g,a,M.x,M.y+.1,M.z,.08,.12,.08,"tail-spine")}}let b=[-1,1].map(A=>{let M=new Ge;M.position.set(A*(e?.38:.3),1.35,0),c.add(M),p(M,i,A*.08,-.2,.015,.115,e?.23:.27,.13),p(M,i,A*.12,-.39,.06,.14,.14,.13);for(let P=0;P<3;P++)p(M,i,A*(.07+P*.045),-.46,.13,.034,.058,.037);return M.rotation.z=A*(t?.2:.06),M}),R=[-1,1].map(A=>{let M=new Ge;if(M.position.set(A*(e?.23:.19),.39,0),c.add(M),p(M,i,0,0,0,e?.17:.125,.3,.15),p(M,i,A*.025,-.23,.1,e?.24:.185,.13,.25),e)for(let P=0;P<3;P++)p(M,s,(P-1)*.11,-.245,.3,.045,.037,.066);return M}),E=new Re(new Sn(.6,40),new at({color:"#496142",transparent:!0,opacity:.15,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.y=.05,l.add(E);function U(A,M,P,I){c.position.y=M?Math.abs(Math.sin(P))*.045:Math.sin(A*2)*.012,c.rotation.z=M?Math.sin(P)*.02:0,o.rotation.z=Math.sin(A*1.3)*.02,o.rotation.y=Math.sin(A*.7)*.025,g.rotation.y=Math.sin(A*2.4)*.12,_.forEach(B=>B.scale.y=A%5>4.8?Math.max(.12,Math.abs(A%5-4.9)*10):1),b.forEach((B,F)=>{B.rotation.x=M?Math.sin(P+F*Math.PI)*.4:0,B.rotation.z=F===1&&I?2+Math.sin(A*12)*.18:(F?1:-1)*(t?.2:.06)}),R.forEach((B,F)=>{B.position.z=M?Math.sin(P+F*Math.PI)*.2:0,B.position.y=.39+(M?Math.max(0,Math.sin(P+F*Math.PI))*.12:0)})}return{root:l,body:c,animate:U}}function Ud(r){let e=Dd(r);return e.ready=Pd(r,e),e}function Od({canvas:r,isBlocked:e,onRotate:t,onPan:n=()=>{},isOverview:i=()=>!1,getDistance:s,setDistance:a}){let l=new Map,c=0,o=!1,h=()=>{let[p,f]=[...l.values()];return p&&f?{span:Math.hypot(p.x-f.x,p.y-f.y),x:(p.x+f.x)/2,y:(p.y+f.y)/2}:null};function u(){let p=[...l.keys()];l.clear(),c=0;for(let f of p)try{r.releasePointerCapture?.(f)}catch{}}r.onpointerdown=p=>{e()||p.pointerType==="mouse"&&p.button!==0||(l.size||(o=!1),l.set(p.pointerId,{x:p.clientX,y:p.clientY}),r.setPointerCapture(p.pointerId),c=h()?.span||0,l.size>=2&&(o=!0))},r.onpointermove=p=>{let f=l.get(p.pointerId);if(!f)return;if(e()){u();return}let y=h(),m=p.clientX-f.x,_=p.clientY-f.y;if(f.x=p.clientX,f.y=p.clientY,l.size>=2){let g=h();c>8&&g.span>8&&a(s()*c/g.span),i()&&y&&n(g.x-y.x,g.y-y.y),c=g.span}else i()?(n(m,_),o=!0):t(m,_)};function d(p){l.delete(p.pointerId),c=h()?.span||0}return r.onpointerup=r.onpointercancel=r.onlostpointercapture=d,r.onwheel=p=>{p.preventDefault(),e()||a(s()*Math.exp(Math.max(-200,Math.min(200,p.deltaY))*.0018))},{release:u,get suppressClick(){return o}}}function zd(r,e,t,{top:n=125,bottom:i=170,limit:s=6,exclude:a=[]}={}){let l=[];for(let c of r){let o=Math.min(156,Math.max(46,Array.from(c.text).reduce((u,d)=>u+(d.charCodeAt(0)>255?11.8:6.4),16))),h=24;for(let u of[0,-28,-56]){let d={x:c.x-o/2,y:c.y+u-h,w:o,h};if(!(d.x<8||d.x+o>e-8||d.y<n||d.y+h>t-i)&&!a.some(p=>d.x<p.x+p.w+6&&d.x+d.w+6>p.x&&d.y<p.y+p.h+6&&d.y+d.h+6>p.y)&&!l.some(p=>d.x<p.x+p.w+6&&d.x+d.w+6>p.x&&d.y<p.y+p.h+5&&d.y+d.h+5>p.y)){l.push({...c,...d});break}}if(l.length>=s)break}return l}var Er=[{id:"cityhall",key:"birth",name:"\uD654\uC131\uC2DC\uCCAD",short:"\uC2DC\uCCAD",icon:"\u{1F3DB}",color:"#437b72",subtitle:"\uBCF8\uAD00 \xB7 \uBBFC\uC6D0\uB3D9 \xB7 \uC758\uD68C\uB3D9 \xB7 \uBCC4\uAD00",levels:["B1","1F","2F","3F","4F","5F"],entryFloor:2},{id:"ai-center",key:"ai-center",name:"AI\uD601\uC2E0\uC13C\uD130",short:"AI\uC13C\uD130",icon:"\u2733",color:"#497e9d",subtitle:"\uC0AC\uC9C4\uC744 \uBC18\uC601\uD55C 4\uCE35 AI\uD601\uC2E0\uC13C\uD130",levels:["1F","2F","3F","4F"],entryFloor:3},{id:"gibae",key:"gibae",name:"\uAE30\uBC30\uB3D9 \uC8FC\uBBFC\uC13C\uD130",short:"\uAE30\uBC30\uB3D9",icon:"\u{1F33F}",color:"#8a9655",subtitle:"\uC774\uC6C3\uACFC \uC5F0\uACB0\uB418\uB294 \uC0DD\uD65C \uACF5\uAC04",levels:["1F","2F","3F"],entryFloor:0},{id:"stadium",key:"youth",name:"\uD5A5\uB0A8 \uC885\uD569\uACBD\uAE30\uD0C0\uC6B4",short:"\uACBD\uAE30\uD0C0\uC6B4",icon:"\u{1F3DF}",color:"#b18a59",subtitle:"\uD568\uAED8 \uB3C4\uC804\uD558\uB294 \uD65C\uAE30\uCC2C \uACF5\uAC04",levels:["1F","2F","3F"],entryFloor:0}],Pc=[{id:"meeting",name:"\uD68C\uC758\uC2E4",floor:0,side:0,color:"#899b98",icon:"\u25A4",desc:"\u3137\uC790\uD615 \uCC45\uC0C1\uACFC \uD504\uB85C\uC81D\uD130\uAC00 \uC788\uB294 \uD68C\uC758 \uACF5\uAC04",docs:[["\uD68C\uC758 \uC548\uAC74\uC11C","\uB2E4\uC74C \uD68C\uC758\uC5D0\uC11C \uB2E4\uB8F0 \uC8FC\uC81C\uB97C \uBAA8\uC740 \uBB38\uC11C\uC608\uC694.","\uD68C\uC758 \uBAA9\uC801 \uC815\uB9AC|\uB17C\uC758\uD560 \uC548\uAC74 \uD655\uC778|\uCC38\uC11D\uC790 \uC5ED\uD560 \uB098\uB204\uAE30"],["\uD68C\uC758 \uACB0\uACFC \uAE30\uB85D","\uD68C\uC758\uAC00 \uB05D\uB09C \uB4A4 \uACB0\uC815\uD55C \uC77C\uC744 \uC815\uB9AC\uD588\uC5B4\uC694.","\uC8FC\uC694 \uB17C\uC758 \uC694\uC57D|\uACB0\uC815 \uC0AC\uD56D \uAE30\uB85D|\uB2E4\uC74C \uC77C\uC815 \uD655\uC778"]]},{id:"press",name:"\uD64D\uBCF4\uC5B8\uB860\uBC29",floor:0,side:1,color:"#d4a584",icon:"\u25C9",desc:"\uBCF4\uB3C4\uC790\uB8CC\uC640 \uD64D\uBCF4 \uCF58\uD150\uCE20\uB97C \uC900\uBE44\uD558\uB294 \uBC29",docs:[["\uD64D\uBCF4 \uCF58\uD150\uCE20 \uAE30\uD68D\uC548","\uD654\uC131 SIA \uCEF4\uD37C\uB2C8\uB97C \uC18C\uAC1C\uD558\uB294 \uCF58\uD150\uCE20 \uACC4\uD68D\uC774\uC5D0\uC694.","\uB204\uAD6C\uC5D0\uAC8C \uC804\uD560\uC9C0 \uC815\uD558\uAE30|\uD575\uC2EC \uBA54\uC2DC\uC9C0 \uD55C \uC904 \uC4F0\uAE30|\uC0AC\uC9C4\uACFC \uBB38\uAD6C \uAD6C\uC131\uD558\uAE30"],["\uBCF4\uB3C4\uC790\uB8CC \uCD08\uC548","\uC54C\uB9AC\uACE0 \uC2F6\uC740 \uC18C\uC2DD\uC744 \uC77D\uAE30 \uC27D\uAC8C \uC815\uB9AC\uD574\uC694.","\uC81C\uBAA9\uACFC \uCCAB \uBB38\uC7A5 \uB2E4\uB4EC\uAE30|\uC77C\uC2DC\uC640 \uC7A5\uC18C \uD655\uC778|\uC0AC\uC2E4\uACFC \uC758\uACAC \uAD6C\uBD84\uD558\uAE30"]]},{id:"haida",name:"\uD558\uC774\uB2E4\uBC29",floor:1,side:0,color:"#93acbb",icon:"\u2733",desc:"H-AIDA\uC758 \uD611\uB825 \uC544\uC774\uB514\uC5B4\uAC00 \uBAA8\uC774\uB294 \uBC29",docs:[["H-AIDA \uD611\uB825 \uBA54\uBAA8","\uD568\uAED8\uD560 \uC77C\uC744 \uCC3E\uB294 \uAC8C\uC784\uC6A9 \uD611\uB825 \uBA54\uBAA8\uC608\uC694.","\uCC38\uC5EC\uC790\uC758 \uC0DD\uAC01 \uB4E3\uAE30|\uD611\uB825\uD560 \uC8FC\uC81C \uCC3E\uAE30|\uC5ED\uD560\uACFC \uC77C\uC815\uC744 \uC815\uB9AC\uD558\uAE30"],["H-AIDA \uC815\uB840\uD68C\uC758 \uC790\uB8CC","\uC815\uB840\uD68C\uC758 \uC900\uBE44 \uC21C\uC11C\uB97C \uBAA8\uC544\uB450\uC5C8\uC5B4\uC694.","\uC548\uAC74 \uCDE8\uD569|\uC790\uB8CC \uAC80\uD1A0|\uD6C4\uC18D \uACFC\uC81C \uAE30\uB85D"]]},{id:"challenge",name:"AI\uD654\uC131\uCC4C\uB9B0\uC9C0\uBC29",floor:1,side:1,color:"#a8b783",icon:"\u2691",desc:"\uBB38\uC81C\uB97C \uBC1C\uACAC\uD558\uACE0 \uD574\uACB0\uCC45\uC744 \uC2E4\uD5D8\uD558\uB294 \uBC29",docs:[["AI\uD654\uC131\uCC4C\uB9B0\uC9C0 \uC81C\uC548\uC11C","\uC791\uC740 \uBB38\uC81C\uB97C \uD574\uACB0\uD558\uB294 \uC544\uC774\uB514\uC5B4\uB97C \uC81C\uC548\uD574\uC694.","\uC77C\uC0C1\uC758 \uBD88\uD3B8 \uCC3E\uAE30|\uD574\uACB0 \uC544\uC774\uB514\uC5B4 \uB9CC\uB4E4\uAE30|\uC791\uAC8C \uC2E4\uD5D8\uD558\uACE0 \uB3CC\uC544\uBCF4\uAE30"],["\uCC4C\uB9B0\uC9C0 \uBC1C\uD45C \uB178\uD2B8","\uB3C4\uC804\uC758 \uACFC\uC815\uC744 \uC774\uC57C\uAE30\uB85C \uC815\uB9AC\uD588\uC5B4\uC694.","\uBB38\uC81C\uC640 \uBAA9\uD45C \uC124\uBA85|\uC2E4\uD5D8 \uACB0\uACFC \uC18C\uAC1C|\uB2E4\uC74C \uAC1C\uC120\uC810 \uC81C\uC2DC"]]},{id:"council",name:"\uC758\uD68C\uBC29",floor:2,side:0,color:"#ad9cbb",icon:"\u2696",desc:"\uC9C8\uBB38\uACFC \uB2F5\uBCC0, \uBCF4\uACE0 \uC790\uB8CC\uB97C \uC815\uB9AC\uD558\uB294 \uBC29",docs:[["\uC758\uD68C \uC124\uBA85 \uC790\uB8CC","\uC124\uBA85\uC744 \uAC04\uACB0\uD558\uAC8C \uC815\uB9AC\uD558\uB294 \uC5F0\uC2B5 \uBB38\uC11C\uC608\uC694.","\uD575\uC2EC \uB0B4\uC6A9\uC744 \uBA3C\uC800 \uB9D0\uD558\uAE30|\uADFC\uAC70\uC640 \uC218\uCE58 \uD655\uC778|\uC9C8\uBB38\uC5D0 \uB9DE\uCDB0 \uC124\uBA85\uD558\uAE30"],["\uC608\uC0C1 \uC9C8\uC758 \uBA54\uBAA8","\uC5EC\uB7EC \uAD00\uC810\uC758 \uC9C8\uBB38\uC744 \uC0DD\uAC01\uD574 \uBCF4\uB294 \uBA54\uBAA8\uC608\uC694.","\uC608\uC0C1 \uC9C8\uBB38 \uBAA8\uC73C\uAE30|\uD655\uC778\uD560 \uC790\uB8CC \uD45C\uC2DC|\uB2F5\uBCC0\uC758 \uADFC\uAC70 \uC815\uB9AC"]]},{id:"personal",name:"\uAC1C\uC120\uBC29",floor:2,side:1,color:"#c1b08d",icon:"\u2726",desc:"\uC5C5\uBB34\uC758 \uBD88\uD3B8\uC744 \uBC1C\uACAC\uD558\uACE0 \uAC1C\uC120\uC548\uC744 \uC2E4\uD5D8\uD558\uB294 \uBC29",docs:[["\uC5C5\uBB34 \uAC1C\uC120 \uACC4\uD68D\uC11C","\uBC18\uBCF5\uB418\uB294 \uBD88\uD3B8\uC744 \uCC3E\uC544 \uB354 \uB098\uC740 \uBC29\uBC95\uC744 \uC124\uACC4\uD574\uC694.","\uBD88\uD3B8\uD55C \uC5C5\uBB34 \uACFC\uC815 \uAE30\uB85D|\uAC1C\uC120 \uBAA9\uD45C\uC640 \uBC29\uBC95 \uC815\uD558\uAE30|\uC791\uAC8C \uC2DC\uD5D8\uD560 \uC77C\uC815 \uC138\uC6B0\uAE30"],["\uAC1C\uC120 \uACB0\uACFC \uAE30\uB85D","\uBC14\uAFB8\uAE30 \uC804\uACFC \uD6C4\uB97C \uBE44\uAD50\uD558\uBA70 \uB2E4\uC74C \uAC1C\uC120\uC810\uC744 \uCC3E\uC544\uC694.","\uAC1C\uC120 \uC804\uD6C4 \uACB0\uACFC \uBE44\uAD50|\uC0AC\uC6A9\uC790 \uC758\uACAC \uD655\uC778|\uB2E4\uC74C\uC5D0 \uBC14\uAFC0 \uC810 \uC815\uB9AC"]]}],Ic={organization:"https://www.hscity.go.kr/www/intro/ctyhllInfo/orgnztInfo/orgnztInfo01.jsp",floors:"https://www.hscity.go.kr/www/intro/ctyhllInfo/ctyhllGdcc/ctyhllGdcc01.jsp",checked:"2026-12-08"},km=[["\uACF5\uBCF4\xB7\uAC10\uC0AC\xB7\uC804\uB7B5","#689c9d","\uC18C\uC2DD\uC744 \uC804\uD558\uACE0 \uC2DC\uC815\uC758 \uBC29\uD5A5\uC744 \uC810\uAC80",["\uC5B8\uB860\uB2F4\uB2F9\uAD00","\uD64D\uBCF4\uB2F4\uB2F9\uAD00","\uAC10\uC0AC\uAD00","\uD2B8\uB7A8\uAC74\uC124\uCD94\uC9C4\uB2E8","\uAE30\uBCF8\uC0AC\uD68C\uB2F4\uB2F9\uAD00"]],["\uAE30\uD68D\uC870\uC815\uC2E4","#7696ba","\uACC4\uD68D\uACFC \uC81C\uB3C4, \uC815\uBCF4 \uAE30\uBC18\uC744 \uC815\uBE44",["\uC815\uCC45\uAE30\uD68D\uAD00","\uADE0\uD615\uBC1C\uC804\uACFC","\uC758\uD68C\uBC95\uBB34\uACFC","\uAD70\uACF5\uD56D\uB300\uC751\uACFC","\uC815\uBCF4\uD1B5\uC2E0\uACFC"]],["\uC548\uC804\uAC74\uC124\uC2E4","#c48d69","\uC548\uC804\uD55C \uB3C4\uC2DC\uC640 \uC0DD\uD65C \uAE30\uBC18\uC744 \uC870\uC131",["\uC548\uC804\uC815\uCC45\uACFC","\uC7AC\uB09C\uB300\uC751\uACFC","\uAC74\uC124\uACFC","\uB3C4\uB85C\uACFC"]],["\uC790\uCE58\uD589\uC815\uAD6D","#7fa68c","\uC2DC\uBBFC\uACFC \uD589\uC815\uC744 \uC5F0\uACB0",["\uD589\uC815\uC9C0\uC6D0\uACFC","\uC790\uCE58\uBD84\uAD8C\uACFC","\uC2DC\uBBFC\uD611\uB825\uACFC","\uC778\uC0AC\uACFC","\uBBFC\uC6D0\uC5EC\uAD8C\uACFC","\uD589\uC815\uC885\uD569\uAD00\uCC30\uAD00"]],["\uC7AC\uC815\uAD6D","#b6a16e","\uB3C4\uC2DC \uC0B4\uB9BC\uACFC \uACF5\uACF5\uC7AC\uC0B0\uC744 \uAD00\uB9AC",["\uC608\uC0B0\uC7AC\uC815\uACFC","\uC138\uC815\uACFC","\uC9D5\uC218\uACFC","\uD68C\uACC4\uACFC","\uC7AC\uC0B0\uAD00\uB9AC\uACFC"]],["\uB3CC\uBD04\uBCF5\uC9C0\uAD6D","#ba8caa","\uB3CC\uBD04\uACFC \uC77C\uC0C1 \uC9C0\uC6D0\uC744 \uD568\uAED8 \uC124\uACC4",["\uBCF5\uC9C0\uC815\uCC45\uACFC","\uD1B5\uD569\uB3CC\uBD04\uACFC","\uC7A5\uC560\uC778\uBCF5\uC9C0\uACFC","\uC911\uC7A5\uB144\uB178\uC778\uACFC","\uC704\uC0DD\uC815\uCC45\uACFC"]],["\uC131\uD3C9\uB4F1\uAC00\uC871\uAD6D","#bca1c0","\uAC00\uC871\uACFC \uC138\uB300\uC758 \uC131\uC7A5\uC744 \uC9C0\uC6D0",["\uC800\uCD9C\uC0DD\uB300\uC751\uACFC","\uC601\uC720\uC544\uBCF4\uC721\uACFC","\uC544\uB3D9\uCE5C\uD654\uACFC","\uCCAD\uB144\uCCAD\uC18C\uB144\uACFC","\uC774\uC8FC\uBBFC\uC9C0\uC6D0\uACFC"]],["\uB18D\uC815\uD574\uC591\uAD6D","#9baa71","\uB18D\uC5C5\uACFC \uBC14\uB2E4, \uC0DD\uBA85 \uC790\uC6D0\uC744 \uC5F0\uACB0",["\uB18D\uC5C5\uC815\uCC45\uACFC","\uB18D\uC2DD\uD488\uC720\uD1B5\uACFC","\uCD95\uC0B0\uC815\uCC45\uACFC","\uB3D9\uBB3C\uBCF4\uD638\uACFC","\uD574\uC591\uC218\uC0B0\uACFC"]],["\uAD50\uD1B5\uAD6D","#719eb8","\uD3B8\uB9AC\uD55C \uC774\uB3D9\uC744 \uC124\uACC4",["\uCCA0\uB3C4\uC804\uB7B5\uACFC","\uC8FC\uCC28\uBB3C\uB958\uACFC","\uCC28\uB7C9\uB4F1\uB85D\uACFC"]],["\uB3C4\uC2DC\uC815\uCC45\uC2E4","#8d9daa","\uB3C4\uC2DC \uACF5\uAC04\uC758 \uBBF8\uB798\uB97C \uACC4\uD68D",["\uB3C4\uC2DC\uC815\uCC45\uACFC","\uB3C4\uC2DC\uACC4\uD68D\uC0C1\uC784\uAE30\uD68D\uB2E8","\uB3C4\uC2DC\uAC1C\uBC1C\uACFC","\uC2E0\uB3C4\uC2DC\uC870\uC131\uACFC","\uD1A0\uC9C0\uC815\uBCF4\uACFC"]],["\uAE30\uC5C5\uD22C\uC790\uC2E4","#bd996f","\uAE30\uC5C5\uACFC \uC9C0\uC5ED\uACBD\uC81C\uC758 \uC131\uC7A5\uC744 \uC9C0\uC6D0",["\uAE30\uC5C5\uC9C0\uC6D0\uACFC","\uD22C\uC790\uC720\uCE58\uACFC","\uC9C0\uC5ED\uACBD\uC81C\uACFC","\uB178\uC0AC\uD611\uB825\uACFC"]],["\uBB38\uD654\uAD00\uAD11\uAD6D","#c19382","\uBB38\uD654\uC640 \uC5ED\uC0AC\uB97C \uBC1C\uACAC",["\uBB38\uD654\uC608\uC220\uACFC","\uBB38\uD654\uC720\uC0B0\uACFC","\uB3C5\uB9BD\uAE30\uB150\uAD00","\uAD00\uAD11\uC9C4\uD765\uACFC"]],["\uAD50\uC721\uCCB4\uC721\uAD6D","#82abac","\uBC30\uC6C0\uACFC \uAC74\uAC15\uD55C \uB3C4\uC804\uC744 \uC9C0\uC6D0",["\uAD50\uC721\uC9C0\uC6D0\uACFC","\uD3C9\uC0DD\uD559\uC2B5\uACFC","\uB3C4\uC11C\uAD00\uC815\uCC45\uACFC","\uCCB4\uC721\uC9C4\uD765\uACFC","\uC804\uAD6D\uCCB4\uC804\uCD94\uC9C4\uB2E8"]],["\uC8FC\uD0DD\uAD6D","#aa9b85","\uC0B4\uAE30 \uC88B\uC740 \uC8FC\uAC70 \uD658\uACBD\uC744 \uC870\uC131",["\uC8FC\uD0DD\uC815\uCC45\uACFC","\uACF5\uB3D9\uC8FC\uD0DD\uACFC","\uAC74\uCD95\uACFC","\uACF5\uACF5\uAC74\uCD95\uACFC"]],["\uAE30\uD6C4\uC5D0\uB108\uC9C0\uD658\uACBD\uAD6D","#83a98a","\uC9C0\uC18D \uAC00\uB2A5\uD55C \uB3C4\uC2DC \uD658\uACBD\uC744 \uC124\uACC4",["\uAE30\uD6C4\uD658\uACBD\uC815\uCC45\uACFC","\uC2E0\uC7AC\uC0DD\uC5D0\uB108\uC9C0\uACFC","\uBB3C\uD658\uACBD\uC0DD\uD0DC\uACFC","\uC790\uC6D0\uC21C\uD658\uACFC","\uD658\uACBD\uC9C0\uB3C4\uACFC"]]],Gm={0:["\uB3C4\uC2DC\uAC1C\uBC1C\uACFC","\uC2E0\uB3C4\uC2DC\uC870\uC131\uACFC"],1:["\uAC10\uC0AC\uAD00","\uC9D5\uC218\uACFC","\uC138\uC815\uACFC","\uB3C4\uC2DC\uACC4\uD68D\uC0C1\uC784\uAE30\uD68D\uB2E8","\uC7A5\uC560\uC778\uBCF5\uC9C0\uACFC","\uC911\uC7A5\uB144\uB178\uC778\uACFC","\uC704\uC0DD\uC815\uCC45\uACFC","\uACF5\uB3D9\uC8FC\uD0DD\uACFC","\uC774\uC8FC\uBBFC\uC9C0\uC6D0\uACFC","\uD1A0\uC9C0\uC815\uBCF4\uACFC","\uBBFC\uC6D0\uC5EC\uAD8C\uACFC"],2:["\uC815\uCC45\uAE30\uD68D\uAD00","\uD589\uC815\uC9C0\uC6D0\uACFC","\uB3C4\uB85C\uACFC","\uAC74\uC124\uACFC","\uD658\uACBD\uC9C0\uB3C4\uACFC","\uC7AC\uC0B0\uAD00\uB9AC\uACFC"],3:["\uC815\uBCF4\uD1B5\uC2E0\uACFC","\uD589\uC815\uC885\uD569\uAD00\uCC30\uAD00","\uCCAD\uB144\uCCAD\uC18C\uB144\uACFC","\uC800\uCD9C\uC0DD\uB300\uC751\uACFC","\uD64D\uBCF4\uB2F4\uB2F9\uAD00","\uC5B8\uB860\uB2F4\uB2F9\uAD00","\uD1B5\uD569\uB3CC\uBD04\uACFC","\uC8FC\uCC28\uBB3C\uB958\uACFC","\uADE0\uD615\uBC1C\uC804\uACFC","\uC758\uD68C\uBC95\uBB34\uACFC","\uC544\uB3D9\uCE5C\uD654\uACFC","\uC601\uC720\uC544\uBCF4\uC721\uACFC","\uAD70\uACF5\uD56D\uB300\uC751\uACFC","\uC2DC\uBBFC\uD611\uB825\uACFC"],4:["\uAE30\uD6C4\uD658\uACBD\uC815\uCC45\uACFC","\uC790\uCE58\uBD84\uAD8C\uACFC","\uC790\uC6D0\uC21C\uD658\uACFC","\uAC74\uCD95\uACFC","\uAE30\uBCF8\uC0AC\uD68C\uB2F4\uB2F9\uAD00","\uC778\uC0AC\uACFC","\uC8FC\uD0DD\uC815\uCC45\uACFC","\uD68C\uACC4\uACFC","\uC608\uC0B0\uC7AC\uC815\uACFC"],5:["\uC548\uC804\uC815\uCC45\uACFC","\uBCF5\uC9C0\uC815\uCC45\uACFC","\uC7AC\uB09C\uB300\uC751\uACFC","\uB3C4\uC2DC\uC815\uCC45\uACFC"]},Hm=["\uC758\uD68C\uBC95\uBB34\uACFC","\uC544\uB3D9\uCE5C\uD654\uACFC","\uC601\uC720\uC544\uBCF4\uC721\uACFC","\uAD70\uACF5\uD56D\uB300\uC751\uACFC","\uC2DC\uBBFC\uD611\uB825\uACFC","\uB3C4\uB85C\uACFC","\uAC74\uC124\uACFC","\uD658\uACBD\uC9C0\uB3C4\uACFC","\uC7AC\uC0B0\uAD00\uB9AC\uACFC"],Vm=["\uACF5\uB3D9\uC8FC\uD0DD\uACFC","\uC774\uC8FC\uBBFC\uC9C0\uC6D0\uACFC","\uD1A0\uC9C0\uC815\uBCF4\uACFC","\uBBFC\uC6D0\uC5EC\uAD8C\uACFC"];function Vn(r,e,t,n,i,s,a="\uAC8C\uC784\uC6A9 \uAD50\uB958 \uACF5\uAC04"){return{id:r,name:e,floor:t,group:n,color:i,icon:"\u25A3",location:a,desc:n+" \xB7 "+s+"\uD558\uB294 \uD0D0\uD5D8\uBC29",docs:[[e+" \uC5C5\uBB34 \uB178\uD2B8",s+"\uD558\uB294 \uACFC\uC815\uC758 \uD575\uC2EC\uC744 \uCC3E\uB294 \uAC8C\uC784\uC6A9 \uBB38\uC11C\uC608\uC694.","\uC2DC\uBBFC\uC758 \uBD88\uD3B8\uACFC \uC694\uAD6C \uC815\uB9AC|\uD655\uC778\uD560 \uC790\uB8CC\uC640 \uD611\uB825 \uACFC\uC81C \uCC3E\uAE30|\uC2E4\uD589\uD560 \uC791\uC740 \uACFC\uC81C \uC81C\uC548"],[e+" \uD611\uC5C5 \uAE30\uB85D","\uBD80\uC11C \uC0AC\uC774\uC758 \uD611\uB825\uC744 \uC815\uB9AC\uD558\uB294 \uAC8C\uC784\uC6A9 \uAE30\uB85D\uC774\uC5D0\uC694.","\uD568\uAED8 \uD574\uACB0\uD560 \uBB38\uC81C \uC815\uB9AC|\uC5ED\uD560\uACFC \uC9C4\uD589 \uC77C\uC815 \uD655\uC778|\uACB0\uACFC\uC640 \uB2E4\uC74C \uAC1C\uC120\uC810 \uAE30\uB85D"]]}}var Bd=km.flatMap(([r,e,t,n],i)=>n.map((s,a)=>{let l=Object.entries(Gm).find(([,o])=>o.includes(s)),c=l?Number(l[0]):1+i%5;return Vn("dept-"+s,s,c,r,e,t,l?Hm.includes(s)?"\uBCC4\uAD00":Vm.includes(s)?"\uBBFC\uC6D0\uB3D9":"\uBCF8\uAD00":"\uC678\uBD80 \uBD80\uC11C \xB7 \uAC8C\uC784\uC6A9 \uAD50\uB958 \uACF5\uAC04")})),Wm=Pc.map(r=>({...r,floor:{meeting:2,press:3,haida:3,challenge:4,council:2,personal:4}[r.id],group:"SIA \uC5C5\uBB34\uBC29",location:"\uAC8C\uC784\uC6A9 \uC5C5\uBB34 \uACF5\uAC04"})),Xm=Pc.map(r=>({...r,floor:{meeting:3,press:0,haida:2,challenge:3,council:1,personal:2}[r.id],group:"SIA \uC5C5\uBB34\uBC29",location:"\uAC8C\uC784\uC6A9 \uC5C5\uBB34 \uACF5\uAC04"})),jm=[Vn("server","\uC11C\uBC84\uC2E4",0,"\uAE30\uBC18\uC2DC\uC124","#7995a6","\uB3C4\uC2DC \uB370\uC774\uD130\uB97C \uC548\uC804\uD558\uAC8C \uC5F0\uACB0","\uACF5\uC2DD \uC548\uB0B4 1\uCE35 \xB7 \uAC00\uC0C1 \uCCB4\uD5D8"),Vn("control","\uAD00\uC81C\uC13C\uD130",1,"\uB3C4\uC2DC\uAD00\uC81C","#6b9da1","\uB3C4\uC2DC \uC0C1\uD669\uC744 \uC0B4\uD53C\uACE0 \uB300\uC751","\uACF5\uC2DD \uC548\uB0B4 2\uCE35 \xB7 \uAC00\uC0C1 \uCCB4\uD5D8"),Vn("ai-strategy","AI\uC2A4\uB9C8\uD2B8\uC804\uB7B5\uC2E4",2,"AI \uC804\uB7B5","#7b9fae","AI\uB85C \uB3C4\uC2DC \uBB38\uC81C\uB97C \uD574\uACB0","\uACF5\uC2DD \uC548\uB0B4 3\uCE35"),Vn("ai-hub","AI\uD5C8\uBE0C",2,"AI \uD611\uB825","#9eacc1","\uC544\uC774\uB514\uC5B4\uC640 \uD611\uB825 \uACFC\uC81C\uB97C \uACF5\uC720","3\uCE35 \xB7 \uAC8C\uC784\uC6A9 \uBC30\uCE58"),Vn("mobility","\uB300\uC911\uAD50\uD1B5\uACFC",3,"\uAD50\uD1B5\uAD6D","#7eacc0","\uD3B8\uB9AC\uD55C \uB300\uC911\uAD50\uD1B5\uC744 \uC124\uACC4","\uACF5\uC2DD \uC548\uB0B4 4\uCE35"),Vn("industry","\uCCA8\uB2E8\uC0B0\uC5C5\uACFC",3,"\uAE30\uC5C5\uD22C\uC790\uC2E4","#ad9cc0","\uBBF8\uB798 \uC0B0\uC5C5\uACFC \uD601\uC2E0\uC744 \uC9C0\uC6D0","\uACF5\uC2DD \uC548\uB0B4 4\uCE35"),Vn("transport","\uAD50\uD1B5\uC815\uCC45\uACFC",3,"\uAD50\uD1B5\uAD6D","#7dabb9","\uC774\uB3D9 \uC815\uCC45\uACFC \uAD50\uD1B5 \uCCB4\uACC4\uB97C \uC124\uACC4","\uACF5\uC2DD \uC548\uB0B4 4\uCE35"),Vn("ai-lab","AI\uB7A9",3,"AI \uAD50\uC721","#99b57f","\uC2E4\uC2B5\uC73C\uB85C AI \uD65C\uC6A9 \uBC29\uBC95\uC744 \uD559\uC2B5","4\uCE35 \xB7 \uAC8C\uC784\uC6A9 \uBC30\uCE58")];function qm(r){let e={};return r.map(t=>{let n=e[t.floor]||0;return e[t.floor]=n+1,{...t,zone:Math.floor(n/2),side:n%2}})}var Fd=Object.fromEntries(Er.map(r=>[r.id,qm(r.id==="cityhall"?[...Wm,...Bd]:r.id==="ai-center"?[...Xm,...jm]:Pc.map(e=>({...e,group:"SIA \uC5C5\uBB34\uBC29",location:"\uAC8C\uC784\uC6A9 \uC5C5\uBB34 \uACF5\uAC04"})))]));var gn=r=>Fd[r]||[],Qa=r=>Er.find(e=>e.id===r),sn=(r,e)=>Qa(r)?.levels[e]||"",Ui=(r,e)=>[...new Set(gn(r).filter(t=>t.floor===e).map(t=>t.zone))],eo=(r,e,t)=>gn(r).filter(n=>n.floor===e&&n.zone===t),Nc="hwaseong:sia-company:v1";function Dc(r,e,t){return`${r}:${e}:${t}`}var Jt=Er.flatMap(r=>gn(r.id).flatMap(e=>e.docs.map((t,n)=>({id:Dc(r.id,e.id,n),title:t[0],intro:t[1],steps:t[2].split("|"),building:r.id,buildingName:r.name,room:e.id,roomName:e.name,floor:e.floor,zone:e.zone,icon:e.icon,index:n})))),kd=Object.values(Fd).reduce((r,e)=>r+e.length,0),i1=Bd.length+4;function Gd(r){try{let e=JSON.parse(r.getItem(Nc)||"{}"),t=Qa(e.building);return{found:[...new Set((Array.isArray(e.found)?e.found:[]).filter(n=>Jt.some(i=>i.id===n)))],building:t?.id||null,floor:t&&Number.isInteger(e.floor)&&e.floor>=0&&e.floor<t.levels.length?e.floor:0,zone:Number.isInteger(e.zone)&&e.zone>=0?e.zone:0}}catch{return{found:[],building:null,floor:0,zone:0}}}function Hd(r,e){return!Jt.some(t=>t.id===e)||r.found.includes(e)?!1:(r.found.push(e),!0)}function Vd(r,e,t,n="gibae",i=0){return e>7?null:eo(n,t,i).find(s=>s.side===(r<0?0:1))||null}function Uc(r,e,t,n=.42){return r<-23.4||r>23.4||e<-12.4||e>14?!1:!t.some(i=>Math.abs(r-i.x)<i.w/2+n&&Math.abs(e-i.z)<i.d/2+n)}function Oc(r,e,t){let a=(T,C)=>[Math.max(0,Math.min(96,Math.round((T+24)/.5))),Math.max(0,Math.min(54,Math.round((C+13)/.5)))],l=(T,C)=>({x:T*.5-24,z:C*.5-13}),c=(T,C)=>C*97+T,[o,h]=a(r.x,r.z),[u,d]=a(e.x,e.z),p=[{x:o,z:h,g:0,f:0}],f=new Map([[c(o,h),0]]),y=new Map,m=null;for(;p.length;){let T=0;for(let S=1;S<p.length;S++)p[S].f<p[T].f&&(T=S);let C=p.splice(T,1)[0];if(C.x===u&&C.z===d){m=C;break}for(let[S,b]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=C.x+S,E=C.z+b;if(R<0||R>=97||E<0||E>=55)continue;let U=l(R,E);if(!Uc(U.x,U.z,t))continue;let A=c(R,E),M=C.g+1;M>=(f.get(A)??1/0)||(f.set(A,M),y.set(A,c(C.x,C.z)),p.push({x:R,z:E,g:M,f:M+Math.abs(R-u)+Math.abs(E-d)}))}}if(!m)return[];let _=[],g=c(u,d),x=c(o,h);for(;g!==x;)if(_.push(l(g%97,Math.floor(g/97))),g=y.get(g),g===void 0)return[];return _.reverse()}var Ss=14;function zc(r,e="gibae",t={}){let n=Qa(e),i=n.levels.length,s=gn(e).filter(B=>B.zone===(t[B.floor]??0)),a=new Ge;a.name="sia-dollhouse",r.add(a);let l=[],c=Array.from({length:i},()=>[]),o=[],h=[],u=new Map,d=[],p=[],f=new It(1,1,1),y=new Ft(1,1,1,12),m=e,_=B=>(u.has(B)||u.set(B,new nt({color:B,roughness:.75})),u.get(B));function g(B,F,k,O,q,W,Y,ue,N=!1,L=0){let $=new Re(f,_(F));return $.position.set(k,O,q),$.scale.set(W,Y,ue),B.add($),N&&c[L].push({x:k,z:q,w:W,d:ue}),$}function x(B,F,k,O,q,W,Y){let ue=new Re(y,_(F));return ue.position.set(k,O,q),ue.scale.set(W,Y,W),B.add(ue),ue}function T(B,F,k,O,q,W=8,Y=1.2,ue="#325b5b"){let N=document.createElement("canvas");N.width=1024,N.height=192;let L=N.getContext("2d");L.fillStyle="#f8f8f2",L.fillRect(0,0,1024,192),L.fillStyle=ue,L.textAlign="center",L.textBaseline="middle",L.font='700 72px "Malgun Gothic",sans-serif',L.fillText(F,512,96,970);let $=new Kt(N);$.colorSpace=qe,p.push($);let ae=new Nt(W,Y);d.push(ae);let G=new Re(ae,new at({map:$,side:Ut}));return G.position.set(k,O,q),B.add(G),G}function C(B,F,k,O=5,q=2,W=0){g(B,"#fafaf6",F,1.65,k,O,.16,q,!0,W),g(B,"#b9c1c1",F,1.1,k+.65,O-.2,.85,.08);for(let Y of[-1,1])for(let ue of[-1,1])g(B,"#818e91",F+Y*(O/2-.2),.8,k+ue*(q/2-.2),.08,1.55,.08),x(B,"#39434a",F+Y*(O/2-.2),.08,k+ue*(q/2-.2),.09,.1)}function S(B,F,k,O=0){let q=new Ge;q.position.set(F,0,k),q.rotation.y=O,B.add(q),g(q,"#353e45",0,.88,0,1.1,.18,1),g(q,"#2e3a41",0,1.5,-.47,1.1,1.15,.12);for(let W=-3;W<=3;W++)g(q,"#637277",W*.13,1.5,-.4,.025,.9,.02);x(q,"#899397",0,.46,0,.06,.8);for(let W=0;W<5;W++){let Y=W*Math.PI*2/5,ue=g(q,"#3c474c",Math.sin(Y)*.25,.17,Math.cos(Y)*.25,.08,.07,.65);ue.rotation.y=Y,x(q,"#28383d",Math.sin(Y)*.52,.1,Math.cos(Y)*.52,.1,.12)}for(let W of[-1,1])g(q,"#36474c",W*.63,1.2,0,.12,.1,.8),g(q,"#536368",W*.6,1,0,.07,.5,.07)}function b(B,F,k){g(B,"#243a44",F,2.35,k,1.7,1.05,.12),g(B,"#85b4ba",F,2.35,k+.07,1.5,.85,.02),g(B,"#5b7077",F,1.9,k,.12,.5,.12),g(B,"#586971",F,1.76,k,.8,.05,.45),g(B,"#738587",F,1.76,k+.5,1.1,.04,.4)}function R(B,F,k,O,q){g(B,"#e4ddca",F,1.8,k,3.6,3.6,1.15,!0,O);for(let W of[.4,1.4,2.4]){g(B,"#b6a488",F,W,k+.61,3.5,.1,1.2);for(let Y=0;Y<7;Y++)g(B,Y%3?q:"#f8f2dc",F-1.4+Y*.45,W+.42,k+.65,.3,.75,.5)}}function E(B,F,k){x(B,"#eee9db",F,.45,k,.5,.9),x(B,"#627654",F,1.2,k,.06,1.8);for(let O=0;O<5;O++){let q=O*2.4,W=new Re(new Vt(.6,8,6),_(O%2?"#7da387":"#99b58b"));W.position.set(F+Math.sin(q)*.35,1.7+O*.16,k+Math.cos(q)*.3),W.scale.set(.8,1.1,.55),B.add(W)}}function U(B,F,k,O,q,W,Y){let ue=new Ge;ue.name="collectible-document",ue.position.set(O,W,q),ue.userData.document={room:F.id,index:k},B.add(ue),g(ue,F.color,0,0,0,1,.13,.75),g(ue,"#fffdf1",0,.09,.03,.86,.025,.6);for(let L=0;L<3;L++)g(ue,"#a6b4b0",-.04,.108,-.16+L*.14,.58,.008,.022);let N=new Re(new Wt(.72,.025,6,28),new at({color:"#ffdc80",transparent:!0,opacity:.7}));N.rotation.x=-Math.PI/2,N.position.y=.15,ue.add(N),o.push({room:F.id,floor:F.floor,zone:F.zone,index:k,mesh:ue,x:O,z:q,approach:Y,y:W})}for(let B=0;B<i;B++){let F=new Ge;F.position.y=B*Ss,F.name="floor-"+B,a.add(F),l.push(F),g(F,"#c4c8c4",0,-.22,1,49,.45,28),g(F,"#ebece6",0,.02,1,48,.06,27);for(let k=-24;k<=24;k+=3)g(F,"#d5dad4",k,.055,1,.022,.015,27);for(let k=-12;k<=14;k+=3)g(F,"#d5dad4",0,.055,k,48,.015,.022);g(F,"#e3e7e0",0,2.55,-13,48,5.1,.22,!0,B),g(F,"#d6dfd7",-24,2.55,1,.22,5.1,28,!0,B),g(F,"#d6dfd7",24,2.55,1,.22,5.1,28,!0,B),g(F,"#e4e7df",0,2.55,-3,.25,5.1,20,!0,B),g(F,"#c5d6ce",0,.07,10.5,48,.035,6),g(F,"#719a8c",0,.08,13,48,.02,.12);for(let k of s.filter(O=>O.floor===B)){let O=k.side?12:-12;for(let W of[-1,1])g(F,k.color,O+W*7,.6,7,10,1.2,.18,!0,B);for(let W of[-1,1])g(F,"#617e7b",O+W*2,2.4,7,.14,4.8,.2);g(F,"#617e7b",O,4.8,7,4.2,.14,.2);let q=g(F,"#8dafb0",O-1.86,2.25,5.4,.12,4.4,3);q.userData.roomDoor=k.id,T(F,k.name,O,5.4,7.1,8,1.05),T(F,k.name,O,4,-12.85,10,1.25),h.push({room:k.id,floor:B,zone:k.zone,x:O,z:7.7,target:{x:O,z:3.5}});for(let W of[O-6,O+6]){g(F,"#d9dfd9",W,5.7,-6,5,.13,3).userData.ceiling=!0;let Y=g(F,"#ffffff",W,5.61,-6,4.7,.05,2.7);Y.userData.ceiling=!0,Y.material=new at({color:"#fffdf0",side:Ut})}if(g(F,"#e9eae1",O,5.9,-12,23,.2,1.4).userData.ceiling=!0,g(F,"#c3cecb",O,4.3,-12.78,4.8,.2,.08),k.id==="meeting"){C(F,O-5,-4,2,10,B),C(F,O+5,-4,2,10,B),C(F,O,-9,12,2,B);for(let Y of[-7,-4,-1])S(F,O-7,Y,-Math.PI/2),S(F,O+7,Y,Math.PI/2);for(let Y of[O-3,O,O+3])S(F,Y,-11,0);g(F,"#3a5359",O+9,2.8,-8,4.7,3.2,.16),g(F,"#eff5ed",O+9,2.8,-7.9,4.4,2.9,.02),T(F,"SIA \xB7 \uD68C\uC758",O+9,3,-7.85,3.8,.8),g(F,"#d4dada",O,5.25,-1,1.3,.4,1),x(F,"#657c7b",O,5.7,-1,.04,.7),g(F,"#6fa4a3",O,5.22,-.47,.35,.2,.04);let W=g(F,"#bdcfca",O-10,2.1,-8,.1,4,6);W.material=new nt({color:"#b8d7d4",transparent:!0,opacity:.28});for(let Y of[-10,-7,-5])g(F,"#839a94",O-9.9,1.8,Y,.05,.12,1.8);R(F,O-9.6,2,B,k.color),E(F,O+9.8,3.7),U(F,k,0,O-5,-3,1.8,{x:O-3.4,z:-3}),U(F,k,1,O-9.6,2.8,1.5,{x:O-9.5,z:4.5})}else{C(F,O-3,-3,5,2,B),S(F,O-3,-5.1,0),b(F,O-3,-3.25),C(F,O+5,-6,4.2,2,B),S(F,O+5,-8,0),b(F,O+5,-6.2),R(F,O-9.5,-9,B,k.color),R(F,O+9.5,2,B,k.color),E(F,O-9,3),g(F,"#f8faf3",O+3,3.25,-12.8,8,2.2,.12),T(F,k.id==="haida"?"H-AIDA":k.id==="challenge"?"AI \xB7 CHALLENGE":k.id==="council"?"SIA \xB7 COUNCIL":k.id==="press"?"SIA \xB7 PRESS":k.id==="personal"?"SIA \xB7 IMPROVEMENT":k.name,O+3,3.5,-12.7,7.5,.85);for(let W=0;W<5;W++)g(F,k.color,O+.3+W*1.2,2.8,-12.6,.8,.13,.04);if(k.id==="server"||k.id==="control")for(let W=0;W<3;W++){g(F,"#283e4b",O-8+W*2.4,2.3,-10,1.8,3.8,.7);for(let Y=0;Y<5;Y++)g(F,k.id==="control"?"#66b2b4":"#8dc09c",O-8+W*2.4,1+Y*.55,-9.6,1.4,.12,.04)}if((k.group==="\uC7AC\uC815\uAD6D"||k.group==="\uC790\uCE58\uD589\uC815\uAD6D")&&(g(F,k.color,O+4,1.1,-10,8,2.2,1.2,!0,B),T(F,"\uC548\uB0B4 \xB7 "+k.name,O+4,1.8,-9.35,6,.7)),k.id==="personal"&&(g(F,"#94aca0",O-7,1,0,3,1.3,1.7,!0,B),g(F,"#b7c7b5",O-7,1.6,-.7,3,.7,.3),x(F,"#c8b48f",O-3,.8,2,1,.12),x(F,"#8e947f",O-3,.4,2,.06,.8)),k.id==="press"&&(g(F,"#263d49",O-8,2.2,-10,2.5,1.7,.15),T(F,"NEWS",O-8,2.2,-9.9,2,.6)),k.id==="challenge")for(let W=0;W<3;W++)g(F,["#e4b16d","#89b4a0","#b0a5cc"][W],O+7+W*.7,1.9,-6,.4,.4,.4);U(F,k,0,O-3,-2.7,1.8,{x:O-3,z:-.9}),U(F,k,1,O+9.5,2.8,1.5,{x:O+9.5,z:4.5})}}g(F,"#829994",0,.09,11,3.7,.12,3.2),T(F,"\u2195  "+sn(e,B),0,1.5,12.3,3,1);for(let k of[-1.8,1.8])g(F,"#b3c5ba",k,1.2,11,.12,2.4,3.2);if(T(F,n.short+" \xB7 "+sn(e,B),0,6.5,-13,15,1.2,"#315e58"),Ui(e,B).length>1)for(let k of[-1,1]){let O=g(F,"#639990",k*21.8,.12,11.2,2.1,.12,3.2);O.userData.zoneStep=k,T(F,k<0?"\uC774\uC804 \uAD6C\uC5ED":"\uB2E4\uC74C \uAD6C\uC5ED",k*20.8,2.2,12.3,4.6,.8)}}function A(B,F=!1){l.forEach((k,O)=>{k.visible=F||O===B,k.position.y=F?O*Ss:0,k.traverse(q=>{q.userData.ceiling&&(q.visible=!F)})}),a.position.set(0,0,0)}function M(B,F=[]){m=B;for(let k of o)k.id=Dc(B,k.room,k.index),k.mesh.visible=!F.includes(k.id),k.mesh.userData.documentId=k.id,k.mesh.traverse(O=>O.userData.documentId=k.id)}function P(B){for(let F of o)F.mesh.visible&&(F.mesh.children.at(-1).rotation.z=B*.7,F.mesh.children.at(-1).material.opacity=.45+Math.sin(B*2)*.18)}function I(){let B=new Set,F=new Set,k=new Set;a.traverse(O=>{if(O.geometry&&B.add(O.geometry),O.material)for(let q of Array.isArray(O.material)?O.material:[O.material])F.add(q),q.map&&k.add(q.map)}),B.forEach(O=>O.dispose()),F.forEach(O=>O.dispose()),k.forEach(O=>O.dispose()),a.removeFromParent()}return{root:a,floors:l,obstacles:c,targets:o,roomDoors:h,setFloor:A,setBuilding:M,animate:P,dispose:I,allowed:(B,F,k)=>Uc(B,F,c[k]),spawn:{x:-12,z:3.5}}}var fe=r=>document.getElementById(r),Ts=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);document.body.classList.add("welcome");fe("reload").onclick=()=>location.reload();try{Ym()}catch(r){fe("welcome").hidden=!0,fe("error").hidden=!1,fe("error-text").textContent=r.message,console.error(r)}function Ym(){let r;try{r=localStorage}catch{r={getItem:()=>null,setItem:()=>{throw Error("Storage unavailable")}}}let e=Gd(r),t=new mr,n=new mr,i=new mt(47,1,.1,1800);t.name="hwaseong-outdoors",n.name="sia-interior",t.background=new Oe("#c5e2df"),t.fog=new Ta("#d3e5d9",.0011/bt),n.background=new Oe("#dbe4d7");let s;try{s=new fr({canvas:fe("world"),antialias:!0,powerPreference:"low-power"}),s.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),s.outputColorSpace=qe,s.toneMapping=Gl,s.toneMappingExposure=1.12,s.shadowMap.enabled=!0,s.shadowMap.type=kl,s.shadowMap.autoUpdate=!1}catch(v){s=null,console.warn("2D fallback:",v.message)}function a(v,H){v.add(new ps(H?"#fffdf2":"#fff5db","#a0b298",H?2.9:2));let Z=new Ci("#fff5dc",H?1.5:2);Z.position.set(-40,80,60),H||Z.position.multiplyScalar(bt),Z.castShadow=!!s,Z.shadow.mapSize.set(1024,1024),Object.assign(Z.shadow.camera,{left:H?-35:-140*bt,right:H?35:140*bt,top:H?35:130*bt,bottom:H?-35:-130*bt,near:1,far:300*bt}),v.add(Z)}a(t,!1),a(n,!0);let l=Td(t,r),c=Ud("koriyo"),o=zc(n),h={};c.root.scale.setScalar(.65),t.add(c.root);let u=c.root.position,d=Er.map(v=>{let H=l.doors.find(Z=>Z.key===v.key);if(!H)throw Error("\uAC74\uBB3C \uC785\uAD6C \uB204\uB77D: "+v.name);return{...v,point:H}}),p=l.safeSpawn({x:d[0].point.x+3,z:d[0].point.z+3});u.set(p.x,0,p.z);let f=null,y=0,m=0,_=!1,g=!1,x=!1,T=!1,C=31,S=.12,b=.95,R=0,E=0,U=0,A=0,M=0,P=!1,I=null,B=[],F=null,k=null,O=null,q=0,W=!1,Y={x:u.x,z:u.z},ue=31,N=new z(0,0,-3),L=new Set,$={x:0,y:0},ae=fe("panel"),G=fe("panel-body"),oe=new Ha,K=new pe,J=new z,te=d.map(v=>Me(v.name,"building-label",()=>Q(v))),ce=[],le=[],D=()=>gn(f?.id||"gibae"),he=v=>D().find(H=>H.id===v),ne=v=>h[v]??0;function se(){[...ce,...le].forEach(v=>v.remove()),ce=o.targets.map(v=>Me("\u25A4 "+he(v.room).docs[v.index][0],"document-label",()=>pt(v))),le=o.roomDoors.map(v=>Me(he(v.room).name,"room-label",()=>Fe(v.room)))}function de(){o.dispose(),o=zc(n,f?.id||"gibae",h),o.setBuilding(f?.id||"gibae",e.found),o.setFloor(y,x),se(),s&&(s.shadowMap.needsUpdate=!0)}se();function Me(v,H,Z){let j=document.createElement("button");return j.className="scene-label "+H,j.textContent=v,j.onclick=Z,j.hidden=!0,fe("labels").append(j),j}function _e(v){fe("toast").textContent=v,fe("toast").hidden=!1,clearTimeout(q),q=setTimeout(()=>fe("toast").hidden=!0,3300)}function Te(){e.building=f?.id||null,e.floor=y,e.zone=m;try{r.setItem(Nc,JSON.stringify(e))}catch{W||(W=!0,_e("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC9C4\uD589 \uAE30\uB85D\uC744 \uC800\uC7A5\uD560 \uC218 \uC5C6\uC5B4\uC694."))}}function Ee(){L.clear(),$.x=$.y=0,fe("stick").style.transform="",Rr?.release()}function Ae(){let v=e.found.length;if(fe("count").textContent=v,fe("progress").style.width=v/Jt.length*100+"%",f){o.setBuilding(f.id,e.found);let H=Jt.filter(j=>j.building===f.id),Z=H.filter(j=>e.found.includes(j.id)).length;fe("task-title").textContent=Z===H.length?"\uC774 \uAC74\uBB3C\uC758 \uBB38\uC11C\uB97C \uBAA8\uB450 \uCC3E\uC558\uC5B4\uC694!":f.short+" \uBB38\uC11C "+Z+" / "+H.length,fe("task-detail").textContent=x?"\uAC01 \uCE35\uC758 \uC120\uD0DD \uAD6C\uC5ED\uC744 \uD3BC\uCCD0\uBD05\uB2C8\uB2E4. \uCE35 \uBC84\uD2BC\uC73C\uB85C \uB3CC\uC544\uAC00\uC138\uC694.":F?"\uCF54\uB9AC\uC694\uAC00 \uC120\uD0DD\uD55C \uC7A5\uC18C\uB85C \uC774\uB3D9 \uC911\uC774\uC5D0\uC694.":"\uBE5B\uB098\uB294 \uBB38\uC11C\uB97C \uB204\uB974\uAC70\uB098 \uAC00\uAE4C\uC774\uC5D0\uC11C E\uB97C \uB20C\uB7EC\uC694."}else fe("task-title").textContent=v===Jt.length?"SIA \uBB38\uC11C \uD0D0\uD5D8\uC744 \uC644\uC131\uD588\uC5B4\uC694!":"\uAC74\uBB3C \uC548\uC758 \uC774\uC57C\uAE30\uB97C \uCC3E\uC544\uBCF4\uC138\uC694",fe("task-detail").textContent="\uAC74\uBB3C \uC774\uB984\uC744 \uB204\uB974\uAC70\uB098 \uC785\uAD6C\uC5D0\uC11C \uB4E4\uC5B4\uAC00\uC138\uC694."}function Ce(){f?(k=Vd(u.x,u.z,y,f.id,m),fe("location").textContent=f.name,fe("room-name").textContent=x?"\uCE35 \uD3BC\uCCD0\uBCF4\uAE30":sn(f.id,y)+" \xB7 "+(k?.name||"\uC5F0\uACB0 \uBCF5\uB3C4")):(fe("location").textContent="\uD654\uC131\uC2DC \uC9C0\uB3C4",fe("room-name").textContent=l.region(u.x,u.z).split(" \xB7 ")[0])}function ze(v,H="SIA COMPANY"){Ee(),B=[],F=null,g=!0,fe("panel-title").textContent=v,fe("panel-kicker").textContent=H,G.replaceChildren(),ae.open||ae.showModal()}function tt(){ae.close(),g=!1,Ee()}fe("panel-close").onclick=tt,ae.addEventListener("close",()=>{g=!1,Ee()}),ae.addEventListener("click",v=>{if(v.target===ae){let H=ae.getBoundingClientRect();(v.clientX<H.left||v.clientX>H.right||v.clientY<H.top||v.clientY>H.bottom)&&tt()}});function Pe(){if(fe("floor-tools").hidden=fe("exit").hidden=fe("zone-tools").hidden=!f,fe("explore").innerHTML=f?"<span>\u25A5</span><b>\uBD80\uC11C\xB7\uBC29 \uCC3E\uAE30</b>":"<span>\u2316</span><b>\uAC74\uBB3C \uCC3E\uAE30</b>",fe("view").textContent=T?"\uBCF5\uADC0":"\uC804\uCCB4",fe("view").setAttribute("aria-pressed",String(T)),document.body.classList.toggle("dollhouse",x),document.body.classList.toggle("indoors",!!f),f){fe("floor-tools").innerHTML=f.levels.map((Z,j)=>`<button data-floor="${j}" aria-pressed="${!x&&j===y}">${Z}</button>`).join("")+'<button id="all-floors" aria-pressed="'+x+'" aria-label="\uAC74\uBB3C \uC804\uCCB4 \uCE35 \uD3BC\uCCD0\uBCF4\uAE30">\u25A5</button>',document.querySelectorAll("[data-floor]").forEach(Z=>Z.onclick=()=>X(Number(Z.dataset.floor))),fe("all-floors").onclick=Se;let v=Ui(f.id,y),H=eo(f.id,y,m).map(Z=>Z.name).join(" \xB7 ");fe("zone-tools").innerHTML='<button id="zone-prev" aria-label="\uC774\uC804 \uBD80\uC11C \uAD6C\uC5ED" '+(m===v[0]?"disabled":"")+">\uC774\uC804</button><span>"+sn(f.id,y)+" \xB7 "+(m+1)+" / "+v.length+" \uAD6C\uC5ED<small>"+Ts(H)+'</small></span><button id="zone-next" aria-label="\uB2E4\uC74C \uBD80\uC11C \uAD6C\uC5ED" '+(m===v.at(-1)?"disabled":"")+">\uB2E4\uC74C</button>",fe("zone-prev").onclick=()=>ee(m-1),fe("zone-next").onclick=()=>ee(m+1),fe("zone-tools").hidden=x||v.length<=1}fe("context-action").hidden=!0,Ae(),Ce()}function We(v){tt(),Ee(),B=[],F=null,Y={x:v.point.x,z:v.point.z},f||(ue=Math.min(C,45)),f=v,y=v.entryFloor,m=0,h={},x=!1,T=!1,de(),n.add(c.root),u.set(o.spawn.x,0,o.spawn.z),C=38,S=.04,b=1.03,c.root.visible=!0,Pe(),Te(),s&&(s.shadowMap.needsUpdate=!0),_e(v.name+" \xB7 \uD68C\uC758\uC2E4\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694.")}function w(){if(!f)return;Ee(),B=[],F=null,t.add(c.root);let v=l.safeSpawn(Y);u.set(v.x,0,v.z),f=null,x=!1,T=!1,c.root.visible=!0,C=ue,S=.12,b=.95,Pe(),Te(),s&&(s.shadowMap.needsUpdate=!0)}function X(v){!f||v<0||v>=f.levels.length||(Ee(),B=[],F=null,y=v,m=ne(v),x=!1,T=!1,o.setFloor(v),c.root.visible=!0,u.set(0,0,11),C=42,S=0,b=1.05,Pe(),Te(),s&&(s.shadowMap.needsUpdate=!0))}function ee(v){!f||!Ui(f.id,y).includes(v)||(Ee(),B=[],F=null,m=v,h[y]=v,x=!1,T=!1,de(),c.root.visible=!0,u.set(0,0,11),C=42,S=0,b=1.05,Pe(),Te())}function Se(){if(f){if(x){X(y);return}Ee(),B=[],F=null,x=!0,o.setFloor(y,!0),c.root.visible=!1,T=!1,S=.08,b=.38,C=ve(),Pe(),s&&(s.shadowMap.needsUpdate=!0)}}function ve(){let v=(f.levels.length-1)*Ss+7,H=innerWidth/innerHeight;return Math.max(65,Math.hypot(v,28)/(2*Math.tan(i.fov*Math.PI/360))*1.24,52/(2*Math.tan(i.fov*Math.PI/360)*H)*1.2)}function ie(){if(!s)return 310*bt;let v=Math.tan(i.fov*Math.PI/360),H=innerWidth/innerHeight,Z=Ie.width*Ie.scale/2,j=Ie.height*Ie.scale/2;return Math.max(Z/(v*H)+j*Math.cos(1.2),j*Math.sin(1.2)/v+j*Math.cos(1.2))*1.25}function ge(){return Math.max(600,ie()*1.4)}function Q(v){if(!_)return;ze(v.name,"VISIT \xB7 "+v.subtitle);let H=e.found.filter(Z=>Z.startsWith(v.id+":")).length;G.innerHTML=`<div class="completion"><strong>${v.icon} ${H}<small> / ${gn(v.id).length*2}</small></strong><p>${v.levels.length}\uAC1C \uCE35, ${gn(v.id).length}\uAC1C \uBD80\uC11C\xB7\uC5C5\uBB34\uBC29\uC5D0 \uBB38\uC11C\uAC00 \uB193\uC5EC \uC788\uC5B4\uC694.</p></div><p class="intro-text">\uBB38\uC744 \uC5F4\uBA74 \uD68C\uC758\uC2E4\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uCF54\uB9AC\uC694\uB97C \uC6C0\uC9C1\uC5EC \uCC45\uC0C1\uACFC \uCC45\uC7A5\uC744 \uC0B4\uD3B4\uBCF4\uACE0, \uBE5B\uB098\uB294 \uBB38\uC11C\uB97C \uCC3E\uC544\uBCF4\uC138\uC694.</p><div class="button-row"><button class="primary" id="enter-building">\uAC74\uBB3C \uB4E4\uC5B4\uAC00\uAE30</button><button class="secondary" id="go-entrance">\uC785\uAD6C\uB85C \uC774\uB3D9</button></div><p class="notice">\uC678\uAD00\uC740 \uC81C\uACF5\uB41C \uC0AC\uC9C4\uC744 \uBC18\uC601\uD588\uC2B5\uB2C8\uB2E4. \uBD80\uC11C\uBA85\xB7\uCE35\uC218\uB294 \uACF5\uC2DD \uC548\uB0B4\uB97C \uCC38\uACE0\uD558\uACE0, \uBC29\uACFC \uD1B5\uB85C\uB294 \uAC8C\uC784\uC6A9\uC73C\uB85C \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4.</p>`,fe("enter-building").onclick=()=>We(v),fe("go-entrance").onclick=()=>{tt(),f&&w();let Z=l.safeSpawn(v.point);u.set(Z.x,0,Z.z),T=!1,C=30,Pe(),_e(v.name+" \uC785\uAD6C \xB7 \uB4E4\uC5B4\uAC00\uAE30 \uBC84\uD2BC\uC744 \uB20C\uB7EC\uBCF4\uC138\uC694.")}}function Ne(){ze("\uC5B4\uB290 \uAC74\uBB3C\uB85C \uAC08\uAE4C\uC694?","HWASEONG \xB7 4 BUILDINGS"),G.innerHTML=d.map(v=>`<button class="building-card" data-building="${v.id}"><span class="building-icon">${v.icon}</span><span class="building-copy"><b>${v.name}</b><small>${v.subtitle}</small></span><em>${e.found.filter(H=>H.startsWith(v.id+":")).length} / ${gn(v.id).length*2}</em></button>`).join("")+'<p class="notice">\uAE30\uC874 \uD654\uC131\uC2DC \uAC8C\uC784 \uC9C0\uD615\uC744 \uD65C\uC6A9\uD569\uB2C8\uB2E4. \uC704\uCE58\xB7\uAC70\uB9AC\xB7\uAC74\uBB3C\uC740 \uAC8C\uC784\uC6A9 \uBC30\uCE58\uC774\uBA70 \uC2E4\uC81C \uAE38 \uCC3E\uAE30\uC6A9\uC774 \uC544\uB2D9\uB2C8\uB2E4.</p>',G.querySelectorAll("[data-building]").forEach(v=>v.onclick=()=>Q(d.find(H=>H.id===v.dataset.building)))}function Ve(){if(!f)return Ne();ze(f.short+" \xB7 \uBD80\uC11C\xB7\uBC29 \uCC3E\uAE30",gn(f.id).length+" ROOMS"),G.innerHTML='<label class="search-label" for="room-search">\uBD80\uC11C\xB7\uBC29 \uAC80\uC0C9</label><input id="room-search" type="search" placeholder="\uBD80\uC11C \uC774\uB984\uC744 \uC785\uB825\uD558\uC138\uC694" autocomplete="off"><div class="tabs" id="room-filters"><button data-room-floor="all" class="active">\uBAA8\uB4E0 \uCE35</button>'+f.levels.map((Z,j)=>`<button data-room-floor="${j}">${Z}</button>`).join("")+'</div><p id="room-results" role="status"></p><div id="room-list"></div><p class="notice">\uACF5\uC2DD \uBD80\uC11C\uBA85\uACFC \uCCAD\uC0AC \uC548\uB0B4\uB97C \uCC38\uACE0\uD588\uC2B5\uB2C8\uB2E4. \uBC29\xB7\uAD6C\uC5ED\uC740 \uD0D0\uD5D8\uC744 \uC704\uD55C \uAC00\uC0C1 \uBC30\uCE58\uC774\uBA70 \uC678\uBD80 \uC18C\uC7AC \uBD80\uC11C\uB294 \uAD50\uB958 \uACF5\uAC04\uC73C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4. \uC774\uB984\uC744 \uB204\uB974\uBA74 \uD574\uB2F9 \uAD6C\uC5ED\uC758 \uBCF5\uB3C4\uC5D0\uC11C \uCD9C\uBC1C\uD574 \uBB38\uC73C\uB85C \uAC78\uC5B4\uAC11\uB2C8\uB2E4.</p><p class="source-links"><a href="'+Ic.floors+'" target="_blank" rel="noopener">\uACF5\uC2DD \uCCAD\uC0AC \uC548\uB0B4</a> \xB7 <a href="'+Ic.organization+'" target="_blank" rel="noopener">\uACF5\uC2DD \uC870\uC9C1\uB3C4</a></p>';let v="all";function H(){let Z=fe("room-search").value.replace(/\s/g,"").toLowerCase(),j=D().filter(re=>(v==="all"||re.floor===Number(v))&&(re.name+re.group).replace(/\s/g,"").toLowerCase().includes(Z));fe("room-results").textContent=j.length+"\uAC1C \uBD80\uC11C\xB7\uC5C5\uBB34\uBC29",fe("room-list").innerHTML=j.map(re=>{let xe=e.found.filter(me=>me.startsWith(f.id+":"+re.id+":")).length;return`<button class="room-card" data-room="${re.id}"><span>${re.icon}</span><div><b>${sn(f.id,re.floor)} \xB7 ${re.name}</b><small>${re.group} \xB7 ${re.zone+1}\uAD6C\uC5ED<br>${re.location}</small></div><em>${xe} / 2</em></button>`}).join("")||'<p class="empty-result">\uAC80\uC0C9\uB41C \uBD80\uC11C\uAC00 \uC5C6\uC5B4\uC694. \uB2E4\uB978 \uC774\uB984\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694.</p>',G.querySelectorAll("[data-room]").forEach(re=>re.onclick=()=>{let xe=re.dataset.room;tt(),Fe(xe)})}fe("room-search").oninput=H,G.querySelectorAll("[data-room-floor]").forEach(Z=>Z.onclick=()=>{v=Z.dataset.roomFloor,G.querySelectorAll("[data-room-floor]").forEach(j=>j.classList.toggle("active",j===Z)),H()}),H()}function Fe(v){let H=D().find(re=>re.id===v);if(!f||!H||g)return;(x||H.floor!==y)&&X(H.floor),H.zone!==m&&ee(H.zone);let Z=o.roomDoors.find(re=>re.room===v),j=Oc(u,Z.target,o.obstacles[y]);if(!j.length&&Math.hypot(u.x-Z.target.x,u.z-Z.target.z)>.8)return _e("\uC774\uB3D9 \uACF5\uAC04\uC744 \uC870\uAE08 \uD655\uBCF4\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC\uC8FC\uC138\uC694.");B=j,F={type:"room",id:v},T=!1,C=34,Ae()}function pt(v){if(!_||!f||g||e.found.includes(v.id)||v.floor!==y||x)return;if(Math.hypot(u.x-v.approach.x,u.z-v.approach.z)<2)return oi(v);let H=Oc(u,v.approach,o.obstacles[y]);if(!H.length)return _e("\uCC45\uC0C1 \uC548\uCABD \uD1B5\uB85C\uB85C \uC870\uAE08 \uC774\uB3D9\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC\uBCF4\uC138\uC694.");B=H,F={type:"document",id:v.id},T=!1,C=33,Ae()}function Xt(v,H=!1){ze(H?"\uC0C8 \uBB38\uC11C\uB97C \uCC3E\uC558\uC5B4\uC694!":"\uC218\uC9D1\uD55C \uBB38\uC11C","DOCUMENT ARCHIVE"),G.innerHTML=`<div class="doc-cover"><small>HWASEONG SIA COMPANY</small><h3>${Ts(v.title)}</h3><p>${v.buildingName} \xB7 ${sn(v.building,v.floor)} ${v.roomName}</p></div><div class="doc-detail"><p>${Ts(v.intro)}</p><ul>${v.steps.map(Z=>"<li>"+Ts(Z)+"</li>").join("")}</ul></div><div class="button-row"><button id="continue" class="primary">${H?"\uACC4\uC18D \uCC3E\uC544\uBCF4\uAE30":"\uD0D0\uD5D8\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30"}</button><button id="archive-back" class="secondary">\uBB38\uC11C\uD568</button></div><p class="notice">\uAC8C\uC784\uC744 \uC704\uD55C \uAC00\uC0C1 \uBB38\uC11C\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD589\uC815 \uBB38\uC11C\uB098 \uBE44\uACF5\uAC1C \uC5C5\uBB34 \uC790\uB8CC\uAC00 \uC544\uB2D9\uB2C8\uB2E4.</p>`,fe("continue").onclick=tt,fe("archive-back").onclick=an}function oi(v){return!f||x||v.floor!==y||Math.hypot(u.x-v.approach.x,u.z-v.approach.z)>2.3||!Hd(e,v.id)?!1:(B=[],F=null,v.mesh.visible=!1,Ae(),Te(),Xt(Jt.find(H=>H.id===v.id),!0),!0)}function an(){ze("SIA \uBB38\uC11C\uD568","YOUR DOCUMENT COLLECTION");let v="all";G.innerHTML=`<div class="completion"><strong>${e.found.length}<small> / ${Jt.length}</small></strong><p>${e.found.length===Jt.length?"\uBAA8\uB4E0 \uBB38\uC11C\uB97C \uBAA8\uC558\uC5B4\uC694. SIA \uAE30\uB85D \uD0D0\uD5D8\uAC00\uAC00 \uB418\uC5C8\uC5B4\uC694!":"\uCC3E\uC740 \uBB38\uC11C\uB294 \uC5B8\uC81C\uB4E0 \uB2E4\uC2DC \uD3BC\uCCD0\uBCFC \uC218 \uC788\uC5B4\uC694."}</p></div><div class="tabs"><button class="active" data-filter="all">\uC804\uCCB4</button>${Er.map(Z=>`<button data-filter="${Z.id}">${Z.short}</button>`).join("")}</div><div id="archive-list"></div><p class="notice">\uC9C4\uD589 \uAE30\uB85D\uC740 \uD604\uC7AC \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uC790\uB3D9 \uC800\uC7A5\uB429\uB2C8\uB2E4.</p>`;function H(){let Z=Jt.filter(j=>v==="all"||j.building===v);fe("archive-list").innerHTML=Z.map(j=>{let re=e.found.includes(j.id);return`<button class="doc-card ${re?"":"locked"}" data-document="${j.id}"><span class="doc-icon">${re?"\u25A4":"\u25C7"}</span><span><b>${Ts(j.title)}</b><small>${j.buildingName} \xB7 ${sn(j.building,j.floor)} ${j.roomName} \xB7 ${re?"\uC218\uC9D1 \uC644\uB8CC":"\uC544\uC9C1 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694"}</small></span></button>`}).join(""),G.querySelectorAll("[data-document]").forEach(j=>j.onclick=()=>{let re=Jt.find(xe=>xe.id===j.dataset.document);e.found.includes(re.id)?Xt(re):_e(re.buildingName+" "+sn(re.building,re.floor)+" "+re.roomName+"\uC5D0\uC11C \uCC3E\uC544\uBCF4\uC138\uC694.")})}G.querySelectorAll("[data-filter]").forEach(Z=>Z.onclick=()=>{v=Z.dataset.filter,G.querySelectorAll("[data-filter]").forEach(j=>j.classList.toggle("active",j===Z)),H()}),H()}function ws(){ze("\uB098\uC758 SIA \uD0D0\uD5D8","MENU & CONTROLS"),G.innerHTML='<div class="button-row"><button id="menu-buildings" class="primary">\uAC74\uBB3C \uCC3E\uAE30</button><button id="menu-archive" class="secondary">\uBB38\uC11C\uD568</button></div>'+[["\uC774\uB3D9","\uC870\uC791\uD310 \xB7 WASD \xB7 \uBC29\uD5A5\uD0A4"],["\uB2EC\uB9AC\uAE30","Shift \uD0A4"],["\uC785\uC7A5\xB7\uBB38\uC11C \uC218\uC9D1","\uC0B4\uD3B4\uBCF4\uAE30 \xB7 E \uD0A4"],["\uBB38\uC11C\uB85C \uAC78\uC5B4\uAC00\uAE30","\uBE5B\uB098\uB294 \uBB38\uC11C\uB098 \uC774\uB984 \uD074\uB9AD"],["\uBC29\uC73C\uB85C \uC774\uB3D9","\uBC29 \uB458\uB7EC\uBCF4\uAE30 \xB7 \uBB38 \uC774\uB984 \uD074\uB9AD"],["\uCE35 \uC774\uB3D9","\uC624\uB978\uCABD \uCE35 \uBC84\uD2BC \xB7 \uC22B\uC790 \uD0A4"],["\uBD80\uC11C \uAD6C\uC5ED","\uC544\uB798 \uC774\uC804\xB7\uB2E4\uC74C \uAD6C\uC5ED \xB7 \uBD80\uC11C \uAC80\uC0C9"],["\uAC74\uBB3C \uC804\uCCB4 \uBCF4\uAE30","\uC624\uB978\uCABD \u25A5 \uBC84\uD2BC"],["\uBC14\uAE65\uC73C\uB85C \uB098\uAC00\uAE30","\u2197 \uBC16\uC73C\uB85C \uBC84\uD2BC"],["\uCE74\uBA54\uB77C","\uB4DC\uB798\uADF8 \uD68C\uC804 \xB7 \uB450 \uC190\uAC00\uB77D / \uD720 \uD655\uB300"]].map(([v,H])=>`<div class="help-row"><b>${v}</b><span>${H}</span></div>`).join("")+(s?"":'<p class="reduced-notice">\uD604\uC7AC \uD658\uACBD\uC5D0\uC11C\uB294 2D \uD654\uBA74\uC73C\uB85C \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4. \uC774\uB3D9\uACFC \uBB38\uC11C \uC218\uC9D1\uC740 \uADF8\uB300\uB85C \uC774\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.</p>')+'<p class="notice">\uD654\uC131 SIA \uCEF4\uD37C\uB2C8\uB294 \uAC00\uC0C1\uC758 \uBB38\uC11C \uD0D0\uD5D8 \uAC8C\uC784\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uC778\uBB3C\uC774\uB098 \uBE44\uACF5\uAC1C \uBB38\uC11C\uB97C \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p><p><a href="https://tkooya-09.github.io/#game">AI \uC791\uC5C5\uC2E4\uB85C \uB3CC\uC544\uAC00\uAE30 \u2197</a></p>',fe("menu-buildings").onclick=Ne,fe("menu-archive").onclick=an}function Oi(){if(!_||g)return;if(x){X(y);return}if(!f){let Z=d.reduce((j,re)=>Math.hypot(j.point.x-u.x,j.point.z-u.z)<Math.hypot(re.point.x-u.x,re.point.z-u.z)?j:re);Math.hypot(u.x-Z.point.x,u.z-Z.point.z)<4?We(Z):Ne();return}if(u.z>8&&Math.abs(u.x)>20&&Ui(f.id,y).length>1){ee(m+(u.x<0?-1:1));return}let v=o.targets.filter(Z=>Z.floor===y&&!e.found.includes(Z.id));if(!v.length){_e("\uC774 \uAD6C\uC5ED\uC758 \uBB38\uC11C\uB97C \uBAA8\uB450 \uCC3E\uC558\uC5B4\uC694. \uB2E4\uC74C \uAD6C\uC5ED\uC774\uB098 \uB2E4\uB978 \uCE35\uC744 \uB458\uB7EC\uBCF4\uC138\uC694.");return}let H=v.reduce((Z,j)=>Math.hypot(Z.approach.x-u.x,Z.approach.z-u.z)<Math.hypot(j.approach.x-u.x,j.approach.z-u.z)?Z:j);pt(H)}fe("explore").onclick=()=>f?Ve():Ne(),fe("interact").onclick=fe("context-action").onclick=Oi,fe("collection").onclick=fe("collection-top").onclick=an,fe("menu").onclick=ws,fe("exit").onclick=w,fe("view").onclick=()=>{if(x)return X(y);T=!T,T?(C=f?innerWidth<600?82:65:ie(),S=0,b=1.2,N.set(0,0,-3)):(C=f?33:31,b=.95),Pe()},fe("zoom-in").onclick=()=>C=Math.max(f?17:15,C*.8),fe("zoom-out").onclick=()=>C=Math.min(f?125:ge(),C*1.25);let Rr=Od({canvas:fe("world"),isBlocked:()=>!_||g,onRotate:(v,H)=>{S-=v*.004,b=Math.max(.45,Math.min(1.4,b+H*.003))},isOverview:()=>T&&!f,onPan:(v,H)=>{N.x=Math.max(l.bounds.minX,Math.min(l.bounds.maxX,N.x-v*C/innerHeight)),N.z=Math.max(l.bounds.minZ,Math.min(l.bounds.maxZ,N.z-H*C/innerHeight))},getDistance:()=>C,setDistance:v=>C=Math.max(f?17:15,Math.min(f?125:ge(),v))}),on=null;fe("world").addEventListener("pointerdown",v=>{on={x:v.clientX,y:v.clientY,moved:!1}}),fe("world").addEventListener("pointermove",v=>{on&&Math.hypot(v.clientX-on.x,v.clientY-on.y)>7&&(on.moved=!0)}),fe("world").addEventListener("pointerup",v=>{if(!(!on||on.moved||Rr.suppressClick||g||!_||x)){if(on=null,!s){if(f&&O){let H=(v.clientX-O.ox)/O.s,Z=(v.clientY-O.oy)/O.s,j=o.targets.find(re=>re.floor===y&&!e.found.includes(re.id)&&Math.hypot(H-re.x,Z-re.z)<2.5);j&&pt(j)}return}K.set(v.clientX/innerWidth*2-1,-v.clientY/innerHeight*2+1),oe.setFromCamera(K,i);for(let H of oe.intersectObjects((f?n:t).children,!0)){let Z=H.object.userData.documentId,j=H.object.userData.roomDoor,re=H.object.userData.entryKeys?.[H.instanceId]||H.object.userData.entryKey;if(f&&Z){let xe=o.targets.find(me=>me.id===Z);if(xe){pt(xe);break}}if(f&&j){Fe(j);break}if(!f&&re){let xe=d.find(me=>me.key===re);if(xe){Q(xe);break}}}}});let ln=null;function Cr(v){let H=fe("pad").getBoundingClientRect(),Z=v.clientX-H.left-H.width/2,j=v.clientY-H.top-H.height/2,re=H.width*.33,xe=Math.hypot(Z,j),me=Math.min(1,re/(xe||1));$.x=Z*me/re,$.y=j*me/re,fe("stick").style.transform=`translate(${Z*me}px,${j*me}px)`,B=[],F=null}fe("pad").onpointerdown=v=>{!_||g||x||(ln=v.pointerId,fe("pad").setPointerCapture(v.pointerId),Cr(v))},fe("pad").onpointermove=v=>{v.pointerId===ln&&Cr(v)};function As(){ln=null,$.x=$.y=0,fe("stick").style.transform=""}fe("pad").onpointerup=fe("pad").onpointercancel=fe("pad").onlostpointercapture=As,document.querySelectorAll("[data-move]").forEach(v=>{v.onkeydown=H=>{(H.key===" "||H.key==="Enter")&&(H.preventDefault(),L.add("arrow"+v.dataset.move))},v.onkeyup=v.onblur=()=>L.delete("arrow"+v.dataset.move)}),window.addEventListener("keydown",v=>{if(g||!_||v.target?.matches?.("input,textarea,select"))return;let H=v.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," "].includes(H)&&v.preventDefault(),L.add(H),["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(H)&&(B=[],F=null),v.repeat||(H==="e"&&Oi(),H==="m"&&fe("view").click(),/^[1-6]$/.test(H)&&f&&X(Number(H)-1))}),window.addEventListener("keyup",v=>L.delete(v.key.toLowerCase())),window.addEventListener("blur",Ee),document.addEventListener("visibilitychange",()=>{Ee(),U=0,_&&Te()}),window.addEventListener("pagehide",()=>{_&&Te()}),fe("start").onclick=()=>{_=!0,fe("welcome").hidden=!0,document.body.classList.remove("welcome");let v=d.find(j=>j.id===e.building),H=e.floor,Z=e.zone;v?(We(v),X(H),Ui(v.id,H).includes(Z)&&ee(Z)):s||(T=!0,C=ie(),Pe()),s||_e("\uC774 \uD658\uACBD\uC5D0\uC11C\uB294 2D \uD654\uBA74\uC73C\uB85C \uD0D0\uD5D8\uC744 \uC2DC\uC791\uD574\uC694.")};function li(){i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),x&&f?C=ve():T&&!f&&(C=ie()),s?s.setSize(innerWidth,innerHeight,!1):(fe("world").width=innerWidth,fe("world").height=innerHeight)}window.addEventListener("resize",li),li(),fe("world").addEventListener("webglcontextlost",v=>{v.preventDefault(),P=!0,Ee(),_e("\uD654\uBA74\uC744 \uBCF5\uAD6C\uD558\uACE0 \uC788\uC5B4\uC694. \uC9C4\uD589 \uAE30\uB85D\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4.")}),fe("world").addEventListener("webglcontextrestored",()=>{P=!1,U=0,s&&(s.shadowMap.needsUpdate=!0)});function Es(){if([...te,...ce,...le].forEach(j=>j.hidden=!0),!_||g)return;let v=[];function H(j,re,xe,me,ye,Le){let we,De;if(s){if(J.set(xe,me,ye).project(i),J.z<-1||J.z>1)return;we=(J.x+1)*innerWidth/2,De=(1-J.y)*innerHeight/2}else if(O)if(f)we=O.ox+xe*O.s,De=O.oy+ye*O.s;else{let He=Tn(xe,ye);we=O.ox+He.x*O.s,De=O.oy+He.y*O.s}else return;v.push({button:j,text:re,x:we,y:De,priority:Le})}f&&!x?(o.roomDoors.forEach((j,re)=>{j.floor===y&&H(le[re],he(j.room).name,j.x,5.6,j.z,2)}),o.targets.forEach((j,re)=>{j.floor===y&&!e.found.includes(j.id)&&(T||!s||Math.hypot(u.x-j.x,u.z-j.z)<19)&&H(ce[re],ce[re].textContent,j.x,2.4,j.z,0)})):f||d.forEach((j,re)=>{(T||Math.hypot(u.x-j.point.x,u.z-j.point.z)<60)&&H(te[re],j.name,j.point.x,9,j.point.z,0)}),v.sort((j,re)=>j.priority-re.priority);let Z=[{x:0,y:0,w:innerWidth,h:120},{x:0,y:120,w:innerWidth<600?250:315,h:118},{x:innerWidth-70,y:75,w:70,h:350}];for(let j of zd(v,innerWidth,innerHeight,{top:120,bottom:150,limit:8,exclude:Z}))j.button.hidden=!1,j.button.style.left=j.x+"px",j.button.style.top=j.y+"px",j.button.style.maxWidth=Math.max(j.w,100)+"px"}function zi(){let v=fe("world").getContext("2d");if(!v)return;let H=innerWidth,Z=innerHeight;if(v.fillStyle="#dce6d8",v.fillRect(0,0,H,Z),!f){let Le=Math.min(H/Ie.width,(Z-220)/Ie.height)*(310*bt/C),we=Tn(T?N.x:u.x,T?N.z:u.z),De=H/2-we.x*Le,He=Z*.5-we.y*Le;O={s:Le,ox:De,oy:He},v.drawImage(l.groundCanvas,De,He,Ie.width*Le,Ie.height*Le),d.forEach($e=>{let Et=De+$e.point.mapX*Le,ot=He+$e.point.mapY*Le,dt=Le/Ie.scale*_s;if(v.save(),v.translate(Et,ot),v.scale(dt,dt),$e.id==="cityhall"){v.fillStyle="#aebeb3",v.fillRect(-15,-13,30,30),v.fillStyle="#56696b",v.beginPath(),v.moveTo(-13,-5),v.lineTo(13,-5),v.lineTo(10,0),v.lineTo(2,2),v.lineTo(-2,2),v.lineTo(-10,0),v.closePath(),v.fill(),v.fillStyle="#377d86",v.fillRect(-11,1,5,5),v.beginPath(),v.arc(11,3,3.5,-Math.PI/2,Math.PI/2),v.fill(),v.fillRect(1,-10,11,2.5),v.fillStyle="#e3e5d7",v.fillRect(-1.2,3,2.4,13),v.beginPath(),v.arc(0,9,2.1,0,Math.PI*2),v.fill(),v.strokeStyle="#eef1dd",v.lineWidth=.12;for(let St=-10;St<=10;St+=1.4)v.beginPath(),v.moveTo(St,11),v.lineTo(St,15),v.stroke()}else $e.id==="ai-center"?(v.fillStyle="#c5cbc5",v.beginPath(),v.roundRect(-6,-4,12,8,[0,0,0,2]),v.fill(),v.strokeStyle="#446a78",v.lineWidth=.65,v.beginPath(),v.moveTo(-3.8,3.6),v.lineTo(5.7,3.6),v.stroke(),v.fillStyle="#eff0e8",v.fillRect(-2,4,6,2),v.fillStyle="#ddbd44",v.fillRect(-9,3,2,4.8),v.font="2px sans-serif",v.fillStyle="#31565e",v.textAlign="center",v.fillText("4F",0,1)):(v.fillStyle=$e.color,v.fillRect(-4,-3,8,6));v.restore()});let ke=Tn(u.x,u.z);Pr(v,De+ke.x*Le,He+ke.y*Le,9);return}if(x){O=null;let Le=Math.min((H-80)/50,(Z-250)/(f.levels.length*38));for(let we=f.levels.length-1;we>=0;we--){let De=130+(f.levels.length-1-we)*38*Le;Lr(v,we,Le,H/2,De+13*Le,!1)}return}let j=Math.min(H/28,(Z-230)/27)*(33/C),re=T?0:u.x,xe=T?0:u.z,me=H/2-re*j,ye=Z*.56-xe*j;O={s:j,ox:me,oy:ye},Lr(v,y,j,me,ye,!0),Pr(v,me+u.x*j,ye+u.z*j,Math.max(8,j*.6))}function Lr(v,H,Z,j,re,xe){v.save(),v.translate(j,re),v.scale(Z,Z),v.fillStyle="#b5c7bc",v.fillRect(-24,-13,48,27);for(let me of eo(f.id,H,ne(H))){let Le=function(we,De,He,ke){v.fillStyle="#c5cdca",v.fillRect(we-He/2+.2,De-ke/2+.3,He,ke),v.fillStyle="#fffef8",v.fillRect(we-He/2,De-ke/2,He,ke),v.strokeStyle="#a8b7af",v.lineWidth=.08,v.strokeRect(we-He/2,De-ke/2,He,ke)},ye=me.side?12:-12;v.fillStyle="#f4f3e8",v.fillRect(ye-11.8,-12.8,23.6,19.7),v.fillStyle=me.color,v.fillRect(ye-11.8,-12.8,23.6,.35),v.strokeStyle="#dbdfd5",v.lineWidth=.04;for(let we=ye-12;we<=ye+12;we+=3)v.beginPath(),v.moveTo(we,-13),v.lineTo(we,7),v.stroke();for(let we=-13;we<=7;we+=3)v.beginPath(),v.moveTo(ye-12,we),v.lineTo(ye+12,we),v.stroke();if(v.fillStyle=me.color,v.fillRect(ye-12,6.8,10,.3),v.fillRect(ye+2,6.8,10,.3),me.id==="meeting"){Le(ye-5,-4,2,10),Le(ye+5,-4,2,10),Le(ye,-9,12,2),v.fillStyle="#394b4d";for(let we of[-7,-4,-1])v.fillRect(ye-7.5,we-.6,1,1.2),v.fillRect(ye+6.5,we-.6,1,1.2);for(let we of[-3,0,3])v.fillRect(ye+we-.5,-11.5,1,1.1);v.fillStyle="#a7c1ba",v.fillRect(ye+7,-10,4,2),v.fillStyle="#e6f0e5",v.fillRect(ye+7.2,-9.8,3.6,1.5),v.fillStyle="#b4a380",v.fillRect(ye-11.4,1.4,3.6,1.2)}else Le(ye-3,-3,5,2),Le(ye+5,-6,4.2,2),v.fillStyle="#304c50",v.fillRect(ye-4,-3.8,1.8,.8),v.fillRect(ye+4,-6.8,1.8,.8),v.fillRect(ye-3.5,-5.5,1,1.2),v.fillRect(ye+4.5,-8.5,1,1.2),v.fillStyle="#baab8e",v.fillRect(ye-11.3,-9.6,3.6,1.2),v.fillRect(ye+7.7,1.4,3.6,1.2);v.fillStyle="#7eaa82",v.beginPath(),v.arc(ye-9,4,.65,0,Math.PI*2),v.fill(),v.fillStyle="#496a5d",v.textAlign="center",v.font="1.1px sans-serif",v.fillText(sn(f.id,H)+" \xB7 "+me.name,ye,-11.8)}if(v.fillStyle="#e4e9df",v.fillRect(-24,7,48,7),v.fillStyle="#91b5a2",v.fillRect(-1.8,9.4,3.6,3.2),v.fillStyle="#416356",v.font="1.2px sans-serif",v.textAlign="center",v.fillText("\u2195 "+sn(f.id,H),0,11.3),xe)for(let me of o.targets.filter(ye=>ye.floor===H&&!e.found.includes(ye.id)))v.fillStyle="#e0b75d",v.beginPath(),v.arc(me.x,me.z,1+.1*Math.sin(E*3),0,Math.PI*2),v.fill(),v.fillStyle="#fff8dc",v.fillRect(me.x-.45,me.z-.4,.9,.8),v.strokeStyle="#bd9650",v.lineWidth=.08,v.strokeRect(me.x-.45,me.z-.4,.9,.8);v.restore()}function Pr(v,H,Z,j){v.fillStyle="#476f6940",v.beginPath(),v.ellipse(H,Z+j*.8,j*.8,j*.35,0,0,Math.PI*2),v.fill(),v.fillStyle="#f7c74a",v.strokeStyle="#fff5cf",v.lineWidth=2,v.beginPath();for(let re=0;re<10;re++){let xe=re*Math.PI/5-Math.PI/2,me=re%2?j*.76:j*1.12;re?v.lineTo(H+Math.cos(xe)*me,Z+Math.sin(xe)*me):v.moveTo(H+Math.cos(xe)*me,Z+Math.sin(xe)*me)}v.closePath(),v.fill(),v.stroke(),v.fillStyle="#735836";for(let re of[-1,1])v.beginPath(),v.arc(H+re*j*.25,Z,j*.09,0,Math.PI*2),v.fill()}function V(v){requestAnimationFrame(V);let H=U?Math.min(.05,Math.max(0,(v-U)/1e3)):0;if(U=v,P||document.hidden)return;E+=H;let Z=!1;if(_&&!g&&!x){let me=$.x+(L.has("d")||L.has("arrowright")?1:0)-(L.has("a")||L.has("arrowleft")?1:0),ye=$.y+(L.has("s")||L.has("arrowdown")?1:0)-(L.has("w")||L.has("arrowup")?1:0),Le=Math.hypot(me,ye),we=0,De=0,He=f?L.has("shift")?6:4.2:L.has("shift")?8:5.5;if(Le>.04){Le>1&&(me/=Le,ye/=Le);let ke=!s||T?0:S;we=(me*Math.cos(ke)+ye*Math.sin(ke))*He*H,De=(-me*Math.sin(ke)+ye*Math.cos(ke))*He*H,Z=!0}else if(B.length){let ke=B[0],$e=Math.hypot(ke.x-u.x,ke.z-u.z),Et=Math.min($e,He*H);$e>.001&&(we=(ke.x-u.x)/$e*Et,De=(ke.z-u.z)/$e*Et,Z=!0),$e<=He*H+.01&&B.shift()}if(Z){let ke={x:u.x,z:u.z};id(u,we,De,f?($e,Et)=>o.allowed($e,Et,y):l.allowed),c.body.rotation.y=Math.atan2(we,De),R+=H*8,F&&Math.hypot(u.x-ke.x,u.z-ke.z)<1e-4&&H>0&&(B=[],F=null,_e("\uD1B5\uB85C\uB97C \uC0B4\uD3B4\uBCF4\uACE0 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."))}if(F&&!B.length){let ke=F;if(F=null,ke.type==="document"){let $e=o.targets.find(Et=>Et.id===ke.id);$e&&oi($e)}Ae()}if(A+=H,M+=H,A>.2)if(A=0,Ce(),fe("context-action").hidden=!0,f)I=o.targets.filter(ke=>ke.floor===y&&!e.found.includes(ke.id)).sort((ke,$e)=>Math.hypot(ke.approach.x-u.x,ke.approach.z-u.z)-Math.hypot($e.approach.x-u.x,$e.approach.z-u.z))[0],I&&Math.hypot(I.approach.x-u.x,I.approach.z-u.z)<2.3&&(fe("context-action").hidden=!1,fe("context-action").textContent="\u25A4 \uBB38\uC11C \uCC3E\uAE30 \xB7 E");else{let ke=d.find($e=>Math.hypot(u.x-$e.point.x,u.z-$e.point.z)<4);ke&&(fe("context-action").hidden=!1,fe("context-action").textContent=ke.name+" \uB4E4\uC5B4\uAC00\uAE30 \xB7 E")}M>4&&(M=0,Te())}c.animate(E,Z,R,!1,!1),f?o.animate(E):l.animate(E,matchMedia("(prefers-reduced-motion: reduce)").matches);let j=u.x,re=u.z,xe=1;_?(x?(j=0,re=0,xe=((f.levels.length-1)*Ss+6)/2):T&&(j=f?0:N.x,re=f?0:N.z,xe=0),i.position.set(j+Math.sin(S)*Math.cos(b)*C,xe+Math.sin(b)*C,re+Math.cos(S)*Math.cos(b)*C),i.lookAt(j,xe,re)):(j=d[0].point.x,re=d[0].point.z-4,xe=0,i.position.set(j+45,75,re+50),i.lookAt(j,0,re)),i.updateMatrixWorld(),f||l.visibility.update(i.position,{x:u.x,y:1,z:u.z},H),s?s.render(f?n:t,i):zi(),Es()}fe("total-count").textContent=" / "+Jt.length,fe("welcome-room-count").textContent=kd+"\uAC1C \uBD80\uC11C\xB7\uC5C5\uBB34\uBC29",fe("welcome-doc-count").textContent=Jt.length+"\uAC1C \uBB38\uC11C",s&&(s.shadowMap.needsUpdate=!0),Pe(),fe("start").disabled=!1,fe("start").textContent=e.found.length?"\uC774\uC5B4\uC11C \uD0D0\uD5D8\uD558\uAE30":"\uCF54\uB9AC\uC694\uC640 \uCD9C\uADFC\uD558\uAE30",requestAnimationFrame(V)}})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
