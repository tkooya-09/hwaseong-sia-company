(()=>{var gu=1,Il=2,Dn=3,Sn=0,Wt=1,Ft=2;var yi=100;var Uo=204,Oo=205;var yu=0,Fd=1,kd=2,ei=0,Gd=1,Hd=2,Vd=3,Nl=4,Wd=5,Xd=6,Lc="attached",jd="detached",xu=300,ir=301,rr=302,Bo=303,zo=304,Ua=306,Si=1e3,mn=1001,Wr=1002,Ct=1003,ta=1004;var zr=1005;var Ut=1006,Dl=1007;var Bn=1008;var _i=1009;var Ul=1012,_u=1013,$n=1014,On=1015,Xr=1016,vu=1017,Mu=1018,vi=1020;var gn=1023;var Mi=1026,sr=1027;var bu=1029;var Su=1031,Tu=1033,Za=33776,Ja=33777,$a=33778,Qa=33779,Pc=35840,Ic=35841,Nc=35842,Dc=35843,wu=36196,Uc=37492,Oc=37496,Bc=37808,zc=37809,Fc=37810,kc=37811,Gc=37812,Hc=37813,Vc=37814,Wc=37815,Xc=37816,jc=37817,qc=37818,Yc=37819,Kc=37820,Zc=37821,eo=36492,Jc=36494,$c=36495;var Qc=36284,eh=36285,th=36286;var ar=2300,Ti=2301,to=2302,nh=2400,ih=2401,rh=2402;var Eu=0,Oa=1,us=2,Au=3e3,bi=3001;var vn="",je="srgb",wt="srgb-linear",Ol="display-p3",Ba="display-p3-linear",na="linear",ut="srgb",ia="rec709",ra="p3";var Oi=7680;var Fo=35044,Ru=35048;var sh="300 es",ko=1035,or=2e3,sa=2001,ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ah=1234567,er=Math.PI/180,lr=180/Math.PI;function nn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Nt[255&r]+Nt[r>>8&255]+Nt[r>>16&255]+Nt[r>>24&255]+"-"+Nt[255&e]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[63&t|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[255&n]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function St(r,e,t){return Math.max(e,Math.min(t,r))}function Go(r,e){return(r%e+e)%e}function Fr(r,e,t){return(1-t)*r+t*e}function Ho(r){return(r&r-1)==0&&r!==0}function aa(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Mn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function st(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var _r={DEG2RAD:er,RAD2DEG:lr,generateUUID:nn,clamp:St,euclideanModulo:Go,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Fr,damp:function(r,e,t,n){return Fr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Go(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(ah=r);let e=ah+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*er},radToDeg:function(r){return r*lr},isPowerOfTwo:Ho,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:aa,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),p=a((e-n)/2),u=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*d,l*p,o*c);break;case"YZY":r.set(l*p,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*p,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*u,o*c);break;case"YXY":r.set(l*u,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:st,denormalize:Mn},fe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],u=n[5],f=n[8],y=i[0],m=i[3],_=i[6],g=i[1],x=i[4],A=i[7],P=i[2],T=i[5],S=i[8];return s[0]=a*y+o*g+l*P,s[3]=a*m+o*x+l*T,s[6]=a*_+o*A+l*S,s[1]=c*y+h*g+d*P,s[4]=c*m+h*x+d*T,s[7]=c*_+h*A+d*S,s[2]=p*y+u*g+f*P,s[5]=p*m+u*x+f*T,s[8]=p*_+u*A+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,p=o*l-h*s,u=c*s-a*l,f=t*d+n*p+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=d*y,e[1]=(i*c-h*n)*y,e[2]=(o*n-i*a)*y,e[3]=p*y,e[4]=(h*t-i*l)*y,e[5]=(i*s-o*t)*y,e[6]=u*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(no.makeScale(e,t)),this}rotate(e){return this.premultiply(no.makeRotation(-e)),this}translate(e,t){return this.premultiply(no.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},no=new Xe;function Cu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function jr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function qd(){let r=jr("canvas");return r.style.display="block",r}var oh={};function kr(r){r in oh||(oh[r]=!0,console.warn(r))}var lh=new Xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ch=new Xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ms={[wt]:{transfer:na,primaries:ia,toReference:r=>r,fromReference:r=>r},[je]:{transfer:ut,primaries:ia,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Ba]:{transfer:na,primaries:ra,toReference:r=>r.applyMatrix3(ch),fromReference:r=>r.applyMatrix3(lh)},[Ol]:{transfer:ut,primaries:ra,toReference:r=>r.convertSRGBToLinear().applyMatrix3(ch),fromReference:r=>r.applyMatrix3(lh).convertLinearToSRGB()}},Yd=new Set([wt,Ba]),rt={enabled:!0,_workingColorSpace:wt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Yd.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Ms[e].toReference;return(0,Ms[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Ms[r].primaries},getTransfer:function(r){return r===vn?na:Ms[r].transfer}};function tr(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function io(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Bi,oa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=jr("canvas")),Bi.width=e.width,Bi.height=e.height;let n=Bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*tr(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*tr(t[n]/255)):t[n]=tr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,la=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=nn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ro(i[a].image)):s.push(ro(i[a]))}else s=ro(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ro(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?oa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,Lt=class r extends ni{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=nn(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===bi?je:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===je?bi:Au}set encoding(e){kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===bi?je:vn}};Lt.DEFAULT_IMAGE=null,Lt.DEFAULT_MAPPING=xu,Lt.DEFAULT_ANISOTROPY=1;var at=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],f=l[9],y=l[2],m=l[6],_=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+y)<.1&&Math.abs(f+m)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,A=(u+1)/2,P=(_+1)/2,T=(h+p)/4,S=(d+y)/4,O=(f+m)/4;return x>A&&x>P?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=T/n,s=S/n):A>P?A<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(A),n=T/i,s=O/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=S/s,i=O/s),this.set(n,i,s,t),this}let g=Math.sqrt((m-f)*(m-f)+(d-y)*(d-y)+(p-h)*(p-h));return Math.abs(g)<.001&&(g=1),this.x=(m-f)/g,this.y=(d-y)/g,this.z=(p-h)/g,this.w=Math.acos((c+u+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(kr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===bi?je:vn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Lt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new la(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wo=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],p=s[a+0],u=s[a+1],f=s[a+2],y=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=p,e[t+1]=u,e[t+2]=f,void(e[t+3]=y);if(d!==y||l!==p||c!==u||h!==f){let m=1-o,_=l*p+c*u+h*f+d*y,g=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let P=Math.sqrt(x),T=Math.atan2(P,_*g);m=Math.sin(m*T)/P,o=Math.sin(o*T)/P}let A=o*g;if(l=l*m+p*A,c=c*m+u*A,h=h*m+f*A,d=d*m+y*A,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],p=s[a+1],u=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*u-c*p,e[t+1]=l*f+h*p+c*d-o*u,e[t+2]=c*f+h*u+o*p-l*d,e[t+3]=h*f-o*d-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),p=l(n/2),u=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"YXZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"ZXY":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"ZYX":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"YZX":this._x=p*h*d+c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d-p*u*f;break;case"XZY":this._x=p*h*d-c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d+p*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],p=n+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(s-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return so.copy(this).projectOnVector(e),this.sub(so)}reflect(e){return this.sub(so.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},so=new I,hh=new Kt,Pt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bs.copy(n.boundingBox)),bs.applyMatrix4(e.matrixWorld),this.union(bs)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),Ss.subVectors(this.max,Lr),zi.subVectors(e.a,Lr),Fi.subVectors(e.b,Lr),ki.subVectors(e.c,Lr),Xn.subVectors(Fi,zi),jn.subVectors(ki,Fi),di.subVectors(zi,ki);let t=[0,-Xn.z,Xn.y,0,-jn.z,jn.y,0,-di.z,di.y,Xn.z,0,-Xn.x,jn.z,0,-jn.x,di.z,0,-di.x,-Xn.y,Xn.x,0,-jn.y,jn.x,0,-di.y,di.x,0];return!!ao(t,zi,Fi,ki,Ss)&&(t=[1,0,0,0,1,0,0,0,1],!!ao(t,zi,Fi,ki,Ss)&&(Ts.crossVectors(Xn,jn),t=[Ts.x,Ts.y,Ts.z],ao(t,zi,Fi,ki,Ss)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(dn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Rn=[new I,new I,new I,new I,new I,new I,new I,new I],dn=new I,bs=new Pt,zi=new I,Fi=new I,ki=new I,Xn=new I,jn=new I,di=new I,Lr=new I,Ss=new I,Ts=new I,pi=new I;function ao(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){pi.fromArray(r,s);let o=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=e.dot(pi),c=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jd=new Pt,Pr=new I,oo=new I,Xt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Pr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(oo)),this.expandByPoint(Pr.copy(e.center).sub(oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new I,lo=new I,ws=new I,qn=new I,co=new I,Es=new I,ho=new I,wi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){lo.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(lo);let s=.5*e.distanceTo(t),a=-this.direction.dot(ws),o=qn.dot(this.direction),l=-qn.dot(ws),c=qn.lengthSq(),h=Math.abs(1-a*a),d,p,u,f;if(h>0)if(d=a*l-o,p=a*o-l,f=s*h,d>=0)if(p>=-f)if(p<=f){let y=1/h;d*=y,p*=y,u=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=s,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;else p=-s,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;else p<=-f?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+p*(p+2*l)+c):p<=f?(d=0,p=Math.min(Math.max(-s,-l),s),u=p*(p+2*l)+c):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+p*(p+2*l)+c);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(lo).addScaledVector(ws,p),u}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);let n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,i=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,i=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,i,s){co.subVectors(t,e),Es.subVectors(n,e),ho.crossVectors(co,Es);let a,o=this.direction.dot(ho);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}qn.subVectors(this.origin,e);let l=a*this.direction.dot(Es.crossVectors(qn,Es));if(l<0)return null;let c=a*this.direction.dot(co.cross(qn));if(c<0||l+c>o)return null;let h=-a*qn.dot(ho);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class r{constructor(e,t,n,i,s,a,o,l,c,h,d,p,u,f,y,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,p,u,f,y,m)}set(e,t,n,i,s,a,o,l,c,h,d,p,u,f,y,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=p,_[3]=u,_[7]=f,_[11]=y,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Gi.setFromMatrixColumn(e,0).length(),s=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=a*h,u=a*d,f=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+f*c,t[5]=p-y*c,t[9]=-o*l,t[2]=y-p*c,t[6]=f+u*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,u=l*d,f=c*h,y=c*d;t[0]=p+y*o,t[4]=f*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-f,t[6]=y+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,u=l*d,f=c*h,y=c*d;t[0]=p-y*o,t[4]=-a*d,t[8]=f+u*o,t[1]=u+f*o,t[5]=a*h,t[9]=y-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,u=a*d,f=o*h,y=o*d;t[0]=l*h,t[4]=f*c-u,t[8]=p*c+y,t[1]=l*d,t[5]=y*c+p,t[9]=u*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,u=a*c,f=o*l,y=o*c;t[0]=l*h,t[4]=y-p*d,t[8]=f*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+f,t[10]=p-y*d}else if(e.order==="XZY"){let p=a*l,u=a*c,f=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=p*d+y,t[5]=a*h,t[9]=u*d-f,t[2]=f*d-u,t[6]=o*h,t[10]=y*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,Qd)}lookAt(e,t,n){let i=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Yn.crossVectors(n,qt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Yn.crossVectors(n,qt)),Yn.normalize(),As.crossVectors(qt,Yn),i[0]=Yn.x,i[4]=As.x,i[8]=qt.x,i[1]=Yn.y,i[5]=As.y,i[9]=qt.y,i[2]=Yn.z,i[6]=As.z,i[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],u=n[13],f=n[2],y=n[6],m=n[10],_=n[14],g=n[3],x=n[7],A=n[11],P=n[15],T=i[0],S=i[4],O=i[8],w=i[12],b=i[1],M=i[5],v=i[9],C=i[13],R=i[2],G=i[6],Z=i[10],te=i[14],W=i[3],J=i[7],k=i[11],K=i[15];return s[0]=a*T+o*b+l*R+c*W,s[4]=a*S+o*M+l*G+c*J,s[8]=a*O+o*v+l*Z+c*k,s[12]=a*w+o*C+l*te+c*K,s[1]=h*T+d*b+p*R+u*W,s[5]=h*S+d*M+p*G+u*J,s[9]=h*O+d*v+p*Z+u*k,s[13]=h*w+d*C+p*te+u*K,s[2]=f*T+y*b+m*R+_*W,s[6]=f*S+y*M+m*G+_*J,s[10]=f*O+y*v+m*Z+_*k,s[14]=f*w+y*C+m*te+_*K,s[3]=g*T+x*b+A*R+P*W,s[7]=g*S+x*M+A*G+P*J,s[11]=g*O+x*v+A*Z+P*k,s[15]=g*w+x*C+A*te+P*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],p=e[10],u=e[14];return e[3]*(+s*l*d-i*c*d-s*o*p+n*c*p+i*o*u-n*l*u)+e[7]*(+t*l*u-t*c*p+s*a*p-i*a*u+i*c*h-s*l*h)+e[11]*(+t*c*d-t*o*u-s*a*d+n*a*u+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*p+i*a*d-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],p=e[10],u=e[11],f=e[12],y=e[13],m=e[14],_=e[15],g=d*m*c-y*p*c+y*l*u-o*m*u-d*l*_+o*p*_,x=f*p*c-h*m*c-f*l*u+a*m*u+h*l*_-a*p*_,A=h*y*c-f*d*c+f*o*u-a*y*u-h*o*_+a*d*_,P=f*d*l-h*y*l-f*o*p+a*y*p+h*o*m-a*d*m,T=t*g+n*x+i*A+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=g*S,e[1]=(y*p*s-d*m*s-y*i*u+n*m*u+d*i*_-n*p*_)*S,e[2]=(o*m*s-y*l*s+y*i*c-n*m*c-o*i*_+n*l*_)*S,e[3]=(d*l*s-o*p*s-d*i*c+n*p*c+o*i*u-n*l*u)*S,e[4]=x*S,e[5]=(h*m*s-f*p*s+f*i*u-t*m*u-h*i*_+t*p*_)*S,e[6]=(f*l*s-a*m*s-f*i*c+t*m*c+a*i*_-t*l*_)*S,e[7]=(a*p*s-h*l*s+h*i*c-t*p*c-a*i*u+t*l*u)*S,e[8]=A*S,e[9]=(f*d*s-h*y*s-f*n*u+t*y*u+h*n*_-t*d*_)*S,e[10]=(a*y*s-f*o*s+f*n*c-t*y*c-a*n*_+t*o*_)*S,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*u-t*o*u)*S,e[12]=P*S,e[13]=(h*y*i-f*d*i+f*n*p-t*y*p-h*n*m+t*d*m)*S,e[14]=(f*o*i-a*y*i-f*n*l+t*y*l+a*n*m-t*o*m)*S,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*p+t*o*p)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,p=s*c,u=s*h,f=s*d,y=a*h,m=a*d,_=o*d,g=l*c,x=l*h,A=l*d,P=n.x,T=n.y,S=n.z;return i[0]=(1-(y+_))*P,i[1]=(u+A)*P,i[2]=(f-x)*P,i[3]=0,i[4]=(u-A)*T,i[5]=(1-(p+_))*T,i[6]=(m+g)*T,i[7]=0,i[8]=(f+x)*S,i[9]=(m-g)*S,i[10]=(1-(p+y))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Gi.set(i[0],i[1],i[2]).length(),a=Gi.set(i[4],i[5],i[6]).length(),o=Gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],pn.copy(this);let l=1/s,c=1/a,h=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=c,pn.elements[5]*=c,pn.elements[6]*=c,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,t.setFromRotationMatrix(pn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),u,f;if(o===or)u=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==sa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);u=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-s),p=(t+e)*c,u=(n+i)*h,f,y;if(o===or)f=(a+s)*d,y=-2*d;else{if(o!==sa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,y=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=y,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gi=new I,pn=new De,$d=new I(0,0,0),Qd=new I(1,1,1),Yn=new I,As=new I,qt=new I,uh=new De,dh=new Kt,ha=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],p=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ha.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},ep=0,ph=new I,Hi=new Kt,Ln=new De,Rs=new I,Ir=new I,tp=new I,np=new Kt,fh=new I(1,0,0),mh=new I(0,1,0),gh=new I(0,0,1),ip={type:"added"},rp={type:"removed"},yt=class r extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new I,t=new ha,n=new Kt,i=new I(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Xe}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rs.copy(e):Rs.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Ir,Rs,this.up):Ln.lookAt(Rs,Ir,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Hi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ip)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),p=a(e.skeletons),u=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new I(0,1,0),yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new I,Pn=new I,uo=new I,In=new I,Vi=new I,Wi=new I,yh=new I,po=new I,fo=new I,mo=new I,Cs=!1,xi=class r{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){fn.subVectors(i,t),Pn.subVectors(n,t),uo.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Pn),l=fn.dot(uo),c=Pn.dot(Pn),h=Pn.dot(uo),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let p=1/d,u=(c*l-o*h)*p,f=(a*h-o*l)*p;return s.set(1-u-f,f,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,In)!==null&&In.x>=0&&In.y>=0&&In.x+In.y<=1}static getUV(e,t,n,i,s,a,o,l){return Cs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cs=!0),this.getInterpolation(e,t,n,i,s,a,o,l)}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),Pn.subVectors(e,t),fn.cross(Pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),.5*fn.cross(Pn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Cs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cs=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Vi.subVectors(i,n),Wi.subVectors(s,n),po.subVectors(e,n);let l=Vi.dot(po),c=Wi.dot(po);if(l<=0&&c<=0)return t.copy(n);fo.subVectors(e,i);let h=Vi.dot(fo),d=Wi.dot(fo);if(h>=0&&d<=h)return t.copy(i);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Vi,a);mo.subVectors(e,s);let u=Vi.dot(mo),f=Wi.dot(mo);if(f>=0&&u<=f)return t.copy(s);let y=u*c-l*f;if(y<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Wi,o);let m=h*f-u*d;if(m<=0&&d-h>=0&&u-f>=0)return yh.subVectors(s,i),o=(d-h)/(d-h+(u-f)),t.copy(i).addScaledVector(yh,o);let _=1/(m+y+p);return a=y*_,o=p*_,t.copy(n).addScaledVector(Vi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function go(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=Go(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=go(a,s,e+1/3),this.g=go(a,s,e),this.b=go(a,s,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=je){let n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=je){return rt.fromWorkingColorSpace(Dt.copy(this),e),65536*Math.round(St(255*Dt.r,0,255))+256*Math.round(St(255*Dt.g,0,255))+Math.round(St(255*Dt.b,0,255))}getHexString(e=je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Dt.copy(this),t);let n=Dt.r,i=Dt.g,s=Dt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=je){rt.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,i=Dt.b;return e!==je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Ls);let n=Fr(Kn.h,Ls.h,t),i=Fr(Kn.s,Ls.s,t),s=Fr(Kn.l,Ls.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Pe;Pe.NAMES=Lu;var sp=0,Zt=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=nn(),this.name="",this.type="Material",this.blending=1,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=Oo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==Oo&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ct=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Am=ap();function ap(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var vt=new I,Ps=new fe,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ps.fromBufferAttribute(this,t),Ps.applyMatrix3(e),this.setXY(t,Ps.x,Ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fo&&(e.usage=this.usage),e}};var ua=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var da=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ce=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var op=0,tn=new De,yo=new yt,Xi=new I,Yt=new Pt,Nr=new Pt,Rt=new I,tt=class r extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=nn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cu(e)?da:ua)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return yo.lookAt(e),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ce(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new I,1/0);if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Yt.min,Nr.min),Yt.expandByPoint(Rt),Rt.addVectors(Yt.max,Nr.max),Yt.expandByPoint(Rt)):(Yt.expandByPoint(Nr.min),Yt.expandByPoint(Nr.max))}Yt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Rt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rt.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(e,c),Rt.add(Xi)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<o;b++)c[b]=new I,h[b]=new I;let d=new I,p=new I,u=new I,f=new fe,y=new fe,m=new fe,_=new I,g=new I;function x(b,M,v){d.fromArray(i,3*b),p.fromArray(i,3*M),u.fromArray(i,3*v),f.fromArray(a,2*b),y.fromArray(a,2*M),m.fromArray(a,2*v),p.sub(d),u.sub(d),y.sub(f),m.sub(f);let C=1/(y.x*m.y-m.x*y.y);isFinite(C)&&(_.copy(p).multiplyScalar(m.y).addScaledVector(u,-y.y).multiplyScalar(C),g.copy(u).multiplyScalar(y.x).addScaledVector(p,-m.x).multiplyScalar(C),c[b].add(_),c[M].add(_),c[v].add(_),h[b].add(g),h[M].add(g),h[v].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let b=0,M=A.length;b<M;++b){let v=A[b],C=v.start;for(let R=C,G=C+v.count;R<G;R+=3)x(n[R+0],n[R+1],n[R+2])}let P=new I,T=new I,S=new I,O=new I;function w(b){S.fromArray(s,3*b),O.copy(S);let M=c[b];P.copy(M),P.sub(S.multiplyScalar(S.dot(M))).normalize(),T.crossVectors(O,M);let v=T.dot(h[b])<0?-1:1;l[4*b]=P.x,l[4*b+1]=P.y,l[4*b+2]=P.z,l[4*b+3]=v}for(let b=0,M=A.length;b<M;++b){let v=A[b],C=v.start;for(let R=C,G=C+v.count;R<G;R+=3)w(n[R+0]),w(n[R+1]),w(n[R+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let p=0,u=e.count;p<u;p+=3){let f=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),u=0,f=0;for(let y=0,m=l.length;y<m;y++){u=o.isInterleavedBufferAttribute?l[y]*o.data.stride+o.offset:l[y]*h;for(let _=0;_<h;_++)p[f++]=c[u++]}return new Tt(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let p=e(c[h],n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xh=new De,fi=new wi,Is=new Xt,_h=new I,ji=new I,qi=new I,Yi=new I,xo=new I,Ns=new I,Ds=new fe,Us=new fe,Os=new fe,vh=new I,Mh=new I,bh=new I,Bs=new I,zs=new I,Ae=class extends yt{constructor(e=new tt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ns.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(xo.fromBufferAttribute(d,e),a?Ns.addScaledVector(xo,h):Ns.addScaledVector(xo.sub(t),h))}t.add(Ns)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(s),fi.copy(e.ray).recast(e.near),Is.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Is,_h)===null||fi.origin.distanceToSquared(_h)>(e.far-e.near)**2))return;xh.copy(s).invert(),fi.copy(e.ray).applyMatrix4(xh),n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,fi)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=p.length;f<y;f++){let m=p[f],_=a[m.materialIndex];for(let g=Math.max(m.start,u.start),x=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));g<x;g+=3)i=Fs(this,_,e,n,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);f<y;f+=3)i=Fs(this,a,e,n,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=p.length;f<y;f++){let m=p[f],_=a[m.materialIndex];for(let g=Math.max(m.start,u.start),x=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));g<x;g+=3)i=Fs(this,_,e,n,c,h,d,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);f<y;f+=3)i=Fs(this,a,e,n,c,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Fs(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,ji),r.getVertexPosition(l,qi),r.getVertexPosition(c,Yi);let h=(function(d,p,u,f,y,m,_,g){let x;if(x=p.side===Wt?f.intersectTriangle(_,m,y,!0,g):f.intersectTriangle(y,m,_,p.side===Sn,g),x===null)return null;zs.copy(g),zs.applyMatrix4(d.matrixWorld);let A=u.ray.origin.distanceTo(zs);return A<u.near||A>u.far?null:{distance:A,point:zs.clone(),object:d}})(r,e,t,n,ji,qi,Yi,Bs);if(h){i&&(Ds.fromBufferAttribute(i,o),Us.fromBufferAttribute(i,l),Os.fromBufferAttribute(i,c),h.uv=xi.getInterpolation(Bs,ji,qi,Yi,Ds,Us,Os,new fe)),s&&(Ds.fromBufferAttribute(s,o),Us.fromBufferAttribute(s,l),Os.fromBufferAttribute(s,c),h.uv1=xi.getInterpolation(Bs,ji,qi,Yi,Ds,Us,Os,new fe),h.uv2=h.uv1),a&&(vh.fromBufferAttribute(a,o),Mh.fromBufferAttribute(a,l),bh.fromBufferAttribute(a,c),h.normal=xi.getInterpolation(Bs,ji,qi,Yi,vh,Mh,bh,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};xi.getNormal(ji,qi,Yi,d.normal),h.face=d}return h}var Ot=class r extends tt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,u=0;function f(y,m,_,g,x,A,P,T,S,O,w){let b=A/S,M=P/O,v=A/2,C=P/2,R=T/2,G=S+1,Z=O+1,te=0,W=0,J=new I;for(let k=0;k<Z;k++){let K=k*M-C;for(let me=0;me<G;me++){let N=me*b-v;J[y]=N*g,J[m]=K*x,J[_]=R,c.push(J.x,J.y,J.z),J[y]=0,J[m]=0,J[_]=T>0?1:-1,h.push(J.x,J.y,J.z),d.push(me/S),d.push(1-k/O),te+=1}}for(let k=0;k<O;k++)for(let K=0;K<S;K++){let me=p+K+G*k,N=p+K+G*(k+1),D=p+(K+1)+G*(k+1),j=p+(K+1)+G*k;l.push(me,N,j),l.push(N,D,j),W+=6}o.addGroup(u,W,w),u+=W,p+=te}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(r){let e={};for(let t=0;t<r.length;t++){let n=cr(r[t]);for(let i in n)e[i]=n[i]}return e}function Pu(r){return r.getRenderTarget()===null?r.outputColorSpace:rt.workingColorSpace}var lp={clone:cr,merge:Gt},Fn=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=or}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mt=class extends Yr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*lr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*er*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*lr*Math.atan(Math.tan(.5*er*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*er*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,Xo=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Mt(Ki,1,e,t);i.layers=this.layers,this.add(i);let s=new Mt(Ki,1,e,t);s.layers=this.layers,this.add(s);let a=new Mt(Ki,1,e,t);a.layers=this.layers,this.add(a);let o=new Mt(Ki,1,e,t);o.layers=this.layers,this.add(o);let l=new Mt(Ki,1,e,t);l.layers=this.layers,this.add(l);let c=new Mt(Ki,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===or)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==sa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,p,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},pa=class extends Lt{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ir,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jo=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(kr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===bi?je:vn),this.texture=new pa(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ut}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ot(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:0});s.uniforms.tEquirect.value=t;let a=new Ae(i,s),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Ut),new Xo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},_o=new I,cp=new I,hp=new Xe,Un=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_o.subVectors(n,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_o),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hp.getNormalMatrix(e),i=this.coplanarPoint(_o).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new Xt,ks=new I,hr=class{constructor(e=new Un,t=new Un,n=new Un,i=new Un,s=new Un,a=new Un){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],p=i[7],u=i[8],f=i[9],y=i[10],m=i[11],_=i[12],g=i[13],x=i[14],A=i[15];if(n[0].setComponents(l-s,p-c,m-u,A-_).normalize(),n[1].setComponents(l+s,p+c,m+u,A+_).normalize(),n[2].setComponents(l+a,p+h,m+f,A+g).normalize(),n[3].setComponents(l-a,p-h,m-f,A-g).normalize(),n[4].setComponents(l-o,p-d,m-y,A-x).normalize(),t===or)n[5].setComponents(l+o,p+d,m+y,A+x).normalize();else{if(t!==sa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,y,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ks.x=i.normal.x>0?e.max.x:e.min.x,ks.y=i.normal.y>0?e.max.y:e.min.y,ks.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ks)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Iu(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function up(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,p=r.createBuffer(),u;if(r.bindBuffer(l,p),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)u=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");u=r.HALF_FLOAT}else u=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=r.SHORT;else if(c instanceof Uint32Array)u=r.UNSIGNED_INT;else if(c instanceof Int32Array)u=r.INT;else if(c instanceof Int8Array)u=r.BYTE;else if(c instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);u=r.UNSIGNED_BYTE}return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,p=l.updateRanges;if(r.bindBuffer(c,o),d.count===-1&&p.length===0&&r.bufferSubData(c,0,h),p.length!==0){for(let u=0,f=p.length;u<f;u++){let y=p[u];t?r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}l.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var Bt=class r extends tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,p=t/l,u=[],f=[],y=[],m=[];for(let _=0;_<h;_++){let g=_*p-a;for(let x=0;x<c;x++){let A=x*d-s;f.push(A,-g,0),y.push(0,0,1),m.push(x/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let g=0;g<o;g++){let x=g+c*_,A=g+c*(_+1),P=g+1+c*(_+1),T=g+1+c*_;u.push(x,A,T),u.push(A,P,T)}this.setIndex(u),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ge={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ve={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},_n={basic:{uniforms:Gt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Gt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Gt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Gt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Gt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Gt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Gt([ve.points,ve.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Gt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Gt([ve.common,ve.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Gt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Gt([ve.sprite,ve.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Gt([ve.common,ve.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Gt([ve.lights,ve.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};_n.physical={uniforms:Gt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Gs={r:0,b:0,g:0};function dp(r,e,t,n,i,s,a){let o=new Pe(0),l,c,h=s===!0?0:1,d=null,p=0,u=null;function f(y,m){y.getRGB(Gs,Pu(r)),n.buffers.color.setClear(Gs.r,Gs.g,Gs.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(y,m=1){o.set(y),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,f(o,h)},render:function(y,m){let _=!1,g=m.isScene===!0?m.background:null;g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g===null?f(o,h):g&&g.isColor&&(f(g,1),_=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Ua)?(c===void 0&&(c=new Ae(new Ot(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:cr(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=rt.getTransfer(g.colorSpace)!==ut,d===g&&p===g.version&&u===r.toneMapping||(c.material.needsUpdate=!0,d=g,p=g.version,u=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ae(new Bt(2,2),new Fn({name:"BackgroundMaterial",uniforms:cr(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=rt.getTransfer(g.colorSpace)!==ut,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&p===g.version&&u===r.toneMapping||(l.material.needsUpdate=!0,d=g,p=g.version,u=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}}}function pp(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=u(null),c=l,h=!1;function d(P){return n.isWebGL2?r.bindVertexArray(P):s.bindVertexArrayOES(P)}function p(P){return n.isWebGL2?r.deleteVertexArray(P):s.deleteVertexArrayOES(P)}function u(P){let T=[],S=[],O=[];for(let w=0;w<i;w++)T[w]=0,S[w]=0,O[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:S,attributeDivisors:O,object:P,attributes:{},index:null}}function f(){let P=c.newAttributes;for(let T=0,S=P.length;T<S;T++)P[T]=0}function y(P){m(P,0)}function m(P,T){let S=c.newAttributes,O=c.enabledAttributes,w=c.attributeDivisors;S[P]=1,O[P]===0&&(r.enableVertexAttribArray(P),O[P]=1),w[P]!==T&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,T),w[P]=T)}function _(){let P=c.newAttributes,T=c.enabledAttributes;for(let S=0,O=T.length;S<O;S++)T[S]!==P[S]&&(r.disableVertexAttribArray(S),T[S]=0)}function g(P,T,S,O,w,b,M){M===!0?r.vertexAttribIPointer(P,T,S,w,b):r.vertexAttribPointer(P,T,S,O,w,b)}function x(){A(),h=!0,c!==l&&(c=l,d(c.object))}function A(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(P,T,S,O,w){let b=!1;if(a){let M=(function(v,C,R){let G=R.wireframe===!0,Z=o[v.id];Z===void 0&&(Z={},o[v.id]=Z);let te=Z[C.id];te===void 0&&(te={},Z[C.id]=te);let W=te[G];return W===void 0&&(W=u(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),te[G]=W),W})(O,S,T);c!==M&&(c=M,d(c.object)),b=(function(v,C,R,G){let Z=c.attributes,te=C.attributes,W=0,J=R.getAttributes();for(let k in J)if(J[k].location>=0){let K=Z[k],me=te[k];if(me===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),K===void 0||K.attribute!==me||me&&K.data!==me.data)return!0;W++}return c.attributesNum!==W||c.index!==G})(P,O,S,w),b&&(function(v,C,R,G){let Z={},te=C.attributes,W=0,J=R.getAttributes();for(let k in J)if(J[k].location>=0){let K=te[k];K===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(K=v.instanceColor));let me={};me.attribute=K,K&&K.data&&(me.data=K.data),Z[k]=me,W++}c.attributes=Z,c.attributesNum=W,c.index=G})(P,O,S,w)}else{let M=T.wireframe===!0;c.geometry===O.id&&c.program===S.id&&c.wireframe===M||(c.geometry=O.id,c.program=S.id,c.wireframe=M,b=!0)}w!==null&&t.update(w,r.ELEMENT_ARRAY_BUFFER),(b||h)&&(h=!1,(function(M,v,C,R){if(n.isWebGL2===!1&&(M.isInstancedMesh||R.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let G=R.attributes,Z=C.getAttributes(),te=v.defaultAttributeValues;for(let W in Z){let J=Z[W];if(J.location>=0){let k=G[W];if(k===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(k=M.instanceColor)),k!==void 0){let K=k.normalized,me=k.itemSize,N=t.get(k);if(N===void 0)continue;let D=N.buffer,j=N.type,H=N.bytesPerElement,F=n.isWebGL2===!0&&(j===r.INT||j===r.UNSIGNED_INT||k.gpuType===_u);if(k.isInterleavedBufferAttribute){let se=k.data,V=se.stride,X=k.offset;if(se.isInstancedInterleavedBuffer){for(let ne=0;ne<J.locationSize;ne++)m(J.location+ne,se.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ne=0;ne<J.locationSize;ne++)y(J.location+ne);r.bindBuffer(r.ARRAY_BUFFER,D);for(let ne=0;ne<J.locationSize;ne++)g(J.location+ne,me/J.locationSize,j,K,V*H,(X+me/J.locationSize*ne)*H,F)}else{if(k.isInstancedBufferAttribute){for(let se=0;se<J.locationSize;se++)m(J.location+se,k.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let se=0;se<J.locationSize;se++)y(J.location+se);r.bindBuffer(r.ARRAY_BUFFER,D);for(let se=0;se<J.locationSize;se++)g(J.location+se,me/J.locationSize,j,K,me*H,me/J.locationSize*se*H,F)}}else if(te!==void 0){let K=te[W];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(J.location,K);break;case 3:r.vertexAttrib3fv(J.location,K);break;case 4:r.vertexAttrib4fv(J.location,K);break;default:r.vertexAttrib1fv(J.location,K)}}}}_()})(P,T,S,O),w!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))},reset:x,resetDefaultState:A,dispose:function(){x();for(let P in o){let T=o[P];for(let S in T){let O=T[S];for(let w in O)p(O[w].object),delete O[w];delete T[S]}delete o[P]}},releaseStatesOfGeometry:function(P){if(o[P.id]===void 0)return;let T=o[P.id];for(let S in T){let O=T[S];for(let w in O)p(O[w].object),delete O[w];delete T[S]}delete o[P.id]},releaseStatesOfProgram:function(P){for(let T in o){let S=o[T];if(S[P.id]===void 0)continue;let O=S[P.id];for(let w in O)p(O[w].object),delete O[w];delete S[P.id]}},initAttributes:f,enableAttribute:y,disableUnusedAttributes:_}}function fp(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,s,1)}}}function mp(r,e,t){let n;function i(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),u=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,x=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:y,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:g,floatFragmentTextures:x,floatVertexTextures:g&&x,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function gp(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Un,o=new Xe,l={value:null,needsUpdate:!1};function c(h,d,p,u){let f=h!==null?h.length:0,y=null;if(f!==0){if(y=l.value,u!==!0||y===null){let m=p+4*f,_=d.matrixWorldInverse;o.getNormalMatrix(_),(y===null||y.length<m)&&(y=new Float32Array(m));for(let g=0,x=p;g!==f;++g,x+=4)a.copy(h[g]).applyMatrix4(_,o),a.normal.toArray(y,x),y[x+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){let u=h.clippingPlanes,f=h.clipIntersection,y=h.clipShadows,m=r.get(h);if(!i||u===null||u.length===0||s&&!y)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=s?0:n,g=4*_,x=m.clippingState||null;l.value=x,x=c(u,d,g,p);for(let A=0;A!==g;++A)x[A]=t[A];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=_}}}function yp(r){let e=new WeakMap;function t(i,s){return s===Bo?i.mapping=ir:s===zo&&(i.mapping=rr),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Bo||s===zo){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new jo(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var ur=class extends Yr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=[.125,.215,.35,.446,.526,.582],Dr=20,vo=new ur,Th=new Pe,Mo=null,bo=0,So=0,gi=(1+Math.sqrt(5))/2,Zi=1/gi,wh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,gi,Zi),new I(0,gi,-Zi),new I(Zi,0,gi),new I(-Zi,0,gi),new I(gi,Zi,0),new I(-gi,Zi,0)],fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mo,bo,So),e.scissorTest=!1,Hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Xr,format:gn,colorSpace:wt,depthBuffer:!1},i=Eh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Sh.length;for(let p=0;p<d;p++){let u=Math.pow(2,h);l.push(u);let f=1/u;p>a-4?f=Sh[p-a+4-1]:p===0&&(f=0),c.push(f);let y=1/(u-2),m=-y,_=1+y,g=[m,m,_,m,_,_,m,m,_,_,m,_],x=6,A=6,P=3,T=2,S=1,O=new Float32Array(P*A*x),w=new Float32Array(T*A*x),b=new Float32Array(S*A*x);for(let v=0;v<x;v++){let C=v%3*2/3-1,R=v>2?0:-1,G=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];O.set(G,P*A*v),w.set(g,T*A*v);let Z=[v,v,v,v,v,v];b.set(Z,S*A*v)}let M=new tt;M.setAttribute("position",new Tt(O,P)),M.setAttribute("uv",new Tt(w,T)),M.setAttribute("faceIndex",new Tt(b,S)),o.push(M),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Dr),h=new I(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,vo)}_sceneToCubeUV(e,t,n,i){let s=new Mt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Th),l.toneMapping=ei,l.autoClear=!1;let d=new ct({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),p=new Ae(new Ot,d),u=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,u=!0):(d.color.copy(Th),u=!0);for(let y=0;y<6;y++){let m=y%3;m===0?(s.up.set(0,a[y],0),s.lookAt(o[y],0,0)):m===1?(s.up.set(0,0,a[y]),s.lookAt(0,o[y],0)):(s.up.set(0,a[y],0),s.lookAt(0,0,o[y]));let _=this._cubeSize;Hs(i,m*_,y>2?_:0,_,_),l.setRenderTarget(i),u&&l.render(p,s),l.render(e,s)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ir||e.mapping===rr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Hs(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=wh[(i-1)%wh.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ae(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,u=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,f=s/u,y=isFinite(s)?1+Math.floor(3*f):Dr;y>Dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let m=[],_=0;for(let A=0;A<Dr;++A){let P=A/f,T=Math.exp(-P*P/2);m.push(T),A===0?_+=T:A<y&&(_+=2*T)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=u,d.mipInt.value=g-n;let x=this._sizeLods[i];Hs(t,3*x*(i>g-4?i-g+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,vo)}};function Eh(r,e,t){let n=new zn(r,e,t);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Ah(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Rh(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function xp(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Bo||s===zo,o=s===ir||s===rr;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new fa(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let p=0;p<d;p++)c[p]!==void 0&&h++;return h===d})(l)){t===null&&(t=new fa(r));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",n),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function _p(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function vp(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let p=c.morphAttributes[d];for(let u=0,f=p.length;u<f;u++)e.remove(p[u])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,p=0;if(h!==null){let y=h.array;p=h.version;for(let m=0,_=y.length;m<_;m+=3){let g=y[m+0],x=y[m+1],A=y[m+2];c.push(g,x,x,A,A,g)}}else{if(d===void 0)return;{let y=d.array;p=d.version;for(let m=0,_=y.length/3-1;m<_;m+=3){let g=m+0,x=m+1,A=m+2;c.push(g,x,x,A,A,g)}}}let u=new(Cu(c)?da:ua)(c,1);u.version=p;let f=s.get(l);f&&e.remove(f),s.set(l,u)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let p=h[d];for(let u=0,f=p.length;u<f;u++)e.update(p[u],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Mp(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,p;if(i)d=r,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[p](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h;p++)this.render(l[p]/o,c[p]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];t.update(p,s,1)}}}function bp(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Sp(r,e){return r[0]-e[0]}function Tp(r,e){return Math.abs(e[1])-Math.abs(r[1])}function wp(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new at,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=p!==void 0?p.length:0,f=s.get(c);if(f===void 0||f.count!==u){let C=function(){M.dispose(),s.delete(c),c.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let _=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,A=c.morphAttributes.position||[],P=c.morphAttributes.normal||[],T=c.morphAttributes.color||[],S=0;_===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let O=c.attributes.position.count*S,w=1;O>e.maxTextureSize&&(w=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);let b=new Float32Array(O*w*4*u),M=new ca(b,O,w,u);M.type=On,M.needsUpdate=!0;let v=4*S;for(let R=0;R<u;R++){let G=A[R],Z=P[R],te=T[R],W=O*w*4*R;for(let J=0;J<G.count;J++){let k=J*v;_===!0&&(a.fromBufferAttribute(G,J),b[W+k+0]=a.x,b[W+k+1]=a.y,b[W+k+2]=a.z,b[W+k+3]=0),g===!0&&(a.fromBufferAttribute(Z,J),b[W+k+4]=a.x,b[W+k+5]=a.y,b[W+k+6]=a.z,b[W+k+7]=0),x===!0&&(a.fromBufferAttribute(te,J),b[W+k+8]=a.x,b[W+k+9]=a.y,b[W+k+10]=a.z,b[W+k+11]=te.itemSize===4?a.w:1)}}f={count:u,texture:M,size:new fe(O,w)},s.set(c,f),c.addEventListener("dispose",C)}let y=0;for(let _=0;_<d.length;_++)y+=d[_];let m=c.morphTargetsRelative?1:1-y;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let p=d===void 0?0:d.length,u=n[c.id];if(u===void 0||u.length!==p){u=[];for(let g=0;g<p;g++)u[g]=[g,0];n[c.id]=u}for(let g=0;g<p;g++){let x=u[g];x[0]=g,x[1]=d[g]}u.sort(Tp);for(let g=0;g<8;g++)g<p&&u[g][1]?(o[g][0]=u[g][0],o[g][1]=u[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(Sp);let f=c.morphAttributes.position,y=c.morphAttributes.normal,m=0;for(let g=0;g<8;g++){let x=o[g],A=x[0],P=x[1];A!==Number.MAX_SAFE_INTEGER&&P?(f&&c.getAttribute("morphTarget"+g)!==f[A]&&c.setAttribute("morphTarget"+g,f[A]),y&&c.getAttribute("morphNormal"+g)!==y[A]&&c.setAttribute("morphNormal"+g,y[A]),i[g]=P,m+=P):(f&&c.hasAttribute("morphTarget"+g)===!0&&c.deleteAttribute("morphTarget"+g),y&&c.hasAttribute("morphNormal"+g)===!0&&c.deleteAttribute("morphNormal"+g),i[g]=0)}let _=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",_),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Ep(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var ma=class extends Lt{constructor(e,t,n,i,s,a,o,l,c,h){if((h=h!==void 0?h:Mi)!==Mi&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Mi&&(n=$n),n===void 0&&h===sr&&(n=vi),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ct,this.minFilter=l!==void 0?l:Ct,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nu=new Lt,Du=new ma(1,1);Du.compareFunction=515;var Uu=new ca,Ou=new Wo,Bu=new pa,Ch=[],Lh=[],Ph=new Float32Array(16),Ih=new Float32Array(9),Nh=new Float32Array(4);function vr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Ch[i];if(s===void 0&&(s=new Float32Array(i),Ch[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Et(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function At(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function za(r,e){let t=Lh[e];t===void 0&&(t=new Int32Array(e),Lh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Ap(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Rp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;r.uniform2fv(this.addr,e),At(t,e)}}function Cp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;r.uniform3fv(this.addr,e),At(t,e)}}function Lp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;r.uniform4fv(this.addr,e),At(t,e)}}function Pp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;Nh.set(n),r.uniformMatrix2fv(this.addr,!1,Nh),At(t,n)}}function Ip(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;Ih.set(n),r.uniformMatrix3fv(this.addr,!1,Ih),At(t,n)}}function Np(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;Ph.set(n),r.uniformMatrix4fv(this.addr,!1,Ph),At(t,n)}}function Dp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Up(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;r.uniform2iv(this.addr,e),At(t,e)}}function Op(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;r.uniform3iv(this.addr,e),At(t,e)}}function Bp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;r.uniform4iv(this.addr,e),At(t,e)}}function zp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Fp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;r.uniform2uiv(this.addr,e),At(t,e)}}function kp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;r.uniform3uiv(this.addr,e),At(t,e)}}function Gp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;r.uniform4uiv(this.addr,e),At(t,e)}}function Hp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Du:Nu;t.setTexture2D(e||s,i)}function Vp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ou,i)}function Wp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Bu,i)}function Xp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Uu,i)}function jp(r,e){r.uniform1fv(this.addr,e)}function qp(r,e){let t=vr(e,this.size,2);r.uniform2fv(this.addr,t)}function Yp(r,e){let t=vr(e,this.size,3);r.uniform3fv(this.addr,t)}function Kp(r,e){let t=vr(e,this.size,4);r.uniform4fv(this.addr,t)}function Zp(r,e){let t=vr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Jp(r,e){let t=vr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function $p(r,e){let t=vr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Qp(r,e){r.uniform1iv(this.addr,e)}function ef(r,e){r.uniform2iv(this.addr,e)}function tf(r,e){r.uniform3iv(this.addr,e)}function nf(r,e){r.uniform4iv(this.addr,e)}function rf(r,e){r.uniform1uiv(this.addr,e)}function sf(r,e){r.uniform2uiv(this.addr,e)}function af(r,e){r.uniform3uiv(this.addr,e)}function of(r,e){r.uniform4uiv(this.addr,e)}function lf(r,e,t){let n=this.cache,i=e.length,s=za(t,i);Et(n,s)||(r.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Nu,s[a])}function cf(r,e,t){let n=this.cache,i=e.length,s=za(t,i);Et(n,s)||(r.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ou,s[a])}function hf(r,e,t){let n=this.cache,i=e.length,s=za(t,i);Et(n,s)||(r.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Bu,s[a])}function uf(r,e,t){let n=this.cache,i=e.length,s=za(t,i);Et(n,s)||(r.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Uu,s[a])}var qo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Ap;case 35664:return Rp;case 35665:return Cp;case 35666:return Lp;case 35674:return Pp;case 35675:return Ip;case 35676:return Np;case 5124:case 35670:return Dp;case 35667:case 35671:return Up;case 35668:case 35672:return Op;case 35669:case 35673:return Bp;case 5125:return zp;case 36294:return Fp;case 36295:return kp;case 36296:return Gp;case 35678:case 36198:case 36298:case 36306:case 35682:return Hp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}})(t.type)}},Yo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return jp;case 35664:return qp;case 35665:return Yp;case 35666:return Kp;case 35674:return Zp;case 35675:return Jp;case 35676:return $p;case 5124:case 35670:return Qp;case 35667:case 35671:return ef;case 35668:case 35672:return tf;case 35669:case 35673:return nf;case 5125:return rf;case 36294:return sf;case 36295:return af;case 36296:return of;case 35678:case 36198:case 36298:case 36306:case 35682:return lf;case 35679:case 36299:case 36307:return cf;case 35680:case 36300:case 36308:case 36293:return hf;case 36289:case 36303:case 36311:case 36292:return uf}})(t.type)}},Ko=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},To=/(\w+)(\])?(\[|\.)?/g;function Dh(r,e){r.seq.push(e),r.map[e.id]=e}function df(r,e,t){let n=r.name,i=n.length;for(To.lastIndex=0;;){let s=To.exec(n),a=To.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Dh(t,c===void 0?new qo(o,r,e):new Yo(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Ko(o),Dh(t,h)),t=h}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);df(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Uh(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var pf=37297,ff=0;function Oh(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let u=d;u<p;u++){let f=u+1;h.push(`${f===l?">":" "} ${f}: ${c[u]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function mf(r,e){let t=(function(n){let i=rt.getPrimaries(rt.workingColorSpace),s=rt.getPrimaries(n),a;switch(i===s?a="":i===ra&&s===ia?a="LinearDisplayP3ToLinearSRGB":i===ia&&s===ra&&(a="LinearSRGBToLinearDisplayP3"),n){case wt:case Ba:return[a,"LinearTransferOETF"];case je:case Ol:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function gf(r,e){let t;switch(e){case Gd:t="Linear";break;case Hd:t="Reinhard";break;case Vd:t="OptimizedCineon";break;case Nl:t="ACESFilmic";break;case Xd:t="AgX";break;case Wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ji(r){return r!==""}function Bh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(r){return r.replace(yf,_f)}var xf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function _f(r,e){let t=Ge[e];if(t===void 0){let n=xf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Zo(t)}var vf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(r){return r.replace(vf,Mf)}function Mf(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function kh(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bf(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(v){let C="SHADOWMAP_TYPE_BASIC";return v.shadowMapType===gu?C="SHADOWMAP_TYPE_PCF":v.shadowMapType===Il?C="SHADOWMAP_TYPE_PCF_SOFT":v.shadowMapType===Dn&&(C="SHADOWMAP_TYPE_VSM"),C})(t),c=(function(v){let C="ENVMAP_TYPE_CUBE";if(v.envMap)switch(v.envMapMode){case ir:case rr:C="ENVMAP_TYPE_CUBE";break;case Ua:C="ENVMAP_TYPE_CUBE_UV"}return C})(t),h=(function(v){let C="ENVMAP_MODE_REFLECTION";return v.envMap&&v.envMapMode===rr&&(C="ENVMAP_MODE_REFRACTION"),C})(t),d=(function(v){let C="ENVMAP_BLENDING_NONE";if(v.envMap)switch(v.combine){case yu:C="ENVMAP_BLENDING_MULTIPLY";break;case Fd:C="ENVMAP_BLENDING_MIX";break;case kd:C="ENVMAP_BLENDING_ADD"}return C})(t),p=(function(v){let C=v.envMapCubeUVHeight;if(C===null)return null;let R=Math.log2(C)-2,G=1/C;return{texelWidth:1/(3*Math.max(Math.pow(2,R),112)),texelHeight:G,maxMip:R}})(t),u=t.isWebGL2?"":(function(v){return[v.extensionDerivatives||v.envMapCubeUVHeight||v.bumpMap||v.normalMapTangentSpace||v.clearcoatNormalMap||v.flatShading||v.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(v.extensionFragDepth||v.logarithmicDepthBuffer)&&v.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",v.extensionDrawBuffers&&v.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(v.extensionShaderTextureLOD||v.envMap||v.transmission)&&v.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ji).join(`
`)})(t),f=(function(v){return[v.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ji).join(`
`)})(t),y=(function(v){let C=[];for(let R in v){let G=v[R];G!==!1&&C.push("#define "+R+" "+G)}return C.join(`
`)})(s),m=i.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ji).join(`
`),_.length>0&&(_+=`
`),g=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ji).join(`
`),g.length>0&&(g+=`
`)):(_=[kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),g=[u,kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Ge.tonemapping_pars_fragment:"",t.toneMapping!==ei?gf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,mf("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ji).join(`
`)),a=Zo(a),a=Bh(a,t),a=zh(a,t),o=Zo(o),o=Bh(o,t),o=zh(o,t),a=Fh(a),o=Fh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=x+_+a,P=x+g+o,T=Uh(i,i.VERTEX_SHADER,A),S=Uh(i,i.FRAGMENT_SHADER,P);function O(v){if(r.debug.checkShaderErrors){let C=i.getProgramInfoLog(m).trim(),R=i.getShaderInfoLog(T).trim(),G=i.getShaderInfoLog(S).trim(),Z=!0,te=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,T,S);else{let W=Oh(i,T,"vertex"),J=Oh(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+C+`
`+W+`
`+J)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):R!==""&&G!==""||(te=!1);te&&(v.diagnostics={runnable:Z,programLog:C,vertexShader:{log:R,prefix:_},fragmentShader:{log:G,prefix:g}})}i.deleteShader(T),i.deleteShader(S),w=new nr(i,m),b=(function(C,R){let G={},Z=C.getProgramParameter(R,C.ACTIVE_ATTRIBUTES);for(let te=0;te<Z;te++){let W=C.getActiveAttrib(R,te),J=W.name,k=1;W.type===C.FLOAT_MAT2&&(k=2),W.type===C.FLOAT_MAT3&&(k=3),W.type===C.FLOAT_MAT4&&(k=4),G[J]={type:W.type,location:C.getAttribLocation(R,J),locationSize:k}}return G})(i,m)}let w,b;i.attachShader(m,T),i.attachShader(m,S),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return w===void 0&&O(this),w},this.getAttributes=function(){return b===void 0&&O(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(m,pf)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ff++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=S,this}var Sf=0,Jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $o(e),t.set(e,n)),n}},$o=class{constructor(e){this.id=Sf++,this.code=e,this.usedTimes=0}};function Tf(r,e,t,n,i,s,a){let o=new qr,l=new Jo,c=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,p=i.vertexTextures,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,_,g,x,A){let P=x.fog,T=A.geometry,S=m.isMeshStandardMaterial?x.environment:null,O=(m.isMeshStandardMaterial?t:e).get(m.envMap||S),w=O&&O.mapping===Ua?O.image.height:null,b=f[m.type];m.precision!==null&&(u=i.getMaxPrecision(m.precision),u!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",u,"instead."));let M=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,v=M!==void 0?M.length:0,C,R,G,Z,te=0;if(T.morphAttributes.position!==void 0&&(te=1),T.morphAttributes.normal!==void 0&&(te=2),T.morphAttributes.color!==void 0&&(te=3),b){let _t=_n[b];C=_t.vertexShader,R=_t.fragmentShader}else C=m.vertexShader,R=m.fragmentShader,l.update(m),G=l.getVertexShaderID(m),Z=l.getFragmentShaderID(m);let W=r.getRenderTarget(),J=A.isInstancedMesh===!0,k=A.isBatchedMesh===!0,K=!!m.map,me=!!m.matcap,N=!!O,D=!!m.aoMap,j=!!m.lightMap,H=!!m.bumpMap,F=!!m.normalMap,se=!!m.displacementMap,V=!!m.emissiveMap,X=!!m.metalnessMap,ne=!!m.roughnessMap,ce=m.anisotropy>0,ae=m.clearcoat>0,L=m.iridescence>0,le=m.sheen>0,Q=m.transmission>0,ie=ce&&!!m.anisotropyMap,ue=ae&&!!m.clearcoatMap,ye=ae&&!!m.clearcoatNormalMap,_e=ae&&!!m.clearcoatRoughnessMap,Te=L&&!!m.iridescenceMap,Ie=L&&!!m.iridescenceThicknessMap,be=le&&!!m.sheenColorMap,we=le&&!!m.sheenRoughnessMap,ze=!!m.specularMap,xt=!!m.specularColorMap,E=!!m.specularIntensityMap,z=Q&&!!m.transmissionMap,q=Q&&!!m.thicknessMap,ee=!!m.gradientMap,ge=!!m.alphaMap,Ne=m.alphaTest>0,Re=!!m.alphaHash,Be=!!m.extensions,Le=!!T.attributes.uv1,$=!!T.attributes.uv2,ht=!!T.attributes.uv3,ln=ei;return m.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(ln=r.toneMapping)),{isWebGL2:h,shaderID:b,shaderType:m.type,shaderName:m.name,vertexShader:C,fragmentShader:R,defines:m.defines,customVertexShaderID:G,customFragmentShaderID:Z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:u,batching:k,instancing:J,instancingColor:J&&A.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:W===null?r.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:wt,map:K,matcap:me,envMap:N,envMapMode:N&&O.mapping,envMapCubeUVHeight:w,aoMap:D,lightMap:j,bumpMap:H,normalMap:F,displacementMap:p&&se,emissiveMap:V,normalMapObjectSpace:F&&m.normalMapType===1,normalMapTangentSpace:F&&m.normalMapType===0,metalnessMap:X,roughnessMap:ne,anisotropy:ce,anisotropyMap:ie,clearcoat:ae,clearcoatMap:ue,clearcoatNormalMap:ye,clearcoatRoughnessMap:_e,iridescence:L,iridescenceMap:Te,iridescenceThicknessMap:Ie,sheen:le,sheenColorMap:be,sheenRoughnessMap:we,specularMap:ze,specularColorMap:xt,specularIntensityMap:E,transmission:Q,transmissionMap:z,thicknessMap:q,gradientMap:ee,opaque:m.transparent===!1&&m.blending===1,alphaMap:ge,alphaTest:Ne,alphaHash:Re,combine:m.combine,mapUv:K&&y(m.map.channel),aoMapUv:D&&y(m.aoMap.channel),lightMapUv:j&&y(m.lightMap.channel),bumpMapUv:H&&y(m.bumpMap.channel),normalMapUv:F&&y(m.normalMap.channel),displacementMapUv:se&&y(m.displacementMap.channel),emissiveMapUv:V&&y(m.emissiveMap.channel),metalnessMapUv:X&&y(m.metalnessMap.channel),roughnessMapUv:ne&&y(m.roughnessMap.channel),anisotropyMapUv:ie&&y(m.anisotropyMap.channel),clearcoatMapUv:ue&&y(m.clearcoatMap.channel),clearcoatNormalMapUv:ye&&y(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&y(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&y(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&y(m.iridescenceThicknessMap.channel),sheenColorMapUv:be&&y(m.sheenColorMap.channel),sheenRoughnessMapUv:we&&y(m.sheenRoughnessMap.channel),specularMapUv:ze&&y(m.specularMap.channel),specularColorMapUv:xt&&y(m.specularColorMap.channel),specularIntensityMapUv:E&&y(m.specularIntensityMap.channel),transmissionMapUv:z&&y(m.transmissionMap.channel),thicknessMapUv:q&&y(m.thicknessMap.channel),alphaMapUv:ge&&y(m.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(F||ce),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,vertexUv1s:Le,vertexUv2s:$,vertexUv3s:ht,pointsUvs:A.isPoints===!0&&!!T.attributes.uv&&(K||ge),fog:!!P,useFog:m.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:A.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:v,morphTextureStride:te,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:ln,useLegacyLights:r._useLegacyLights,decodeVideoTexture:K&&m.map.isVideoTexture===!0&&rt.getTransfer(m.map.colorSpace)===ut,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Wt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Be&&m.extensions.derivatives===!0,extensionFragDepth:Be&&m.extensions.fragDepth===!0,extensionDrawBuffers:Be&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Be&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Be&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)_.push(g),_.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)})(_,m),(function(g,x){o.disableAll(),x.isWebGL2&&o.enable(0),x.supportsVertexTextures&&o.enable(1),x.instancing&&o.enable(2),x.instancingColor&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),g.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.skinning&&o.enable(4),x.morphTargets&&o.enable(5),x.morphNormals&&o.enable(6),x.morphColors&&o.enable(7),x.premultipliedAlpha&&o.enable(8),x.shadowMapEnabled&&o.enable(9),x.useLegacyLights&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),g.push(o.mask)})(_,m),_.push(r.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=f[m.type],g;if(_){let x=_n[_];g=lp.clone(x.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,_){let g;for(let x=0,A=c.length;x<A;x++){let P=c[x];if(P.cacheKey===_){g=P,++g.usedTimes;break}}return g===void 0&&(g=new bf(r,_,m,s),c.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let _=c.indexOf(m);c[_]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function wf(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Ef(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Gh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Hh(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,d){let p=r[e];return p===void 0?(p={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=p):(p.id=a.id,p.object=a,p.geometry=o,p.material=l,p.groupOrder=c,p.renderOrder=a.renderOrder,p.z=h,p.group=d),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,d){let p=s(a,o,l,c,h,d);l.transmission>0?n.push(p):l.transparent===!0?i.push(p):t.push(p)},unshift:function(a,o,l,c,h,d){let p=s(a,o,l,c,h,d);l.transmission>0?n.unshift(p):l.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Ef),n.length>1&&n.sort(o||Gh),i.length>1&&i.sort(o||Gh)}}}function Af(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Hh,r.set(e,[i])):t>=n.length?(i=new Hh,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Rf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I}}return r[e.id]=t,t}}}var Cf=0;function Lf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Pf(r,e){let t=new Rf,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,a=new De,o=new De;return{setup:function(l,c){let h=0,d=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,f=0,y=0,m=0,_=0,g=0,x=0,A=0,P=0,T=0,S=0;l.sort(Lf);let O=c===!0?Math.PI:1;for(let b=0,M=l.length;b<M;b++){let v=l[b],C=v.color,R=v.intensity,G=v.distance,Z=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=C.r*R*O,d+=C.g*R*O,p+=C.b*R*O;else if(v.isLightProbe){for(let te=0;te<9;te++)i.probe[te].addScaledVector(v.sh.coefficients[te],R);S++}else if(v.isDirectionalLight){let te=t.get(v);if(te.color.copy(v.color).multiplyScalar(v.intensity*O),v.castShadow){let W=v.shadow,J=n.get(v);J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[u]=J,i.directionalShadowMap[u]=Z,i.directionalShadowMatrix[u]=v.shadow.matrix,g++}i.directional[u]=te,u++}else if(v.isSpotLight){let te=t.get(v);te.position.setFromMatrixPosition(v.matrixWorld),te.color.copy(C).multiplyScalar(R*O),te.distance=G,te.coneCos=Math.cos(v.angle),te.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),te.decay=v.decay,i.spot[y]=te;let W=v.shadow;if(v.map&&(i.spotLightMap[P]=v.map,P++,W.updateMatrices(v),v.castShadow&&T++),i.spotLightMatrix[y]=W.matrix,v.castShadow){let J=n.get(v);J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=Z,A++}y++}else if(v.isRectAreaLight){let te=t.get(v);te.color.copy(C).multiplyScalar(R),te.halfWidth.set(.5*v.width,0,0),te.halfHeight.set(0,.5*v.height,0),i.rectArea[m]=te,m++}else if(v.isPointLight){let te=t.get(v);if(te.color.copy(v.color).multiplyScalar(v.intensity*O),te.distance=v.distance,te.decay=v.decay,v.castShadow){let W=v.shadow,J=n.get(v);J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[f]=J,i.pointShadowMap[f]=Z,i.pointShadowMatrix[f]=v.shadow.matrix,x++}i.point[f]=te,f++}else if(v.isHemisphereLight){let te=t.get(v);te.skyColor.copy(v.color).multiplyScalar(R*O),te.groundColor.copy(v.groundColor).multiplyScalar(R*O),i.hemi[_]=te,_++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let w=i.hash;w.directionalLength===u&&w.pointLength===f&&w.spotLength===y&&w.rectAreaLength===m&&w.hemiLength===_&&w.numDirectionalShadows===g&&w.numPointShadows===x&&w.numSpotShadows===A&&w.numSpotMaps===P&&w.numLightProbes===S||(i.directional.length=u,i.spot.length=y,i.rectArea.length=m,i.point.length=f,i.hemi.length=_,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=A+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,w.directionalLength=u,w.pointLength=f,w.spotLength=y,w.rectAreaLength=m,w.hemiLength=_,w.numDirectionalShadows=g,w.numPointShadows=x,w.numSpotShadows=A,w.numSpotMaps=P,w.numLightProbes=S,i.version=Cf++)},setupView:function(l,c){let h=0,d=0,p=0,u=0,f=0,y=c.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let g=l[m];if(g.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),h++}else if(g.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),p++}else if(g.isRectAreaLight){let x=i.rectArea[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),o.identity(),a.copy(g.matrixWorld),a.premultiply(y),o.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),u++}else if(g.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),d++}else if(g.isHemisphereLight){let x=i.hemi[f];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(y),f++}}},state:i}}function Vh(r,e){let t=new Pf(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function If(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new Vh(r,e),t.set(n,[a])):i>=s.length?(a=new Vh(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var Qo=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nf(r,e,t){let n=new hr,i=new fe,s=new fe,a=new at,o=new Qo({depthPacking:3201}),l=new el,c={},h=t.maxTextureSize,d={[Sn]:Wt,[Wt]:Sn,2:2},p=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:`void main() {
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
}`}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new tt;f.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ae(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let _=this.type;function g(T,S){let O=e.update(y);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new zn(i.x,i.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(S,null,O,p,y,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(S,null,O,u,y,null)}function x(T,S,O,w){let b=null,M=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(M!==void 0)b=M;else if(b=O.isPointLight===!0?l:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let v=b.uuid,C=S.uuid,R=c[v];R===void 0&&(R={},c[v]=R);let G=R[C];G===void 0&&(G=b.clone(),R[C]=G,S.addEventListener("dispose",P)),b=G}return b.visible=S.visible,b.wireframe=S.wireframe,b.side=w===Dn?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:d[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0&&(r.properties.get(b).light=O),b}function A(T,S,O,w,b){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Dn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);let v=e.update(T),C=T.material;if(Array.isArray(C)){let R=v.groups;for(let G=0,Z=R.length;G<Z;G++){let te=R[G],W=C[te.materialIndex];if(W&&W.visible){let J=x(T,W,w,b);T.onBeforeShadow(r,T,S,O,v,J,te),r.renderBufferDirect(O,null,v,J,T,te),T.onAfterShadow(r,T,S,O,v,J,te)}}}else if(C.visible){let R=x(T,C,w,b);T.onBeforeShadow(r,T,S,O,v,R,null),r.renderBufferDirect(O,null,v,R,T,null),T.onAfterShadow(r,T,S,O,v,R,null)}}let M=T.children;for(let v=0,C=M.length;v<C;v++)A(M[v],S,O,w,b)}function P(T){T.target.removeEventListener("dispose",P);for(let S in c){let O=c[S],w=T.target.uuid;w in O&&(O[w].dispose(),delete O[w])}}this.render=function(T,S,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=r.getRenderTarget(),b=r.getActiveCubeFace(),M=r.getActiveMipmapLevel(),v=r.state;v.setBlending(0),v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let C=_!==Dn&&this.type===Dn,R=_===Dn&&this.type!==Dn;for(let G=0,Z=T.length;G<Z;G++){let te=T[G],W=te.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let J=W.getFrameExtents();if(i.multiply(J),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,W.mapSize.y=s.y)),W.map===null||C===!0||R===!0){let K=this.type!==Dn?{minFilter:Ct,magFilter:Ct}:{};W.map!==null&&W.map.dispose(),W.map=new zn(i.x,i.y,K),W.map.texture.name=te.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let k=W.getViewportCount();for(let K=0;K<k;K++){let me=W.getViewport(K);a.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),v.viewport(a),W.updateMatrices(te,K),n=W.getFrustum(),A(S,O,W.camera,te,this.type)}W.isPointLightShadow!==!0&&this.type===Dn&&g(W,O),W.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(w,b,M)}}function Df(r,e,t){let n=t.isWebGL2,i=new function(){let L=!1,le=new at,Q=null,ie=new at(0,0,0,0);return{setMask:function(ue){Q===ue||L||(r.colorMask(ue,ue,ue,ue),Q=ue)},setLocked:function(ue){L=ue},setClear:function(ue,ye,_e,Te,Ie){Ie===!0&&(ue*=Te,ye*=Te,_e*=Te),le.set(ue,ye,_e,Te),ie.equals(le)===!1&&(r.clearColor(ue,ye,_e,Te),ie.copy(le))},reset:function(){L=!1,Q=null,ie.set(-1,0,0,0)}}},s=new function(){let L=!1,le=null,Q=null,ie=null;return{setTest:function(ue){ue?H(r.DEPTH_TEST):F(r.DEPTH_TEST)},setMask:function(ue){le===ue||L||(r.depthMask(ue),le=ue)},setFunc:function(ue){if(Q!==ue){switch(ue){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Q=ue}},setLocked:function(ue){L=ue},setClear:function(ue){ie!==ue&&(r.clearDepth(ue),ie=ue)},reset:function(){L=!1,le=null,Q=null,ie=null}}},a=new function(){let L=!1,le=null,Q=null,ie=null,ue=null,ye=null,_e=null,Te=null,Ie=null;return{setTest:function(be){L||(be?H(r.STENCIL_TEST):F(r.STENCIL_TEST))},setMask:function(be){le===be||L||(r.stencilMask(be),le=be)},setFunc:function(be,we,ze){Q===be&&ie===we&&ue===ze||(r.stencilFunc(be,we,ze),Q=be,ie=we,ue=ze)},setOp:function(be,we,ze){ye===be&&_e===we&&Te===ze||(r.stencilOp(be,we,ze),ye=be,_e=we,Te=ze)},setLocked:function(be){L=be},setClear:function(be){Ie!==be&&(r.clearStencil(be),Ie=be)},reset:function(){L=!1,le=null,Q=null,ie=null,ue=null,ye=null,_e=null,Te=null,Ie=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,p=[],u=null,f=!1,y=null,m=null,_=null,g=null,x=null,A=null,P=null,T=new Pe(0,0,0),S=0,O=!1,w=null,b=null,M=null,v=null,C=null,R=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,te=r.getParameter(r.VERSION);te.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(te)[1]),G=Z>=1):te.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),G=Z>=2);let W=null,J={},k=r.getParameter(r.SCISSOR_BOX),K=r.getParameter(r.VIEWPORT),me=new at().fromArray(k),N=new at().fromArray(K);function D(L,le,Q,ie){let ue=new Uint8Array(4),ye=r.createTexture();r.bindTexture(L,ye),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _e=0;_e<Q;_e++)!n||L!==r.TEXTURE_3D&&L!==r.TEXTURE_2D_ARRAY?r.texImage2D(le+_e,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage3D(le,0,r.RGBA,1,1,ie,0,r.RGBA,r.UNSIGNED_BYTE,ue);return ye}let j={};function H(L){c[L]!==!0&&(r.enable(L),c[L]=!0)}function F(L){c[L]!==!1&&(r.disable(L),c[L]=!1)}j[r.TEXTURE_2D]=D(r.TEXTURE_2D,r.TEXTURE_2D,1),j[r.TEXTURE_CUBE_MAP]=D(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(j[r.TEXTURE_2D_ARRAY]=D(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),j[r.TEXTURE_3D]=D(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),H(r.DEPTH_TEST),s.setFunc(3),ne(!1),ce(1),H(r.CULL_FACE),X(0);let se={[yi]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)se[103]=r.MIN,se[104]=r.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&(se[103]=L.MIN_EXT,se[104]=L.MAX_EXT)}let V={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Uo]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Oo]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function X(L,le,Q,ie,ue,ye,_e,Te,Ie,be){if(L!==0){if(f===!1&&(H(r.BLEND),f=!0),L===5)ue=ue||le,ye=ye||Q,_e=_e||ie,le===m&&ue===x||(r.blendEquationSeparate(se[le],se[ue]),m=le,x=ue),Q===_&&ie===g&&ye===A&&_e===P||(r.blendFuncSeparate(V[Q],V[ie],V[ye],V[_e]),_=Q,g=ie,A=ye,P=_e),Te.equals(T)!==!1&&Ie===S||(r.blendColor(Te.r,Te.g,Te.b,Ie),T.copy(Te),S=Ie),y=L,O=!1;else if(L!==y||be!==O){if(m===yi&&x===yi||(r.blendEquation(r.FUNC_ADD),m=yi,x=yi),be)switch(L){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L)}else switch(L){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L)}_=null,g=null,A=null,P=null,T.set(0,0,0),S=0,y=L,O=be}}else f===!0&&(F(r.BLEND),f=!1)}function ne(L){w!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),w=L)}function ce(L){L!==0?(H(r.CULL_FACE),L!==b&&(L===1?r.cullFace(r.BACK):L===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):F(r.CULL_FACE),b=L}function ae(L,le,Q){L?(H(r.POLYGON_OFFSET_FILL),v===le&&C===Q||(r.polygonOffset(le,Q),v=le,C=Q)):F(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:H,disable:F,bindFramebuffer:function(L,le){return h[L]!==le&&(r.bindFramebuffer(L,le),h[L]=le,n&&(L===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=le),L===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=le)),!0)},drawBuffers:function(L,le){let Q=p,ie=!1;if(L)if(Q=d.get(le),Q===void 0&&(Q=[],d.set(le,Q)),L.isWebGLMultipleRenderTargets){let ue=L.texture;if(Q.length!==ue.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let ye=0,_e=ue.length;ye<_e;ye++)Q[ye]=r.COLOR_ATTACHMENT0+ye;Q.length=ue.length,ie=!0}}else Q[0]!==r.COLOR_ATTACHMENT0&&(Q[0]=r.COLOR_ATTACHMENT0,ie=!0);else Q[0]!==r.BACK&&(Q[0]=r.BACK,ie=!0);ie&&(t.isWebGL2?r.drawBuffers(Q):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Q))},useProgram:function(L){return u!==L&&(r.useProgram(L),u=L,!0)},setBlending:X,setMaterial:function(L,le){L.side===2?F(r.CULL_FACE):H(r.CULL_FACE);let Q=L.side===Wt;le&&(Q=!Q),ne(Q),L.blending===1&&L.transparent===!1?X(0):X(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),i.setMask(L.colorWrite);let ie=L.stencilWrite;a.setTest(ie),ie&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?H(r.SAMPLE_ALPHA_TO_COVERAGE):F(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ne,setCullFace:ce,setLineWidth:function(L){L!==M&&(G&&r.lineWidth(L),M=L)},setPolygonOffset:ae,setScissorTest:function(L){L?H(r.SCISSOR_TEST):F(r.SCISSOR_TEST)},activeTexture:function(L){L===void 0&&(L=r.TEXTURE0+R-1),W!==L&&(r.activeTexture(L),W=L)},bindTexture:function(L,le,Q){Q===void 0&&(Q=W===null?r.TEXTURE0+R-1:W);let ie=J[Q];ie===void 0&&(ie={type:void 0,texture:void 0},J[Q]=ie),ie.type===L&&ie.texture===le||(W!==Q&&(r.activeTexture(Q),W=Q),r.bindTexture(L,le||j[L]),ie.type=L,ie.texture=le)},unbindTexture:function(){let L=J[W];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},updateUBOMapping:function(L,le){let Q=l.get(le);Q===void 0&&(Q=new WeakMap,l.set(le,Q));let ie=Q.get(L);ie===void 0&&(ie=r.getUniformBlockIndex(le,L.name),Q.set(L,ie))},uniformBlockBinding:function(L,le){let Q=l.get(le).get(L);o.get(le)!==Q&&(r.uniformBlockBinding(le,Q,L.__bindingPointIndex),o.set(le,Q))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}},scissor:function(L){me.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),me.copy(L))},viewport:function(L){N.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),N.copy(L))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},W=null,J={},h={},d=new WeakMap,p=[],u=null,f=!1,y=null,m=null,_=null,g=null,x=null,A=null,P=null,T=new Pe(0,0,0),S=0,O=!1,w=null,b=null,M=null,v=null,C=null,me.set(0,0,r.canvas.width,r.canvas.height),N.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function Uf(r,e,t,n,i,s,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(N,D){return u?new OffscreenCanvas(N,D):jr("canvas")}function y(N,D,j,H){let F=1;if((N.width>H||N.height>H)&&(F=H/Math.max(N.width,N.height)),F<1||D===!0){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){let se=D?aa:Math.floor,V=se(F*N.width),X=se(F*N.height);d===void 0&&(d=f(V,X));let ne=j?f(V,X):d;return ne.width=V,ne.height=X,ne.getContext("2d").drawImage(N,0,0,V,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+V+"x"+X+")."),ne}return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N}return N}function m(N){return Ho(N.width)&&Ho(N.height)}function _(N,D){return N.generateMipmaps&&D&&N.minFilter!==Ct&&N.minFilter!==Ut}function g(N){r.generateMipmap(N)}function x(N,D,j,H,F=!1){if(o===!1)return D;if(N!==null){if(r[N]!==void 0)return r[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=D;if(D===r.RED&&(j===r.FLOAT&&(se=r.R32F),j===r.HALF_FLOAT&&(se=r.R16F),j===r.UNSIGNED_BYTE&&(se=r.R8)),D===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(se=r.R8UI),j===r.UNSIGNED_SHORT&&(se=r.R16UI),j===r.UNSIGNED_INT&&(se=r.R32UI),j===r.BYTE&&(se=r.R8I),j===r.SHORT&&(se=r.R16I),j===r.INT&&(se=r.R32I)),D===r.RG&&(j===r.FLOAT&&(se=r.RG32F),j===r.HALF_FLOAT&&(se=r.RG16F),j===r.UNSIGNED_BYTE&&(se=r.RG8)),D===r.RGBA){let V=F?na:rt.getTransfer(H);j===r.FLOAT&&(se=r.RGBA32F),j===r.HALF_FLOAT&&(se=r.RGBA16F),j===r.UNSIGNED_BYTE&&(se=V===ut?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT_4_4_4_4&&(se=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(se=r.RGB5_A1)}return se!==r.R16F&&se!==r.R32F&&se!==r.RG16F&&se!==r.RG32F&&se!==r.RGBA16F&&se!==r.RGBA32F||e.get("EXT_color_buffer_float"),se}function A(N,D,j){return _(N,j)===!0||N.isFramebufferTexture&&N.minFilter!==Ct&&N.minFilter!==Ut?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function P(N){return N===Ct||N===ta||N===zr?r.NEAREST:r.LINEAR}function T(N){let D=N.target;D.removeEventListener("dispose",T),(function(j){let H=n.get(j);if(H.__webglInit===void 0)return;let F=j.source,se=p.get(F);if(se){let V=se[H.__cacheKey];V.usedTimes--,V.usedTimes===0&&O(j),Object.keys(se).length===0&&p.delete(F)}n.remove(j)})(D),D.isVideoTexture&&h.delete(D)}function S(N){let D=N.target;D.removeEventListener("dispose",S),(function(j){let H=j.texture,F=n.get(j),se=n.get(H);if(se.__webglTexture!==void 0&&(r.deleteTexture(se.__webglTexture),a.memory.textures--),j.depthTexture&&j.depthTexture.dispose(),j.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(F.__webglFramebuffer[V]))for(let X=0;X<F.__webglFramebuffer[V].length;X++)r.deleteFramebuffer(F.__webglFramebuffer[V][X]);else r.deleteFramebuffer(F.__webglFramebuffer[V]);F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer[V])}else{if(Array.isArray(F.__webglFramebuffer))for(let V=0;V<F.__webglFramebuffer.length;V++)r.deleteFramebuffer(F.__webglFramebuffer[V]);else r.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&r.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let V=0;V<F.__webglColorRenderbuffer.length;V++)F.__webglColorRenderbuffer[V]&&r.deleteRenderbuffer(F.__webglColorRenderbuffer[V]);F.__webglDepthRenderbuffer&&r.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(j.isWebGLMultipleRenderTargets)for(let V=0,X=H.length;V<X;V++){let ne=n.get(H[V]);ne.__webglTexture&&(r.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(H[V])}n.remove(H),n.remove(j)})(D)}function O(N){let D=n.get(N);r.deleteTexture(D.__webglTexture);let j=N.source;delete p.get(j)[D.__cacheKey],a.memory.textures--}let w=0;function b(N,D){let j=n.get(N);if(N.isVideoTexture&&(function(H){let F=a.render.frame;h.get(H)!==F&&(h.set(H,F),H.update())})(N),N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){let H=N.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(H.complete!==!1)return void Z(j,N,D);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+D)}let M={[Si]:r.REPEAT,[mn]:r.CLAMP_TO_EDGE,[Wr]:r.MIRRORED_REPEAT},v={[Ct]:r.NEAREST,[ta]:r.NEAREST_MIPMAP_NEAREST,[zr]:r.NEAREST_MIPMAP_LINEAR,[Ut]:r.LINEAR,[Dl]:r.LINEAR_MIPMAP_NEAREST,[Bn]:r.LINEAR_MIPMAP_LINEAR},C={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function R(N,D,j){if(j?(r.texParameteri(N,r.TEXTURE_WRAP_S,M[D.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,M[D.wrapT]),N!==r.TEXTURE_3D&&N!==r.TEXTURE_2D_ARRAY||r.texParameteri(N,r.TEXTURE_WRAP_R,M[D.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,v[D.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,v[D.minFilter])):(r.texParameteri(N,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(N,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),N!==r.TEXTURE_3D&&N!==r.TEXTURE_2D_ARRAY||r.texParameteri(N,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),D.wrapS===mn&&D.wrapT===mn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(N,r.TEXTURE_MAG_FILTER,P(D.magFilter)),r.texParameteri(N,r.TEXTURE_MIN_FILTER,P(D.minFilter)),D.minFilter!==Ct&&D.minFilter!==Ut&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),D.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,C[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let H=e.get("EXT_texture_filter_anisotropic");if(D.magFilter===Ct||D.minFilter!==zr&&D.minFilter!==Bn||D.type===On&&e.has("OES_texture_float_linear")===!1||o===!1&&D.type===Xr&&e.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(r.texParameterf(N,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function G(N,D){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",T));let H=D.source,F=p.get(H);F===void 0&&(F={},p.set(H,F));let se=(function(V){let X=[];return X.push(V.wrapS),X.push(V.wrapT),X.push(V.wrapR||0),X.push(V.magFilter),X.push(V.minFilter),X.push(V.anisotropy),X.push(V.internalFormat),X.push(V.format),X.push(V.type),X.push(V.generateMipmaps),X.push(V.premultiplyAlpha),X.push(V.flipY),X.push(V.unpackAlignment),X.push(V.colorSpace),X.join()})(D);if(se!==N.__cacheKey){F[se]===void 0&&(F[se]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,j=!0),F[se].usedTimes++;let V=F[N.__cacheKey];V!==void 0&&(F[N.__cacheKey].usedTimes--,V.usedTimes===0&&O(D)),N.__cacheKey=se,N.__webglTexture=F[se].texture}return j}function Z(N,D,j){let H=r.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(H=r.TEXTURE_2D_ARRAY),D.isData3DTexture&&(H=r.TEXTURE_3D);let F=G(N,D),se=D.source;t.bindTexture(H,N.__webglTexture,r.TEXTURE0+j);let V=n.get(se);if(se.version!==V.__version||F===!0){t.activeTexture(r.TEXTURE0+j);let X=rt.getPrimaries(rt.workingColorSpace),ne=D.colorSpace===vn?null:rt.getPrimaries(D.colorSpace),ce=D.colorSpace===vn||X===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,D.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,D.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ae=(function(we){return!o&&(we.wrapS!==mn||we.wrapT!==mn||we.minFilter!==Ct&&we.minFilter!==Ut)})(D)&&m(D.image)===!1,L=y(D.image,ae,!1,i.maxTextureSize);L=me(D,L);let le=m(L)||o,Q=s.convert(D.format,D.colorSpace),ie,ue=s.convert(D.type),ye=x(D.internalFormat,Q,ue,D.colorSpace,D.isVideoTexture);R(H,D,le);let _e=D.mipmaps,Te=o&&D.isVideoTexture!==!0&&ye!==wu,Ie=V.__version===void 0||F===!0,be=A(D,L,le);if(D.isDepthTexture)ye=r.DEPTH_COMPONENT,o?ye=D.type===On?r.DEPTH_COMPONENT32F:D.type===$n?r.DEPTH_COMPONENT24:D.type===vi?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:D.type===On&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Mi&&ye===r.DEPTH_COMPONENT&&D.type!==Ul&&D.type!==$n&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=$n,ue=s.convert(D.type)),D.format===sr&&ye===r.DEPTH_COMPONENT&&(ye=r.DEPTH_STENCIL,D.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=vi,ue=s.convert(D.type))),Ie&&(Te?t.texStorage2D(r.TEXTURE_2D,1,ye,L.width,L.height):t.texImage2D(r.TEXTURE_2D,0,ye,L.width,L.height,0,Q,ue,null));else if(D.isDataTexture)if(_e.length>0&&le){Te&&Ie&&t.texStorage2D(r.TEXTURE_2D,be,ye,_e[0].width,_e[0].height);for(let we=0,ze=_e.length;we<ze;we++)ie=_e[we],Te?t.texSubImage2D(r.TEXTURE_2D,we,0,0,ie.width,ie.height,Q,ue,ie.data):t.texImage2D(r.TEXTURE_2D,we,ye,ie.width,ie.height,0,Q,ue,ie.data);D.generateMipmaps=!1}else Te?(Ie&&t.texStorage2D(r.TEXTURE_2D,be,ye,L.width,L.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,L.width,L.height,Q,ue,L.data)):t.texImage2D(r.TEXTURE_2D,0,ye,L.width,L.height,0,Q,ue,L.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Te&&Ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,be,ye,_e[0].width,_e[0].height,L.depth);for(let we=0,ze=_e.length;we<ze;we++)ie=_e[we],D.format!==gn?Q!==null?Te?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,ie.width,ie.height,L.depth,Q,ie.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,we,ye,ie.width,ie.height,L.depth,0,ie.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?t.texSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,ie.width,ie.height,L.depth,Q,ue,ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,we,ye,ie.width,ie.height,L.depth,0,Q,ue,ie.data)}else{Te&&Ie&&t.texStorage2D(r.TEXTURE_2D,be,ye,_e[0].width,_e[0].height);for(let we=0,ze=_e.length;we<ze;we++)ie=_e[we],D.format!==gn?Q!==null?Te?t.compressedTexSubImage2D(r.TEXTURE_2D,we,0,0,ie.width,ie.height,Q,ie.data):t.compressedTexImage2D(r.TEXTURE_2D,we,ye,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?t.texSubImage2D(r.TEXTURE_2D,we,0,0,ie.width,ie.height,Q,ue,ie.data):t.texImage2D(r.TEXTURE_2D,we,ye,ie.width,ie.height,0,Q,ue,ie.data)}else if(D.isDataArrayTexture)Te?(Ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,be,ye,L.width,L.height,L.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,Q,ue,L.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ye,L.width,L.height,L.depth,0,Q,ue,L.data);else if(D.isData3DTexture)Te?(Ie&&t.texStorage3D(r.TEXTURE_3D,be,ye,L.width,L.height,L.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,Q,ue,L.data)):t.texImage3D(r.TEXTURE_3D,0,ye,L.width,L.height,L.depth,0,Q,ue,L.data);else if(D.isFramebufferTexture){if(Ie)if(Te)t.texStorage2D(r.TEXTURE_2D,be,ye,L.width,L.height);else{let we=L.width,ze=L.height;for(let xt=0;xt<be;xt++)t.texImage2D(r.TEXTURE_2D,xt,ye,we,ze,0,Q,ue,null),we>>=1,ze>>=1}}else if(_e.length>0&&le){Te&&Ie&&t.texStorage2D(r.TEXTURE_2D,be,ye,_e[0].width,_e[0].height);for(let we=0,ze=_e.length;we<ze;we++)ie=_e[we],Te?t.texSubImage2D(r.TEXTURE_2D,we,0,0,Q,ue,ie):t.texImage2D(r.TEXTURE_2D,we,ye,Q,ue,ie);D.generateMipmaps=!1}else Te?(Ie&&t.texStorage2D(r.TEXTURE_2D,be,ye,L.width,L.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,Q,ue,L)):t.texImage2D(r.TEXTURE_2D,0,ye,Q,ue,L);_(D,le)&&g(H),V.__version=se.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function te(N,D,j,H,F,se){let V=s.convert(j.format,j.colorSpace),X=s.convert(j.type),ne=x(j.internalFormat,V,X,j.colorSpace);if(!n.get(D).__hasExternalTextures){let ce=Math.max(1,D.width>>se),ae=Math.max(1,D.height>>se);F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?t.texImage3D(F,se,ne,ce,ae,D.depth,0,V,X,null):t.texImage2D(F,se,ne,ce,ae,0,V,X,null)}t.bindFramebuffer(r.FRAMEBUFFER,N),K(D)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,H,F,n.get(j).__webglTexture,0,k(D)):(F===r.TEXTURE_2D||F>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,H,F,n.get(j).__webglTexture,se),t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(N,D,j){if(r.bindRenderbuffer(r.RENDERBUFFER,N),D.depthBuffer&&!D.stencilBuffer){let H=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(j||K(D)){let F=D.depthTexture;F&&F.isDepthTexture&&(F.type===On?H=r.DEPTH_COMPONENT32F:F.type===$n&&(H=r.DEPTH_COMPONENT24));let se=k(D);K(D)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se,H,D.width,D.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,se,H,D.width,D.height)}else r.renderbufferStorage(r.RENDERBUFFER,H,D.width,D.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,N)}else if(D.depthBuffer&&D.stencilBuffer){let H=k(D);j&&K(D)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,H,r.DEPTH24_STENCIL8,D.width,D.height):K(D)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,H,r.DEPTH24_STENCIL8,D.width,D.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,N)}else{let H=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let F=0;F<H.length;F++){let se=H[F],V=s.convert(se.format,se.colorSpace),X=s.convert(se.type),ne=x(se.internalFormat,V,X,se.colorSpace),ce=k(D);j&&K(D)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,ne,D.width,D.height):K(D)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,ne,D.width,D.height):r.renderbufferStorage(r.RENDERBUFFER,ne,D.width,D.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function J(N){let D=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!D.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");(function(H,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,H),!F.depthTexture||!F.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(F.depthTexture).__webglTexture&&F.depthTexture.image.width===F.width&&F.depthTexture.image.height===F.height||(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),b(F.depthTexture,0);let se=n.get(F.depthTexture).__webglTexture,V=k(F);if(F.depthTexture.format===Mi)K(F)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0);else{if(F.depthTexture.format!==sr)throw new Error("Unknown depthTexture format");K(F)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0)}})(D.__webglFramebuffer,N)}else if(j){D.__webglDepthbuffer=[];for(let H=0;H<6;H++)t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer[H]),D.__webglDepthbuffer[H]=r.createRenderbuffer(),W(D.__webglDepthbuffer[H],N,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer=r.createRenderbuffer(),W(D.__webglDepthbuffer,N,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function k(N){return Math.min(i.maxSamples,N.samples)}function K(N){let D=n.get(N);return o&&N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function me(N,D){let j=N.colorSpace,H=N.format,F=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===ko||j!==wt&&j!==vn&&(rt.getTransfer(j)===ut?o===!1?e.has("EXT_sRGB")===!0&&H===gn?(N.format=ko,N.minFilter=Ut,N.generateMipmaps=!1):D=oa.sRGBToLinear(D):H===gn&&F===_i||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),D}this.allocateTextureUnit=function(){let N=w;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),w+=1,N},this.resetTextureUnits=function(){w=0},this.setTexture2D=b,this.setTexture2DArray=function(N,D){let j=n.get(N);N.version>0&&j.__version!==N.version?Z(j,N,D):t.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+D)},this.setTexture3D=function(N,D){let j=n.get(N);N.version>0&&j.__version!==N.version?Z(j,N,D):t.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+D)},this.setTextureCube=function(N,D){let j=n.get(N);N.version>0&&j.__version!==N.version?(function(H,F,se){if(F.image.length!==6)return;let V=G(H,F),X=F.source;t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+se);let ne=n.get(X);if(X.version!==ne.__version||V===!0){t.activeTexture(r.TEXTURE0+se);let ce=rt.getPrimaries(rt.workingColorSpace),ae=F.colorSpace===vn?null:rt.getPrimaries(F.colorSpace),L=F.colorSpace===vn||ce===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,F.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,F.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let le=F.isCompressedTexture||F.image[0].isCompressedTexture,Q=F.image[0]&&F.image[0].isDataTexture,ie=[];for(let E=0;E<6;E++)ie[E]=le||Q?Q?F.image[E].image:F.image[E]:y(F.image[E],!1,!0,i.maxCubemapSize),ie[E]=me(F,ie[E]);let ue=ie[0],ye=m(ue)||o,_e=s.convert(F.format,F.colorSpace),Te=s.convert(F.type),Ie=x(F.internalFormat,_e,Te,F.colorSpace),be=o&&F.isVideoTexture!==!0,we=ne.__version===void 0||V===!0,ze,xt=A(F,ue,ye);if(R(r.TEXTURE_CUBE_MAP,F,ye),le){be&&we&&t.texStorage2D(r.TEXTURE_CUBE_MAP,xt,Ie,ue.width,ue.height);for(let E=0;E<6;E++){ze=ie[E].mipmaps;for(let z=0;z<ze.length;z++){let q=ze[z];F.format!==gn?_e!==null?be?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,z,0,0,q.width,q.height,_e,q.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,z,Ie,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,z,0,0,q.width,q.height,_e,Te,q.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,z,Ie,q.width,q.height,0,_e,Te,q.data)}}}else{ze=F.mipmaps,be&&we&&(ze.length>0&&xt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,xt,Ie,ie[0].width,ie[0].height));for(let E=0;E<6;E++)if(Q){be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,ie[E].width,ie[E].height,_e,Te,ie[E].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,Ie,ie[E].width,ie[E].height,0,_e,Te,ie[E].data);for(let z=0;z<ze.length;z++){let q=ze[z].image[E].image;be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,z+1,0,0,q.width,q.height,_e,Te,q.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,z+1,Ie,q.width,q.height,0,_e,Te,q.data)}}else{be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,_e,Te,ie[E]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,Ie,_e,Te,ie[E]);for(let z=0;z<ze.length;z++){let q=ze[z];be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,z+1,0,0,_e,Te,q.image[E]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+E,z+1,Ie,_e,Te,q.image[E])}}}_(F,ye)&&g(r.TEXTURE_CUBE_MAP),ne.__version=X.version,F.onUpdate&&F.onUpdate(F)}H.__version=F.version})(j,N,D):t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+D)},this.rebindTextures=function(N,D,j){let H=n.get(N);D!==void 0&&te(H.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&J(N)},this.setupRenderTarget=function(N){let D=N.texture,j=n.get(N),H=n.get(D);N.addEventListener("dispose",S),N.isWebGLMultipleRenderTargets!==!0&&(H.__webglTexture===void 0&&(H.__webglTexture=r.createTexture()),H.__version=D.version,a.memory.textures++);let F=N.isWebGLCubeRenderTarget===!0,se=N.isWebGLMultipleRenderTargets===!0,V=m(N)||o;if(F){j.__webglFramebuffer=[];for(let X=0;X<6;X++)if(o&&D.mipmaps&&D.mipmaps.length>0){j.__webglFramebuffer[X]=[];for(let ne=0;ne<D.mipmaps.length;ne++)j.__webglFramebuffer[X][ne]=r.createFramebuffer()}else j.__webglFramebuffer[X]=r.createFramebuffer()}else{if(o&&D.mipmaps&&D.mipmaps.length>0){j.__webglFramebuffer=[];for(let X=0;X<D.mipmaps.length;X++)j.__webglFramebuffer[X]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(se)if(i.drawBuffers){let X=N.texture;for(let ne=0,ce=X.length;ne<ce;ne++){let ae=n.get(X[ne]);ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&N.samples>0&&K(N)===!1){let X=se?D:[D];j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ne=0;ne<X.length;ne++){let ce=X[ne];j.__webglColorRenderbuffer[ne]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[ne]);let ae=s.convert(ce.format,ce.colorSpace),L=s.convert(ce.type),le=x(ce.internalFormat,ae,L,ce.colorSpace,N.isXRRenderTarget===!0),Q=k(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,le,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,j.__webglColorRenderbuffer[ne])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),W(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(F){t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture),R(r.TEXTURE_CUBE_MAP,D,V);for(let X=0;X<6;X++)if(o&&D.mipmaps&&D.mipmaps.length>0)for(let ne=0;ne<D.mipmaps.length;ne++)te(j.__webglFramebuffer[X][ne],N,D,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne);else te(j.__webglFramebuffer[X],N,D,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);_(D,V)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let X=N.texture;for(let ne=0,ce=X.length;ne<ce;ne++){let ae=X[ne],L=n.get(ae);t.bindTexture(r.TEXTURE_2D,L.__webglTexture),R(r.TEXTURE_2D,ae,V),te(j.__webglFramebuffer,N,ae,r.COLOR_ATTACHMENT0+ne,r.TEXTURE_2D,0),_(ae,V)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let X=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(o?X=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(X,H.__webglTexture),R(X,D,V),o&&D.mipmaps&&D.mipmaps.length>0)for(let ne=0;ne<D.mipmaps.length;ne++)te(j.__webglFramebuffer[ne],N,D,r.COLOR_ATTACHMENT0,X,ne);else te(j.__webglFramebuffer,N,D,r.COLOR_ATTACHMENT0,X,0);_(D,V)&&g(X),t.unbindTexture()}N.depthBuffer&&J(N)},this.updateRenderTargetMipmap=function(N){let D=m(N)||o,j=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let H=0,F=j.length;H<F;H++){let se=j[H];if(_(se,D)){let V=N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,X=n.get(se).__webglTexture;t.bindTexture(V,X),g(V),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(N){if(o&&N.samples>0&&K(N)===!1){let D=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],j=N.width,H=N.height,F=r.COLOR_BUFFER_BIT,se=[],V=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=n.get(N),ne=N.isWebGLMultipleRenderTargets===!0;if(ne)for(let ce=0;ce<D.length;ce++)t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let ce=0;ce<D.length;ce++){se.push(r.COLOR_ATTACHMENT0+ce),N.depthBuffer&&se.push(V);let ae=X.__ignoreDepthValues!==void 0&&X.__ignoreDepthValues;if(ae===!1&&(N.depthBuffer&&(F|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&(F|=r.STENCIL_BUFFER_BIT)),ne&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,X.__webglColorRenderbuffer[ce]),ae===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[V]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[V])),ne){let L=n.get(D[ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,L,0)}r.blitFramebuffer(0,0,j,H,0,0,j,H,F,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ne)for(let ce=0;ce<D.length;ce++){t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,X.__webglColorRenderbuffer[ce]);let ae=n.get(D[ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,X.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,ae,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=te,this.useMultisampledRTT=K}function Of(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=rt.getTransfer(s);if(i===_i)return r.UNSIGNED_BYTE;if(i===vu)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Mu)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Ul)return r.UNSIGNED_SHORT;if(i===_u)return r.INT;if(i===$n)return r.UNSIGNED_INT;if(i===On)return r.FLOAT;if(i===Xr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===gn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===Mi)return r.DEPTH_COMPONENT;if(i===sr)return r.DEPTH_STENCIL;if(i===ko)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===bu)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Su)return r.RG_INTEGER;if(i===Tu)return r.RGBA_INTEGER;if(i===Za||i===Ja||i===$a||i===Qa)if(o===ut){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===Za)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===Za)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Pc||i===Ic||i===Nc||i===Dc){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Pc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ic)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===wu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===Uc||i===Oc){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Uc)return o===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Oc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===Bc||i===zc||i===Fc||i===kc||i===Gc||i===Hc||i===Vc||i===Wc||i===Xc||i===jc||i===qc||i===Yc||i===Kc||i===Zc){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===Bc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===eo||i===Jc||i===$c){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===eo)return o===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Qc||i===eh||i===th){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===eo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Qc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===vi?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var tl=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},He=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bf={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),_=this._getHandJoint(c,y);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,f=.005;c.inputState.pinching&&p>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nl=class extends ni{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,f=null,y=t.getContextAttributes(),m=null,_=null,g=[],x=[],A=new fe,P=null,T=new Mt;T.layers.enable(1),T.viewport=new at;let S=new Mt;S.layers.enable(2),S.viewport=new at;let O=[T,S],w=new tl;w.layers.enable(1),w.layers.enable(2);let b=null,M=null;function v(k){let K=x.indexOf(k.inputSource);if(K===-1)return;let me=g[K];me!==void 0&&(me.update(k.inputSource,k.frame,c||a),me.dispatchEvent({type:k.type,data:k.inputSource}))}function C(){i.removeEventListener("select",v),i.removeEventListener("selectstart",v),i.removeEventListener("selectend",v),i.removeEventListener("squeeze",v),i.removeEventListener("squeezestart",v),i.removeEventListener("squeezeend",v),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",R);for(let k=0;k<g.length;k++){let K=x[k];K!==null&&(x[k]=null,g[k].disconnect(K))}b=null,M=null,e.setRenderTarget(m),u=null,p=null,d=null,i=null,_=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}function R(k){for(let K=0;K<k.removed.length;K++){let me=k.removed[K],N=x.indexOf(me);N>=0&&(x[N]=null,g[N].disconnect(me))}for(let K=0;K<k.added.length;K++){let me=k.added[K],N=x.indexOf(me);if(N===-1){for(let j=0;j<g.length;j++){if(j>=x.length){x.push(me),N=j;break}if(x[j]===null){x[j]=me,N=j;break}}if(N===-1)break}let D=g[N];D&&D.connect(me)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=g[k];return K===void 0&&(K=new Gr,g[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=g[k];return K===void 0&&(K=new Gr,g[k]=K),K.getGripSpace()},this.getHand=function(k){let K=g[k];return K===void 0&&(K=new Gr,g[k]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",v),i.addEventListener("selectstart",v),i.addEventListener("selectend",v),i.addEventListener("squeeze",v),i.addEventListener("squeezestart",v),i.addEventListener("squeezeend",v),i.addEventListener("end",C),i.addEventListener("inputsourceschange",R),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:i.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new zn(u.framebufferWidth,u.framebufferHeight,{format:gn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let K=null,me=null,N=null;y.depth&&(N=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=y.stencil?sr:Mi,me=y.stencil?vi:$n);let D={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:s};d=new XRWebGLBinding(i,t),p=d.createProjectionLayer(D),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new zn(p.textureWidth,p.textureHeight,{format:gn,type:_i,depthTexture:new ma(p.textureWidth,p.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=p.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let G=new I,Z=new I;function te(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;w.near=S.near=T.near=k.near,w.far=S.far=T.far=k.far,b===w.near&&M===w.far||(i.updateRenderState({depthNear:w.near,depthFar:w.far}),b=w.near,M=w.far);let K=k.parent,me=w.cameras;te(w,K);for(let N=0;N<me.length;N++)te(me[N],K);me.length===2?(function(N,D,j){G.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(j.matrixWorld);let H=G.distanceTo(Z),F=D.projectionMatrix.elements,se=j.projectionMatrix.elements,V=F[14]/(F[10]-1),X=F[14]/(F[10]+1),ne=(F[9]+1)/F[5],ce=(F[9]-1)/F[5],ae=(F[8]-1)/F[0],L=(se[8]+1)/se[0],le=V*ae,Q=V*L,ie=H/(-ae+L),ue=ie*-ae;D.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ue),N.translateZ(ie),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert();let ye=V+ie,_e=X+ie,Te=le-ue,Ie=Q+(H-ue),be=ne*X/_e*ye,we=ce*X/_e*ye;N.projectionMatrix.makePerspective(Te,Ie,be,we,ye,_e),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()})(w,T,S):w.projectionMatrix.copy(T.projectionMatrix),(function(N,D,j){j===null?N.matrix.copy(D.matrixWorld):(N.matrix.copy(j.matrixWorld),N.matrix.invert(),N.matrix.multiply(D.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(D.projectionMatrix),N.projectionMatrixInverse.copy(D.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=2*lr*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)})(k,w,K)},this.getCamera=function(){return w},this.getFoveation=function(){if(p!==null||u!==null)return l},this.setFoveation=function(k){l=k,p!==null&&(p.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)};let W=null,J=new Iu;J.setAnimationLoop((function(k,K){if(h=K.getViewerPose(c||a),f=K,h!==null){let me=h.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let N=!1;me.length!==w.cameras.length&&(w.cameras.length=0,N=!0);for(let D=0;D<me.length;D++){let j=me[D],H=null;if(u!==null)H=u.getViewport(j);else{let se=d.getViewSubImage(p,j);H=se.viewport,D===0&&(e.setRenderTargetTextures(_,se.colorTexture,p.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(_))}let F=O[D];F===void 0&&(F=new Mt,F.layers.enable(D),F.viewport=new at,O[D]=F),F.matrix.fromArray(j.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(j.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(H.x,H.y,H.width,H.height),D===0&&(w.matrix.copy(F.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),N===!0&&w.cameras.push(F)}}for(let me=0;me<g.length;me++){let N=x[me],D=g[me];N!==null&&D!==void 0&&D.update(N,K,c||a)}W&&W(k,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),f=null})),this.setAnimationLoop=function(k){W=k},this.dispose=function(){}}};function zf(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Wt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Wt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Pu(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Wt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,d,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Ff(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,p,u,f){let y=d.value,m=p+"_"+u;if(f[m]===void 0)return f[m]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let _=f[m];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return f[m]=y,!0}else if(_.equals(y)===!1)return _.copy(y),!0}return!1}function c(d){let p={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(p.boundary=4,p.storage=4):d.isVector2?(p.boundary=8,p.storage=8):d.isVector3||d.isColor?(p.boundary=16,p.storage=12):d.isVector4?(p.boundary=16,p.storage=16):d.isMatrix3?(p.boundary=48,p.storage=48):d.isMatrix4?(p.boundary=64,p.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),p}function h(d){let p=d.target;p.removeEventListener("dispose",h);let u=a.indexOf(p.__bindingPointIndex);a.splice(u,1),r.deleteBuffer(i[p.id]),delete i[p.id],delete s[p.id]}return{bind:function(d,p){let u=p.program;n.uniformBlockBinding(d,u)},update:function(d,p){let u=i[d.id];u===void 0&&((function(m){let _=m.uniforms,g=0,x=16;for(let P=0,T=_.length;P<T;P++){let S=Array.isArray(_[P])?_[P]:[_[P]];for(let O=0,w=S.length;O<w;O++){let b=S[O],M=Array.isArray(b.value)?b.value:[b.value];for(let v=0,C=M.length;v<C;v++){let R=c(M[v]),G=g%x;G!==0&&x-G<R.boundary&&(g+=x-G),b.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=g,g+=R.storage}}}let A=g%x;A>0&&(g+=x-A),m.__size=g,m.__cache={}})(d),u=(function(m){let _=(function(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=_;let g=r.createBuffer(),x=m.__size,A=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,x,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,g),g})(d),i[d.id]=u,d.addEventListener("dispose",h));let f=p.program;n.updateUBOMapping(d,f);let y=e.render.frame;s[d.id]!==y&&((function(m){let _=i[m.id],g=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let A=0,P=g.length;A<P;A++){let T=Array.isArray(g[A])?g[A]:[g[A]];for(let S=0,O=T.length;S<O;S++){let w=T[S];if(l(w,A,S,x)===!0){let b=w.__offset,M=Array.isArray(w.value)?w.value:[w.value],v=0;for(let C=0;C<M.length;C++){let R=M[C],G=c(R);typeof R=="number"||typeof R=="boolean"?(w.__data[0]=R,r.bufferSubData(r.UNIFORM_BUFFER,b+v,w.__data)):R.isMatrix3?(w.__data[0]=R.elements[0],w.__data[1]=R.elements[1],w.__data[2]=R.elements[2],w.__data[3]=0,w.__data[4]=R.elements[3],w.__data[5]=R.elements[4],w.__data[6]=R.elements[5],w.__data[7]=0,w.__data[8]=R.elements[6],w.__data[9]=R.elements[7],w.__data[10]=R.elements[8],w.__data[11]=0):(R.toArray(w.__data,v),v+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,b,w.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=y)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var dr=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,p;this.isWebGLRenderer=!0,p=n!==null?n.getContextAttributes().alpha:a;let u=new Uint32Array(4),f=new Int32Array(4),y=null,m=null,_=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this._useLegacyLights=!1,this.toneMapping=ei,this.toneMappingExposure=1;let x=this,A=!1,P=0,T=0,S=null,O=-1,w=null,b=new at,M=new at,v=null,C=new Pe(0),R=0,G=t.width,Z=t.height,te=1,W=null,J=null,k=new at(0,0,G,Z),K=new at(0,0,G,Z),me=!1,N=new hr,D=!1,j=!1,H=null,F=new De,se=new fe,V=new I,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ne(){return S===null?te:1}let ce,ae,L,le,Q,ie,ue,ye,_e,Te,Ie,be,we,ze,xt,E,z,q,ee,ge,Ne,Re,Be,Le,$=n;function ht(B,Y){for(let re=0;re<B.length;re++){let pe=B[re],he=t.getContext(pe,Y);if(he!==null)return he}return null}try{let B={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",En,!1),t.addEventListener("webglcontextrestored",_s,!1),t.addEventListener("webglcontextcreationerror",wr,!1),$===null){let Y=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&Y.shift(),$=ht(Y,B),$===null)throw ht(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),$.getShaderPrecisionFormat===void 0&&($.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}function ln(){ce=new _p($),ae=new mp($,ce,e),ce.init(ae),Re=new Of($,ce,ae),L=new Df($,ce,ae),le=new bp($),Q=new wf,ie=new Uf($,ce,L,Q,ae,Re,le),ue=new yp(x),ye=new xp(x),_e=new up($,ae),Be=new pp($,ce,_e,ae),Te=new vp($,_e,le,Be),Ie=new Ep($,Te,_e,le),ee=new wp($,ae,ie),E=new gp(Q),be=new Tf(x,ue,ye,ce,ae,Be,E),we=new zf(x,Q),ze=new Af,xt=new If(ce,ae),q=new dp(x,ue,ye,L,Ie,p,l),z=new Nf(x,Ie,ae),Le=new Ff($,le,ae,L),ge=new fp($,ce,le,ae),Ne=new Mp($,ce,le,ae),le.programs=be.programs,x.capabilities=ae,x.extensions=ce,x.properties=Q,x.renderLists=ze,x.shadowMap=z,x.state=L,x.info=le}ln();let _t=new nl(x,$);function En(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _s(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let B=le.autoReset,Y=z.enabled,re=z.autoUpdate,pe=z.needsUpdate,he=z.type;ln(),le.autoReset=B,z.enabled=Y,z.autoUpdate=re,z.needsUpdate=pe,z.type=he}function wr(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Er(B){let Y=B.target;Y.removeEventListener("dispose",Er),(function(re){(function(pe){let he=Q.get(pe).programs;he!==void 0&&(he.forEach((function(Se){be.releaseProgram(Se)})),pe.isShaderMaterial&&be.releaseShaderCache(pe))})(re),Q.remove(re)})(Y)}function Ar(B,Y,re){B.transparent===!0&&B.side===2&&B.forceSinglePass===!1?(B.side=Wt,B.needsUpdate=!0,it(B,Y,re),B.side=Sn,B.needsUpdate=!0,it(B,Y,re),B.side=2):it(B,Y,re)}this.xr=_t,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let B=ce.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=ce.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(B){B!==void 0&&(te=B,this.setSize(G,Z,!1))},this.getSize=function(B){return B.set(G,Z)},this.setSize=function(B,Y,re=!0){_t.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(G=B,Z=Y,t.width=Math.floor(B*te),t.height=Math.floor(Y*te),re===!0&&(t.style.width=B+"px",t.style.height=Y+"px"),this.setViewport(0,0,B,Y))},this.getDrawingBufferSize=function(B){return B.set(G*te,Z*te).floor()},this.setDrawingBufferSize=function(B,Y,re){G=B,Z=Y,te=re,t.width=Math.floor(B*re),t.height=Math.floor(Y*re),this.setViewport(0,0,B,Y)},this.getCurrentViewport=function(B){return B.copy(b)},this.getViewport=function(B){return B.copy(k)},this.setViewport=function(B,Y,re,pe){B.isVector4?k.set(B.x,B.y,B.z,B.w):k.set(B,Y,re,pe),L.viewport(b.copy(k).multiplyScalar(te).floor())},this.getScissor=function(B){return B.copy(K)},this.setScissor=function(B,Y,re,pe){B.isVector4?K.set(B.x,B.y,B.z,B.w):K.set(B,Y,re,pe),L.scissor(M.copy(K).multiplyScalar(te).floor())},this.getScissorTest=function(){return me},this.setScissorTest=function(B){L.setScissorTest(me=B)},this.setOpaqueSort=function(B){W=B},this.setTransparentSort=function(B){J=B},this.getClearColor=function(B){return B.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor.apply(q,arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha.apply(q,arguments)},this.clear=function(B=!0,Y=!0,re=!0){let pe=0;if(B){let he=!1;if(S!==null){let Se=S.texture.format;he=Se===Tu||Se===Su||Se===bu}if(he){let Se=S.texture.type,Oe=Se===_i||Se===$n||Se===Ul||Se===vi||Se===vu||Se===Mu,Fe=q.getClearColor(),We=q.getClearAlpha(),qe=Fe.r,Ke=Fe.g,Je=Fe.b;Oe?(u[0]=qe,u[1]=Ke,u[2]=Je,u[3]=We,$.clearBufferuiv($.COLOR,0,u)):(f[0]=qe,f[1]=Ke,f[2]=Je,f[3]=We,$.clearBufferiv($.COLOR,0,f))}else pe|=$.COLOR_BUFFER_BIT}Y&&(pe|=$.DEPTH_BUFFER_BIT),re&&(pe|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",En,!1),t.removeEventListener("webglcontextrestored",_s,!1),t.removeEventListener("webglcontextcreationerror",wr,!1),ze.dispose(),xt.dispose(),Q.dispose(),ue.dispose(),ye.dispose(),Ie.dispose(),Be.dispose(),Le.dispose(),be.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",oe),_t.removeEventListener("sessionend",xe),H&&(H.dispose(),H=null),de.stop()},this.renderBufferDirect=function(B,Y,re,pe,he,Se){Y===null&&(Y=X);let Oe=he.isMesh&&he.matrixWorld.determinant()<0,Fe=(function(bt,Qt,Vt,$e,Qe){Qt.isScene!==!0&&(Qt=X),ie.resetTextureUnits();let Rr=Qt.fog,ja=$e.isMeshStandardMaterial?Qt.environment:null,Ld=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:wt,vs=($e.isMeshStandardMaterial?ye:ue).get($e.envMap||ja),Pd=$e.vertexColors===!0&&!!Vt.attributes.color&&Vt.attributes.color.itemSize===4,Id=!!Vt.attributes.tangent&&(!!$e.normalMap||$e.anisotropy>0),Nd=!!Vt.morphAttributes.position,Dd=!!Vt.morphAttributes.normal,Ud=!!Vt.morphAttributes.color,Ec=ei;$e.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(Ec=x.toneMapping));let Ac=Vt.morphAttributes.position||Vt.morphAttributes.normal||Vt.morphAttributes.color,Od=Ac!==void 0?Ac.length:0,nt=Q.get($e),Bd=m.state.lights;if(D===!0&&(j===!0||bt!==w)){let en=bt===w&&$e.id===O;E.setState($e,bt,en)}let hn=!1;$e.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==Bd.state.version||nt.outputColorSpace!==Ld||Qe.isBatchedMesh&&nt.batching===!1?hn=!0:Qe.isBatchedMesh||nt.batching!==!0?Qe.isInstancedMesh&&nt.instancing===!1?hn=!0:Qe.isInstancedMesh||nt.instancing!==!0?Qe.isSkinnedMesh&&nt.skinning===!1?hn=!0:Qe.isSkinnedMesh||nt.skinning!==!0?Qe.isInstancedMesh&&nt.instancingColor===!0&&Qe.instanceColor===null||Qe.isInstancedMesh&&nt.instancingColor===!1&&Qe.instanceColor!==null||nt.envMap!==vs||$e.fog===!0&&nt.fog!==Rr?hn=!0:nt.numClippingPlanes===void 0||nt.numClippingPlanes===E.numPlanes&&nt.numIntersection===E.numIntersection?(nt.vertexAlphas!==Pd||nt.vertexTangents!==Id||nt.morphTargets!==Nd||nt.morphNormals!==Dd||nt.morphColors!==Ud||nt.toneMapping!==Ec||ae.isWebGL2===!0&&nt.morphTargetsCount!==Od)&&(hn=!0):hn=!0:hn=!0:hn=!0:hn=!0:(hn=!0,nt.__version=$e.version);let hi=nt.currentProgram;hn===!0&&(hi=it($e,Qt,Qe));let Rc=!1,Cr=!1,qa=!1,It=hi.getUniforms(),ui=nt.uniforms;if(L.useProgram(hi.program)&&(Rc=!0,Cr=!0,qa=!0),$e.id!==O&&(O=$e.id,Cr=!0),Rc||w!==bt){It.setValue($,"projectionMatrix",bt.projectionMatrix),It.setValue($,"viewMatrix",bt.matrixWorldInverse);let en=It.map.cameraPosition;en!==void 0&&en.setValue($,V.setFromMatrixPosition(bt.matrixWorld)),ae.logarithmicDepthBuffer&&It.setValue($,"logDepthBufFC",2/(Math.log(bt.far+1)/Math.LN2)),($e.isMeshPhongMaterial||$e.isMeshToonMaterial||$e.isMeshLambertMaterial||$e.isMeshBasicMaterial||$e.isMeshStandardMaterial||$e.isShaderMaterial)&&It.setValue($,"isOrthographic",bt.isOrthographicCamera===!0),w!==bt&&(w=bt,Cr=!0,qa=!0)}if(Qe.isSkinnedMesh){It.setOptional($,Qe,"bindMatrix"),It.setOptional($,Qe,"bindMatrixInverse");let en=Qe.skeleton;en&&(ae.floatVertexTextures?(en.boneTexture===null&&en.computeBoneTexture(),It.setValue($,"boneTexture",en.boneTexture,ie)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Qe.isBatchedMesh&&(It.setOptional($,Qe,"batchingTexture"),It.setValue($,"batchingTexture",Qe._matricesTexture,ie));let Ya=Vt.morphAttributes;(Ya.position!==void 0||Ya.normal!==void 0||Ya.color!==void 0&&ae.isWebGL2===!0)&&ee.update(Qe,Vt,hi),(Cr||nt.receiveShadow!==Qe.receiveShadow)&&(nt.receiveShadow=Qe.receiveShadow,It.setValue($,"receiveShadow",Qe.receiveShadow)),$e.isMeshGouraudMaterial&&$e.envMap!==null&&(ui.envMap.value=vs,ui.flipEnvMap.value=vs.isCubeTexture&&vs.isRenderTargetTexture===!1?-1:1),Cr&&(It.setValue($,"toneMappingExposure",x.toneMappingExposure),nt.needsLights&&(un=qa,(xn=ui).ambientLightColor.needsUpdate=un,xn.lightProbe.needsUpdate=un,xn.directionalLights.needsUpdate=un,xn.directionalLightShadows.needsUpdate=un,xn.pointLights.needsUpdate=un,xn.pointLightShadows.needsUpdate=un,xn.spotLights.needsUpdate=un,xn.spotLightShadows.needsUpdate=un,xn.rectAreaLights.needsUpdate=un,xn.hemisphereLights.needsUpdate=un),Rr&&$e.fog===!0&&we.refreshFogUniforms(ui,Rr),we.refreshMaterialUniforms(ui,$e,te,Z,H),nr.upload($,Ve(nt),ui,ie));var xn,un;if($e.isShaderMaterial&&$e.uniformsNeedUpdate===!0&&(nr.upload($,Ve(nt),ui,ie),$e.uniformsNeedUpdate=!1),$e.isSpriteMaterial&&It.setValue($,"center",Qe.center),It.setValue($,"modelViewMatrix",Qe.modelViewMatrix),It.setValue($,"normalMatrix",Qe.normalMatrix),It.setValue($,"modelMatrix",Qe.matrixWorld),$e.isShaderMaterial||$e.isRawShaderMaterial){let en=$e.uniformsGroups;for(let Ka=0,zd=en.length;Ka<zd;Ka++)if(ae.isWebGL2){let Cc=en[Ka];Le.update(Cc,hi),Le.bind(Cc,hi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return hi})(B,Y,re,pe,he);L.setMaterial(pe,Oe);let We=re.index,qe=1;if(pe.wireframe===!0){if(We=Te.getWireframeAttribute(re),We===void 0)return;qe=2}let Ke=re.drawRange,Je=re.attributes.position,ft=Ke.start*qe,cn=(Ke.start+Ke.count)*qe;Se!==null&&(ft=Math.max(ft,Se.start*qe),cn=Math.min(cn,(Se.start+Se.count)*qe)),We!==null?(ft=Math.max(ft,0),cn=Math.min(cn,We.count)):Je!=null&&(ft=Math.max(ft,0),cn=Math.min(cn,Je.count));let An=cn-ft;if(An<0||An===1/0)return;let ci;Be.setup(he,pe,Fe,re,We);let mt=ge;if(We!==null&&(ci=_e.get(We),mt=Ne,mt.setIndex(ci)),he.isMesh)pe.wireframe===!0?(L.setLineWidth(pe.wireframeLinewidth*ne()),mt.setMode($.LINES)):mt.setMode($.TRIANGLES);else if(he.isLine){let bt=pe.linewidth;bt===void 0&&(bt=1),L.setLineWidth(bt*ne()),he.isLineSegments?mt.setMode($.LINES):he.isLineLoop?mt.setMode($.LINE_LOOP):mt.setMode($.LINE_STRIP)}else he.isPoints?mt.setMode($.POINTS):he.isSprite&&mt.setMode($.TRIANGLES);if(he.isBatchedMesh)mt.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else if(he.isInstancedMesh)mt.renderInstances(ft,An,he.count);else if(re.isInstancedBufferGeometry){let bt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Qt=Math.min(re.instanceCount,bt);mt.renderInstances(ft,An,Qt)}else mt.render(ft,An)},this.compile=function(B,Y,re=null){re===null&&(re=B),m=xt.get(re),m.init(),g.push(m),re.traverseVisible((function(he){he.isLight&&he.layers.test(Y.layers)&&(m.pushLight(he),he.castShadow&&m.pushShadow(he))})),B!==re&&B.traverseVisible((function(he){he.isLight&&he.layers.test(Y.layers)&&(m.pushLight(he),he.castShadow&&m.pushShadow(he))})),m.setupLights(x._useLegacyLights);let pe=new Set;return B.traverse((function(he){let Se=he.material;if(Se)if(Array.isArray(Se))for(let Oe=0;Oe<Se.length;Oe++){let Fe=Se[Oe];Ar(Fe,re,he),pe.add(Fe)}else Ar(Se,re,he),pe.add(Se)})),g.pop(),m=null,pe},this.compileAsync=function(B,Y,re=null){let pe=this.compile(B,Y,re);return new Promise((he=>{function Se(){pe.forEach((function(Oe){Q.get(Oe).currentProgram.isReady()&&pe.delete(Oe)})),pe.size!==0?setTimeout(Se,10):he(B)}ce.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)}))};let U=null;function oe(){de.stop()}function xe(){de.start()}let de=new Iu;function Ee(B,Y,re,pe){if(B.visible===!1)return;if(B.layers.test(Y.layers)){if(B.isGroup)re=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(Y);else if(B.isLight)m.pushLight(B),B.castShadow&&m.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||N.intersectsSprite(B)){pe&&V.setFromMatrixPosition(B.matrixWorld).applyMatrix4(F);let Se=Ie.update(B),Oe=B.material;Oe.visible&&y.push(B,Se,Oe,re,V.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||N.intersectsObject(B))){let Se=Ie.update(B),Oe=B.material;if(pe&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),V.copy(B.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),V.copy(Se.boundingSphere.center)),V.applyMatrix4(B.matrixWorld).applyMatrix4(F)),Array.isArray(Oe)){let Fe=Se.groups;for(let We=0,qe=Fe.length;We<qe;We++){let Ke=Fe[We],Je=Oe[Ke.materialIndex];Je&&Je.visible&&y.push(B,Se,Je,re,V.z,Ke)}}else Oe.visible&&y.push(B,Se,Oe,re,V.z,null)}}let he=B.children;for(let Se=0,Oe=he.length;Se<Oe;Se++)Ee(he[Se],Y,re,pe)}function et(B,Y,re,pe){let he=B.opaque,Se=B.transmissive,Oe=B.transparent;m.setupLightsView(re),D===!0&&E.setGlobalState(x.clippingPlanes,re),Se.length>0&&(function(Fe,We,qe,Ke){if((qe.isScene===!0?qe.overrideMaterial:null)!==null)return;let ft=ae.isWebGL2;H===null&&(H=new zn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")?Xr:_i,minFilter:Bn,samples:ft?4:0})),x.getDrawingBufferSize(se),ft?H.setSize(se.x,se.y):H.setSize(aa(se.x),aa(se.y));let cn=x.getRenderTarget();x.setRenderTarget(H),x.getClearColor(C),R=x.getClearAlpha(),R<1&&x.setClearColor(16777215,.5),x.clear();let An=x.toneMapping;x.toneMapping=ei,ke(Fe,qe,Ke),ie.updateMultisampleRenderTarget(H),ie.updateRenderTargetMipmap(H);let ci=!1;for(let mt=0,bt=We.length;mt<bt;mt++){let Qt=We[mt],Vt=Qt.object,$e=Qt.geometry,Qe=Qt.material,Rr=Qt.group;if(Qe.side===2&&Vt.layers.test(Ke.layers)){let ja=Qe.side;Qe.side=Wt,Qe.needsUpdate=!0,Ue(Vt,qe,Ke,$e,Qe,Rr),Qe.side=ja,Qe.needsUpdate=!0,ci=!0}}ci===!0&&(ie.updateMultisampleRenderTarget(H),ie.updateRenderTargetMipmap(H)),x.setRenderTarget(cn),x.setClearColor(C,R),x.toneMapping=An})(he,Se,Y,re),pe&&L.viewport(b.copy(pe)),he.length>0&&ke(he,Y,re),Se.length>0&&ke(Se,Y,re),Oe.length>0&&ke(Oe,Y,re),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function ke(B,Y,re){let pe=Y.isScene===!0?Y.overrideMaterial:null;for(let he=0,Se=B.length;he<Se;he++){let Oe=B[he],Fe=Oe.object,We=Oe.geometry,qe=pe===null?Oe.material:pe,Ke=Oe.group;Fe.layers.test(re.layers)&&Ue(Fe,Y,re,We,qe,Ke)}}function Ue(B,Y,re,pe,he,Se){B.onBeforeRender(x,Y,re,pe,he,Se),B.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),he.onBeforeRender(x,Y,re,pe,B,Se),he.transparent===!0&&he.side===2&&he.forceSinglePass===!1?(he.side=Wt,he.needsUpdate=!0,x.renderBufferDirect(re,Y,pe,he,B,Se),he.side=Sn,he.needsUpdate=!0,x.renderBufferDirect(re,Y,pe,he,B,Se),he.side=2):x.renderBufferDirect(re,Y,pe,he,B,Se),B.onAfterRender(x,Y,re,pe,he,Se)}function it(B,Y,re){Y.isScene!==!0&&(Y=X);let pe=Q.get(B),he=m.state.lights,Se=m.state.shadowsArray,Oe=he.state.version,Fe=be.getParameters(B,he.state,Se,Y,re),We=be.getProgramCacheKey(Fe),qe=pe.programs;pe.environment=B.isMeshStandardMaterial?Y.environment:null,pe.fog=Y.fog,pe.envMap=(B.isMeshStandardMaterial?ye:ue).get(B.envMap||pe.environment),qe===void 0&&(B.addEventListener("dispose",Er),qe=new Map,pe.programs=qe);let Ke=qe.get(We);if(Ke!==void 0){if(pe.currentProgram===Ke&&pe.lightsStateVersion===Oe)return pt(B,Fe),Ke}else Fe.uniforms=be.getUniforms(B),B.onBuild(re,Fe,x),B.onBeforeCompile(Fe,x),Ke=be.acquireProgram(Fe,We),qe.set(We,Ke),pe.uniforms=Fe.uniforms;let Je=pe.uniforms;return(B.isShaderMaterial||B.isRawShaderMaterial)&&B.clipping!==!0||(Je.clippingPlanes=E.uniform),pt(B,Fe),pe.needsLights=(function(ft){return ft.isMeshLambertMaterial||ft.isMeshToonMaterial||ft.isMeshPhongMaterial||ft.isMeshStandardMaterial||ft.isShadowMaterial||ft.isShaderMaterial&&ft.lights===!0})(B),pe.lightsStateVersion=Oe,pe.needsLights&&(Je.ambientLightColor.value=he.state.ambient,Je.lightProbe.value=he.state.probe,Je.directionalLights.value=he.state.directional,Je.directionalLightShadows.value=he.state.directionalShadow,Je.spotLights.value=he.state.spot,Je.spotLightShadows.value=he.state.spotShadow,Je.rectAreaLights.value=he.state.rectArea,Je.ltc_1.value=he.state.rectAreaLTC1,Je.ltc_2.value=he.state.rectAreaLTC2,Je.pointLights.value=he.state.point,Je.pointLightShadows.value=he.state.pointShadow,Je.hemisphereLights.value=he.state.hemi,Je.directionalShadowMap.value=he.state.directionalShadowMap,Je.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Je.spotShadowMap.value=he.state.spotShadowMap,Je.spotLightMatrix.value=he.state.spotLightMatrix,Je.spotLightMap.value=he.state.spotLightMap,Je.pointShadowMap.value=he.state.pointShadowMap,Je.pointShadowMatrix.value=he.state.pointShadowMatrix),pe.currentProgram=Ke,pe.uniformsList=null,Ke}function Ve(B){if(B.uniformsList===null){let Y=B.currentProgram.getUniforms();B.uniformsList=nr.seqWithValue(Y.seq,B.uniforms)}return B.uniformsList}function pt(B,Y){let re=Q.get(B);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}de.setAnimationLoop((function(B){U&&U(B)})),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(B){U=B,_t.setAnimationLoop(B),B===null?de.stop():de.start()},_t.addEventListener("sessionstart",oe),_t.addEventListener("sessionend",xe),this.render=function(B,Y){if(Y!==void 0&&Y.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(Y),Y=_t.getCamera()),B.isScene===!0&&B.onBeforeRender(x,B,Y,S),m=xt.get(B,g.length),m.init(),g.push(m),F.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),N.setFromProjectionMatrix(F),j=this.localClippingEnabled,D=E.init(this.clippingPlanes,j),y=ze.get(B,_.length),y.init(),_.push(y),Ee(B,Y,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(W,J),this.info.render.frame++,D===!0&&E.beginShadows();let re=m.state.shadowsArray;if(z.render(re,B,Y),D===!0&&E.endShadows(),this.info.autoReset===!0&&this.info.reset(),q.render(y,B),m.setupLights(x._useLegacyLights),Y.isArrayCamera){let pe=Y.cameras;for(let he=0,Se=pe.length;he<Se;he++){let Oe=pe[he];et(y,B,Oe,Oe.viewport)}}else et(y,B,Y);S!==null&&(ie.updateMultisampleRenderTarget(S),ie.updateRenderTargetMipmap(S)),B.isScene===!0&&B.onAfterRender(x,B,Y),Be.resetDefaultState(),O=-1,w=null,g.pop(),m=g.length>0?g[g.length-1]:null,_.pop(),y=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(B,Y,re){Q.get(B.texture).__webglTexture=Y,Q.get(B.depthTexture).__webglTexture=re;let pe=Q.get(B);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=re===void 0,pe.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(B,Y){let re=Q.get(B);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(B,Y=0,re=0){S=B,P=Y,T=re;let pe=!0,he=null,Se=!1,Oe=!1;if(B){let Fe=Q.get(B);Fe.__useDefaultFramebuffer!==void 0?(L.bindFramebuffer($.FRAMEBUFFER,null),pe=!1):Fe.__webglFramebuffer===void 0?ie.setupRenderTarget(B):Fe.__hasExternalTextures&&ie.rebindTextures(B,Q.get(B.texture).__webglTexture,Q.get(B.depthTexture).__webglTexture);let We=B.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Oe=!0);let qe=Q.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(he=Array.isArray(qe[Y])?qe[Y][re]:qe[Y],Se=!0):he=ae.isWebGL2&&B.samples>0&&ie.useMultisampledRTT(B)===!1?Q.get(B).__webglMultisampledFramebuffer:Array.isArray(qe)?qe[re]:qe,b.copy(B.viewport),M.copy(B.scissor),v=B.scissorTest}else b.copy(k).multiplyScalar(te).floor(),M.copy(K).multiplyScalar(te).floor(),v=me;if(L.bindFramebuffer($.FRAMEBUFFER,he)&&ae.drawBuffers&&pe&&L.drawBuffers(B,he),L.viewport(b),L.scissor(M),L.setScissorTest(v),Se){let Fe=Q.get(B.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Fe.__webglTexture,re)}else if(Oe){let Fe=Q.get(B.texture),We=Y||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Fe.__webglTexture,re||0,We)}O=-1},this.readRenderTargetPixels=function(B,Y,re,pe,he,Se,Oe){if(!B||!B.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Q.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Oe!==void 0&&(Fe=Fe[Oe]),Fe){L.bindFramebuffer($.FRAMEBUFFER,Fe);try{let We=B.texture,qe=We.format,Ke=We.type;if(qe!==gn&&Re.convert(qe)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Je=Ke===Xr&&(ce.has("EXT_color_buffer_half_float")||ae.isWebGL2&&ce.has("EXT_color_buffer_float"));if(!(Ke===_i||Re.convert(Ke)===$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)||Ke===On&&(ae.isWebGL2||ce.has("OES_texture_float")||ce.has("WEBGL_color_buffer_float"))||Je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Y>=0&&Y<=B.width-pe&&re>=0&&re<=B.height-he&&$.readPixels(Y,re,pe,he,Re.convert(qe),Re.convert(Ke),Se)}finally{let We=S!==null?Q.get(S).__webglFramebuffer:null;L.bindFramebuffer($.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(B,Y,re=0){let pe=Math.pow(2,-re),he=Math.floor(Y.image.width*pe),Se=Math.floor(Y.image.height*pe);ie.setTexture2D(Y,0),$.copyTexSubImage2D($.TEXTURE_2D,re,0,0,B.x,B.y,he,Se),L.unbindTexture()},this.copyTextureToTexture=function(B,Y,re,pe=0){let he=Y.image.width,Se=Y.image.height,Oe=Re.convert(re.format),Fe=Re.convert(re.type);ie.setTexture2D(re,0),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,re.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,re.unpackAlignment),Y.isDataTexture?$.texSubImage2D($.TEXTURE_2D,pe,B.x,B.y,he,Se,Oe,Fe,Y.image.data):Y.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,pe,B.x,B.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Oe,Y.mipmaps[0].data):$.texSubImage2D($.TEXTURE_2D,pe,B.x,B.y,Oe,Fe,Y.image),pe===0&&re.generateMipmaps&&$.generateMipmap($.TEXTURE_2D),L.unbindTexture()},this.copyTextureToTexture3D=function(B,Y,re,pe,he=0){if(x.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Se=B.max.x-B.min.x+1,Oe=B.max.y-B.min.y+1,Fe=B.max.z-B.min.z+1,We=Re.convert(pe.format),qe=Re.convert(pe.type),Ke;if(pe.isData3DTexture)ie.setTexture3D(pe,0),Ke=$.TEXTURE_3D;else{if(!pe.isDataArrayTexture&&!pe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ie.setTexture2DArray(pe,0),Ke=$.TEXTURE_2D_ARRAY}$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,pe.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,pe.unpackAlignment);let Je=$.getParameter($.UNPACK_ROW_LENGTH),ft=$.getParameter($.UNPACK_IMAGE_HEIGHT),cn=$.getParameter($.UNPACK_SKIP_PIXELS),An=$.getParameter($.UNPACK_SKIP_ROWS),ci=$.getParameter($.UNPACK_SKIP_IMAGES),mt=re.isCompressedTexture?re.mipmaps[he]:re.image;$.pixelStorei($.UNPACK_ROW_LENGTH,mt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,mt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,B.min.x),$.pixelStorei($.UNPACK_SKIP_ROWS,B.min.y),$.pixelStorei($.UNPACK_SKIP_IMAGES,B.min.z),re.isDataTexture||re.isData3DTexture?$.texSubImage3D(Ke,he,Y.x,Y.y,Y.z,Se,Oe,Fe,We,qe,mt.data):re.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),$.compressedTexSubImage3D(Ke,he,Y.x,Y.y,Y.z,Se,Oe,Fe,We,mt.data)):$.texSubImage3D(Ke,he,Y.x,Y.y,Y.z,Se,Oe,Fe,We,qe,mt),$.pixelStorei($.UNPACK_ROW_LENGTH,Je),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ft),$.pixelStorei($.UNPACK_SKIP_PIXELS,cn),$.pixelStorei($.UNPACK_SKIP_ROWS,An),$.pixelStorei($.UNPACK_SKIP_IMAGES,ci),he===0&&pe.generateMipmaps&&$.generateMipmap(Ke),L.unbindTexture()},this.initTexture=function(B){B.isCubeTexture?ie.setTextureCube(B,0):B.isData3DTexture?ie.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ie.setTexture2DArray(B,0):ie.setTexture2D(B,0),L.unbindTexture()},this.resetState=function(){P=0,T=0,S=null,L.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ol?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===Ba?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===je?bi:Au}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===bi?je:wt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},il=class extends dr{};il.prototype.isWebGL1Renderer=!0;var ga=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pr=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kt=new I,Zr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Rm=new I,Cm=new I,Lm=new I,Pm=new fe,Im=new fe,Nm=new De,Dm=new I,Um=new I,Om=new I,Bm=new fe,zm=new fe,Fm=new fe;var km=new I,Gm=new I;var Wh=new I,Xh=new at,jh=new at,kf=new I,qh=new De,Vs=new I,wo=new Xt,Yh=new De,Eo=new wi,ya=class extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lc,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vs),this.boundingBox.expandByPoint(Vs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vs),this.boundingSphere.expandByPoint(Vs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(i),e.ray.intersectsSphere(wo)!==!1&&(Yh.copy(i).invert(),Eo.copy(e.ray).applyMatrix4(Yh),this.boundingBox!==null&&Eo.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Eo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Xh.fromBufferAttribute(i.attributes.skinIndex,e),jh.fromBufferAttribute(i.attributes.skinWeight,e),Wh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=jh.getComponent(s);if(a!==0){let o=Xh.getComponent(s);qh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(kf.copy(Wh).applyMatrix4(qh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Jr=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},$r=class extends Lt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,d,p){super(null,a,o,l,c,h,i,s,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kh=new De,Gf=new De,xa=class r{constructor(e=[],t=[]){this.uuid=nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Gf;Kh.multiplyMatrices(o,t[s]),Kh.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $r(t,e,e,gn,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Jr),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},kn=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$i=new De,Zh=new De,Ws=[],Jh=new Pt,Hf=new De,Ur=new Ae,Or=new Xt,fr=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Jh.copy(e.boundingBox).applyMatrix4($i),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Or.copy(e.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),e.ray.intersectsSphere(Or)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,$i),Zh.multiplyMatrices(n,$i),Ur.matrixWorld=Zh,Ur.raycast(e,Ws);for(let a=0,o=Ws.length;a<o;a++){let l=Ws[a];l.instanceId=s,l.object=this,t.push(l)}Ws.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var rl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Hm=new De,Vm=new De,Wm=new De,Xm=new De,jm=new hr,qm=new Pt,Ym=new Xt,Km=new I,Zm=new rl,Jm=new Ae;var Qr=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$h=new I,Qh=new I,eu=new De,Ao=new wi,Xs=new Xt,mr=class extends yt{constructor(e=new tt,t=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)$h.fromBufferAttribute(t,i-1),Qh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$h.distanceTo(Qh);e.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(i),Xs.radius+=s,e.ray.intersectsSphere(Xs)===!1)return;eu.copy(i).invert(),Ao.copy(e.ray).applyMatrix4(eu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,h=new I,d=new I,p=new I,u=this.isLineSegments?2:1,f=n.index,y=n.attributes.position;if(f!==null)for(let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count)-1;m<_;m+=u){let g=f.getX(m),x=f.getX(m+1);if(c.fromBufferAttribute(y,g),h.fromBufferAttribute(y,x),Ao.distanceSqToSegment(c,h,p,d)>l)continue;p.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(p);A<e.near||A>e.far||t.push({distance:A,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,a.start),_=Math.min(y.count,a.start+a.count)-1;m<_;m+=u){if(c.fromBufferAttribute(y,m),h.fromBufferAttribute(y,m+1),Ao.distanceSqToSegment(c,h,p,d)>l)continue;p.applyMatrix4(this.matrixWorld);let g=e.ray.origin.distanceTo(p);g<e.near||g>e.far||t.push({distance:g,point:d.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}},tu=new I,nu=new I,_a=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)tu.fromBufferAttribute(t,i),nu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tu.distanceTo(nu);e.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},va=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},es=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},iu=new De,sl=new wi,js=new Xt,qs=new I,Ma=class extends yt{constructor(e=new tt,t=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(i),js.radius+=s,e.ray.intersectsSphere(js)===!1)return;iu.copy(i).invert(),sl.copy(e.ray).applyMatrix4(iu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);d<p;d++){let u=c.getX(d);qs.fromBufferAttribute(h,u),ru(qs,u,l,i,e,t,this)}else for(let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);d<p;d++)qs.fromBufferAttribute(h,d),ru(qs,d,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function ru(r,e,t,n,i,s,a){let o=sl.distanceSqToPoint(r);if(o<t){let l=new I;sl.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Jt=class extends Lt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new fe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],s=[],a=[],o=new I,l=new De;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(St(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,f))}a[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(St(s[0].dot(s[e]),-1,1));u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],u*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ts=class extends sn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new fe,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*d+this.aX,c=p*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends ts{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zl(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,u*=h,i(a,o,p,u)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Ys=new I,Ro=new zl,Co=new zl,Lo=new zl,ii=class extends sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Ys.subVectors(i[0],i[1]).add(i[0]),o=Ys);let d=i[c%s],p=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Ys.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Ys),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(l),u);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),Ro.initNonuniformCatmullRom(o.x,d.x,p.x,l.x,f,y,m),Co.initNonuniformCatmullRom(o.y,d.y,p.y,l.y,f,y,m),Lo.initNonuniformCatmullRom(o.z,d.z,p.z,l.z,f,y,m)}else this.curveType==="catmullrom"&&(Ro.initCatmullRom(o.x,d.x,p.x,l.x,this.tension),Co.initCatmullRom(o.y,d.y,p.y,l.y,this.tension),Lo.initCatmullRom(o.z,d.z,p.z,l.z,this.tension));return n.set(Ro.calc(h),Co.calc(h),Lo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Hr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Vr(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var ba=class extends sn{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,i.x,s.x,a.x,o.x),Vr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends sn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,i.x,s.x,a.x,o.x),Vr(e,i.y,s.y,a.y,o.y),Vr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends sn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends sn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends sn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Hr(e,i.x,s.x,a.x),Hr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends sn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Hr(e,i.x,s.x,a.x),Hr(e,i.y,s.y,a.y),Hr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(su(o,l.x,c.x,h.x,d.x),su(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:ii,CubicBezierCurve:ba,CubicBezierCurve3:ol,EllipseCurve:ts,LineCurve:Sa,LineCurve3:ll,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:wa,SplineCurve:Ea}),cl=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Aa[i.type]().fromJSON(i))}return this}},Ei=class extends cl{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sa(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ta(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new ba(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new ts(e,t,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gr=class r extends tt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=St(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new I,p=new fe,u=new I,f=new I,y=new I,m=0,_=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,u.x=1*_,u.y=-m,u.z=0*_,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,u.x=1*_,u.y=-m,u.z=0*_,f.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(f)}for(let g=0;g<=t;g++){let x=n+g*h*i,A=Math.sin(x),P=Math.cos(x);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*A,d.y=e[T].y,d.z=e[T].x*P,a.push(d.x,d.y,d.z),p.x=g/t,p.y=T/(e.length-1),o.push(p.x,p.y);let S=l[3*T+0]*A,O=l[3*T+1],w=l[3*T+0]*P;c.push(S,O,w)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){let A=x+g*e.length,P=A,T=A+e.length,S=A+e.length+1,O=A+1;s.push(P,T,O),s.push(S,O,T)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},hl=class r extends gr{constructor(e=1,t=1,n=4,i=8){let s=new Ei;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Tn=class r extends tt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new I,h=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let u=n+d/t*i;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class r extends tt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],p=[],u=[],f=0,y=[],m=n/2,_=0;function g(x){let A=f,P=new fe,T=new I,S=0,O=x===!0?e:t,w=x===!0?1:-1;for(let M=1;M<=i;M++)d.push(0,m*w,0),p.push(0,w,0),u.push(.5,.5),f++;let b=f;for(let M=0;M<=i;M++){let v=M/i*l+o,C=Math.cos(v),R=Math.sin(v);T.x=O*R,T.y=m*w,T.z=O*C,d.push(T.x,T.y,T.z),p.push(0,w,0),P.x=.5*C+.5,P.y=.5*R*w+.5,u.push(P.x,P.y),f++}for(let M=0;M<i;M++){let v=A+M,C=b+M;x===!0?h.push(C,C+1,v):h.push(C+1,C,v),S+=3}c.addGroup(_,S,x===!0?1:2),_+=S}(function(){let x=new I,A=new I,P=0,T=(t-e)/n;for(let S=0;S<=s;S++){let O=[],w=S/s,b=w*(t-e)+e;for(let M=0;M<=i;M++){let v=M/i,C=v*l+o,R=Math.sin(C),G=Math.cos(C);A.x=b*R,A.y=-w*n+m,A.z=b*G,d.push(A.x,A.y,A.z),x.set(R,T,G).normalize(),p.push(x.x,x.y,x.z),u.push(v,1-w),O.push(f++)}y.push(O)}for(let S=0;S<i;S++)for(let O=0;O<s;O++){let w=y[O][S],b=y[O+1][S],M=y[O+1][S+1],v=y[O][S+1];h.push(w,b,v),h.push(b,M,v),P+=6}c.addGroup(_,P,0),_+=P})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ns=class r extends $t{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ai=class r extends tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,u,f,y){let m=y+1,_=[];for(let g=0;g<=m;g++){_[g]=[];let x=p.clone().lerp(f,g/m),A=u.clone().lerp(f,g/m),P=m-g;for(let T=0;T<=P;T++)_[g][T]=T===0&&g===m?x:x.clone().lerp(A,T/P)}for(let g=0;g<m;g++)for(let x=0;x<2*(m-g)-1;x++){let A=Math.floor(x/2);x%2==0?(l(_[g][A+1]),l(_[g+1][A]),l(_[g][A])):(l(_[g][A+1]),l(_[g+1][A+1]),l(_[g+1][A]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,u){let f=3*p;u.x=e[f+0],u.y=e[f+1],u.z=e[f+2]}function h(p,u,f,y){y<0&&p.x===1&&(a[u]=p.x-1),f.x===0&&f.z===0&&(a[u]=y/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}(function(p){let u=new I,f=new I,y=new I;for(let m=0;m<t.length;m+=3)c(t[m+0],u),c(t[m+1],f),c(t[m+2],y),o(u,f,y,p)})(i),(function(p){let u=new I;for(let f=0;f<s.length;f+=3)u.x=s[f+0],u.y=s[f+1],u.z=s[f+2],u.normalize().multiplyScalar(p),s[f+0]=u.x,s[f+1]=u.y,s[f+2]=u.z})(n),(function(){let p=new I;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let y=d(p)/2/Math.PI+.5,m=(u=p,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+.5);a.push(y,1-m)}var u;(function(){let f=new I,y=new I,m=new I,_=new I,g=new fe,x=new fe,A=new fe;for(let P=0,T=0;P<s.length;P+=9,T+=6){f.set(s[P+0],s[P+1],s[P+2]),y.set(s[P+3],s[P+4],s[P+5]),m.set(s[P+6],s[P+7],s[P+8]),g.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),A.set(a[T+4],a[T+5]),_.copy(f).add(y).add(m).divideScalar(3);let S=d(_);h(g,T+0,f,S),h(x,T+2,y,S),h(A,T+4,m,S)}})(),(function(){for(let f=0;f<a.length;f+=6){let y=a[f+0],m=a[f+2],_=a[f+4],g=Math.max(y,m,_),x=Math.min(y,m,_);g>.9&&x<.1&&(y<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),_<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},ul=class r extends Ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ks=new I,Zs=new I,Po=new I,Js=new xi,dl=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(er*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),p={},u=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:y,b:m,c:_}=Js;if(y.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),Js.getNormal(Po),d[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let x=(g+1)%3,A=d[g],P=d[x],T=Js[h[g]],S=Js[h[x]],O=`${A}_${P}`,w=`${P}_${A}`;w in p&&p[w]?(Po.dot(p[w].normal)<=s&&(u.push(T.x,T.y,T.z),u.push(S.x,S.y,S.z)),p[w]=null):O in p||(p[O]={index0:c[g],index1:c[x],normal:Po.clone()})}}for(let f in p)if(p[f]){let{index0:y,index1:m}=p[f];Ks.fromBufferAttribute(o,y),Zs.fromBufferAttribute(o,m),u.push(Ks.x,Ks.y,Ks.z),u.push(Zs.x,Zs.y,Zs.z)}this.setAttribute("position",new Ce(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},yr=class extends Ei{constructor(e){super(e),this.uuid=nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ei().fromJSON(i))}return this}},Vf=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=au(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,p,u;if(n&&(s=(function(f,y,m,_){let g=[],x,A,P,T,S;for(x=0,A=y.length;x<A;x++)P=y[x]*_,T=x<A-1?y[x+1]*_:f.length,S=au(f,P,T,_,!1),S===S.next&&(S.steiner=!0),g.push(Jf(S));for(g.sort(Yf),x=0;x<g.length;x++)m=Kf(g[x],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)d=r[f],p=r[f+1],d<o&&(o=d),p<l&&(l=p),d>c&&(c=d),p>h&&(h=p);u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return is(s,a,t,o,l,u,0),a};function au(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let d=0;for(let p=l,u=c-h;p<c;p+=h)d+=(o[u]-o[p])*(o[p+1]+o[u+1]),u=p;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=ou(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=ou(s,r[s],r[s+1],a);return a&&Fa(a,a.next)&&(ss(a),a=a.next),a}function Ri(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Fa(n,n.next)&&gt(n.prev,n,n.next)!==0)n=n.next;else{if(ss(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function is(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,p,u){let f=h;do f.z===0&&(f.z=pl(f.x,f.y,d,p,u)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(y){let m,_,g,x,A,P,T,S,O=1;do{for(_=y,y=null,A=null,P=0;_;){for(P++,g=_,T=0,m=0;m<O&&(T++,g=g.nextZ,g);m++);for(S=O;T>0||S>0&&g;)T!==0&&(S===0||!g||_.z<=g.z)?(x=_,_=_.nextZ,T--):(x=g,g=g.nextZ,S--),A?A.nextZ=x:y=x,x.prevZ=A,A=x;_=g}A.nextZ=null,O*=2}while(P>1)})(f)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Xf(r,n,i,s):Wf(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),ss(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?is(r=jf(Ri(r),e,t),e,t,n,i,s,2):a===2&&qf(r,e,t,n,i,s):is(Ri(r),e,t,n,i,s,1);break}}function Wf(r){let e=r.prev,t=r,n=r.next;if(gt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,p=i>s?i>a?i:a:s>a?s:a,u=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=u&&Qi(i,o,s,l,a,c,f.x,f.y)&&gt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Xf(r,e,t,n){let i=r.prev,s=r,a=r.next;if(gt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,p=a.y,u=o<l?o<c?o:c:l<c?l:c,f=h<d?h<p?h:p:d<p?d:p,y=o>l?o>c?o:c:l>c?l:c,m=h>d?h>p?h:p:d>p?d:p,_=pl(u,f,e,t,n),g=pl(y,m,e,t,n),x=r.prevZ,A=r.nextZ;for(;x&&x.z>=_&&A&&A.z<=g;){if(x.x>=u&&x.x<=y&&x.y>=f&&x.y<=m&&x!==i&&x!==a&&Qi(o,h,l,d,c,p,x.x,x.y)&&gt(x.prev,x,x.next)>=0||(x=x.prevZ,A.x>=u&&A.x<=y&&A.y>=f&&A.y<=m&&A!==i&&A!==a&&Qi(o,h,l,d,c,p,A.x,A.y)&&gt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;x&&x.z>=_;){if(x.x>=u&&x.x<=y&&x.y>=f&&x.y<=m&&x!==i&&x!==a&&Qi(o,h,l,d,c,p,x.x,x.y)&&gt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;A&&A.z<=g;){if(A.x>=u&&A.x<=y&&A.y>=f&&A.y<=m&&A!==i&&A!==a&&Qi(o,h,l,d,c,p,A.x,A.y)&&gt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function jf(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Fa(i,s)&&zu(i,n,n.next,s)&&rs(i,s)&&rs(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ss(n),ss(n.next),n=r=s),n=n.next}while(n!==r);return Ri(n)}function qf(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$f(a,o)){let l=Fu(a,o);return a=Ri(a,a.next),l=Ri(l,l.next),is(a,e,t,n,i,s,0),void is(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Yf(r,e){return r.x-e.x}function Kf(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,p=a.x,u=a.y,f,y=1/0;o=a;do c>=o.x&&o.x>=p&&c!==o.x&&Qi(h<u?c:l,h,p,u,h<u?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),rs(o,i)&&(f<y||f===y&&(o.x>a.x||o.x===a.x&&Zf(a,o)))&&(a=o,y=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=Fu(t,r);return Ri(n,n.next),Ri(t,t.next)}function Zf(r,e){return gt(r.prev,r,e.prev)<0&&gt(e.next,r,r.next)<0}function pl(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Jf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Qi(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function $f(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&zu(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(rs(r,e)&&rs(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(gt(r.prev,r,e.prev)||gt(r,e.prev,e))||Fa(r,e)&&gt(r.prev,r,r.next)>0&&gt(e.prev,e,e.next)>0)}function gt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Fa(r,e){return r.x===e.x&&r.y===e.y}function zu(r,e,t,n){let i=Qs(gt(r,e,t)),s=Qs(gt(r,e,n)),a=Qs(gt(t,n,r)),o=Qs(gt(t,n,e));return i!==s&&a!==o||!(i!==0||!$s(r,t,e))||!(s!==0||!$s(r,n,e))||!(a!==0||!$s(t,r,n))||!(o!==0||!$s(t,e,n))}function $s(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Qs(r){return r>0?1:r<0?-1:0}function rs(r,e){return gt(r.prev,r,r.next)<0?gt(r,e,r.next)>=0&&gt(r,r.prev,e)>=0:gt(r,e,r.prev)<0||gt(r,r.next,e)<0}function Fu(r,e){let t=new fl(r.i,r.x,r.y),n=new fl(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ou(r,e,t,n){let i=new fl(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ss(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function fl(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ti=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];lu(e),cu(n,e);let a=e.length;t.forEach(lu);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,cu(n,t[l]);let o=Vf(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function lu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function cu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ml=class r extends tt{constructor(e=new yr([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Qf,x,A,P,T,S,O=!1;_&&(x=_.getSpacedPoints(h),O=!0,p=!1,A=_.computeFrenetFrames(h,!1),P=new I,T=new I,S=new I),p||(m=0,u=0,f=0,y=0);let w=o.extractPoints(c),b=w.shape,M=w.holes;if(!ti.isClockWise(b)){b=b.reverse();for(let V=0,X=M.length;V<X;V++){let ne=M[V];ti.isClockWise(ne)&&(M[V]=ne.reverse())}}let v=ti.triangulateShape(b,M),C=b;for(let V=0,X=M.length;V<X;V++){let ne=M[V];b=b.concat(ne)}function R(V,X,ne){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(X,ne)}let G=b.length,Z=v.length;function te(V,X,ne){let ce,ae,L,le=V.x-X.x,Q=V.y-X.y,ie=ne.x-V.x,ue=ne.y-V.y,ye=le*le+Q*Q,_e=le*ue-Q*ie;if(Math.abs(_e)>Number.EPSILON){let Te=Math.sqrt(ye),Ie=Math.sqrt(ie*ie+ue*ue),be=X.x-Q/Te,we=X.y+le/Te,ze=((ne.x-ue/Ie-be)*ue-(ne.y+ie/Ie-we)*ie)/(le*ue-Q*ie);ce=be+le*ze-V.x,ae=we+Q*ze-V.y;let xt=ce*ce+ae*ae;if(xt<=2)return new fe(ce,ae);L=Math.sqrt(xt/2)}else{let Te=!1;le>Number.EPSILON?ie>Number.EPSILON&&(Te=!0):le<-Number.EPSILON?ie<-Number.EPSILON&&(Te=!0):Math.sign(Q)===Math.sign(ue)&&(Te=!0),Te?(ce=-Q,ae=le,L=Math.sqrt(ye)):(ce=le,ae=Q,L=Math.sqrt(ye/2))}return new fe(ce/L,ae/L)}let W=[];for(let V=0,X=C.length,ne=X-1,ce=V+1;V<X;V++,ne++,ce++)ne===X&&(ne=0),ce===X&&(ce=0),W[V]=te(C[V],C[ne],C[ce]);let J=[],k,K=W.concat();for(let V=0,X=M.length;V<X;V++){let ne=M[V];k=[];for(let ce=0,ae=ne.length,L=ae-1,le=ce+1;ce<ae;ce++,L++,le++)L===ae&&(L=0),le===ae&&(le=0),k[ce]=te(ne[ce],ne[L],ne[le]);J.push(k),K=K.concat(k)}for(let V=0;V<m;V++){let X=V/m,ne=u*Math.cos(X*Math.PI/2),ce=f*Math.sin(X*Math.PI/2)+y;for(let ae=0,L=C.length;ae<L;ae++){let le=R(C[ae],W[ae],ce);D(le.x,le.y,-ne)}for(let ae=0,L=M.length;ae<L;ae++){let le=M[ae];k=J[ae];for(let Q=0,ie=le.length;Q<ie;Q++){let ue=R(le[Q],k[Q],ce);D(ue.x,ue.y,-ne)}}}let me=f+y;for(let V=0;V<G;V++){let X=p?R(b[V],K[V],me):b[V];O?(T.copy(A.normals[0]).multiplyScalar(X.x),P.copy(A.binormals[0]).multiplyScalar(X.y),S.copy(x[0]).add(T).add(P),D(S.x,S.y,S.z)):D(X.x,X.y,0)}for(let V=1;V<=h;V++)for(let X=0;X<G;X++){let ne=p?R(b[X],K[X],me):b[X];O?(T.copy(A.normals[V]).multiplyScalar(ne.x),P.copy(A.binormals[V]).multiplyScalar(ne.y),S.copy(x[V]).add(T).add(P),D(S.x,S.y,S.z)):D(ne.x,ne.y,d/h*V)}for(let V=m-1;V>=0;V--){let X=V/m,ne=u*Math.cos(X*Math.PI/2),ce=f*Math.sin(X*Math.PI/2)+y;for(let ae=0,L=C.length;ae<L;ae++){let le=R(C[ae],W[ae],ce);D(le.x,le.y,d+ne)}for(let ae=0,L=M.length;ae<L;ae++){let le=M[ae];k=J[ae];for(let Q=0,ie=le.length;Q<ie;Q++){let ue=R(le[Q],k[Q],ce);O?D(ue.x,ue.y+x[h-1].y,x[h-1].x+ne):D(ue.x,ue.y,d+ne)}}}function N(V,X){let ne=V.length;for(;--ne>=0;){let ce=ne,ae=ne-1;ae<0&&(ae=V.length-1);for(let L=0,le=h+2*m;L<le;L++){let Q=G*L,ie=G*(L+1);H(X+ce+Q,X+ae+Q,X+ae+ie,X+ce+ie)}}}function D(V,X,ne){l.push(V),l.push(X),l.push(ne)}function j(V,X,ne){F(V),F(X),F(ne);let ce=i.length/3,ae=g.generateTopUV(n,i,ce-3,ce-2,ce-1);se(ae[0]),se(ae[1]),se(ae[2])}function H(V,X,ne,ce){F(V),F(X),F(ce),F(X),F(ne),F(ce);let ae=i.length/3,L=g.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);se(L[0]),se(L[1]),se(L[3]),se(L[1]),se(L[2]),se(L[3])}function F(V){i.push(l[3*V+0]),i.push(l[3*V+1]),i.push(l[3*V+2])}function se(V){s.push(V.x),s.push(V.y)}(function(){let V=i.length/3;if(p){let X=0,ne=G*X;for(let ce=0;ce<Z;ce++){let ae=v[ce];j(ae[2]+ne,ae[1]+ne,ae[0]+ne)}X=h+2*m,ne=G*X;for(let ce=0;ce<Z;ce++){let ae=v[ce];j(ae[0]+ne,ae[1]+ne,ae[2]+ne)}}else{for(let X=0;X<Z;X++){let ne=v[X];j(ne[2],ne[1],ne[0])}for(let X=0;X<Z;X++){let ne=v[X];j(ne[0]+G*h,ne[1]+G*h,ne[2]+G*h)}}n.addGroup(V,i.length/3-V,0)})(),(function(){let V=i.length/3,X=0;N(C,X),X+=C.length;for(let ne=0,ce=M.length;ne<ce;ne++){let ae=M[ne];N(ae,X),X+=ae.length}n.addGroup(V,i.length/3-V,1)})()}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Aa[i.type]().fromJSON(i)),new r(n,e.options)}},Qf={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new fe(s,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],p=e[3*i],u=e[3*i+1],f=e[3*i+2],y=e[3*s],m=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-d),new fe(p,1-f),new fe(y,1-_)]:[new fe(o,1-l),new fe(h,1-d),new fe(u,1-f),new fe(m,1-_)]}},as=class r extends Ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},gl=class r extends Ai{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},yl=class r extends tt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,p=(t-e)/(i=Math.max(1,i)),u=new I,f=new fe;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let _=s+m/n*a;u.x=d*Math.cos(_),u.y=d*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,h.push(f.x,f.y)}d+=p}for(let y=0;y<i;y++){let m=y*(n+1);for(let _=0;_<n;_++){let g=_+m,x=g,A=g+n+1,P=g+n+2,T=g+1;o.push(x,A,T),o.push(A,P,T)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},os=class r extends tt{constructor(e=new yr([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,p=h.extractPoints(t),u=p.shape,f=p.holes;ti.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,_=f.length;m<_;m++){let g=f[m];ti.isClockWise(g)===!0&&(f[m]=g.reverse())}let y=ti.triangulateShape(u,f);for(let m=0,_=f.length;m<_;m++){let g=f[m];u=u.concat(g)}for(let m=0,_=u.length;m<_;m++){let g=u[m];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let m=0,_=y.length;m<_;m++){let g=y[m],x=g[0]+d,A=g[1]+d,P=g[2]+d;n.push(x,A,P),l+=3}}this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},jt=class r extends tt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,p=new I,u=[],f=[],y=[],m=[];for(let _=0;_<=n;_++){let g=[],x=_/n,A=0;_===0&&a===0?A=.5/t:_===n&&l===Math.PI&&(A=-.5/t);for(let P=0;P<=t;P++){let T=P/t;d.x=-e*Math.cos(i+T*s)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(i+T*s)*Math.sin(a+x*o),f.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),m.push(T+A,1-x),g.push(c++)}h.push(g)}for(let _=0;_<n;_++)for(let g=0;g<t;g++){let x=h[_][g+1],A=h[_][g],P=h[_+1][g],T=h[_+1][g+1];(_!==0||a>0)&&u.push(x,A,T),(_!==n-1||l<Math.PI)&&u.push(A,P,T)}this.setIndex(u),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},xl=class r extends Ai{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},an=class r extends tt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new I,d=new I,p=new I;for(let u=0;u<=n;u++)for(let f=0;f<=i;f++){let y=f/i*s,m=u/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(f/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let f=1;f<=i;f++){let y=(i+1)*u+f-1,m=(i+1)*(u-1)+f-1,_=(i+1)*(u-1)+f,g=(i+1)*u+f;a.push(y,m,g),a.push(m,_,g)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},_l=class r extends tt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new I,p=new I,u=new I,f=new I,y=new I,m=new I,_=new I;for(let x=0;x<=n;++x){let A=x/n*s*Math.PI*2;g(A,s,a,e,u),g(A+.01,s,a,e,f),m.subVectors(f,u),_.addVectors(f,u),y.crossVectors(m,_),_.crossVectors(y,m),y.normalize(),_.normalize();for(let P=0;P<=i;++P){let T=P/i*Math.PI*2,S=-t*Math.cos(T),O=t*Math.sin(T);d.x=u.x+(S*_.x+O*y.x),d.y=u.y+(S*_.y+O*y.y),d.z=u.z+(S*_.z+O*y.z),l.push(d.x,d.y,d.z),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),h.push(x/n),h.push(P/i)}}for(let x=1;x<=n;x++)for(let A=1;A<=i;A++){let P=(i+1)*(x-1)+(A-1),T=(i+1)*x+(A-1),S=(i+1)*x+A,O=(i+1)*(x-1)+A;o.push(P,T,O),o.push(T,S,O)}function g(x,A,P,T,S){let O=Math.cos(x),w=Math.sin(x),b=P/A*x,M=Math.cos(b);S.x=T*(2+M)*.5*O,S.y=T*(2+M)*w*.5,S.z=T*Math.sin(b)*.5}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ci=class r extends tt{constructor(e=new wa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new fe,h=new I,d=[],p=[],u=[],f=[];function y(m){h=e.getPointAt(m/t,h);let _=a.normals[m],g=a.binormals[m];for(let x=0;x<=i;x++){let A=x/i*Math.PI*2,P=Math.sin(A),T=-Math.cos(A);l.x=T*_.x+P*g.x,l.y=T*_.y+P*g.y,l.z=T*_.z+P*g.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)y(m);y(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let _=0;_<=i;_++)c.x=m/t,c.y=_/i,u.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let _=1;_<=i;_++){let g=(i+1)*(m-1)+(_-1),x=(i+1)*m+(_-1),A=(i+1)*m+_,P=(i+1)*(m-1)+_;f.push(g,x,P),f.push(x,A,P)}})()})(),this.setIndex(f),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},vl=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new I,s=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],p=d.start;for(let u=p,f=p+d.count;u<f;u+=3)for(let y=0;y<3;y++){let m=o.getX(u+y),_=o.getX(u+(y+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,_),hu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),hu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function hu(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var $m=Object.freeze({__proto__:null,BoxGeometry:Ot,CapsuleGeometry:hl,CircleGeometry:Tn,ConeGeometry:ns,CylinderGeometry:$t,DodecahedronGeometry:ul,EdgesGeometry:dl,ExtrudeGeometry:ml,IcosahedronGeometry:as,LatheGeometry:gr,OctahedronGeometry:gl,PlaneGeometry:Bt,PolyhedronGeometry:Ai,RingGeometry:yl,ShapeGeometry:os,SphereGeometry:jt,TetrahedronGeometry:xl,TorusGeometry:an,TorusKnotGeometry:_l,TubeGeometry:Ci,WireframeGeometry:vl});var ot=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zt=class extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ea(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function em(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function tm(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,i){return r[n]-r[i]})),t}function uu(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function ku(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var ri=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:s=e,o=2*t-n;break;case rh:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=e,l=2*n-t;break;case rh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),y=f*f,m=y*f,_=-p*m+2*p*y-p*f,g=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*f+1,x=(-1-u)*m+(1.5+u)*y+.5*f,A=u*m-u*y;for(let P=0;P!==o;++P)s[P]=_*a[h+P]+g*a[c+P]+x*a[l+P]+A*a[d+P];return s}},bl=class extends ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*d+a[l+p]*h;return s}},Sl=class extends ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case Ti:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Ti;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&em(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===to,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let u=0;u!==n;++u){let f=t[h+u];if(f!==t[d+u]||f!==t[p+u]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};rn.prototype.TimeBufferType=Float32Array,rn.prototype.ValueBufferType=Float32Array,rn.prototype.DefaultInterpolation=Ti;var Zn=class extends rn{};Zn.prototype.ValueTypeName="bool",Zn.prototype.ValueBufferType=Array,Zn.prototype.DefaultInterpolation=ar,Zn.prototype.InterpolantFactoryMethodLinear=void 0,Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends rn{};Ra.prototype.ValueTypeName="color";var Gn=class extends rn{};Gn.prototype.ValueTypeName="number";var Tl=class extends ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kt.slerpFlat(s,0,a,c-o,a,c,l);return s}},bn=class extends rn{InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};bn.prototype.ValueTypeName="quaternion",bn.prototype.DefaultInterpolation=Ti,bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends rn{};Jn.prototype.ValueTypeName="string",Jn.prototype.ValueBufferType=Array,Jn.prototype.DefaultInterpolation=ar,Jn.prototype.InterpolantFactoryMethodLinear=void 0,Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends rn{};Hn.prototype.ValueTypeName="vector";var Ca=class{constructor(e,t=-1,n,i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=nn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(nm(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(rn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=tm(l);l=uu(l,1,h),c=uu(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Gn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let d=h[1],p=i[d];p||(i[d]=p=[]),p.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,p,u,f){if(p.length!==0){let y=[],m=[];ku(p,y,m,u),y.length!==0&&f.push(new h(d,y,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(d&&d.length!==0)if(d[0].morphTargets){let p={},u;for(u=0;u<d.length;u++)if(d[u].morphTargets)for(let f=0;f<d[u].morphTargets.length;f++)p[d[u].morphTargets[f]]=-1;for(let f in p){let y=[],m=[];for(let _=0;_!==d[u].morphTargets.length;++_){let g=d[u];y.push(g.time),m.push(g.morphTarget===f?1:0)}i.push(new Gn(".morphTargetInfluence["+f+"]",y,m))}l=p.length*a}else{let p=".bones["+t[h].name+"]";n(Hn,p+".position",d,"pos",i),n(bn,p+".quaternion",d,"rot",i),n(Hn,p+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function nm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gn;case"vector":case"vector2":case"vector3":case"vector4":return Hn;case"color":return Ra;case"quaternion":return bn;case"bool":case"boolean":return Zn;case"string":return Jn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];ku(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Qn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},wl=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],f=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null}}},im=new wl,Vn=class{constructor(e){this.manager=e!==void 0?e:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nn={},El=class extends Error{constructor(e,t){super(e),this.response=t}},ls=class extends Vn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Qn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(Nn[e]!==void 0)return void Nn[e].push({onLoad:t,onProgress:n,onError:i});Nn[e]=[],Nn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Nn[e],d=c.body.getReader(),p=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),u=p?parseInt(p):0,f=u!==0,y=0,m=new ReadableStream({start(_){(function g(){d.read().then((({done:x,value:A})=>{if(x)_.close();else{y+=A.byteLength;let P=new ProgressEvent("progress",{lengthComputable:f,loaded:y,total:u});for(let T=0,S=h.length;T<S;T++){let O=h[T];O.onProgress&&O.onProgress(P)}_.enqueue(A),g()}}))})()}});return new Response(m)}throw new El(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then((u=>p.decode(u)))}}})).then((c=>{Qn.add(e,c);let h=Nn[e];delete Nn[e];for(let d=0,p=h.length;d<p;d++){let u=h[d];u.onLoad&&u.onLoad(c)}})).catch((c=>{let h=Nn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Nn[e];for(let d=0,p=h.length;d<p;d++){let u=h[d];u.onError&&u.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Al=class extends Vn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Qn.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=jr("img");function l(){h(),Qn.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var La=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let s=new Lt,a=new Al(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),n,i),s}},xr=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},cs=class extends xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Io=new De,du=new I,pu=new I,hs=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),Io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rl=class extends hs{constructor(){super(new Mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*lr*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pa=class extends xr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Rl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fu=new De,Br=new I,No=new I,Cl=class extends hs{constructor(){super(new Mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Br.setFromMatrixPosition(e.matrixWorld),n.position.copy(Br),No.copy(n.position),No.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(No),n.updateMatrixWorld(),i.makeTranslation(-Br.x,-Br.y,-Br.z),fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu)}},Ia=class extends xr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ll=class extends hs{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Ll}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var si=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Na=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Qn.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{i&&i(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return Qn.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){i&&i(c),Qn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));Qn.add(e,l),s.manager.itemStart(e)}};var Qm=new De,eg=new De,tg=new De;var ng=new I,ig=new Kt,rg=new I,sg=new I;var ag=new I,og=new Kt,lg=new I,cg=new I;var Fl="\\[\\]\\.:\\/",rm=new RegExp("["+Fl+"]","g"),Do="[^"+Fl+"]",sm="[^"+Fl.replace("\\.","")+"]",am=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Do)+/(WCOD+)?/.source.replace("WCOD",sm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Do)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Do)+"$"),om=["material","materials","bones","map"],lt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(e){let t=am.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);om.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=class{constructor(r,e,t){let n=t||lt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray],lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hg=new Float32Array(1);var Da=class{constructor(e,t,n=0,i=1/0){this.ray=new wi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Pl(e,this,n,t),n.sort(mu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Pl(e[i],this,n,t);return n.sort(mu),n}};function mu(r,e){return r.distance-e.distance}function Pl(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,a=i.length;s<a;s++)Pl(i[s],e,t,!0)}}var ug=new fe;var dg=new I,pg=new I;var fg=new I;var mg=new I,gg=new De,yg=new De;var xg=new I,_g=new Pe,vg=new Pe;var Mg=new I,bg=new I,Sg=new I;var Tg=new I,wg=new Yr;var Eg=new Pt;var Ag=new I;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Gu=[[1284,214,32,5.2,6],[1270,550,25,5.5,6]],kl=[[1042,214,36,44],[1114,465,78,36],[1050,560,34,45],[1242,550,27,43]],ds=(r,e,t=0)=>kl.some(([n,i,s,a])=>Math.abs(r-n)<s/2+t&&Math.abs(e-i)<a/2+t);var ps={wetlands:{name:"\uBE44\uBD09\uC2B5\uC9C0\uACF5\uC6D0",description:"\uC2DC\uD654\uD638 \uC218\uC9C8 \uAC1C\uC120\uACFC \uC0DD\uD0DC \uBCF4\uC804\uC744 \uC704\uD574 \uC870\uC131\uB41C \uC778\uACF5\uC2B5\uC9C0\uB97C \uD14C\uB9C8\uB85C \uD588\uC5B4\uC694. \uAC08\uB300 \uAD70\uB77D\uACFC \uBB3C\uC0C8 \uC11C\uC2DD\uC9C0, \uAD00\uCC30 \uB370\uD06C \uC0AC\uC774\uB97C \uAC78\uC5B4\uBCF4\uC138\uC694. \uC2E4\uC81C \uC704\uCE58\uC640 \uCD95\uCC99\uC744 \uB2E8\uC21C\uD654\uD55C \uAC8C\uC784 \uACF5\uAC04\uC785\uB2C8\uB2E4."},vineyard:{name:"\uC1A1\uC0B0\uD3EC\uB3C4\uBC2D",description:"\uD654\uC131 \uC1A1\uC0B0\uC758 \uD3EC\uB3C4 \uC7AC\uBC30 \uD48D\uACBD\uC744 \uD14C\uB9C8\uB85C \uD55C \uD3EC\uB3C4\uBC2D\uC774\uC5D0\uC694. \uC9C0\uC9C0\uB300\uC5D0 \uBED7\uC740 \uB369\uAD74\uACFC \uD3EC\uB3C4\uC1A1\uC774, \uBC2D \uC0AC\uC774\uC758 \uC791\uC5C5\uAE38\uC744 \uD45C\uD604\uD588\uC5B4\uC694."},agcenter:{name:"\uC7A5\uC548\uBA74 \uB18D\uC5C5\uAE30\uC220\uC13C\uD130",description:"\uC7A5\uC548\uBA74 \uD48D\uBB34\uAE3880\uBC88\uAE38 53-20\uC5D0 \uC788\uB294 \uD654\uC131\uC2DC \uB18D\uC5C5\uAE30\uC220\uC13C\uD130\uB97C \uD14C\uB9C8\uB85C \uD588\uC5B4\uC694. \uB18D\uC5C5 \uAE30\uC220 \uBCF4\uAE09\uACFC \uB18D\uC5C5\uC778 \uAD50\uC721\uC744 \uC0C1\uC9D5\uD558\uB294 \uBCF8\uAD00\xB7\uC628\uC2E4\xB7\uC2DC\uD5D8 \uC7AC\uBC30 \uAD6C\uC5ED\uC785\uB2C8\uB2E4. \uAC74\uBB3C\uC740 \uAC8C\uC784\uC6A9 \uBAA8\uD615\uC774\uC5D0\uC694."}};function Hu(r,e,{architecture:t,box:n,orb:i,block:s,label:a}){let o=ps[r.type];if(!o)return!1;if(e.name=r.type+"-landmark",r.type==="wetlands"){n(e,"#b6c796",0,.06,0,17,.12,13);for(let l of[-4.3,4.3])i(e,"#719f95",l,.08,-.5,3.5,.1,4.8),s(r.x+l/.18,r.y-.5/.18,6.2,8.5,.2);for(let l=0;l<72;l++){let c=l%2?-1:1,h=c*(2.5+l%5*.9),d=-4.9+l%12*.83;n(e,"#8e9b57",h,.55,d,.035,1.1,.035),i(e,"#a89264",h,1.1,d,.06,.22,.06)}for(let l=0;l<38;l++)n(e,"#b9a681",0,.28,-6+l*.32,2,.18,.29);for(let l=0;l<44;l++)n(e,"#b9a681",-7+l*.32,.28,1.5,.29,.18,2);for(let l of[-5,4.7]){n(e,"#c8b38b",0,.26,l,3.4,.2,2);for(let c of[-1.5,1.5])n(e,"#796f56",c,.83,l,.07,1.1,.07)}for(let l of[-5,5])i(e,"#f2ecdc",l,.27,-2,.16,.12,.26),i(e,"#f2ecdc",l,.48,-1.8,.07,.18,.07)}else if(r.type==="vineyard"){n(e,"#b8bc8a",0,.05,0,16,.1,12),n(e,"#d2c1a2",0,.1,0,2.6,.05,12);for(let l of[-5.6,-3.1,3.1,5.6]){n(e,"#8d7857",l,.12,0,.8,.13,10),s(r.x+l/.18,r.y,.65,10,1.7);for(let c of[-4.5,-1.5,1.5,4.5]){n(e,"#8a806a",l,.85,c,.08,1.7,.08),i(e,"#709051",l,1.65,c,.67,.24,1.2);for(let h=0;h<5;h++)i(e,h%2?"#745c8d":"#516e39",l+.25*(h%2?1:-1),1.23-h%3*.1,c+h*.13,.09,.15,.09)}n(e,"#7a765a",l,1.6,0,.05,.05,10)}n(e,"#b79865",-6,.5,5.1,1.2,.7,.85),n(e,"#6c844e",-6,.9,5.1,1,.15,.65)}else{t.building(e,{w:8.5,d:5.3,h:5.8,style:"civic"}),t.canopy(e,3,2,3,2.8),s(r.x,r.y,8.5,5.3,6);let l=new ot({color:"#a1caca",transparent:!0,opacity:.65,roughness:.22,side:Ft}),c=new Ae(new $t(2.2,2.2,7,14,1,!0,-Math.PI/2,Math.PI),l);c.rotation.x=-Math.PI/2,c.position.set(7.1,.15,-.7),e.add(c);for(let h of[-4,-2,0,2.6]){let d=new Ae(new an(2.2,.045,5,18,Math.PI),new ot({color:"#dce3d7"}));d.position.set(7.1,.15,h),e.add(d)}s(r.x+7.1/.18,r.y-.7/.18,4.4,7,2.5);for(let h of[4.8,6.4])for(let d of[-6,-4,-2,2,4,6]){n(e,"#9c8261",d,.12,h,1.5,.15,.9);for(let p=0;p<3;p++)i(e,"#799550",d-.4+p*.4,.33,h,.18,.25,.2)}}return a(e,o.name,0,r.type==="agcenter"?6.7:2.8,0,9,"#456c54"),!0}var Vu=[[1010,180],[1325,180],[1325,610],[1030,610],[1010,430]],Wu=[[[980,272],[1310,272]],[[1080,430],[1310,430]],[[950,595],[1310,595]],[[1310,272],[1310,595]],[[1195,272],[1195,595]],[[1080,390],[1080,595]],[[980,272],[980,390],[950,595]],[[1100,254],[1100,272]],[[1210,269],[1210,272]],[[1148,342],[1148,390]],[[1250,386],[1250,430]],[[1235,519],[1195,519]],[[1082,337],[1080,390]],[[1080,494],[1195,494]],[[1080,576],[1195,576]],[[1172,535],[1195,535]]];function Gl(r,e,t){let n=1/0;for(let i=1;i<t.length;i++){let[s,a]=t[i-1],[o,l]=t[i],c=o-s,h=l-a,d=Math.max(0,Math.min(1,((r-s)*c+(e-a)*h)/(c*c+h*h||1)));n=Math.min(n,Math.hypot(r-s-d*c,e-a-d*h))}return n}function Pi(r,e,t=16){return Wu.some(n=>Gl(r,e,n)<t)}function Xu(r){r.save(),r.lineCap="round",r.lineJoin="round";for(let e of Wu)r.beginPath(),e.forEach((t,n)=>n?r.lineTo(...t):r.moveTo(...t)),r.strokeStyle="#d6d5cb",r.lineWidth=23,r.stroke(),r.strokeStyle="#788087",r.lineWidth=13,r.stroke(),r.strokeStyle="#eee9d1",r.lineWidth=.8,r.setLineDash([7,9]),r.stroke(),r.setLineDash([]);for(let[e,t]of[[1195,430],[1080,430],[1195,494],[1195,576]]){r.fillStyle="#eeeade";for(let n=-3;n<=3;n++)r.fillRect(e-5,t+n*3,10,1.5)}r.restore()}function fs(r,e,t,n=.36){return t.rx&&t.rz?((r-t.x)/(t.rx+n))**2+((e-t.z)/(t.rz+n))**2<1:t.r?Math.hypot(r-t.x,e-t.z)<t.r+n:Math.abs(r-t.x)<t.w+n&&Math.abs(e-t.z)<t.d+n}function ju(r,e,t,n){let i=Math.max(1,Math.ceil(Math.hypot(e,t)/.18));for(let s=0;s<i;s++){let a=r.x+e/i,o=r.z+t/i;n(a,o)?(r.x=a,r.z=o):(n(a,r.z)&&(r.x=a),n(r.x,o)&&(r.z=o))}return r}var Ga=[[344.3,783.3],[350.2,783.4],[356.9,757],[375.9,734.8],[212.1,577.4],[205.1,563],[189.8,563.4],[192.4,560.3],[210.5,562.8],[213.6,558],[208.4,534],[193.2,504.8],[202,497.2],[202,491.3],[171.6,493.2],[158.5,505.6],[170.9,493.3],[204.6,488.2],[215.7,471.9],[236,465.9],[239.5,469.3],[228.2,452.2],[208.6,443.1],[179.7,455.6],[169.1,453.5],[153.2,461.4],[154.8,458.2],[144,462],[134.9,459.3],[136.4,454.7],[152.8,446.9],[160.3,436.1],[143.4,386],[151.2,389.1],[147.5,389.6],[151,399.4],[157.9,398.8],[174.7,366.4],[180.2,363.2],[172.3,357],[157.7,359],[141.9,380.7],[134.4,379.1],[146,360],[136.6,358],[145.7,338.7],[159.8,275.2],[156.4,252.6],[130.4,211.1],[129,194.4],[132.7,192.7],[127.1,171.9],[141.5,153.8],[144.1,141.6],[138.3,129],[96.4,91.6],[126.7,115.3],[128.1,110],[152.4,103.3],[160.4,90.8],[161,79.7],[131.9,75.9],[96.9,86.6],[88.7,97.5],[96.8,85.9],[131.7,75.2],[161.6,76.2],[161.8,116.9],[178.3,121.3],[191.8,106.4],[212.4,108.3],[204.3,124.3],[192.3,131.7],[184.8,130],[196.5,168],[202.1,174.5],[210.2,173.8],[219.1,162.6],[243.6,163.6],[258.8,172.5],[270.1,171.5],[283.4,180],[305.3,176.9],[324.8,196.1],[339.8,182.2],[342.5,185],[350.3,180.4],[353.3,184.7],[377.2,183.7],[378.2,197.5],[391.6,196.8],[394.8,207.9],[399.3,207.9],[400.3,199.3],[414.5,199.3],[419.4,205.9],[420.3,232],[429.2,238.5],[435.2,250.7],[443.4,241.8],[424.7,224],[424.6,206.1],[450,210.8],[447.2,180],[458.6,168.8],[452.5,147],[465.2,136.9],[493.6,148.9],[498.9,145.5],[492.1,139.9],[482.7,119.9],[484.3,73],[504.2,75.1],[516.9,82],[527.7,95.8],[535.6,118.5],[553.8,120.6],[563.9,141.9],[575,147.8],[570.7,152.9],[575.9,167],[585.4,174.9],[583.6,162],[589.5,154.6],[585.9,150],[595.8,144.2],[603.1,131.5],[619.5,132.2],[643.4,119.4],[617.7,131.1],[613.2,112.7],[616.2,106.9],[639.5,111.8],[651,96.9],[676.1,105.6],[701.1,79.4],[711.7,83.3],[731.2,81.1],[739.6,96.4],[755.2,107.9],[763.2,120.1],[760.1,135.2],[768.5,164],[779.8,175.4],[804.5,173.7],[812,178.6],[818.3,197.9],[825.7,203.4],[828.9,222.2],[851.7,236.2],[859.9,252.7],[874.3,250.9],[881.9,243],[890.9,245],[896.8,238.2],[900.6,245.2],[917.8,252.1],[921.8,261.8],[927.1,259.7],[932.1,249.5],[943.6,258.3],[973.9,265.2],[977.1,247.9],[992,244.2],[1002.6,232],[1007,220.5],[1016.4,211.3],[1017.2,201.5],[1020.5,202.7],[1012.9,229.9],[1017.9,234.8],[1028.1,242.3],[1041.7,238.4],[1045.5,240.9],[1043.4,246.5],[1075.4,221.7],[1079.9,250.4],[1092.7,255.1],[1101.4,270.5],[1123.5,287.2],[1160.5,278.2],[1190.8,277.8],[1231.6,290.2],[1253.5,280],[1264.4,277.8],[1266.9,281.8],[1266.7,294.8],[1279.3,314],[1267.3,335.6],[1284,351.8],[1287.4,360.3],[1284.1,375],[1286.8,389.2],[1280.3,397.4],[1271.6,400.4],[1259.9,417],[1224.5,419.5],[1226.9,430.3],[1213.9,441.7],[1215.7,476.9],[1212.5,484.8],[1201.8,487.5],[1181.2,487.5],[1158.5,494.8],[1150.9,482.4],[1146.3,457.4],[1138.5,448.5],[1095.3,436.9],[1084,415.1],[1085.8,378.5],[1072.3,374.2],[1075.3,357.9],[1069.8,335.9],[1061.2,334.8],[1052.5,340.9],[1029.1,344.3],[1008,333.6],[987,331.8],[981.1,338.8],[942.3,352.9],[946.6,368.6],[943.4,372.7],[938,370.9],[930.3,381.3],[936,385.8],[930.2,393.5],[922.3,395.2],[925.5,389.8],[922.8,387.1],[913.2,402],[927.8,408.9],[937.7,419.9],[964,423.1],[981.6,431.1],[992.3,448.5],[993.6,454.8],[987.2,464.3],[995.1,481.3],[997.1,498],[1005.1,509.8],[964.2,527.7],[927.8,533.3],[919,540.8],[922,556.2],[913.4,566],[919,570.3],[922,567.3],[921.6,570.3],[911.5,571.1],[914.2,578.8],[923.4,578.8],[925.3,582.6],[914,585.8],[920.4,593],[917.8,620.9],[921,627.4],[914.1,639.3],[925.1,649.7],[921.8,654.2],[916.6,646.6],[903.1,645.9],[916.1,670.9],[902.9,675.5],[908.5,684.2],[917.5,688.4],[916,695.3],[890.1,689.9],[869.5,692.5],[855,685.6],[843.2,700.9],[809.6,697.9],[807.1,717.4],[790,720.3],[770.1,714.9],[763.3,699.7],[744.2,708.1],[731.9,706.1],[725,697.9],[711.6,696],[711,684.8],[692.5,698.4],[662.4,702.8],[648.2,742.4],[601.2,822.4],[588.9,837.8],[568.5,849.1],[468.4,851.6],[462.7,817.7],[450.2,806.5],[362.1,806.4],[358,802.4],[358.1,791.2],[344.3,783.3]],br=[[38,381],[68,371],[104,388],[125,420],[112,459],[75,473],[40,448],[29,410],[38,381]],ms=[["\uC1A1\uC0B0",331,230],["\uB0A8\uC591",550,280],["\uBD09\uB2F4",800,195],["\uD5A5\uB0A8",745,600],["\uC6B0\uC815",485,730],["\uC7A5\uC548",665,755],["\uBCD1\uC810",985,260],["\uB3D9\uD0C4",1180,295]],Ni=[[90,450],[195,450],[270,395],[340,345],[540,385],[690,375],[815,355],[980,355],[980,390],[1125,390],[1240,400]],lm=[[[945,270],[940,355]],[[550,367],[540,385]],[[795,289],[815,355]],[[740,569],[690,375]],[[1100,254],[1125,390]],[[500,699],[540,385]],[[650,724],[690,375]],[[1235,519],[1240,400]],[[1085,384],[1125,390]],[[77,451],[90,450]],[[1210,269],[1240,400]],[[1150,384],[1125,390]],[[895,319],[815,355]],[[205,579],[195,450]],[[155,379],[195,450]],[[930,380],[930,355]],[[1250,389],[1240,400]]],qu=[[945,230],[550,333],[795,255],[740,535],[1100,220],[500,665],[650,690],[1235,485],[1085,350],[77,417],[1210,235],[1150,350],[205,545],[155,345]],Hl={x:159,y:580};function ka(r,e){r.beginPath(),e.forEach((t,n)=>n?r.lineTo(...t):r.moveTo(...t)),r.closePath()}function Mr(r,e,t=Ga){let n=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let[a,o]=t[i],[l,c]=t[s];o>e!=c>e&&r<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}function Ii(r,e,t=Ni){let n=1/0;for(let i=1;i<t.length;i++){let[s,a]=t[i-1],[o,l]=t[i],c=o-s,h=l-a,d=Math.max(0,Math.min(1,((r-s)*c+(e-a)*h)/(c*c+h*h||1)));n=Math.min(n,Math.hypot(r-s-d*c,e-a-d*h))}return n}var Yu=[[305,0],[1353,0],[1353,1e3],[530,1e3],[520,830],[680,690],[680,490],[480,240],[305,150]];function Wn(r,e){return Mr(r,e,Yu)||Pi(r,e,16)||Mr(r,e)||Mr(r,e,Vu)||Mr(r,e,br)||Ii(r,e)<23||lm.some(t=>Ii(r,e,t)<25)||qu.some(t=>Math.hypot(r-t[0],e-t[1])<58)}function Ku(r,e,t){let n=r.createLinearGradient(0,0,e,t);n.addColorStop(0,"#8fced8"),n.addColorStop(1,"#5eb5c9"),r.fillStyle=n,r.fillRect(0,0,e,t),r.fillStyle="#dce5ce",ka(r,Yu),r.fill();for(let s=20;s<370;s+=47)for(let a=35;a<t;a+=53)Wn(s,a)||(r.strokeStyle="#e5f9f03a",r.lineWidth=2,r.beginPath(),r.moveTo(s,a),r.quadraticCurveTo(s+7,a+5,s+14,a),r.stroke());for(let s of[Ga,br]){ka(r,s);let a=r.createLinearGradient(200,0,1e3,0);a.addColorStop(0,"#b8d6a0"),a.addColorStop(1,"#dce5ce"),r.fillStyle=a,r.fill(),s===br&&(r.strokeStyle="#e1d5ad",r.lineWidth=9,r.lineJoin="round",r.stroke())}r.save(),ka(r,Ga),r.clip();let i=r.createLinearGradient(300,0,1250,780);i.addColorStop(0,"#b4d59d"),i.addColorStop(.5,"#c2daaa"),i.addColorStop(1,"#dce5ce"),r.fillStyle=i,r.fillRect(0,0,e,t);for(let s=470;s<790;s+=39)for(let a=340;a<800;a+=58)r.fillStyle=(a+s)%3?"#cbd7a2":"#adc58a",r.fillRect(a,s,50,30),r.strokeStyle="#97b57a",r.lineWidth=1,r.strokeRect(a,s,50,30);r.restore();for(let[s,a]of qu){let o=r.createRadialGradient(s,a,0,s,a,65);o.addColorStop(0,"#bdd5a680"),o.addColorStop(1,"#bdd5a600"),r.fillStyle=o,r.fillRect(s-65,a-65,130,130)}r.fillStyle="#387c90",r.font="700 33px sans-serif",r.fillText("\uC11C \uD574",67,740),r.font="18px sans-serif",r.fillText("WEST SEA",55,770),r.fillStyle="#8b9c87",r.font="16px sans-serif",r.fillText("\uC218\uC6D0",920,110),r.fillText("\uC624\uC0B0",1040,505),r.fillText("\uD3C9\uD0DD",880,890),r.fillText("\uC2DC\uD654\uD638",275,120)}function Zu(r){r.save(),r.lineJoin="round",r.lineCap="round";for(let e of[Ga,br])ka(r,e),r.strokeStyle="#fff8dfdd",r.lineWidth=5.4,r.stroke(),r.strokeStyle="#367d72",r.lineWidth=2.4,r.stroke();r.restore()}var Ye={width:1353,height:1e3,scale:.18,shore:170};var cm=[{type:"temple",x:945,y:230},{type:"bldg",stage:0,x:550,y:333},{type:"bldg",stage:1,x:795,y:255},{type:"bldg",stage:2,x:740,y:535},{type:"bldg",stage:4,x:1100,y:220},{type:"bldg",stage:5,x:500,y:665},{type:"bldg",stage:6,x:650,y:690},{type:"bldg",stage:7,x:1235,y:485},{type:"bldg",stage:8,x:1082,y:310},{type:"bldg",stage:9,x:77,y:417},{type:"goal",x:1210,y:235},{type:"gtx",x:1148,y:306},{type:"tomb",x:895,y:285},{type:"lake",x:1125,y:535,r:40,name:"\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"},{type:"lake",x:450,y:510,r:60,name:"\uD654\uC131\uD638"},{type:"tower",x:205,y:545,name:"\uAD81\uD3C9\uD56D \uC804\uB9DD\uB300"},{type:"tower",x:155,y:345,name:"\uC804\uACE1\uD56D \uC804\uB9DD\uB300"},{type:"boat2",x:150,y:570},{type:"boat2",x:70,y:300},{type:"signpost",x:550,y:420,label:"\uC11C\uD574\uC548 \u2190  \xB7  \uB3D9\uD0C4 \u2192"},{type:"signpost",x:760,y:430,label:"\uBD09\uB2F4 \u2191  \xB7  \uD5A5\uB0A8 \u2193"},{type:"signpost",x:1190,y:415,label:"\uB3D9\uD0C4\uC5ED \u2191  \xB7  \uD638\uC218\uACF5\uC6D0 \u2193"},{type:"fossils",x:360,y:290},{type:"memorial",x:650,y:600},{type:"fortress",x:310,y:405},{type:"wetlands",x:560,y:190},{type:"vineyard",x:460,y:260},{type:"agcenter",x:700,y:780}],Ju=[{key:"birth",x:550,y:367},{key:"school",x:795,y:289},{key:"youth",x:740,y:569},{key:"marry",x:990,y:344},{key:"home",x:1100,y:254},{key:"old",x:500,y:699},{key:"kimchi",x:650,y:724},{key:"trash",x:1235,y:519},{key:"plant",x:1082,y:344},{key:"sea",x:77,y:451},{key:"trash2",x:1160,y:494}],$u=["\uD654\uC131\uC2DC\uCCAD","\uBD09\uB2F4 \uD559\uAD50","\uD654\uC131\uC885\uD569\uACBD\uAE30\uD0C0\uC6B4","\uBCD1\uC810 \uC6E8\uB529\uD640","\uB3D9\uD0C4 \uB3C4\uC2DC\uACC4\uD68D\uC13C\uD130","\uC6B0\uC815 \uB178\uC778\uBCF5\uC9C0\uAD00","\uC7A5\uC548 \uD589\uBCF5\uBCF5\uC9C0\uC13C\uD130","\uB3D9\uD0C4 \uC790\uC6D0\uC21C\uD658\uC13C\uD130","\uB3D9\uD0C4 \uC5EC\uC6B8\uACF5\uC6D0","\uC81C\uBD80\uB3C4 \uC548\uB0B4\uC18C","\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0 \uC548\uB0B4\uC18C"];function dt(r,e){return{x:(r-Ye.width/2)*Ye.scale,z:(e-Ye.height/2)*Ye.scale}}function wn(r,e){return{x:r/Ye.scale+Ye.width/2,y:e/Ye.scale+Ye.height/2}}function Qu(){return cm.map(r=>({...r})).concat({type:"office",id:"ai-center",name:"AI\uD601\uC2E0\uC13C\uD130",x:660,y:300},{type:"office",id:"gibae",name:"\uAE30\uBC30\uB3D9 \uC8FC\uBBFC\uC13C\uD130",x:840,y:290})}function Sr(r){r.beginPath(),Ni.forEach((e,t)=>t?r.lineTo(...e):r.moveTo(...e))}function ed(){return Ni.slice(1).flatMap((r,e)=>{let t=Ni[e],n=Math.ceil(Math.hypot(r[0]-t[0],r[1]-t[1])/5);return Array.from({length:n},(i,s)=>({x:t[0]+(r[0]-t[0])*s/n,y:t[1]+(r[1]-t[1])*s/n}))}).concat([{x:Ni.at(-1)[0],y:Ni.at(-1)[1]}])}var Di=[[1040,230],[1042,370],[1042,430],[990,500],[995,600],[1020,710]],hm=18,Vl=[{name:"\uBD81\uCABD \uB3CC\uB2E4\uB9AC",x:1040+84/140,y:272,ux:1,uy:0,halfLength:23,halfWidth:11.5},{name:"\uC911\uC559 \uB3CC\uB2E4\uB9AC",x:1042,y:390,ux:1,uy:0,halfLength:23,halfWidth:23},{name:"\uB0A8\uCABD \uB3CC\uB2E4\uB9AC",x:994.75,y:595,ux:1,uy:0,halfLength:23,halfWidth:11.5}];var Ha=(r,e,t=0)=>Gl(r,e,Di)<hm/2+t;function td(r,e){return Vl.some(t=>{let n=r-t.x,i=e-t.y;return Math.abs(n*t.ux+i*t.uy)<=t.halfLength+2&&Math.abs(-n*t.uy+i*t.ux)<=t.halfWidth})}var Wl=(r,e)=>Ha(r,e,2)&&!td(r,e);function nd(r){r.save(),r.lineCap="round",r.lineJoin="round";for(let[e,t]of[[40,"#b3c49a"],[28,"#d7ceb0"],[22,"#8bb4a9"],[18,"#67b5bd"]])r.beginPath(),Di.forEach((n,i)=>i?r.lineTo(...n):r.moveTo(...n)),r.strokeStyle=t,r.lineWidth=e,r.stroke();r.restore()}function id({town:r,group:e,box:t,label:n,landmarks:i}){let s=e(0,0);s.name="osan-stream-bridges";for(let p of Vl){let u=e(p.x,p.y);u.name="stone-bridge-"+Vl.indexOf(p),u.userData.crossing=p.name;let f=p.halfLength*.36,y=p.halfWidth*.36;t(u,"#999b91",0,.09,0,f,.18,y);for(let _=-f/2+.38,g=0;_<f/2;_+=.78,g++)for(let x=-y/2+.3;x<y/2;x+=.62){let A=t(u,(g+Math.round(x*10))%3?"#c5c4b7":"#b3b5ad",_,.195,x,.75,.035,.59);A.userData.stonePaving=!0}for(let _ of[-1,1]){let g=_*(y/2+.14);t(u,"#b0b2a6",0,.52,g,f,.65,.24),t(u,"#dddbcd",0,.88,g,f+.18,.13,.34);for(let x=-f/2+.2;x<f/2;x+=1.05)t(u,"#989d93",x,.45,g,.035,.5,.26),t(u,"#d3d1c3",x,.98,g,.35,.3,.38)}for(let _ of[-1,1])t(u,"#9da394",_*f*.32,-.26,0,.5,.55,y*.9);let m=e(p.x+30,p.y-16);n(m,p.name,0,1.5,0,6,"#656b61")}let a=new He;a.name="osan-water-flow",r.add(a);let o=[];for(let p=0;p<20;p++){let u=new Ae(new Bt(.04,.6),new ct({color:"#ddf6e5",transparent:!0,opacity:.48,depthWrite:!1}));u.rotation.x=-Math.PI/2,a.add(u),o.push(u)}let l=Di.slice(1).map((p,u)=>Math.hypot(p[0]-Di[u][0],p[1]-Di[u][1])),c=l.reduce((p,u)=>p+u,0),h=e(1061,405);n(h,"\uC624\uC0B0\uCC9C",0,1.4,0,7,"#367c86");let d=dt(1061,405);return i.push({key:"stream-osan",label:"\uC624\uC0B0\uCC9C",kind:"landmark",x:d.x,z:d.z,mapX:1061,mapY:405,description:"\uB3D9\uD0C4\uC5EC\uC6B8\uACF5\uC6D0 \uC11C\uCABD\uC758 \uD558\uCC9C\uC744 \uD14C\uB9C8\uB85C \uD55C \uC624\uC0B0\uCC9C\uC785\uB2C8\uB2E4. \uBB3C\uC0B4\uC740 \uC9C0\uB3C4 \uC704\uCABD\uC5D0\uC11C \uC544\uB798\uCABD\uC73C\uB85C \uD750\uB974\uACE0, \uB3C4\uB85C\uC640 \uB9CC\uB098\uB294 \uACF3\uC758 \uB2E4\uB9AC\uB85C \uAC74\uB110 \uC218 \uC788\uC5B4\uC694. \uC2E4\uC81C \uD558\uCC9C \uACBD\uB85C\uB97C \uB2E8\uC21C\uD654\uD55C \uAC8C\uC784 \uC9C0\uB3C4\uC785\uB2C8\uB2E4."}),{animate(p,u){o.forEach((f,y)=>{let m=(y/o.length*c+(u?0:p*8))%c,_=0;for(;_<l.length-1&&m>l[_];)m-=l[_++];let g=Di[_],x=Di[_+1],A=m/l[_],P=g[0]+(x[0]-g[0])*A+Math.sin(y*3)*4,T=g[1]+(x[1]-g[1])*A,S=dt(P,T);f.position.set(S.x,.12,S.z),f.rotation.z=-Math.atan2(x[0]-g[0],x[1]-g[1]),f.visible=!td(P,T)})}}}function rd(r){r.save();let e=412,t=()=>(e=e*1664525+1013904223>>>0,e/4294967296);for(let n=0;n<100;n++){let i=920+t()*460,s=125+t()*600,a=20+t()*65,o=r.createRadialGradient(i,s,0,i,s,a);o.addColorStop(0,n%3?"#97b58535":"#afc39b44"),o.addColorStop(1,"#b9c9a500"),r.fillStyle=o,r.fillRect(i-a,s-a,a*2,a*2)}for(let[n,i,s,a]of kl)r.fillStyle="#c2d3ab",r.beginPath(),r.roundRect(n-s/2,i-a/2,s,a,8),r.fill(),r.strokeStyle="#b4c79a",r.lineWidth=1,r.stroke();r.strokeStyle="#e4dcc3",r.lineWidth=8,r.beginPath(),r.moveTo(1080,465),r.lineTo(1146,465),r.lineTo(1146,494),r.stroke();for(let[n,i,s,a]of[[1100,246,48,15],[1210,263,58,14],[1150,375,78,20],[1250,384,70,17]])r.fillStyle="#d6d6c477",r.beginPath(),r.roundRect(n-s/2,i-a/2,s,a,6),r.fill();r.restore()}function sd({scene:r,town:e,groundCanvas:t,tree:n,flowers:i,obstacles:s,doors:a,landmarks:o}){let l=document.createElement("canvas");l.width=2048,l.height=1792;let c=l.getContext("2d"),h=1800,d=1575,p=l.width/h;c.fillStyle="#dce5ce",c.fillRect(0,0,l.width,l.height),c.fillStyle="#80c4d0",c.beginPath(),c.moveTo(0,0),c.lineTo((h/2-75)*p,0),c.bezierCurveTo((h/2-180)*p,d*.3*p,(h/2-90)*p,d*.65*p,(h/2-45)*p,d*p),c.lineTo(0,d*p),c.closePath(),c.fill();let u=902,f=()=>(u=u*1664525+1013904223>>>0,u/4294967296);for(let S=0;S<130;S++){let O=(h/2-40+f()*600)*p,w=f()*d*p,b=(20+f()*75)*p,M=c.createRadialGradient(O,w,0,O,w,b);M.addColorStop(0,"#9fb98b50"),M.addColorStop(1,"#c7d7ba00"),c.fillStyle=M,c.fillRect(O-b,w-b,2*b,2*b)}let y=Ye.width*Ye.scale,m=Ye.height*Ye.scale;c.drawImage(t,(h-y)/2*p,(d-m)/2*p,y*p,m*p);let _=new Jt(l);_.colorSpace=je;let g=new Ae(new Bt(h,d,36,32),new ot({map:_,roughness:1}));g.name="continuous-surrounding-ground",g.rotation.x=-Math.PI/2,g.position.y=-.09,g.receiveShadow=!0,r.add(g);let x=new jt(1,20,12),A=new ot({color:"#a7bf94",roughness:1}),P=[[148,-52,25,37,3.8],[163,12,36,30,5],[137,63,29,35,3.2],[85,112,40,24,4],[36,-119,42,26,5.5],[-10,-124,37,30,4],[195,-95,55,44,10]];for(let[S,O,w,b,M]of P){let v=new Ae(x,A);v.position.set(S,-.1,O),v.scale.set(w,M,b),e.add(v)}let T=[];for(let S=0;S<210;S++){let O=990+f()*340,w=155+f()*490,b=dt(O,w);if(!(ds(O,w,8)||!Wn(O,w)||Pi(O,w,22)||Ii(O,w)<43)&&!s.some(M=>fs(b.x,b.z,M,2.5))&&![...a,...o].some(M=>Math.hypot(b.x-M.x,b.z-M.z)<5)&&(n(O,w,.65+f()*.45,!1,!0,S%11===0),T.push({x:O,y:w}),T.length>=32))break}for(let S=0;S<80;S++){let O=S%3,w=O===0?{x:136+f()*58,z:-90+f()*190}:O===1?{x:-5+f()*135,z:-105-f()*35}:{x:50+f()*120,z:102+f()*25},b=wn(w.x,w.z);(()=>{let M=n(b.x,b.y,.7+f()*.8,!1,!1);M&&(M.position.y=Math.max(0,...P.map(([v,C,R,G,Z])=>{let te=((w.x-v)/R)**2+((w.z-C)/G)**2;return te<1?Z*Math.sqrt(1-te)-.1:0})))})()}for(let S=0;S<38;S++){let O=S*2.399,w=13+f()*5,b=450+Math.cos(O)*w/Ye.scale,M=510+Math.sin(O)*w*.8/Ye.scale,v=dt(b,M);Wn(b,M)&&!s.some(C=>fs(v.x,v.z,C,1.5))&&Ii(b,M)>30&&i(b,M,S%3?"#d5c8a6":"#c6cea7")}return{planted:T.length}}function um(r,e,t){let n=r.x,i=3*r.size,s=r.z,a=e.x-t.x,o=e.y-t.y,l=e.z-t.z,c=a*a+o*o+l*l;if(c<.01)return!1;let h=((n-t.x)*a+(i-t.y)*o+(s-t.z)*l)/c;if(h<0||h>1.15)return!1;let d=Math.max(0,Math.min(1,h)),p=2.5*r.size+.65;return Math.hypot(n-t.x-a*d,i-t.y-o*d,s-t.z-l*d)<p}function ad(r){let e=[],t=r.map(()=>1);function n(s,a){let o=s.geometry.clone(),l=new Float32Array(a.length).fill(1),c=new kn(l,1);c.setUsage(Ru),o.setAttribute("treeVisibility",c),s.geometry=o;let h=s.material.clone();h.onBeforeCompile=d=>{d.vertexShader=`attribute float treeVisibility; varying float vTreeVisibility;
`+d.vertexShader,d.vertexShader=d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTreeVisibility = treeVisibility;`),d.fragmentShader=`varying float vTreeVisibility;
`+d.fragmentShader,d.fragmentShader=d.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float stipple = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898,78.233))) * 43758.5453);
if(stipple > vTreeVisibility) discard;`)},h.customProgramCacheKey=()=>"tree-sight-fade-v1",s.material=h,e.push({attribute:c,ids:a.map(d=>d.userData.sightTree)})}function i(s,a,o){for(let l=0;l<r.length;l++){let c=um(r[l],s,a)?.08:1;t[l]+=(c-t[l])*Math.min(1,Math.max(0,o)*(c<t[l]?16:5))}for(let{attribute:l,ids:c}of e){let h=!1;c.forEach((d,p)=>{Math.abs(l.array[p]-t[d])>.002&&(l.array[p]=t[d],h=!0)}),h&&(l.needsUpdate=!0)}}return{bind:n,update:i,opacity:t}}function od(r=.12,e=4){let t=new Ot(1,1,1,e,e,e),n=t.attributes.position,i=t.attributes.normal,s=new I,a=new I,o=new I,l=.5-r;for(let c=0;c<n.count;c++){s.fromBufferAttribute(n,c);for(let h of["x","y","z"]){let d=s[h],p=Math.round(Math.abs(d)*e);s[h]=p===0?0:Math.sign(d)*(l+r*(p-1)/(e/2-1))}a.copy(s).clampScalar(-l,l),o.copy(s).sub(a).normalize(),s.copy(a).addScaledVector(o,r),n.setXYZ(c,s.x,s.y,s.z),i.setXYZ(c,o.x,o.y,o.z)}return t}function ld(){let r=[[-.5,.66],[-.44,.71],[-.34,.7],[.25,.25],[.43,.11],[.49,.035]],e=32,t=[],n=[];for(let[o,l]of r)for(let c=0;c<e;c++){let h=c/e*Math.PI*2,d=Math.cos(h),p=Math.sin(h);t.push(Math.sign(d)*Math.pow(Math.abs(d),.34)*l,o,Math.sign(p)*Math.pow(Math.abs(p),.34)*l)}for(let o=0;o<r.length-1;o++)for(let l=0;l<e;l++){let c=o*e+l,h=o*e+(l+1)%e,d=c+e,p=h+e;n.push(c,d,h,h,d,p)}let i=t.length/3;t.push(0,-.5,0);let s=t.length/3;t.push(0,.5,0);for(let o=0;o<e;o++){n.push(i,o,(o+1)%e);let l=(r.length-1)*e+o,c=(r.length-1)*e+(o+1)%e;n.push(s,c,l)}let a=new tt;return a.setAttribute("position",new Ce(t,3)),a.setIndex(n),a.computeVertexNormals(),a}function cd(){let r=new Ot(1,1,1),e=new Bt(1,1),t=new Map,n=new Map,i=[];function s(T,S=.7){let O=T+S;return t.has(O)||t.set(O,new ot({color:T,roughness:S})),t.get(O)}function a(T,S,O,w,b,M,v,C){let R=new Ae(r,s(S));return R.position.set(O,w,b),R.scale.set(M,v,C),T.add(R),R}function o(T,S,O){let w=T+S+":"+O;if(n.has(w))return n.get(w);let b=document.createElement("canvas"),M=document.createElement("canvas");b.width=M.width=S*48,b.height=M.height=O*48;let v=b.getContext("2d"),C=M.getContext("2d");v.fillStyle=T==="glass"?"#73949f":T==="brick"?"#c0a397":"#e3e3dc",v.fillRect(0,0,b.width,b.height),C.fillStyle="#000",C.fillRect(0,0,b.width,b.height);for(let te=0;te<O;te++)for(let W=0;W<S;W++){let J=W*48,k=te*48,K=T==="glass"?3:10;v.fillStyle="#a6adb0",v.fillRect(J+K-2,k+7,48-K*2+4,33),v.fillStyle=(W+te)%3?"#496a79":"#6d939e",v.fillRect(J+K,k+9,48-K*2,27),v.fillStyle="#adc0c1",v.fillRect(J+K+2,k+10,3,24),v.fillStyle="#c8d3cd",v.fillRect(J+23,k+9,2,27),v.fillStyle="#737f81",v.fillRect(J+K-2,k+38,48-K*2+4,3),v.fillStyle="#c9ccc7",v.fillRect(J,k+45,48,2),(W*13+te*7)%5<2&&(C.fillStyle=(W+te)%3?"#ffe3a1":"#d1e8ed",C.fillRect(J+K,k+9,48-K*2,27))}let R=new Jt(b),G=new Jt(M);R.colorSpace=G.colorSpace=je;let Z=new ot({map:R,emissiveMap:G,emissive:"#ffffff",emissiveIntensity:.02,roughness:T==="glass"?.32:.68,metalness:T==="glass"?.18:0});return i.push(Z),n.set(w,Z),Z}function l(T,{w:S=10,d:O=7,h:w=9,style:b="stone",x:M=0,z:v=0,base:C=.2}={}){let R=new He;R.position.set(M,C,v),T.add(R),a(R,b==="brick"?"#b5a093":"#e1e2db",0,w/2,0,S,w,O);let G=Math.max(1,Math.round(w/1.7));for(let[Z,te,W,J]of[[!0,S,O/2+.012,0],[!0,S,-O/2-.012,Math.PI],[!1,O,S/2+.012,Math.PI/2],[!1,O,-S/2-.012,-Math.PI/2]]){let k=new Ae(e,o(b,Math.max(2,Math.round(te/1.35)),G));k.scale.set(te-.18,w-.35,1),Z?k.position.set(0,w/2,W):k.position.set(W,w/2,0),k.rotation.y=J,R.add(k)}for(let Z of[-S/2+.09,S/2-.09])a(R,"#f5f4ed",Z,w/2,0,.18,w+.1,O+.12);a(R,"#aab4b1",0,w+.08,0,S+.32,.24,O+.32),a(R,"#596b70",0,w+.3,0,S*.56,.3,O*.58),a(R,"#b5c0bc",-S*.23,w+.65,0,S*.22,.55,O*.3);for(let Z=0;Z<2;Z++)a(R,"#687f84",S*.16+Z*.55,w+.55,-O*.12,.4,.22,.8);return R}function c(T,S,O,w=4,b=3){a(T,"#dfe5df",0,b,w,S,.17,O);for(let M of[-S/2+.2,S/2-.2])a(T,"#577276",M,b/2,w+O/2-.2,.12,b,.12)}function h(T,S,O,w=1.5){a(T,"#314e57",0,w,O,S,2.5,.15);for(let b=-S/2+.3;b<S/2;b+=.9)a(T,"#cbd2cc",b,w,O+.09,.045,2.5,.05);a(T,"#cabba3",0,.2,O+.6,S+.8,.3,1.3)}function d(T,S,O,w,b){a(T,"#8d9d9d",S,O,w,b,.055,.055);for(let M=-b/2;M<=b/2;M+=.55)a(T,"#a8b6b2",S+M,O-.3,w,.035,.6,.035)}function p(T,{x:S=0,z:O=0,h:w=21,w:b=5.2,d:M=6,accent:v="#657d89"}={}){let C=l(T,{x:S,z:O,w:b,d:M,h:w});for(let R of[-b*.32,b*.32]){a(C,v,R,w/2,M/2+.05,.32,w,.14);for(let G=2;G<w-1;G+=1.7)a(C,"#c2c9c5",R,G,M/2+.3,1.2,.12,.65),d(C,R,G+.48,M/2+.58,1.12)}return a(C,"#d7dcd6",0,w+.5,0,b*.7,.8,M*.72),C}function u(T,S){let O=10.8,w=7.5,b=7.5,M=S===8||S===10;M&&(O=7.4,w=5.2,b=3.5),S===4&&(b=12),S===1&&(b=8.5),S===7&&(b=5.8);let v=[0,4,8,10].includes(S)?"glass":[1,5,6].includes(S)?"brick":"stone";if(l(T,{w:O,d:w,h:b,style:v}),h(T,O*.45,w/2+.06),c(T,M?O+1:5.8,2,w/2+.8,M?3.1:3.5),a(T,"#bdc5bd",0,.06,1,O+2,.12,w+4),S===0){for(let C of[-3.7,3.7])a(T,"#f0eee5",C,b/2,w/2+.12,.5,b,.3);a(T,"#557e8b",0,b+.7,0,4,1,w*.6)}if(S===1)for(let C=0;C<3;C++)a(T,["#bf916c","#748b8a","#b4b196"][C],-3.7+C*3.7,b*.53,w/2+.12,.32,b-.5,.16);if(S===7){for(let C=0;C<4;C++){let R=a(T,"#274f6c",-3+C*2,b+.55,0,1.8,.12,3);R.rotation.x=-.15}for(let C of[-3,3])a(T,"#6f8982",C,1.4,w/2+.1,2.5,2.7,.2)}if(M||S===5)for(let C=-O/2+.3;C<O/2;C+=.6)a(T,"#9d8262",C,b*.6,-w/2-.08,.1,b*.7,.15);return{w:O,d:w,h:b+1}}let f=new Map,y=document.createElement("canvas");y.width=512,y.height=256;let m=y.getContext("2d");m.fillStyle="#465359",m.fillRect(0,0,512,256);for(let T=0;T<512;T+=16)m.fillStyle="#68757a",m.fillRect(T,0,4,256),m.fillStyle="#303d44",m.fillRect(T+9,0,3,256);for(let T=0;T<256;T+=32)m.fillStyle="#8b969366",m.fillRect(0,T,512,2);let _=new Jt(y);_.colorSpace=je;let g=new ot({map:_,roughness:.76,side:Ft});function x(T,S,O,w,b=2){let M=S+":"+O+":"+b,v=f.get(M);if(!v){let R=[],G=[],Z=[];for(let J=0;J<=16;J++)for(let k=0;k<=24;k++){let K=(k/24-.5)*S,me=(J/16-.5)*O,N=Math.abs(K)/(S/2),D=Math.abs(me)/(O/2),j=b*Math.max(0,Math.min(1-D,(1-N)*1.6))+.28*Math.pow(Math.max(N,D),8);R.push(K,j,me),G.push(k/24,J/16)}for(let J=0;J<16;J++)for(let k=0;k<24;k++){let K=J*25+k;Z.push(K,K+24+1,K+1,K+1,K+24+1,K+24+2)}v=new tt,v.setAttribute("position",new Ce(R,3)),v.setAttribute("uv",new Ce(G,2)),v.setIndex(Z),v.computeVertexNormals(),f.set(M,v)}let C=new Ae(v,g);C.material.side=Ft,C.position.y=w,T.add(C);for(let R=-S/2+.15;R<S/2;R+=.28)for(let G of[-1,1]){let Z=a(T,"#657173",R,w+.17,G*O/2,.11,.11,.24);Z.rotation.x=G*.15}return a(T,"#536365",0,w+b+.12,0,S*.38,.18,.18),C}function A(T){a(T,"#b6b5a5",0,.22,0,11,.44,8),a(T,"#e3e0cc",0,2.1,0,8.7,3.6,5.8);for(let S of[-4.5,-1.5,1.5,4.5])for(let O of[-3,3]){a(T,"#895646",S,2.2,O,.26,4,.26),a(T,"#c3bca8",S,.6,O,.55,.3,.55);for(let w=0;w<3;w++)a(T,w%2?"#69856a":"#a66e4d",S,3.7+w*.16,O,.7+w*.18,.13,.8)}for(let S of[-3,0,3]){a(T,"#526d65",S,2.1,3.03,2.5,2.8,.08);for(let O=-4;O<=4;O++)a(T,"#b6c4ab",S+O*.25,2.1,3.1,.035,2.7,.035);for(let O=.8;O<3.5;O+=.27)a(T,"#9fb49c",S,O,3.12,2.45,.035,.03)}for(let S of[3.65,3.95])a(T,"#567461",0,S,3.2,9.8,.18,.25);x(T,11.8,8.8,4.05,2.15);for(let S=0;S<4;S++)a(T,"#c9c6b6",0,.08+S*.07,5-S*.35,3.8,.16+S*.1,.6);return{w:9.4,d:6.2,h:6.4}}function P(T){for(let S of i)S.emissiveIntensity=T?.65:.02}return{box:a,building:l,civic:u,apartment:p,canopy:c,storefront:h,tiledRoof:x,temple:A,rail:d,setNight:P,material:s}}var dm=[[1080,390],[1195,390],[1195,272],[1310,272],[1310,595],[1080,595]];function hd(){let r=dm.map(([s,a])=>dt(s,a)),e=[];for(let s=0;s<r.length;s++){let a=r[s],o=r[(s+r.length-1)%r.length],l=r[(s+1)%r.length],c=1.2,h=Math.hypot(o.x-a.x,o.z-a.z),d=Math.hypot(l.x-a.x,l.z-a.z),p={x:a.x+(o.x-a.x)/h*c,z:a.z+(o.z-a.z)/h*c},u={x:a.x+(l.x-a.x)/d*c,z:a.z+(l.z-a.z)/d*c};for(let f=0;f<=8;f++){let y=f/8;e.push({x:(1-y)**2*p.x+2*(1-y)*y*a.x+y*y*u.x,z:(1-y)**2*p.z+2*(1-y)*y*a.z+y*y*u.z})}}e.push(e[0]);let t=[0];for(let s=1;s<e.length;s++)t.push(t[s-1]+Math.hypot(e[s].x-e[s-1].x,e[s].z-e[s-1].z));let n=t.at(-1);function i(s){s=(s%n+n)%n;let a=1;for(;a<t.length-1&&t[a]<s;)a++;let o=e[a-1],l=e[a],c=(s-t[a-1])/(t[a]-t[a-1]||1);return{x:o.x+(l.x-o.x)*c,z:o.z+(l.z-o.z)*c,yaw:Math.atan2(l.x-o.x,l.z-o.z)}}return{points:e,total:n,sample:i}}function ud({scene:r,town:e,architecture:t,group:n,block:i,label:s,lamp:a,tree:o}){for(let[b,M,v,C,R]of Gu){let G=n(b,M);t.apartment(G,{h:v,w:C,d:R,accent:b%2?"#697c85":"#526e7f"}),i(b,M,C,R,v+1)}let l=new He;l.name="city-landmark-animation",r.add(l);let c=dt(1125,535),h=new He;h.position.set(c.x,.25,c.z),l.add(h);let d=[],p=new $t(.045,.075,1,6),u=["#91d6f0","#a58bea","#c6abf7"];for(let b=-10;b<=10;b++){let M=new ot({color:"#d3edf2",emissive:u[(b+12)%3],emissiveIntensity:.15,transparent:!0,opacity:.8,roughness:.2}),v=new Ae(p,M);v.position.x=b*.34,v.userData.phase=b*.8,h.add(v),d.push(v)}let f=new Ae(new jt(.9,16,12),new ct({color:"#a7cad7",wireframe:!0,transparent:!0,opacity:.6}));f.position.set(0,1.6,0),h.add(f);let y=new Ae(new an(1.05,.035,6,40),new ct({color:"#aecce2"}));y.rotation.x=-Math.PI/2,y.position.y=.15,h.add(y);let m=hd(),_=new He;_.name="dongtan-loop-track",e.add(_);for(let b=0;b<m.total;b+=.65){let M=m.sample(b),v=new He;v.position.set(M.x,0,M.z),v.rotation.y=M.yaw,_.add(v),t.box(v,"#a5a797",0,.025,0,1.25,.04,.13)}for(let b=1;b<m.points.length;b++){let M=m.points[b-1],v=m.points[b],C=Math.hypot(v.x-M.x,v.z-M.z),R=new He;R.position.set((M.x+v.x)/2,0,(M.z+v.z)/2),R.rotation.y=Math.atan2(v.x-M.x,v.z-M.z),_.add(R);for(let G of[-.45,.45])t.box(R,"#89938d",G,.055,0,.055,.06,C+.025)}let g=n(1204,320);t.canopy(g,4,1.7,0,2.8),t.box(g,"#c1c8c2",0,.14,0,4,.28,1.7),s(g,"\uB3D9\uD0C4 \uC21C\uD658\uAE30\uCC28",0,2.5,1,8,"#637579");let x=new He;x.name="dongtan-loop-train",l.add(x);let A=[];for(let b=-1;b<=1;b++){let M=new He;M.position.x=b*2.6,x.add(M),A.push(M);let v=new Ae(new Ot(2.4,1.65,1.3),new ot({color:"#e9eeeb",roughness:.38,metalness:.18}));v.position.y=1.1,M.add(v);for(let C of[-.66,.66]){t.box(M,"#304f60",0,1.35,C,2.05,.76,.035);for(let R of[-.58,.58])t.box(M,"#a7b9b9",R,1.35,C,.06,.76,.055)}t.box(M,"#748b8e",0,2.03,0,1.4,.17,.8),t.box(M,"#758e9b",0,.4,0,2.3,.13,1.34);for(let C of[-.65,.65])for(let R of[-.6,.6]){let G=new Ae(new $t(.22,.22,.15,10),t.material("#35444a"));G.rotation.x=Math.PI/2,G.position.set(C,.25,R),M.add(G)}}let P=n(110,477);P.name="jebu-coastal-rocks";let T=new as(1,1);for(let[b,M,v,C]of[[0,0,5,1.3],[2,1,3.3,1.1],[-1.8,-1,2.4,.9],[3.5,3,1.1,.7]]){let R=new Ae(T,t.material("#a39b87"));R.position.set(b,v*.43,M),R.scale.set(C,v*.57,C*.8),R.rotation.set(.13*b,.8*b,.1*b),P.add(R)}s(n(100,505),"\uC81C\uBD80\uB3C4 \uD574\uC548 \uBC14\uC704",0,2,0,8,"#586e74");for(let[b,M]of[[1042,450],[1100,450],[1280,450],[1270,480],[1040,510]])o(b,M,1.05,!1,!0,!0),a(b+8,M);let S=!1;function O(b){S=!!b;for(let M=0;M<d.length;M++)d[M].material.color.set(S?u[M%3]:"#d3edf2"),d[M].material.emissiveIntensity=S?1.4:.15;f.material.color.set(S?"#d0aaff":"#a7cad7"),y.material.color.set(S?"#b7a2ff":"#aecce2")}function w(b,M){let v=M?0:b;for(let C=0;C<d.length;C++){let R=.55+(1-Math.abs(C-10)/12)*1.8+.35*Math.sin(v*1.7+C*.6);d[C].scale.y=R,d[C].position.y=R/2}A.forEach((C,R)=>{let G=m.sample(v*2.1-R*2.7+25);C.position.set(G.x,.12,G.z),C.rotation.y=G.yaw+Math.PI/2}),f.rotation.y=M?0:v*.06}return w(0,!0),{setNight:O,animate:w}}function dd(r,e){let t=cd(),n=Qu(e),i=new He;i.name="landscape",r.add(i);let s=new Ot(1,1,1),a=od(.12,6),o=new jt(1,16,12),l=new $t(1,1,1,16),c=ld(),h=[],d=new Map,p=[],u=[],f=[],y=[],m=[],_=[],g=[],x=ed(),A=[],P=[],T=[],S=771,O=()=>(S=S*1664525+1013904223>>>0,S/4294967296),w=E=>(d.has(E)||d.set(E,new ot({color:E,roughness:.84})),d.get(E));function b(E,z,q,ee,ge,Ne,Re,Be,Le){let $=new Ae(z,w(q));return $.position.set(ee,ge,Ne),$.scale.set(Re,Be,Le),E.add($),$}let M=(E,z,q,ee,ge,Ne,Re,Be)=>b(E,Ne>=.8&&Re>=.5&&Be>=.07&&Ne<30?a:s,z,q,ee,ge,Ne,Re,Be),v=(E,z,q,ee,ge,Ne,Re,Be)=>b(E,o,z,q,ee,ge,Ne,Re,Be);function C(E,z,q=i){let ee=new He,ge=dt(E,z);return ee.position.set(ge.x,0,ge.z),q.add(ee),ee}function R(E,z,q,ee,ge=8){let Ne=dt(E,z),Re={x:Ne.x,z:Ne.z,w:q/2,d:ee/2,h:ge};p.push(Re),ge>3&&u.push(Re)}function G(E,z,q,ee=0){let ge=dt(E,z);p.push({x:ge.x,z:ge.z,r:q,h:ee})}function Z(E,z,q,ee,ge,Ne=7,Re="#275b54"){if(Ne>=6||["\uC6A9\uC8FC\uC0AC","\uC735\uAC74\uB989","\uC9C0\uD558\uC5ED \uCD9C\uC785\uAD6C"].includes(z)){if(z==="\uC9C0\uD558\uC5ED \uCD9C\uC785\uAD6C")return;h.push({parent:E,text:z,x:q,y:ee,z:ge,region:ms.some(ln=>ln[0]===z)||["\uC81C\uBD80\uB3C4","\uAD81\uD3C9\uD56D","\uC804\uACE1\uD56D"].includes(z)});return}Ne>1.5&&(Ne*=.72);let Be=document.createElement("canvas");Be.width=768,Be.height=128;let Le=Be.getContext("2d");Le.fillStyle=Re,Le.beginPath(),Le.roundRect(0,0,768,128,42),Le.fill(),Le.strokeStyle="#ffffff66",Le.lineWidth=4,Le.beginPath(),Le.roundRect(10,10,748,108,34),Le.stroke(),Le.fillStyle="#fffdf2",Le.textAlign="center",Le.textBaseline="middle",Le.font='bold 58px "Malgun Gothic","Noto Sans CJK KR",sans-serif',Le.fillText(z,384,68,720);let $=new Jt(Be);$.colorSpace=je;let ht=new Ae(new Bt(Ne,Ne/6),new ct({map:$,transparent:!0,side:Ft}));return ht.position.set(q,ee,ge),E.add(ht),ht}function te(E,z,q=0){let ee=C(E,z);ee.rotation.y=q;for(let ge of[-1,1])M(ee,"#425d62",ge*.95,.4,0,.14,.8,.8),M(ee,"#425d62",ge*.95,.9,-.32,.12,1,.12);for(let ge=0;ge<4;ge++)M(ee,"#c68b57",0,.73,-.3+ge*.2,2.3,.12,.16);for(let ge=0;ge<3;ge++)M(ee,"#dfaa76",0,1+ge*.2,-.37,2.3,.14,.12);G(E,z,1.15)}function W(E,z){let q=C(E,z);b(q,l,"#486466",0,1.65,0,.07,3.3,.07),M(q,"#486466",.23,3.3,0,.6,.09,.09),v(q,"#ffe9ad",.48,3.17,0,.2,.23,.2),M(q,"#497576",.48,3.43,0,.55,.1,.5)}function J(E,z,q=1,ee=!1,ge=!0,Ne=!1){if(Pi(E,z,14)||Ha(E,z,12)||ds(E,z,5))return;A.push(dt(E,z)),P.push(dt(E,z));let Re=C(E,z);Re.scale.setScalar(q),b(Re,l,"#86654d",0,1.6,0,.17,3.2,.23);for(let Le=0;Le<5;Le++){let $=Le*2.4,ht=Le===4?0:.85;v(Re,Ne?["#bb734e","#c29a52","#aa5948"][Le%3]:ee?["#f6bad0","#ffdae5","#efadc7"][Le%3]:["#91bd7c","#6ba789","#b0ce87"][Le%3],Math.cos($)*ht,3+(Le===4?.9:O()*.4),Math.sin($)*ht,1.3,1.4,1.3)}let Be=T.length;return T.push({...dt(E,z),size:q}),Re.traverse(Le=>{Le.isMesh&&(Le.userData.sightTree=Be)}),ge&&G(E,z,.3*q),Re}function k(E,z,q="#f5bc89"){P.push(dt(E,z));let ee=C(E,z);for(let ge=0;ge<9;ge++){let Ne=ge*2.4,Re=.25+O()*.8;v(ee,"#73945d",Math.cos(Ne)*Re,.18,Math.sin(Ne)*Re,.35,.25,.3),v(ee,ge%3?q:"#fff5c5",Math.cos(Ne)*Re,.4,Math.sin(Ne)*Re,.14,.12,.13)}}function K(E){let z=C(E.x,E.y);z.rotation.y=E.rot?Math.PI/2:0;for(let q=-2;q<=2;q++)M(z,"#fff5dd",q*.7,.65,0,.13,1.3,.15);for(let q=-2;q<=2;q++)v(z,"#fff5dd",q*.7,1.3,0,.11,.12,.11);M(z,"#e9d8b4",0,.45,0,3.5,.12,.12),M(z,"#e9d8b4",0,1.05,0,3.5,.12,.12)}let me=Ju.map((E,z)=>({...n.find(q=>q.type==="bldg"&&q.stage===z),key:E.key,label:$u[z],index:z})).filter(E=>Number.isFinite(E.x)),N=n.filter(E=>["office","bldg","goal","gtx","tomb","house","tower","lake","fossils","memorial","fortress","temple","wetlands","vineyard","agcenter"].includes(E.type)),D=N.filter(E=>E.type!=="lake"&&E.x<1010).map(E=>{let z=E.y+(E.type==="shop"?-25:E.type==="arcade"?22:34),q=E.x,ee=x.reduce((ge,Ne)=>Math.hypot(ge.x-q,ge.y-z)<Math.hypot(Ne.x-q,Ne.y-z)?ge:Ne);return{x:q,y:z,end:ee}}),j=document.createElement("canvas");j.width=Ye.width*2,j.height=Ye.height*2;let H=j.getContext("2d");H.scale(2,2),Ku(H,Ye.width,Ye.height),rd(H),nd(H);let F=(E,z,q=Ye.width/2,ee=z)=>{H.beginPath(),H.moveTo(q,ee),H.lineTo(E,z)};H.lineCap="round",H.lineJoin="round";for(let E of D)H.strokeStyle="#c3b999",H.lineWidth=21,F(E.x,E.y,E.end.x,E.end.y),H.stroke(),H.strokeStyle="#eadfc0",H.lineWidth=16,F(E.x,E.y,E.end.x,E.end.y),H.stroke();H.strokeStyle="#c7cbb7",H.lineWidth=62,Sr(H),H.stroke(),H.strokeStyle="#f6ead2",H.lineWidth=55,Sr(H),H.stroke(),H.strokeStyle="#646e78",H.lineWidth=46,Sr(H),H.stroke(),H.strokeStyle="#717b82",H.lineWidth=38,Sr(H),H.stroke(),H.strokeStyle="#f5d479",H.lineWidth=2,H.setLineDash([16,14]),Sr(H),H.stroke(),H.setLineDash([]);let se=[[[210,560],[270,395]],[[540,385],[650,500],[740,570]],[[540,385],[500,700],[650,725],[740,570]],[[1240,400],[1235,519],[1160,494]]];for(let E of se)H.beginPath(),E.forEach((z,q)=>q?H.lineTo(...z):H.moveTo(...z)),H.strokeStyle="#f3e5c5",H.lineWidth=16,H.stroke(),H.strokeStyle="#c7bc98",H.lineWidth=1,H.stroke();Xu(H),H.fillStyle="#f7efd9";for(let E=334;E<=376;E+=6)H.fillRect(922,E,16,3);H.font='700 25px "Malgun Gothic",sans-serif',H.textAlign="center";for(let[E,z,q]of ms)H.fillStyle="#ffffffcc",H.beginPath(),H.roundRect(z-43,q-19,86,34,10),H.fill(),H.fillStyle="#3a6956",H.fillText(E,z,q+6);H.font="700 18px sans-serif",H.fillStyle="#357685";for(let[E,z,q]of[["\uC81C\uBD80\uB3C4",77,495],["\uAD81\uD3C9\uD56D",205,605],["\uC804\uACE1\uD56D",160,302],["\uD654\uC131\uD638",450,514]])H.fillText(E,z,q);Zu(H);let V=new Jt(j);V.colorSpace=je,V.anisotropy=4;let X=new Ae(new Bt(Ye.width*Ye.scale,Ye.height*Ye.scale),new ot({map:V,roughness:1}));X.rotation.x=-Math.PI/2,X.receiveShadow=!0,i.add(X);for(let E=545;E<590;E+=7){let z=C(205,E);M(z,"#d5b888",0,.09,0,4,.18,1.22)}function ne(E){let z=C(E.x,E.y),q=E.index;if(z.userData.entryKey=E.key,q===2){z.name="hwaseong-sports-complex",b(z,l,"#b78a70",0,.12,0,6.3,.24,4.6);for(let[$,ht,ln,_t]of[[4.8,.9,1.15,"#bfc9cc"],[4.8,.28,2.2,"#e6efec"]]){let En=new Ae(new an($,ht,8,48),w(_t));En.rotation.x=-Math.PI/2,En.scale.set(1.25,.87,1),En.position.y=ln,z.add(En)}M(z,"#4f985f",0,.28,0,7.5,.1,4.3);for(let $ of[-3.6,3.6])M(z,"#f6f4df",$,.35,0,.04,.04,4),M(z,"#eef3ea",$,1.05,0,.08,1.4,1.7);for(let $ of[-2,2])M(z,"#f6f4df",0,.35,$,7.2,.04,.04);M(z,"#f6f4df",0,.35,0,.04,.04,4);let Be=new Ae(new an(.75,.025,4,32),w("#f6f4df"));Be.rotation.x=-Math.PI/2,Be.position.y=.35,z.add(Be);for(let $ of[-5.6,5.6])for(let ht of[-3.5,3.5])b(z,l,"#718188",$,3.2,ht,.075,6.4,.075),M(z,"#fff5cb",$,6.35,ht,1.3,.5,.18);M(z,"#41636b",0,1.4,4.4,5.2,2.8,.6),Z(z,"\uD654\uC131\uC885\uD569\uACBD\uAE30\uD0C0\uC6B4",0,2.25,4.8,9,"#345e77"),R(E.x,E.y,13,10,6.6);let Le=dt(E.x,E.y);_.push({key:E.key,label:E.label,index:q,x:Le.x,z:Le.z+7,bx:Le.x,bz:Le.z,mapX:E.x,mapY:E.y,kind:"mission"});return}let{w:ee,d:ge,h:Ne}=t.civic(z,q);Z(z,E.label,0,Math.min(Ne-1,4.8),ge/2+.22,q===8||q===10?6.4:8.2,"#3e666c"),R(E.x,E.y,ee,ge,Ne);let Re=dt(E.x,E.y);_.push({key:E.key,label:E.label,index:q,x:Re.x,z:Re.z+ge/2+2.3,bx:Re.x,bz:Re.z,mapX:E.x,mapY:E.y,kind:"mission"}),W(E.x-ee/Ye.scale/2-7,E.y+20),k(E.x+ee/Ye.scale/2+9,E.y+20,q%2?"#d6acb2":"#d8c7a1")}me.forEach(ne);let ce={temple:"\uC815\uC870\uC758 \uD6A8\uC2EC\uACFC \uC0AC\uB3C4\uC138\uC790 \uCD94\uBAA8\uC758 \uC5ED\uC0AC\uB97C \uC9C0\uB2CC \uC6A9\uC8FC\uC0AC\uB97C \uD14C\uB9C8\uB85C \uD55C \uC804\uD1B5 \uAC74\uCD95\uC785\uB2C8\uB2E4. \uAE30\uC640 \uCC98\uB9C8\xB7\uB2E8\uCCAD\xB7\uCC3D\uD638\uB97C \uD45C\uD604\uD55C \uAC8C\uC784 \uBAA8\uD615\uC73C\uB85C, \uC2E4\uC81C \uAC74\uCD95\uC758 \uC815\uBC00 \uBCF5\uC6D0\uC740 \uC544\uB2D9\uB2C8\uB2E4.",fortress:"\uC11C\uC2E0\uBA74 \uAD6C\uBD09\uC0B0\uC758 \uD654\uC131 \uB2F9\uC131\uC744 \uD14C\uB9C8\uB85C \uD55C \uC0B0\uC131\uC785\uB2C8\uB2E4. \uD074\uB9AD\uD558\uBA74 \uB2F9\uD56D\uC131\uACFC\uC758 \uAD00\uACC4\uC640 \uC5ED\uC0AC \uC548\uB0B4\uB97C \uBCFC \uC218 \uC788\uC5B4\uC694. \uAC8C\uC784 \uBC30\uCE58\uB294 \uC2E4\uC81C \uC704\uCE58\xB7\uCD95\uCC99\uACFC \uB2E4\uB985\uB2C8\uB2E4.",fossils:"\uC1A1\uC0B0\uC758 \uACF5\uB8E1\uC54C \uD654\uC11D\uACFC \uC9C0\uC9C8 \uD0D0\uBC29\uC744 \uD14C\uB9C8\uB85C \uD55C \uC7A5\uC18C\uC608\uC694. \uB3C4\uC2DC \uC6B4\uC601\uC5D0\uC11C \uD0D0\uBC29\uB85C\uC640 \uD654\uC11D \uBCF4\uD638\uC2DC\uC124\uC744 \uAD00\uB9AC\uD560 \uC218 \uC788\uC5B4\uC694.",memorial:"\uB3C5\uB9BD\uC6B4\uB3D9\uC758 \uC5ED\uC0AC\uC640 \uD76C\uC0DD\uC790\uB97C \uAE30\uC5B5\uD558\uB294 \uC81C\uC554\uB9AC \uC21C\uAD6D \uC720\uC801\uC774\uC5D0\uC694. \uBCF4\uC874\xB7\uAD00\uB78C \uD658\uACBD\uACFC \uC5ED\uC0AC \uD574\uC124\uC744 \uC6B4\uC601\uD560 \uC218 \uC788\uC5B4\uC694.",goal:"\uB3D9\uCABD \uB3D9\uD0C4\uC5D0 \uC790\uB9AC\uD55C \uAFC8\uC758 \uC544\uD30C\uD2B8\uC608\uC694.",gtx:"\uB3D9\uD0C4\uC5ED\uC740 SRT\uC640 GTX-A\uB97C \uC774\uC6A9\uD558\uB294 \uC9C0\uD558\uC5ED\uC785\uB2C8\uB2E4. \uAC8C\uC784\uC5D0\uC11C\uB294 \uCD9C\uC785\uAD6C\uC640 \uD658\uC2B9\uAD11\uC7A5\uC73C\uB85C \uD45C\uD604\uD588\uC5B4\uC694.",tomb:"\uC735\uB989\uACFC \uAC74\uB989\uC758 \uBD09\uBD84, \uC804\uD1B5 \uAC74\uCD95, \uC232\uAE38\uC744 \uD14C\uB9C8\uB85C \uB9CC\uB4E0 \uC5ED\uC0AC \uC0B0\uCC45 \uACF5\uAC04\uC774\uC5D0\uC694.",tower:"\uC11C\uCABD \uC804\uACE1\uD56D\xB7\uAD81\uD3C9\uD56D\uC744 \uD14C\uB9C8\uB85C \uB9CC\uB4E0 \uD574\uC548 \uC804\uB9DD\uB300\uC608\uC694."},ae=0;for(let E of n){let z=C(E.x,E.y),q=dt(E.x,E.y);if(ps[E.type])Hu(E,z,{architecture:t,box:M,orb:v,block:R,label:Z}),g.push({key:E.type+"-place",label:ps[E.type].name,kind:"landmark",x:q.x,z:q.z+8,mapX:E.x,mapY:E.y,description:ps[E.type].description});else if(E.type==="office")z.name=E.id,z.userData.entryKey=E.id,t.building(z,{w:7.6,d:5.6,h:E.id==="ai-center"?6.8:5,style:"glass"}),t.canopy(z,4.2,2,3.4,2.8),t.storefront(z,3.5,2.88),R(E.x,E.y,7.6,5.6,7),Z(z,E.name,0,7.8,0,8),_.push({key:E.id,label:E.name,kind:"office",x:q.x,z:q.z+4.5,bx:q.x,bz:q.z,mapX:E.x,mapY:E.y});else if(E.type==="fortress"){z.name="dangseong-fortress",v(z,"#78926c",0,0,0,5,.7,3.5);for(let ee=0;ee<24;ee++){if(ee===5||ee===6)continue;let ge=ee*Math.PI/12,Ne=Math.cos(ge)*4.6,Re=Math.sin(ge)*3,Be=M(z,ee%2?"#a19b88":"#8c8d80",Ne,.75,Re,1.1,.8,.55);Be.rotation.y=-ge+Math.PI/2}Z(z,"\uD654\uC131 \uB2F9\uC131(\uB2F9\uD56D\uC131)",0,2.8,3.7,11,"#666e55"),R(E.x,E.y,10,7,2)}else if(E.type==="fossils"){z.name="fossil-visitor-centre",M(z,"#d0b28e",0,.1,0,10,.2,7),M(z,"#dcd5c2",0,1.4,-1.5,7,2.8,3),M(z,"#80917c",0,2.9,-1.5,7.5,.3,3.6);for(let[ee,ge]of[[-2,1.4],[0,1.9],[2,1.4]])v(z,"#ccb999",ee,.7,ge,.6,.85,.5);for(let ee=0;ee<8;ee++)M(z,"#b59b79",-4+ee*1.1,.22,3.4,1,.15,1.1);Z(z,"\uACF5\uB8E1\uC54C\uD654\uC11D\uC0B0\uC9C0",0,2.4,2.8,10,"#756243"),R(E.x,E.y,10,7,3.5)}else if(E.type==="memorial"){z.name="jeamri-memorial",M(z,"#d2d5c9",0,.1,0,9,.2,7),M(z,"#7e8b8a",0,2,0,1.1,4,.8),M(z,"#b5bcb4",0,4.1,0,1.6,.2,1.1);for(let ee of[-3,3])v(z,"#71906b",ee,.6,0,1,.65,1),M(z,"#bba98a",ee,.4,2,1.5,.2,.65);Z(z,"\uC81C\uC554\uB9AC \uC21C\uAD6D \uC720\uC801",0,2.8,3.6,10,"#55695e"),R(E.x,E.y,9,7,4.5)}else if(E.type==="goal"){z.name="dongtan-apartment-courtyard";for(let[ee,ge,Ne]of[[-4.5,24,"#6d818a"],[4.5,29,"#4d7185"]])t.apartment(z,{x:ee,h:ge,w:5.2,d:6,accent:Ne}),R(E.x+ee/Ye.scale,E.y,5.2,6,ge+1);t.box(z,"#ccc9ba",0,.07,0,2.8,.14,12),t.canopy(z,2.6,1.7,5,2.7),Z(z,"\uB3D9\uD0C4 \uC2E0\uB3C4\uC2DC \uC544\uD30C\uD2B8",0,3.2,5.9,8,"#4b6570")}else if(E.type==="gtx"){z.name="dongtan-station-entrance",t.box(z,"#c4cbd0",0,.1,0,16,.2,10),t.building(z,{w:10.5,d:6.5,h:3,style:"glass"}),t.storefront(z,6,3.3),t.canopy(z,13,8,0,3.5);for(let ee of[-4.8,4.8])t.box(z,"#78929a",ee,1.6,3.7,.17,3.2,.17);Z(z,"\uB3D9\uD0C4\uC5ED \xB7 SRT / GTX-A",0,3.15,4.1,11,"#365d81"),Z(z,"\uC9C0\uD558\uC5ED \uCD9C\uC785\uAD6C",0,1.9,3.5,5,"#456e7d"),R(E.x,E.y,10.5,6.5,4)}else if(E.type==="temple"){z.name="yongjusa-temple";let ee=t.temple(z);R(E.x,E.y,ee.w,ee.d,ee.h),Z(z,"\uC6A9\uC8FC\uC0AC",0,3.7,3.4,3.2,"#465d50")}else if(E.type==="tomb"){v(z,"#7baf62",0,.5,-2,5,2.8,4),v(z,"#8bb76e",5,.4,-4,3.8,2.2,3.2);for(let ee of[-1,1])M(z,"#a45342",ee*3.4,2.3,4,.3,4.6,.3),M(z,"#874539",ee*3.4,.2,4,.65,.4,.65);M(z,"#a7503f",0,4.3,4,7.5,.35,.4),M(z,"#555b62",0,4.6,4,8,.35,1.3),Z(z,"\uC735\uAC74\uB989",0,3.7,4.25,3.5,"#854a3c");for(let ee of[-1.5,1.5])M(z,"#995842",ee,1,0,.18,2,.18);t.tiledRoof(z,5.8,3.4,2.1,.9),R(E.x,E.y-12,11,8,3);for(let ee of[-1,1])b(z,l,"#d7d3bd",ee*2.7,.6,2,.4,1.2,.4)}else if(E.type==="tower"){for(let ee of[-1,1])for(let ge of[-1.3,1.3])M(z,"#9f805c",ee*1.3,3,ge,.18,6,.18);M(z,"#d8bb87",0,5.7,0,3.4,.35,3.4),b(z,c,"#567b79",0,7,0,3,2,3);for(let ee of[-1.6,1.6])M(z,"#b29467",0,6.25,ee,3.2,.12,.12);R(E.x,E.y,3.5,3.5,8)}else if(E.type==="lake"){let ee=Math.max(25,Math.min(90,Number(E.r)||52))*Ye.scale;b(z,l,"#d0d5b4",0,.04,0,ee+.55,.14,ee*.8+.55);let ge=new Tn(ee,64);ge.rotateX(-Math.PI/2),ge.scale(1,1,.8);let Ne=new Ae(ge,new ot({color:"#69bdc8",roughness:.25,metalness:.2}));Ne.position.set(q.x,.15,q.z),r.add(Ne),f.push({mesh:Ne,base:new Float32Array(ge.attributes.position.array)}),p.push({x:q.x,z:q.z,rx:ee,rz:ee*.8,kind:"lake"});for(let Re=0;Re<(E.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?0:8);Re++){let Be=Re*2.4;v(z,"#aaa98b",Math.cos(Be)*(ee+.6),.25,Math.sin(Be)*(ee*.8+.6),.4,.4,.45)}for(let Re=0;Re<(E.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?0:7);Re++){let Be=Re*2.4;b(z,l,"#82ae75",Math.cos(Be)*ee*.65,.22,Math.sin(Be)*ee*.5,.35,.025,.29),v(z,"#f1b4c5",Math.cos(Be)*ee*.65,.3,Math.sin(Be)*ee*.5,.12,.09,.12)}if(E.name!=="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"&&te(E.x-(ee+3)/Ye.scale,E.y,-Math.PI/2),Z(z,E.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?"\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0 \xB7 \uB8E8\uB098\uC1FC":E.name||"\uD654\uC131\uC758 \uD638\uC218",0,2,ee*.8+.7,9,"#2e7485"),E.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"){let Re=new yr;Re.absellipse(0,0,ee+2.1,ee*.8+2.1,0,Math.PI*2,!1,0);let Be=new Ei;Be.absellipse(0,0,ee+.65,ee*.8+.65,0,Math.PI*2,!0,0),Re.holes.push(Be);let Le=new Ae(new os(Re,96),w("#c6b79c"));Le.rotation.x=-Math.PI/2,Le.position.y=.18,z.add(Le);for(let $=0;$<36;$++){let ht=$*Math.PI/18;t.box(z,"#e0d3b9",Math.cos(ht)*(ee+1.35),.2,Math.sin(ht)*(ee*.8+1.35),.1,.025,.75).rotation.y=-ht}for(let[$,ht]of[[1094,492],[1155,492],[1094,578],[1155,578]])W($,ht)}g.push({key:"lake-"+g.length,label:E.name||"\uD638\uC218",kind:"landmark",x:q.x,z:q.z+ee+1.6,mapX:E.x,mapY:E.y,description:E.name==="\uB3D9\uD0C4\uD638\uC218\uACF5\uC6D0"?"\uD638\uC218\uC640 \uC218\uBCC0 \uC0B0\uCC45\uB85C, \uBD84\uC218\uB97C \uD14C\uB9C8\uB85C \uD45C\uD604\uD55C \uB3D9\uD0C4\uC758 \uACF5\uC6D0\uC774\uC5D0\uC694.":"\uD654\uC131 \uC11C\uBD80\uC758 \uB113\uC740 \uD638\uC218\uC640 \uC2B5\uC9C0 \uACBD\uAD00\uC744 \uD14C\uB9C8\uB85C \uD45C\uD604\uD588\uC5B4\uC694."})}else if(E.type==="tree")J(E.x,E.y,Math.max(.6,Math.min(1.6,E.s||1)),E.y>450&&E.y<700&&E.x<480);else if(E.type==="bench")te(E.x,E.y);else if(E.type==="lamp")W(E.x,E.y);else if(E.type==="flower")k(E.x,E.y,/^#[0-9a-f]{6}$/i.test(E.col)?E.col:"#f3b1be");else if(E.type==="fence")K(E);else if(E.type==="bridge"){for(let ee=0;ee<15;ee++)M(z,"#bf9a68",-3+ee*.43,.3,0,.4,.5,2.7);for(let ee of[-1.35,1.35]){M(z,"#9c7a52",0,1.1,ee,6.5,.12,.12);for(let ge=0;ge<6;ge++)M(z,"#9c7a52",-3+ge*1.2,.8,ee,.12,1.5,.12)}}else if(E.type==="boat2"){let ee=new He;ee.position.copy(z.position),r.add(ee),b(ee,c,"#c88458",0,.27,0,1.3,.7,2.3),M(ee,"#f5e8cf",0,.7,0,1.3,.4,2.5),b(ee,l,"#947c59",0,1.8,0,.045,2.8,.045);let ge=new Ae(new Bt(1.3,1.8),new ot({color:"#fff4d0",side:Ft}));ge.position.set(.6,2,0),ee.add(ge),y.push(ee)}else if(E.type==="car"){M(z,"#e4b854",0,.65,0,1.7,.7,3),M(z,"#9fc7c9",0,1.2,-.1,1.4,.65,1.5);for(let ee of[-.85,.85])for(let ge of[-.95,.95])v(z,"#425263",ee,.35,ge,.22,.3,.3);G(E.x,E.y,1.6)}else if(E.type==="signpost")M(z,"#927957",0,1,0,.12,2,.12),Z(z,String(E.label||"\uC0B0\uCC45\uAE38").slice(0,24),0,1.9,.1,3.4,"#547b68");else if(E.type==="house")M(z,"#efe0c1",0,2,0,5,4,4),b(z,c,"#d8977e",0,5,0,4.1,2.5,3.4),M(z,"#6c9ca5",-1.2,2,2.05,1,1.3,.1),M(z,"#92765b",.8,1.1,2.05,1,2.2,.1),R(E.x,E.y,5.5,4.5,6);else if(E.type==="worker"&&E.kind==="farm")for(let ee=0;ee<5;ee++){M(z,"#947351",0,.06,-2+ee*.8,4,.12,.45);for(let ge=0;ge<6;ge++)v(z,"#90b867",-1.7+ge*.65,.27,-2+ee*.8,.23,.22,.23)}if(["goal","gtx","tomb","tower","fossils","memorial","fortress","temple"].includes(E.type)){let ee={temple:"\uC6A9\uC8FC\uC0AC",fortress:"\uD654\uC131 \uB2F9\uC131(\uB2F9\uD56D\uC131)",fossils:"\uACE0\uC815\uB9AC \uACF5\uB8E1\uC54C\uD654\uC11D\uC0B0\uC9C0",memorial:"\uC81C\uC554\uB9AC 3\xB71\uC6B4\uB3D9 \uC21C\uAD6D \uC720\uC801",goal:"\uB3D9\uD0C4 \uC2E0\uB3C4\uC2DC \uC544\uD30C\uD2B8",gtx:"\uB3D9\uD0C4\uC5ED \xB7 SRT / GTX-A",tomb:"\uC735\uAC74\uB989",tower:E.name||"\uD574\uC548 \uC804\uB9DD\uB300 "+(E.type==="tower"?++ae:"")};z.userData.entryKey=E.type+"-"+g.length,g.push({key:E.type+"-"+g.length,label:ee[E.type],kind:"landmark",x:q.x,z:q.z+(E.type==="tower"?3.5:6.5),mapX:E.x,mapY:E.y,description:ce[E.type]})}}let L=id({town:i,group:C,box:M,label:Z,landmarks:g});function le(E,z,q=0){return!!(ds(E,z,8)||Ha(E,z,22)||!Wn(E,z)||Ii(E,z)<42||Pi(E,z,20+q)||N.some(ee=>Math.hypot(E-ee.x,z-ee.y)<(ee.type==="lake"?(ee.r||52)+25:60)+q)||x.some(ee=>Math.hypot(E-ee.x,z-ee.y)<40+q))}for(let E=0;E<175;E++){let z=230+O()*1060,q=140+O()*650;le(z,q)||J(z,q,.7+O()*.65,E%9===0)}for(let E=0;E<180;E++){let z=230+O()*1060,q=140+O()*650;le(z,q,-12)||k(z,q,["#efb7c9","#faf2b6","#bbd2ef"][E%3])}for(let E=10;E<x.length;E+=25){let z=x[E];Wn(z.x,z.y+32)&&W(z.x,z.y+32)}for(let[E,z,q]of ms){let ee=C(z,q);Z(ee,E,0,2.8,0,10,"#356c5e")}for(let[E,z,q]of[["\uC81C\uBD80\uB3C4",77,485],["\uAD81\uD3C9\uD56D",205,615],["\uC804\uACE1\uD56D",150,300]]){let ee=C(z,q);Z(ee,E,0,3,0,8,"#3c7f91")}let Q=ud({scene:r,town:i,architecture:t,group:C,block:R,label:Z,lamp:W,tree:J}),ie=sd({scene:r,town:i,groundCanvas:j,tree:J,flowers:k,obstacles:p,doors:_,landmarks:g}),ue=dt(1e3,390);i.updateMatrixWorld(!0);let ye=h.map(E=>{let z=E.parent.localToWorld(new I(E.x,E.y,E.z)),q=new Pt().setFromObject(E.parent);return{text:E.text,region:E.region,x:z.x,z:z.z,y:Math.max(z.y,q.isEmpty()?z.y:q.max.y+.65)}}),_e=dt(895,285);u.push({x:_e.x,z:_e.z+4,w:4.1,d:.7,minY:4.05,h:4.95});for(let E of[-1,1])u.push({x:_e.x+E*3.4,z:_e.z+4,w:.25,d:.25,minY:0,h:4.8});i.traverse(E=>{if(!E.isMesh)return;let z=E;for(;z&&!z.userData.entryKey;)z=z.parent;z&&(E.userData.entryKey=z.userData.entryKey)});let Te=ad(T);i.updateMatrixWorld(!0);let Ie=new Map;i.traverse(E=>{if(!E.isMesh||E.material.map||E.parent?.name==="osan-water-flow")return;let z=E.geometry.uuid+E.material.uuid+(E.userData.sightTree!==void 0?":tree":"");Ie.has(z)||Ie.set(z,[]),Ie.get(z).push(E)});for(let E of Ie.values()){let z=new fr(E[0].geometry,E[0].material,E.length);z.userData.entryKeys=E.map(q=>q.userData.entryKey||null),E.forEach((q,ee)=>{z.setMatrixAt(ee,q.matrixWorld),q.removeFromParent()}),E[0].userData.sightTree!==void 0&&Te.bind(z,E),z.castShadow=!0,z.receiveShadow=!0,r.add(z)}function be(E,z){let q=wn(E,z);return q.x<12||q.x>Ye.width-12||q.y<12||q.y>Ye.height-12||!Wn(q.x,q.y)||Wl(q.x,q.y)?!1:!p.some(ee=>fs(E,z,ee))}function we(E){if(be(E.x,E.z))return E;for(let z=1;z<=14;z+=.75)for(let q=0;q<Math.PI*2;q+=Math.PI/12){let ee={x:E.x+Math.cos(q)*z,z:E.z+Math.sin(q)*z};if(be(ee.x,ee.z))return ee}return ue}for(let E of[..._,...g]){let z=we(E);E.x=z.x,E.z=z.z}function ze(E,z){if(L.animate(E,z),Q.animate(E,z),!z){for(let q of f){let ee=q.mesh.geometry.attributes.position;for(let ge=0;ge<ee.count;ge++){let Ne=q.base[ge*3],Re=q.base[ge*3+2];ee.array[ge*3+1]=q.base[ge*3+1]+Math.sin(Ne*.6+Re*.25+E*1.25)*(q.ocean?.035:.018)}ee.needsUpdate=!0}y.forEach((q,ee)=>{q.position.y=.15+Math.sin(E*1.2+ee)*.07,q.rotation.z=Math.sin(E+ee)*.035}),m.forEach((q,ee)=>{q.position.x+=Math.sin(E*.02+ee)*8e-4})}}function xt(E,z){let q=wn(E,z);return Mr(q.x,q.y,br)?"\uC81C\uBD80\uB3C4 \xB7 \uC11C\uD574 \uBC14\uB2F7\uAE38":q.x<270?q.y>480?"\uAD81\uD3C9\uD56D \xB7 \uC11C\uD574\uC548":"\uC804\uACE1\uD56D \xB7 \uC11C\uD574\uC548":ms.reduce((ge,Ne)=>Math.hypot(ge[1]-q.x,ge[2]-q.y)<Math.hypot(Ne[1]-q.x,Ne[2]-q.y)?ge:Ne)[0]+" \xB7 \uD654\uC131 \uD0D0\uD5D8\uAE38"}return{naturalContext:ie,sceneLabels:ye,setNight:E=>{t.setNight(E),Q.setNight(E)},dock:dt(Hl.x,Hl.y),bounds:{minX:-119,maxX:119,minZ:-88,maxZ:88},isWater:(E,z)=>{let q=wn(E,z);return q.x<280&&!Wn(q.x,q.y)||Wl(q.x,q.y)},visibility:Te,layout:n,treasurePlants:P,tacticalTrees:A,doors:_,landmarks:g,obstacles:p,cameraBlocks:u,start:we(ue),allowed:be,safeSpawn:we,animate:ze,region:xt,groundCanvas:j}}function Xl(r,e){if(e===Eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===us||e===Oa){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===us)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Va=class extends Vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $l(t)}),this.register(function(t){return new oc(t)}),this.register(function(t){return new lc(t)}),this.register(function(t){return new cc(t)}),this.register(function(t){return new ec(t)}),this.register(function(t){return new tc(t)}),this.register(function(t){return new nc(t)}),this.register(function(t){return new ic(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new rc(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new ac(t)}),this.register(function(t){return new sc(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new hc(t)}),this.register(function(t){return new uc(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=si.extractUrlBase(e);a=si.resolveURL(c,this.path)}else a=si.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ls(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===yd){try{a[Ze.KHR_BINARY_GLTF]=new dc(e)}catch(d){i&&i(d);return}s=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _c(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],p=s.extensionsRequired||[];switch(d){case Ze.KHR_MATERIALS_UNLIT:a[d]=new Zl;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[d]=new pc(s,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[d]=new fc;break;case Ze.KHR_MESH_QUANTIZATION:a[d]=new mc;break;default:p.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function pm(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Kl=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],wt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Li(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ia(h),c.distance=d;break;case"spot":c=new Pa(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Zl=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,n){let i=[];e.color=new Pe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],wt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,je))}return Promise.all(i)}},Jl=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},$l=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(o,o)}return Promise.all(s)}},Ql=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},ec=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],wt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,je)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},tc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},nc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(o[0],o[1],o[2],wt),Promise.all(s)}},ic=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},rc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(o[0],o[1],o[2],wt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,je)),Promise.all(s)}},sc=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},ac=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},oc=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},lc=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cc=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hc=class{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,p=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,p,i.mode,i.filter).then(function(u){return u.buffer}):a.ready.then(function(){let u=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(u),h,d,p,i.mode,i.filter),u})})}else return null}},uc=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==on.TRIANGLES&&c.mode!==on.TRIANGLE_STRIP&&c.mode!==on.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],p=c[0].count,u=[];for(let f of d){let y=new De,m=new I,_=new Kt,g=new I(1,1,1),x=new fr(f.geometry,f.material,p);for(let A=0;A<p;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,A),l.SCALE&&g.fromBufferAttribute(l.SCALE,A),x.setMatrixAt(A,y.compose(m,_,g));for(let A in l)if(A==="_COLOR_0"){let P=l[A];x.instanceColor=new kn(P.array,P.itemSize,P.normalized)}else A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&f.geometry.setAttribute(A,l[A]);yt.prototype.copy.call(x,f),this.parser.assignFinalMaterial(x),u.push(x)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},yd="glTF",gs=12,pd={JSON:1313821514,BIN:5130562},dc=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,gs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-gs,s=new DataView(e,gs),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===pd.JSON){let c=new Uint8Array(e,gs+a,o);this.content=n.decode(c)}else if(l===pd.BIN){let c=gs+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=yc[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=yc[h]||h.toLowerCase();if(a[h]!==void 0){let p=n.accessors[e.attributes[h]],u=Tr[p.componentType];c[d]=u.name,l[d]=p.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,p){i.decodeDracoFile(h,function(u){for(let f in u.attributes){let y=u.attributes[f],m=l[f];m!==void 0&&(y.normalized=m)}d(u)},o,c,wt,p)})})}},fc=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},mc=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},Wa=class extends ri{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,p=d*d,u=p*d,f=e*c,y=f-c,m=-2*u+3*p,_=u-p,g=1-m,x=_-p+d;for(let A=0;A!==o;A++){let P=a[y+A+o],T=a[y+A+l]*h,S=a[f+A+o],O=a[f+A]*h;s[A]=g*P+x*T+m*S+_*O}return s}},fm=new Kt,gc=class extends Wa{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return fm.fromArray(s).normalize().toArray(s),s}},on={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fd={9728:Ct,9729:Ut,9984:ta,9985:Dl,9986:zr,9987:Bn},md={33071:mn,33648:Wr,10497:Si},jl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mm={CUBICSPLINE:void 0,LINEAR:Ti,STEP:ar},ql={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gm(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sn})),r.DefaultMaterial}function Ui(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ym(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let p=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;a.push(p)}if(i){let p=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(p)}if(s){let p=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(p)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],p=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=p),r.morphTargetsRelative=!0,r})}function xm(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _m(r){let e,t=r.extensions&&r.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yl(t.attributes):e=r.indices+":"+Yl(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Yl(r.targets[n]);return e}function Yl(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function xc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vm(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Mm=new De,_c=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&s<98?this.textureLoader=new La(this.options.manager):this.textureLoader=new Na(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ls(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ui(s,o,i),oi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(si.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=jl[i.type],o=Tr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Tt(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=jl[i.type],c=Tr[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,p=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,y,m;if(u&&u!==d){let _=Math.floor(p/u),g="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,x=t.cache.get(g);x||(y=new c(o,_*u,i.count*u/h),x=new Kr(y,u/h),t.cache.add(g,x)),m=new Zr(x,l,p%u/h,f)}else o===null?y=new c(i.count*l):y=new c(o,p,i.count*l),m=new Tt(y,l,f);if(i.sparse!==void 0){let _=jl.SCALAR,g=Tr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,A=i.sparse.values.byteOffset||0,P=new g(a[1],x,i.sparse.count*_),T=new c(a[2],A,i.sparse.count*l);o!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized));for(let S=0,O=P.length;S<O;S++){let w=P[S];if(m.setX(w,T[S*l]),l>=2&&m.setY(w,T[S*l+1]),l>=3&&m.setZ(w,T[S*l+2]),l>=4&&m.setW(w,T[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let p=(s.samplers||{})[a.sampler]||{};return h.magFilter=fd[p.magFilter]||Ut,h.minFilter=fd[p.minFilter]||Bn,h.wrapS=md[p.wrapS]||Si,h.wrapT=md[p.wrapT]||Si,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(d){return new Promise(function(p,u){let f=p;t.isImageBitmapLoader===!0&&(f=function(y){let m=new Lt(y);m.needsUpdate=!0,p(m)}),t.load(si.resolveURL(d,s.path),f,void 0,u)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),d.userData.mimeType=a.mimeType||vm(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new es,Zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Qr,Zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ot}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){let d=i[Ze.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let p=d.baseColorFactor;o.color.setRGB(p[0],p[1],p[2],wt),o.opacity=p[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,je)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Ft);let h=s.alphaMode||ql.OPAQUE;if(h===ql.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ql.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==ct&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new fe(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==ct&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==ct){let d=s.emissiveFactor;o.emissive=new Pe().setRGB(d[0],d[1],d[2],wt)}return s.emissiveTexture!==void 0&&a!==ct&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,je)),Promise.all(c).then(function(){let d=new a(o);return s.name&&(d.name=s.name),oi(d,s),t.associations.set(d,{materials:e}),s.extensions&&Ui(i,d,s),d})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return gd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=_m(c),d=i[h];if(d)a.push(d.promise);else{let p;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?p=s(c):p=gd(new tt,c,t),i[h]={primitive:c,promise:p},a.push(p)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?gm(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let u=0,f=h.length;u<f;u++){let y=h[u],m=a[u],_,g=c[u];if(m.mode===on.TRIANGLES||m.mode===on.TRIANGLE_STRIP||m.mode===on.TRIANGLE_FAN||m.mode===void 0)_=s.isSkinnedMesh===!0?new ya(y,g):new Ae(y,g),_.isSkinnedMesh===!0&&_.normalizeSkinWeights(),m.mode===on.TRIANGLE_STRIP?_.geometry=Xl(_.geometry,Oa):m.mode===on.TRIANGLE_FAN&&(_.geometry=Xl(_.geometry,us));else if(m.mode===on.LINES)_=new _a(y,g);else if(m.mode===on.LINE_STRIP)_=new mr(y,g);else if(m.mode===on.LINE_LOOP)_=new va(y,g);else if(m.mode===on.POINTS)_=new Ma(y,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&xm(_,s),_.name=t.createUniqueName(s.name||"mesh_"+e),oi(_,s),m.extensions&&Ui(i,_,m),t.assignFinalMaterial(_),d.push(_)}for(let u=0,f=d.length;u<f;u++)t.associations.set(d[u],{meshes:e,primitives:u});if(d.length===1)return s.extensions&&Ui(i,d[0],s),d[0];let p=new He;s.extensions&&Ui(i,p,s),t.associations.set(p,{meshes:e});for(let u=0,f=d.length;u<f;u++)p.add(d[u]);return p})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mt(_r.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ur(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let p=new De;s!==null&&p.fromArray(s.array,c*16),l.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xa(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,p=i.channels.length;d<p;d++){let u=i.channels[d],f=i.samplers[u.sampler],y=u.target,m=y.node,_=i.parameters!==void 0?i.parameters[f.input]:f.input,g=i.parameters!==void 0?i.parameters[f.output]:f.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",g)),c.push(f),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let p=d[0],u=d[1],f=d[2],y=d[3],m=d[4],_=[];for(let g=0,x=p.length;g<x;g++){let A=p[g],P=u[g],T=f[g],S=y[g],O=m[g];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let w=n._createAnimationTracks(A,P,T,S,O);if(w)for(let b=0;b<w.length;b++)_.push(w[b])}return new Ca(s,void 0,_)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],p=c[2];p!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(p,Mm)});for(let u=0,f=d.length;u<f;u++)h.add(d[u]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Jr:c.length>1?h=new He:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let d=0,p=c.length;d<p;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=a),oi(h,s),s.extensions&&Ui(n,h,s),s.matrix!==void 0){let d=new De;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new He;n.name&&(s.name=i.createUniqueName(n.name)),oi(s,n),n.extensions&&Ui(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);let c=h=>{let d=new Map;for(let[p,u]of i.associations)(p instanceof Zt||p instanceof Lt)&&d.set(p,u);return h.traverse(p=>{let u=i.associations.get(p);u!=null&&d.set(p,u)}),d};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];ai[s.path]===ai.weights?e.traverse(function(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}):l.push(o);let c;switch(ai[s.path]){case ai.weights:c=Gn;break;case ai.rotation:c=bn;break;case ai.position:case ai.scale:c=Hn;break;default:n.itemSize===1?c=Gn:c=Hn;break}let h=i.interpolation!==void 0?mm[i.interpolation]:Ti,d=this._getArrayFromAccessor(n);for(let p=0,u=l.length;p<u;p++){let f=new c(l[p]+"."+ai[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xc(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof bn?gc:Wa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bm(r,e,t){let n=e.attributes,i=new Pt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=xc(Tr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){let d=s[c];if(d.POSITION!==void 0){let p=t.json.accessors[d.POSITION],u=p.min,f=p.max;if(u!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(f[2]))),p.normalized){let y=xc(Tr[p.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Xt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function gd(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=yc[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return rt.workingColorSpace!==wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),oi(r,e),bm(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ym(r,e.targets,t):r})}var ys=new Map,Mc=[],M0=new Tn(.42,24),b0=new ct({color:"#41644d",transparent:!0,opacity:.14,depthWrite:!1}),vc=0;function Sm(r){return new Promise((e,t)=>{Mc.push({task:r,resolve:e,reject:t}),xd()})}function xd(){for(;vc<4&&Mc.length;){let r=Mc.shift();vc++,Promise.resolve().then(r.task).then(r.resolve,r.reject).finally(()=>{vc--,xd()})}}function Tm(r){if(!ys.has(r)){let e=r==="koriyo"?"./assets/koriyo-sculpt/koriyo.glb":"./assets/sculpt/"+r+".glb",t=Sm(async()=>{let n=await fetch(new URL(e+"?v=24",document.baseURI),{signal:AbortSignal.timeout(25e3)});if(!n.ok)throw Error("Model download failed: "+r);let i=await n.arrayBuffer();return await new Promise((s,a)=>new Va().parse(i,"",o=>s(o.scene),a))});ys.set(r,t),t.catch(()=>{ys.get(r)===t&&ys.delete(r)})}return ys.get(r)}function wm(r){let e={};r.traverse(n=>{let i=n.name.toLowerCase().replace(/[^a-z]/g,"");["body","head","lefthip","righthip","leftshoulder","rightshoulder"].includes(i)&&(e[i]=n),n.castShadow=!1});let t=new Map(Object.values(e).map(n=>[n,{position:n.position.clone(),rotation:n.rotation.clone()}]));return{nodes:e,animate(n,i,s,a=!1,o=!1){for(let[h,d]of t)h.position.copy(d.position),h.rotation.copy(d.rotation);let l=e.body,c=e.head;l&&(l.position.y+=i?Math.abs(Math.sin(s))*.025:Math.sin(n*2)*.008,l.rotation.z+=i?Math.sin(s)*.018:0),c&&(c.rotation.z+=Math.sin(n*1.4)*.018);for(let[h,d]of["left","right"].entries()){let p=e[d+"hip"],u=e[d+"shoulder"],f=i?Math.sin(s+h*Math.PI):0;p&&(p.rotation.x+=f*.32),u&&(u.rotation.x-=f*.35,o&&(u.rotation.x-=.65*Math.max(0,Math.sin(n*13))),h===1&&a&&(u.rotation.z+=2+Math.sin(n*10)*.16,u.rotation.x-=.25))}}}}async function _d(r,e){try{let t=await Tm(r),n=t.clone(!0),i=wm(n);return e.body.clear(),e.body.position.y=0,e.body.rotation.z=0,e.body.add(n),e.animate=(s,a,o,l,c)=>i.animate(s,a,o,l,c),e.source="Blender sculpt",e.rig=i,!0}catch(t){return typeof window<"u"&&console.warn("Using lightweight character:",r,t.message),!1}}function vd(r,e,t,n=96,i=28){let s=new ii(r.map(([p,u])=>new I(p,u,0)),!0,"centripetal"),a=[],o=[];function l(p,u,f){a.push(p,u,f)}l(e[0],e[1],t);for(let p=1;p<i;p++){let u=p/i*Math.PI,f=Math.sin(u),y=t*Math.cos(u);for(let m=0;m<n;m++){let _=s.getPointAt(m/n);l(e[0]+(_.x-e[0])*f,e[1]+(_.y-e[1])*f,y)}}let c=a.length/3;l(e[0],e[1],-t);for(let p=0;p<n;p++)o.push(0,1+(p+1)%n,1+p);for(let p=0;p<i-2;p++)for(let u=0;u<n;u++){let f=1+p*n+u,y=1+p*n+(u+1)%n,m=f+n,_=y+n;o.push(f,y,m,y,_,m)}let h=1+(i-2)*n;for(let p=0;p<n;p++)o.push(c,h+p,h+(p+1)%n);let d=new tt;return d.setAttribute("position",new Ce(a,3)),d.setIndex(o),d.computeVertexNormals(),d}function Md(r,e){r.computeBoundingBox();let t=r.boundingBox,n=t.getSize(new I),i=r.attributes.position,s=[];for(let d=0;d<i.count;d++)s.push((i.getX(d)-t.min.x)/n.x,(i.getY(d)-t.min.y)/n.y);r.setAttribute("uv",new Ce(s,2));let a=256,o=new Uint8Array(a*a*4),l=[255,210,77],c=[255,165,59];for(let d=0;d<a;d++)for(let p=0;p<a;p++){let u=e(t.min.x+(p+.5)/a*n.x,t.min.y+(d+.5)/a*n.y),f=(d*a+p)*4;for(let y=0;y<3;y++)o[f+y]=Math.round(l[y]+(c[y]-l[y])*u);o[f+3]=255}let h=new $r(o,a,a);return h.colorSpace=je,h.magFilter=Ut,h.minFilter=Bn,h.generateMipmaps=!0,h.needsUpdate=!0,new Ae(r,new zt({map:h,roughness:.44,clearcoat:.16,clearcoatRoughness:.3}))}function bd(r="koriyo"){let e=r==="trex",t=r==="alkong",n=r==="dalkong",i=e?"#79b68e":t?"#efa4ae":"#ffd24a",s=e?"#bbd6ad":t?"#fff0db":"#fff3cb",a=e?"#397e61":t?"#df718f":"#f69c20",o=new He,l=new He,c=new He,h=new Map;o.name=r,l.name=r+"-body",o.add(l),l.add(c),c.name=r+"-head",c.position.y=e?2.02:1.99;let d=new jt(1,32,24);function p(M,v=!1){let C=M+v;return h.has(C)||h.set(C,new zt({color:M,roughness:v?.21:.51,clearcoat:v?.3:.12,clearcoatRoughness:.4})),h.get(C)}function u(M,v,C,R,G,Z,te,W,J){let k=new Ae(d,p(v));return k.position.set(C,R,G),k.scale.set(Z,te,W),k.name=J||"",M.add(k),k}function f(M,v,C,R=.02){let G=new ii(v.map(te=>new I(...te))),Z=new Ae(new Ci(G,40,R,10,!1),p(C));return M.add(Z),Z}function y(M,v,C,R,G){let Z=new Ae(vd(v,[0,0],R,112,36),p(C));return Z.name=G,M.add(Z),Z}let m=[[0,.79],[.17,.72],[.3,.52],[.58,.45],[.77,.4],[.82,.26],[.75,.07],[.7,-.16],[.66,-.35],[.5,-.5],[.26,-.58],[0,-.6],[-.26,-.58],[-.5,-.5],[-.66,-.35],[-.7,-.16],[-.75,.07],[-.82,.26],[-.77,.4],[-.58,.45],[-.3,.52],[-.17,.72]];if(e)u(c,i,0,.07,-.06,.66,.73,.56,"trex-round-skull"),u(c,i,0,-.26,.4,.57,.31,.34,"trex-wide-snout"),u(c,"#89c098",0,-.39,.43,.49,.17,.3,"trex-lower-jaw");else if(n){u(c,i,0,-.02,0,.72,.63,.55,"dalkong-face");let M=[],v=[],C=28,R=80;for(let W=0;W<=C;W++)for(let J=0;J<=R;J++){let k=J/R*Math.PI*2,K=W/C*Math.PI/2,me=.04+Math.max(0,Math.sin(k))*.25+.025*Math.cos(k*5);M.push(.77*Math.sin(K)*Math.cos(k),me+(.78-me)*Math.cos(K),.59*Math.sin(K)*Math.sin(k))}for(let W=0;W<C;W++)for(let J=0;J<R;J++){let k=W*(R+1)+J,K=k+R+1;v.push(k,K,k+1,K,K+1,k+1)}let G=new tt;G.setAttribute("position",new Ce(M,3)),G.setIndex(v),G.computeVertexNormals();let Z=new Ae(G,p("#fff3ce"));Z.material.side=Ft,c.add(Z),Z.name="dalkong-egg-helmet";let te=[];for(let W=0;W<=80;W++){let J=W/80*Math.PI*2;te.push([.77*Math.cos(J),.04+Math.max(0,Math.sin(J))*.25+.025*Math.cos(J*5),.59*Math.sin(J)])}f(c,te,"#ad8041",.018);for(let[W,J,k]of[[.9,.7,"#9fbe70"],[1.8,1.05,"#f0bc3e"],[2.9,.65,"#a9c77c"],[4.1,1.15,"#ecc13c"],[5.3,.8,"#9db867"],[.2,1.2,"#eeb739"]]){let K=new I(Math.sin(J)*Math.cos(W),Math.cos(J),Math.sin(J)*Math.sin(W));u(c,k,.78*K.x,.04+Math.max(0,Math.sin(W))*.25+(.75-Math.max(0,Math.sin(W))*.25)*K.y,.6*K.z,.12,.145,.012,"egg-shell-spot").quaternion.setFromUnitVectors(new I(0,0,1),K)}u(c,"#f3c245",0,.77,-.03,.1,.14,.1,"egg-crest")}else{let M=y(c,m,i,.56,r+"-star-head");if(!t){let v=(R,G)=>Math.max(_r.smoothstep(G,.62,.63),1-_r.smoothstep(Math.pow((Math.abs(R)-.72)/.15,2)+Math.pow((G-.29)/.19,2),.97,1.03)),C=Md(M.geometry,v);M.material=C.material}}if(!e)for(let M of[-1,1]){let v=u(c,s,M*.62,-.29,.22,.13,.17,.11,"cream-cheek");v.rotation.y=M*.55}let _=[];for(let M of[-1,1]){let v=new He;if(c.add(v),v.position.set(M*(e?.265:.28),e?.09:-.015,e?.477:.514),v.rotation.y=M*.22,_.push(v),u(v,e?"#497c51":"#aa7543",0,0,0,.176,.202,.043,"eye-outline"),u(v,"#fffdf4",0,0,.025,.16,.186,.039,"eye-white"),u(v,e?"#72934f":"#9b6234",M*-.012,-.012,.055,.122,.153,.029,"iris"),u(v,"#523b29",M*-.012,-.012,.077,.079,.112,.018,"pupil"),u(v,"#ffffff",-.035,.052,.094,.039,.046,.009,"eye-highlight"),u(v,"#ffe5ac",.04,-.064,.095,.016,.019,.007),t&&f(c,[[M*.39,.13,.52],[M*.44,.17,.5],[M*.47,.22,.46]],"#855041",.022),e){let R=u(c,a,M*.27,.32,.46,.22,.063,.073,"trex-brow");R.rotation.z=M*.3}else{let R=u(c,t?"#cb7685":"#bc8039",M*.28,.265,.47,.085,.025,.024);R.rotation.z=-M*.18}let C=u(c,t?"#e67f94":e?"#5a9f76":"#efae6d",M*(e?.48:.43),-.22,e?.51:.46,.085,.052,.018,"blush");C.rotation.y=M*.35}if(e){for(let M of[-1,1]){u(c,"#3f7d5c",M*.2,-.16,.715,.045,.028,.014,"nostril");let v=new Ae(new ns(.055,.14,16),p("#fff2d9"));v.rotation.z=Math.PI,v.position.set(M*.39,-.38,.65),c.add(v)}f(c,[[-.39,-.4,.65],[-.2,-.435,.71],[0,-.44,.74],[.2,-.435,.71],[.39,-.4,.65]],"#4d8062",.013)}else{u(c,s,0,-.34,.5,.25,.19,.105,"muzzle");for(let M of[-1,1])u(c,"#8a5831",M*.05,-.245,.593,.021,.017,.012,"nostril");n?f(c,[[-.12,-.365,.592],[0,-.41,.615],[.12,-.365,.592]],"#88552f",.014):(y(c,[[-.13,.035],[0,.015],[.13,.035],[.09,-.06],[0,-.085],[-.09,-.06]],"#90473a",.014,"happy-mouth").position.set(0,-.345,.607),u(c,"#f79d9c",0,-.415,.617,.075,.029,.008,"tongue"),u(c,"#fff9e9",0,-.335,.618,.09,.022,.009,"smile"))}if(u(l,i,0,1.04,0,e?.43:.35,e?.56:.43,e?.36:.29,"round-torso"),u(l,i,0,1.45,0,.21,.2,.22,"neck"),e&&u(l,s,0,1.06,.307,.31,.42,.065,"trex-belly"),!t&&!e)for(let M of[-1,1])u(l,a,M*.3,1.15,.1,.055,.11,.14,"body-spot");if(t){let M=new gr([new fe(.27,1.32),new fe(.29,1.22),new fe(.36,1.05),new fe(.49,.83),new fe(.56,.74),new fe(.56,.69),new fe(.5,.67)],64),v=new Ae(M,p("#fff0df"));v.material.side=Ft,l.add(v),v.name="alkong-bell-dress";let C=[];for(let R=0;R<=64;R++){let G=R/64*Math.PI*2;C.push([Math.cos(G)*.54,.695,Math.sin(G)*.54])}f(l,C,"#bc8a4c",.025);for(let R of[-1,1])f(l,[[R*.25,1.33,.12],[R*.21,1.4,.23],[R*.15,1.31,.29]],"#b79250",.027);for(let[R,G,Z,te]of[[.19,.9,.455,.15],[-.26,.77,.44,.1],[-.12,1.13,.325,.065]]){let W=y(l,[[0,-1],[-.9,-.05],[-1,.5],[-.55,.85],[0,.45],[.55,.85],[1,.5],[.9,-.05]],"#e281a0",.08,"dress-heart");W.scale.set(te,te,te),W.position.set(R,G,Z)}}let g=new He;t&&g.scale.setScalar(.6),g.position.set(0,.75,-.2),l.add(g),g.name=r+"-tail";let x=new ii([new I(0,0,0),new I(.13,-.08,-.36),new I(.45,-.12,-.7),new I(.77,-.04,-.91),new I(.98,.18,-.98)]),A=new Ci(x,44,1,18,!1),P=A.attributes.position;for(let M=0;M<P.count;M++){let v=Math.floor(M/19)/44,C=x.getPointAt(v),R=(e?.24:t?.12:.18)*(1-v)+.025;P.setXYZ(M,C.x+(P.getX(M)-C.x)*R,C.y+(P.getY(M)-C.y)*R,C.z+(P.getZ(M)-C.z)*R)}A.computeVertexNormals();let T=new Ae(A,p(i));if(g.add(T),u(g,i,.98,.18,-.98,.035,.035,.035),!t&&!e)for(let M of[.52,.76]){let v=x.getPointAt(M);u(g,a,v.x,v.y+.09,v.z,.1,.045,.1,"tail-spot")}if(e){for(let M=0;M<5;M++){let v=u(l,a,0,2.69-M*.33,-.22-M*.066,.09,.13,.13,"back-spine");M===0&&(v.position.z=-.14)}for(let M of[.35,.55,.75,.9]){let v=x.getPointAt(M);u(g,a,v.x,v.y+.1,v.z,.08,.12,.08,"tail-spine")}}let S=[-1,1].map(M=>{let v=new He;v.position.set(M*(e?.38:.3),1.35,0),l.add(v),u(v,i,M*.08,-.2,.015,.115,e?.23:.27,.13),u(v,i,M*.12,-.39,.06,.14,.14,.13);for(let C=0;C<3;C++)u(v,i,M*(.07+C*.045),-.46,.13,.034,.058,.037);return v.rotation.z=M*(t?.2:.06),v}),O=[-1,1].map(M=>{let v=new He;if(v.position.set(M*(e?.23:.19),.39,0),l.add(v),u(v,i,0,0,0,e?.17:.125,.3,.15),u(v,i,M*.025,-.23,.1,e?.24:.185,.13,.25),e)for(let C=0;C<3;C++)u(v,s,(C-1)*.11,-.245,.3,.045,.037,.066);return v}),w=new Ae(new Tn(.6,40),new ct({color:"#496142",transparent:!0,opacity:.15,depthWrite:!1}));w.rotation.x=-Math.PI/2,w.position.y=.05,o.add(w);function b(M,v,C,R){l.position.y=v?Math.abs(Math.sin(C))*.045:Math.sin(M*2)*.012,l.rotation.z=v?Math.sin(C)*.02:0,c.rotation.z=Math.sin(M*1.3)*.02,c.rotation.y=Math.sin(M*.7)*.025,g.rotation.y=Math.sin(M*2.4)*.12,_.forEach(G=>G.scale.y=M%5>4.8?Math.max(.12,Math.abs(M%5-4.9)*10):1),S.forEach((G,Z)=>{G.rotation.x=v?Math.sin(C+Z*Math.PI)*.4:0,G.rotation.z=Z===1&&R?2+Math.sin(M*12)*.18:(Z?1:-1)*(t?.2:.06)}),O.forEach((G,Z)=>{G.position.z=v?Math.sin(C+Z*Math.PI)*.2:0,G.position.y=.39+(v?Math.max(0,Math.sin(C+Z*Math.PI))*.12:0)})}return{root:o,body:l,animate:b}}function Sd(r){let e=bd(r);return e.ready=_d(r,e),e}function Td({canvas:r,isBlocked:e,onRotate:t,onPan:n=()=>{},isOverview:i=()=>!1,getDistance:s,setDistance:a}){let o=new Map,l=0,c=!1,h=()=>{let[u,f]=[...o.values()];return u&&f?{span:Math.hypot(u.x-f.x,u.y-f.y),x:(u.x+f.x)/2,y:(u.y+f.y)/2}:null};function d(){let u=[...o.keys()];o.clear(),l=0;for(let f of u)try{r.releasePointerCapture?.(f)}catch{}}r.onpointerdown=u=>{e()||u.pointerType==="mouse"&&u.button!==0||(o.size||(c=!1),o.set(u.pointerId,{x:u.clientX,y:u.clientY}),r.setPointerCapture(u.pointerId),l=h()?.span||0,o.size>=2&&(c=!0))},r.onpointermove=u=>{let f=o.get(u.pointerId);if(!f)return;if(e()){d();return}let y=h(),m=u.clientX-f.x,_=u.clientY-f.y;if(f.x=u.clientX,f.y=u.clientY,o.size>=2){let g=h();l>8&&g.span>8&&a(s()*l/g.span),i()&&y&&n(g.x-y.x,g.y-y.y),l=g.span}else i()?(n(m,_),c=!0):t(m,_)};function p(u){o.delete(u.pointerId),l=h()?.span||0}return r.onpointerup=r.onpointercancel=r.onlostpointercapture=p,r.onwheel=u=>{u.preventDefault(),e()||a(s()*Math.exp(Math.max(-200,Math.min(200,u.deltaY))*.0018))},{release:d,get suppressClick(){return c}}}function wd(r,e,t,{top:n=125,bottom:i=170,limit:s=6,exclude:a=[]}={}){let o=[];for(let l of r){let c=Math.min(156,Math.max(46,Array.from(l.text).reduce((d,p)=>d+(p.charCodeAt(0)>255?11.8:6.4),16))),h=24;for(let d of[0,-28,-56]){let p={x:l.x-c/2,y:l.y+d-h,w:c,h};if(!(p.x<8||p.x+c>e-8||p.y<n||p.y+h>t-i)&&!a.some(u=>p.x<u.x+u.w+6&&p.x+p.w+6>u.x&&p.y<u.y+u.h+6&&p.y+p.h+6>u.y)&&!o.some(u=>p.x<u.x+u.w+6&&p.x+p.w+6>u.x&&p.y<u.y+u.h+5&&p.y+p.h+5>u.y)){o.push({...l,...p});break}}if(o.length>=s)break}return o}var xs=[{id:"cityhall",key:"birth",name:"\uD654\uC131\uC2DC\uCCAD",short:"\uC2DC\uCCAD",icon:"\u{1F3DB}",color:"#437b72",subtitle:"\uB3C4\uC2DC\uC758 \uC5C5\uBB34\uAC00 \uC2DC\uC791\uB418\uB294 \uACF3"},{id:"ai-center",key:"ai-center",name:"AI\uD601\uC2E0\uC13C\uD130",short:"AI\uC13C\uD130",icon:"\u2733",color:"#497e9d",subtitle:"\uC544\uC774\uB514\uC5B4\uB97C \uBC1C\uACAC\uD558\uB294 \uC5F0\uAD6C \uACF5\uAC04"},{id:"gibae",key:"gibae",name:"\uAE30\uBC30\uB3D9 \uC8FC\uBBFC\uC13C\uD130",short:"\uAE30\uBC30\uB3D9",icon:"\u{1F33F}",color:"#8a9655",subtitle:"\uC774\uC6C3\uACFC \uC5F0\uACB0\uB418\uB294 \uC0DD\uD65C \uACF5\uAC04"},{id:"stadium",key:"youth",name:"\uD5A5\uB0A8 \uC885\uD569\uACBD\uAE30\uD0C0\uC6B4",short:"\uACBD\uAE30\uD0C0\uC6B4",icon:"\u{1F3DF}",color:"#b18a59",subtitle:"\uD568\uAED8 \uB3C4\uC804\uD558\uB294 \uD65C\uAE30\uCC2C \uACF5\uAC04"}],yn=[{id:"meeting",name:"\uD68C\uC758\uC2E4",floor:0,side:0,color:"#899b98",icon:"\u25A4",desc:"\u3137\uC790\uD615 \uCC45\uC0C1\uACFC \uD504\uB85C\uC81D\uD130\uAC00 \uC788\uB294 \uD68C\uC758 \uACF5\uAC04",docs:[["\uD68C\uC758 \uC548\uAC74\uC11C","\uB2E4\uC74C \uD68C\uC758\uC5D0\uC11C \uB2E4\uB8F0 \uC8FC\uC81C\uB97C \uBAA8\uC740 \uBB38\uC11C\uC608\uC694.","\uD68C\uC758 \uBAA9\uC801 \uC815\uB9AC|\uB17C\uC758\uD560 \uC548\uAC74 \uD655\uC778|\uCC38\uC11D\uC790 \uC5ED\uD560 \uB098\uB204\uAE30"],["\uD68C\uC758 \uACB0\uACFC \uAE30\uB85D","\uD68C\uC758\uAC00 \uB05D\uB09C \uB4A4 \uACB0\uC815\uD55C \uC77C\uC744 \uC815\uB9AC\uD588\uC5B4\uC694.","\uC8FC\uC694 \uB17C\uC758 \uC694\uC57D|\uACB0\uC815 \uC0AC\uD56D \uAE30\uB85D|\uB2E4\uC74C \uC77C\uC815 \uD655\uC778"]]},{id:"press",name:"\uD64D\uBCF4\uC5B8\uB860\uBC29",floor:0,side:1,color:"#d4a584",icon:"\u25C9",desc:"\uBCF4\uB3C4\uC790\uB8CC\uC640 \uD64D\uBCF4 \uCF58\uD150\uCE20\uB97C \uC900\uBE44\uD558\uB294 \uBC29",docs:[["\uD64D\uBCF4 \uCF58\uD150\uCE20 \uAE30\uD68D\uC548","\uD654\uC131 SIA \uCEF4\uD37C\uB2C8\uB97C \uC18C\uAC1C\uD558\uB294 \uCF58\uD150\uCE20 \uACC4\uD68D\uC774\uC5D0\uC694.","\uB204\uAD6C\uC5D0\uAC8C \uC804\uD560\uC9C0 \uC815\uD558\uAE30|\uD575\uC2EC \uBA54\uC2DC\uC9C0 \uD55C \uC904 \uC4F0\uAE30|\uC0AC\uC9C4\uACFC \uBB38\uAD6C \uAD6C\uC131\uD558\uAE30"],["\uBCF4\uB3C4\uC790\uB8CC \uCD08\uC548","\uC54C\uB9AC\uACE0 \uC2F6\uC740 \uC18C\uC2DD\uC744 \uC77D\uAE30 \uC27D\uAC8C \uC815\uB9AC\uD574\uC694.","\uC81C\uBAA9\uACFC \uCCAB \uBB38\uC7A5 \uB2E4\uB4EC\uAE30|\uC77C\uC2DC\uC640 \uC7A5\uC18C \uD655\uC778|\uC0AC\uC2E4\uACFC \uC758\uACAC \uAD6C\uBD84\uD558\uAE30"]]},{id:"haida",name:"\uD558\uC774\uB2E4\uBC29",floor:1,side:0,color:"#93acbb",icon:"\u2733",desc:"H-AIDA\uC758 \uD611\uB825 \uC544\uC774\uB514\uC5B4\uAC00 \uBAA8\uC774\uB294 \uBC29",docs:[["H-AIDA \uD611\uB825 \uBA54\uBAA8","\uD568\uAED8\uD560 \uC77C\uC744 \uCC3E\uB294 \uAC8C\uC784\uC6A9 \uD611\uB825 \uBA54\uBAA8\uC608\uC694.","\uCC38\uC5EC\uC790\uC758 \uC0DD\uAC01 \uB4E3\uAE30|\uD611\uB825\uD560 \uC8FC\uC81C \uCC3E\uAE30|\uC5ED\uD560\uACFC \uC77C\uC815\uC744 \uC815\uB9AC\uD558\uAE30"],["H-AIDA \uC815\uB840\uD68C\uC758 \uC790\uB8CC","\uC815\uB840\uD68C\uC758 \uC900\uBE44 \uC21C\uC11C\uB97C \uBAA8\uC544\uB450\uC5C8\uC5B4\uC694.","\uC548\uAC74 \uCDE8\uD569|\uC790\uB8CC \uAC80\uD1A0|\uD6C4\uC18D \uACFC\uC81C \uAE30\uB85D"]]},{id:"challenge",name:"AI\uD654\uC131\uCC4C\uB9B0\uC9C0\uBC29",floor:1,side:1,color:"#a8b783",icon:"\u2691",desc:"\uBB38\uC81C\uB97C \uBC1C\uACAC\uD558\uACE0 \uD574\uACB0\uCC45\uC744 \uC2E4\uD5D8\uD558\uB294 \uBC29",docs:[["AI\uD654\uC131\uCC4C\uB9B0\uC9C0 \uC81C\uC548\uC11C","\uC791\uC740 \uBB38\uC81C\uB97C \uD574\uACB0\uD558\uB294 \uC544\uC774\uB514\uC5B4\uB97C \uC81C\uC548\uD574\uC694.","\uC77C\uC0C1\uC758 \uBD88\uD3B8 \uCC3E\uAE30|\uD574\uACB0 \uC544\uC774\uB514\uC5B4 \uB9CC\uB4E4\uAE30|\uC791\uAC8C \uC2E4\uD5D8\uD558\uACE0 \uB3CC\uC544\uBCF4\uAE30"],["\uCC4C\uB9B0\uC9C0 \uBC1C\uD45C \uB178\uD2B8","\uB3C4\uC804\uC758 \uACFC\uC815\uC744 \uC774\uC57C\uAE30\uB85C \uC815\uB9AC\uD588\uC5B4\uC694.","\uBB38\uC81C\uC640 \uBAA9\uD45C \uC124\uBA85|\uC2E4\uD5D8 \uACB0\uACFC \uC18C\uAC1C|\uB2E4\uC74C \uAC1C\uC120\uC810 \uC81C\uC2DC"]]},{id:"council",name:"\uC758\uD68C\uBC29",floor:2,side:0,color:"#ad9cbb",icon:"\u2696",desc:"\uC9C8\uBB38\uACFC \uB2F5\uBCC0, \uBCF4\uACE0 \uC790\uB8CC\uB97C \uC815\uB9AC\uD558\uB294 \uBC29",docs:[["\uC758\uD68C \uC124\uBA85 \uC790\uB8CC","\uC124\uBA85\uC744 \uAC04\uACB0\uD558\uAC8C \uC815\uB9AC\uD558\uB294 \uC5F0\uC2B5 \uBB38\uC11C\uC608\uC694.","\uD575\uC2EC \uB0B4\uC6A9\uC744 \uBA3C\uC800 \uB9D0\uD558\uAE30|\uADFC\uAC70\uC640 \uC218\uCE58 \uD655\uC778|\uC9C8\uBB38\uC5D0 \uB9DE\uCDB0 \uC124\uBA85\uD558\uAE30"],["\uC608\uC0C1 \uC9C8\uC758 \uBA54\uBAA8","\uC5EC\uB7EC \uAD00\uC810\uC758 \uC9C8\uBB38\uC744 \uC0DD\uAC01\uD574 \uBCF4\uB294 \uBA54\uBAA8\uC608\uC694.","\uC608\uC0C1 \uC9C8\uBB38 \uBAA8\uC73C\uAE30|\uD655\uC778\uD560 \uC790\uB8CC \uD45C\uC2DC|\uB2F5\uBCC0\uC758 \uADFC\uAC70 \uC815\uB9AC"]]},{id:"personal",name:"\uAC1C\uC120\uBC29",floor:2,side:1,color:"#c1b08d",icon:"\u2726",desc:"\uC5C5\uBB34\uC758 \uBD88\uD3B8\uC744 \uBC1C\uACAC\uD558\uACE0 \uAC1C\uC120\uC548\uC744 \uC2E4\uD5D8\uD558\uB294 \uBC29",docs:[["\uC5C5\uBB34 \uAC1C\uC120 \uACC4\uD68D\uC11C","\uBC18\uBCF5\uB418\uB294 \uBD88\uD3B8\uC744 \uCC3E\uC544 \uB354 \uB098\uC740 \uBC29\uBC95\uC744 \uC124\uACC4\uD574\uC694.","\uBD88\uD3B8\uD55C \uC5C5\uBB34 \uACFC\uC815 \uAE30\uB85D|\uAC1C\uC120 \uBAA9\uD45C\uC640 \uBC29\uBC95 \uC815\uD558\uAE30|\uC791\uAC8C \uC2DC\uD5D8\uD560 \uC77C\uC815 \uC138\uC6B0\uAE30"],["\uAC1C\uC120 \uACB0\uACFC \uAE30\uB85D","\uBC14\uAFB8\uAE30 \uC804\uACFC \uD6C4\uB97C \uBE44\uAD50\uD558\uBA70 \uB2E4\uC74C \uAC1C\uC120\uC810\uC744 \uCC3E\uC544\uC694.","\uAC1C\uC120 \uC804\uD6C4 \uACB0\uACFC \uBE44\uAD50|\uC0AC\uC6A9\uC790 \uC758\uACAC \uD655\uC778|\uB2E4\uC74C\uC5D0 \uBC14\uAFC0 \uC810 \uC815\uB9AC"]]}],bc="hwaseong:sia-company:v1";function Sc(r,e,t){return`${r}:${e}:${t}`}var li=xs.flatMap(r=>yn.flatMap(e=>e.docs.map((t,n)=>({id:Sc(r.id,e.id,n),title:t[0],intro:t[1],steps:t[2].split("|"),building:r.id,buildingName:r.name,room:e.id,roomName:e.name,floor:e.floor,icon:e.icon,index:n}))));function Ed(r){try{let e=JSON.parse(r.getItem(bc)||"{}");return{found:[...new Set((Array.isArray(e.found)?e.found:[]).filter(t=>li.some(n=>n.id===t)))],building:xs.some(t=>t.id===e.building)?e.building:null,floor:Number.isInteger(e.floor)&&e.floor>=0&&e.floor<3?e.floor:0}}catch{return{found:[],building:null,floor:0}}}function Ad(r,e){return!li.some(t=>t.id===e)||r.found.includes(e)?!1:(r.found.push(e),!0)}function Rd(r,e,t){return e>7?null:yn.find(n=>n.floor===t&&n.side===(r<0?0:1))||null}function Tc(r,e,t,n=.42){return r<-23.4||r>23.4||e<-12.4||e>14?!1:!t.some(i=>Math.abs(r-i.x)<i.w/2+n&&Math.abs(e-i.z)<i.d/2+n)}function wc(r,e,t){let a=(A,P)=>[Math.max(0,Math.min(96,Math.round((A+24)/.5))),Math.max(0,Math.min(54,Math.round((P+13)/.5)))],o=(A,P)=>({x:A*.5-24,z:P*.5-13}),l=(A,P)=>P*97+A,[c,h]=a(r.x,r.z),[d,p]=a(e.x,e.z),u=[{x:c,z:h,g:0,f:0}],f=new Map([[l(c,h),0]]),y=new Map,m=null;for(;u.length;){let A=0;for(let T=1;T<u.length;T++)u[T].f<u[A].f&&(A=T);let P=u.splice(A,1)[0];if(P.x===d&&P.z===p){m=P;break}for(let[T,S]of[[1,0],[-1,0],[0,1],[0,-1]]){let O=P.x+T,w=P.z+S;if(O<0||O>=97||w<0||w>=55)continue;let b=o(O,w);if(!Tc(b.x,b.z,t))continue;let M=l(O,w),v=P.g+1;v>=(f.get(M)??1/0)||(f.set(M,v),y.set(M,l(P.x,P.z)),u.push({x:O,z:w,g:v,f:v+Math.abs(O-d)+Math.abs(w-p)}))}}if(!m)return[];let _=[],g=l(d,p),x=l(c,h);for(;g!==x;)if(_.push(o(g%97,Math.floor(g/97))),g=y.get(g),g===void 0)return[];return _.reverse()}function Cd(r){let e=new He;e.name="sia-dollhouse",r.add(e);let t=[],n=[[],[],[]],i=[],s=[],a=new Map,o=[],l=[],c=new Ot(1,1,1),h=new $t(1,1,1,12),d="cityhall",p=w=>(a.has(w)||a.set(w,new ot({color:w,roughness:.75})),a.get(w));function u(w,b,M,v,C,R,G,Z,te=!1,W=0){let J=new Ae(c,p(b));return J.position.set(M,v,C),J.scale.set(R,G,Z),w.add(J),te&&n[W].push({x:M,z:C,w:R,d:Z}),J}function f(w,b,M,v,C,R,G){let Z=new Ae(h,p(b));return Z.position.set(M,v,C),Z.scale.set(R,G,R),w.add(Z),Z}function y(w,b,M,v,C,R=8,G=1.2,Z="#325b5b"){let te=document.createElement("canvas");te.width=1024,te.height=192;let W=te.getContext("2d");W.fillStyle="#f8f8f2",W.fillRect(0,0,1024,192),W.fillStyle=Z,W.textAlign="center",W.textBaseline="middle",W.font='700 72px "Malgun Gothic",sans-serif',W.fillText(b,512,96,970);let J=new Jt(te);J.colorSpace=je,l.push(J);let k=new Bt(R,G);o.push(k);let K=new Ae(k,new ct({map:J,side:Ft}));return K.position.set(M,v,C),w.add(K),K}function m(w,b,M,v=5,C=2,R=0){u(w,"#fafaf6",b,1.65,M,v,.16,C,!0,R),u(w,"#b9c1c1",b,1.1,M+.65,v-.2,.85,.08);for(let G of[-1,1])for(let Z of[-1,1])u(w,"#818e91",b+G*(v/2-.2),.8,M+Z*(C/2-.2),.08,1.55,.08),f(w,"#39434a",b+G*(v/2-.2),.08,M+Z*(C/2-.2),.09,.1)}function _(w,b,M,v=0){let C=new He;C.position.set(b,0,M),C.rotation.y=v,w.add(C),u(C,"#353e45",0,.88,0,1.1,.18,1),u(C,"#2e3a41",0,1.5,-.47,1.1,1.15,.12);for(let R=-3;R<=3;R++)u(C,"#637277",R*.13,1.5,-.4,.025,.9,.02);f(C,"#899397",0,.46,0,.06,.8);for(let R=0;R<5;R++){let G=R*Math.PI*2/5,Z=u(C,"#3c474c",Math.sin(G)*.25,.17,Math.cos(G)*.25,.08,.07,.65);Z.rotation.y=G,f(C,"#28383d",Math.sin(G)*.52,.1,Math.cos(G)*.52,.1,.12)}for(let R of[-1,1])u(C,"#36474c",R*.63,1.2,0,.12,.1,.8),u(C,"#536368",R*.6,1,0,.07,.5,.07)}function g(w,b,M){u(w,"#243a44",b,2.35,M,1.7,1.05,.12),u(w,"#85b4ba",b,2.35,M+.07,1.5,.85,.02),u(w,"#5b7077",b,1.9,M,.12,.5,.12),u(w,"#586971",b,1.76,M,.8,.05,.45),u(w,"#738587",b,1.76,M+.5,1.1,.04,.4)}function x(w,b,M,v,C){u(w,"#e4ddca",b,1.8,M,3.6,3.6,1.15,!0,v);for(let R of[.4,1.4,2.4]){u(w,"#b6a488",b,R,M+.61,3.5,.1,1.2);for(let G=0;G<7;G++)u(w,G%3?C:"#f8f2dc",b-1.4+G*.45,R+.42,M+.65,.3,.75,.5)}}function A(w,b,M){f(w,"#eee9db",b,.45,M,.5,.9),f(w,"#627654",b,1.2,M,.06,1.8);for(let v=0;v<5;v++){let C=v*2.4,R=new Ae(new jt(.6,8,6),p(v%2?"#7da387":"#99b58b"));R.position.set(b+Math.sin(C)*.35,1.7+v*.16,M+Math.cos(C)*.3),R.scale.set(.8,1.1,.55),w.add(R)}}function P(w,b,M,v,C,R,G){let Z=new He;Z.name="collectible-document",Z.position.set(v,R,C),Z.userData.document={room:b.id,index:M},w.add(Z),u(Z,b.color,0,0,0,1,.13,.75),u(Z,"#fffdf1",0,.09,.03,.86,.025,.6);for(let W=0;W<3;W++)u(Z,"#a6b4b0",-.04,.108,-.16+W*.14,.58,.008,.022);let te=new Ae(new an(.72,.025,6,28),new ct({color:"#ffdc80",transparent:!0,opacity:.7}));te.rotation.x=-Math.PI/2,te.position.y=.15,Z.add(te),i.push({room:b.id,floor:b.floor,index:M,mesh:Z,x:v,z:C,approach:G,y:R})}for(let w=0;w<3;w++){let b=new He;b.position.y=w*7.6,b.name="floor-"+w,e.add(b),t.push(b),u(b,"#c4c8c4",0,-.22,1,49,.45,28),u(b,"#ebece6",0,.02,1,48,.06,27);for(let M=-24;M<=24;M+=3)u(b,"#d5dad4",M,.055,1,.022,.015,27);for(let M=-12;M<=14;M+=3)u(b,"#d5dad4",0,.055,M,48,.015,.022);u(b,"#e3e7e0",0,2.55,-13,48,5.1,.22,!0,w),u(b,"#d6dfd7",-24,2.55,1,.22,5.1,28,!0,w),u(b,"#d6dfd7",24,2.55,1,.22,5.1,28,!0,w),u(b,"#e4e7df",0,2.55,-3,.25,5.1,20,!0,w),u(b,"#c5d6ce",0,.07,10.5,48,.035,6),u(b,"#719a8c",0,.08,13,48,.02,.12);for(let M of yn.filter(v=>v.floor===w)){let v=M.side?12:-12;for(let R of[-1,1])u(b,M.color,v+R*7,1.12,7,10,2.25,.18,!0,w);for(let R of[-1,1])u(b,"#617e7b",v+R*2,2.4,7,.14,4.8,.2);u(b,"#617e7b",v,4.8,7,4.2,.14,.2);let C=u(b,"#8dafb0",v-1.86,2.25,5.4,.12,4.4,3);C.userData.roomDoor=M.id,y(b,M.name,v,5.4,7.1,8,1.05),y(b,M.name,v,4,-12.85,10,1.25),s.push({room:M.id,floor:w,x:v,z:7.7,target:{x:v,z:3.5}});for(let R of[v-6,v+6]){u(b,"#d9dfd9",R,5.7,-6,5,.13,3);let G=u(b,"#ffffff",R,5.61,-6,4.7,.05,2.7);G.material=new ct({color:"#fffdf0",side:Ft})}if(u(b,"#e9eae1",v,5.9,-12,23,.2,1.4),u(b,"#c3cecb",v,4.3,-12.78,4.8,.2,.08),M.id==="meeting"){m(b,v-5,-4,2,10,w),m(b,v+5,-4,2,10,w),m(b,v,-9,12,2,w);for(let G of[-7,-4,-1])_(b,v-7,G,-Math.PI/2),_(b,v+7,G,Math.PI/2);for(let G of[v-3,v,v+3])_(b,G,-11,0);u(b,"#3a5359",v+9,2.8,-8,4.7,3.2,.16),u(b,"#eff5ed",v+9,2.8,-7.9,4.4,2.9,.02),y(b,"SIA \xB7 \uD68C\uC758",v+9,3,-7.85,3.8,.8),u(b,"#d4dada",v,5.25,-1,1.3,.4,1),f(b,"#657c7b",v,5.7,-1,.04,.7),u(b,"#6fa4a3",v,5.22,-.47,.35,.2,.04);let R=u(b,"#bdcfca",v-10,2.1,-8,.1,4,6);R.material=new ot({color:"#b8d7d4",transparent:!0,opacity:.28});for(let G of[-10,-7,-5])u(b,"#839a94",v-9.9,1.8,G,.05,.12,1.8);x(b,v-9.6,2,w,M.color),A(b,v+9.8,3.7),P(b,M,0,v-5,-3,1.8,{x:v-3.4,z:-3}),P(b,M,1,v-9.6,2.8,1.5,{x:v-9.5,z:4.5})}else{m(b,v-3,-3,5,2,w),_(b,v-3,-5.1,0),g(b,v-3,-3.25),m(b,v+5,-6,4.2,2,w),_(b,v+5,-8,0),g(b,v+5,-6.2),x(b,v-9.5,-9,w,M.color),x(b,v+9.5,2,w,M.color),A(b,v-9,3),u(b,"#f8faf3",v+3,3.25,-12.8,8,2.2,.12),y(b,M.id==="haida"?"H-AIDA":M.id==="challenge"?"AI \xB7 CHALLENGE":M.id==="council"?"SIA \xB7 COUNCIL":M.id==="press"?"SIA \xB7 PRESS":"SIA \xB7 IMPROVEMENT",v+3,3.5,-12.7,7.5,.85);for(let R=0;R<5;R++)u(b,M.color,v+.3+R*1.2,2.8,-12.6,.8,.13,.04);if(M.id==="personal"&&(u(b,"#94aca0",v-7,1,0,3,1.3,1.7,!0,w),u(b,"#b7c7b5",v-7,1.6,-.7,3,.7,.3),f(b,"#c8b48f",v-3,.8,2,1,.12),f(b,"#8e947f",v-3,.4,2,.06,.8)),M.id==="press"&&(u(b,"#263d49",v-8,2.2,-10,2.5,1.7,.15),y(b,"NEWS",v-8,2.2,-9.9,2,.6)),M.id==="challenge")for(let R=0;R<3;R++)u(b,["#e4b16d","#89b4a0","#b0a5cc"][R],v+7+R*.7,1.9,-6,.4,.4,.4);P(b,M,0,v-3,-2.7,1.8,{x:v-3,z:-.9}),P(b,M,1,v+9.5,2.8,1.5,{x:v+9.5,z:4.5})}}u(b,"#829994",0,.09,11,3.7,.12,3.2),y(b,"\u2195  "+(w+1)+"F",0,1.5,12.3,3,1);for(let M of[-1.8,1.8])u(b,"#b3c5ba",M,1.2,11,.12,2.4,3.2);y(b,"\uD654\uC131 SIA \uCEF4\uD37C\uB2C8",0,6.5,-13,15,1.2,"#315e58")}function T(w,b=!1){t.forEach((M,v)=>{M.visible=b||v===w,M.position.y=b?v*7.6:0}),e.position.set(0,0,0)}function S(w,b=[]){d=w;for(let M of i)M.id=Sc(w,M.room,M.index),M.mesh.visible=!b.includes(M.id),M.mesh.userData.documentId=M.id,M.mesh.traverse(v=>v.userData.documentId=M.id)}function O(w){for(let b of i)b.mesh.visible&&(b.mesh.children.at(-1).rotation.z=w*.7,b.mesh.children.at(-1).material.opacity=.45+Math.sin(w*2)*.18)}return{root:e,floors:t,obstacles:n,targets:i,roomDoors:s,setFloor:T,setBuilding:S,animate:O,allowed:(w,b,M)=>Tc(w,b,n[M]),spawn:{x:-12,z:3.5}}}var Me=r=>document.getElementById(r),Xa=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);document.body.classList.add("welcome");Me("reload").onclick=()=>location.reload();try{Em()}catch(r){Me("welcome").hidden=!0,Me("error").hidden=!1,Me("error-text").textContent=r.message,console.error(r)}function Em(){let r;try{r=localStorage}catch{r={getItem:()=>null,setItem:()=>{throw Error("Storage unavailable")}}}let e=Ed(r),t=new pr,n=new pr,i=new Mt(47,1,.1,1800);t.name="hwaseong-outdoors",n.name="sia-interior",t.background=new Pe("#c5e2df"),t.fog=new ga("#d3e5d9",.0011),n.background=new Pe("#dbe4d7");let s;try{s=new dr({canvas:Me("world"),antialias:!0,powerPreference:"low-power"}),s.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),s.outputColorSpace=je,s.toneMapping=Nl,s.toneMappingExposure=1.12,s.shadowMap.enabled=!0,s.shadowMap.type=Il,s.shadowMap.autoUpdate=!1}catch(U){s=null,console.warn("2D fallback:",U.message)}function a(U,oe){U.add(new cs(oe?"#fffdf2":"#fff5db","#a0b298",oe?2.9:2));let xe=new Li("#fff5dc",oe?1.5:2);xe.position.set(-40,80,60),xe.castShadow=!!s,xe.shadow.mapSize.set(1024,1024),Object.assign(xe.shadow.camera,{left:oe?-35:-140,right:oe?35:140,top:oe?35:130,bottom:oe?-35:-130,near:1,far:300}),U.add(xe)}a(t,!1),a(n,!0);let o=dd(t,r),l=Cd(n),c=Sd("koriyo");c.root.scale.setScalar(.65),t.add(c.root);let h=c.root.position,d=xs.map(U=>{let oe=o.doors.find(xe=>xe.key===U.key);if(!oe)throw Error("\uAC74\uBB3C \uC785\uAD6C \uB204\uB77D: "+U.name);return{...U,point:oe}}),p=o.safeSpawn({x:d[0].point.x+3,z:d[0].point.z+3});h.set(p.x,0,p.z);let u=null,f=0,y=!1,m=!1,_=!1,g=!1,x=31,A=.12,P=.95,T=0,S=0,O=0,w=0,b=0,M=!1,v=null,C=[],R=null,G=null,Z=null,te=0,W=!1,J={x:h.x,z:h.z},k=31,K=new I(0,0,-3),me=new Set,N={x:0,y:0},D=Me("panel"),j=Me("panel-body"),H=new Da,F=new fe,se=new I,V=d.map(U=>ce(U.name,"building-label",()=>we(U))),X=l.targets.map(U=>ce("\u25A4 "+yn.find(oe=>oe.id===U.room).docs[U.index][0],"document-label",()=>z(U))),ne=l.roomDoors.map(U=>ce(yn.find(oe=>oe.id===U.room).name,"room-label",()=>E(U.room)));function ce(U,oe,xe){let de=document.createElement("button");return de.className="scene-label "+oe,de.textContent=U,de.onclick=xe,de.hidden=!0,Me("labels").append(de),de}function ae(U){Me("toast").textContent=U,Me("toast").hidden=!1,clearTimeout(te),te=setTimeout(()=>Me("toast").hidden=!0,3300)}function L(){e.building=u?.id||null,e.floor=f;try{r.setItem(bc,JSON.stringify(e))}catch{W||(W=!0,ae("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC9C4\uD589 \uAE30\uB85D\uC744 \uC800\uC7A5\uD560 \uC218 \uC5C6\uC5B4\uC694."))}}function le(){me.clear(),N.x=N.y=0,Me("stick").style.transform="",Be?.release()}function Q(){let U=e.found.length;if(Me("count").textContent=U,Me("progress").style.width=U/li.length*100+"%",u){l.setBuilding(u.id,e.found);let oe=li.filter(de=>de.building===u.id),xe=oe.filter(de=>e.found.includes(de.id)).length;Me("task-title").textContent=xe===12?"\uC774 \uAC74\uBB3C\uC758 \uBB38\uC11C\uB97C \uBAA8\uB450 \uCC3E\uC558\uC5B4\uC694!":u.short+" \uBB38\uC11C "+xe+" / 12",Me("task-detail").textContent=_?"\uCE35 \uBC84\uD2BC\uC744 \uB204\uB974\uBA74 \uB2E4\uC2DC \uAC78\uC5B4 \uB2E4\uB2D0 \uC218 \uC788\uC5B4\uC694.":R?"\uCF54\uB9AC\uC694\uAC00 \uC120\uD0DD\uD55C \uC7A5\uC18C\uB85C \uC774\uB3D9 \uC911\uC774\uC5D0\uC694.":"\uBE5B\uB098\uB294 \uBB38\uC11C\uB97C \uB204\uB974\uAC70\uB098 \uAC00\uAE4C\uC774\uC5D0\uC11C E\uB97C \uB20C\uB7EC\uC694."}else Me("task-title").textContent=U===48?"SIA \uBB38\uC11C \uD0D0\uD5D8\uC744 \uC644\uC131\uD588\uC5B4\uC694!":"\uAC74\uBB3C \uC548\uC758 \uC774\uC57C\uAE30\uB97C \uCC3E\uC544\uBCF4\uC138\uC694",Me("task-detail").textContent="\uAC74\uBB3C \uC774\uB984\uC744 \uB204\uB974\uAC70\uB098 \uC785\uAD6C\uC5D0\uC11C \uB4E4\uC5B4\uAC00\uC138\uC694."}function ie(){u?(G=Rd(h.x,h.z,f),Me("location").textContent=u.name,Me("room-name").textContent=_?"\uC804\uCCB4 \uCE35":f+1+"F \xB7 "+(G?.name||"\uC5F0\uACB0 \uBCF5\uB3C4")):(Me("location").textContent="\uD654\uC131\uC2DC \uC9C0\uB3C4",Me("room-name").textContent=o.region(h.x,h.z).split(" \xB7 ")[0])}function ue(U,oe="SIA COMPANY"){le(),C=[],R=null,m=!0,Me("panel-title").textContent=U,Me("panel-kicker").textContent=oe,j.replaceChildren(),D.open||D.showModal()}function ye(){D.close(),m=!1,le()}Me("panel-close").onclick=ye,D.addEventListener("close",()=>{m=!1,le()}),D.addEventListener("click",U=>{if(U.target===D){let oe=D.getBoundingClientRect();(U.clientX<oe.left||U.clientX>oe.right||U.clientY<oe.top||U.clientY>oe.bottom)&&ye()}});function _e(){Me("floor-tools").hidden=Me("exit").hidden=!u,Me("explore").innerHTML=u?"<span>\u25A5</span><b>\uBC29 \uB458\uB7EC\uBCF4\uAE30</b>":"<span>\u2316</span><b>\uAC74\uBB3C \uCC3E\uAE30</b>",Me("view").textContent=g?"\uBCF5\uADC0":"\uC804\uCCB4",Me("view").setAttribute("aria-pressed",String(g)),Me("all-floors").setAttribute("aria-pressed",String(_)),document.body.classList.toggle("dollhouse",_),document.querySelectorAll("[data-floor]").forEach(U=>U.setAttribute("aria-pressed",String(!_&&Number(U.dataset.floor)===f))),Me("context-action").hidden=!0,Q(),ie()}function Te(U){ye(),le(),C=[],R=null,J={x:U.point.x,z:U.point.z},u||(k=Math.min(x,45)),u=U,f=0,_=!1,g=!1,l.setFloor(0),l.setBuilding(U.id,e.found),n.add(c.root),h.set(l.spawn.x,0,l.spawn.z),x=33,A=.04,P=.93,c.root.visible=!0,_e(),L(),s&&(s.shadowMap.needsUpdate=!0),ae(U.name+" \xB7 \uD68C\uC758\uC2E4\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694.")}function Ie(){if(!u)return;le(),C=[],R=null,t.add(c.root);let U=o.safeSpawn(J);h.set(U.x,0,U.z),u=null,_=!1,g=!1,c.root.visible=!0,x=k,A=.12,P=.95,_e(),L(),s&&(s.shadowMap.needsUpdate=!0)}function be(U){!u||U<0||U>2||(le(),C=[],R=null,f=U,_=!1,g=!1,l.setFloor(U),c.root.visible=!0,h.set(0,0,11),x=42,A=0,P=1.05,_e(),L(),s&&(s.shadowMap.needsUpdate=!0))}function we(U){if(!y)return;ue(U.name,"VISIT \xB7 "+U.subtitle);let oe=e.found.filter(xe=>xe.startsWith(U.id+":")).length;j.innerHTML=`<div class="completion"><strong>${U.icon} ${oe}<small> / 12</small></strong><p>3\uAC1C \uCE35, 6\uAC1C \uBC29\uC5D0 \uBB38\uC11C\uAC00 \uB193\uC5EC \uC788\uC5B4\uC694.</p></div><p class="intro-text">\uBB38\uC744 \uC5F4\uBA74 \uD68C\uC758\uC2E4\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uCF54\uB9AC\uC694\uB97C \uC6C0\uC9C1\uC5EC \uCC45\uC0C1\uACFC \uCC45\uC7A5\uC744 \uC0B4\uD3B4\uBCF4\uACE0, \uBE5B\uB098\uB294 \uBB38\uC11C\uB97C \uCC3E\uC544\uBCF4\uC138\uC694.</p><div class="button-row"><button class="primary" id="enter-building">\uAC74\uBB3C \uB4E4\uC5B4\uAC00\uAE30</button><button class="secondary" id="go-entrance">\uC785\uAD6C\uB85C \uC774\uB3D9</button></div><p class="notice">\uAC74\uBB3C \uB0B4\uBD80\uB294 \uC0AC\uC9C4\uC744 \uCC38\uACE0\uD574 \uAD6C\uC131\uD55C \uAC00\uC0C1\uC758 \uC5C5\uBB34 \uACF5\uAC04\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uCCAD\uC0AC \uAD6C\uC870\uC640\uB294 \uB2E4\uB985\uB2C8\uB2E4.</p>`,Me("enter-building").onclick=()=>Te(U),Me("go-entrance").onclick=()=>{ye(),u&&Ie();let xe=o.safeSpawn(U.point);h.set(xe.x,0,xe.z),g=!1,x=30,_e(),ae(U.name+" \uC785\uAD6C \xB7 \uB4E4\uC5B4\uAC00\uAE30 \uBC84\uD2BC\uC744 \uB20C\uB7EC\uBCF4\uC138\uC694.")}}function ze(){ue("\uC5B4\uB290 \uAC74\uBB3C\uB85C \uAC08\uAE4C\uC694?","HWASEONG \xB7 4 BUILDINGS"),j.innerHTML=d.map(U=>`<button class="building-card" data-building="${U.id}"><span class="building-icon">${U.icon}</span><span class="building-copy"><b>${U.name}</b><small>${U.subtitle}</small></span><em>${e.found.filter(oe=>oe.startsWith(U.id+":")).length} / 12</em></button>`).join("")+'<p class="notice">\uAE30\uC874 \uD654\uC131\uC2DC \uAC8C\uC784 \uC9C0\uD615\uC744 \uD65C\uC6A9\uD569\uB2C8\uB2E4. \uC704\uCE58\xB7\uAC70\uB9AC\xB7\uAC74\uBB3C\uC740 \uAC8C\uC784\uC6A9 \uBC30\uCE58\uC774\uBA70 \uC2E4\uC81C \uAE38 \uCC3E\uAE30\uC6A9\uC774 \uC544\uB2D9\uB2C8\uB2E4.</p>',j.querySelectorAll("[data-building]").forEach(U=>U.onclick=()=>we(d.find(oe=>oe.id===U.dataset.building)))}function xt(){if(!u)return ze();ue(u.short+" \xB7 \uBC29 \uB458\uB7EC\uBCF4\uAE30","3 FLOORS \xB7 6 ROOMS"),j.innerHTML=yn.map(U=>{let oe=e.found.filter(xe=>xe.startsWith(u.id+":"+U.id+":")).length;return`<button class="room-card" data-room="${U.id}"><span>${U.icon}</span><div><b>${U.floor+1}F \xB7 ${U.name}</b><small>${U.desc}</small></div><em>${oe} / 2</em></button>`}).join("")+'<p class="notice">\uBC29\uC744 \uC120\uD0DD\uD558\uBA74 \uD574\uB2F9 \uCE35\uC758 \uBCF5\uB3C4\uC5D0\uC11C \uCD9C\uBC1C\uD574 \uBB38\uC744 \uC9C0\uB098 \uBC29 \uC548\uC73C\uB85C \uAC78\uC5B4\uAC11\uB2C8\uB2E4.</p>',j.querySelectorAll("[data-room]").forEach(U=>U.onclick=()=>{ye(),E(U.dataset.room)})}function E(U){let oe=yn.find(Ee=>Ee.id===U);if(!u||!oe||m)return;(_||oe.floor!==f)&&be(oe.floor);let xe=l.roomDoors.find(Ee=>Ee.room===U),de=wc(h,xe.target,l.obstacles[f]);if(!de.length&&Math.hypot(h.x-xe.target.x,h.z-xe.target.z)>.8)return ae("\uC774\uB3D9 \uACF5\uAC04\uC744 \uC870\uAE08 \uD655\uBCF4\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC\uC8FC\uC138\uC694.");C=de,R={type:"room",id:U},g=!1,x=34,Q()}function z(U){if(!y||!u||m||e.found.includes(U.id)||U.floor!==f||_)return;if(Math.hypot(h.x-U.approach.x,h.z-U.approach.z)<2)return ee(U);let oe=wc(h,U.approach,l.obstacles[f]);if(!oe.length)return ae("\uCC45\uC0C1 \uC548\uCABD \uD1B5\uB85C\uB85C \uC870\uAE08 \uC774\uB3D9\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC\uBCF4\uC138\uC694.");C=oe,R={type:"document",id:U.id},g=!1,x=33,Q()}function q(U,oe=!1){ue(oe?"\uC0C8 \uBB38\uC11C\uB97C \uCC3E\uC558\uC5B4\uC694!":"\uC218\uC9D1\uD55C \uBB38\uC11C","DOCUMENT ARCHIVE"),j.innerHTML=`<div class="doc-cover"><small>HWASEONG SIA COMPANY</small><h3>${Xa(U.title)}</h3><p>${U.buildingName} \xB7 ${U.floor+1}F ${U.roomName}</p></div><div class="doc-detail"><p>${Xa(U.intro)}</p><ul>${U.steps.map(xe=>"<li>"+Xa(xe)+"</li>").join("")}</ul></div><div class="button-row"><button id="continue" class="primary">${oe?"\uACC4\uC18D \uCC3E\uC544\uBCF4\uAE30":"\uD0D0\uD5D8\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30"}</button><button id="archive-back" class="secondary">\uBB38\uC11C\uD568</button></div><p class="notice">\uAC8C\uC784\uC744 \uC704\uD55C \uAC00\uC0C1 \uBB38\uC11C\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD589\uC815 \uBB38\uC11C\uB098 \uBE44\uACF5\uAC1C \uC5C5\uBB34 \uC790\uB8CC\uAC00 \uC544\uB2D9\uB2C8\uB2E4.</p>`,Me("continue").onclick=ye,Me("archive-back").onclick=ge}function ee(U){return!u||_||U.floor!==f||Math.hypot(h.x-U.approach.x,h.z-U.approach.z)>2.3||!Ad(e,U.id)?!1:(C=[],R=null,U.mesh.visible=!1,Q(),L(),q(li.find(oe=>oe.id===U.id),!0),!0)}function ge(){ue("SIA \uBB38\uC11C\uD568","YOUR DOCUMENT COLLECTION");let U="all";j.innerHTML=`<div class="completion"><strong>${e.found.length}<small> / 48</small></strong><p>${e.found.length===48?"\uBAA8\uB4E0 \uBB38\uC11C\uB97C \uBAA8\uC558\uC5B4\uC694. SIA \uAE30\uB85D \uD0D0\uD5D8\uAC00\uAC00 \uB418\uC5C8\uC5B4\uC694!":"\uCC3E\uC740 \uBB38\uC11C\uB294 \uC5B8\uC81C\uB4E0 \uB2E4\uC2DC \uD3BC\uCCD0\uBCFC \uC218 \uC788\uC5B4\uC694."}</p></div><div class="tabs"><button class="active" data-filter="all">\uC804\uCCB4</button>${xs.map(xe=>`<button data-filter="${xe.id}">${xe.short}</button>`).join("")}</div><div id="archive-list"></div><p class="notice">\uC9C4\uD589 \uAE30\uB85D\uC740 \uD604\uC7AC \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uC790\uB3D9 \uC800\uC7A5\uB429\uB2C8\uB2E4.</p>`;function oe(){let xe=li.filter(de=>U==="all"||de.building===U);Me("archive-list").innerHTML=xe.map(de=>{let Ee=e.found.includes(de.id);return`<button class="doc-card ${Ee?"":"locked"}" data-document="${de.id}"><span class="doc-icon">${Ee?"\u25A4":"\u25C7"}</span><span><b>${Xa(de.title)}</b><small>${de.buildingName} \xB7 ${de.floor+1}F ${de.roomName} \xB7 ${Ee?"\uC218\uC9D1 \uC644\uB8CC":"\uC544\uC9C1 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694"}</small></span></button>`}).join(""),j.querySelectorAll("[data-document]").forEach(de=>de.onclick=()=>{let Ee=li.find(et=>et.id===de.dataset.document);e.found.includes(Ee.id)?q(Ee):ae(Ee.buildingName+" "+(Ee.floor+1)+"\uCE35 "+Ee.roomName+"\uC5D0\uC11C \uCC3E\uC544\uBCF4\uC138\uC694.")})}j.querySelectorAll("[data-filter]").forEach(xe=>xe.onclick=()=>{U=xe.dataset.filter,j.querySelectorAll("[data-filter]").forEach(de=>de.classList.toggle("active",de===xe)),oe()}),oe()}function Ne(){ue("\uB098\uC758 SIA \uD0D0\uD5D8","MENU & CONTROLS"),j.innerHTML='<div class="button-row"><button id="menu-buildings" class="primary">\uAC74\uBB3C \uCC3E\uAE30</button><button id="menu-archive" class="secondary">\uBB38\uC11C\uD568</button></div>'+[["\uC774\uB3D9","\uC870\uC791\uD310 \xB7 WASD \xB7 \uBC29\uD5A5\uD0A4"],["\uB2EC\uB9AC\uAE30","Shift \uD0A4"],["\uC785\uC7A5\xB7\uBB38\uC11C \uC218\uC9D1","\uC0B4\uD3B4\uBCF4\uAE30 \xB7 E \uD0A4"],["\uBB38\uC11C\uB85C \uAC78\uC5B4\uAC00\uAE30","\uBE5B\uB098\uB294 \uBB38\uC11C\uB098 \uC774\uB984 \uD074\uB9AD"],["\uBC29\uC73C\uB85C \uC774\uB3D9","\uBC29 \uB458\uB7EC\uBCF4\uAE30 \xB7 \uBB38 \uC774\uB984 \uD074\uB9AD"],["\uCE35 \uC774\uB3D9","\uC624\uB978\uCABD 1\u20133F \uBC84\uD2BC \xB7 \uC22B\uC790 \uD0A4"],["\uAC74\uBB3C \uC804\uCCB4 \uBCF4\uAE30","\uC624\uB978\uCABD \u25A5 \uBC84\uD2BC"],["\uBC14\uAE65\uC73C\uB85C \uB098\uAC00\uAE30","\u2197 \uBC16\uC73C\uB85C \uBC84\uD2BC"],["\uCE74\uBA54\uB77C","\uB4DC\uB798\uADF8 \uD68C\uC804 \xB7 \uB450 \uC190\uAC00\uB77D / \uD720 \uD655\uB300"]].map(([U,oe])=>`<div class="help-row"><b>${U}</b><span>${oe}</span></div>`).join("")+(s?"":'<p class="reduced-notice">\uD604\uC7AC \uD658\uACBD\uC5D0\uC11C\uB294 2D \uD654\uBA74\uC73C\uB85C \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4. \uC774\uB3D9\uACFC \uBB38\uC11C \uC218\uC9D1\uC740 \uADF8\uB300\uB85C \uC774\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.</p>')+'<p class="notice">\uD654\uC131 SIA \uCEF4\uD37C\uB2C8\uB294 \uAC00\uC0C1\uC758 \uBB38\uC11C \uD0D0\uD5D8 \uAC8C\uC784\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uC778\uBB3C\uC774\uB098 \uBE44\uACF5\uAC1C \uBB38\uC11C\uB97C \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p><p><a href="https://tkooya-09.github.io/#game">AI \uC791\uC5C5\uC2E4\uB85C \uB3CC\uC544\uAC00\uAE30 \u2197</a></p>',Me("menu-buildings").onclick=ze,Me("menu-archive").onclick=ge}function Re(){if(!y||m)return;if(_){be(f);return}if(!u){let xe=d.reduce((de,Ee)=>Math.hypot(de.point.x-h.x,de.point.z-h.z)<Math.hypot(Ee.point.x-h.x,Ee.point.z-h.z)?de:Ee);Math.hypot(h.x-xe.point.x,h.z-xe.point.z)<4?Te(xe):ze();return}let U=l.targets.filter(xe=>xe.floor===f&&!e.found.includes(xe.id));if(!U.length){ae("\uC774 \uCE35\uC758 \uBB38\uC11C\uB97C \uBAA8\uB450 \uCC3E\uC558\uC5B4\uC694. \uB2E4\uB978 \uCE35\uC744 \uB458\uB7EC\uBCF4\uC138\uC694.");return}let oe=U.reduce((xe,de)=>Math.hypot(xe.approach.x-h.x,xe.approach.z-h.z)<Math.hypot(de.approach.x-h.x,de.approach.z-h.z)?xe:de);z(oe)}Me("explore").onclick=()=>u?xt():ze(),Me("interact").onclick=Me("context-action").onclick=Re,Me("collection").onclick=Me("collection-top").onclick=ge,Me("menu").onclick=Ne,Me("exit").onclick=Ie,document.querySelectorAll("[data-floor]").forEach(U=>U.onclick=()=>be(Number(U.dataset.floor))),Me("all-floors").onclick=()=>{if(u){if(_){be(f);return}le(),C=[],R=null,_=!0,l.setFloor(f,!0),c.root.visible=!1,g=!1,x=innerWidth<600?115:88,A=.1,P=.6,_e(),s&&(s.shadowMap.needsUpdate=!0)}},Me("view").onclick=()=>{if(_)return be(f);g=!g,g?(x=u?innerWidth<600?82:65:innerWidth<600?310:220,A=0,P=1.2,K.set(0,0,-3)):(x=u?33:31,P=.95),_e()},Me("zoom-in").onclick=()=>x=Math.max(u?17:15,x*.8),Me("zoom-out").onclick=()=>x=Math.min(u?125:420,x*1.25);let Be=Td({canvas:Me("world"),isBlocked:()=>!y||m,onRotate:(U,oe)=>{A-=U*.004,P=Math.max(.45,Math.min(1.4,P+oe*.003))},isOverview:()=>g&&!u,onPan:(U,oe)=>{K.x=Math.max(-120,Math.min(120,K.x-U*x/innerHeight)),K.z=Math.max(-90,Math.min(90,K.z-oe*x/innerHeight))},getDistance:()=>x,setDistance:U=>x=Math.max(u?17:15,Math.min(u?125:420,U))}),Le=null;Me("world").addEventListener("pointerdown",U=>{Le={x:U.clientX,y:U.clientY,moved:!1}}),Me("world").addEventListener("pointermove",U=>{Le&&Math.hypot(U.clientX-Le.x,U.clientY-Le.y)>7&&(Le.moved=!0)}),Me("world").addEventListener("pointerup",U=>{if(!(!Le||Le.moved||Be.suppressClick||m||!y||_)){if(Le=null,!s){if(u&&Z){let oe=(U.clientX-Z.ox)/Z.s,xe=(U.clientY-Z.oy)/Z.s,de=l.targets.find(Ee=>Ee.floor===f&&!e.found.includes(Ee.id)&&Math.hypot(oe-Ee.x,xe-Ee.z)<2.5);de&&z(de)}return}F.set(U.clientX/innerWidth*2-1,-U.clientY/innerHeight*2+1),H.setFromCamera(F,i);for(let oe of H.intersectObjects((u?n:t).children,!0)){let xe=oe.object.userData.documentId,de=oe.object.userData.roomDoor,Ee=oe.object.userData.entryKeys?.[oe.instanceId]||oe.object.userData.entryKey;if(u&&xe){let et=l.targets.find(ke=>ke.id===xe);if(et){z(et);break}}if(u&&de){E(de);break}if(!u&&Ee){let et=d.find(ke=>ke.key===Ee);if(et){we(et);break}}}}});let $=null;function ht(U){let oe=Me("pad").getBoundingClientRect(),xe=U.clientX-oe.left-oe.width/2,de=U.clientY-oe.top-oe.height/2,Ee=oe.width*.33,et=Math.hypot(xe,de),ke=Math.min(1,Ee/(et||1));N.x=xe*ke/Ee,N.y=de*ke/Ee,Me("stick").style.transform=`translate(${xe*ke}px,${de*ke}px)`,C=[],R=null}Me("pad").onpointerdown=U=>{!y||m||_||($=U.pointerId,Me("pad").setPointerCapture(U.pointerId),ht(U))},Me("pad").onpointermove=U=>{U.pointerId===$&&ht(U)};function ln(){$=null,N.x=N.y=0,Me("stick").style.transform=""}Me("pad").onpointerup=Me("pad").onpointercancel=Me("pad").onlostpointercapture=ln,document.querySelectorAll("[data-move]").forEach(U=>{U.onkeydown=oe=>{(oe.key===" "||oe.key==="Enter")&&(oe.preventDefault(),me.add("arrow"+U.dataset.move))},U.onkeyup=U.onblur=()=>me.delete("arrow"+U.dataset.move)}),window.addEventListener("keydown",U=>{if(m||!y||U.target?.matches?.("input,textarea,select"))return;let oe=U.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," "].includes(oe)&&U.preventDefault(),me.add(oe),["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(oe)&&(C=[],R=null),U.repeat||(oe==="e"&&Re(),oe==="m"&&Me("view").click(),["1","2","3"].includes(oe)&&u&&be(Number(oe)-1))}),window.addEventListener("keyup",U=>me.delete(U.key.toLowerCase())),window.addEventListener("blur",le),document.addEventListener("visibilitychange",()=>{le(),O=0,y&&L()}),window.addEventListener("pagehide",()=>{y&&L()}),Me("start").onclick=()=>{y=!0,Me("welcome").hidden=!0,document.body.classList.remove("welcome");let U=d.find(xe=>xe.id===e.building),oe=e.floor;U?(Te(U),oe&&be(oe)):s||(g=!0,x=310,_e()),s||ae("\uC774 \uD658\uACBD\uC5D0\uC11C\uB294 2D \uD654\uBA74\uC73C\uB85C \uD0D0\uD5D8\uC744 \uC2DC\uC791\uD574\uC694.")};function _t(){i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),s?s.setSize(innerWidth,innerHeight,!1):(Me("world").width=innerWidth,Me("world").height=innerHeight)}window.addEventListener("resize",_t),_t(),Me("world").addEventListener("webglcontextlost",U=>{U.preventDefault(),M=!0,le(),ae("\uD654\uBA74\uC744 \uBCF5\uAD6C\uD558\uACE0 \uC788\uC5B4\uC694. \uC9C4\uD589 \uAE30\uB85D\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4.")}),Me("world").addEventListener("webglcontextrestored",()=>{M=!1,O=0,s&&(s.shadowMap.needsUpdate=!0)});function En(){if([...V,...X,...ne].forEach(de=>de.hidden=!0),!y||m)return;let U=[];function oe(de,Ee,et,ke,Ue,it){let Ve,pt;if(s){if(se.set(et,ke,Ue).project(i),se.z<-1||se.z>1)return;Ve=(se.x+1)*innerWidth/2,pt=(1-se.y)*innerHeight/2}else if(Z)if(u)Ve=Z.ox+et*Z.s,pt=Z.oy+Ue*Z.s;else{let B=wn(et,Ue);Ve=Z.ox+B.x*Z.s,pt=Z.oy+B.y*Z.s}else return;U.push({button:de,text:Ee,x:Ve,y:pt,priority:it})}u&&!_?(l.roomDoors.forEach((de,Ee)=>{de.floor===f&&oe(ne[Ee],yn.find(et=>et.id===de.room).name,de.x,5.6,de.z,2)}),l.targets.forEach((de,Ee)=>{de.floor===f&&!e.found.includes(de.id)&&(g||!s||Math.hypot(h.x-de.x,h.z-de.z)<19)&&oe(X[Ee],X[Ee].textContent,de.x,2.4,de.z,0)})):u||d.forEach((de,Ee)=>{(g||Math.hypot(h.x-de.point.x,h.z-de.point.z)<60)&&oe(V[Ee],de.name,de.point.x,9,de.point.z,0)}),U.sort((de,Ee)=>de.priority-Ee.priority);let xe=[{x:0,y:0,w:innerWidth,h:120},{x:0,y:120,w:innerWidth<600?250:315,h:118},{x:innerWidth-70,y:75,w:70,h:350}];for(let de of wd(U,innerWidth,innerHeight,{top:120,bottom:150,limit:8,exclude:xe}))de.button.hidden=!1,de.button.style.left=de.x+"px",de.button.style.top=de.y+"px",de.button.style.maxWidth=Math.max(de.w,100)+"px"}function _s(){let U=Me("world").getContext("2d");if(!U)return;let oe=innerWidth,xe=innerHeight;if(U.fillStyle="#dce6d8",U.fillRect(0,0,oe,xe),!u){let it=Math.min(oe/Ye.width,(xe-220)/Ye.height)*(310/x),Ve=wn(g?K.x:h.x,g?K.z:h.z),pt=oe/2-Ve.x*it,B=xe*.5-Ve.y*it;Z={s:it,ox:pt,oy:B},U.drawImage(o.groundCanvas,pt,B,Ye.width*it,Ye.height*it),d.forEach(re=>{U.fillStyle=re.color,U.fillRect(pt+re.point.mapX*it-5,B+re.point.mapY*it-5,10,10)});let Y=wn(h.x,h.z);Er(U,pt+Y.x*it,B+Y.y*it,9);return}if(_){Z=null;let it=Math.min((oe-80)/50,(xe-270)/95);for(let Ve=2;Ve>=0;Ve--){let pt=150+(2-Ve)*30*it;wr(U,Ve,it,oe/2,pt+13*it,!1)}return}let de=Math.min(oe/28,(xe-230)/27)*(33/x),Ee=g?0:h.x,et=g?0:h.z,ke=oe/2-Ee*de,Ue=xe*.56-et*de;Z={s:de,ox:ke,oy:Ue},wr(U,f,de,ke,Ue,!0),Er(U,ke+h.x*de,Ue+h.z*de,Math.max(8,de*.6))}function wr(U,oe,xe,de,Ee,et){U.save(),U.translate(de,Ee),U.scale(xe,xe),U.fillStyle="#b5c7bc",U.fillRect(-24,-13,48,27);for(let ke of yn.filter(Ue=>Ue.floor===oe)){let it=function(Ve,pt,B,Y){U.fillStyle="#c5cdca",U.fillRect(Ve-B/2+.2,pt-Y/2+.3,B,Y),U.fillStyle="#fffef8",U.fillRect(Ve-B/2,pt-Y/2,B,Y),U.strokeStyle="#a8b7af",U.lineWidth=.08,U.strokeRect(Ve-B/2,pt-Y/2,B,Y)},Ue=ke.side?12:-12;U.fillStyle="#f4f3e8",U.fillRect(Ue-11.8,-12.8,23.6,19.7),U.fillStyle=ke.color,U.fillRect(Ue-11.8,-12.8,23.6,.35),U.strokeStyle="#dbdfd5",U.lineWidth=.04;for(let Ve=Ue-12;Ve<=Ue+12;Ve+=3)U.beginPath(),U.moveTo(Ve,-13),U.lineTo(Ve,7),U.stroke();for(let Ve=-13;Ve<=7;Ve+=3)U.beginPath(),U.moveTo(Ue-12,Ve),U.lineTo(Ue+12,Ve),U.stroke();if(U.fillStyle=ke.color,U.fillRect(Ue-12,6.8,10,.3),U.fillRect(Ue+2,6.8,10,.3),ke.id==="meeting"){it(Ue-5,-4,2,10),it(Ue+5,-4,2,10),it(Ue,-9,12,2),U.fillStyle="#394b4d";for(let Ve of[-7,-4,-1])U.fillRect(Ue-7.5,Ve-.6,1,1.2),U.fillRect(Ue+6.5,Ve-.6,1,1.2);for(let Ve of[-3,0,3])U.fillRect(Ue+Ve-.5,-11.5,1,1.1);U.fillStyle="#a7c1ba",U.fillRect(Ue+7,-10,4,2),U.fillStyle="#e6f0e5",U.fillRect(Ue+7.2,-9.8,3.6,1.5),U.fillStyle="#b4a380",U.fillRect(Ue-11.4,1.4,3.6,1.2)}else it(Ue-3,-3,5,2),it(Ue+5,-6,4.2,2),U.fillStyle="#304c50",U.fillRect(Ue-4,-3.8,1.8,.8),U.fillRect(Ue+4,-6.8,1.8,.8),U.fillRect(Ue-3.5,-5.5,1,1.2),U.fillRect(Ue+4.5,-8.5,1,1.2),U.fillStyle="#baab8e",U.fillRect(Ue-11.3,-9.6,3.6,1.2),U.fillRect(Ue+7.7,1.4,3.6,1.2);U.fillStyle="#7eaa82",U.beginPath(),U.arc(Ue-9,4,.65,0,Math.PI*2),U.fill(),U.fillStyle="#496a5d",U.textAlign="center",U.font="1.1px sans-serif",U.fillText(oe+1+"F \xB7 "+ke.name,Ue,-11.8)}if(U.fillStyle="#e4e9df",U.fillRect(-24,7,48,7),U.fillStyle="#91b5a2",U.fillRect(-1.8,9.4,3.6,3.2),U.fillStyle="#416356",U.font="1.2px sans-serif",U.textAlign="center",U.fillText("\u2195 "+(oe+1)+"F",0,11.3),et)for(let ke of l.targets.filter(Ue=>Ue.floor===oe&&!e.found.includes(Ue.id)))U.fillStyle="#e0b75d",U.beginPath(),U.arc(ke.x,ke.z,1+.1*Math.sin(S*3),0,Math.PI*2),U.fill(),U.fillStyle="#fff8dc",U.fillRect(ke.x-.45,ke.z-.4,.9,.8),U.strokeStyle="#bd9650",U.lineWidth=.08,U.strokeRect(ke.x-.45,ke.z-.4,.9,.8);U.restore()}function Er(U,oe,xe,de){U.fillStyle="#476f6940",U.beginPath(),U.ellipse(oe,xe+de*.8,de*.8,de*.35,0,0,Math.PI*2),U.fill(),U.fillStyle="#f7c74a",U.strokeStyle="#fff5cf",U.lineWidth=2,U.beginPath();for(let Ee=0;Ee<10;Ee++){let et=Ee*Math.PI/5-Math.PI/2,ke=Ee%2?de*.76:de*1.12;Ee?U.lineTo(oe+Math.cos(et)*ke,xe+Math.sin(et)*ke):U.moveTo(oe+Math.cos(et)*ke,xe+Math.sin(et)*ke)}U.closePath(),U.fill(),U.stroke(),U.fillStyle="#735836";for(let Ee of[-1,1])U.beginPath(),U.arc(oe+Ee*de*.25,xe,de*.09,0,Math.PI*2),U.fill()}function Ar(U){requestAnimationFrame(Ar);let oe=O?Math.min(.05,Math.max(0,(U-O)/1e3)):0;if(O=U,M||document.hidden)return;S+=oe;let xe=!1;if(y&&!m&&!_){let ke=N.x+(me.has("d")||me.has("arrowright")?1:0)-(me.has("a")||me.has("arrowleft")?1:0),Ue=N.y+(me.has("s")||me.has("arrowdown")?1:0)-(me.has("w")||me.has("arrowup")?1:0),it=Math.hypot(ke,Ue),Ve=0,pt=0,B=u?me.has("shift")?6:4.2:me.has("shift")?8:5.5;if(it>.04){it>1&&(ke/=it,Ue/=it);let Y=!s||g?0:A;Ve=(ke*Math.cos(Y)+Ue*Math.sin(Y))*B*oe,pt=(-ke*Math.sin(Y)+Ue*Math.cos(Y))*B*oe,xe=!0}else if(C.length){let Y=C[0],re=Math.hypot(Y.x-h.x,Y.z-h.z),pe=Math.min(re,B*oe);re>.001&&(Ve=(Y.x-h.x)/re*pe,pt=(Y.z-h.z)/re*pe,xe=!0),re<=B*oe+.01&&C.shift()}if(xe){let Y={x:h.x,z:h.z};ju(h,Ve,pt,u?(re,pe)=>l.allowed(re,pe,f):o.allowed),c.body.rotation.y=Math.atan2(Ve,pt),T+=oe*8,R&&Math.hypot(h.x-Y.x,h.z-Y.z)<1e-4&&oe>0&&(C=[],R=null,ae("\uD1B5\uB85C\uB97C \uC0B4\uD3B4\uBCF4\uACE0 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."))}if(R&&!C.length){let Y=R;if(R=null,Y.type==="document"){let re=l.targets.find(pe=>pe.id===Y.id);re&&ee(re)}Q()}if(w+=oe,b+=oe,w>.2)if(w=0,ie(),Me("context-action").hidden=!0,u)v=l.targets.filter(Y=>Y.floor===f&&!e.found.includes(Y.id)).sort((Y,re)=>Math.hypot(Y.approach.x-h.x,Y.approach.z-h.z)-Math.hypot(re.approach.x-h.x,re.approach.z-h.z))[0],v&&Math.hypot(v.approach.x-h.x,v.approach.z-h.z)<2.3&&(Me("context-action").hidden=!1,Me("context-action").textContent="\u25A4 \uBB38\uC11C \uCC3E\uAE30 \xB7 E");else{let Y=d.find(re=>Math.hypot(h.x-re.point.x,h.z-re.point.z)<4);Y&&(Me("context-action").hidden=!1,Me("context-action").textContent=Y.name+" \uB4E4\uC5B4\uAC00\uAE30 \xB7 E")}b>4&&(b=0,L())}c.animate(S,xe,T,!1,!1),u?l.animate(S):o.animate(S,matchMedia("(prefers-reduced-motion: reduce)").matches);let de=h.x,Ee=h.z,et=1;y?(_?(de=0,Ee=0,et=9):g&&(de=u?0:K.x,Ee=u?0:K.z,et=0),i.position.set(de+Math.sin(A)*Math.cos(P)*x,et+Math.sin(P)*x,Ee+Math.cos(A)*Math.cos(P)*x),i.lookAt(de,et,Ee)):(de=d[0].point.x,Ee=d[0].point.z-4,et=0,i.position.set(de+45,75,Ee+50),i.lookAt(de,0,Ee)),i.updateMatrixWorld(),u||o.visibility.update(i.position,{x:h.x,y:1,z:h.z},oe),s?s.render(u?n:t,i):_s(),En()}s&&(s.shadowMap.needsUpdate=!0),Q(),ie(),Me("start").disabled=!1,Me("start").textContent=e.found.length?"\uC774\uC5B4\uC11C \uD0D0\uD5D8\uD558\uAE30 \u2192":"\uCF54\uB9AC\uC694\uC640 \uCD9C\uADFC\uD558\uAE30 \u2192",requestAnimationFrame(Ar)}})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
