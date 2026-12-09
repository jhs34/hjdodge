(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="174",gc=0,yo=1,_c=2,Pl=1,xc=2,Pn=3,Kn=0,Ze=1,qe=2,Yn=0,Xi=1,vo=2,So=3,Mo=4,yc=5,hi=100,vc=101,Sc=102,Mc=103,Tc=104,bc=200,Ec=201,wc=202,Ac=203,ta=204,ea=205,Rc=206,Pc=207,Cc=208,Ic=209,Lc=210,Dc=211,Uc=212,Nc=213,Fc=214,na=0,ia=1,sa=2,Ki=3,ra=4,aa=5,oa=6,la=7,Va=0,Bc=1,Oc=2,qn=0,kc=1,zc=2,Gc=3,Cl=4,Vc=5,Hc=6,Wc=7,Il=300,$i=301,ji=302,ca=303,ha=304,pr=306,Ss=1e3,ui=1001,da=1002,fn=1003,Xc=1004,Is=1005,Sn=1006,yr=1007,fi=1008,Un=1009,Ll=1010,Dl=1011,Ms=1012,Ha=1013,pi=1014,In=1015,bs=1016,Wa=1017,Xa=1018,Ji=1020,Ul=35902,Nl=1021,Fl=1022,un=1023,Bl=1024,Ol=1025,Yi=1026,Qi=1027,kl=1028,Ya=1029,zl=1030,qa=1031,Za=1033,nr=33776,ir=33777,sr=33778,rr=33779,ua=35840,fa=35841,pa=35842,ma=35843,ga=36196,_a=37492,xa=37496,ya=37808,va=37809,Sa=37810,Ma=37811,Ta=37812,ba=37813,Ea=37814,wa=37815,Aa=37816,Ra=37817,Pa=37818,Ca=37819,Ia=37820,La=37821,ar=36492,Da=36494,Ua=36495,Gl=36283,Na=36284,Fa=36285,Ba=36286,Yc=3200,qc=3201,Vl=0,Zc=1,Xn="",Ne="srgb",ts="srgb-linear",hr="linear",re="srgb",Si=7680,To=519,Kc=512,$c=513,jc=514,Hl=515,Jc=516,Qc=517,th=518,eh=519,Oa=35044,bo="300 es",Ln=2e3,dr=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vr=Math.PI/180,ur=180/Math.PI;function Zn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[s&255]+De[s>>8&255]+De[s>>16&255]+De[s>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function nh(s,t){return(s%t+t)%t}function Sr(s,t,e){return(1-e)*s+e*t}function yn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,i,r,a,o,l,h){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h)}set(t,e,n,i,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],p=n[2],f=n[5],g=n[8],_=i[0],m=i[3],u=i[6],E=i[1],b=i[4],S=i[7],L=i[2],w=i[5],A=i[8];return r[0]=a*_+o*E+l*L,r[3]=a*m+o*b+l*w,r[6]=a*u+o*S+l*A,r[1]=h*_+c*E+d*L,r[4]=h*m+c*b+d*w,r[7]=h*u+c*S+d*A,r[2]=p*_+f*E+g*L,r[5]=p*m+f*b+g*w,r[8]=p*u+f*S+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,p=o*l-c*r,f=h*r-a*l,g=e*d+n*p+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*h-c*n)*_,t[2]=(o*n-i*a)*_,t[3]=p*_,t[4]=(c*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Mr.makeScale(t,e)),this}rotate(t){return this.premultiply(Mr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Mr=new Ot;function Wl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ts(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ih(){const s=Ts("canvas");return s.style.display="block",s}const Eo={};function oi(s){s in Eo||(Eo[s]=!0,console.warn(s))}function sh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function rh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ah(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const wo=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ao=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oh(){const s={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?hr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ts]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:wo,fromXYZ:Ao,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:re,toXYZ:wo,fromXYZ:Ao,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),s}const Qt=oh();function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Mi;class lh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=Ts("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ts("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ch=0;class Ka{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Tr(i[a].image)):r.push(Tr(i[a]))}else r=Tr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Tr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hh=0;class Be extends ns{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=ui,i=ui,r=Sn,a=fi,o=un,l=Un,h=Be.DEFAULT_ANISOTROPY,c=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Zn(),this.name="",this.source=new Ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Il;Be.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,h=l[0],c=l[4],d=l[8],p=l[1],f=l[5],g=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(c-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(h+1)/2,S=(f+1)/2,L=(u+1)/2,w=(c+p)/4,A=(d+_)/4,U=(g+m)/4;return b>S&&b>L?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=w/n,r=A/n):S>L?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=w/i,r=U/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=A/r,i=U/r),this.set(n,i,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-c)*(p-c));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(p-c)/E,this.w=Math.acos((h+f+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dh extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ka(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends dh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xl extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class uh extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Es{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],d=n[i+3];const p=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==p||h!==f||c!==g){let m=1-o;const u=l*p+h*f+c*g+d*_,E=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){const L=Math.sqrt(b),w=Math.atan2(L,u*E);m=Math.sin(m*w)/L,o=Math.sin(o*w)/L}const S=o*E;if(l=l*m+p*S,h=h*m+f*S,c=c*m+g*S,d=d*m+_*S,m===1-o){const L=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=L,h*=L,c*=L,d*=L}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],d=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+c*d+l*f-h*p,t[e+1]=l*g+c*p+h*d-o*f,t[e+2]=h*g+c*f+o*p-l*d,t[e+3]=c*g-o*d-l*p-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),d=o(r/2),p=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=p*c*d+h*f*g,this._y=h*f*d-p*c*g,this._z=h*c*g+p*f*d,this._w=h*c*d-p*f*g;break;case"YXZ":this._x=p*c*d+h*f*g,this._y=h*f*d-p*c*g,this._z=h*c*g-p*f*d,this._w=h*c*d+p*f*g;break;case"ZXY":this._x=p*c*d-h*f*g,this._y=h*f*d+p*c*g,this._z=h*c*g+p*f*d,this._w=h*c*d-p*f*g;break;case"ZYX":this._x=p*c*d-h*f*g,this._y=h*f*d+p*c*g,this._z=h*c*g-p*f*d,this._w=h*c*d+p*f*g;break;case"YZX":this._x=p*c*d+h*f*g,this._y=h*f*d+p*c*g,this._z=h*c*g-p*f*d,this._w=h*c*d-p*f*g;break;case"XZY":this._x=p*c*d-h*f*g,this._y=h*f*d-p*c*g,this._z=h*c*g+p*f*d,this._w=h*c*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],p=n+o+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+h)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ro.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ro.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),c=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=i+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return br.copy(this).projectOnVector(t),this.sub(br)}reflect(t){return this.sub(br.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const br=new B,Ro=new Es;class ws{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Ds.subVectors(this.max,hs),Ti.subVectors(t.a,hs),bi.subVectors(t.b,hs),Ei.subVectors(t.c,hs),kn.subVectors(bi,Ti),zn.subVectors(Ei,bi),Jn.subVectors(Ti,Ei);let e=[0,-kn.z,kn.y,0,-zn.z,zn.y,0,-Jn.z,Jn.y,kn.z,0,-kn.x,zn.z,0,-zn.x,Jn.z,0,-Jn.x,-kn.y,kn.x,0,-zn.y,zn.x,0,-Jn.y,Jn.x,0];return!Er(e,Ti,bi,Ei,Ds)||(e=[1,0,0,0,1,0,0,0,1],!Er(e,Ti,bi,Ei,Ds))?!1:(Us.crossVectors(kn,zn),e=[Us.x,Us.y,Us.z],Er(e,Ti,bi,Ei,Ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new B,new B,new B,new B,new B,new B,new B,new B],cn=new B,Ls=new ws,Ti=new B,bi=new B,Ei=new B,kn=new B,zn=new B,Jn=new B,hs=new B,Ds=new B,Us=new B,Qn=new B;function Er(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Qn.fromArray(s,r);const o=i.x*Math.abs(Qn.x)+i.y*Math.abs(Qn.y)+i.z*Math.abs(Qn.z),l=t.dot(Qn),h=e.dot(Qn),c=n.dot(Qn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const fh=new ws,ds=new B,wr=new B;class $a{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(wr)),this.expandByPoint(ds.copy(t.center).sub(wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new B,Ar=new B,Ns=new B,Gn=new B,Rr=new B,Fs=new B,Pr=new B;class ph{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ar.copy(t).add(e).multiplyScalar(.5),Ns.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Ar);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ns),o=Gn.dot(this.direction),l=-Gn.dot(Ns),h=Gn.lengthSq(),c=Math.abs(1-a*a);let d,p,f,g;if(c>0)if(d=a*l-o,p=a*o-l,g=r*c,d>=0)if(p>=-g)if(p<=g){const _=1/c;d*=_,p*=_,f=d*(d+a*p+2*o)+p*(a*d+p+2*l)+h}else p=r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+h;else p=-r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+h;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+h):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+h):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+h);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ar).addScaledVector(Ns,p),f}intersectSphere(t,e){En.subVectors(t.center,this.origin);const n=En.dot(this.direction),i=En.dot(En)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,i=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,i=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,a=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,a=(t.min.y-p.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,i,r){Rr.subVectors(e,t),Fs.subVectors(n,t),Pr.crossVectors(Rr,Fs);let a=this.direction.dot(Pr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gn.subVectors(this.origin,t);const l=o*this.direction.dot(Fs.crossVectors(Gn,Fs));if(l<0)return null;const h=o*this.direction.dot(Rr.cross(Gn));if(h<0||l+h>a)return null;const c=-o*Gn.dot(Pr);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,i,r,a,o,l,h,c,d,p,f,g,_,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h,c,d,p,f,g,_,m)}set(t,e,n,i,r,a,o,l,h,c,d,p,f,g,_,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=h,u[6]=c,u[10]=d,u[14]=p,u[3]=f,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const p=a*c,f=a*d,g=o*c,_=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+g*h,e[5]=p-_*h,e[9]=-o*l,e[2]=_-p*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){const p=l*c,f=l*d,g=h*c,_=h*d;e[0]=p+_*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=f*o-g,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*c,f=l*d,g=h*c,_=h*d;e[0]=p-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*c,e[9]=_-p*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*c,f=a*d,g=o*c,_=o*d;e[0]=l*c,e[4]=g*h-f,e[8]=p*h+_,e[1]=l*d,e[5]=_*h+p,e[9]=f*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,f=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=_-p*d,e[8]=g*d+f,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*d+g,e[10]=p-_*d}else if(t.order==="XZY"){const p=a*l,f=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=p*d+_,e[5]=a*c,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*c,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mh,t,gh)}lookAt(t,e,n){const i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Vn.crossVectors(n,$e),Vn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Vn.crossVectors(n,$e)),Vn.normalize(),Bs.crossVectors($e,Vn),i[0]=Vn.x,i[4]=Bs.x,i[8]=$e.x,i[1]=Vn.y,i[5]=Bs.y,i[9]=$e.y,i[2]=Vn.z,i[6]=Bs.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],p=n[9],f=n[13],g=n[2],_=n[6],m=n[10],u=n[14],E=n[3],b=n[7],S=n[11],L=n[15],w=i[0],A=i[4],U=i[8],M=i[12],v=i[1],C=i[5],H=i[9],P=i[13],F=i[2],z=i[6],V=i[10],$=i[14],W=i[3],ct=i[7],mt=i[11],wt=i[15];return r[0]=a*w+o*v+l*F+h*W,r[4]=a*A+o*C+l*z+h*ct,r[8]=a*U+o*H+l*V+h*mt,r[12]=a*M+o*P+l*$+h*wt,r[1]=c*w+d*v+p*F+f*W,r[5]=c*A+d*C+p*z+f*ct,r[9]=c*U+d*H+p*V+f*mt,r[13]=c*M+d*P+p*$+f*wt,r[2]=g*w+_*v+m*F+u*W,r[6]=g*A+_*C+m*z+u*ct,r[10]=g*U+_*H+m*V+u*mt,r[14]=g*M+_*P+m*$+u*wt,r[3]=E*w+b*v+S*F+L*W,r[7]=E*A+b*C+S*z+L*ct,r[11]=E*U+b*H+S*V+L*mt,r[15]=E*M+b*P+S*$+L*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],p=t[10],f=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+r*l*d-i*h*d-r*o*p+n*h*p+i*o*f-n*l*f)+_*(+e*l*f-e*h*p+r*a*p-i*a*f+i*h*c-r*l*c)+m*(+e*h*d-e*o*f-r*a*d+n*a*f+r*o*c-n*h*c)+u*(-i*o*c-e*l*d+e*o*p+i*a*d-n*a*p+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],p=t[10],f=t[11],g=t[12],_=t[13],m=t[14],u=t[15],E=d*m*h-_*p*h+_*l*f-o*m*f-d*l*u+o*p*u,b=g*p*h-c*m*h-g*l*f+a*m*f+c*l*u-a*p*u,S=c*_*h-g*d*h+g*o*f-a*_*f-c*o*u+a*d*u,L=g*d*l-c*_*l-g*o*p+a*_*p+c*o*m-a*d*m,w=e*E+n*b+i*S+r*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=E*A,t[1]=(_*p*r-d*m*r-_*i*f+n*m*f+d*i*u-n*p*u)*A,t[2]=(o*m*r-_*l*r+_*i*h-n*m*h-o*i*u+n*l*u)*A,t[3]=(d*l*r-o*p*r-d*i*h+n*p*h+o*i*f-n*l*f)*A,t[4]=b*A,t[5]=(c*m*r-g*p*r+g*i*f-e*m*f-c*i*u+e*p*u)*A,t[6]=(g*l*r-a*m*r-g*i*h+e*m*h+a*i*u-e*l*u)*A,t[7]=(a*p*r-c*l*r+c*i*h-e*p*h-a*i*f+e*l*f)*A,t[8]=S*A,t[9]=(g*d*r-c*_*r-g*n*f+e*_*f+c*n*u-e*d*u)*A,t[10]=(a*_*r-g*o*r+g*n*h-e*_*h-a*n*u+e*o*u)*A,t[11]=(c*o*r-a*d*r-c*n*h+e*d*h+a*n*f-e*o*f)*A,t[12]=L*A,t[13]=(c*_*i-g*d*i+g*n*p-e*_*p-c*n*m+e*d*m)*A,t[14]=(g*o*i-a*_*i-g*n*l+e*_*l+a*n*m-e*o*m)*A,t[15]=(a*d*i-c*o*i+c*n*l-e*d*l-a*n*p+e*o*p)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,p=r*h,f=r*c,g=r*d,_=a*c,m=a*d,u=o*d,E=l*h,b=l*c,S=l*d,L=n.x,w=n.y,A=n.z;return i[0]=(1-(_+u))*L,i[1]=(f+S)*L,i[2]=(g-b)*L,i[3]=0,i[4]=(f-S)*w,i[5]=(1-(p+u))*w,i[6]=(m+E)*w,i[7]=0,i[8]=(g+b)*A,i[9]=(m-E)*A,i[10]=(1-(p+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=wi.set(i[0],i[1],i[2]).length();const a=wi.set(i[4],i[5],i[6]).length(),o=wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);const h=1/r,c=1/a,d=1/o;return hn.elements[0]*=h,hn.elements[1]*=h,hn.elements[2]*=h,hn.elements[4]*=c,hn.elements[5]*=c,hn.elements[6]*=c,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Ln){const l=this.elements,h=2*r/(e-t),c=2*r/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i);let f,g;if(o===Ln)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===dr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Ln){const l=this.elements,h=1/(e-t),c=1/(n-i),d=1/(a-r),p=(e+t)*h,f=(n+i)*c;let g,_;if(o===Ln)g=(a+r)*d,_=-2*d;else if(o===dr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new B,hn=new me,mh=new B(0,0,0),gh=new B(1,1,1),Vn=new B,Bs=new B,$e=new B,Po=new me,Co=new Es;class Mn{constructor(t=0,e=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],d=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Po.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Po,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Co.setFromEuler(this),this.setFromQuaternion(Co,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Yl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _h=0;const Io=new B,Ai=new Es,wn=new me,Os=new B,us=new B,xh=new B,yh=new Es,Lo=new B(1,0,0),Do=new B(0,1,0),Uo=new B(0,0,1),No={type:"added"},vh={type:"removed"},Ri={type:"childadded",child:null},Cr={type:"childremoved",child:null};class be extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new B,e=new Mn,n=new Es,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new Ot}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(Lo,t)}rotateY(t){return this.rotateOnAxis(Do,t)}rotateZ(t){return this.rotateOnAxis(Uo,t)}translateOnAxis(t,e){return Io.copy(t).applyQuaternion(this.quaternion),this.position.add(Io.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lo,t)}translateY(t){return this.translateOnAxis(Do,t)}translateZ(t){return this.translateOnAxis(Uo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Os.copy(t):Os.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(us,Os,this.up):wn.lookAt(Os,us,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),Ai.setFromRotationMatrix(wn),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(No),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vh),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(No),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,xh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,yh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}be.DEFAULT_UP=new B(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new B,An=new B,Ir=new B,Rn=new B,Pi=new B,Ci=new B,Fo=new B,Lr=new B,Dr=new B,Ur=new B,Nr=new oe,Fr=new oe,Br=new oe;class rn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){dn.subVectors(i,e),An.subVectors(n,e),Ir.subVectors(t,e);const a=dn.dot(dn),o=dn.dot(An),l=dn.dot(Ir),h=An.dot(An),c=An.dot(Ir),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;const p=1/d,f=(h*l-o*c)*p,g=(a*c-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Nr.setScalar(0),Fr.setScalar(0),Br.setScalar(0),Nr.fromBufferAttribute(t,e),Fr.fromBufferAttribute(t,n),Br.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Nr,r.x),a.addScaledVector(Fr,r.y),a.addScaledVector(Br,r.z),a}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),An.subVectors(t,e),dn.cross(An).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),dn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Pi.subVectors(i,n),Ci.subVectors(r,n),Lr.subVectors(t,n);const l=Pi.dot(Lr),h=Ci.dot(Lr);if(l<=0&&h<=0)return e.copy(n);Dr.subVectors(t,i);const c=Pi.dot(Dr),d=Ci.dot(Dr);if(c>=0&&d<=c)return e.copy(i);const p=l*d-c*h;if(p<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Pi,a);Ur.subVectors(t,r);const f=Pi.dot(Ur),g=Ci.dot(Ur);if(g>=0&&f<=g)return e.copy(r);const _=f*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(Ci,o);const m=c*g-f*d;if(m<=0&&d-c>=0&&f-g>=0)return Fo.subVectors(r,i),o=(d-c)/(d-c+(f-g)),e.copy(i).addScaledVector(Fo,o);const u=1/(m+_+p);return a=_*u,o=p*u,e.copy(n).addScaledVector(Pi,a).addScaledVector(Ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Or(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=nh(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Or(a,r,t+1/3),this.g=Or(a,r,t),this.b=Or(a,r,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=ql[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Qt.fromWorkingColorSpace(Ue.copy(this),t),Math.round($t(Ue.r*255,0,255))*65536+Math.round($t(Ue.g*255,0,255))*256+Math.round($t(Ue.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,i=Ue.g,r=Ue.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Ne){Qt.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,i=Ue.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ks);const n=Sr(Hn.h,ks.h,e),i=Sr(Hn.s,ks.s,e),r=Sr(Hn.l,ks.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Zt;Zt.NAMES=ql;let Sh=0;class is extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Xi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=To,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==To&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class te extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new B,zs=new Gt;let Mh=0;class an{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zs.fromBufferAttribute(this,e),zs.applyMatrix3(t),this.setXY(e,zs.x,zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oa&&(t.usage=this.usage),t}}class Zl extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kl extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Th=0;const nn=new me,kr=new be,Ii=new B,je=new ws,fs=new ws,Ce=new B;class tn extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?Kl:Zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return kr.lookAt(t),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $a);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(je.min,fs.min),je.expandByPoint(Ce),Ce.addVectors(je.max,fs.max),je.expandByPoint(Ce)):(je.expandByPoint(fs.min),je.expandByPoint(fs.max))}je.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ce.fromBufferAttribute(o,h),l&&(Ii.fromBufferAttribute(t,h),Ce.add(Ii)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new B,l[U]=new B;const h=new B,c=new B,d=new B,p=new Gt,f=new Gt,g=new Gt,_=new B,m=new B;function u(U,M,v){h.fromBufferAttribute(n,U),c.fromBufferAttribute(n,M),d.fromBufferAttribute(n,v),p.fromBufferAttribute(r,U),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),c.sub(h),d.sub(h),f.sub(p),g.sub(p);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(C),o[U].add(_),o[M].add(_),o[v].add(_),l[U].add(m),l[M].add(m),l[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,M=E.length;U<M;++U){const v=E[U],C=v.start,H=v.count;for(let P=C,F=C+H;P<F;P+=3)u(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const b=new B,S=new B,L=new B,w=new B;function A(U){L.fromBufferAttribute(i,U),w.copy(L);const M=o[U];b.copy(M),b.sub(L.multiplyScalar(L.dot(M))).normalize(),S.crossVectors(w,M);const C=S.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,C)}for(let U=0,M=E.length;U<M;++U){const v=E[U],C=v.start,H=v.count;for(let P=C,F=C+H;P<F;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const i=new B,r=new B,a=new B,o=new B,l=new B,h=new B,c=new B,d=new B;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),c.subVectors(a,r),d.subVectors(i,r),c.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),c.subVectors(a,r),d.subVectors(i,r),c.cross(d),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,d=o.normalized,p=new h.constructor(l.length*c);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*c;for(let u=0;u<c;u++)p[g++]=h[f++]}return new an(p,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){const p=h[c],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,p=h.length;d<p;d++){const f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],d=r[h];for(let p=0,f=d.length;p<f;p++)c.push(d[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bo=new me,ti=new ph,Gs=new $a,Oo=new B,Vs=new B,Hs=new B,Ws=new B,zr=new B,Xs=new B,ko=new B,Ys=new B;class at extends be{constructor(t=new tn,e=new te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Xs.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],d=r[l];c!==0&&(zr.fromBufferAttribute(d,t),a?Xs.addScaledVector(zr,c):Xs.addScaledVector(zr.sub(e),c))}e.add(Xs)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Gs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Gs,Oo)===null||ti.origin.distanceToSquared(Oo)>(t.far-t.near)**2))&&(Bo.copy(r).invert(),ti.copy(t.ray).applyMatrix4(Bo),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],u=a[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,L=b;S<L;S+=3){const w=o.getX(S),A=o.getX(S+1),U=o.getX(S+2);i=qs(this,u,t,n,h,c,d,w,A,U),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const E=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);i=qs(this,a,t,n,h,c,d,E,b,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],u=a[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,L=b;S<L;S+=3){const w=S,A=S+1,U=S+2;i=qs(this,u,t,n,h,c,d,w,A,U),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const E=m,b=m+1,S=m+2;i=qs(this,a,t,n,h,c,d,E,b,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function bh(s,t,e,n,i,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Kn,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Ys);return h<e.near||h>e.far?null:{distance:h,point:Ys.clone(),object:s}}function qs(s,t,e,n,i,r,a,o,l,h){s.getVertexPosition(o,Vs),s.getVertexPosition(l,Hs),s.getVertexPosition(h,Ws);const c=bh(s,t,e,n,Vs,Hs,Ws,ko);if(c){const d=new B;rn.getBarycoord(ko,Vs,Hs,Ws,d),i&&(c.uv=rn.getInterpolatedAttribute(i,o,l,h,d,new Gt)),r&&(c.uv1=rn.getInterpolatedAttribute(r,o,l,h,d,new Gt)),a&&(c.normal=rn.getInterpolatedAttribute(a,o,l,h,d,new B),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const p={a:o,b:l,c:h,normal:new B,materialIndex:0};rn.getNormal(Vs,Hs,Ws,p.normal),c.face=p,c.barycoord=d}return c}class pe extends tn{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],d=[];let p=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(d,2));function g(_,m,u,E,b,S,L,w,A,U,M){const v=S/A,C=L/U,H=S/2,P=L/2,F=w/2,z=A+1,V=U+1;let $=0,W=0;const ct=new B;for(let mt=0;mt<V;mt++){const wt=mt*C-P;for(let kt=0;kt<z;kt++){const ee=kt*v-H;ct[_]=ee*E,ct[m]=wt*b,ct[u]=F,h.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[u]=w>0?1:-1,c.push(ct.x,ct.y,ct.z),d.push(kt/A),d.push(1-mt/U),$+=1}}for(let mt=0;mt<U;mt++)for(let wt=0;wt<A;wt++){const kt=p+wt+z*mt,ee=p+wt+z*(mt+1),q=p+(wt+1)+z*(mt+1),rt=p+(wt+1)+z*mt;l.push(kt,ee,rt),l.push(ee,q,rt),W+=6}o.addGroup(f,W,M),f+=W,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function es(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(s){const t={};for(let e=0;e<s.length;e++){const n=es(s[e]);for(const i in n)t[i]=n[i]}return t}function Eh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $l(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const wh={clone:es,merge:He};var Ah=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ah,this.fragmentShader=Rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Eh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jl extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new B,zo=new Gt,Go=new Gt;class Ye extends jl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,zo,Go),e.subVectors(Go,zo)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Di=1;class Ph extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ye(Li,Di,t,e);i.layers=this.layers,this.add(i);const r=new Ye(Li,Di,t,e);r.layers=this.layers,this.add(r);const a=new Ye(Li,Di,t,e);a.layers=this.layers,this.add(a);const o=new Ye(Li,Di,t,e);o.layers=this.layers,this.add(o);const l=new Ye(Li,Di,t,e);l.layers=this.layers,this.add(l);const h=new Ye(Li,Di,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(d,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jl extends Be{constructor(t,e,n,i,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ch extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pe(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Yn});r.uniforms.tEquirect.value=e;const a=new at(i,r),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=Sn),new Ph(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Ft extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ih={type:"move"};class Gr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),u=this._getHandJoint(h,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&p>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ih)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ja{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new ja(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Lh extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Dh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oa,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new B;class fr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ql extends is{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ui;const ps=new B,Ni=new B,Fi=new B,Bi=new Gt,ms=new Gt,tc=new me,Zs=new B,gs=new B,Ks=new B,Vo=new Gt,Vr=new Gt,Ho=new Gt;class Wo extends be{constructor(t=new Ql){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new tn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dh(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new fr(n,3,0,!1)),Ui.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new Gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),tc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;$s(Zs.set(-.5,-.5,0),Fi,a,Ni,i,r),$s(gs.set(.5,-.5,0),Fi,a,Ni,i,r),$s(Ks.set(.5,.5,0),Fi,a,Ni,i,r),Vo.set(0,0),Vr.set(1,0),Ho.set(1,1);let o=t.ray.intersectTriangle(Zs,gs,Ks,!1,ps);if(o===null&&($s(gs.set(-.5,.5,0),Fi,a,Ni,i,r),Vr.set(0,1),o=t.ray.intersectTriangle(Zs,Ks,gs,!1,ps),o===null))return;const l=t.ray.origin.distanceTo(ps);l<t.near||l>t.far||e.push({distance:l,point:ps.clone(),uv:rn.getInterpolation(ps,Zs,gs,Ks,Vo,Vr,Ho,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function $s(s,t,e,n,i,r){Bi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ms.x=r*Bi.x-i*Bi.y,ms.y=i*Bi.x+r*Bi.y):ms.copy(Bi),s.copy(t),s.x+=ms.x,s.y+=ms.y,s.applyMatrix4(tc)}const Hr=new B,Uh=new B,Nh=new Ot;class li{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Hr.subVectors(n,e).cross(Uh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Hr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nh.getNormalMatrix(t),i=this.coplanarPoint(Hr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new $a,js=new B;class Ja{constructor(t=new li,e=new li,n=new li,i=new li,r=new li,a=new li){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],h=i[4],c=i[5],d=i[6],p=i[7],f=i[8],g=i[9],_=i[10],m=i[11],u=i[12],E=i[13],b=i[14],S=i[15];if(n[0].setComponents(l-r,p-h,m-f,S-u).normalize(),n[1].setComponents(l+r,p+h,m+f,S+u).normalize(),n[2].setComponents(l+a,p+c,m+g,S+E).normalize(),n[3].setComponents(l-a,p-c,m-g,S-E).normalize(),n[4].setComponents(l-o,p-d,m-_,S-b).normalize(),e===Ln)n[5].setComponents(l+o,p+d,m+_,S+b).normalize();else if(e===dr)n[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(js.x=i.normal.x>0?t.max.x:t.min.x,js.y=i.normal.y>0?t.max.y:t.min.y,js.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qa extends Be{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ec extends Be{constructor(t,e,n,i,r,a,o,l,h,c=Yi){if(c!==Yi&&c!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Yi&&(n=pi),n===void 0&&c===Qi&&(n=Ji),super(null,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ka(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fe extends tn{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const c=[],d=[],p=[],f=[];let g=0;const _=[],m=n/2;let u=0;E(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(f,2));function E(){const S=new B,L=new B;let w=0;const A=(e-t)/n;for(let U=0;U<=r;U++){const M=[],v=U/r,C=v*(e-t)+t;for(let H=0;H<=i;H++){const P=H/i,F=P*l+o,z=Math.sin(F),V=Math.cos(F);L.x=C*z,L.y=-v*n+m,L.z=C*V,d.push(L.x,L.y,L.z),S.set(z,A,V).normalize(),p.push(S.x,S.y,S.z),f.push(P,1-v),M.push(g++)}_.push(M)}for(let U=0;U<i;U++)for(let M=0;M<r;M++){const v=_[M][U],C=_[M+1][U],H=_[M+1][U+1],P=_[M][U+1];(t>0||M!==0)&&(c.push(v,C,P),w+=3),(e>0||M!==r-1)&&(c.push(C,H,P),w+=3)}h.addGroup(u,w,0),u+=w}function b(S){const L=g,w=new Gt,A=new B;let U=0;const M=S===!0?t:e,v=S===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,m*v,0),p.push(0,v,0),f.push(.5,.5),g++;const C=g;for(let H=0;H<=i;H++){const F=H/i*l+o,z=Math.cos(F),V=Math.sin(F);A.x=M*V,A.y=m*v,A.z=M*z,d.push(A.x,A.y,A.z),p.push(0,v,0),w.x=z*.5+.5,w.y=V*.5*v+.5,f.push(w.x,w.y),g++}for(let H=0;H<i;H++){const P=L+H,F=C+H;S===!0?c.push(F,F+1,P):c.push(F+1,F,P),U+=3}h.addGroup(u,U,S===!0?1:2),u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ss extends Fe{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ss(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Me extends tn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,d=t/o,p=e/l,f=[],g=[],_=[],m=[];for(let u=0;u<c;u++){const E=u*p-a;for(let b=0;b<h;b++){const S=b*d-r;g.push(S,-E,0),_.push(0,0,1),m.push(b/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<o;E++){const b=E+h*u,S=E+h*(u+1),L=E+1+h*(u+1),w=E+1+h*u;f.push(b,S,w),f.push(S,L,w)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.width,t.height,t.widthSegments,t.heightSegments)}}class to extends tn{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],h=[],c=[];let d=t;const p=(e-t)/i,f=new B,g=new Gt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const u=r+m/n*a;f.x=d*Math.cos(u),f.y=d*Math.sin(u),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}d+=p}for(let _=0;_<i;_++){const m=_*(n+1);for(let u=0;u<n;u++){const E=u+m,b=E,S=E+n+1,L=E+n+2,w=E+1;o.push(b,S,w),o.push(S,L,w)}}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xe extends tn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],d=new B,p=new B,f=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){const E=[],b=u/n;let S=0;u===0&&a===0?S=.5/e:u===n&&l===Math.PI&&(S=-.5/e);for(let L=0;L<=e;L++){const w=L/e;d.x=-t*Math.cos(i+w*r)*Math.sin(a+b*o),d.y=t*Math.cos(a+b*o),d.z=t*Math.sin(i+w*r)*Math.sin(a+b*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(w+S,1-b),E.push(h++)}c.push(E)}for(let u=0;u<n;u++)for(let E=0;E<e;E++){const b=c[u][E+1],S=c[u][E],L=c[u+1][E],w=c[u+1][E+1];(u!==0||a>0)&&f.push(b,S,w),(u!==n-1||l<Math.PI)&&f.push(S,L,w)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mr extends tn{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],h=[],c=new B,d=new B,p=new B;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),p.subVectors(d,c).normalize(),l.push(p.x,p.y,p.z),h.push(g/i),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,u=(i+1)*(f-1)+g,E=(i+1)*f+g;a.push(_,m,E),a.push(m,u,E)}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ut extends is{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Zt(16777215),this.specular=new Zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fh extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bh extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Xo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Oh{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){const d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,p=h.length;d<p;d+=2){const f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}}const kh=new Oh;class eo{constructor(t){this.manager=t!==void 0?t:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}eo.DEFAULT_MATERIAL_NAME="__DEFAULT";class zh extends eo{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Xo.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Ts("img");function l(){c(),Xo.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(d){c(),i&&i(d),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Gh extends eo{constructor(t){super(t)}load(t,e,n,i){const r=new Be,a=new zh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class no extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vh extends no{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wr=new me,Yo=new B,qo=new B;class nc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ja,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Yo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yo),qo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qo),e.updateMatrixWorld(),Wr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Hh extends nc{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ur*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Wh extends no{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zo=new me,_s=new B,Xr=new B;class Xh extends nc{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),Xr.copy(n.position),Xr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xr),n.updateMatrixWorld(),i.makeTranslation(-_s.x,-_s.y,-_s.z),Zo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo)}}class Se extends no{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Yh extends jl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qh extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Ko(s,t,e,n){const i=Zh(n);switch(e){case Nl:return s*t;case Bl:return s*t;case Ol:return s*t*2;case kl:return s*t/i.components*i.byteLength;case Ya:return s*t/i.components*i.byteLength;case zl:return s*t*2/i.components*i.byteLength;case qa:return s*t*2/i.components*i.byteLength;case Fl:return s*t*3/i.components*i.byteLength;case un:return s*t*4/i.components*i.byteLength;case Za:return s*t*4/i.components*i.byteLength;case nr:case ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fa:case ma:return Math.max(s,16)*Math.max(t,8)/4;case ua:case pa:return Math.max(s,8)*Math.max(t,8)/2;case ga:case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case wa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case La:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ar:case Da:case Ua:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Gl:case Na:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Fa:case Ba:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zh(s){switch(s){case Un:case Ll:return{byteLength:1,components:1};case Ms:case Dl:case bs:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case pi:case Ha:case In:return{byteLength:4,components:1};case Ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ic(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Kh(s){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){const c=l.array,d=l.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,c);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){const g=d[p],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];s.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:r,update:a}}var $h=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jh=`#ifdef USE_ALPHAHASH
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
#endif`,Jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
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
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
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
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cd=`#ifdef USE_IRIDESCENCE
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
#endif`,hd=`#ifdef USE_BUMPMAP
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yd=`#define PI 3.141592653589793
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
} // validated`,vd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sd=`vec3 transformedNormal = objectNormal;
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
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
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
}`,Od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gd=`uniform bool receiveShadow;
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
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qd=`PhysicalMaterial material;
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
#endif`,Zd=`struct PhysicalMaterial {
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
}`,Kd=`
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,su=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ru=`#if defined( USE_POINTS_UV )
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
#endif`,au=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ou=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,du=`#ifdef USE_MORPHTARGETS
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
#endif`,uu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_u=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xu=`#ifdef USE_NORMALMAP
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
#endif`,yu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Su=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Au=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ru=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Du=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uu=`float getShadowMask() {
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
}`,Nu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fu=`#ifdef USE_SKINNING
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
#endif`,Bu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ou=`#ifdef USE_SKINNING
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
#endif`,ku=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hu=`#ifdef USE_TRANSMISSION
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
#endif`,Wu=`#ifdef USE_TRANSMISSION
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
#endif`,Xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ku=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$u=`uniform sampler2D t2D;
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
}`,ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ju=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`#include <common>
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
}`,nf=`#if DEPTH_PACKING == 3200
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
}`,sf=`#define DISTANCE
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
}`,rf=`#define DISTANCE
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
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,of=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lf=`uniform float scale;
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
}`,cf=`uniform vec3 diffuse;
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
}`,hf=`#include <common>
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
}`,df=`uniform vec3 diffuse;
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
}`,uf=`#define LAMBERT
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
}`,ff=`#define LAMBERT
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
}`,pf=`#define MATCAP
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
}`,mf=`#define MATCAP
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
}`,gf=`#define NORMAL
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
}`,_f=`#define NORMAL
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
}`,xf=`#define PHONG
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
}`,yf=`#define PHONG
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
}`,vf=`#define STANDARD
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
}`,Sf=`#define STANDARD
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
}`,Mf=`#define TOON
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
}`,Tf=`#define TOON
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
}`,bf=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Af=`uniform vec3 color;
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
}`,Rf=`uniform float rotation;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:$h,alphahash_pars_fragment:jh,alphamap_fragment:Jh,alphamap_pars_fragment:Qh,alphatest_fragment:td,alphatest_pars_fragment:ed,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:rd,begin_vertex:ad,beginnormal_vertex:od,bsdfs:ld,iridescence_fragment:cd,bumpmap_pars_fragment:hd,clipping_planes_fragment:dd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:fd,clipping_planes_vertex:pd,color_fragment:md,color_pars_fragment:gd,color_pars_vertex:_d,color_vertex:xd,common:yd,cube_uv_reflection_fragment:vd,defaultnormal_vertex:Sd,displacementmap_pars_vertex:Md,displacementmap_vertex:Td,emissivemap_fragment:bd,emissivemap_pars_fragment:Ed,colorspace_fragment:wd,colorspace_pars_fragment:Ad,envmap_fragment:Rd,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Cd,envmap_pars_vertex:Id,envmap_physical_pars_fragment:Vd,envmap_vertex:Ld,fog_vertex:Dd,fog_pars_vertex:Ud,fog_fragment:Nd,fog_pars_fragment:Fd,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:Od,lights_lambert_fragment:kd,lights_lambert_pars_fragment:zd,lights_pars_begin:Gd,lights_toon_fragment:Hd,lights_toon_pars_fragment:Wd,lights_phong_fragment:Xd,lights_phong_pars_fragment:Yd,lights_physical_fragment:qd,lights_physical_pars_fragment:Zd,lights_fragment_begin:Kd,lights_fragment_maps:$d,lights_fragment_end:jd,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:Qd,logdepthbuf_pars_vertex:tu,logdepthbuf_vertex:eu,map_fragment:nu,map_pars_fragment:iu,map_particle_fragment:su,map_particle_pars_fragment:ru,metalnessmap_fragment:au,metalnessmap_pars_fragment:ou,morphinstance_vertex:lu,morphcolor_vertex:cu,morphnormal_vertex:hu,morphtarget_pars_vertex:du,morphtarget_vertex:uu,normal_fragment_begin:fu,normal_fragment_maps:pu,normal_pars_fragment:mu,normal_pars_vertex:gu,normal_vertex:_u,normalmap_pars_fragment:xu,clearcoat_normal_fragment_begin:yu,clearcoat_normal_fragment_maps:vu,clearcoat_pars_fragment:Su,iridescence_pars_fragment:Mu,opaque_fragment:Tu,packing:bu,premultiplied_alpha_fragment:Eu,project_vertex:wu,dithering_fragment:Au,dithering_pars_fragment:Ru,roughnessmap_fragment:Pu,roughnessmap_pars_fragment:Cu,shadowmap_pars_fragment:Iu,shadowmap_pars_vertex:Lu,shadowmap_vertex:Du,shadowmask_pars_fragment:Uu,skinbase_vertex:Nu,skinning_pars_vertex:Fu,skinning_vertex:Bu,skinnormal_vertex:Ou,specularmap_fragment:ku,specularmap_pars_fragment:zu,tonemapping_fragment:Gu,tonemapping_pars_fragment:Vu,transmission_fragment:Hu,transmission_pars_fragment:Wu,uv_pars_fragment:Xu,uv_pars_vertex:Yu,uv_vertex:qu,worldpos_vertex:Zu,background_vert:Ku,background_frag:$u,backgroundCube_vert:ju,backgroundCube_frag:Ju,cube_vert:Qu,cube_frag:tf,depth_vert:ef,depth_frag:nf,distanceRGBA_vert:sf,distanceRGBA_frag:rf,equirect_vert:af,equirect_frag:of,linedashed_vert:lf,linedashed_frag:cf,meshbasic_vert:hf,meshbasic_frag:df,meshlambert_vert:uf,meshlambert_frag:ff,meshmatcap_vert:pf,meshmatcap_frag:mf,meshnormal_vert:gf,meshnormal_frag:_f,meshphong_vert:xf,meshphong_frag:yf,meshphysical_vert:vf,meshphysical_frag:Sf,meshtoon_vert:Mf,meshtoon_frag:Tf,points_vert:bf,points_frag:Ef,shadow_vert:wf,shadow_frag:Af,sprite_vert:Rf,sprite_frag:Pf},ht={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},xn={basic:{uniforms:He([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:He([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Zt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:He([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:He([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:He([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Zt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:He([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:He([ht.points,ht.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:He([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:He([ht.common,ht.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:He([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:He([ht.sprite,ht.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:He([ht.common,ht.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:He([ht.lights,ht.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};xn.physical={uniforms:He([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Js={r:0,b:0,g:0},ni=new Mn,Cf=new me;function If(s,t,e,n,i,r,a){const o=new Zt(0);let l=r===!0?0:1,h,c,d=null,p=0,f=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function _(b){let S=!1;const L=g(b);L===null?u(o,l):L&&L.isColor&&(u(L,1),S=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,S){const L=g(S);L&&(L.isCubeTexture||L.mapping===pr)?(c===void 0&&(c=new at(new pe(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:es(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ni.copy(S.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),c.material.uniforms.envMap.value=L,c.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cf.makeRotationFromEuler(ni)),c.material.toneMapped=Qt.getTransfer(L.colorSpace)!==re,(d!==L||p!==L.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=L,p=L.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(h===void 0&&(h=new at(new Me(2,2),new $n({name:"BackgroundMaterial",uniforms:es(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=L,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=Qt.getTransfer(L.colorSpace)!==re,L.matrixAutoUpdate===!0&&L.updateMatrix(),h.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||p!==L.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=L,p=L.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function u(b,S){b.getRGB(Js,$l(s)),n.buffers.color.setClear(Js.r,Js.g,Js.b,S,a)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),l=S,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(o,l)},render:_,addToRenderList:m,dispose:E}}function Lf(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let r=i,a=!1;function o(v,C,H,P,F){let z=!1;const V=d(P,H,C);r!==V&&(r=V,h(r.object)),z=f(v,P,H,F),z&&g(v,P,H,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(v,C,H,P),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function h(v){return s.bindVertexArray(v)}function c(v){return s.deleteVertexArray(v)}function d(v,C,H){const P=H.wireframe===!0;let F=n[v.id];F===void 0&&(F={},n[v.id]=F);let z=F[C.id];z===void 0&&(z={},F[C.id]=z);let V=z[P];return V===void 0&&(V=p(l()),z[P]=V),V}function p(v){const C=[],H=[],P=[];for(let F=0;F<e;F++)C[F]=0,H[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:P,object:v,attributes:{},index:null}}function f(v,C,H,P){const F=r.attributes,z=C.attributes;let V=0;const $=H.getAttributes();for(const W in $)if($[W].location>=0){const mt=F[W];let wt=z[W];if(wt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(wt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(wt=v.instanceColor)),mt===void 0||mt.attribute!==wt||wt&&mt.data!==wt.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(v,C,H,P){const F={},z=C.attributes;let V=0;const $=H.getAttributes();for(const W in $)if($[W].location>=0){let mt=z[W];mt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(mt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(mt=v.instanceColor));const wt={};wt.attribute=mt,mt&&mt.data&&(wt.data=mt.data),F[W]=wt,V++}r.attributes=F,r.attributesNum=V,r.index=P}function _(){const v=r.newAttributes;for(let C=0,H=v.length;C<H;C++)v[C]=0}function m(v){u(v,0)}function u(v,C){const H=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;H[v]=1,P[v]===0&&(s.enableVertexAttribArray(v),P[v]=1),F[v]!==C&&(s.vertexAttribDivisor(v,C),F[v]=C)}function E(){const v=r.newAttributes,C=r.enabledAttributes;for(let H=0,P=C.length;H<P;H++)C[H]!==v[H]&&(s.disableVertexAttribArray(H),C[H]=0)}function b(v,C,H,P,F,z,V){V===!0?s.vertexAttribIPointer(v,C,H,F,z):s.vertexAttribPointer(v,C,H,P,F,z)}function S(v,C,H,P){_();const F=P.attributes,z=H.getAttributes(),V=C.defaultAttributeValues;for(const $ in z){const W=z[$];if(W.location>=0){let ct=F[$];if(ct===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),ct!==void 0){const mt=ct.normalized,wt=ct.itemSize,kt=t.get(ct);if(kt===void 0)continue;const ee=kt.buffer,q=kt.type,rt=kt.bytesPerElement,St=q===s.INT||q===s.UNSIGNED_INT||ct.gpuType===Ha;if(ct.isInterleavedBufferAttribute){const dt=ct.data,Pt=dt.stride,Ht=ct.offset;if(dt.isInstancedInterleavedBuffer){for(let It=0;It<W.locationSize;It++)u(W.location+It,dt.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let It=0;It<W.locationSize;It++)m(W.location+It);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let It=0;It<W.locationSize;It++)b(W.location+It,wt/W.locationSize,q,mt,Pt*rt,(Ht+wt/W.locationSize*It)*rt,St)}else{if(ct.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)u(W.location+dt,ct.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let dt=0;dt<W.locationSize;dt++)b(W.location+dt,wt/W.locationSize,q,mt,wt*rt,wt/W.locationSize*dt*rt,St)}}else if(V!==void 0){const mt=V[$];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(W.location,mt);break;case 3:s.vertexAttrib3fv(W.location,mt);break;case 4:s.vertexAttrib4fv(W.location,mt);break;default:s.vertexAttrib1fv(W.location,mt)}}}}E()}function L(){U();for(const v in n){const C=n[v];for(const H in C){const P=C[H];for(const F in P)c(P[F].object),delete P[F];delete C[H]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const H in C){const P=C[H];for(const F in P)c(P[F].object),delete P[F];delete C[H]}delete n[v.id]}function A(v){for(const C in n){const H=n[C];if(H[v.id]===void 0)continue;const P=H[v.id];for(const F in P)c(P[F].object),delete P[F];delete H[v.id]}}function U(){M(),a=!0,r!==i&&(r=i,h(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Df(s,t,e){let n;function i(h){n=h}function r(h,c){s.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(s.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];e.update(f,n,1)}function l(h,c,d,p){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=c[_]*p[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Uf(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const U=A===bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==In&&!U)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:L,maxSamples:w}}function Nf(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new li,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||n!==0||i;return i=p,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=c(d,p,0)},this.setState=function(d,p,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?c(null):h();else{const E=r?0:n,b=E*4;let S=u.clippingState||null;l.value=S,S=c(g,p,b,f);for(let L=0;L!==b;++L)S[L]=e[L];u.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,p,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const u=f+_*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let b=0,S=f;b!==_;++b,S+=4)a.copy(d[b]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ff(s){let t=new WeakMap;function e(a,o){return o===ca?a.mapping=$i:o===ha&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ca||o===ha)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Ch(l.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Vi=4,$o=[.125,.215,.35,.446,.526,.582],di=20,Yr=new Yh,jo=new Zt;let qr=null,Zr=0,Kr=0,$r=!1;const ci=(1+Math.sqrt(5))/2,Oi=1/ci,Jo=[new B(-ci,Oi,0),new B(ci,Oi,0),new B(-Oi,0,ci),new B(Oi,0,ci),new B(0,ci,-Oi),new B(0,ci,Oi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Bf=new B;class Qo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Bf}=r;qr=this._renderer.getRenderTarget(),Zr=this._renderer.getActiveCubeFace(),Kr=this._renderer.getActiveMipmapLevel(),$r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qr,Zr,Kr),this._renderer.xr.enabled=$r,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qr=this._renderer.getRenderTarget(),Zr=this._renderer.getActiveCubeFace(),Kr=this._renderer.getActiveMipmapLevel(),$r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:bs,format:un,colorSpace:ts,depthBuffer:!1},i=tl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Of(r)),this._blurMaterial=kf(r,t,e)}return i}_compileMaterial(t){const e=new at(this._lodPlanes[0],t);this._renderer.compile(e,Yr)}_sceneToCubeUV(t,e,n,i,r){const l=new Ye(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(jo),d.toneMapping=qn,d.autoClear=!1;const g=new te({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),_=new at(new pe,g);let m=!1;const u=t.background;u?u.isColor&&(g.color.copy(u),t.background=null,m=!0):(g.color.copy(jo),m=!0);for(let E=0;E<6;E++){const b=E%3;b===0?(l.up.set(0,h[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[E],r.y,r.z)):b===1?(l.up.set(0,0,h[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[E],r.z)):(l.up.set(0,h[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[E]));const S=this._cubeSize;Qs(i,b*S,E>2?S:0,S,S),d.setRenderTarget(i),m&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=u}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===$i||t.mapping===ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=el());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Qs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Yr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jo[(i-r-1)%Jo.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new at(this._lodPlanes[i],h),p=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*di-1),_=r/g,m=isFinite(r)?1+Math.floor(c*_):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);const u=[];let E=0;for(let A=0;A<di;++A){const U=A/_,M=Math.exp(-U*U/2);u.push(M),A===0?E+=M:A<m&&(E+=2*M)}for(let A=0;A<u.length;A++)u[A]=u[A]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:b}=this;p.dTheta.value=g,p.mipInt.value=b-n;const S=this._sizeLods[i],L=3*S*(i>b-Vi?i-b+Vi:0),w=4*(this._cubeSize-S);Qs(e,L,w,3*S,2*S),l.setRenderTarget(e),l.render(d,Yr)}}function Of(s){const t=[],e=[],n=[];let i=s;const r=s-Vi+1+$o.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Vi?l=$o[a-s+Vi-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,d=1+h,p=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,_=3,m=2,u=1,E=new Float32Array(_*g*f),b=new Float32Array(m*g*f),S=new Float32Array(u*g*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,U=w>2?0:-1,M=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];E.set(M,_*g*w),b.set(p,m*g*w);const v=[w,w,w,w,w,w];S.set(v,u*g*w)}const L=new tn;L.setAttribute("position",new an(E,_)),L.setAttribute("uv",new an(b,m)),L.setAttribute("faceIndex",new an(S,u)),t.push(L),i>Vi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tl(s,t,e){const n=new mi(s,t,e);return n.texture.mapping=pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function kf(s,t,e){const n=new Float32Array(di),i=new B(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:io(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function el(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:io(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function nl(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function io(){return`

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
	`}function zf(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===ca||l===ha,c=l===$i||l===ji;if(h||c){let d=t.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Qo(s)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return h&&f&&f.height>0||c&&f&&i(f)?(e===null&&(e=new Qo(s)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Gf(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&oi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vf(s,t,e,n){const i={},r=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id];const f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const f in p)t.update(p[f],s.ARRAY_BUFFER)}function h(d){const p=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const E=f.array;_=f.version;for(let b=0,S=E.length;b<S;b+=3){const L=E[b+0],w=E[b+1],A=E[b+2];p.push(L,w,w,A,A,L)}}else if(g!==void 0){const E=g.array;_=g.version;for(let b=0,S=E.length/3-1;b<S;b+=3){const L=b+0,w=b+1,A=b+2;p.push(L,w,w,A,A,L)}}else return;const m=new(Wl(p)?Kl:Zl)(p,1);m.version=_;const u=r.get(d);u&&t.remove(u),r.set(d,m)}function c(d){const p=r.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function Hf(s,t,e){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){s.drawElements(n,f,r,p*a),e.update(f,n,1)}function h(p,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,p*a,g),e.update(f,n,g))}function c(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=f[u];e.update(m,n,1)}function d(p,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)h(p[u]/a,f[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,_,0,g);let u=0;for(let E=0;E<g;E++)u+=f[E]*_[E];e.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Wf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Xf(s,t,e){const n=new WeakMap,i=new oe;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let p=n.get(o);if(p===void 0||p.count!==d){let v=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var f=v;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let L=o.attributes.position.count*S,w=1;L>t.maxTextureSize&&(w=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const A=new Float32Array(L*w*4*d),U=new Xl(A,L,w,d);U.type=In,U.needsUpdate=!0;const M=S*4;for(let C=0;C<d;C++){const H=u[C],P=E[C],F=b[C],z=L*w*4*C;for(let V=0;V<H.count;V++){const $=V*M;g===!0&&(i.fromBufferAttribute(H,V),A[z+$+0]=i.x,A[z+$+1]=i.y,A[z+$+2]=i.z,A[z+$+3]=0),_===!0&&(i.fromBufferAttribute(P,V),A[z+$+4]=i.x,A[z+$+5]=i.y,A[z+$+6]=i.z,A[z+$+7]=0),m===!0&&(i.fromBufferAttribute(F,V),A[z+$+8]=i.x,A[z+$+9]=i.y,A[z+$+10]=i.z,A[z+$+11]=F.itemSize===4?i.w:1)}}p={count:d,texture:U,size:new Gt(L,w)},n.set(o,p),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Yf(s,t,e,n){let i=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,d=t.get(l,c);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;i.get(p)!==h&&(p.update(),i.set(p,h))}return d}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const sc=new Be,il=new ec(1,1),rc=new Xl,ac=new uh,oc=new Jl,sl=[],rl=[],al=new Float32Array(16),ol=new Float32Array(9),ll=new Float32Array(4);function rs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=sl[i];if(r===void 0&&(r=new Float32Array(i),sl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function we(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function gr(s,t){let e=rl[t];e===void 0&&(e=new Int32Array(t),rl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function qf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Zf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function Kf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function $f(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function jf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;ll.set(n),s.uniformMatrix2fv(this.addr,!1,ll),Ae(e,n)}}function Jf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;ol.set(n),s.uniformMatrix3fv(this.addr,!1,ol),Ae(e,n)}}function Qf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;al.set(n),s.uniformMatrix4fv(this.addr,!1,al),Ae(e,n)}}function tp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function np(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function sp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function lp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(il.compareFunction=Hl,r=il):r=sc,e.setTexture2D(t||r,i)}function cp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ac,i)}function hp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||oc,i)}function dp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||rc,i)}function up(s){switch(s){case 5126:return qf;case 35664:return Zf;case 35665:return Kf;case 35666:return $f;case 35674:return jf;case 35675:return Jf;case 35676:return Qf;case 5124:case 35670:return tp;case 35667:case 35671:return ep;case 35668:case 35672:return np;case 35669:case 35673:return ip;case 5125:return sp;case 36294:return rp;case 36295:return ap;case 36296:return op;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return cp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return dp}}function fp(s,t){s.uniform1fv(this.addr,t)}function pp(s,t){const e=rs(t,this.size,2);s.uniform2fv(this.addr,e)}function mp(s,t){const e=rs(t,this.size,3);s.uniform3fv(this.addr,e)}function gp(s,t){const e=rs(t,this.size,4);s.uniform4fv(this.addr,e)}function _p(s,t){const e=rs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xp(s,t){const e=rs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function yp(s,t){const e=rs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function vp(s,t){s.uniform1iv(this.addr,t)}function Sp(s,t){s.uniform2iv(this.addr,t)}function Mp(s,t){s.uniform3iv(this.addr,t)}function Tp(s,t){s.uniform4iv(this.addr,t)}function bp(s,t){s.uniform1uiv(this.addr,t)}function Ep(s,t){s.uniform2uiv(this.addr,t)}function wp(s,t){s.uniform3uiv(this.addr,t)}function Ap(s,t){s.uniform4uiv(this.addr,t)}function Rp(s,t,e){const n=this.cache,i=t.length,r=gr(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||sc,r[a])}function Pp(s,t,e){const n=this.cache,i=t.length,r=gr(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ac,r[a])}function Cp(s,t,e){const n=this.cache,i=t.length,r=gr(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||oc,r[a])}function Ip(s,t,e){const n=this.cache,i=t.length,r=gr(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||rc,r[a])}function Lp(s){switch(s){case 5126:return fp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return _p;case 35675:return xp;case 35676:return yp;case 5124:case 35670:return vp;case 35667:case 35671:return Sp;case 35668:case 35672:return Mp;case 35669:case 35673:return Tp;case 5125:return bp;case 36294:return Ep;case 36295:return wp;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Pp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Ip}}class Dp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=up(e.type)}}class Up{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lp(e.type)}}class Np{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const jr=/(\w+)(\])?(\[|\.)?/g;function cl(s,t){s.seq.push(t),s.map[t.id]=t}function Fp(s,t,e){const n=s.name,i=n.length;for(jr.lastIndex=0;;){const r=jr.exec(n),a=jr.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){cl(e,h===void 0?new Dp(o,s,t):new Up(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Np(o),cl(e,d)),e=d}}}class or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Fp(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function hl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Bp=37297;let Op=0;function kp(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const dl=new Ot;function zp(s){Qt._getMatrix(dl,Qt.workingColorSpace,s);const t=`mat3( ${dl.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case hr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ul(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+kp(s.getShaderSource(t),a)}else return i}function Gp(s,t){const e=zp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vp(s,t){let e;switch(t){case kc:e="Linear";break;case zc:e="Reinhard";break;case Gc:e="Cineon";break;case Cl:e="ACESFilmic";break;case Hc:e="AgX";break;case Wc:e="Neutral";break;case Vc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tr=new B;function Hp(){Qt.getLuminanceCoefficients(tr);const s=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Xp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yp(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ys(s){return s!==""}function fl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(s){return s.replace(qp,Kp)}const Zp=new Map;function Kp(s,t){let e=zt[t];if(e===void 0){const n=Zp.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ka(e)}const $p=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(s){return s.replace($p,jp)}function jp(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===xc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $i:case ji:t="ENVMAP_TYPE_CUBE";break;case pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function em(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Va:t="ENVMAP_BLENDING_MULTIPLY";break;case Bc:t="ENVMAP_BLENDING_MIX";break;case Oc:t="ENVMAP_BLENDING_ADD";break}return t}function nm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function im(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Jp(e),h=Qp(e),c=tm(e),d=em(e),p=nm(e),f=Wp(e),g=Xp(r),_=i.createProgram();let m,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),u.length>0&&(u+=`
`)):(m=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),u=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?zt.tonemapping_pars_fragment:"",e.toneMapping!==qn?Vp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Gp("linearToOutputTexel",e.outputColorSpace),Hp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),a=ka(a),a=fl(a,e),a=pl(a,e),o=ka(o),o=fl(o,e),o=pl(o,e),a=ml(a),o=ml(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===bo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const b=E+m+a,S=E+u+o,L=hl(i,i.VERTEX_SHADER,b),w=hl(i,i.FRAGMENT_SHADER,S);i.attachShader(_,L),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(C){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(_).trim(),P=i.getShaderInfoLog(L).trim(),F=i.getShaderInfoLog(w).trim();let z=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,w);else{const $=ul(i,L,"vertex"),W=ul(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+$+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(P===""||F==="")&&(V=!1);V&&(C.diagnostics={runnable:z,programLog:H,vertexShader:{log:P,prefix:m},fragmentShader:{log:F,prefix:u}})}i.deleteShader(L),i.deleteShader(w),U=new or(i,_),M=Yp(i,_)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,Bp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Op++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=w,this}let sm=0;class rm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new am(t),e.set(t,n)),n}}class am{constructor(t){this.id=sm++,this.code=t,this.usedTimes=0}}function om(s,t,e,n,i,r,a){const o=new Yl,l=new rm,h=new Set,c=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return h.add(M),M===0?"uv":`uv${M}`}function m(M,v,C,H,P){const F=H.fog,z=P.geometry,V=M.isMeshStandardMaterial?H.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),W=$&&$.mapping===pr?$.image.height:null,ct=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const mt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,wt=mt!==void 0?mt.length:0;let kt=0;z.morphAttributes.position!==void 0&&(kt=1),z.morphAttributes.normal!==void 0&&(kt=2),z.morphAttributes.color!==void 0&&(kt=3);let ee,q,rt,St;if(ct){const jt=xn[ct];ee=jt.vertexShader,q=jt.fragmentShader}else ee=M.vertexShader,q=M.fragmentShader,l.update(M),rt=l.getVertexShaderID(M),St=l.getFragmentShaderID(M);const dt=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),Ht=P.isInstancedMesh===!0,It=P.isBatchedMesh===!0,le=!!M.map,he=!!M.matcap,Wt=!!$,R=!!M.aoMap,Re=!!M.lightMap,Vt=!!M.bumpMap,Xt=!!M.normalMap,Mt=!!M.displacementMap,ce=!!M.emissiveMap,Et=!!M.metalnessMap,T=!!M.roughnessMap,x=M.anisotropy>0,O=M.clearcoat>0,Z=M.dispersion>0,J=M.iridescence>0,Y=M.sheen>0,bt=M.transmission>0,ut=x&&!!M.anisotropyMap,gt=O&&!!M.clearcoatMap,Bt=O&&!!M.clearcoatNormalMap,nt=O&&!!M.clearcoatRoughnessMap,xt=J&&!!M.iridescenceMap,Lt=J&&!!M.iridescenceThicknessMap,Dt=Y&&!!M.sheenColorMap,yt=Y&&!!M.sheenRoughnessMap,tt=!!M.specularMap,st=!!M.specularColorMap,Ct=!!M.specularIntensityMap,I=bt&&!!M.transmissionMap,ot=bt&&!!M.thicknessMap,X=!!M.gradientMap,K=!!M.alphaMap,pt=M.alphaTest>0,ft=!!M.alphaHash,Nt=!!M.extensions;let se=qn;M.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(se=s.toneMapping);const xe={shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:ee,fragmentShader:q,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:St,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:It,batchingColor:It&&P._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&P.instanceColor!==null,instancingMorph:Ht&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:dt===null?s.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ts,alphaToCoverage:!!M.alphaToCoverage,map:le,matcap:he,envMap:Wt,envMapMode:Wt&&$.mapping,envMapCubeUVHeight:W,aoMap:R,lightMap:Re,bumpMap:Vt,normalMap:Xt,displacementMap:p&&Mt,emissiveMap:ce,normalMapObjectSpace:Xt&&M.normalMapType===Zc,normalMapTangentSpace:Xt&&M.normalMapType===Vl,metalnessMap:Et,roughnessMap:T,anisotropy:x,anisotropyMap:ut,clearcoat:O,clearcoatMap:gt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:nt,dispersion:Z,iridescence:J,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:Y,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:tt,specularColorMap:st,specularIntensityMap:Ct,transmission:bt,transmissionMap:I,thicknessMap:ot,gradientMap:X,opaque:M.transparent===!1&&M.blending===Xi&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:pt,alphaHash:ft,combine:M.combine,mapUv:le&&_(M.map.channel),aoMapUv:R&&_(M.aoMap.channel),lightMapUv:Re&&_(M.lightMap.channel),bumpMapUv:Vt&&_(M.bumpMap.channel),normalMapUv:Xt&&_(M.normalMap.channel),displacementMapUv:Mt&&_(M.displacementMap.channel),emissiveMapUv:ce&&_(M.emissiveMap.channel),metalnessMapUv:Et&&_(M.metalnessMap.channel),roughnessMapUv:T&&_(M.roughnessMap.channel),anisotropyMapUv:ut&&_(M.anisotropyMap.channel),clearcoatMapUv:gt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:yt&&_(M.sheenRoughnessMap.channel),specularMapUv:tt&&_(M.specularMap.channel),specularColorMapUv:st&&_(M.specularColorMap.channel),specularIntensityMapUv:Ct&&_(M.specularIntensityMap.channel),transmissionMapUv:I&&_(M.transmissionMap.channel),thicknessMapUv:ot&&_(M.thicknessMap.channel),alphaMapUv:K&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Xt||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(le||K),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Pt,skinning:P.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:kt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:le&&M.map.isVideoTexture===!0&&Qt.getTransfer(M.map.colorSpace)===re,decodeVideoTextureEmissive:ce&&M.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(M.emissiveMap.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qe,flipSided:M.side===Ze,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Nt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&M.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=h.has(1),xe.vertexUv2s=h.has(2),xe.vertexUv3s=h.has(3),h.clear(),xe}function u(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(E(v,M),b(v,M),v.push(s.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function E(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){const v=g[M.type];let C;if(v){const H=xn[v];C=wh.clone(H.uniforms)}else C=M.uniforms;return C}function L(M,v){let C;for(let H=0,P=c.length;H<P;H++){const F=c[H];if(F.cacheKey===v){C=F,++C.usedTimes;break}}return C===void 0&&(C=new im(s,v,M,r),c.push(C)),C}function w(M){if(--M.usedTimes===0){const v=c.indexOf(M);c[v]=c[c.length-1],c.pop(),M.destroy()}}function A(M){l.remove(M)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:S,acquireProgram:L,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:U}}function lm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function _l(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,p,f,g,_,m){let u=s[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=m),t++,u}function o(d,p,f,g,_,m){const u=a(d,p,f,g,_,m);f.transmission>0?n.push(u):f.transparent===!0?i.push(u):e.push(u)}function l(d,p,f,g,_,m){const u=a(d,p,f,g,_,m);f.transmission>0?n.unshift(u):f.transparent===!0?i.unshift(u):e.unshift(u)}function h(d,p){e.length>1&&e.sort(d||cm),n.length>1&&n.sort(p||_l),i.length>1&&i.sort(p||_l)}function c(){for(let d=t,p=s.length;d<p;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:c,sort:h}}function hm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new xl,s.set(n,[a])):i>=r.length?(a=new xl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function dm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Zt};break;case"SpotLight":e={position:new B,direction:new B,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function um(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let fm=0;function pm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mm(s){const t=new dm,e=um(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new B);const i=new B,r=new me,a=new me;function o(h){let c=0,d=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,u=0,E=0,b=0,S=0,L=0,w=0,A=0;h.sort(pm);for(let M=0,v=h.length;M<v;M++){const C=h[M],H=C.color,P=C.intensity,F=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=H.r*P,d+=H.g*P,p+=H.b*P;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],P);A++}else if(C.isDirectionalLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,W=e.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=C.shadow.matrix,E++}n.directional[f]=V,f++}else if(C.isSpotLight){const V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(H).multiplyScalar(P),V.distance=F,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[_]=V;const $=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,$.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[_]=$.matrix,C.castShadow){const W=e.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=z,S++}_++}else if(C.isRectAreaLight){const V=t.get(C);V.color.copy(H).multiplyScalar(P),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=V,m++}else if(C.isPointLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){const $=C.shadow,W=e.get(C);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=V,g++}else if(C.isHemisphereLight){const V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(P),V.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[u]=V,u++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=p;const U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==u||U.numDirectionalShadows!==E||U.numPointShadows!==b||U.numSpotShadows!==S||U.numSpotMaps!==L||U.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+L-w,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,U.directionalLength=f,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=u,U.numDirectionalShadows=E,U.numPointShadows=b,U.numSpotShadows=S,U.numSpotMaps=L,U.numLightProbes=A,n.version=fm++)}function l(h,c){let d=0,p=0,f=0,g=0,_=0;const m=c.matrixWorldInverse;for(let u=0,E=h.length;u<E;u++){const b=h[u];if(b.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),d++}else if(b.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function yl(s){const t=new mm(s),e=[],n=[];function i(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function gm(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new yl(s),t.set(i,[o])):r>=a.length?(o=new yl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const _m=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xm=`uniform sampler2D shadow_pass;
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
}`;function ym(s,t,e){let n=new Ja;const i=new Gt,r=new Gt,a=new oe,o=new Fh({depthPacking:qc}),l=new Bh,h={},c=e.maxTextureSize,d={[Kn]:Ze,[Ze]:Kn,[qe]:qe},p=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:_m,fragmentShader:xm}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new tn;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new at(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let u=this.type;this.render=function(w,A,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=s.getRenderTarget(),v=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Yn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const P=u!==Pn&&this.type===Pn,F=u===Pn&&this.type!==Pn;for(let z=0,V=w.length;z<V;z++){const $=w[z],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ct=W.getFrameExtents();if(i.multiply(ct),r.copy(W.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/ct.x),i.x=r.x*ct.x,W.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/ct.y),i.y=r.y*ct.y,W.mapSize.y=r.y)),W.map===null||P===!0||F===!0){const wt=this.type!==Pn?{minFilter:fn,magFilter:fn}:{};W.map!==null&&W.map.dispose(),W.map=new mi(i.x,i.y,wt),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const mt=W.getViewportCount();for(let wt=0;wt<mt;wt++){const kt=W.getViewport(wt);a.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),H.viewport(a),W.updateMatrices($,wt),n=W.getFrustum(),S(A,U,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===Pn&&E(W,U),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(M,v,C)};function E(w,A){const U=t.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new mi(i.x,i.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,U,p,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,U,f,_,null)}function b(w,A,U,M){let v=null;const C=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)v=C;else if(v=U.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=v.uuid,P=A.uuid;let F=h[H];F===void 0&&(F={},h[H]=F);let z=F[P];z===void 0&&(z=v.clone(),F[P]=z,A.addEventListener("dispose",L)),v=z}if(v.visible=A.visible,v.wireframe=A.wireframe,M===Pn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:d[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const H=s.properties.get(v);H.light=U}return v}function S(w,A,U,M,v){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Pn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);const P=t.update(w),F=w.material;if(Array.isArray(F)){const z=P.groups;for(let V=0,$=z.length;V<$;V++){const W=z[V],ct=F[W.materialIndex];if(ct&&ct.visible){const mt=b(w,ct,M,v);w.onBeforeShadow(s,w,A,U,P,mt,W),s.renderBufferDirect(U,null,P,mt,w,W),w.onAfterShadow(s,w,A,U,P,mt,W)}}}else if(F.visible){const z=b(w,F,M,v);w.onBeforeShadow(s,w,A,U,P,z,null),s.renderBufferDirect(U,null,P,z,w,null),w.onAfterShadow(s,w,A,U,P,z,null)}}const H=w.children;for(let P=0,F=H.length;P<F;P++)S(H[P],A,U,M,v)}function L(w){w.target.removeEventListener("dispose",L);for(const U in h){const M=h[U],v=w.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const vm={[na]:ia,[sa]:oa,[ra]:la,[Ki]:aa,[ia]:na,[oa]:sa,[la]:ra,[aa]:Ki};function Sm(s,t){function e(){let I=!1;const ot=new oe;let X=null;const K=new oe(0,0,0,0);return{setMask:function(pt){X!==pt&&!I&&(s.colorMask(pt,pt,pt,pt),X=pt)},setLocked:function(pt){I=pt},setClear:function(pt,ft,Nt,se,xe){xe===!0&&(pt*=se,ft*=se,Nt*=se),ot.set(pt,ft,Nt,se),K.equals(ot)===!1&&(s.clearColor(pt,ft,Nt,se),K.copy(ot))},reset:function(){I=!1,X=null,K.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,X=null,K=null,pt=null;return{setReversed:function(ft){if(ot!==ft){const Nt=t.get("EXT_clip_control");ot?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const se=pt;pt=null,this.setClear(se)}ot=ft},getReversed:function(){return ot},setTest:function(ft){ft?dt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(ft){X!==ft&&!I&&(s.depthMask(ft),X=ft)},setFunc:function(ft){if(ot&&(ft=vm[ft]),K!==ft){switch(ft){case na:s.depthFunc(s.NEVER);break;case ia:s.depthFunc(s.ALWAYS);break;case sa:s.depthFunc(s.LESS);break;case Ki:s.depthFunc(s.LEQUAL);break;case ra:s.depthFunc(s.EQUAL);break;case aa:s.depthFunc(s.GEQUAL);break;case oa:s.depthFunc(s.GREATER);break;case la:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ft}},setLocked:function(ft){I=ft},setClear:function(ft){pt!==ft&&(ot&&(ft=1-ft),s.clearDepth(ft),pt=ft)},reset:function(){I=!1,X=null,K=null,pt=null,ot=!1}}}function i(){let I=!1,ot=null,X=null,K=null,pt=null,ft=null,Nt=null,se=null,xe=null;return{setTest:function(jt){I||(jt?dt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(jt){ot!==jt&&!I&&(s.stencilMask(jt),ot=jt)},setFunc:function(jt,We,en){(X!==jt||K!==We||pt!==en)&&(s.stencilFunc(jt,We,en),X=jt,K=We,pt=en)},setOp:function(jt,We,en){(ft!==jt||Nt!==We||se!==en)&&(s.stencilOp(jt,We,en),ft=jt,Nt=We,se=en)},setLocked:function(jt){I=jt},setClear:function(jt){xe!==jt&&(s.clearStencil(jt),xe=jt)},reset:function(){I=!1,ot=null,X=null,K=null,pt=null,ft=null,Nt=null,se=null,xe=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,h=new WeakMap;let c={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,u=null,E=null,b=null,S=null,L=null,w=null,A=new Zt(0,0,0),U=0,M=!1,v=null,C=null,H=null,P=null,F=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,$=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=$>=2);let ct=null,mt={};const wt=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),ee=new oe().fromArray(wt),q=new oe().fromArray(kt);function rt(I,ot,X,K){const pt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(I,ft),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<X;Nt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(ot+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return ft}const St={};St[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),St[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),St[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(s.DEPTH_TEST),a.setFunc(Ki),Vt(!1),Xt(yo),dt(s.CULL_FACE),R(Yn);function dt(I){c[I]!==!0&&(s.enable(I),c[I]=!0)}function Pt(I){c[I]!==!1&&(s.disable(I),c[I]=!1)}function Ht(I,ot){return d[I]!==ot?(s.bindFramebuffer(I,ot),d[I]=ot,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ot),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function It(I,ot){let X=f,K=!1;if(I){X=p.get(ot),X===void 0&&(X=[],p.set(ot,X));const pt=I.textures;if(X.length!==pt.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Nt=pt.length;ft<Nt;ft++)X[ft]=s.COLOR_ATTACHMENT0+ft;X.length=pt.length,K=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,K=!0);K&&s.drawBuffers(X)}function le(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const he={[hi]:s.FUNC_ADD,[vc]:s.FUNC_SUBTRACT,[Sc]:s.FUNC_REVERSE_SUBTRACT};he[Mc]=s.MIN,he[Tc]=s.MAX;const Wt={[bc]:s.ZERO,[Ec]:s.ONE,[wc]:s.SRC_COLOR,[ta]:s.SRC_ALPHA,[Lc]:s.SRC_ALPHA_SATURATE,[Cc]:s.DST_COLOR,[Rc]:s.DST_ALPHA,[Ac]:s.ONE_MINUS_SRC_COLOR,[ea]:s.ONE_MINUS_SRC_ALPHA,[Ic]:s.ONE_MINUS_DST_COLOR,[Pc]:s.ONE_MINUS_DST_ALPHA,[Dc]:s.CONSTANT_COLOR,[Uc]:s.ONE_MINUS_CONSTANT_COLOR,[Nc]:s.CONSTANT_ALPHA,[Fc]:s.ONE_MINUS_CONSTANT_ALPHA};function R(I,ot,X,K,pt,ft,Nt,se,xe,jt){if(I===Yn){_===!0&&(Pt(s.BLEND),_=!1);return}if(_===!1&&(dt(s.BLEND),_=!0),I!==yc){if(I!==m||jt!==M){if((u!==hi||S!==hi)&&(s.blendEquation(s.FUNC_ADD),u=hi,S=hi),jt)switch(I){case Xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vo:s.blendFunc(s.ONE,s.ONE);break;case So:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case So:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,b=null,L=null,w=null,A.set(0,0,0),U=0,m=I,M=jt}return}pt=pt||ot,ft=ft||X,Nt=Nt||K,(ot!==u||pt!==S)&&(s.blendEquationSeparate(he[ot],he[pt]),u=ot,S=pt),(X!==E||K!==b||ft!==L||Nt!==w)&&(s.blendFuncSeparate(Wt[X],Wt[K],Wt[ft],Wt[Nt]),E=X,b=K,L=ft,w=Nt),(se.equals(A)===!1||xe!==U)&&(s.blendColor(se.r,se.g,se.b,xe),A.copy(se),U=xe),m=I,M=!1}function Re(I,ot){I.side===qe?Pt(s.CULL_FACE):dt(s.CULL_FACE);let X=I.side===Ze;ot&&(X=!X),Vt(X),I.blending===Xi&&I.transparent===!1?R(Yn):R(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const K=I.stencilWrite;o.setTest(K),K&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ce(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(I){v!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),v=I)}function Xt(I){I!==gc?(dt(s.CULL_FACE),I!==C&&(I===yo?s.cullFace(s.BACK):I===_c?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),C=I}function Mt(I){I!==H&&(V&&s.lineWidth(I),H=I)}function ce(I,ot,X){I?(dt(s.POLYGON_OFFSET_FILL),(P!==ot||F!==X)&&(s.polygonOffset(ot,X),P=ot,F=X)):Pt(s.POLYGON_OFFSET_FILL)}function Et(I){I?dt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function T(I){I===void 0&&(I=s.TEXTURE0+z-1),ct!==I&&(s.activeTexture(I),ct=I)}function x(I,ot,X){X===void 0&&(ct===null?X=s.TEXTURE0+z-1:X=ct);let K=mt[X];K===void 0&&(K={type:void 0,texture:void 0},mt[X]=K),(K.type!==I||K.texture!==ot)&&(ct!==X&&(s.activeTexture(X),ct=X),s.bindTexture(I,ot||St[I]),K.type=I,K.texture=ot)}function O(){const I=mt[ct];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Z(){try{s.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{s.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{s.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{s.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{s.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Bt(){try{s.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{s.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{s.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Lt(){try{s.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Dt(I){ee.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function yt(I){q.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function tt(I,ot){let X=h.get(ot);X===void 0&&(X=new WeakMap,h.set(ot,X));let K=X.get(I);K===void 0&&(K=s.getUniformBlockIndex(ot,I.name),X.set(I,K))}function st(I,ot){const K=h.get(ot).get(I);l.get(ot)!==K&&(s.uniformBlockBinding(ot,K,I.__bindingPointIndex),l.set(ot,K))}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},ct=null,mt={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,u=null,E=null,b=null,S=null,L=null,w=null,A=new Zt(0,0,0),U=0,M=!1,v=null,C=null,H=null,P=null,F=null,ee.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Pt,bindFramebuffer:Ht,drawBuffers:It,useProgram:le,setBlending:R,setMaterial:Re,setFlipSided:Vt,setCullFace:Xt,setLineWidth:Mt,setPolygonOffset:ce,setScissorTest:Et,activeTexture:T,bindTexture:x,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:xt,texImage3D:Lt,updateUBOMapping:tt,uniformBlockBinding:st,texStorage2D:Bt,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:bt,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Dt,viewport:yt,reset:Ct}}function Mm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Gt,c=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return f?new OffscreenCanvas(T,x):Ts("canvas")}function _(T,x,O){let Z=1;const J=Et(T);if((J.width>O||J.height>O)&&(Z=O/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(Z*J.width),bt=Math.floor(Z*J.height);d===void 0&&(d=g(Y,bt));const ut=x?g(Y,bt):d;return ut.width=Y,ut.height=bt,ut.getContext("2d").drawImage(T,0,0,Y,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+bt+")."),ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function u(T){s.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(T,x,O,Z,J=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=x;if(x===s.RED&&(O===s.FLOAT&&(Y=s.R32F),O===s.HALF_FLOAT&&(Y=s.R16F),O===s.UNSIGNED_BYTE&&(Y=s.R8)),x===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.R8UI),O===s.UNSIGNED_SHORT&&(Y=s.R16UI),O===s.UNSIGNED_INT&&(Y=s.R32UI),O===s.BYTE&&(Y=s.R8I),O===s.SHORT&&(Y=s.R16I),O===s.INT&&(Y=s.R32I)),x===s.RG&&(O===s.FLOAT&&(Y=s.RG32F),O===s.HALF_FLOAT&&(Y=s.RG16F),O===s.UNSIGNED_BYTE&&(Y=s.RG8)),x===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RG8UI),O===s.UNSIGNED_SHORT&&(Y=s.RG16UI),O===s.UNSIGNED_INT&&(Y=s.RG32UI),O===s.BYTE&&(Y=s.RG8I),O===s.SHORT&&(Y=s.RG16I),O===s.INT&&(Y=s.RG32I)),x===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),O===s.UNSIGNED_INT&&(Y=s.RGB32UI),O===s.BYTE&&(Y=s.RGB8I),O===s.SHORT&&(Y=s.RGB16I),O===s.INT&&(Y=s.RGB32I)),x===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),O===s.UNSIGNED_INT&&(Y=s.RGBA32UI),O===s.BYTE&&(Y=s.RGBA8I),O===s.SHORT&&(Y=s.RGBA16I),O===s.INT&&(Y=s.RGBA32I)),x===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),x===s.RGBA){const bt=J?hr:Qt.getTransfer(Z);O===s.FLOAT&&(Y=s.RGBA32F),O===s.HALF_FLOAT&&(Y=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Y=bt===re?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function S(T,x){let O;return T?x===null||x===pi||x===Ji?O=s.DEPTH24_STENCIL8:x===In?O=s.DEPTH32F_STENCIL8:x===Ms&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pi||x===Ji?O=s.DEPTH_COMPONENT24:x===In?O=s.DEPTH_COMPONENT32F:x===Ms&&(O=s.DEPTH_COMPONENT16),O}function L(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==fn&&T.minFilter!==Sn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){const x=T.target;x.removeEventListener("dispose",w),U(x),x.isVideoTexture&&c.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),v(x)}function U(T){const x=n.get(T);if(x.__webglInit===void 0)return;const O=T.source,Z=p.get(O);if(Z){const J=Z[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(T),Object.keys(Z).length===0&&p.delete(O)}n.remove(T)}function M(T){const x=n.get(T);s.deleteTexture(x.__webglTexture);const O=T.source,Z=p.get(O);delete Z[x.__cacheKey],a.memory.textures--}function v(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let J=0;J<x.__webglFramebuffer[Z].length;J++)s.deleteFramebuffer(x.__webglFramebuffer[Z][J]);else s.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)s.deleteFramebuffer(x.__webglFramebuffer[Z]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=T.textures;for(let Z=0,J=O.length;Z<J;Z++){const Y=n.get(O[Z]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[Z])}n.remove(T)}let C=0;function H(){C=0}function P(){const T=C;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),C+=1,T}function F(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function z(T,x){const O=n.get(T);if(T.isVideoTexture&&Mt(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,T,x);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+x)}function V(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+x)}function $(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,x);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+x)}function W(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){rt(O,T,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+x)}const ct={[Ss]:s.REPEAT,[ui]:s.CLAMP_TO_EDGE,[da]:s.MIRRORED_REPEAT},mt={[fn]:s.NEAREST,[Xc]:s.NEAREST_MIPMAP_NEAREST,[Is]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[yr]:s.LINEAR_MIPMAP_NEAREST,[fi]:s.LINEAR_MIPMAP_LINEAR},wt={[Kc]:s.NEVER,[eh]:s.ALWAYS,[$c]:s.LESS,[Hl]:s.LEQUAL,[jc]:s.EQUAL,[th]:s.GEQUAL,[Jc]:s.GREATER,[Qc]:s.NOTEQUAL};function kt(T,x){if(x.type===In&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Sn||x.magFilter===yr||x.magFilter===Is||x.magFilter===fi||x.minFilter===Sn||x.minFilter===yr||x.minFilter===Is||x.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ct[x.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ct[x.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ct[x.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,mt[x.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,mt[x.minFilter]),x.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,wt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===fn||x.minFilter!==Is&&x.minFilter!==fi||x.type===In&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));const Z=x.source;let J=p.get(Z);J===void 0&&(J={},p.set(Z,J));const Y=F(x);if(Y!==T.__cacheKey){J[Y]===void 0&&(J[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[Y].usedTimes++;const bt=J[T.__cacheKey];bt!==void 0&&(J[T.__cacheKey].usedTimes--,bt.usedTimes===0&&M(x)),T.__cacheKey=Y,T.__webglTexture=J[Y].texture}return O}function q(T,x,O){let Z=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=s.TEXTURE_3D);const J=ee(T,x),Y=x.source;e.bindTexture(Z,T.__webglTexture,s.TEXTURE0+O);const bt=n.get(Y);if(Y.version!==bt.__version||J===!0){e.activeTexture(s.TEXTURE0+O);const ut=Qt.getPrimaries(Qt.workingColorSpace),gt=x.colorSpace===Xn?null:Qt.getPrimaries(x.colorSpace),Bt=x.colorSpace===Xn||ut===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let nt=_(x.image,!1,i.maxTextureSize);nt=ce(x,nt);const xt=r.convert(x.format,x.colorSpace),Lt=r.convert(x.type);let Dt=b(x.internalFormat,xt,Lt,x.colorSpace,x.isVideoTexture);kt(Z,x);let yt;const tt=x.mipmaps,st=x.isVideoTexture!==!0,Ct=bt.__version===void 0||J===!0,I=Y.dataReady,ot=L(x,nt);if(x.isDepthTexture)Dt=S(x.format===Qi,x.type),Ct&&(st?e.texStorage2D(s.TEXTURE_2D,1,Dt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Dt,nt.width,nt.height,0,xt,Lt,null));else if(x.isDataTexture)if(tt.length>0){st&&Ct&&e.texStorage2D(s.TEXTURE_2D,ot,Dt,tt[0].width,tt[0].height);for(let X=0,K=tt.length;X<K;X++)yt=tt[X],st?I&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,yt.width,yt.height,xt,Lt,yt.data):e.texImage2D(s.TEXTURE_2D,X,Dt,yt.width,yt.height,0,xt,Lt,yt.data);x.generateMipmaps=!1}else st?(Ct&&e.texStorage2D(s.TEXTURE_2D,ot,Dt,nt.width,nt.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,Lt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,Dt,nt.width,nt.height,0,xt,Lt,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){st&&Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Dt,tt[0].width,tt[0].height,nt.depth);for(let X=0,K=tt.length;X<K;X++)if(yt=tt[X],x.format!==un)if(xt!==null)if(st){if(I)if(x.layerUpdates.size>0){const pt=Ko(yt.width,yt.height,x.format,x.type);for(const ft of x.layerUpdates){const Nt=yt.data.subarray(ft*pt/yt.data.BYTES_PER_ELEMENT,(ft+1)*pt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ft,yt.width,yt.height,1,xt,Nt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,yt.width,yt.height,nt.depth,xt,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Dt,yt.width,yt.height,nt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,yt.width,yt.height,nt.depth,xt,Lt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,Dt,yt.width,yt.height,nt.depth,0,xt,Lt,yt.data)}else{st&&Ct&&e.texStorage2D(s.TEXTURE_2D,ot,Dt,tt[0].width,tt[0].height);for(let X=0,K=tt.length;X<K;X++)yt=tt[X],x.format!==un?xt!==null?st?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,X,Dt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?I&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,yt.width,yt.height,xt,Lt,yt.data):e.texImage2D(s.TEXTURE_2D,X,Dt,yt.width,yt.height,0,xt,Lt,yt.data)}else if(x.isDataArrayTexture)if(st){if(Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Dt,nt.width,nt.height,nt.depth),I)if(x.layerUpdates.size>0){const X=Ko(nt.width,nt.height,x.format,x.type);for(const K of x.layerUpdates){const pt=nt.data.subarray(K*X/nt.data.BYTES_PER_ELEMENT,(K+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,xt,Lt,pt)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Lt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,nt.width,nt.height,nt.depth,0,xt,Lt,nt.data);else if(x.isData3DTexture)st?(Ct&&e.texStorage3D(s.TEXTURE_3D,ot,Dt,nt.width,nt.height,nt.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Lt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,nt.width,nt.height,nt.depth,0,xt,Lt,nt.data);else if(x.isFramebufferTexture){if(Ct)if(st)e.texStorage2D(s.TEXTURE_2D,ot,Dt,nt.width,nt.height);else{let X=nt.width,K=nt.height;for(let pt=0;pt<ot;pt++)e.texImage2D(s.TEXTURE_2D,pt,Dt,X,K,0,xt,Lt,null),X>>=1,K>>=1}}else if(tt.length>0){if(st&&Ct){const X=Et(tt[0]);e.texStorage2D(s.TEXTURE_2D,ot,Dt,X.width,X.height)}for(let X=0,K=tt.length;X<K;X++)yt=tt[X],st?I&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,xt,Lt,yt):e.texImage2D(s.TEXTURE_2D,X,Dt,xt,Lt,yt);x.generateMipmaps=!1}else if(st){if(Ct){const X=Et(nt);e.texStorage2D(s.TEXTURE_2D,ot,Dt,X.width,X.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Lt,nt)}else e.texImage2D(s.TEXTURE_2D,0,Dt,xt,Lt,nt);m(x)&&u(Z),bt.__version=Y.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function rt(T,x,O){if(x.image.length!==6)return;const Z=ee(T,x),J=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+O);const Y=n.get(J);if(J.version!==Y.__version||Z===!0){e.activeTexture(s.TEXTURE0+O);const bt=Qt.getPrimaries(Qt.workingColorSpace),ut=x.colorSpace===Xn?null:Qt.getPrimaries(x.colorSpace),gt=x.colorSpace===Xn||bt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Bt=x.isCompressedTexture||x.image[0].isCompressedTexture,nt=x.image[0]&&x.image[0].isDataTexture,xt=[];for(let K=0;K<6;K++)!Bt&&!nt?xt[K]=_(x.image[K],!0,i.maxCubemapSize):xt[K]=nt?x.image[K].image:x.image[K],xt[K]=ce(x,xt[K]);const Lt=xt[0],Dt=r.convert(x.format,x.colorSpace),yt=r.convert(x.type),tt=b(x.internalFormat,Dt,yt,x.colorSpace),st=x.isVideoTexture!==!0,Ct=Y.__version===void 0||Z===!0,I=J.dataReady;let ot=L(x,Lt);kt(s.TEXTURE_CUBE_MAP,x);let X;if(Bt){st&&Ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,tt,Lt.width,Lt.height);for(let K=0;K<6;K++){X=xt[K].mipmaps;for(let pt=0;pt<X.length;pt++){const ft=X[pt];x.format!==un?Dt!==null?st?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,ft.width,ft.height,Dt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,tt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,ft.width,ft.height,Dt,yt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,tt,ft.width,ft.height,0,Dt,yt,ft.data)}}}else{if(X=x.mipmaps,st&&Ct){X.length>0&&ot++;const K=Et(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,tt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){st?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xt[K].width,xt[K].height,Dt,yt,xt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,tt,xt[K].width,xt[K].height,0,Dt,yt,xt[K].data);for(let pt=0;pt<X.length;pt++){const Nt=X[pt].image[K].image;st?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Nt.width,Nt.height,Dt,yt,Nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,tt,Nt.width,Nt.height,0,Dt,yt,Nt.data)}}else{st?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,yt,xt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,tt,Dt,yt,xt[K]);for(let pt=0;pt<X.length;pt++){const ft=X[pt];st?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Dt,yt,ft.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,tt,Dt,yt,ft.image[K])}}}m(x)&&u(s.TEXTURE_CUBE_MAP),Y.__version=J.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function St(T,x,O,Z,J,Y){const bt=r.convert(O.format,O.colorSpace),ut=r.convert(O.type),gt=b(O.internalFormat,bt,ut,O.colorSpace),Bt=n.get(x),nt=n.get(O);if(nt.__renderTarget=x,!Bt.__hasExternalTextures){const xt=Math.max(1,x.width>>Y),Lt=Math.max(1,x.height>>Y);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,gt,xt,Lt,x.depth,0,bt,ut,null):e.texImage2D(J,Y,gt,xt,Lt,0,bt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Xt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,J,nt.__webglTexture,0,Vt(x)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,J,nt.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(T,x,O){if(s.bindRenderbuffer(s.RENDERBUFFER,T),x.depthBuffer){const Z=x.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Y=S(x.stencilBuffer,J),bt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=Vt(x);Xt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Y,x.width,x.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Y,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Y,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,T)}else{const Z=x.textures;for(let J=0;J<Z.length;J++){const Y=Z[J],bt=r.convert(Y.format,Y.colorSpace),ut=r.convert(Y.type),gt=b(Y.internalFormat,bt,ut,Y.colorSpace),Bt=Vt(x);O&&Xt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,gt,x.width,x.height):Xt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Bt,gt,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,gt,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);const J=Z.__webglTexture,Y=Vt(x);if(x.depthTexture.format===Yi)Xt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(x.depthTexture.format===Qi)Xt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ht(T){const x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Z}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pt(x.__webglFramebuffer,T)}else if(O){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=s.createRenderbuffer(),dt(x.__webglDepthbuffer[Z],T,!1);else{const J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),dt(x.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(T,x,O){const Z=n.get(T);x!==void 0&&St(Z.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ht(T)}function le(T){const x=T.texture,O=n.get(T),Z=n.get(x);T.addEventListener("dispose",A);const J=T.textures,Y=T.isWebGLCubeRenderTarget===!0,bt=J.length>1;if(bt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=x.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ut]=[];for(let gt=0;gt<x.mipmaps.length;gt++)O.__webglFramebuffer[ut][gt]=s.createFramebuffer()}else O.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ut=0;ut<x.mipmaps.length;ut++)O.__webglFramebuffer[ut]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(bt)for(let ut=0,gt=J.length;ut<gt;ut++){const Bt=n.get(J[ut]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&Xt(T)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ut=0;ut<J.length;ut++){const gt=J[ut];O.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ut]);const Bt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),xt=b(gt.internalFormat,Bt,nt,gt.colorSpace,T.isXRRenderTarget===!0),Lt=Vt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,xt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,O.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),dt(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),kt(s.TEXTURE_CUBE_MAP,x);for(let ut=0;ut<6;ut++)if(x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)St(O.__webglFramebuffer[ut][gt],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else St(O.__webglFramebuffer[ut],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(x)&&u(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ut=0,gt=J.length;ut<gt;ut++){const Bt=J[ut],nt=n.get(Bt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),kt(s.TEXTURE_2D,Bt),St(O.__webglFramebuffer,T,Bt,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,0),m(Bt)&&u(s.TEXTURE_2D)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,Z.__webglTexture),kt(ut,x),x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)St(O.__webglFramebuffer[gt],T,x,s.COLOR_ATTACHMENT0,ut,gt);else St(O.__webglFramebuffer,T,x,s.COLOR_ATTACHMENT0,ut,0);m(x)&&u(ut),e.unbindTexture()}T.depthBuffer&&Ht(T)}function he(T){const x=T.textures;for(let O=0,Z=x.length;O<Z;O++){const J=x[O];if(m(J)){const Y=E(T),bt=n.get(J).__webglTexture;e.bindTexture(Y,bt),u(Y),e.unbindTexture()}}}const Wt=[],R=[];function Re(T){if(T.samples>0){if(Xt(T)===!1){const x=T.textures,O=T.width,Z=T.height;let J=s.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(T),ut=x.length>1;if(ut)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[gt]);const Bt=n.get(x[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Bt,0)}s.blitFramebuffer(0,0,O,Z,0,0,O,Z,J,s.NEAREST),l===!0&&(Wt.length=0,R.length=0,Wt.push(s.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Wt.push(Y),R.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[gt]);const Bt=n.get(x[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Vt(T){return Math.min(i.maxSamples,T.samples)}function Xt(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Mt(T){const x=a.render.frame;c.get(T)!==x&&(c.set(T,x),T.update())}function ce(T,x){const O=T.colorSpace,Z=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==ts&&O!==Xn&&(Qt.getTransfer(O)===re?(Z!==un||J!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function Et(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=P,this.resetTextureUnits=H,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=It,this.setupRenderTarget=le,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Xt}function Tm(s,t){function e(n,i=Xn){let r;const a=Qt.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===Wa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return s.BYTE;if(n===Dl)return s.SHORT;if(n===Ms)return s.UNSIGNED_SHORT;if(n===Ha)return s.INT;if(n===pi)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===bs)return s.HALF_FLOAT;if(n===Nl)return s.ALPHA;if(n===Fl)return s.RGB;if(n===un)return s.RGBA;if(n===Bl)return s.LUMINANCE;if(n===Ol)return s.LUMINANCE_ALPHA;if(n===Yi)return s.DEPTH_COMPONENT;if(n===Qi)return s.DEPTH_STENCIL;if(n===kl)return s.RED;if(n===Ya)return s.RED_INTEGER;if(n===zl)return s.RG;if(n===qa)return s.RG_INTEGER;if(n===Za)return s.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===fa||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===_a||n===xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ga||n===_a)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===va||n===Sa||n===Ma||n===Ta||n===ba||n===Ea||n===wa||n===Aa||n===Ra||n===Pa||n===Ca||n===Ia||n===La)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===La)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ar||n===Da||n===Ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ar)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Na||n===Fa||n===Ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ar)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const bm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Em=`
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

}`;class wm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Be,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $n({vertexShader:bm,fragmentShader:Em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Am extends ns{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,p=null,f=null,g=null;const _=new wm,m=e.getContextAttributes();let u=null,E=null;const b=[],S=[],L=new Gt;let w=null;const A=new Ye;A.viewport=new oe;const U=new Ye;U.viewport=new oe;const M=[A,U],v=new qh;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=b[q];return rt===void 0&&(rt=new Gr,b[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=b[q];return rt===void 0&&(rt=new Gr,b[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=b[q];return rt===void 0&&(rt=new Gr,b[q]=rt),rt.getHandSpace()};function P(q){const rt=S.indexOf(q.inputSource);if(rt===-1)return;const St=b[rt];St!==void 0&&(St.update(q.inputSource,q.frame,h||a),St.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",z);for(let q=0;q<b.length;q++){const rt=S[q];rt!==null&&(S[q]=null,b[q].disconnect(rt))}C=null,H=null,_.reset(),t.setRenderTarget(u),f=null,p=null,d=null,i=null,E=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(u=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",F),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,dt=null,Pt=null;m.depth&&(Pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=m.stencil?Qi:Yi,dt=m.stencil?Ji:pi);const Ht={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};d=new XRWebGLBinding(i,e),p=d.createProjectionLayer(Ht),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new mi(p.textureWidth,p.textureHeight,{format:un,type:Un,depthTexture:new ec(p.textureWidth,p.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const St={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new mi(f.framebufferWidth,f.framebufferHeight,{format:un,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(q){for(let rt=0;rt<q.removed.length;rt++){const St=q.removed[rt],dt=S.indexOf(St);dt>=0&&(S[dt]=null,b[dt].disconnect(St))}for(let rt=0;rt<q.added.length;rt++){const St=q.added[rt];let dt=S.indexOf(St);if(dt===-1){for(let Ht=0;Ht<b.length;Ht++)if(Ht>=S.length){S.push(St),dt=Ht;break}else if(S[Ht]===null){S[Ht]=St,dt=Ht;break}if(dt===-1)break}const Pt=b[dt];Pt&&Pt.connect(St)}}const V=new B,$=new B;function W(q,rt,St){V.setFromMatrixPosition(rt.matrixWorld),$.setFromMatrixPosition(St.matrixWorld);const dt=V.distanceTo($),Pt=rt.projectionMatrix.elements,Ht=St.projectionMatrix.elements,It=Pt[14]/(Pt[10]-1),le=Pt[14]/(Pt[10]+1),he=(Pt[9]+1)/Pt[5],Wt=(Pt[9]-1)/Pt[5],R=(Pt[8]-1)/Pt[0],Re=(Ht[8]+1)/Ht[0],Vt=It*R,Xt=It*Re,Mt=dt/(-R+Re),ce=Mt*-R;if(rt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ce),q.translateZ(Mt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Pt[10]===-1)q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Et=It+Mt,T=le+Mt,x=Vt-ce,O=Xt+(dt-ce),Z=he*le/T*Et,J=Wt*le/T*Et;q.projectionMatrix.makePerspective(x,O,Z,J,Et,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ct(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let rt=q.near,St=q.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(St=_.depthFar)),v.near=U.near=A.near=rt,v.far=U.far=A.far=St,(C!==v.near||H!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,H=v.far),A.layers.mask=q.layers.mask|2,U.layers.mask=q.layers.mask|4,v.layers.mask=A.layers.mask|U.layers.mask;const dt=q.parent,Pt=v.cameras;ct(v,dt);for(let Ht=0;Ht<Pt.length;Ht++)ct(Pt[Ht],dt);Pt.length===2?W(v,A,U):v.projectionMatrix.copy(A.projectionMatrix),mt(q,v,dt)};function mt(q,rt,St){St===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(St.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ur*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let wt=null;function kt(q,rt){if(c=rt.getViewerPose(h||a),g=rt,c!==null){const St=c.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let dt=!1;St.length!==v.cameras.length&&(v.cameras.length=0,dt=!0);for(let It=0;It<St.length;It++){const le=St[It];let he=null;if(f!==null)he=f.getViewport(le);else{const R=d.getViewSubImage(p,le);he=R.viewport,It===0&&(t.setRenderTargetTextures(E,R.colorTexture,p.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(E))}let Wt=M[It];Wt===void 0&&(Wt=new Ye,Wt.layers.enable(It),Wt.viewport=new oe,M[It]=Wt),Wt.matrix.fromArray(le.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(le.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(he.x,he.y,he.width,he.height),It===0&&(v.matrix.copy(Wt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),dt===!0&&v.cameras.push(Wt)}const Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const It=d.getDepthInformation(St[0]);It&&It.isValid&&It.texture&&_.init(t,It,i.renderState)}}for(let St=0;St<b.length;St++){const dt=S[St],Pt=b[St];dt!==null&&Pt!==void 0&&Pt.update(dt,rt,h||a)}wt&&wt(q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const ee=new ic;ee.setAnimationLoop(kt),this.setAnimationLoop=function(q){wt=q},this.dispose=function(){}}}const ii=new Mn,Rm=new me;function Pm(s,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,$l(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function i(m,u,E,b,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),c(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,S)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,E,b):u.isSpriteMaterial?h(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ze&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ze&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const E=t.get(u),b=E.envMap,S=E.envMapRotation;b&&(m.envMap.value=b,ii.copy(S),ii.x*=-1,ii.y*=-1,ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(ii)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,E,b){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=b*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ze&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const E=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cm(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){const S=b.program;n.uniformBlockBinding(E,S)}function h(E,b){let S=i[E.id];S===void 0&&(g(E),S=c(E),i[E.id]=S,E.addEventListener("dispose",m));const L=b.program;n.updateUBOMapping(E,L);const w=t.render.frame;r[E.id]!==w&&(p(E),r[E.id]=w)}function c(E){const b=d();E.__bindingPointIndex=b;const S=s.createBuffer(),L=E.__size,w=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,L,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,S),S}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const b=i[E.id],S=E.uniforms,L=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,A=S.length;w<A;w++){const U=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,v=U.length;M<v;M++){const C=U[M];if(f(C,w,M,L)===!0){const H=C.__offset,P=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let z=0;z<P.length;z++){const V=P[z],$=_(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,H+F,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,b,S,L){const w=E.value,A=b+"_"+S;if(L[A]===void 0)return typeof w=="number"||typeof w=="boolean"?L[A]=w:L[A]=w.clone(),!0;{const U=L[A];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return L[A]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function g(E){const b=E.uniforms;let S=0;const L=16;for(let A=0,U=b.length;A<U;A++){const M=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,C=M.length;v<C;v++){const H=M[v],P=Array.isArray(H.value)?H.value:[H.value];for(let F=0,z=P.length;F<z;F++){const V=P[F],$=_(V),W=S%L,ct=W%$.boundary,mt=W+ct;S+=ct,mt!==0&&L-mt<$.storage&&(S+=L-mt),H.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=$.storage}}}const w=S%L;return w>0&&(S+=L-w),E.__size=S,E.__cache={},this}function _(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function u(){for(const E in i)s.deleteBuffer(i[E]);a=[],i={},r={}}return{bind:l,update:h,dispose:u}}class Im{constructor(t={}){const{canvas:e=ih(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=qn,this.toneMappingExposure=1;const S=this;let L=!1,w=0,A=0,U=null,M=-1,v=null;const C=new oe,H=new oe;let P=null;const F=new Zt(0);let z=0,V=e.width,$=e.height,W=1,ct=null,mt=null;const wt=new oe(0,0,V,$),kt=new oe(0,0,V,$);let ee=!1;const q=new Ja;let rt=!1,St=!1;this.transmissionResolutionScale=1;const dt=new me,Pt=new me,Ht=new B,It=new oe,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function Wt(){return U===null?W:1}let R=n;function Re(y,D){return e.getContext(y,D)}try{const y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ga}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),R===null){const D="webgl2";if(R=Re(D,y),R===null)throw Re(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Vt,Xt,Mt,ce,Et,T,x,O,Z,J,Y,bt,ut,gt,Bt,nt,xt,Lt,Dt,yt,tt,st,Ct,I;function ot(){Vt=new Gf(R),Vt.init(),st=new Tm(R,Vt),Xt=new Uf(R,Vt,t,st),Mt=new Sm(R,Vt),Xt.reverseDepthBuffer&&p&&Mt.buffers.depth.setReversed(!0),ce=new Wf(R),Et=new lm,T=new Mm(R,Vt,Mt,Et,Xt,st,ce),x=new Ff(S),O=new zf(S),Z=new Kh(R),Ct=new Lf(R,Z),J=new Vf(R,Z,ce,Ct),Y=new Yf(R,J,Z,ce),Dt=new Xf(R,Xt,T),nt=new Nf(Et),bt=new om(S,x,O,Vt,Xt,Ct,nt),ut=new Pm(S,Et),gt=new hm,Bt=new gm(Vt),Lt=new If(S,x,O,Mt,Y,f,l),xt=new ym(S,Y,Xt),I=new Cm(R,ce,Xt,Mt),yt=new Df(R,Vt,ce),tt=new Hf(R,Vt,ce),ce.programs=bt.programs,S.capabilities=Xt,S.extensions=Vt,S.properties=Et,S.renderLists=gt,S.shadowMap=xt,S.state=Mt,S.info=ce}ot();const X=new Am(S,R);this.xr=X,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const y=Vt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Vt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(y){y!==void 0&&(W=y,this.setSize(V,$,!1))},this.getSize=function(y){return y.set(V,$)},this.setSize=function(y,D,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=y,$=D,e.width=Math.floor(y*W),e.height=Math.floor(D*W),k===!0&&(e.style.width=y+"px",e.style.height=D+"px"),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(V*W,$*W).floor()},this.setDrawingBufferSize=function(y,D,k){V=y,$=D,W=k,e.width=Math.floor(y*k),e.height=Math.floor(D*k),this.setViewport(0,0,y,D)},this.getCurrentViewport=function(y){return y.copy(C)},this.getViewport=function(y){return y.copy(wt)},this.setViewport=function(y,D,k,G){y.isVector4?wt.set(y.x,y.y,y.z,y.w):wt.set(y,D,k,G),Mt.viewport(C.copy(wt).multiplyScalar(W).round())},this.getScissor=function(y){return y.copy(kt)},this.setScissor=function(y,D,k,G){y.isVector4?kt.set(y.x,y.y,y.z,y.w):kt.set(y,D,k,G),Mt.scissor(H.copy(kt).multiplyScalar(W).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(y){Mt.setScissorTest(ee=y)},this.setOpaqueSort=function(y){ct=y},this.setTransparentSort=function(y){mt=y},this.getClearColor=function(y){return y.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,k=!0){let G=0;if(y){let N=!1;if(U!==null){const et=U.texture.format;N=et===Za||et===qa||et===Ya}if(N){const et=U.texture.type,lt=et===Un||et===pi||et===Ms||et===Ji||et===Wa||et===Xa,Q=Lt.getClearColor(),it=Lt.getClearAlpha(),_t=Q.r,Tt=Q.g,vt=Q.b;lt?(g[0]=_t,g[1]=Tt,g[2]=vt,g[3]=it,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=_t,_[1]=Tt,_[2]=vt,_[3]=it,R.clearBufferiv(R.COLOR,0,_))}else G|=R.COLOR_BUFFER_BIT}D&&(G|=R.DEPTH_BUFFER_BIT),k&&(G|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Lt.dispose(),gt.dispose(),Bt.dispose(),Et.dispose(),x.dispose(),O.dispose(),Y.dispose(),Ct.dispose(),I.dispose(),bt.dispose(),X.dispose(),X.removeEventListener("sessionstart",_i),X.removeEventListener("sessionend",xi),pn.stop()};function K(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const y=ce.autoReset,D=xt.enabled,k=xt.autoUpdate,G=xt.needsUpdate,N=xt.type;ot(),ce.autoReset=y,xt.enabled=D,xt.autoUpdate=k,xt.needsUpdate=G,xt.type=N}function ft(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Nt(y){const D=y.target;D.removeEventListener("dispose",Nt),se(D)}function se(y){xe(y),Et.remove(y)}function xe(y){const D=Et.get(y).programs;D!==void 0&&(D.forEach(function(k){bt.releaseProgram(k)}),y.isShaderMaterial&&bt.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,k,G,N,et){D===null&&(D=le);const lt=N.isMesh&&N.matrixWorld.determinant()<0,Q=cs(y,D,k,G,N);Mt.setMaterial(G,lt);let it=k.index,_t=1;if(G.wireframe===!0){if(it=J.getWireframeAttribute(k),it===void 0)return;_t=2}const Tt=k.drawRange,vt=k.attributes.position;let Yt=Tt.start*_t,Jt=(Tt.start+Tt.count)*_t;et!==null&&(Yt=Math.max(Yt,et.start*_t),Jt=Math.min(Jt,(et.start+et.count)*_t)),it!==null?(Yt=Math.max(Yt,0),Jt=Math.min(Jt,it.count)):vt!=null&&(Yt=Math.max(Yt,0),Jt=Math.min(Jt,vt.count));const ge=Jt-Yt;if(ge<0||ge===1/0)return;Ct.setup(N,G,Q,k,it);let de,Kt=yt;if(it!==null&&(de=Z.get(it),Kt=tt,Kt.setIndex(de)),N.isMesh)G.wireframe===!0?(Mt.setLineWidth(G.wireframeLinewidth*Wt()),Kt.setMode(R.LINES)):Kt.setMode(R.TRIANGLES);else if(N.isLine){let Rt=G.linewidth;Rt===void 0&&(Rt=1),Mt.setLineWidth(Rt*Wt()),N.isLineSegments?Kt.setMode(R.LINES):N.isLineLoop?Kt.setMode(R.LINE_LOOP):Kt.setMode(R.LINE_STRIP)}else N.isPoints?Kt.setMode(R.POINTS):N.isSprite&&Kt.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)oi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Kt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Rt=N._multiDrawStarts,_e=N._multiDrawCounts,qt=N._multiDrawCount,Ke=it?Z.get(it).bytesPerElement:1,Fn=Et.get(G).currentProgram.getUniforms();for(let Oe=0;Oe<qt;Oe++)Fn.setValue(R,"_gl_DrawID",Oe),Kt.render(Rt[Oe]/Ke,_e[Oe])}else if(N.isInstancedMesh)Kt.renderInstances(Yt,ge,N.count);else if(k.isInstancedBufferGeometry){const Rt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,_e=Math.min(k.instanceCount,Rt);Kt.renderInstances(Yt,ge,_e)}else Kt.render(Yt,ge)};function jt(y,D,k){y.transparent===!0&&y.side===qe&&y.forceSinglePass===!1?(y.side=Ze,y.needsUpdate=!0,jn(y,D,k),y.side=Kn,y.needsUpdate=!0,jn(y,D,k),y.side=qe):jn(y,D,k)}this.compile=function(y,D,k=null){k===null&&(k=y),u=Bt.get(k),u.init(D),b.push(u),k.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),y!==k&&y.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();const G=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const et=N.material;if(et)if(Array.isArray(et))for(let lt=0;lt<et.length;lt++){const Q=et[lt];jt(Q,k,N),G.add(Q)}else jt(et,k,N),G.add(et)}),u=b.pop(),G},this.compileAsync=function(y,D,k=null){const G=this.compile(y,D,k);return new Promise(N=>{function et(){if(G.forEach(function(lt){Et.get(lt).currentProgram.isReady()&&G.delete(lt)}),G.size===0){N(y);return}setTimeout(et,10)}Vt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let We=null;function en(y){We&&We(y)}function _i(){pn.stop()}function xi(){pn.start()}const pn=new ic;pn.setAnimationLoop(en),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(y){We=y,X.setAnimationLoop(y),y===null?pn.stop():pn.start()},X.addEventListener("sessionstart",_i),X.addEventListener("sessionend",xi),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(D),D=X.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,D,U),u=Bt.get(y,b.length),u.init(D),b.push(u),Pt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(Pt),St=this.localClippingEnabled,rt=nt.init(this.clippingPlanes,St),m=gt.get(y,E.length),m.init(),E.push(m),X.enabled===!0&&X.isPresenting===!0){const et=S.xr.getDepthSensingMesh();et!==null&&yi(et,D,-1/0,S.sortObjects)}yi(y,D,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ct,mt),he=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,he&&Lt.addToRenderList(m,y),this.info.render.frame++,rt===!0&&nt.beginShadows();const k=u.state.shadowsArray;xt.render(k,y,D),rt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,N=m.transmissive;if(u.setupLights(),D.isArrayCamera){const et=D.cameras;if(N.length>0)for(let lt=0,Q=et.length;lt<Q;lt++){const it=et[lt];os(G,N,y,it)}he&&Lt.render(y);for(let lt=0,Q=et.length;lt<Q;lt++){const it=et[lt];as(m,y,it,it.viewport)}}else N.length>0&&os(G,N,y,D),he&&Lt.render(y),as(m,y,D);U!==null&&A===0&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),y.isScene===!0&&y.onAfterRender(S,y,D),Ct.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(u=b[b.length-1],rt===!0&&nt.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function yi(y,D,k,G){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){G&&It.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Pt);const lt=Y.update(y),Q=y.material;Q.visible&&m.push(y,lt,Q,k,It.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){const lt=Y.update(y),Q=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),It.copy(y.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),It.copy(lt.boundingSphere.center)),It.applyMatrix4(y.matrixWorld).applyMatrix4(Pt)),Array.isArray(Q)){const it=lt.groups;for(let _t=0,Tt=it.length;_t<Tt;_t++){const vt=it[_t],Yt=Q[vt.materialIndex];Yt&&Yt.visible&&m.push(y,lt,Yt,k,It.z,vt)}}else Q.visible&&m.push(y,lt,Q,k,It.z,null)}}const et=y.children;for(let lt=0,Q=et.length;lt<Q;lt++)yi(et[lt],D,k,G)}function as(y,D,k,G){const N=y.opaque,et=y.transmissive,lt=y.transparent;u.setupLightsView(k),rt===!0&&nt.setGlobalState(S.clippingPlanes,k),G&&Mt.viewport(C.copy(G)),N.length>0&&Nn(N,D,k),et.length>0&&Nn(et,D,k),lt.length>0&&Nn(lt,D,k),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function os(y,D,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new mi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?bs:Un,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const et=u.state.transmissionRenderTarget[G.id],lt=G.viewport||C;et.setSize(lt.z*S.transmissionResolutionScale,lt.w*S.transmissionResolutionScale);const Q=S.getRenderTarget();S.setRenderTarget(et),S.getClearColor(F),z=S.getClearAlpha(),z<1&&S.setClearColor(16777215,.5),S.clear(),he&&Lt.render(k);const it=S.toneMapping;S.toneMapping=qn;const _t=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),rt===!0&&nt.setGlobalState(S.clippingPlanes,G),Nn(y,k,G),T.updateMultisampleRenderTarget(et),T.updateRenderTargetMipmap(et),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let vt=0,Yt=D.length;vt<Yt;vt++){const Jt=D[vt],ge=Jt.object,de=Jt.geometry,Kt=Jt.material,Rt=Jt.group;if(Kt.side===qe&&ge.layers.test(G.layers)){const _e=Kt.side;Kt.side=Ze,Kt.needsUpdate=!0,vi(ge,k,G,de,Kt,Rt),Kt.side=_e,Kt.needsUpdate=!0,Tt=!0}}Tt===!0&&(T.updateMultisampleRenderTarget(et),T.updateRenderTargetMipmap(et))}S.setRenderTarget(Q),S.setClearColor(F,z),_t!==void 0&&(G.viewport=_t),S.toneMapping=it}function Nn(y,D,k){const G=D.isScene===!0?D.overrideMaterial:null;for(let N=0,et=y.length;N<et;N++){const lt=y[N],Q=lt.object,it=lt.geometry,_t=G===null?lt.material:G,Tt=lt.group;Q.layers.test(k.layers)&&vi(Q,D,k,it,_t,Tt)}}function vi(y,D,k,G,N,et){y.onBeforeRender(S,D,k,G,N,et),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(S,D,k,G,y,et),N.transparent===!0&&N.side===qe&&N.forceSinglePass===!1?(N.side=Ze,N.needsUpdate=!0,S.renderBufferDirect(k,D,G,N,y,et),N.side=Kn,N.needsUpdate=!0,S.renderBufferDirect(k,D,G,N,y,et),N.side=qe):S.renderBufferDirect(k,D,G,N,y,et),y.onAfterRender(S,D,k,G,N,et)}function jn(y,D,k){D.isScene!==!0&&(D=le);const G=Et.get(y),N=u.state.lights,et=u.state.shadowsArray,lt=N.state.version,Q=bt.getParameters(y,N.state,et,D,k),it=bt.getProgramCacheKey(Q);let _t=G.programs;G.environment=y.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(y.isMeshStandardMaterial?O:x).get(y.envMap||G.environment),G.envMapRotation=G.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,_t===void 0&&(y.addEventListener("dispose",Nt),_t=new Map,G.programs=_t);let Tt=_t.get(it);if(Tt!==void 0){if(G.currentProgram===Tt&&G.lightsStateVersion===lt)return mn(y,Q),Tt}else Q.uniforms=bt.getUniforms(y),y.onBeforeCompile(Q,S),Tt=bt.acquireProgram(Q,it),_t.set(it,Tt),G.uniforms=Q.uniforms;const vt=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(vt.clippingPlanes=nt.uniform),mn(y,Q),G.needsLights=As(y),G.lightsStateVersion=lt,G.needsLights&&(vt.ambientLightColor.value=N.state.ambient,vt.lightProbe.value=N.state.probe,vt.directionalLights.value=N.state.directional,vt.directionalLightShadows.value=N.state.directionalShadow,vt.spotLights.value=N.state.spot,vt.spotLightShadows.value=N.state.spotShadow,vt.rectAreaLights.value=N.state.rectArea,vt.ltc_1.value=N.state.rectAreaLTC1,vt.ltc_2.value=N.state.rectAreaLTC2,vt.pointLights.value=N.state.point,vt.pointLightShadows.value=N.state.pointShadow,vt.hemisphereLights.value=N.state.hemi,vt.directionalShadowMap.value=N.state.directionalShadowMap,vt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,vt.spotShadowMap.value=N.state.spotShadowMap,vt.spotLightMatrix.value=N.state.spotLightMatrix,vt.spotLightMap.value=N.state.spotLightMap,vt.pointShadowMap.value=N.state.pointShadowMap,vt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Tt,G.uniformsList=null,Tt}function ls(y){if(y.uniformsList===null){const D=y.currentProgram.getUniforms();y.uniformsList=or.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function mn(y,D){const k=Et.get(y);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.batchingColor=D.batchingColor,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.instancingMorph=D.instancingMorph,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function cs(y,D,k,G,N){D.isScene!==!0&&(D=le),T.resetTextureUnits();const et=D.fog,lt=G.isMeshStandardMaterial?D.environment:null,Q=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ts,it=(G.isMeshStandardMaterial?O:x).get(G.envMap||lt),_t=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Tt=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),vt=!!k.morphAttributes.position,Yt=!!k.morphAttributes.normal,Jt=!!k.morphAttributes.color;let ge=qn;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ge=S.toneMapping);const de=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Kt=de!==void 0?de.length:0,Rt=Et.get(G),_e=u.state.lights;if(rt===!0&&(St===!0||y!==v)){const Pe=y===v&&G.id===M;nt.setState(G,y,Pe)}let qt=!1;G.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==_e.state.version||Rt.outputColorSpace!==Q||N.isBatchedMesh&&Rt.batching===!1||!N.isBatchedMesh&&Rt.batching===!0||N.isBatchedMesh&&Rt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Rt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Rt.instancing===!1||!N.isInstancedMesh&&Rt.instancing===!0||N.isSkinnedMesh&&Rt.skinning===!1||!N.isSkinnedMesh&&Rt.skinning===!0||N.isInstancedMesh&&Rt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Rt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Rt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Rt.instancingMorph===!1&&N.morphTexture!==null||Rt.envMap!==it||G.fog===!0&&Rt.fog!==et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==nt.numPlanes||Rt.numIntersection!==nt.numIntersection)||Rt.vertexAlphas!==_t||Rt.vertexTangents!==Tt||Rt.morphTargets!==vt||Rt.morphNormals!==Yt||Rt.morphColors!==Jt||Rt.toneMapping!==ge||Rt.morphTargetsCount!==Kt)&&(qt=!0):(qt=!0,Rt.__version=G.version);let Ke=Rt.currentProgram;qt===!0&&(Ke=jn(G,D,N));let Fn=!1,Oe=!1,Bn=!1;const ue=Ke.getUniforms(),ke=Rt.uniforms;if(Mt.useProgram(Ke.program)&&(Fn=!0,Oe=!0,Bn=!0),G.id!==M&&(M=G.id,Oe=!0),Fn||v!==y){Mt.buffers.depth.getReversed()?(dt.copy(y.projectionMatrix),rh(dt),ah(dt),ue.setValue(R,"projectionMatrix",dt)):ue.setValue(R,"projectionMatrix",y.projectionMatrix),ue.setValue(R,"viewMatrix",y.matrixWorldInverse);const Le=ue.map.cameraPosition;Le!==void 0&&Le.setValue(R,Ht.setFromMatrixPosition(y.matrixWorld)),Xt.logarithmicDepthBuffer&&ue.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ue.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,Oe=!0,Bn=!0)}if(N.isSkinnedMesh){ue.setOptional(R,N,"bindMatrix"),ue.setOptional(R,N,"bindMatrixInverse");const Pe=N.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ue.setValue(R,"boneTexture",Pe.boneTexture,T))}N.isBatchedMesh&&(ue.setOptional(R,N,"batchingTexture"),ue.setValue(R,"batchingTexture",N._matricesTexture,T),ue.setOptional(R,N,"batchingIdTexture"),ue.setValue(R,"batchingIdTexture",N._indirectTexture,T),ue.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&ue.setValue(R,"batchingColorTexture",N._colorsTexture,T));const ze=k.morphAttributes;if((ze.position!==void 0||ze.normal!==void 0||ze.color!==void 0)&&Dt.update(N,k,Ke),(Oe||Rt.receiveShadow!==N.receiveShadow)&&(Rt.receiveShadow=N.receiveShadow,ue.setValue(R,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ke.envMap.value=it,ke.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null&&(ke.envMapIntensity.value=D.environmentIntensity),Oe&&(ue.setValue(R,"toneMappingExposure",S.toneMappingExposure),Rt.needsLights&&_r(ke,Bn),et&&G.fog===!0&&ut.refreshFogUniforms(ke,et),ut.refreshMaterialUniforms(ke,G,W,$,u.state.transmissionRenderTarget[y.id]),or.upload(R,ls(Rt),ke,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(or.upload(R,ls(Rt),ke,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ue.setValue(R,"center",N.center),ue.setValue(R,"modelViewMatrix",N.modelViewMatrix),ue.setValue(R,"normalMatrix",N.normalMatrix),ue.setValue(R,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Pe=G.uniformsGroups;for(let Le=0,gn=Pe.length;Le<gn;Le++){const on=Pe[Le];I.update(on,Ke),I.bind(on,Ke)}}return Ke}function _r(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function As(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(y,D,k){Et.get(y.texture).__webglTexture=D,Et.get(y.depthTexture).__webglTexture=k;const G=Et.get(y);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=k===void 0,G.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,D){const k=Et.get(y);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0};const Rs=R.createFramebuffer();this.setRenderTarget=function(y,D=0,k=0){U=y,w=D,A=k;let G=!0,N=null,et=!1,lt=!1;if(y){const it=Et.get(y);if(it.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(R.FRAMEBUFFER,null),G=!1;else if(it.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(it.__hasExternalTextures)T.rebindTextures(y,Et.get(y.texture).__webglTexture,Et.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const vt=y.depthTexture;if(it.__boundDepthTexture!==vt){if(vt!==null&&Et.has(vt)&&(y.width!==vt.image.width||y.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}const _t=y.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(lt=!0);const Tt=Et.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Tt[D])?N=Tt[D][k]:N=Tt[D],et=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?N=Et.get(y).__webglMultisampledFramebuffer:Array.isArray(Tt)?N=Tt[k]:N=Tt,C.copy(y.viewport),H.copy(y.scissor),P=y.scissorTest}else C.copy(wt).multiplyScalar(W).floor(),H.copy(kt).multiplyScalar(W).floor(),P=ee;if(k!==0&&(N=Rs),Mt.bindFramebuffer(R.FRAMEBUFFER,N)&&G&&Mt.drawBuffers(y,N),Mt.viewport(C),Mt.scissor(H),Mt.setScissorTest(P),et){const it=Et.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+D,it.__webglTexture,k)}else if(lt){const it=Et.get(y.texture),_t=D;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,it.__webglTexture,k,_t)}else if(y!==null&&k!==0){const it=Et.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,it.__webglTexture,k)}M=-1},this.readRenderTargetPixels=function(y,D,k,G,N,et,lt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Q=Et.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&lt!==void 0&&(Q=Q[lt]),Q){Mt.bindFramebuffer(R.FRAMEBUFFER,Q);try{const it=y.texture,_t=it.format,Tt=it.type;if(!Xt.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-G&&k>=0&&k<=y.height-N&&R.readPixels(D,k,G,N,st.convert(_t),st.convert(Tt),et)}finally{const it=U!==null?Et.get(U).__webglFramebuffer:null;Mt.bindFramebuffer(R.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(y,D,k,G,N,et,lt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Q=Et.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&lt!==void 0&&(Q=Q[lt]),Q){const it=y.texture,_t=it.format,Tt=it.type;if(!Xt.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=y.width-G&&k>=0&&k<=y.height-N){Mt.bindFramebuffer(R.FRAMEBUFFER,Q);const vt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,vt),R.bufferData(R.PIXEL_PACK_BUFFER,et.byteLength,R.STREAM_READ),R.readPixels(D,k,G,N,st.convert(_t),st.convert(Tt),0);const Yt=U!==null?Et.get(U).__webglFramebuffer:null;Mt.bindFramebuffer(R.FRAMEBUFFER,Yt);const Jt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await sh(R,Jt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,vt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,et),R.deleteBuffer(vt),R.deleteSync(Jt),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,D=null,k=0){y.isTexture!==!0&&(oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,y=arguments[1]);const G=Math.pow(2,-k),N=Math.floor(y.image.width*G),et=Math.floor(y.image.height*G),lt=D!==null?D.x:0,Q=D!==null?D.y:0;T.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,k,0,0,lt,Q,N,et),Mt.unbindTexture()};const Ps=R.createFramebuffer(),Cs=R.createFramebuffer();this.copyTextureToTexture=function(y,D,k=null,G=null,N=0,et=null){y.isTexture!==!0&&(oi("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,y=arguments[1],D=arguments[2],et=arguments[3]||0,k=null),et===null&&(N!==0?(oi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=N,N=0):et=0);let lt,Q,it,_t,Tt,vt,Yt,Jt,ge;const de=y.isCompressedTexture?y.mipmaps[et]:y.image;if(k!==null)lt=k.max.x-k.min.x,Q=k.max.y-k.min.y,it=k.isBox3?k.max.z-k.min.z:1,_t=k.min.x,Tt=k.min.y,vt=k.isBox3?k.min.z:0;else{const ze=Math.pow(2,-N);lt=Math.floor(de.width*ze),Q=Math.floor(de.height*ze),y.isDataArrayTexture?it=de.depth:y.isData3DTexture?it=Math.floor(de.depth*ze):it=1,_t=0,Tt=0,vt=0}G!==null?(Yt=G.x,Jt=G.y,ge=G.z):(Yt=0,Jt=0,ge=0);const Kt=st.convert(D.format),Rt=st.convert(D.type);let _e;D.isData3DTexture?(T.setTexture3D(D,0),_e=R.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(T.setTexture2DArray(D,0),_e=R.TEXTURE_2D_ARRAY):(T.setTexture2D(D,0),_e=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,D.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,D.unpackAlignment);const qt=R.getParameter(R.UNPACK_ROW_LENGTH),Ke=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Fn=R.getParameter(R.UNPACK_SKIP_PIXELS),Oe=R.getParameter(R.UNPACK_SKIP_ROWS),Bn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,de.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,de.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,_t),R.pixelStorei(R.UNPACK_SKIP_ROWS,Tt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,vt);const ue=y.isDataArrayTexture||y.isData3DTexture,ke=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){const ze=Et.get(y),Pe=Et.get(D),Le=Et.get(ze.__renderTarget),gn=Et.get(Pe.__renderTarget);Mt.bindFramebuffer(R.READ_FRAMEBUFFER,Le.__webglFramebuffer),Mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let on=0;on<it;on++)ue&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(y).__webglTexture,N,vt+on),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(D).__webglTexture,et,ge+on)),R.blitFramebuffer(_t,Tt,lt,Q,Yt,Jt,lt,Q,R.DEPTH_BUFFER_BIT,R.NEAREST);Mt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||Et.has(y)){const ze=Et.get(y),Pe=Et.get(D);Mt.bindFramebuffer(R.READ_FRAMEBUFFER,Ps),Mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Cs);for(let Le=0;Le<it;Le++)ue?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.__webglTexture,N,vt+Le):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ze.__webglTexture,N),ke?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pe.__webglTexture,et,ge+Le):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pe.__webglTexture,et),N!==0?R.blitFramebuffer(_t,Tt,lt,Q,Yt,Jt,lt,Q,R.COLOR_BUFFER_BIT,R.NEAREST):ke?R.copyTexSubImage3D(_e,et,Yt,Jt,ge+Le,_t,Tt,lt,Q):R.copyTexSubImage2D(_e,et,Yt,Jt,_t,Tt,lt,Q);Mt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ke?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(_e,et,Yt,Jt,ge,lt,Q,it,Kt,Rt,de.data):D.isCompressedArrayTexture?R.compressedTexSubImage3D(_e,et,Yt,Jt,ge,lt,Q,it,Kt,de.data):R.texSubImage3D(_e,et,Yt,Jt,ge,lt,Q,it,Kt,Rt,de):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,et,Yt,Jt,lt,Q,Kt,Rt,de.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,et,Yt,Jt,de.width,de.height,Kt,de.data):R.texSubImage2D(R.TEXTURE_2D,et,Yt,Jt,lt,Q,Kt,Rt,de);R.pixelStorei(R.UNPACK_ROW_LENGTH,qt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ke),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Fn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Oe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Bn),et===0&&D.generateMipmaps&&R.generateMipmap(_e),Mt.unbindTexture()},this.copyTextureToTexture3D=function(y,D,k=null,G=null,N=0){return y.isTexture!==!0&&(oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,G=arguments[1]||null,y=arguments[2],D=arguments[3],N=arguments[4]||0),oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,D,k,G,N)},this.initRenderTarget=function(y){Et.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),Mt.unbindTexture()},this.resetState=function(){w=0,A=0,U=null,Mt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}let si=null;const Lm=new Gh;async function lc(){if(si)return si;const s="/hjdodge/preview/assets/custom/manifest.json";try{const t=await fetch(s,{cache:"no-cache"});if(!t.ok)return si={images:{},audio:{}},si;const e=await t.json();si={images:e.images??{},audio:e.audio??{},generatedAt:e.generatedAt}}catch{si={images:{},audio:{}}}return si}function Cn(s){return`/hjdodge/preview/${s.replace(/^\/+/,"")}`}async function so(s,t){const n=(await lc()).images[s];return n?new Promise(i=>{Lm.load(Cn(n),r=>{r.colorSpace=Ne,i(r)},void 0,()=>i(t()))}):t()}function Ie(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ie(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("2D canvas context unavailable");return[e,n]}function fe(s,t=1,e=1){const n=new Qa(s);return n.wrapS=Ss,n.wrapT=Ss,n.repeat.set(t,e),n.colorSpace=Ne,n.needsUpdate=!0,n}function Dm(){const[s,t]=ie(512,512),e=Ie(101);t.fillStyle="#2c2017",t.fillRect(0,0,512,512);const n=8,i=512/n;for(let r=0;r<n;r++){const a=r*i,o=Math.floor((e()-.5)*18);t.fillStyle=`rgb(${54+o}, ${38+Math.floor(o*.7)}, ${26+Math.floor(o*.5)})`,t.fillRect(0,a+1,512,i-2);for(let h=0;h<26;h++){const c=a+2+e()*(i-4);t.strokeStyle=e()>.5?"rgba(20, 13, 8, 0.35)":"rgba(90, 65, 44, 0.2)",t.lineWidth=1+e()*1.4,t.beginPath(),t.moveTo(0,c),t.bezierCurveTo(170,c+(e()-.5)*5,340,c+(e()-.5)*5,512,c),t.stroke()}t.fillStyle="#140d09",t.fillRect(0,a,512,2);const l=Math.floor((r*193+80)%440+32);t.fillRect(l,a,2,i),t.fillStyle="#1b1410",t.fillRect(l-6,a+10,3,3),t.fillRect(l-6,a+i-13,3,3)}for(let r=0;r<900;r++)t.fillStyle=`rgba(12, 9, 7, ${.08+e()*.14})`,t.fillRect(e()*512,e()*512,1+e()*3,1+e()*3);return fe(s,3,3)}function Um(){const[s,t]=ie(512,512),e=Ie(202),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#2b251f"),n.addColorStop(.2,"#4a4134"),n.addColorStop(.78,"#41382c"),n.addColorStop(1,"#221c16"),t.fillStyle=n,t.fillRect(0,0,512,512);for(let i=0;i<512;i+=32)t.fillStyle=i%64===0?"rgba(28, 22, 17, 0.25)":"rgba(95, 82, 65, 0.1)",t.fillRect(i,0,14,512);for(let i=0;i<18;i++){const r=e()*512,a=60+e()*420,o=18+e()*44,l=t.createRadialGradient(r,a,4,r,a,o);l.addColorStop(0,"rgba(22, 16, 12, 0.36)"),l.addColorStop(1,"rgba(22, 16, 12, 0)"),t.fillStyle=l,t.beginPath(),t.arc(r,a,o,0,Math.PI*2),t.fill()}for(let i=0;i<1e3;i++)t.fillStyle=`rgba(18, 14, 11, ${.06+e()*.1})`,t.fillRect(e()*512,e()*512,2,2);return fe(s,2,1)}function Nm(){const[s,t]=ie(512,512),e=Ie(303);t.fillStyle="#2d2823",t.fillRect(0,0,512,512);for(let n=0;n<45;n++)t.fillStyle=`rgba(18, 15, 12, ${.12+e()*.2})`,t.beginPath(),t.arc(e()*512,e()*512,12+e()*38,0,Math.PI*2),t.fill();t.strokeStyle="rgba(14, 11, 9, 0.55)",t.lineWidth=1.4;for(let n=0;n<6;n++){let i=e()*512,r=e()*512;t.beginPath(),t.moveTo(i,r);for(let a=0;a<8;a++)i+=(e()-.5)*60,r+=(e()-.5)*60,t.lineTo(i,r);t.stroke()}return fe(s,2,2)}function Fm(){const[s,t]=ie(256,256),e=Ie(404);t.fillStyle="#3b2619",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=3)t.fillStyle=e()>.5?"rgba(22, 13, 8, 0.28)":"rgba(84, 55, 36, 0.16)",t.fillRect(0,n,256,2);return fe(s,1,1)}function Bm(){const[s,t]=ie(256,256),e=Ie(505);t.fillStyle="#4e3531",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)t.fillStyle="rgba(24, 14, 13, 0.2)",t.fillRect(n,0,1,256),t.fillRect(0,n,256,1);for(let n=0;n<400;n++)t.fillStyle=`rgba(18, 11, 10, ${.12+e()*.18})`,t.fillRect(e()*256,e()*256,2,2);return fe(s,2,2)}function Om(){const[s,t]=ie(128,128),e=Ie(606);t.fillStyle="#4a4c4e",t.fillRect(0,0,128,128);for(let n=0;n<160;n++)t.fillStyle=e()>.4?"rgba(110, 52, 24, 0.35)":"rgba(25, 25, 27, 0.35)",t.fillRect(e()*128,e()*128,2+e()*6,2+e()*6);return fe(s,1,1)}function km(){const[s,t]=ie(256,256),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#1e2c3f"),e.addColorStop(.65,"#131d2b"),e.addColorStop(1,"#090e15"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=t.createRadialGradient(175,68,6,175,68,72);return n.addColorStop(0,"rgba(195, 218, 245, 0.72)"),n.addColorStop(1,"rgba(195, 218, 245, 0)"),t.fillStyle=n,t.fillRect(0,0,256,256),fe(s,1,1)}function zm(){const[s,t]=ie(128,128);t.fillStyle="#cbb998",t.fillRect(0,0,128,128),t.fillStyle="#3b2b20";for(let e=22;e<=98;e+=14)t.fillRect(16,e,68+e*13%28,3);return fe(s,1,1)}function Gm(){const[s,t]=ie(512,512),e=Ie(707);t.fillStyle="#5c5a55",t.fillRect(0,0,512,512);const n=64;for(let i=0;i<512;i+=n)for(let r=0;r<512;r+=n){const a=Math.floor(78+(e()-.5)*18);t.fillStyle=`rgb(${a}, ${a-3}, ${a-8})`,t.fillRect(r+2,i+2,n-4,n-4)}t.strokeStyle="#1f1b19",t.lineWidth=3;for(let i=0;i<=512;i+=n)t.beginPath(),t.moveTo(i,0),t.lineTo(i,512),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(512,i),t.stroke();for(let i=0;i<22;i++){const r=30+e()*452,a=40+e()*410,o=12+e()*38,l=t.createRadialGradient(r,a,2,r,a,o);l.addColorStop(0,"rgba(92, 11, 11, 0.85)"),l.addColorStop(.6,"rgba(64, 8, 8, 0.55)"),l.addColorStop(1,"rgba(64, 8, 8, 0)"),t.fillStyle=l,t.beginPath(),t.arc(r,a,o,0,Math.PI*2),t.fill(),t.fillStyle="rgba(78, 9, 9, 0.72)";const h=1+Math.floor(e()*3);for(let c=0;c<h;c++){const d=r+(e()-.5)*o,p=18+e()*90;t.fillRect(d,a,2+e()*3,Math.min(p,510-a))}}return fe(s,2,2)}function vl(s,t,e){const[n,i]=ie(512,512),r=Ie(s);i.fillStyle=`rgb(${t}, ${t-2}, ${t-5})`,i.fillRect(0,0,512,512);for(let a=0;a<65;a++){const o=r()*512,l=r()*512,h=16+r()*55,c=i.createRadialGradient(o,l,4,o,l,h),d=r()>.45?18:65;c.addColorStop(0,`rgba(${d}, ${d}, ${d}, 0.22)`),c.addColorStop(1,`rgba(${d}, ${d}, ${d}, 0)`),i.fillStyle=c,i.beginPath(),i.arc(o,l,h,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(12, 11, 10, 0.48)",i.lineWidth=1.5;for(let a=0;a<7;a++){let o=r()*512,l=r()*512;i.beginPath(),i.moveTo(o,l);for(let h=0;h<10;h++)o+=(r()-.5)*48,l+=(r()-.5)*48,i.lineTo(o,l);i.stroke()}for(let a=0;a<1600;a++)i.fillStyle=`rgba(10, 10, 10, ${.07+r()*.14})`,i.fillRect(r()*512,r()*512,2,2);return fe(n,e,e)}function Vm(){const[s,t]=ie(256,256),e=Ie(808),n=32;for(let i=0;i<256;i+=n)for(let r=0;r<256;r+=n){const o=(r+i)/n%2===0?78:42,l=Math.floor((e()-.5)*10);t.fillStyle=`rgb(${o+l}, ${o-4+l}, ${o-10+l})`,t.fillRect(r,i,n,n)}for(let i=0;i<350;i++)t.fillStyle=`rgba(16, 12, 9, ${.08+e()*.16})`,t.fillRect(e()*256,e()*256,2,2);return fe(s,3,3)}function Hm(){const[s,t]=ie(256,256),e=Ie(909);t.fillStyle="#471e1c",t.fillRect(0,0,256,256),t.strokeStyle="#7b5b32",t.lineWidth=8,t.strokeRect(14,14,228,228),t.lineWidth=2,t.strokeRect(28,28,200,200);for(let n=0;n<600;n++)t.fillStyle=`rgba(15, 8, 8, ${.12+e()*.2})`,t.fillRect(e()*256,e()*256,2,2);return fe(s,1,1)}function Wm(){const[s,t]=ie(512,512),e=Ie(1010);t.fillStyle="#252627",t.fillRect(0,0,512,512);const n=8,i=512/n;for(let r=0;r<n;r++){const a=r%2*64;for(let o=-64;o<512;o+=128){const l=Math.floor(42+(e()-.5)*14);t.fillStyle=`rgb(${l}, ${l+1}, ${l+3})`,t.fillRect(o+a+3,r*i+3,122,i-6)}}for(let r=0;r<1e3;r++)t.fillStyle=`rgba(10, 10, 12, ${.1+e()*.16})`,t.fillRect(e()*512,e()*512,2,2);return fe(s,2,1)}function Xm(){const[s,t]=ie(256,256),e=Ie(1111);t.fillStyle="#383b3e",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)t.fillStyle="rgba(20, 22, 24, 0.55)",t.fillRect(0,n,256,4),t.fillStyle="rgba(92, 96, 100, 0.25)",t.fillRect(0,n+4,256,3);for(let n=0;n<250;n++)t.fillStyle=`rgba(88, 42, 20, ${.1+e()*.22})`,t.fillRect(e()*256,e()*256,3+e()*6,3);return fe(s,1,1)}function Ym(){const[s,t]=ie(256,256),e=t.createRadialGradient(128,110,10,128,128,145);return e.addColorStop(0,"#3a2c24"),e.addColorStop(1,"#120d0b"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#090706",t.beginPath(),t.ellipse(128,96,42,52,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(128,215,76,68,0,Math.PI,0,!1),t.fill(),t.fillStyle="#c8b28e",t.beginPath(),t.arc(112,92,4,0,Math.PI*2),t.arc(144,92,4,0,Math.PI*2),t.fill(),fe(s,1,1)}class qm{canvas;texture;ctx;photoImage=null;active=!1;timer=0;constructor(){[this.canvas,this.ctx]=ie(128,96),this.texture=new Qa(this.canvas),this.texture.colorSpace=Ne,this.drawOff()}setStaticPhoto(t){this.photoImage=t}setActive(t){this.active=t,t||this.drawOff()}drawOff(){this.ctx.fillStyle="#0c0e0e",this.ctx.fillRect(0,0,128,96),this.texture.needsUpdate=!0}update(t){if(!this.active||(this.timer+=t,this.timer<.06))return;this.timer=0;const e=this.ctx.createImageData(128,96),n=e.data;for(let i=0;i<n.length;i+=4){const r=Math.floor(Math.random()*215);n[i]=r,n[i+1]=r,n[i+2]=Math.min(255,r+12),n[i+3]=255}this.ctx.putImageData(e,0,0),this.ctx.fillStyle="rgba(220, 235, 240, 0.45)",this.ctx.fillRect(0,Math.floor(Math.random()*90),128,5),this.photoImage&&Math.random()>.78&&(this.ctx.save(),this.ctx.globalAlpha=.55,this.ctx.drawImage(this.photoImage,16,4,96,88),this.ctx.restore()),this.texture.needsUpdate=!0}}function cc(s,t,e,n){const i=s.createRadialGradient(t*.5,e*.45,8,t*.5,e*.5,t*.6);i.addColorStop(0,n?"#c9bfa8":"#b7ad98"),i.addColorStop(.7,n?"#6e5e50":"#736558"),i.addColorStop(1,"#1a1412"),s.fillStyle=i,s.fillRect(0,0,t,e),s.strokeStyle="rgba(30, 18, 15, 0.55)",s.lineWidth=n?3:2;for(let a=0;a<6;a++){const o=e*(.24+a*.045);s.beginPath(),s.moveTo(t*.25,o),s.quadraticCurveTo(t*.5,o+(a%2===0?5:-3),t*.75,o),s.stroke()}for(const a of[t*.34,t*.66])s.fillStyle="#0e0909",s.beginPath(),s.ellipse(a,e*.42,t*.11,e*.09,0,0,Math.PI*2),s.fill(),s.fillStyle=n?"#e32626":"#f0eadb",s.beginPath(),s.arc(a,e*.42,n?t*.042:t*.032,0,Math.PI*2),s.fill(),s.fillStyle="#050505",s.beginPath(),s.arc(a,e*.42,t*.015,0,Math.PI*2),s.fill();s.fillStyle="rgba(25, 16, 14, 0.65)",s.beginPath(),s.moveTo(t*.5,e*.44),s.lineTo(t*.45,e*.6),s.lineTo(t*.55,e*.6),s.closePath(),s.fill(),s.fillStyle="#120707",s.beginPath(),s.ellipse(t*.5,e*.76,t*(n?.24:.16),e*(n?.14:.075),0,0,Math.PI*2),s.fill(),s.fillStyle="#d4cab4";const r=6;for(let a=0;a<r;a++){const o=t*(.37+a*.048);s.fillRect(o,e*.69,t*.028,e*.045),s.fillRect(o+2,e*.8,t*.024,e*.04)}}function Zm(){const[s,t]=ie(256,256);return cc(t,256,256,!1),fe(s,1,1)}function Km(){const[s,t]=ie(512,512);return cc(t,512,512,!0),s.toDataURL("image/png")}function $m(){const[s,t]=ie(256,256);return t.fillStyle="#d3b89c",t.fillRect(0,0,256,256),t.fillStyle="#292421",t.fillRect(0,0,256,46),t.strokeStyle="#1f1d1b",t.lineWidth=6,t.beginPath(),t.arc(82,118,30,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(174,118,30,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(112,118),t.lineTo(144,118),t.stroke(),t.lineWidth=5,t.beginPath(),t.arc(82,120,14,.15*Math.PI,.85*Math.PI),t.stroke(),t.beginPath(),t.arc(174,120,14,.15*Math.PI,.85*Math.PI),t.stroke(),t.fillStyle="#b49272",t.fillRect(120,128,16,28),t.fillStyle="#2f2925",t.fillRect(98,170,60,8),t.fillStyle="#5c3b36",t.beginPath(),t.ellipse(128,194,12,8,0,0,Math.PI*2),t.fill(),fe(s,1,1)}function jm(){const[s,t]=ie(256,128);t.clearRect(0,0,256,128),t.font="bold 54px Georgia, serif",t.textAlign="center",t.fillStyle="#d7e2ec",t.strokeStyle="#12151a",t.lineWidth=6,t.strokeText("Zzz...",128,82),t.fillText("Zzz...",128,82);const e=new Qa(s);return e.colorSpace=Ne,e.needsUpdate=!0,e}function Jm(){const[s,t]=ie(640,360),e=t.createLinearGradient(0,0,0,360);return e.addColorStop(0,"#090b10"),e.addColorStop(.6,"#14171f"),e.addColorStop(1,"#1c1816"),t.fillStyle=e,t.fillRect(0,0,640,360),t.fillStyle="#c8d6e6",t.beginPath(),t.arc(520,72,26,0,Math.PI*2),t.fill(),t.fillStyle="#141313",t.beginPath(),t.moveTo(220,175),t.lineTo(420,175),t.lineTo(640,360),t.lineTo(0,360),t.closePath(),t.fill(),t.fillStyle="#8b794a",t.fillRect(316,195,8,22),t.fillRect(314,240,12,34),t.fillRect(311,298,18,50),t.fillStyle="#2d3730",t.fillRect(235,165,170,56),t.fillRect(262,134,116,36),t.fillStyle="#e62c2c",t.fillRect(245,182,24,12),t.fillRect(371,182,24,12),t.fillStyle="#181110",t.fillRect(298,244,44,72),t.fillStyle="#cfc3ad",t.beginPath(),t.arc(320,228,20,0,Math.PI*2),t.fill(),t.fillStyle="#d92828",t.fillRect(311,222,5,5),t.fillRect(324,222,5,5),t.strokeStyle="#4e311d",t.lineWidth=7,t.beginPath(),t.moveTo(342,262),t.lineTo(372,222),t.stroke(),s.toDataURL("image/png")}function Qm(){const[s,t]=ie(640,360);return t.fillStyle="#171310",t.fillRect(0,0,640,360),t.fillStyle="#2c251f",t.fillRect(0,250,640,110),t.fillStyle="#5c6066",t.fillRect(90,180,190,115),t.fillStyle="#3d4146",t.fillRect(104,192,162,42),t.strokeStyle="#9ea6b0",t.lineWidth=4,t.beginPath(),t.moveTo(130,190),t.lineTo(155,222),t.lineTo(205,208),t.stroke(),t.fillStyle="#2a1f1c",t.fillRect(350,140,96,175),t.fillStyle="#cfc3ad",t.beginPath(),t.arc(398,108,38,0,Math.PI*2),t.fill(),t.fillStyle="#110a0a",t.beginPath(),t.arc(384,102,5,0,Math.PI*2),t.arc(412,102,5,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(398,128,14,9,0,0,Math.PI*2),t.fill(),t.fillStyle="#c92626",t.beginPath(),t.arc(335,210,18,0,Math.PI*2),t.fill(),t.fillStyle="#d9b594",t.fillRect(324,196,22,28),s.toDataURL("image/png")}function t0(){const[s,t]=ie(256,256),e=Ie(3301);t.clearRect(0,0,256,256);const n=[[122,128,78,62,.25],[82,92,46,36,-.4],[164,152,54,42,.55],[146,82,34,28,-.2],[92,174,42,30,.3]];for(const[r,a,o,l,h]of n){const c=t.createRadialGradient(r,a,o*.15,r,a,Math.max(o,l));c.addColorStop(0,"rgba(68, 4, 6, 0.96)"),c.addColorStop(.55,"rgba(116, 10, 12, 0.88)"),c.addColorStop(.85,"rgba(138, 18, 18, 0.48)"),c.addColorStop(1,"rgba(90, 8, 8, 0)"),t.save(),t.translate(r,a),t.rotate(h),t.fillStyle=c,t.beginPath(),t.ellipse(0,0,o,l,0,0,Math.PI*2),t.fill(),t.restore()}const i=t.createRadialGradient(120,126,6,120,126,48);i.addColorStop(0,"rgba(38, 2, 3, 0.95)"),i.addColorStop(1,"rgba(85, 6, 8, 0)"),t.fillStyle=i,t.fillRect(60,60,130,140);for(let r=0;r<42;r++){const a=e()*Math.PI*2,o=55+e()*58,l=126+Math.cos(a)*o,h=128+Math.sin(a)*o,c=1.8+e()*5.2;t.fillStyle=`rgba(${78+Math.floor(e()*48)}, 7, 9, ${.42+e()*.45})`,t.beginPath(),t.arc(l,h,c,0,Math.PI*2),t.fill()}return t.fillStyle="rgba(220, 120, 120, 0.16)",t.beginPath(),t.ellipse(106,112,16,6,-.35,0,Math.PI*2),t.fill(),fe(s,1,1)}function e0(){const[s,t]=ie(256,256),e=Ie(4417);t.clearRect(0,0,256,256);const n=t.createLinearGradient(0,0,0,52);n.addColorStop(0,"rgba(92, 6, 8, 0.92)"),n.addColorStop(.5,"rgba(116, 12, 14, 0.65)"),n.addColorStop(1,"rgba(92, 6, 8, 0)"),t.fillStyle=n,t.fillRect(18,0,220,52);for(let i=0;i<24;i++){const r=22+e()*212,a=38+e()*195,o=2.5+e()*7.5,l=t.createLinearGradient(r,6,r,a);l.addColorStop(0,"rgba(72, 4, 6, 0.94)"),l.addColorStop(.65,"rgba(118, 10, 12, 0.85)"),l.addColorStop(1,"rgba(105, 8, 10, 0.15)"),t.fillStyle=l,t.beginPath(),t.roundRect(r-o/2,4,o,a,o*.5),t.fill(),t.fillStyle="rgba(54, 3, 5, 0.92)",t.beginPath(),t.arc(r,4+a,o*.62,0,Math.PI*2),t.fill()}return fe(s,1,1)}function n0(s){const[t,e]=ie(256,256),n=Ie(5502),i=e.createLinearGradient(0,0,256,256);i.addColorStop(0,"#4f555b"),i.addColorStop(.5,"#353a3f"),i.addColorStop(1,"#202428"),e.fillStyle=i,e.fillRect(0,0,256,256),e.fillStyle="rgba(215, 224, 232, 0.10)",e.beginPath(),e.moveTo(22,0),e.lineTo(106,0),e.lineTo(256,175),e.lineTo(256,235),e.closePath(),e.fill();const r=e.createRadialGradient(178,178,10,178,178,68);r.addColorStop(0,"rgba(182, 190, 196, 0.22)"),r.addColorStop(1,"rgba(50, 54, 58, 0)"),e.fillStyle=r,e.fillRect(90,90,166,166),e.save(),e.translate(182,180),e.rotate(-.07),e.shadowColor="rgba(205, 214, 222, 0.35)",e.shadowBlur=7,e.fillStyle="rgba(216, 224, 230, 0.44)",e.font="bold 68px serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(s),0,0),e.restore();for(let o=0;o<65;o++)e.fillStyle=`rgba(98, 92, 82, ${.05+n()*.11})`,e.beginPath(),e.arc(n()*256,n()*256,6+n()*22,0,Math.PI*2),e.fill();for(let o=0;o<240;o++)e.fillStyle=`rgba(210, 200, 186, ${.04+n()*.12})`,e.fillRect(n()*256,n()*256,1.5,1.5);const a=e.createRadialGradient(128,128,56,128,128,165);return a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(1,"rgba(18, 16, 14, 0.52)"),e.fillStyle=a,e.fillRect(0,0,256,256),e.strokeStyle="rgba(155, 138, 114, 0.42)",e.lineWidth=3,e.strokeRect(18,18,220,220),fe(t,1,1)}function i0(){const[s,t]=ie(256,256),e=Ie(5509),n=t.createLinearGradient(0,0,256,256);n.addColorStop(0,"#4a5056"),n.addColorStop(1,"#22262a"),t.fillStyle=n,t.fillRect(0,0,256,256),t.fillStyle="rgba(220, 230, 240, 0.09)",t.fillRect(36,0,42,256);for(let i=0;i<45;i++)t.fillStyle=`rgba(92, 86, 78, ${.06+e()*.1})`,t.beginPath(),t.arc(e()*256,e()*256,8+e()*20,0,Math.PI*2),t.fill();return t.strokeStyle="rgba(120, 24, 24, 0.34)",t.lineWidth=4,t.strokeRect(14,14,228,228),fe(s,1,1)}function s0(s){const[t,e]=ie(256,256),n=Ie(6103);e.fillStyle="#2d3439",e.fillRect(0,0,256,256);const i=e.createRadialGradient(128,128,18,128,128,122);i.addColorStop(0,"rgba(170, 182, 192, 0.26)"),i.addColorStop(1,"rgba(20, 22, 26, 0.28)"),e.fillStyle=i,e.fillRect(0,0,256,256),e.fillStyle="#8b96a0",e.fillRect(42,46,48,12),e.fillRect(78,46,12,28),e.fillStyle="#a62626",e.beginPath(),e.arc(84,90,8,0,Math.PI*2),e.fill(),e.save(),e.shadowColor="rgba(165, 34, 34, 0.45)",e.shadowBlur=6,e.fillStyle="rgba(196, 56, 56, 0.56)",e.font="bold 78px serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(s),152,154),e.restore();for(let r=0;r<45;r++)e.fillStyle=`rgba(115, 118, 122, ${.06+n()*.1})`,e.beginPath(),e.arc(n()*256,n()*256,8+n()*22,0,Math.PI*2),e.fill();return fe(t,1,1)}function r0(s){const[t,e]=ie(256,256),n=Ie(7207);e.fillStyle="#201b17",e.fillRect(0,0,256,256),e.strokeStyle="rgba(208, 194, 170, 0.54)",e.lineWidth=4,e.beginPath(),e.arc(76,86,16,0,Math.PI*2),e.stroke();for(const i of[-1,1])for(let r=0;r<4;r++)e.beginPath(),e.moveTo(76+i*12,78+r*5),e.lineTo(76+i*34,62+r*16),e.stroke();e.save(),e.shadowColor="rgba(220, 208, 186, 0.3)",e.shadowBlur=5,e.fillStyle="rgba(218, 205, 184, 0.52)",e.font="bold 82px serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(s),166,148),e.restore();for(let i=0;i<55;i++)e.fillStyle=`rgba(42, 34, 28, ${.12+n()*.16})`,e.beginPath(),e.arc(n()*256,n()*256,8+n()*24,0,Math.PI*2),e.fill();return fe(t,1,1)}function a0(){const[s,t]=ie(384,160);t.fillStyle="#b9a788",t.fillRect(0,0,384,160),t.strokeStyle="#332419",t.lineWidth=4,t.strokeRect(8,8,368,144),t.strokeRect(32,34,64,88),t.beginPath(),t.moveTo(46,48),t.lineTo(82,108),t.stroke(),t.beginPath(),t.moveTo(114,80),t.lineTo(140,80),t.lineTo(132,72),t.moveTo(140,80),t.lineTo(132,88),t.stroke(),t.fillStyle="#332419",t.fillRect(158,52,46,12),t.fillRect(192,52,12,26),t.fillStyle="#8c2020",t.beginPath(),t.arc(198,96,8,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(228,80),t.lineTo(254,80),t.lineTo(246,72),t.moveTo(254,80),t.lineTo(246,88),t.stroke(),t.fillStyle="#241812",t.beginPath(),t.arc(312,80,14,0,Math.PI*2),t.fill();for(const e of[-1,1])for(let n=0;n<4;n++)t.beginPath(),t.moveTo(312+e*10,72+n*5),t.lineTo(312+e*32,58+n*15),t.stroke();return fe(s,1,1)}function Sl(s){const[t,e]=ie(256,192);return e.fillStyle="#2b221b",e.fillRect(0,0,256,192),e.strokeStyle="rgba(205, 185, 152, 0.25)",e.lineWidth=3,e.strokeRect(10,10,236,172),e.fillStyle="rgba(218, 198, 165, 0.78)",e.font="bold 26px serif",e.textAlign="center",e.textBaseline="middle",s.forEach((n,i)=>{const r=96+(i-(s.length-1)/2)*38;e.fillText(n,128,r)}),fe(t,1,1)}function o0(){return{woodFloor:Dm(),wallpaper:Um(),ceiling:Nm(),walnutWood:Fm(),fabric:Bm(),rustedMetal:Om(),windowGlass:km(),paperNote:zm(),bloodTile:Gm(),concreteFloor:vl(1201,44,4),concreteWall:vl(1202,54,2),kitchenTile:Vm(),carpet:Hm(),prisonStone:Wm(),garageShutter:Xm(),portraitFallback:Ym()}}class l0{ctx=null;ambienceStarted=!1;heartbeatTimer=0;tvGain=null;tvActive=!1;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t}this.ctx.state==="suspended"&&this.ctx.resume(),this.ambienceStarted||(this.startRoomAmbience(),this.setupTvStaticLoop(),this.ambienceStarted=!0)}startRoomAmbience(){if(!this.ctx)return;const t=this.ctx,e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);let r=0;for(let h=0;h<e;h++){const c=Math.random()*2-1;i[h]=(r+.02*c)/1.02,r=i[h]}const a=t.createBufferSource();a.buffer=n,a.loop=!0;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=115;const l=t.createGain();l.gain.value=.055,a.connect(o),o.connect(l),l.connect(t.destination),a.start()}setupTvStaticLoop(){if(!this.ctx)return;const t=this.ctx,e=t.sampleRate,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let l=0;l<e;l++)i[l]=Math.random()*2-1;const r=t.createBufferSource();r.buffer=n,r.loop=!0;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=950,a.Q.value=1.1;const o=t.createGain();o.gain.value=0,r.connect(a),a.connect(o),o.connect(t.destination),r.start(),this.tvGain=o}setTvStaticVolume(t,e=1){if(!this.ctx||!this.tvGain)return;const n=t?Math.max(.004,Math.min(.032,.032*e)):0;this.tvGain.gain.setTargetAtTime(n,this.ctx.currentTime,.08),t&&!this.tvActive&&this.playButtonClick(),this.tvActive=t}playUiTap(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(220,t),e.frequency.exponentialRampToValueAtTime(110,t+.06),n.gain.setValueAtTime(.07,t),n.gain.exponentialRampToValueAtTime(.001,t+.065),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.07)}playFootstep(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx,i=n.createOscillator(),r=n.createGain();if(i.type="triangle",t?(i.frequency.setValueAtTime(185+Math.random()*24,e),i.frequency.exponentialRampToValueAtTime(62,e+.1),r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.19,e+.008),r.gain.exponentialRampToValueAtTime(.001,e+.11)):(i.frequency.setValueAtTime(255+Math.random()*18,e),i.frequency.exponentialRampToValueAtTime(115,e+.045),r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.042,e+.006),r.gain.exponentialRampToValueAtTime(.001,e+.055)),i.connect(r),r.connect(n.destination),i.start(e),i.stop(e+.12),t){const a=n.createOscillator(),o=n.createGain();a.type="sawtooth",a.frequency.setValueAtTime(520+Math.random()*60,e),a.frequency.exponentialRampToValueAtTime(160,e+.045),o.gain.setValueAtTime(.065,e),o.gain.exponentialRampToValueAtTime(.001,e+.05),a.connect(o),o.connect(n.destination),a.start(e),a.stop(e+.055)}}playWoodCreak(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(240+Math.random()*45,t),e.frequency.linearRampToValueAtTime(170,t+.16),e.frequency.linearRampToValueAtTime(295,t+.28),n.type="bandpass",n.frequency.value=620,n.Q.value=5.5,i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.085,t+.04),i.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.32)}playDoorCreak(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createBiquadFilter(),r=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(t?145:210,e),n.frequency.linearRampToValueAtTime(t?260:120,e+.28),n.frequency.linearRampToValueAtTime(t?190:98,e+.45),i.type="bandpass",i.frequency.value=420,i.Q.value=4,r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.07,e+.05),r.gain.exponentialRampToValueAtTime(.001,e+.48),n.connect(i),i.connect(r),r.connect(this.ctx.destination),n.start(e),n.stop(e+.5)}playHide(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(t?160:110,e),n.frequency.exponentialRampToValueAtTime(t?72:165,e+.14),i.gain.setValueAtTime(.09,e),i.gain.exponentialRampToValueAtTime(.001,e+.15),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.16)}updateHidingHeartbeat(t,e){if(!e||!this.ctx){this.heartbeatTimer=0;return}this.heartbeatTimer-=t,this.heartbeatTimer<=0&&(this.heartbeatTimer=1.05,this.playHeartbeat())}playHeartbeat(){if(!this.ctx)return;const t=this.ctx.currentTime,e=[[0,115,68,.14],[.2,98,60,.1]];for(const[n,i,r,a]of e){const o=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),h=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(i,t+n),o.frequency.exponentialRampToValueAtTime(r,t+n+.14),l.type="lowpass",l.frequency.value=180,h.gain.setValueAtTime(1e-4,t+n),h.gain.linearRampToValueAtTime(a,t+n+.025),h.gain.exponentialRampToValueAtTime(1e-4,t+n+.16),o.connect(l),l.connect(h),h.connect(this.ctx.destination),o.start(t+n),o.stop(t+n+.17)}}playTrapPlace(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(540,t),e.frequency.exponentialRampToValueAtTime(140,t+.11),n.gain.setValueAtTime(.11,t),n.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.13)}playItemPickup(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(360,t),e.frequency.exponentialRampToValueAtTime(680,t+.09),n.gain.setValueAtTime(.1,t),n.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.12)}playItemDrop(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[[0,310],[.06,210]]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="square",i.frequency.setValueAtTime(n,t+e),i.frequency.exponentialRampToValueAtTime(78,t+e+.08),r.gain.setValueAtTime(.14,t+e),r.gain.exponentialRampToValueAtTime(.001,t+e+.09),i.connect(r),r.connect(this.ctx.destination),i.start(t+e),i.stop(t+e+.1)}}playButtonClick(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(420,t),e.frequency.exponentialRampToValueAtTime(160,t+.09),n.gain.setValueAtTime(.11,t),n.gain.exponentialRampToValueAtTime(.001,t+.1),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.11)}playWoodSnap(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(195,t),e.frequency.exponentialRampToValueAtTime(38,t+.25),n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.3)}playVaseShatter(){if(!this.ctx)return;const t=this.ctx.currentTime;[1100,1650,2240,890].forEach((n,i)=>{if(!this.ctx)return;const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t+i*.02),r.frequency.exponentialRampToValueAtTime(320,t+.16+i*.02),a.gain.setValueAtTime(.09,t+i*.02),a.gain.exponentialRampToValueAtTime(.001,t+.18+i*.02),r.connect(a),a.connect(this.ctx.destination),r.start(t+i*.02),r.stop(t+.2+i*.02)})}playWaterFill(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(95,t),e.frequency.linearRampToValueAtTime(240,t+1.8),n.gain.setValueAtTime(.03,t),n.gain.linearRampToValueAtTime(.16,t+1.5),n.gain.exponentialRampToValueAtTime(.001,t+2.1),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+2.15)}playKnifeCut(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(760,t),e.frequency.exponentialRampToValueAtTime(90,t+.18),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.21)}playSpiderScreech(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(940,t),e.frequency.exponentialRampToValueAtTime(190,t+.45),n.gain.setValueAtTime(.2,t),n.gain.exponentialRampToValueAtTime(.001,t+.5),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.52)}playThermostatConfirm(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",t?(n.frequency.setValueAtTime(520,e),n.frequency.setValueAtTime(780,e+.08)):(n.frequency.setValueAtTime(190,e),n.frequency.setValueAtTime(135,e+.09)),i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.25)}playTeddySlide(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(135,t),e.frequency.exponentialRampToValueAtTime(65,t+.22),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.24),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.25)}playLockboxUnlock(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[[0,480],[.12,720]]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(n,t+e),r.gain.setValueAtTime(.12,t+e),r.gain.exponentialRampToValueAtTime(.001,t+e+.14),i.connect(r),r.connect(this.ctx.destination),i.start(t+e),i.stop(t+e+.15)}}playEerieCue(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(92,t),e.frequency.exponentialRampToValueAtTime(52,t+.95),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+1),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+1.05)}playGrannyFootstep(t){if(!this.ctx||t<=.02)return;const e=this.ctx.currentTime,n=Math.min(.28,.25*t),i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(98+Math.random()*14,e),i.frequency.exponentialRampToValueAtTime(42,e+.15),r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(n,e+.015),r.gain.exponentialRampToValueAtTime(.001,e+.17),i.connect(r),r.connect(this.ctx.destination),i.start(e),i.stop(e+.18);const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(215+Math.random()*28,e+.01),a.frequency.exponentialRampToValueAtTime(125,e+.11),o.gain.setValueAtTime(1e-4,e+.01),o.gain.linearRampToValueAtTime(n*.36,e+.024),o.gain.exponentialRampToValueAtTime(.001,e+.12),a.connect(o),o.connect(this.ctx.destination),a.start(e+.01),a.stop(e+.13)}playTrapSnap(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[[0,780],[.03,320]]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(n,t+e),i.frequency.exponentialRampToValueAtTime(95,t+e+.14),r.gain.setValueAtTime(.18,t+e),r.gain.exponentialRampToValueAtTime(.001,t+e+.16),i.connect(r),r.connect(this.ctx.destination),i.start(t+e),i.stop(t+e+.17)}}playNeedleShoot(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(980,t),e.frequency.exponentialRampToValueAtTime(240,t+.12),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.13),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.14)}playNeedleHit(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[[0,260],[.07,130]]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(n,t+e),i.frequency.exponentialRampToValueAtTime(48,t+e+.35),r.gain.setValueAtTime(.18,t+e),r.gain.exponentialRampToValueAtTime(.001,t+e+.38),i.connect(r),r.connect(this.ctx.destination),i.start(t+e),i.stop(t+e+.4)}}playNeedleMiss(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(640,t),e.frequency.exponentialRampToValueAtTime(220,t+.08),n.gain.setValueAtTime(.09,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.1)}playGrannyHeatRecoil(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(210,t),e.frequency.linearRampToValueAtTime(115,t+.45),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.48),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.5)}playGrannyJumpscare(t){if(t)try{const n=new Audio(t);n.volume=.85,n.play().catch(()=>{})}catch{}if(!this.ctx)return;const e=this.ctx.currentTime;for(const n of[195,290,415,760]){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(n,e),i.frequency.linearRampToValueAtTime(n*.72,e+.85),r.gain.setValueAtTime(.11,e),r.gain.exponentialRampToValueAtTime(.001,e+.92),i.connect(r),r.connect(this.ctx.destination),i.start(e),i.stop(e+.95)}}playKnifeWhoosh(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(620,t),e.frequency.exponentialRampToValueAtTime(190,t+.12),n.gain.setValueAtTime(.06,t),n.gain.exponentialRampToValueAtTime(.001,t+.13),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.14)}playSnore(t){if(!this.ctx||t<=.05)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(92,e),n.frequency.linearRampToValueAtTime(68,e+.45),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.055*t,e+.14),i.gain.exponentialRampToValueAtTime(.001,e+.48),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.5)}playBambooSlap(t){if(t)try{const o=new Audio(t);o.volume=.85,o.play().catch(()=>{})}catch{}if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(920,e),n.frequency.exponentialRampToValueAtTime(140,e+.09),i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.11),n.connect(i),i.connect(this.ctx.destination),n.start(e),n.stop(e+.12);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(240,e+.04),r.frequency.linearRampToValueAtTime(175,e+.36),a.gain.setValueAtTime(.11,e+.04),a.gain.exponentialRampToValueAtTime(.001,e+.38),r.connect(a),a.connect(this.ctx.destination),r.start(e+.04),r.stop(e+.4)}playCarIgnition(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const i of[0,.22,.44]){const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(95,t+i),r.frequency.linearRampToValueAtTime(145,t+i+.14),a.gain.setValueAtTime(.12,t+i),a.gain.exponentialRampToValueAtTime(.001,t+i+.17),r.connect(a),a.connect(this.ctx.destination),r.start(t+i),r.stop(t+i+.18)}const e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(64,t+.62),e.frequency.linearRampToValueAtTime(92,t+2.5),n.gain.setValueAtTime(.16,t+.62),n.gain.exponentialRampToValueAtTime(.001,t+3.2),e.connect(n),n.connect(this.ctx.destination),e.start(t+.62),e.stop(t+3.25)}playGarageDoorOpen(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(58,t),e.frequency.linearRampToValueAtTime(84,t+1.2),n.gain.setValueAtTime(.1,t),n.gain.exponentialRampToValueAtTime(.001,t+1.3),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+1.35)}playSinkSmash(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(420,t),e.frequency.exponentialRampToValueAtTime(68,t+.16),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.18),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.19)}playGrannyHurt(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(560,t),e.frequency.exponentialRampToValueAtTime(165,t+.55),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.6),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.62)}playEndingStinger(t,e){if(e)try{const r=new Audio(e);r.volume=.85,r.play().catch(()=>{})}catch{}if(!this.ctx)return;const n=this.ctx.currentTime;(t===1?[146.8,174.6,220,293.6]:[130.8,164.8,196,261.6]).forEach((r,a)=>{if(!this.ctx)return;const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(r,n+a*.12),l.gain.setValueAtTime(.08,n+a*.12),l.gain.exponentialRampToValueAtTime(.001,n+1.8),o.connect(l),l.connect(this.ctx.destination),o.start(n+a*.12),o.stop(n+1.85)})}playItemThrow(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=Math.floor(t.sampleRate*.16),i=t.createBuffer(1,n,t.sampleRate),r=i.getChannelData(0);for(let h=0;h<n;h++)r[h]=Math.random()*2-1;const a=t.createBufferSource();a.buffer=i;const o=t.createBiquadFilter();o.type="bandpass",o.Q.value=1.4,o.frequency.setValueAtTime(420,e),o.frequency.exponentialRampToValueAtTime(1450,e+.15);const l=t.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(.095,e+.03),l.gain.exponentialRampToValueAtTime(.001,e+.16),a.connect(o),o.connect(l),l.connect(t.destination),a.start(e),a.stop(e+.17)}playItemImpact(t=1){if(!this.ctx)return;const e=this.ctx.currentTime,n=Math.max(.25,Math.min(1,t)),i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(220,e),i.frequency.exponentialRampToValueAtTime(76,e+.14),r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.18*n,e+.01),r.gain.exponentialRampToValueAtTime(.001,e+.16),i.connect(r),r.connect(this.ctx.destination),i.start(e),i.stop(e+.17);const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(740,e+.015),a.frequency.exponentialRampToValueAtTime(320,e+.11),o.gain.setValueAtTime(1e-4,e+.015),o.gain.linearRampToValueAtTime(.09*n,e+.025),o.gain.exponentialRampToValueAtTime(.001,e+.12),a.connect(o),o.connect(this.ctx.destination),a.start(e+.015),a.stop(e+.13)}playKeypadBeep(t){if(!this.ctx)return;const e=this.ctx.currentTime;(t?[580,860]:[210,145]).forEach((i,r)=>{if(!this.ctx)return;const a=e+r*.09,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=t?"sine":"sawtooth",o.frequency.setValueAtTime(i,a),l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(t?.09:.075,a+.012),l.gain.exponentialRampToValueAtTime(.001,a+.11),o.connect(l),l.connect(this.ctx.destination),o.start(a),o.stop(a+.12)})}playGrannyAlertGrunt(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(195,t),e.frequency.exponentialRampToValueAtTime(132,t+.28),n.type="lowpass",n.frequency.setValueAtTime(420,t),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.11,t+.03),i.gain.exponentialRampToValueAtTime(.001,t+.32),e.connect(n),n.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.34)}}function gi(s,t,e,n,i){let r=s,a=t;const o=n+.15,l=n+1.65;for(let h=0;h<2;h++)for(const c of i){if(!c.solid||c.maxY<=o||c.minY>=l)continue;const d=Math.max(c.minX,Math.min(r,c.maxX)),p=Math.max(c.minZ,Math.min(a,c.maxZ)),f=r-d,g=a-p,_=f*f+g*g;if(!(_>=e*e))if(_>1e-8){const m=Math.sqrt(_),u=e-m;r+=f/m*u,a+=g/m*u}else{const m=Math.abs(r-c.minX),u=Math.abs(c.maxX-r),E=Math.abs(a-c.minZ),b=Math.abs(c.maxZ-a),S=Math.min(m,u,E,b);S===m?r=c.minX-e:S===u?r=c.maxX+e:S===E?a=c.minZ-e:a=c.maxZ+e}}return{x:r,z:a}}function hc(s,t,e,n){for(const i of n){if(s<i.minX||s>i.maxX||t<i.minZ||t>i.maxZ)continue;const r=Math.min(i.startY,i.endY)-.65,a=Math.max(i.startY,i.endY)+.65;if(e<r||e>a)continue;const o=i.axis==="x"?s:t,l=i.endPos-i.startPos;if(Math.abs(l)<1e-5)return{y:i.startY,rampId:i.id,creaky:!!i.creaky};const h=Math.max(0,Math.min(1,(o-i.startPos)/l));return{y:i.startY+(i.endY-i.startY)*h,rampId:i.id,creaky:!!i.creaky}}return{y:e,rampId:null,creaky:!1}}function dc(s,t,e,n){return hc(s,t,e,n).y}function c0(s,t,e,n){let i=0,r=e;const a=[[s.x,t.x,n.minX,n.maxX],[s.y,t.y,n.minY,n.maxY],[s.z,t.z,n.minZ,n.maxZ]];for(const[o,l,h,c]of a)if(Math.abs(l)<1e-8){if(o<h||o>c)return!1}else{const d=1/l;let p=(h-o)*d,f=(c-o)*d;if(p>f){const g=p;p=f,f=g}if(i=Math.max(i,p),r=Math.min(r,f),i>r)return!1}return!0}function Zi(s,t,e){const n=t.x-s.x,i=t.y-s.y,r=t.z-s.z,a=Math.hypot(n,i,r);if(a<1e-4)return!0;const o={x:n/a,y:i/a,z:r/a};for(const l of e)if(l.solid&&c0(s,o,a-.05,l))return!1;return!0}const vn={key1:"열쇠 1",key2:"열쇠 2",needle:"바늘",water_jug:"물통",car_key:"차키"},Je=4,sn=7.6,Qe=0,Ve=3.6,Te=-4,_n=-.4,h0=.24,xs={x:0,y:Je,z:7.2};function d0(s){const{x:t,y:e,z:n}=s;return e>=2.2?t>=-4.2&&t<=4.2&&n>=2.8?"start_room":t<-12?"master_bedroom":t>12?"prison":t>=4.6&&t<=12&&n>=2.8?"bathroom_2f":"hallway_2f":e>=-2?t<-11?"kitchen":n>=2.8&&t<-.5?"granny_bedroom":n>=2.8&&t>=-.5?"empty_room":"living_room":n>=5.4&&t<=4.2?"knife_room":n>=5.4&&t>=6?"storage_room":"basement_hall"}function Ml(){const s=h0/2,t=Je,e=sn,n=Qe,i=Ve,r=Te,a=_n,o=[{id:"start_south_wall",minX:-4.32,maxX:4.32,minZ:10.4-s,maxZ:10.4+s,minY:t,maxY:e,solid:!0},{id:"start_west_wall",minX:-4.2-s,maxX:-4.2+s,minZ:2.8,maxZ:10.52,minY:t,maxY:e,solid:!0},{id:"start_east_wall",minX:4.2-s,maxX:4.2+s,minZ:2.8,maxZ:10.52,minY:t,maxY:e,solid:!0},{id:"start_north_left",minX:-4.32,maxX:-.65,minZ:2.8-s,maxZ:2.8+s,minY:t,maxY:e,solid:!0},{id:"start_north_right",minX:.65,maxX:4.32,minZ:2.8-s,maxZ:2.8+s,minY:t,maxY:e,solid:!0},{id:"door_wall_start",minX:-.65,maxX:.65,minZ:2.8-s,maxZ:2.8+s,minY:t,maxY:t+2.35,solid:!0},{id:"furniture_start_bed",minX:-3.85,maxX:-2.35,minZ:6.55,maxZ:8.65,minY:t,maxY:t+1,solid:!0},{id:"furniture_start_locker",minX:3.1,maxX:4.05,minZ:6.55,maxZ:7.85,minY:t,maxY:t+2.15,solid:!0},{id:"furniture_start_desk",minX:-3.95,maxX:-2.45,minZ:3.55,maxZ:5.05,minY:t,maxY:t+1.1,solid:!0},{id:"hall2_west_s",minX:-12-s,maxX:-12+s,minZ:.65,maxZ:5.12,minY:t,maxY:e,solid:!0},{id:"door_wall_master",minX:-12-s,maxX:-12+s,minZ:-.65,maxZ:.65,minY:t,maxY:t+2.35,solid:!0},{id:"hall2_west_mid",minX:-12-s,maxX:-12+s,minZ:-3.45,maxZ:-.65,minY:t,maxY:e,solid:!0},{id:"door_wall_master_side",minX:-12-s,maxX:-12+s,minZ:-4.75,maxZ:-3.45,minY:t,maxY:t+2.35,solid:!0},{id:"hall2_west_n",minX:-12-s,maxX:-12+s,minZ:-5.52,maxZ:-4.75,minY:t,maxY:e,solid:!0},{id:"hall2_east_n",minX:12-s,maxX:12+s,minZ:-4.32,maxZ:-.65,minY:t,maxY:e,solid:!0},{id:"door_wall_prison",minX:12-s,maxX:12+s,minZ:-.65,maxZ:.65,minY:t,maxY:t+2.35,solid:!0},{id:"hall2_east_s",minX:12-s,maxX:12+s,minZ:.65,maxZ:4.32,minY:t,maxY:e,solid:!0},{id:"hall2_north_w",minX:-12.12,maxX:-.5,minZ:-2.8-s,maxZ:-2.8+s,minY:t,maxY:e,solid:!0},{id:"hall2_north_m",minX:2.1,maxX:7,minZ:-2.8-s,maxZ:-2.8+s,minY:t,maxY:e,solid:!0},{id:"hall2_north_e",minX:9.8,maxX:12.12,minZ:-2.8-s,maxZ:-2.8+s,minY:t,maxY:e,solid:!0},{id:"back_loop_north",minX:-12.12,maxX:2.62,minZ:-5.4-s,maxZ:-5.4+s,minY:t,maxY:e,solid:!0},{id:"back_loop_east",minX:2.5-s,maxX:2.5+s,minZ:-5.52,maxZ:-2.68,minY:t,maxY:e,solid:!0},{id:"hall2_south_w",minX:-12.12,maxX:-4.2,minZ:2.8-s,maxZ:2.8+s,minY:t,maxY:e,solid:!0},{id:"hall2_south_m",minX:4.2,maxX:7.75,minZ:2.8-s,maxZ:2.8+s,minY:t,maxY:e,solid:!0},{id:"door_wall_bath",minX:7.75,maxX:9.05,minZ:2.8-s,maxZ:2.8+s,minY:t,maxY:t+2.35,solid:!0},{id:"hall2_south_e",minX:9.05,maxX:12.12,minZ:2.8-s,maxZ:2.8+s,minY:t,maxY:e,solid:!0},{id:"master_west",minX:-21-s,maxX:-21+s,minZ:-5.52,maxZ:5.12,minY:t,maxY:e,solid:!0},{id:"master_north",minX:-21.12,maxX:-11.88,minZ:-5.4-s,maxZ:-5.4+s,minY:t,maxY:e,solid:!0},{id:"master_south",minX:-21.12,maxX:-11.88,minZ:5-s,maxZ:5+s,minY:t,maxY:e,solid:!0},{id:"furniture_master_bed",minX:-20.9,maxX:-18.75,minZ:-2.42,maxZ:-.58,minY:t,maxY:t+1.1,solid:!0},{id:"furniture_master_locker",minX:-20.65,maxX:-19.75,minZ:2.55,maxZ:3.85,minY:t,maxY:t+2.15,solid:!0},{id:"furniture_master_dresser",minX:-16.45,maxX:-14.55,minZ:-5.25,maxZ:-4.25,minY:t,maxY:t+1.25,solid:!0},{id:"prison_east",minX:25-s,maxX:25+s,minZ:-4.32,maxZ:4.32,minY:t,maxY:e,solid:!0},{id:"prison_north",minX:11.88,maxX:25.12,minZ:-4.2-s,maxZ:-4.2+s,minY:t,maxY:e,solid:!0},{id:"prison_south",minX:11.88,maxX:25.12,minZ:4.2-s,maxZ:4.2+s,minY:t,maxY:e,solid:!0},{id:"furniture_prison_pedestal",minX:22.75,maxX:23.65,minZ:-.45,maxZ:.45,minY:t,maxY:t+1.2,solid:!0},{id:"bath_west",minX:4.6-s,maxX:4.6+s,minZ:2.8,maxZ:11.72,minY:t,maxY:e,solid:!0},{id:"bath_east",minX:12-s,maxX:12+s,minZ:2.8,maxZ:11.72,minY:t,maxY:e,solid:!0},{id:"bath_south",minX:4.48,maxX:12.12,minZ:11.6-s,maxZ:11.6+s,minY:t,maxY:e,solid:!0},{id:"furniture_bath_sinks",minX:4.65,maxX:5.58,minZ:4.3,maxZ:10.1,minY:t,maxY:t+1.05,solid:!0},{id:"furniture_bath_tub0",minX:9.95,maxX:11.55,minZ:4.1,maxZ:6.9,minY:t,maxY:t+.85,solid:!0},{id:"furniture_bath_tub1",minX:9.95,maxX:11.55,minZ:7.9,maxZ:10.7,minY:t,maxY:t+.85,solid:!0},{id:"stair21_west",minX:7-s,maxX:7+s,minZ:-11.6,maxZ:-2.8,minY:n,maxY:e,solid:!0},{id:"stair21_east",minX:9.8-s,maxX:9.8+s,minZ:-11.6,maxZ:-2.8,minY:n,maxY:e,solid:!0},{id:"f1_north_wall",minX:-11.12,maxX:11.12,minZ:-15.2-s,maxZ:-15.2+s,minY:n,maxY:i,solid:!0},{id:"f1_east_main",minX:7-s,maxX:7+s,minZ:-11.4,maxZ:2.92,minY:n,maxY:i,solid:!0},{id:"f1_landing_south",minX:9.68,maxX:11.12,minZ:-12.2-s,maxZ:-12.2+s,minY:n,maxY:i,solid:!0},{id:"f1_landing_east_n",minX:11-s,maxX:11+s,minZ:-15.32,maxZ:-15,minY:n,maxY:i,solid:!0},{id:"f1_west_n",minX:-11-s,maxX:-11+s,minZ:-15.32,maxZ:-9.15,minY:n,maxY:i,solid:!0},{id:"door_wall_kitchen",minX:-11-s,maxX:-11+s,minZ:-9.15,maxZ:-7.85,minY:n,maxY:n+2.35,solid:!0},{id:"f1_west_m",minX:-11-s,maxX:-11+s,minZ:-7.85,maxZ:-2.65,minY:n,maxY:i,solid:!0},{id:"door_wall_kitchen_side",minX:-11-s,maxX:-11+s,minZ:-2.65,maxZ:-1.35,minY:n,maxY:n+2.35,solid:!0},{id:"f1_west_s",minX:-11-s,maxX:-11+s,minZ:-1.35,maxZ:2.92,minY:n,maxY:i,solid:!0},{id:"f1_south_w",minX:-11.12,maxX:-6.25,minZ:2.8-s,maxZ:2.8+s,minY:n,maxY:i,solid:!0},{id:"door_wall_granny",minX:-6.25,maxX:-4.95,minZ:2.8-s,maxZ:2.8+s,minY:n,maxY:n+2.35,solid:!0},{id:"f1_south_m",minX:-4.95,maxX:2.55,minZ:2.8-s,maxZ:2.8+s,minY:n,maxY:i,solid:!0},{id:"door_wall_empty",minX:2.55,maxX:3.85,minZ:2.8-s,maxZ:2.8+s,minY:n,maxY:n+2.35,solid:!0},{id:"f1_south_e",minX:3.85,maxX:7.12,minZ:2.8-s,maxZ:2.8+s,minY:n,maxY:i,solid:!0},{id:"furniture_f1_sofa",minX:-3.4,maxX:-.6,minZ:-4.05,maxZ:-2.75,minY:n,maxY:n+1,solid:!0},{id:"furniture_f1_tv",minX:-2.85,maxX:-1.15,minZ:-10.35,maxZ:-9.25,minY:n,maxY:n+1.45,solid:!0},{id:"kitchen_west",minX:-21.5-s,maxX:-21.5+s,minZ:-13.62,maxZ:.62,minY:n,maxY:i,solid:!0},{id:"kitchen_north",minX:-21.62,maxX:-10.88,minZ:-13.5-s,maxZ:-13.5+s,minY:n,maxY:i,solid:!0},{id:"kitchen_south",minX:-21.62,maxX:-10.88,minZ:.5-s,maxZ:.5+s,minY:n,maxY:i,solid:!0},{id:"furniture_kitchen_table",minX:-17.1,maxX:-14.5,minZ:-7.5,maxZ:-5.5,minY:n,maxY:n+.95,solid:!0},{id:"furniture_kitchen_counter",minX:-21.35,maxX:-20.1,minZ:-11.9,maxZ:-1.5,minY:n,maxY:n+1.05,solid:!0},{id:"granny_west",minX:-11-s,maxX:-11+s,minZ:2.8,maxZ:12.32,minY:n,maxY:i,solid:!0},{id:"granny_east",minX:-.5-s,maxX:-.5+s,minZ:2.8,maxZ:12.32,minY:n,maxY:i,solid:!0},{id:"granny_south",minX:-11.12,maxX:7.12,minZ:12.2-s,maxZ:12.2+s,minY:n,maxY:i,solid:!0},{id:"furniture_granny_bed",minX:-9.2,maxX:-6.4,minZ:7.2,maxZ:10,minY:n,maxY:n+1.05,solid:!0},{id:"empty_east",minX:7-s,maxX:7+s,minZ:2.8,maxZ:12.32,minY:n,maxY:i,solid:!0},{id:"stair1b_north",minX:11,maxX:22.62,minZ:-15-s,maxZ:-15+s,minY:r,maxY:i,solid:!0},{id:"stair1b_south",minX:11,maxX:20.2,minZ:-12.2-s,maxZ:-12.2+s,minY:r,maxY:i,solid:!0},{id:"b1_west",minX:-11-s,maxX:-11+s,minZ:-12.32,maxZ:5.52,minY:r,maxY:a,solid:!0},{id:"b1_east",minX:22.5-s,maxX:22.5+s,minZ:-15.12,maxZ:5.52,minY:r,maxY:a,solid:!0},{id:"b1_north_hall",minX:-11.12,maxX:11.12,minZ:-12.2-s,maxZ:-12.2+s,minY:r,maxY:a,solid:!0},{id:"b1_south_1",minX:-11.12,maxX:-3.45,minZ:5.4-s,maxZ:5.4+s,minY:r,maxY:a,solid:!0},{id:"door_wall_knife",minX:-3.45,maxX:-2.15,minZ:5.4-s,maxZ:5.4+s,minY:r,maxY:r+2.35,solid:!0},{id:"b1_south_2",minX:-2.15,maxX:12.15,minZ:5.4-s,maxZ:5.4+s,minY:r,maxY:a,solid:!0},{id:"door_wall_storage",minX:12.15,maxX:13.45,minZ:5.4-s,maxZ:5.4+s,minY:r,maxY:r+2.35,solid:!0},{id:"b1_south_3",minX:13.45,maxX:22.62,minZ:5.4-s,maxZ:5.4+s,minY:r,maxY:a,solid:!0},{id:"furniture_b1_pillar_w",minX:4.85,maxX:6.15,minZ:-4.25,maxZ:-2.95,minY:r,maxY:a,solid:!0},{id:"furniture_b1_pillar_e",minX:13.55,maxX:14.85,minZ:-4.25,maxZ:-2.95,minY:r,maxY:a,solid:!0},{id:"furniture_escape_car",minX:-6.8,maxX:-1.2,minZ:-6.65,maxZ:-4.15,minY:r,maxY:r+1.5,solid:!0},{id:"knife_west",minX:-9.5-s,maxX:-9.5+s,minZ:5.4,maxZ:18.72,minY:r,maxY:a,solid:!0},{id:"knife_east",minX:4-s,maxX:4+s,minZ:5.4,maxZ:18.72,minY:r,maxY:a,solid:!0},{id:"knife_south",minX:-9.62,maxX:4.12,minZ:18.6-s,maxZ:18.6+s,minY:r,maxY:a,solid:!0},{id:"furniture_teddy",minX:-3.4,maxX:-2.2,minZ:16.25,maxZ:17.35,minY:r,maxY:r+1.15,solid:!0},{id:"storage_west",minX:6.2-s,maxX:6.2+s,minZ:5.4,maxZ:17.72,minY:r,maxY:a,solid:!0},{id:"storage_east",minX:19.2-s,maxX:19.2+s,minZ:5.4,maxZ:17.72,minY:r,maxY:a,solid:!0},{id:"storage_south",minX:6.08,maxX:19.32,minZ:17.6-s,maxZ:17.6+s,minY:r,maxY:a,solid:!0},{id:"furniture_storage_cot",minX:8.15,maxX:10.65,minZ:10.9,maxZ:12.3,minY:r,maxY:r+.9,solid:!0},{id:"furniture_storage_crate",minX:15.9,maxX:17.7,minZ:14.4,maxZ:16,minY:r,maxY:r+.9,solid:!0}],l=[{id:"stairs_2f_1f",axis:"z",minX:7,maxX:9.8,minZ:-11.75,maxZ:-2.65,startPos:-2.8,endPos:-11.6,startY:t,endY:n,creaky:!0},{id:"stairs_1f_b1",axis:"x",minX:10.85,maxX:20.35,minZ:-15,maxZ:-12.2,startPos:11,endPos:20.2,startY:n,endY:r,creaky:!1}],h=[{id:"start_room_door",label:"방문",hingePos:{x:-.65,y:t,z:2.8},width:1.3,height:2.32,axis:"x",openDir:-1,isOpen:!1,wallId:"door_wall_start"},{id:"master_door",label:"안방 문",hingePos:{x:-12,y:t,z:-.65},width:1.3,height:2.32,axis:"z",openDir:1,isOpen:!1,wallId:"door_wall_master"},{id:"master_side_door",label:"안방 뒷문",hingePos:{x:-12,y:t,z:-4.75},width:1.3,height:2.32,axis:"z",openDir:-1,isOpen:!1,wallId:"door_wall_master_side"},{id:"prison_door",label:"감옥 문",hingePos:{x:12,y:t,z:-.65},width:1.3,height:2.32,axis:"z",openDir:1,isOpen:!1,wallId:"door_wall_prison"},{id:"bathroom_door",label:"화장실 문",hingePos:{x:7.75,y:t,z:2.8},width:1.3,height:2.32,axis:"x",openDir:-1,isOpen:!1,wallId:"door_wall_bath"},{id:"kitchen_door",label:"주방 문",hingePos:{x:-11,y:n,z:-9.15},width:1.3,height:2.32,axis:"z",openDir:1,isOpen:!1,wallId:"door_wall_kitchen"},{id:"kitchen_side_door",label:"주방 보조 문",hingePos:{x:-11,y:n,z:-2.65},width:1.3,height:2.32,axis:"z",openDir:1,isOpen:!1,wallId:"door_wall_kitchen_side"},{id:"granny_door",label:"할머니 침실 문",hingePos:{x:-6.25,y:n,z:2.8},width:1.3,height:2.32,axis:"x",openDir:-1,isOpen:!1,wallId:"door_wall_granny"},{id:"empty_door",label:"공실 문",hingePos:{x:2.55,y:n,z:2.8},width:1.3,height:2.32,axis:"x",openDir:-1,isOpen:!1,wallId:"door_wall_empty"},{id:"knife_door",label:"칼 방 문",hingePos:{x:-3.45,y:r,z:5.4},width:1.3,height:2.32,axis:"x",openDir:1,isOpen:!1,wallId:"door_wall_knife"},{id:"storage_door",label:"창고 문",hingePos:{x:12.15,y:r,z:5.4},width:1.3,height:2.32,axis:"x",openDir:1,isOpen:!1,wallId:"door_wall_storage"}],c=[{id:"start_bed",type:"bed",label:"침대 아래 숨기",floorY:t,interactPos:{x:-2.15,y:t+.55,z:7.6},hideCameraPos:{x:-3.1,y:t+.34,z:7.6},hideLookTarget:{x:1.5,y:t+.7,z:5.5},exitPos:{x:-1.75,y:t,z:7.6}},{id:"start_locker",type:"locker",label:"사물함에 숨기",floorY:t,interactPos:{x:2.9,y:t+1.25,z:7.2},hideCameraPos:{x:3.56,y:t+1.52,z:7.2},hideLookTarget:{x:-1.5,y:t+1.5,z:7.2},exitPos:{x:2.5,y:t,z:7.2}},{id:"master_bed",type:"bed",label:"큰 침대 아래 숨기",floorY:t,interactPos:{x:-18.6,y:t+.55,z:-1.5},hideCameraPos:{x:-19.6,y:t+.34,z:-1.5},hideLookTarget:{x:-13.5,y:t+.7,z:-1.2},exitPos:{x:-18.1,y:t,z:-1.5}},{id:"master_locker",type:"locker",label:"안방 사물함에 숨기",floorY:t,interactPos:{x:-19.55,y:t+1.25,z:3.2},hideCameraPos:{x:-20.2,y:t+1.52,z:3.2},hideLookTarget:{x:-14,y:t+1.5,z:2.5},exitPos:{x:-19.05,y:t,z:3.2}},{id:"bath_tub_0",type:"tub",label:"첫 번째 욕조 숨기",floorY:t,interactPos:{x:9.75,y:t+.7,z:5.5},hideCameraPos:{x:10.75,y:t+.88,z:5.5},hideLookTarget:{x:5.5,y:t+1.2,z:5.5},exitPos:{x:9.3,y:t,z:5.5}},{id:"bath_tub_1",type:"tub",label:"두 번째 욕조 숨기",floorY:t,interactPos:{x:9.75,y:t+.7,z:9.3},hideCameraPos:{x:10.75,y:t+.88,z:9.3},hideLookTarget:{x:5.5,y:t+1.2,z:9.3},exitPos:{x:9.3,y:t,z:9.3}}],d=[{id:"key1",label:vn.key1,x:-15.5,y:t+.94,z:-4.45,visible:!1,pickedUp:!1},{id:"needle",label:vn.needle,x:23.2,y:t+.96,z:0,visible:!1,pickedUp:!1},{id:"key2",label:vn.key2,x:-2.8,y:r+.34,z:17.75,visible:!1,pickedUp:!1},{id:"water_jug",label:vn.water_jug,x:16.8,y:r+.95,z:15.2,visible:!0,pickedUp:!1},{id:"car_key",label:vn.car_key,x:7.5,y:r+1.25,z:-11.82,visible:!1,pickedUp:!1}],p=[{id:"interact_start_door",kind:"door",label:"방문 열기",worldPos:{x:0,y:t+1.45,z:2.8},radius:1.75,doorId:"start_room_door"},{id:"interact_master_door",kind:"door",label:"안방 문 열기",worldPos:{x:-12,y:t+1.45,z:0},radius:1.75,doorId:"master_door"},{id:"interact_master_side_door",kind:"door",label:"안방 뒷문 열기",worldPos:{x:-12,y:t+1.45,z:-4.1},radius:1.75,doorId:"master_side_door"},{id:"interact_prison_door",kind:"door",label:"감옥 문 열기",worldPos:{x:12,y:t+1.45,z:0},radius:1.75,doorId:"prison_door"},{id:"interact_bath_door",kind:"door",label:"화장실 문 열기",worldPos:{x:8.4,y:t+1.45,z:2.8},radius:1.75,doorId:"bathroom_door"},{id:"interact_kitchen_door",kind:"door",label:"주방 문 열기",worldPos:{x:-11,y:n+1.45,z:-8.5},radius:1.75,doorId:"kitchen_door"},{id:"interact_kitchen_side_door",kind:"door",label:"주방 보조 문 열기",worldPos:{x:-11,y:n+1.45,z:-2},radius:1.75,doorId:"kitchen_side_door"},{id:"interact_granny_door",kind:"door",label:"할머니 침실 문 열기",worldPos:{x:-5.6,y:n+1.45,z:2.8},radius:1.75,doorId:"granny_door"},{id:"interact_empty_door",kind:"door",label:"공실 문 열기",worldPos:{x:3.2,y:n+1.45,z:2.8},radius:1.75,doorId:"empty_door"},{id:"interact_knife_door",kind:"door",label:"칼 방 문 열기",worldPos:{x:-2.8,y:r+1.45,z:5.4},radius:1.75,doorId:"knife_door"},{id:"interact_storage_door",kind:"door",label:"창고 문 열기",worldPos:{x:12.8,y:r+1.45,z:5.4},radius:1.75,doorId:"storage_door"},{id:"interact_start_bed",kind:"hide",label:"침대 아래 숨기",worldPos:{x:-2.6,y:t+.62,z:7.6},radius:2.2,hidingSpotId:"start_bed"},{id:"interact_start_locker",kind:"hide",label:"사물함에 숨기",worldPos:{x:3.1,y:t+1.25,z:7.2},radius:1.65,hidingSpotId:"start_locker"},{id:"interact_master_bed",kind:"hide",label:"큰 침대 아래 숨기",worldPos:{x:-19.1,y:t+.62,z:-1.5},radius:2.35,hidingSpotId:"master_bed"},{id:"interact_master_locker",kind:"hide",label:"안방 사물함에 숨기",worldPos:{x:-19.75,y:t+1.25,z:3.2},radius:1.75,hidingSpotId:"master_locker"},{id:"interact_bath_tub_0",kind:"hide",label:"욕조 숨기",worldPos:{x:9.95,y:t+.7,z:5.5},radius:1.65,hidingSpotId:"bath_tub_0"},{id:"interact_bath_tub_1",kind:"hide",label:"욕조 숨기",worldPos:{x:9.95,y:t+.7,z:9.3},radius:1.65,hidingSpotId:"bath_tub_1"},{id:"interact_start_note",kind:"note",label:"낡은 메모 읽기",worldPos:{x:-3.15,y:t+.92,z:4.3},radius:1.6},{id:"interact_master_dresser",kind:"dresser",label:"화장대 서랍 열기",worldPos:{x:-15.5,y:t+.68,z:-4.25},radius:1.55,active:!0},{id:"interact_prison_keypad",kind:"prison_keypad",label:"비밀번호 입력기",worldPos:{x:11.82,y:t+1.38,z:-1.75},radius:1.7,active:!0},{id:"interact_prison_vase",kind:"vase",label:"꽃병 깨뜨리기",worldPos:{x:23.2,y:t+1.1,z:0},radius:1.65,active:!0},{id:"interact_kitchen_knife",kind:"kitchen_knife",label:"식칼 확인",worldPos:{x:-15.3,y:n+.95,z:-6.2},radius:1.6,active:!0},{id:"interact_kitchen_sink",kind:"kitchen_sink",label:"주방 씽크대 확인",worldPos:{x:-20.2,y:n+1,z:-3.6},radius:1.75,active:!0},{id:"interact_electric_blanket",kind:"electric_blanket",label:"전기장판 온도 조절",worldPos:{x:-6.5,y:n+.9,z:8.6},radius:1.75,active:!0},{id:"interact_empty_switch",kind:"light_switch",label:"전등 스위치 켜기",worldPos:{x:6.82,y:n+1.35,z:7.2},radius:1.55,active:!0},{id:"interact_crt_tv",kind:"crt_tv",label:"오래된 TV 전원",worldPos:{x:-2,y:n+1.1,z:-9.3},radius:1.75,active:!0},{id:"interact_teddy_bear",kind:"teddy_bear",label:"곰인형 밀기",worldPos:{x:-2.8,y:r+.8,z:16.4},radius:1.75,active:!0},{id:"interact_lockbox",kind:"lockbox",label:"열쇠 꽂는 장치",worldPos:{x:7.5,y:r+1.38,z:-11.9},radius:1.75,active:!0},{id:"interact_car_ignition",kind:"car_ignition",label:"자동차 운전석",worldPos:{x:-3.8,y:r+1.1,z:-3.95},radius:1.75,active:!0},{id:"interact_car_trunk",kind:"car_trunk",label:"자동차 트렁크",worldPos:{x:-.95,y:r+1,z:-5.4},radius:1.75,active:!0},...d.map(f=>({id:`pickup_${f.id}`,kind:"pickup",label:`${f.label} 줍기`,worldPos:{x:f.x,y:f.y,z:f.z},radius:1.65,itemId:f.id,active:f.visible}))];return{walls:o,ramps:l,doors:h,hidingSpots:c,interactables:p,items:d}}const za=[{id:"start_in",x:0,y:4,z:6.2,room:"start_room",neighbors:["start_door"]},{id:"start_door",x:0,y:4,z:2.8,room:"start_room",neighbors:["start_in","hall_c"]},{id:"hall_c",x:0,y:4,z:0,room:"hallway_2f",neighbors:["start_door","hall_w","hall_e","hall_arch"]},{id:"hall_w",x:-7,y:4,z:0,room:"hallway_2f",neighbors:["hall_c","master_door"]},{id:"hall_arch",x:.8,y:4,z:-2.8,room:"hallway_2f",neighbors:["hall_c","back_loop_e","back_loop_m"]},{id:"back_loop_e",x:1.5,y:4,z:-4.1,room:"hallway_2f",neighbors:["hall_arch","back_loop_m"]},{id:"back_loop_m",x:-5.5,y:4,z:-4.1,room:"hallway_2f",neighbors:["hall_arch","back_loop_e","master_side_door"]},{id:"master_door",x:-12,y:4,z:0,room:"master_bedroom",neighbors:["hall_w","master_c"]},{id:"master_side_door",x:-12,y:4,z:-4.1,room:"master_bedroom",neighbors:["back_loop_m","master_ne"]},{id:"master_ne",x:-13.6,y:4,z:-3.2,room:"master_bedroom",neighbors:["master_side_door","master_c"]},{id:"master_c",x:-14.8,y:4,z:.2,room:"master_bedroom",neighbors:["master_door","master_ne","master_s"]},{id:"master_s",x:-16.5,y:4,z:3,room:"master_bedroom",neighbors:["master_c"]},{id:"hall_e",x:8.4,y:4,z:0,room:"hallway_2f",neighbors:["hall_c","prison_door","bath_door","s21_top"]},{id:"prison_door",x:12,y:4,z:0,room:"prison",neighbors:["hall_e","prison_pre"]},{id:"prison_pre",x:13.4,y:4,z:0,room:"prison",neighbors:["prison_door","prison_far"]},{id:"prison_far",x:21,y:4,z:0,room:"prison",neighbors:["prison_pre"]},{id:"bath_door",x:8.4,y:4,z:2.8,room:"bathroom_2f",neighbors:["hall_e","bath_c"]},{id:"bath_c",x:7.8,y:4,z:6.5,room:"bathroom_2f",neighbors:["bath_door","bath_s"]},{id:"bath_s",x:7.8,y:4,z:9.6,room:"bathroom_2f",neighbors:["bath_c"]},{id:"s21_top",x:8.4,y:4,z:-2.8,room:"hallway_2f",neighbors:["hall_e","s21_mid"]},{id:"s21_mid",x:8.4,y:2,z:-7.2,room:"hallway_2f",neighbors:["s21_top","s21_bot"]},{id:"s21_bot",x:8.4,y:0,z:-12.6,room:"living_room",neighbors:["s21_mid","f1_land"]},{id:"f1_land",x:8.8,y:0,z:-13.6,room:"living_room",neighbors:["s21_bot","f1_ne","s1b_top"]},{id:"f1_ne",x:4.5,y:0,z:-13,room:"living_room",neighbors:["f1_land","f1_living_n","f1_living_e"]},{id:"f1_living_n",x:-2,y:0,z:-12.6,room:"living_room",neighbors:["f1_ne","f1_nw","f1_living_e"]},{id:"f1_nw",x:-7.5,y:0,z:-11.5,room:"living_room",neighbors:["f1_living_n","f1_living_w","kitchen_door"]},{id:"f1_living_w",x:-7.5,y:0,z:-5.5,room:"living_room",neighbors:["f1_nw","f1_sw","kitchen_door","kitchen_side_door"]},{id:"f1_sw",x:-7.5,y:0,z:.5,room:"living_room",neighbors:["f1_living_w","f1_living_s","kitchen_side_door","granny_out"]},{id:"f1_living_e",x:3.8,y:0,z:-6.5,room:"living_room",neighbors:["f1_ne","f1_living_n","f1_living_s"]},{id:"f1_living_s",x:-2,y:0,z:.5,room:"living_room",neighbors:["f1_sw","f1_living_e","granny_out","empty_out"]},{id:"kitchen_door",x:-11,y:0,z:-8.5,room:"kitchen",neighbors:["f1_nw","f1_living_w","kitchen_ne"]},{id:"kitchen_side_door",x:-11,y:0,z:-2,room:"kitchen",neighbors:["f1_living_w","f1_sw","kitchen_se"]},{id:"kitchen_ne",x:-12.8,y:0,z:-9.8,room:"kitchen",neighbors:["kitchen_door","kitchen_nw","kitchen_se"]},{id:"kitchen_nw",x:-18.5,y:0,z:-10.5,room:"kitchen",neighbors:["kitchen_ne","kitchen_sink"]},{id:"kitchen_se",x:-13.2,y:0,z:-2.2,room:"kitchen",neighbors:["kitchen_side_door","kitchen_ne","kitchen_sink"]},{id:"kitchen_sink",x:-18.5,y:0,z:-3.2,room:"kitchen",neighbors:["kitchen_nw","kitchen_se"]},{id:"granny_out",x:-5.6,y:0,z:1.2,room:"living_room",neighbors:["f1_sw","f1_living_s","granny_door"]},{id:"granny_door",x:-5.6,y:0,z:2.8,room:"granny_bedroom",neighbors:["granny_out","granny_in"]},{id:"granny_in",x:-4.2,y:0,z:6.5,room:"granny_bedroom",neighbors:["granny_door"]},{id:"empty_out",x:3.2,y:0,z:1.2,room:"living_room",neighbors:["f1_living_s","f1_living_e","empty_door"]},{id:"empty_door",x:3.2,y:0,z:2.8,room:"empty_room",neighbors:["empty_out","empty_in"]},{id:"empty_in",x:3.2,y:0,z:7.2,room:"empty_room",neighbors:["empty_door"]},{id:"s1b_top",x:11,y:0,z:-13.6,room:"living_room",neighbors:["f1_land","s1b_mid"]},{id:"s1b_mid",x:15.6,y:-2,z:-13.6,room:"basement_hall",neighbors:["s1b_top","s1b_bot"]},{id:"s1b_bot",x:21,y:-4,z:-13.6,room:"basement_hall",neighbors:["s1b_mid","b1_e"]},{id:"b1_e",x:20.8,y:-4,z:-6.5,room:"basement_hall",neighbors:["s1b_bot","b1_c_n","b1_storage_out"]},{id:"b1_c_n",x:10,y:-4,z:-9.5,room:"basement_hall",neighbors:["b1_e","b1_garage_n","b1_c_m"]},{id:"b1_c_m",x:9.8,y:-4,z:-2.5,room:"basement_hall",neighbors:["b1_c_n","b1_garage_s","b1_storage_out"]},{id:"b1_garage_n",x:.5,y:-4,z:-9.5,room:"basement_hall",neighbors:["b1_c_n","b1_garage_w"]},{id:"b1_garage_w",x:-8.6,y:-4,z:-5.4,room:"basement_hall",neighbors:["b1_garage_n","b1_garage_s"]},{id:"b1_garage_s",x:.5,y:-4,z:1.5,room:"basement_hall",neighbors:["b1_garage_w","b1_c_m","b1_knife_out"]},{id:"b1_knife_out",x:-2.8,y:-4,z:2.8,room:"basement_hall",neighbors:["b1_garage_s","b1_knife_door"]},{id:"b1_knife_door",x:-2.8,y:-4,z:5.4,room:"knife_room",neighbors:["b1_knife_out","b1_knife_in"]},{id:"b1_knife_in",x:-2.8,y:-4,z:11.2,room:"knife_room",neighbors:["b1_knife_door"]},{id:"b1_storage_out",x:12.8,y:-4,z:2.8,room:"basement_hall",neighbors:["b1_e","b1_c_m","b1_storage_door"]},{id:"b1_storage_door",x:12.8,y:-4,z:5.4,room:"storage_room",neighbors:["b1_storage_out","b1_storage_in"]},{id:"b1_storage_in",x:13,y:-4,z:10.6,room:"storage_room",neighbors:["b1_storage_door"]}],lr=new Map(za.map(s=>[s.id,s])),Jr=["hall_c","master_c","back_loop_m","hall_e","f1_living_n","kitchen_se","f1_living_s","b1_c_m","b1_garage_s","b1_storage_in"];function uc(s,t){return!(t.blockGrannyBedroom&&s.room==="granny_bedroom"||!t.allowPrisonBridge&&s.id==="prison_far")}function cr(s,t){return Math.hypot(s.x-t.x,(s.y-t.y)*1.4,s.z-t.z)}function Tl(s,t={}){let e=za[0],n=1/0;for(const i of za){if(!uc(i,t))continue;const r=cr(s,i);r<n&&(n=r,e=i)}return e}function ri(s,t,e={}){const n=Tl(s,e),i=Tl(t,e);if(n.id===i.id)return[{x:i.x,y:i.y,z:i.z}];const r=new Set([n.id]),a=new Map,o=new Map([[n.id,0]]),l=new Map([[n.id,cr(n,i)]]);for(;r.size>0;){let h="",c=1/0;for(const p of r){const f=l.get(p)??1/0;f<c&&(c=f,h=p)}if(!h)break;if(h===i.id){const p=[];let f=h;for(;f;){const g=lr.get(f);g&&p.unshift({x:g.x,y:g.y,z:g.z}),f=a.get(f)}return p}r.delete(h);const d=lr.get(h);if(d)for(const p of d.neighbors){const f=lr.get(p);if(!f||!uc(f,e))continue;const g=(o.get(h)??1/0)+cr(d,f);g<(o.get(p)??1/0)&&(a.set(p,h),o.set(p,g),l.set(p,g+cr(f,i)),r.add(p))}}return[{x:i.x,y:i.y,z:i.z}]}const bl={x:-2,y:Qe,z:-6.2},El=.36,u0=1.9,f0=2.55,p0=3.15,m0=10,g0=30,er=3;function ki(s,t){const e=s[s.length-1];return!e||Math.hypot(e.x-t.x,e.z-t.z)>.35||Math.abs(e.y-t.y)>.5?[...s,{...t}]:s}class _0{pos={...bl};yaw=0;state="DORMANT";trapTimer=0;stunTimer=0;heatRecoilTimer=0;hasStuckNeedle=!1;sawPlayerHide=!1;spottedHideSpotId=null;currentPath=[];patrolIndex=0;pathRecalcTimer=0;stepAccumulator=0;investigateHoldTimer=0;stuckTimer=0;forceNavTimer=0;chaseGraceTimer=0;lastKnownPos=null;searchSweepTimer=0;steerSide=1;resetForNewDay(t=!0){this.pos={...bl},this.yaw=0,this.state=t?"DORMANT":"PATROL",this.trapTimer=0,this.stunTimer=0,this.heatRecoilTimer=0,this.hasStuckNeedle=!1,this.sawPlayerHide=!1,this.spottedHideSpotId=null,this.currentPath=[],this.pathRecalcTimer=0,this.stepAccumulator=0,this.investigateHoldTimer=0,this.stuckTimer=0,this.forceNavTimer=0,this.chaseGraceTimer=0,this.lastKnownPos=null,this.searchSweepTimer=0,this.steerSide=1}wakeUp(t,e={}){this.state==="DORMANT"&&(this.state="INVESTIGATE",this.investigateHoldTimer=8,this.searchSweepTimer=0,this.currentPath=ki(ri(this.pos,t,e),t))}hearNoise(t,e,n={}){return this.state==="DORMANT"||this.state==="TRAPPED"||this.state==="STUNNED"||this.state==="HEAT_BLOCKED"||Math.hypot(t.x-this.pos.x,(t.y-this.pos.y)*1.35,t.z-this.pos.z)>e?!1:this.state==="CHASE"?(this.chaseGraceTimer<er-.1&&(this.lastKnownPos={...t},this.chaseGraceTimer=Math.max(this.chaseGraceTimer,2.5)),!0):(this.state="INVESTIGATE",this.investigateHoldTimer=7.5,this.searchSweepTimer=0,this.lastKnownPos={...t},this.currentPath=ki(ri(this.pos,t,n),t),!0)}applyNeedleHit(){this.state="STUNNED",this.stunTimer=g0,this.trapTimer=0,this.hasStuckNeedle=!0,this.sawPlayerHide=!1,this.spottedHideSpotId=null,this.currentPath=[],this.chaseGraceTimer=0,this.lastKnownPos=null,this.searchSweepTimer=0}recoverNeedle(){return this.state!=="TRAPPED"||!this.hasStuckNeedle?!1:(this.hasStuckNeedle=!1,!0)}canSeePosition(t,e){if(Math.abs(t.y-this.pos.y)>2.2)return!1;const n=t.x-this.pos.x,i=t.z-this.pos.z,r=Math.hypot(n,i);if(r>17.5)return!1;if(r>3){const o=Math.sin(this.yaw),l=Math.cos(this.yaw);if((n*o+i*l)/r<.05)return!1}const a=e.filter(o=>!o.id?.startsWith("furniture_")||o.maxY-o.minY>=1.95);return Zi({x:this.pos.x,y:this.pos.y+1.52,z:this.pos.z},{x:t.x,y:t.y+1.45,z:t.z},a)}notifyPlayerEnteredHide(t,e,n){return this.state==="CHASE"&&(this.chaseGraceTimer>2.2||this.canSeePosition(e,n))||this.state!=="DORMANT"&&this.state!=="STUNNED"&&this.state!=="TRAPPED"&&this.canSeePosition(e,n)?(this.sawPlayerHide=!0,this.spottedHideSpotId=t,this.chaseGraceTimer=er,!0):(this.sawPlayerHide=!1,this.spottedHideSpotId=null,this.state==="CHASE"&&(this.chaseGraceTimer=0,this.state="PATROL",this.currentPath=[]),!1)}notifyPlayerExitedHide(){this.sawPlayerHide=!1,this.spottedHideSpotId=null}pickNextPatrolPath(t){const e=Jr[this.patrolIndex%Jr.length];this.patrolIndex=(this.patrolIndex+1)%Jr.length;const n=lr.get(e);n&&(this.currentPath=ri(this.pos,{x:n.x,y:n.y,z:n.z},t))}isInsideGrannyBedroomZone(t){return t.y>=-.6&&t.y<=2.2&&t.x>=-11.1&&t.x<=-.4&&t.z>=2.4&&t.z<=12.3}findLocalSteeredTarget(t,e){const n=Math.atan2(t.x-this.pos.x,t.z-this.pos.z),i=this.steerSide,r=[i*38,i*68,-i*38,-i*68,i*100,-i*100],a=.85;for(const o of r){const l=n+o*Math.PI/180,h=this.pos.x+Math.sin(l)*a,c=this.pos.z+Math.cos(l)*a,d=gi(h,c,El,this.pos.y,e);if(Math.hypot(d.x-this.pos.x,d.z-this.pos.z)>=a*.72)return this.steerSide=o>=0?1:-1,{x:d.x,y:t.y,z:d.z}}return null}update(t,e){const n={caughtPlayer:!1,stepped:!1,steppedTrapId:null,blockedByHeat:!1,nearDoorId:null,currentSpeed:0};if(this.state==="DORMANT")return n;if(this.forceNavTimer>0&&(this.forceNavTimer=Math.max(0,this.forceNavTimer-t)),this.state==="STUNNED")return this.stunTimer=Math.max(0,this.stunTimer-t),this.stunTimer<=0&&(this.state="PATROL",this.currentPath=[]),n;if(this.state==="TRAPPED")return this.trapTimer=Math.max(0,this.trapTimer-t),this.trapTimer<=0&&(this.state="PATROL",this.currentPath=[]),n;if(this.state==="HEAT_BLOCKED")return this.heatRecoilTimer=Math.max(0,this.heatRecoilTimer-t),this.heatRecoilTimer<=0&&(this.state="PATROL",this.currentPath=[]),n;for(const c of e.traps){if(c.triggered)continue;if(Math.hypot(c.x-this.pos.x,c.z-this.pos.z)<.76&&Math.abs(c.y-this.pos.y)<.9)return c.triggered=!0,this.state="TRAPPED",this.trapTimer=m0,this.currentPath=[],this.chaseGraceTimer=0,n.steppedTrapId=c.id,n}const i={blockGrannyBedroom:e.grannyRoomHeated,allowPrisonBridge:e.prisonBridgeLocked},r=e.playerHidingSpotId!==null,a=!r&&this.canSeePosition(e.playerPos,e.walls);if(a)if(e.grannyRoomHeated&&this.isInsideGrannyBedroomZone(e.playerPos)){if(this.isInsideGrannyBedroomZone(this.pos)||Math.hypot(this.pos.x- -5.6,this.pos.z-2.5)<1.3)return this.pos.z=2.15,this.state="HEAT_BLOCKED",this.heatRecoilTimer=2.4,this.currentPath=[],this.chaseGraceTimer=0,n.blockedByHeat=!0,n}else this.state="CHASE",this.chaseGraceTimer=er,this.lastKnownPos={...e.playerPos},this.searchSweepTimer=0;else if(r&&this.sawPlayerHide)this.state="CHASE",this.chaseGraceTimer=er,e.playerHidingPos&&(this.lastKnownPos={...e.playerHidingPos});else if(r&&!this.sawPlayerHide)this.state==="CHASE"&&(this.chaseGraceTimer=0,this.state="PATROL",this.currentPath=[]);else if(this.state==="CHASE"&&(this.chaseGraceTimer-=t,this.chaseGraceTimer<=0)){const c=this.lastKnownPos??e.playerPos;this.state="INVESTIGATE",this.investigateHoldTimer=6.5,this.searchSweepTimer=0,this.currentPath=ki(ri(this.pos,c,i),c)}this.state==="INVESTIGATE"&&(this.investigateHoldTimer-=t,this.searchSweepTimer>0&&(this.searchSweepTimer-=t,this.yaw+=Math.sin(this.searchSweepTimer*3.8)*1.9*t,this.searchSweepTimer<=0&&(this.state="PATROL")));const o=this.state==="CHASE"?p0:this.state==="INVESTIGATE"?f0:u0;n.currentSpeed=o;let l=null;const h=r&&this.sawPlayerHide&&e.playerHidingPos?e.playerHidingPos:a?e.playerPos:this.lastKnownPos??e.playerPos;if(this.state==="CHASE"){const c=Math.abs(h.y-this.pos.y)<1.3,d=Zi({x:this.pos.x,y:this.pos.y+.55,z:this.pos.z},{x:h.x,y:h.y+.55,z:h.z},e.walls);if(c&&d&&this.forceNavTimer<=0)l=h,this.currentPath=[];else if(c&&a&&this.forceNavTimer<=0){const p=this.findLocalSteeredTarget(h,e.walls);p?(l=p,this.currentPath=[]):(this.pathRecalcTimer-=t,(this.pathRecalcTimer<=0||this.currentPath.length===0)&&(this.pathRecalcTimer=.5,this.currentPath=ki(ri(this.pos,h,i),h)),l=this.currentPath[0]??h)}else this.pathRecalcTimer-=t,(this.pathRecalcTimer<=0||this.currentPath.length===0)&&(this.pathRecalcTimer=.5,this.currentPath=ki(ri(this.pos,h,i),h)),l=this.currentPath[0]??h}else this.state==="INVESTIGATE"?this.currentPath.length===0?this.searchSweepTimer<=0&&this.investigateHoldTimer>0?this.searchSweepTimer=2:this.investigateHoldTimer<=0&&(this.state="PATROL"):l=this.currentPath[0]??null:(this.currentPath.length===0&&this.pickNextPatrolPath(i),l=this.currentPath[0]??null);if(l){const c=l.x-this.pos.x,d=l.y-this.pos.y,p=l.z-this.pos.z,f=Math.hypot(c,p);if(f>.02){let m=Math.atan2(c,p)-this.yaw;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;this.yaw+=m*Math.min(1,t*8.5)}const g=Math.min(f,o*t);if(f>.001){const _=this.pos.x+c/f*g,m=this.pos.z+p/f*g,u=Math.abs(d)>.01&&f>.01?this.pos.y+d/f*g:this.pos.y;if(e.grannyRoomHeated&&this.isInsideGrannyBedroomZone({x:_,y:u,z:m}))return this.pos.z=2.15,this.state="HEAT_BLOCKED",this.heatRecoilTimer=2.4,this.currentPath=[],this.chaseGraceTimer=0,n.blockedByHeat=!0,n;const E=gi(_,m,El,u,e.walls),b=Math.hypot(E.x-this.pos.x,E.z-this.pos.z);this.state==="CHASE"&&g>.01&&b<g*.35?(this.stuckTimer+=t,this.stuckTimer>=.16&&(this.stuckTimer=0,this.forceNavTimer=1.1,this.currentPath=ki(ri({x:E.x,y:u,z:E.z},h,i),h))):this.stuckTimer=0,this.pos.x=E.x,this.pos.z=E.z;const S=dc(this.pos.x,this.pos.z,u,e.ramps);this.pos.y=Math.abs(S-u)<.8?S:u,this.stepAccumulator+=b,this.stepAccumulator>=.82&&(this.stepAccumulator-=.82,n.stepped=!0)}this.currentPath.length>0&&Math.hypot(l.x-this.pos.x,l.z-this.pos.z)<.45&&Math.abs(d)<.65&&this.currentPath.shift()}for(const c of e.doors){if(c.isOpen||Math.abs(c.hingePos.y-this.pos.y)>1.5)continue;const d=c.axis==="x"?c.hingePos.x+c.width/2:c.hingePos.x,p=c.axis==="z"?c.hingePos.z+c.width/2:c.hingePos.z;if(Math.hypot(d-this.pos.x,p-this.pos.z)<1.5){n.nearDoorId=c.id;break}}return r?this.sawPlayerHide&&e.playerHidingPos&&Math.hypot(e.playerHidingPos.x-this.pos.x,e.playerHidingPos.z-this.pos.z)<1.55&&Math.abs(e.playerHidingPos.y-this.pos.y)<1.35&&(n.caughtPlayer=!0):Math.hypot(e.playerPos.x-this.pos.x,e.playerPos.z-this.pos.z)<1.05&&Math.abs(e.playerPos.y-this.pos.y)<1.35&&Zi({x:this.pos.x,y:this.pos.y+1.1,z:this.pos.z},{x:e.playerPos.x,y:e.playerPos.y+1.1,z:e.playerPos.z},e.walls)&&(n.caughtPlayer=!0),n}}class x0{root=new Ft;bodyPivot=new Ft;headGroup=new Ft;leftArm=new Ft;rightArm=new Ft;leftLeg=new Ft;rightLeg=new Ft;statusRingMat;statusRing;stuckNeedle=new Ft;walkPhase=0;constructor(t){const e=new Ut({color:3877926,shininess:6}),n=new Ut({color:2497562,shininess:4}),i=new Ut({color:10918790,shininess:10}),r=new Ut({color:8223348,shininess:8}),a=new Ut({color:4927260,shininess:18});this.root.add(this.bodyPivot);for(const[S,L]of[[this.leftLeg,-.13],[this.rightLeg,.13]]){S.position.set(L,.65,0);const w=new at(new pe(.14,.62,.15),n);w.position.y=-.32,S.add(w),this.bodyPivot.add(S)}const o=new at(new Fe(.22,.34,.72,10),e);o.position.y=.62,this.bodyPivot.add(o);const l=new at(new pe(.46,.56,.28),n);l.position.set(0,1.15,.04),l.rotation.x=.14,this.bodyPivot.add(l);const h=new te({color:9367807}),c=new at(new Fe(.018,.018,.32,8),h);c.rotation.x=Math.PI/2.2,this.stuckNeedle.add(c),this.stuckNeedle.position.set(-.08,1.24,.24),this.stuckNeedle.visible=!1,this.bodyPivot.add(this.stuckNeedle),this.leftArm.position.set(-.29,1.36,.04);const d=new at(new pe(.11,.56,.11),i);d.position.y=-.26,this.leftArm.add(d),this.bodyPivot.add(this.leftArm),this.rightArm.position.set(.29,1.36,.04);const p=new at(new pe(.11,.56,.11),i);p.position.y=-.26,this.rightArm.add(p);const f=new at(new Fe(.038,.022,.68,8),a);f.rotation.x=Math.PI/2.2,f.position.set(0,-.5,.26),this.rightArm.add(f),this.bodyPivot.add(this.rightArm),this.headGroup.position.set(0,1.58,.1);const g=new at(new pe(.32,.36,.32),i);this.headGroup.add(g);const _=new at(new Xe(.11,8,8),r);_.position.set(0,.08,-.18),this.headGroup.add(_);const m=new at(new pe(.34,.11,.34),r);m.position.set(0,.16,-.01),this.headGroup.add(m);const u=Zm(),E=new te({map:u}),b=new at(new Me(.3,.34),E);b.position.set(0,0,.164),this.headGroup.add(b),so("granny_face",()=>u).then(S=>{E.map=S,E.needsUpdate=!0}),this.bodyPivot.add(this.headGroup),this.statusRingMat=new te({color:14262587,transparent:!0,opacity:.75,side:qe}),this.statusRing=new at(new to(.45,.56,20),this.statusRingMat),this.statusRing.rotation.x=-Math.PI/2,this.statusRing.position.y=.03,this.statusRing.visible=!1,this.root.add(this.statusRing),t.add(this.root)}setStuckNeedleVisible(t){this.stuckNeedle.visible=t}update(t,e,n,i,r){if(this.root.position.set(e.x,e.y,e.z),this.root.rotation.y=n,i==="STUNNED"){this.bodyPivot.rotation.x=Math.PI/2.1,this.bodyPivot.position.set(0,.24,-.4),this.statusRing.visible=!0,this.statusRingMat.color.setHex(4699601);return}if(this.bodyPivot.position.set(0,0,0),i==="TRAPPED"){this.walkPhase+=t*16,this.bodyPivot.rotation.x=.08,this.bodyPivot.rotation.z=Math.sin(this.walkPhase)*.08,this.leftArm.rotation.x=-.8+Math.sin(this.walkPhase)*.25,this.rightArm.rotation.x=-.9-Math.sin(this.walkPhase)*.25,this.statusRing.visible=!0,this.statusRingMat.color.setHex(13187642);return}if(this.statusRing.visible=!1,this.bodyPivot.rotation.x=0,this.bodyPivot.rotation.z=0,i==="HEAT_BLOCKED"){this.walkPhase+=t*10,this.rightArm.rotation.x=-1.2+Math.sin(this.walkPhase)*.35,this.leftArm.rotation.x=-.9;return}if(i==="DORMANT"){this.leftLeg.rotation.x=0,this.rightLeg.rotation.x=0,this.leftArm.rotation.x=0,this.rightArm.rotation.x=-.2;return}this.walkPhase+=t*r*4.2;const a=Math.sin(this.walkPhase)*.55;this.leftLeg.rotation.x=a,this.rightLeg.rotation.x=-a,this.leftArm.rotation.x=-a*.65,this.rightArm.rotation.x=i==="CHASE"?-1.05+Math.sin(this.walkPhase*1.3)*.28:-.35+a*.4,this.bodyPivot.position.y=Math.abs(Math.sin(this.walkPhase))*.045}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t instanceof at&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}function y0(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new tn;let h=0;for(let c=0;c<s.length;++c){const d=s[c];let p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0;const d=[];for(let p=0;p<s.length;++p){const f=s[p].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+c);c+=s[p].attributes.position.count}l.setIndex(d)}for(const c in r){const d=wl(r[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in a){const d=a[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<d;++p){const f=[];for(let _=0;_<a[c].length;++_)f.push(a[c][_][p]);const g=wl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function wl(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){const c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const a=new t(r),o=new an(a,e,n);let l=0;for(let h=0;h<s.length;++h){const c=s[h];if(c.isInterleavedBufferAttribute){const d=l/e;for(let p=0,f=c.count;p<f;p++)for(let g=0;g<e;g++){const _=c.getComponent(p,g);o.setComponent(p+d,g,_)}}else a.set(c.array,l);l+=c.count*e}return i!==void 0&&(o.gpuType=i),o}class ai{buckets=new Map;addBox(t,e,n,i,r,a,o,l=0,h=0,c=0){const d=new pe(t,e,n);l!==0&&d.rotateX(l),h!==0&&d.rotateY(h),c!==0&&d.rotateZ(c),d.translate(i,r,a);let p=this.buckets.get(o);p||(p=[],this.buckets.set(o,p)),p.push(d)}addDoorFrame(t,e,n,i,r){const a=[[.1,2.38,.28,-.7,1.19,0],[.1,2.38,.28,.7,1.19,0],[1.5,.1,.28,0,2.38,0]],o=Math.cos(i),l=Math.sin(i);for(const[h,c,d,p,f,g]of a){const _=t+p*o+g*l,m=n-p*l+g*o;this.addBox(h,c,d,_,e+f,m,r,0,i,0)}}addBed(t,e,n,i,r,a,o,l,h){const c=[[.11,.44,.11,-.68,.22,-.92,a],[.11,.44,.11,.68,.22,-.92,a],[.11,.44,.11,-.68,.22,.92,a],[.11,.44,.11,.68,.22,.92,a],[1.5,.12,2.02,0,.46,0,a],[1.52,.72,.1,0,.78,.98,a],[1.38,.2,1.86,0,.62,-.02,o],[1.42,.12,1.25,0,.68,-.32,l],[.92,.11,.42,0,.76,.68,h]],d=Math.cos(i),p=Math.sin(i);for(const[f,g,_,m,u,E,b]of c){const S=m*r,L=t+S*d+E*p,w=n-S*p+E*d;this.addBox(f*r,g,_,L,e+u,w,b,0,i,0)}}addLocker(t,e,n,i,r,a){const o=[[.08,2.15,1.22,.36,1.075,0,r,0],[.82,.08,1.24,0,2.11,0,r,0],[.82,.08,1.24,0,.04,0,r,0],[.8,2.06,.08,0,1.075,-.57,r,0],[.8,2.06,.08,0,1.075,.57,r,0],[.06,2.06,.09,-.39,1.075,-.545,r,0],[.06,2.06,.09,-.39,1.075,.545,r,0],[.045,1.98,.48,-.39,1.075,-.32,r,0],[.045,1.98,.47,-.4274,1.075,.313,r,.16],[.04,.18,.03,-.425,1.05,-.11,a,0],[.04,.18,.03,-.484,1.05,.115,a,.16]];for(let c=0;c<3;c++)o.push([.055,.035,.28,-.4,1.78+c*.09,-.32,a,0]),o.push([.055,.035,.28,-.437,1.78+c*.09,.315,a,.16]);const l=Math.cos(i),h=Math.sin(i);for(const[c,d,p,f,g,_,m,u]of o){const E=t+f*l+_*h,b=n-f*h+_*l;this.addBox(c,d,p,E,e+g,b,m,0,i+u,0)}}addBathroomSink(t,e,n,i,r){this.addBox(.55,.82,.9,t,e+.41,n,i),this.addBox(.45,.12,.72,t+.04,e+.84,n,i),this.addBox(.1,.22,.1,t-.16,e+.96,n,r)}addBathtub(t,e,n,i,r){this.addBox(1.5,.12,2.65,t,e+.06,n,i),this.addBox(.12,.68,2.65,t-.69,e+.35,n,i),this.addBox(.12,.68,2.65,t+.69,e+.35,n,i),this.addBox(1.5,.68,.12,t,e+.35,n-1.26,i),this.addBox(1.5,.68,.12,t,e+.35,n+1.26,i),this.addBox(.12,.18,.18,t-.5,e+.74,n-1.08,r)}flushInto(t){for(const[e,n]of this.buckets.entries()){if(n.length===0)continue;const i=n.length===1?n[0]:y0(n,!1);if(i){const r=new at(i,e);t.add(r)}if(n.length>1)for(const r of n)r.dispose()}this.buckets.clear()}}function ne(s,t,e,n,i,r,a,o){const l=new at(new pe(t,e,n),o);return l.position.set(i,r,a),s.add(l),l}function v0(s){const t=new Ft,e=new Ut({map:s.rustedMetal,shininess:35}),n=new at(new mr(.24,.032,6,14),e);n.rotation.x=Math.PI/2,n.position.y=.035,t.add(n);const i=new at(new Fe(.11,.12,.03,10),e);i.position.y=.02,t.add(i);const r=new ss(.022,.07,4);for(let a=0;a<6;a++){const o=a/6*Math.PI*2,l=new at(r,e);l.position.set(Math.cos(o)*.22,.07,Math.sin(o)*.22),t.add(l)}return t}function ro(s){const t=new Ft;if(s==="key1"||s==="key2"||s==="car_key"){const i=s==="key1"?14264138:s==="key2"?10137284:13187642,r=new Ut({color:i,emissive:i,emissiveIntensity:.35,shininess:65}),a=new at(new mr(.065,.018,6,12),r);return a.rotation.x=Math.PI/2,a.position.z=-.07,t.add(a),ne(t,.025,.02,.16,0,0,.03,r),ne(t,.045,.02,.025,.025,0,.09,r),ne(t,.035,.02,.022,.02,0,.055,r),t}if(s==="needle"){const i=new Ut({color:13689578,emissive:3894914,emissiveIntensity:.45,shininess:80}),r=new at(new Fe(.022,.022,.22,8),i);r.rotation.z=Math.PI/2,t.add(r);const a=new at(new ss(.01,.09,6),i);return a.rotation.z=-Math.PI/2,a.position.x=.15,t.add(a),t}const e=new Ut({color:3964853,emissive:1456212,emissiveIntensity:.35,shininess:40});ne(t,.24,.34,.18,0,.17,0,e);const n=new at(new Fe(.045,.045,.06,8),new Ut({color:15130836,shininess:30}));return n.position.set(.04,.36,0),t.add(n),t}function Al(s,t,e){const n=o0(),i=new qm,r=new Ft;s.add(r);const a=new Ft,o=new Ft,l=new Ft,h=new Ft,c=new Ft,d=new Ft;d.visible=!1,r.add(a,o,l,h,c,d);const p=new Ut({map:n.woodFloor,shininess:14}),f=new Ut({map:n.wallpaper,shininess:6}),g=new Ut({map:n.ceiling,shininess:4}),_=new Ut({map:n.walnutWood,shininess:20}),m=new Ut({map:n.fabric,shininess:4}),u=new Ut({map:n.rustedMetal,shininess:55}),E=new Ut({map:n.bloodTile,shininess:26}),b=new Ut({map:n.prisonStone,shininess:8}),S=new Ut({map:n.kitchenTile,shininess:22}),L=new Ut({map:n.concreteFloor,shininess:6}),w=new Ut({map:n.concreteWall,shininess:5}),A=new Ut({map:n.carpet,shininess:3}),U=new Ut({color:3876900,shininess:4}),M=new Ut({color:4727338,shininess:4}),v=new Ut({color:10194555,shininess:5}),C=new Ut({color:11578532,shininess:45});r.add(new Vh(15129029,6049602,1.45));const H=[],P=new ai,F=Je,z=sn-F,V=F+z/2;P.addBox(8.64,.14,7.84,0,F-.07,6.6,p),P.addBox(24.24,.14,5.84,0,F-.07,0,p),P.addBox(14.74,.14,2.84,-4.75,F-.07,-4.1,p),P.addBox(9.24,.14,10.64,-16.5,F-.07,-.2,p),P.addBox(7.64,.14,9.04,8.3,F-.07,7.2,E),P.addBox(2.3,.14,8.64,13.05,F-.07,0,b),P.addBox(6.8,.14,8.64,21.7,F-.07,0,b),P.addBox(48,.16,24,1.5,sn+.08,.5,g),P.addBox(8.64,z,.24,0,V,10.4,f),P.addBox(.24,z,7.72,-4.2,V,6.6,f),P.addBox(.24,z,7.72,4.2,V,6.6,f),P.addBox(3.67,z,.24,-2.485,V,2.8,f),P.addBox(3.67,z,.24,2.485,V,2.8,f),P.addBox(1.32,z-2.34,.24,0,F+2.34+(z-2.34)/2,2.8,f),P.addDoorFrame(0,F,2.8,0,_),P.addBox(1.5,.14,.05,1.1,F+2.02,10.17,_,0,0,.07),P.addBox(1.5,.14,.05,1.1,F+1.55,10.17,_,0,0,-.05),P.addBed(-3.1,F,7.6,0,1,_,m,U,v),P.addLocker(3.55,F,7.2,0,_,u),P.addBox(.92,.07,1.46,-3.2,F+.78,4.3,_);for(const[j,At]of[[-.38,-.64],[.38,-.64],[-.38,.64],[.38,.64]])P.addBox(.07,.76,.07,-3.2+j,F+.38,4.3+At,_);P.addBox(.18,.04,.18,-3.35,F+.84,3.8,u),P.addBox(.04,.32,.04,-3.35,F+1,3.8,u),P.addBox(11.62,z,.24,-6.31,V,-2.8,f),P.addBox(2.62,z-2.4,.24,.8,F+2.4+(z-2.4)/2,-2.8,f),P.addBox(.11,2.42,.3,-.46,F+1.21,-2.8,_),P.addBox(.11,2.42,.3,2.06,F+1.21,-2.8,_),P.addBox(2.68,.12,.32,.8,F+2.42,-2.8,_),P.addBox(4.92,z,.24,4.55,V,-2.8,f),P.addBox(2.32,z,.24,10.96,V,-2.8,f),P.addBox(14.74,z,.24,-4.75,V,-5.4,f),P.addBox(.24,z,2.84,2.5,V,-4.1,f),P.addBox(7.92,z,.24,-8.16,V,2.8,f),P.addBox(3.55,z,.24,5.975,V,2.8,f),P.addBox(3.07,z,.24,10.585,V,2.8,f),P.addBox(1.32,z-2.34,.24,8.4,F+2.34+(z-2.34)/2,2.8,f),P.addDoorFrame(8.4,F,2.8,0,_),P.addBox(.24,z,4.47,-12,V,2.885,f),P.addBox(.24,z-2.34,1.32,-12,F+2.34+(z-2.34)/2,0,f),P.addDoorFrame(-12,F,0,Math.PI/2,_),P.addBox(.24,z,2.8,-12,V,-2.05,f),P.addBox(.24,z-2.34,1.32,-12,F+2.34+(z-2.34)/2,-4.1,f),P.addDoorFrame(-12,F,-4.1,Math.PI/2,_),P.addBox(.24,z,.77,-12,V,-5.135,f),P.addBox(.24,z,3.67,12,V,-2.485,f),P.addBox(.24,z,3.67,12,V,2.485,f),P.addBox(.24,z-2.34,1.32,12,F+2.34+(z-2.34)/2,0,b),P.addDoorFrame(12,F,0,-Math.PI/2,u),P.addBox(21.6,.015,1.7,0,F+.008,0,A),P.addBox(.24,z,10.64,-21,V,-.2,f),P.addBox(9.24,z,.24,-16.5,V,-5.4,f),P.addBox(9.24,z,.24,-16.5,V,5,f),P.addBed(-19.85,F,-1.5,-Math.PI/2,1.15,_,m,M,v),P.addLocker(-20.2,F,3.2,Math.PI,_,u),P.addBox(1.1,1.2,.07,-15.5,F+1.54,-5.24,_),P.addBox(.24,z,8.64,25,V,0,b),P.addBox(13.24,z,.24,18.5,V,-4.2,b),P.addBox(13.24,z,.24,18.5,V,4.2,b);for(let j=-3.4;j<=3.4;j+=.62)Math.abs(j)<.72||P.addBox(.05,z-.3,.05,12.4,F+(z-.3)/2,j,u);P.addBox(.14,.34,.26,11.84,F+1.38,-1.75,u),P.addBox(.85,.9,.85,23.2,F+.45,0,b),P.addBox(.24,z,8.92,4.6,V,7.2,E),P.addBox(.24,z,8.92,12,V,7.2,E),P.addBox(7.64,z,.24,8.3,V,11.6,E);for(const j of[5,7.2,9.4])P.addBathroomSink(5.15,F,j,C,u);P.addBathtub(10.75,F,5.5,C,u),P.addBathtub(10.75,F,9.3,C,u),P.flushInto(a);const $=new Ft;$.position.set(-15.5,F,-4.75),ne($,1.75,.56,.88,0,.28,-.05,_),ne($,1.82,.08,.94,0,.88,-.04,_),ne($,.45,.28,.88,-.65,.7,-.05,_),ne($,.45,.28,.88,.65,.7,-.05,_),a.add($);const W=new Ft;W.position.set(0,0,0),ne(W,.82,.26,.64,0,.7,.08,_),ne(W,.22,.04,.06,0,.7,.42,u),$.add(W);const ct=new at(new Me(1.24,1.32),new te({map:n.windowGlass}));ct.rotation.y=Math.PI,ct.position.set(1.1,F+1.78,10.24),a.add(ct);const mt=new at(new Me(.36,.44),new te({map:n.paperNote}));mt.rotation.x=-Math.PI/2,mt.rotation.z=.16,mt.position.set(-3.15,F+.822,4.3),a.add(mt);const wt=new te({color:16777215}),kt=new at(new Me(.92,1.02),wt);kt.position.set(-15.5,F+1.54,-5.19),a.add(kt);const ee=[];for(const j of[5,7.2,9.4]){const At=new te({color:16777215}),ye=new at(new Me(.82,.92),At);ye.rotation.y=Math.PI/2,ye.position.set(4.74,F+1.55,j),a.add(ye),ee.push(At)}const q=a0();H.push(q);const rt=new at(new Me(.68,.28),new te({map:q}));rt.rotation.y=-Math.PI/2,rt.position.set(11.86,F+1.72,-1.75),a.add(rt);const St=new te({color:13185072}),dt=new at(new pe(.06,.12,.12),St);dt.position.set(11.75,F+1.38,-1.75),a.add(dt);const Pt=new Ft;Pt.position.set(16.3,F-.04,0);for(let j=-3.6;j<=3.6;j+=.78)ne(Pt,4.3,.08,.64,0,0,j,_);a.add(Pt),ne(a,4.4,.1,8.1,16.3,F-2.3,0,new te({color:328965}));const Ht=new Ft;Ht.visible=!1,ne(Ht,4.4,.14,.24,16.3,F-.18,-2,u),ne(Ht,4.4,.14,.24,16.3,F-.18,2,u),a.add(Ht);const It=new Ut({color:8737341,shininess:40}),le=new Ft;le.position.set(23.2,F+.9,0);const he=new at(new Fe(.15,.21,.44,10),It);he.position.y=.22,le.add(he);const Wt=new at(new Fe(.09,.13,.14,10),It);Wt.position.y=.48,le.add(Wt),a.add(le);const R=new Ft;R.position.set(23.2,F+.91,0),R.visible=!1;for(let j=0;j<6;j++){const At=ne(R,.12,.03,.09,(j-2.5)*.09,.015,(j*7%3-1)*.12,It);At.rotation.y=j*.8}a.add(R);const Re=new at(new pe(1.24,.04,2.38),new Ut({color:6032653,shininess:75}));Re.position.set(10.75,F+.14,5.5),Re.visible=!1,a.add(Re);const Vt=t0(),Xt=e0();H.push(Vt,Xt);const Mt=new Ft;Mt.position.set(10.75,F,5.5);const ce=new te({map:Vt,transparent:!0,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:qe}),Et=new at(new Me(1.45,2.2),ce);Et.rotation.x=-Math.PI/2,Et.position.set(-1.1,.011,.08),Mt.add(Et);const T=new at(new Me(1.18,2.3),new te({map:Vt,color:12105912,transparent:!0,opacity:.88,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:qe}));T.rotation.order="YXZ",T.rotation.x=-Math.PI/2,T.rotation.y=.28,T.position.set(-1.18,.014,-.06),Mt.add(T);const x=new te({map:Xt,transparent:!0,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:qe}),O=new at(new Me(1.65,.66),x);O.rotation.y=-Math.PI/2,O.position.set(-.765,.35,.05),Mt.add(O),a.add(Mt);const Z=new Se(16769205,2.4,18,.95);Z.position.set(-5,sn-.35,-4.1),a.add(Z);const J=new Se(16767392,2.9,32,.95);J.position.set(0,sn-.35,0),a.add(J);const Y=new Se(16769202,2.6,16,.95);Y.position.set(0,sn-.35,6.8),a.add(Y);const bt=new Se(16766888,2.8,19,.95);bt.position.set(-16.5,sn-.35,0),a.add(bt);const ut=new Se(14274498,2.6,22,.95);ut.position.set(18,sn-.35,0),a.add(ut);const gt=new Se(15227482,2.5,16,.95);gt.position.set(8.2,sn-.35,7.2),a.add(gt);const Bt=new ai;Bt.addBox(.24,7.6,9.64,9.8,3.8,-7.5,f);const nt=-8.8,xt=Qe-F,Lt=Math.atan2(xt,-nt),Dt=Math.hypot(nt,xt);Bt.addBox(.14,.1,Dt,7,2.95,-7.2,_,Lt,0,0),Bt.addBox(.16,.24,Dt,7,1.88,-7.2,_,Lt,0,0);const yt=20;for(let j=0;j<yt;j++){const At=(j+.5)/yt,ye=-2.8+At*nt,ln=F+At*xt;Bt.addBox(2.6,.22,8.8/yt+.06,8.4,ln-.11,ye,_),j%2===0&&Bt.addBox(.08,.96,.08,7,ln+.48,ye,_)}Bt.addBox(3.04,.16,9.64,8.4,sn+.08,-7.5,g),Bt.flushInto(h);const tt=new ai,st=Qe,Ct=Ve-st,I=st+Ct/2;tt.addBox(22.24,.14,18.24,0,st-.07,-6.2,p),tt.addBox(10.74,.14,14.24,-16.25,st-.07,-6.5,S),tt.addBox(18.24,.14,9.64,-2,st-.07,7.5,p),tt.addBox(18.24,.16,5.72,-2,Ve+.08,.06,g),tt.addBox(13.72,.16,2.92,-4.26,Ve+.08,-4.14,g),tt.addBox(4.32,.16,3.12,9.04,Ve+.08,-13.76,g),tt.addBox(10.74,.16,14.24,-16.25,Ve+.08,-6.5,g),tt.addBox(18.24,.16,9.64,-2,Ve+.08,7.5,g),tt.addBox(18.24,.16,9.84,-2,sn+.08,-10.4,g),tt.addBox(4.64,.16,2.92,4.8,sn+.08,-4.14,g),tt.addBox(18.24,7.6,.24,-2,3.8,-15.2,f),tt.addBox(4.12,Ct,.24,9.06,I,-15.2,f),tt.addBox(2.92,4,.24,8.46,5.68,-12.2,f),tt.addBox(.24,4,3.12,7,5.68,-13.76,f),tt.addBox(.24,4,9.84,-11,5.68,-10.4,f),tt.addBox(13.72,4,.16,-4.26,5.68,-5.54,f),tt.addBox(.16,4,2.94,2.54,5.68,-4.15,f),tt.addBox(4.64,4,.16,4.8,5.68,-2.74,f),tt.addBox(.24,4,5.72,7,2,.06,f);const ot=11,X=8.8/ot;for(let j=0;j<ot;j++){const At=-11.6+(j+.5)*X,ye=Math.max(.26,j/ot*3.74);tt.addBox(.22,ye,X+.02,7,ye/2,At,f)}tt.addBox(.26,.34,9.65,7,1.76,-7.2,_,-.4266,0,0),tt.addBox(.24,Ct,.32,11,I,-15.16,f),tt.addBox(1.5,Ct,.24,10.4,I,-12.2,f);const K=new at(new Fe(.025,.025,2.2,8),u);K.position.set(-1,6.58,-9.2),o.add(K);const pt=new at(new ss(.46,.36,12,1,!0),new Ut({color:13212760,side:qe,shininess:24}));pt.position.set(-1,5.5,-9.2),o.add(pt);const ft=new at(new Xe(.14,10,10),new te({color:16773577}));ft.position.set(-1,5.38,-9.2),o.add(ft);const Nt=new Se(16770237,3.1,26,.88);Nt.position.set(-1,5.4,-9.2),o.add(Nt),tt.addBox(.24,Ct,6.2,-11,I,-12.2,f),tt.addBox(.24,Ct-2.34,1.32,-11,st+2.34+(Ct-2.34)/2,-8.5,f),tt.addDoorFrame(-11,st,-8.5,Math.PI/2,_),tt.addBox(.24,Ct,5.2,-11,I,-5.25,f),tt.addBox(.24,Ct-2.34,1.32,-11,st+2.34+(Ct-2.34)/2,-2,f),tt.addDoorFrame(-11,st,-2,Math.PI/2,_),tt.addBox(.24,Ct,4.3,-11,I,.8,f),tt.addBox(4.9,Ct,.24,-8.68,I,2.8,f),tt.addBox(1.32,Ct-2.34,.24,-5.6,st+2.34+(Ct-2.34)/2,2.8,f),tt.addDoorFrame(-5.6,st,2.8,0,_),tt.addBox(7.52,Ct,.24,-1.2,I,2.8,f),tt.addBox(1.32,Ct-2.34,.24,3.2,st+2.34+(Ct-2.34)/2,2.8,f),tt.addDoorFrame(3.2,st,2.8,0,_),tt.addBox(3.28,Ct,.24,5.48,I,2.8,f),tt.addBox(7.6,.02,6.4,-2,st+.01,-6.2,A),tt.addBox(2.7,.42,1.05,-2,st+.21,-3.4,m),tt.addBox(2.7,.58,.24,-2,st+.65,-2.95,m),tt.addBox(.26,.48,1.05,-3.22,st+.5,-3.4,m),tt.addBox(.26,.48,1.05,-.78,st+.5,-3.4,m),tt.addBox(1.45,.64,.78,-2,st+.32,-9.8,_),tt.addBox(1.06,.8,.72,-2,st+1.04,-9.8,b),tt.addBox(.02,.45,.02,-2.14,st+1.62,-9.8,u,0,0,.4),tt.addBox(.02,.45,.02,-1.86,st+1.62,-9.8,u,0,0,-.4),tt.addBox(.24,Ct,14.24,-21.5,I,-6.5,f),tt.addBox(10.74,Ct,.24,-16.25,I,-13.5,f),tt.addBox(10.74,Ct,.24,-16.25,I,.5,f),tt.addBox(1.1,.9,10.2,-20.7,st+.45,-6.6,_),tt.addBox(1,.96,1.5,-20.7,st+.48,-9.8,b),tt.addBox(2.3,.08,1.8,-15.8,st+.78,-6.5,_);for(const[j,At]of[[-.95,-.72],[.95,-.72],[-.95,.72],[.95,.72]])tt.addBox(.08,.76,.08,-15.8+j,st+.38,-6.5+At,_);tt.addBox(.06,.03,.14,-15.3,st+.84,-6,_),tt.addBox(.04,.02,.24,-15.3,st+.84,-6.2,u),tt.addBox(.24,Ct,9.64,-11,I,7.5,f),tt.addBox(.24,Ct,9.64,-.5,I,7.5,f),tt.addBox(18.24,Ct,.24,-2,I,12.2,f),tt.addBox(.24,Ct,9.64,7,I,7.5,f),tt.addBox(.08,1.1,.9,-10.82,st+1.85,7.2,_),tt.addBox(.08,.24,.14,6.86,st+1.35,7.2,C),tt.addBox(.05,.08,.05,6.81,st+1.35,7.2,u),tt.flushInto(o);const se=new Ft;se.position.set(-20.5,st,-3.6),ne(se,.76,.12,1.25,0,.94,0,u),ne(se,.06,.26,.06,-.35,1.08,0,u),ne(se,.18,.05,.05,-.26,1.2,0,u),o.add(se);const xe=new te({color:16777215}),jt=new at(new Me(.95,.95),xe);jt.rotation.y=Math.PI,jt.position.set(3.2,st+1.55,12.04),o.add(jt);const We=Sl(["밤마다 차가운 방","69° 의 불꽃이 막는다"]),en=Sl(["가장 아끼는 씽크대에","열쇠 1이 떨어지면..."]);H.push(We,en);const _i=new at(new Me(.75,.56),new te({map:We}));_i.rotation.y=Math.PI/2,_i.position.set(-10.85,st+1.58,-11.5),o.add(_i);const xi=new at(new Me(.75,.56),new te({map:en}));xi.rotation.y=Math.PI/2,xi.position.set(-21.35,st+1.65,-3.6),o.add(xi);const pn=new at(new Me(.82,.6),new te({map:i.texture}));pn.position.set(-2,st+1.06,-9.42),o.add(pn),ne(o,.1,.35,.95,-20.1,st+.45,-9.8,new te({color:10566424}));const yi=new at(new Fe(.2,.16,.025,12),C);yi.position.set(-16.1,st+.84,-6.5),o.add(yi);const as=new ai,os=new Ut({color:6041122,shininess:6});as.addBed(-7.8,st,8.6,0,1.15,_,m,os,v),as.flushInto(o);const Nn=new te({map:n.portraitFallback}),vi=new at(new Me(.72,.94),Nn);vi.rotation.y=Math.PI/2,vi.position.set(-10.77,st+1.85,7.2),o.add(vi),so("granny_face",()=>n.portraitFallback).then(j=>{Nn.map=j,Nn.needsUpdate=!0});const jn=new te({color:2236445}),ls=new at(new Xe(.11,8,8),jn);ls.position.set(3.2,Ve-.15,7.4),o.add(ls);const mn=new Ft;mn.position.set(3.2,Ve-.35,7.4);const cs=new Ut({color:1117710,shininess:18}),_r=new te({color:15083817}),As=new at(new Xe(.32,10,10),cs);As.position.set(0,.05,-.25),mn.add(As);const Rs=new at(new Xe(.2,8,8),cs);Rs.position.set(0,0,.18),mn.add(Rs);for(const j of[-.07,.07]){const At=new at(new Xe(.035,6,6),_r);At.position.set(j,.03,.35),mn.add(At)}for(const j of[-1,1])for(let At=0;At<4;At++){const ye=ne(mn,.58,.045,.045,j*.38,-.05,-.2+At*.14,cs);ye.rotation.z=j*-.45,ye.rotation.y=j*(At-1.5)*.28}o.add(mn);const Ps=new Se(16766880,3.4,28,.95);Ps.position.set(-2,Ve-.4,-6.5),o.add(Ps);const Cs=new Se(16769205,2.8,20,.95);Cs.position.set(6.5,Ve-.35,-13.2),o.add(Cs);const y=new Se(16768168,3.2,22,.95);y.position.set(-16,Ve-.35,-6.5),o.add(y);const D=new Se(16748098,1.6,15,1);D.position.set(-5.8,Ve-.45,7.5),o.add(D);const k=new Se(16773580,0,14,1.05);k.position.set(3.2,Ve-.35,7.4),o.add(k);const G=new ai;G.addBox(11.6,7.6,.24,16.8,-.2,-15,w),G.addBox(9.2,7.6,.24,15.6,-.2,-12.2,w),G.addBox(11.6,.16,3.04,16.8,Ve+.08,-13.6,w);const N=Math.atan2(Te-st,9.2),et=Math.hypot(9.2,Te-st);G.addBox(et,.09,.09,15.6,-1.05,-12.35,u,0,0,N);const lt=20;for(let j=0;j<lt;j++){const At=(j+.5)/lt,ye=11+At*9.2,ln=st+At*(Te-st);G.addBox(9.2/lt+.06,.22,2.56,ye,ln-.11,-13.6,w)}G.flushInto(c);const Q=new ai,it=Te,_t=_n-it,Tt=it+_t/2;Q.addBox(33.74,.14,17.84,5.75,it-.07,-3.4,L),Q.addBox(2.5,.14,3,21.35,it-.07,-13.6,L),Q.addBox(13.74,.14,13.44,-2.75,it-.07,12,L),Q.addBox(13.24,.14,12.44,12.7,it-.07,11.5,L),Q.addBox(33.74,.16,17.84,5.75,_n+.08,-3.4,w),Q.addBox(2.5,.16,3,21.35,_n+.08,-13.6,w),Q.addBox(13.74,.16,13.44,-2.75,_n+.08,12,w),Q.addBox(13.24,.16,12.44,12.7,_n+.08,11.5,w),Q.addBox(.24,_t,4.74,-11,Tt,-10,w),Q.addBox(.24,_t,8.74,-11,Tt,1.2,w),Q.addBox(.24,_t-2.9,4.6,-11,it+2.9+(_t-2.9)/2,-5.4,w),Q.addBox(.24,_t,20.64,22.5,Tt,-4.9,w),Q.addBox(22.24,_t,.24,0,Tt,-12.2,w),Q.addBox(7.67,_t,.24,-7.285,Tt,5.4,w),Q.addBox(14.32,_t,.24,5,Tt,5.4,w),Q.addBox(9.17,_t,.24,18.035,Tt,5.4,w),Q.addBox(1.32,_t-2.34,.24,-2.8,it+2.34+(_t-2.34)/2,5.4,w),Q.addBox(1.32,_t-2.34,.24,12.8,it+2.34+(_t-2.34)/2,5.4,w),Q.addDoorFrame(-2.8,it,5.4,0,_),Q.addDoorFrame(12.8,it,5.4,0,_),Q.addBox(1.3,_t,1.3,5.5,Tt,-3.6,w),Q.addBox(1.3,_t,1.3,14.2,Tt,-3.6,w),Q.addBox(.9,.65,.22,7.5,it+1.38,-12.04,u),Q.addBox(.24,_t,13.44,-9.5,Tt,12,w),Q.addBox(.24,_t,13.44,4,Tt,12,w),Q.addBox(13.74,_t,.24,-2.75,Tt,18.6,w),Q.addBox(.24,_t,12.44,6.2,Tt,11.5,w),Q.addBox(.24,_t,12.44,19.2,Tt,11.5,w),Q.addBox(13.24,_t,.24,12.7,Tt,17.6,w),Q.addBox(2.2,.45,1.05,9.4,it+.23,11.6,_),Q.addBox(2.05,.12,.95,9.4,it+.5,11.6,m),Q.addBox(1.4,.78,1.3,16.8,it+.39,15.2,_),Q.flushInto(l);const vt=new Ft;vt.position.set(-4,it,-5.4);const Yt=new Ut({color:4937805,shininess:48}),Jt=new Ut({color:2239539,shininess:80}),ge=new Ut({color:1381653,shininess:5});ne(vt,4.9,.72,2.08,0,.58,0,Yt),ne(vt,2.35,.62,1.88,.15,1.24,0,Yt),ne(vt,2.42,.44,1.72,.15,1.24,0,Jt);for(const[j,At]of[[-1.55,-.96],[-1.55,.96],[1.55,-.96],[1.55,.96]])ne(vt,.68,.68,.24,j,.34,At,ge);const de=new te({color:6051912});ne(vt,.06,.18,.28,-2.47,.64,-.7,de),ne(vt,.06,.18,.28,-2.47,.64,.7,de);const Kt=new te({color:12067362});ne(vt,.06,.16,.3,2.47,.64,-.72,Kt),ne(vt,.06,.16,.3,2.47,.64,.72,Kt);const Rt=new Se(14234150,2.4,11.5,1.35);Rt.position.set(2.8,.85,0),vt.add(Rt);const _e=new Ft;_e.position.set(1.32,.94,0),ne(_e,1.15,.08,1.98,.58,.04,0,Yt),vt.add(_e),l.add(vt);const qt=new ai,Ke=new Ut({color:1776930,shininess:10}),Fn=new Ut({color:1383956,shininess:3}),Oe=new te({color:10521429});qt.addBox(36,.14,6.8,-29,it-.07,-5.4,Ke),qt.addBox(36,.12,18,-29,it-.09,-5.4,Fn);for(let j=-13.5;j>=-44;j-=3.2)qt.addBox(1.5,.02,.18,j,it+.01,-5.4,Oe),qt.addBox(.14,1.2,.14,j,it+.6,-9,_),qt.addBox(.14,1.2,.14,j,it+.6,-1.8,_);qt.flushInto(d);const Bn=new Se(10533088,2.4,48,.9);Bn.position.set(-22,it+6.5,-5.4),d.add(Bn);const ue=ne(l,.1,2.9,4.6,-10.82,it+1.45,-5.4,new Ut({map:n.garageShutter,shininess:30})),ke=new te({color:12068904}),ze=new te({color:12068904}),Pe=new at(new Xe(.045,8,8),ke);Pe.position.set(7.3,it+1.5,-11.92),l.add(Pe);const Le=new at(new Xe(.045,8,8),ze);Le.position.set(7.7,it+1.5,-11.92),l.add(Le);const gn=new Ft;gn.position.set(-2.8,it,16.8);const on=new Ut({color:7227950,shininess:4}),ao=new at(new Xe(.38,10,10),on);ao.position.y=.42,gn.add(ao);const oo=new at(new Xe(.27,10,10),on);oo.position.y=.92,gn.add(oo);for(const j of[-.2,.2]){const At=new at(new Xe(.1,6,6),on);At.position.set(j,1.15,0),gn.add(At)}l.add(gn);const lo=new Se(13686982,3,28,.95);lo.position.set(3.5,_n-.35,-4.5),l.add(lo);const co=new Se(13686982,2.6,22,.95);co.position.set(17.5,_n-.35,-4.5),l.add(co);const ho=new Se(14732200,3,22,.95);ho.position.set(-2.8,_n-.35,12),l.add(ho);const uo=new Se(15060638,3,22,.95);uo.position.set(12.6,_n-.35,11.5),l.add(uo);const fo=new Map;for(const j of t){const At=new Ft;At.position.set(j.hingePos.x,j.hingePos.y,j.hingePos.z);const ye=j.id==="prison_door"?u:_,ln=new at(j.axis==="x"?new pe(j.width,j.height,.07):new pe(.07,j.height,j.width),ye);j.axis==="x"?ln.position.set(j.width/2,j.height/2,0):ln.position.set(0,j.height/2,j.width/2),At.add(ln);const Tn=new at(new Xe(.05,6,6),u);if(j.axis==="x"){Tn.position.set(j.width-.15,1.05,.055),At.add(Tn);const On=Tn.clone();On.position.z=-.055,At.add(On)}else{Tn.position.set(.055,1.05,j.width-.15),At.add(Tn);const On=Tn.clone();On.position.x=-.055,At.add(On)}(j.hingePos.y>=2.2?a:j.hingePos.y>=-2?o:l).add(At),fo.set(j.id,{def:j,pivot:At,currentAngle:0,targetAngle:0})}const po=new Map;for(const j of e){const At=ro(j.id);At.position.set(j.x,j.y,j.z),At.visible=j.visible&&!j.pickedUp,r.add(At),po.set(j.id,At)}const mo=new Ft;r.add(mo);const fc=(j,At,ye)=>{const ln=ye===0?9.3:5.5;if(Mt.position.set(10.75,F,ln),Re.position.set(10.75,F+.14,ln),typeof document>"u")return;for(;H.length>2;)H.pop()?.dispose();const Tn=n0(j[0]);wt.map=Tn,wt.needsUpdate=!0,H.push(Tn),ee.forEach((On,mc)=>{const xo=mc===At?s0(j[1]):i0();On.map=xo,On.needsUpdate=!0,H.push(xo)});const xr=r0(j[2]);xe.map=xr,xe.needsUpdate=!0,H.push(xr)};let go="NONE";const pc=j=>{go=j,j==="ENDING_1"?(a.visible=!1,o.visible=!1,l.visible=!0,h.visible=!1,c.visible=!1,d.visible=!0):(j==="ENDING_2"&&(a.visible=!1,o.visible=!0,l.visible=!1,h.visible=!1,c.visible=!1),d.visible=!1)},_o=(j,At,ye)=>{go==="NONE"&&(a.visible=At>=1.4,o.visible=At>=-2.6&&At<=3.92||At>3.92&&j>3&&ye<1.5,l.visible=At<=.35,h.visible=At>=-.8,c.visible=At<=1.2,d.visible=!1)};return _o(0,Je,7.2),{textures:n,tvStatic:i,doorVisuals:fo,itemMeshes:po,trapsGroup:mo,hallLampLight:J,bathLight:gt,emptyRoomLight:k,emptyBulbMat:jn,blanketHeatLight:D,blanketMat:os,dresserDrawer:W,prisonButtonLedMat:St,prisonSupportBeams:Ht,prisonPlanks:Pt,vaseIntact:le,vaseShards:R,bathWater:Re,tubBloodMarks:Mt,spiderRig:mn,teddyGroup:gn,lockboxLed1Mat:ke,lockboxLed2Mat:ze,carGroup:vt,drivewayGroup:d,kitchenSinkGroup:se,carTrunkPivot:_e,carHeadlightMat:de,garageShutter:ue,applyRunClues:fc,updateVisibilityForPlayer:_o,setCutsceneFloorMode:pc,dispose:()=>{r.removeFromParent(),r.traverse(j=>{j instanceof at&&(j.geometry.dispose(),Array.isArray(j.material)?j.material.forEach(At=>At.dispose()):j.material.dispose())}),Object.values(n).forEach(j=>j.dispose()),H.forEach(j=>j.dispose()),i.texture.dispose()}}}class S0{root=new Ft;models=new Map;currentItem=null;constructor(t){this.root.position.set(.28,-.17,-.46);const e=new Ut({color:3879210,shininess:6}),n=new at(new pe(.08,.08,.24),e);n.position.set(.05,-.07,.14),n.rotation.set(.2,-.15,0),this.root.add(n);const i=["key1","key2","car_key","needle","water_jug"];for(const r of i){const a=ro(r);r==="water_jug"?(a.scale.setScalar(.5),a.position.set(0,-.09,-.02),a.rotation.y=-.35):r==="needle"?(a.scale.setScalar(.78),a.rotation.set(.15,Math.PI/2,.15),a.position.set(0,.01,-.02)):(a.scale.setScalar(.62),a.rotation.set(.35,-.45,.2),a.position.set(-.01,.01,-.02)),a.visible=!1,this.root.add(a),this.models.set(r,a)}this.root.visible=!1,t.add(this.root)}setHeldItem(t){this.currentItem=t,this.root.visible=t!==null;for(const[e,n]of this.models.entries())n.visible=e===t}update(t,e,n){if(!this.currentItem)return;const i=e?Math.sin(t*2)*.012:0,r=e?Math.cos(t)*.01:0,a=Math.max(0,Math.min(1,n));this.root.position.set(.28+r+a*.04,-.17+i+a*.06,-.46+a*.09),this.root.rotation.set(a*.35,0,-a*.15)}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t instanceof at&&(t.geometry.dispose(),Array.isArray(t.material)||t.material.dispose())})}}class M0{root=new Ft;blades=[];elapsed=0;hitCooldownSec=0;whooshCooldownSec=0;constructor(t){const e=new Ut({color:14410730,emissive:2822674,emissiveIntensity:.25,shininess:95}),n=new Ut({color:4532248,shininess:18}),i=[[8.4,2.05,0],[11.4,2.35,2.1],[14.4,2.2,4.2]];for(const[r,a,o]of i){const l=new Ft,h=new at(new pe(.18,.05,.05),n);h.position.x=-.18,l.add(h);const c=new at(new pe(.42,.08,.02),e);c.position.x=.12,l.add(c);const d=new at(new ss(.045,.14,4),e);d.rotation.z=-Math.PI/2,d.position.x=.39,l.add(d);const p=Te+1.15;l.position.set(-2.75,p,r),this.root.add(l),this.blades.push({z:r,y:p,speed:a,phase:o,x:-2.75,dir:1,mesh:l})}t.add(this.root)}reset(){this.elapsed=0,this.hitCooldownSec=0,this.whooshCooldownSec=0}setVisible(t){this.root.visible=t}update(t,e,n){this.elapsed+=t,this.hitCooldownSec>0&&(this.hitCooldownSec=Math.max(0,this.hitCooldownSec-t)),this.whooshCooldownSec>0&&(this.whooshCooldownSec=Math.max(0,this.whooshCooldownSec-t));let i=!1,r=!1;const a=e.y<-2&&e.x>=-9.5&&e.x<=4&&e.z>=5.5&&e.z<=18.5;for(const o of this.blades){const l=this.elapsed*o.speed+o.phase;if(o.x=-2.75+Math.sin(l)*5.6,o.dir=Math.cos(l)>=0?1:-1,o.mesh.position.x=o.x,o.mesh.rotation.y=o.dir===1?0:Math.PI,o.mesh.rotation.x+=t*4,!a)continue;const h=Math.abs(e.z-o.z),c=Math.abs(e.x-o.x);h<1.15&&c<1.4&&this.whooshCooldownSec<=0&&(r=!0,this.whooshCooldownSec=.75),n&&this.hitCooldownSec<=0&&h<.56&&c<.52&&(this.hitCooldownSec=1.15,i=!0)}return{hitPlayer:i,whooshed:r}}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t instanceof at&&(t.geometry.dispose(),Array.isArray(t.material)||t.material.dispose())})}}class T0{scene;mesh=null;pos={x:0,y:0,z:0};dir={x:0,y:0,z:-1};traveled=0;active=!1;speed=20;maxDist=26;constructor(t){this.scene=t}isActive(){return this.active}fire(t,e){this.clear();const n=Math.hypot(e.x,e.y,e.z)||1;this.dir={x:e.x/n,y:e.y/n,z:e.z/n},this.pos={x:t.x+this.dir.x*.45,y:t.y+this.dir.y*.45,z:t.z+this.dir.z*.45},this.traveled=0,this.active=!0;const i=new Ft,r=new te({color:11462389}),a=new at(new Fe(.016,.016,.28,6),r);a.rotation.x=Math.PI/2,i.add(a),i.position.set(this.pos.x,this.pos.y,this.pos.z),i.lookAt(this.pos.x+this.dir.x,this.pos.y+this.dir.y,this.pos.z+this.dir.z),this.scene.add(i),this.mesh=i}snapDropFloorPos(t,e){const n=t.y>=2.2?4:t.y>=-2?0:-4,i=gi(t.x,t.z,.26,n,e);return{x:i.x,y:n+.14,z:i.z}}update(t,e,n,i){if(!this.active)return{outcome:"IDLE",impactPos:{...this.pos}};const r=this.speed*t,a={x:this.pos.x+this.dir.x*r,y:this.pos.y+this.dir.y*r,z:this.pos.z+this.dir.z*r};if(i)for(const o of[.33,.66,1]){const l=this.pos.x+(a.x-this.pos.x)*o,h=this.pos.y+(a.y-this.pos.y)*o,c=this.pos.z+(a.z-this.pos.z)*o;if(Math.hypot(l-n.x,c-n.z)<.62&&h>=n.y+.05&&h<=n.y+1.85)return this.clear(),{outcome:"HIT_GRANNY",impactPos:{x:l,y:h,z:c}}}if(!Zi(this.pos,a,e)){const o=this.snapDropFloorPos(this.pos,e);return this.clear(),{outcome:"MISSED",impactPos:o}}if(this.pos=a,this.traveled+=r,this.mesh&&this.mesh.position.set(this.pos.x,this.pos.y,this.pos.z),this.traveled>=this.maxDist){const o=this.snapDropFloorPos(this.pos,e);return this.clear(),{outcome:"MISSED",impactPos:o}}return{outcome:"FLYING",impactPos:{...this.pos}}}clear(){this.active=!1,this.mesh&&(this.mesh.removeFromParent(),this.mesh.traverse(t=>{t instanceof at&&(t.geometry.dispose(),Array.isArray(t.material)||t.material.dispose())}),this.mesh=null)}}const b0=.34,E0=1.62,w0=2.45,A0=4.35,Qr=100,R0=3,Hi=2;class P0{pos;yaw=0;pitch=0;hp=R0;stamina=Qr;exhausted=!1;sprinting=!1;noiseLevel="quiet";heldItem=null;trapsRemaining=Hi;placedTraps=[];hidingSpot=null;hideBaseYaw=0;hasExitedStartRoom=!1;headBobPhase=0;stepAccumulator=0;constructor(t){this.pos={...t}}resetPosition(t){this.pos={...t},this.yaw=0,this.pitch=0,this.hidingSpot=null,this.hideBaseYaw=0,this.headBobPhase=0,this.stepAccumulator=0}applyLookDelta(t,e){if(this.hidingSpot){let n=this.yaw+t-this.hideBaseYaw;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;const i=Math.max(-.56,Math.min(.56,n));this.yaw=this.hideBaseYaw+i,this.pitch=Math.max(-.36,Math.min(.32,this.pitch+e));return}this.yaw+=t,this.pitch=Math.max(-1.25,Math.min(1.25,this.pitch+e))}enterHiding(t){this.hidingSpot=t,this.sprinting=!1,this.noiseLevel="quiet";const e=t.hideLookTarget.x-t.hideCameraPos.x,n=t.hideLookTarget.z-t.hideCameraPos.z;this.hideBaseYaw=Math.atan2(-e,-n),this.yaw=this.hideBaseYaw,this.pitch=0}exitHiding(){if(!this.hidingSpot)return;const t=this.hidingSpot;this.pos={...t.exitPos},this.hidingSpot=null,this.pitch=0}placeTrap(t){if(this.hidingSpot||this.trapsRemaining<=0)return null;const e=-Math.sin(this.yaw),n=-Math.cos(this.yaw),i=this.pos.x+e*.95,r=this.pos.z+n*.95,a=gi(i,r,.26,this.pos.y,t);this.trapsRemaining-=1;const o={id:`trap_${Hi-this.trapsRemaining}`,x:a.x,y:this.pos.y,z:a.z,triggered:!1};return this.placedTraps.push(o),o}update(t,e,n,i){if(this.hidingSpot)return this.stamina=Math.min(Qr,this.stamina+20*t),this.stamina>=20&&(this.exhausted=!1),this.sprinting=!1,this.noiseLevel="quiet",{stepped:!1,fastStep:!1,creakedStairs:!1,justExitedStartRoom:!1};const r=Math.hypot(e.forward,e.strafe),a=r>.05,o=a?e.forward/Math.max(1,r):0,l=a?e.strafe/Math.max(1,r):0;if(e.wantFast&&a&&!this.exhausted&&this.stamina>0)this.sprinting=!0,this.stamina=Math.max(0,this.stamina-26*t),this.stamina<=.5&&(this.stamina=0,this.exhausted=!0,this.sprinting=!1);else{this.sprinting=!1;const A=a?15:24;this.stamina=Math.min(Qr,this.stamina+A*t),this.exhausted&&this.stamina>=22&&(this.exhausted=!1)}if(!a)return this.noiseLevel="quiet",this.headBobPhase=0,{stepped:!1,fastStep:!1,creakedStairs:!1,justExitedStartRoom:!1};const h=this.sprinting?A0:w0;this.noiseLevel=this.sprinting?"loud":"quiet";const c=-Math.sin(this.yaw),d=-Math.cos(this.yaw),p=Math.cos(this.yaw),f=-Math.sin(this.yaw),g=(c*o+p*l)*h*t,_=(d*o+f*l)*h*t,m=gi(this.pos.x+g,this.pos.z+_,b0,this.pos.y,n),u=Math.hypot(m.x-this.pos.x,m.z-this.pos.z);this.pos.x=m.x,this.pos.z=m.z;const E=hc(this.pos.x,this.pos.z,this.pos.y,i);this.pos.y=E.y;let b=!1,S=!1,L=!1;if(u>.001){this.headBobPhase+=u*(this.sprinting?3.5:2.8),this.stepAccumulator+=u;const A=this.sprinting?1.15:1.05;this.stepAccumulator>=A&&(this.stepAccumulator-=A,b=!0,S=this.sprinting,L=E.creaky)}let w=!1;return!this.hasExitedStartRoom&&this.pos.z<2.4&&this.pos.y>=3.5&&(this.hasExitedStartRoom=!0,w=!0),{stepped:b,fastStep:S,creakedStairs:L,justExitedStartRoom:w}}getCameraPose(){if(this.hidingSpot)return{pos:{...this.hidingSpot.hideCameraPos},yaw:this.yaw,pitch:this.pitch};const t=Math.sin(this.headBobPhase)*.032;return{pos:{x:this.pos.x,y:this.pos.y+E0+t,z:this.pos.z},yaw:this.yaw,pitch:this.pitch}}}const Wi={x:9.4,z:11.6},zi={x:12.8,z:5.4},Gi={x:12.8,y:Te,z:3.4};class C0{root=new Ft;state="SLEEPING";bodyPivot=new Ft;bambooPivot=new Ft;zzzSprite;stateTimer=0;snoreTimer=1.2;elapsed=0;constructor(t){const e=new Ut({color:3886398,shininess:8}),n=new Ut({color:2763566,shininess:5}),i=new Ut({color:13742997,shininess:10}),r=new Ut({color:12034138,shininess:22}),a=new Ut({color:7232555,shininess:14});this.root.position.set(Wi.x,Te,Wi.z),this.root.add(this.bodyPivot);const o=new at(new pe(.42,.72,.22),n);o.position.set(0,.36,0),this.bodyPivot.add(o);const l=new at(new pe(.48,.62,.26),e);l.position.set(0,1.02,0),this.bodyPivot.add(l);const h=new at(new pe(.32,.34,.32),i);h.position.set(0,1.52,0),this.bodyPivot.add(h);const c=typeof document<"u",d=c?$m():null,p=new te(d?{map:d}:{color:13742997}),f=new at(new Me(.3,.32),p);f.position.set(0,1.52,.164),this.bodyPivot.add(f),c&&d&&so("teacher_park",()=>d).then(E=>{p.map=E,p.needsUpdate=!0}),this.bambooPivot.position.set(.3,1.24,.04);const g=new at(new pe(.11,.45,.11),e);g.position.y=-.2,this.bambooPivot.add(g);const _=new at(new Fe(.025,.03,1.15,8),r);_.rotation.x=Math.PI/2.3,_.position.set(0,-.42,.46),this.bambooPivot.add(_);for(const E of[.22,.48,.74]){const b=new at(new Fe(.033,.033,.03,8),a);b.rotation.x=Math.PI/2.3,b.position.set(0,-.42+(.46-E)*.2,E),this.bambooPivot.add(b)}this.bodyPivot.add(this.bambooPivot);const m=c?jm():null,u=new Ql(m?{map:m,transparent:!0}:{transparent:!0});this.zzzSprite=new Wo(u),this.zzzSprite.scale.set(.75,.38,1),this.zzzSprite.position.set(-.65,1.18,.05),this.root.add(this.zzzSprite),this.applyPose(),t.add(this.root)}reset(){this.state="SLEEPING",this.stateTimer=0,this.snoreTimer=1.2,this.applyPose()}setVisible(t){this.root.visible=t}isPlayerInsideStorage(t){return t.y<-2&&t.x>=6.3&&t.x<=19.1&&t.z>=5.5&&t.z<=17.5}applyPose(){if(this.state==="SLEEPING"){this.bodyPivot.rotation.set(-Math.PI/2,0,Math.PI/2),this.bodyPivot.position.set(.82,.72,0),this.bambooPivot.position.set(.3,1.24,.38),this.bambooPivot.rotation.set(Math.PI-Math.PI/2.3,0,0),this.zzzSprite.visible=!0;return}this.bodyPivot.rotation.set(0,2.35,0),this.bodyPivot.position.set(.4,0,.9),this.bambooPivot.position.set(.3,1.24,.04),this.bambooPivot.rotation.set(0,0,0),this.zzzSprite.visible=!1}update(t,e){this.elapsed+=t;const n={justWoke:!1,ejectPlayer:!1,snored:!1},i=this.isPlayerInsideStorage(e.playerPos);if(this.state==="SLEEPING"){if(this.zzzSprite.position.y=1.18+Math.sin(this.elapsed*2.2)*.1,this.snoreTimer-=t,this.snoreTimer<=0&&(this.snoreTimer=2.6,n.snored=!0),i){const r=Math.hypot(e.playerPos.x-Wi.x,e.playerPos.z-Wi.z);if(e.playerSprinting||e.madeLoudNoiseInStorage||r<1.45)return this.state="SWINGING",this.stateTimer=.95,this.applyPose(),n.justWoke=!0,n.ejectPlayer=!0,n}return n}if(this.state==="SWINGING"){this.stateTimer-=t;const r=1-Math.max(0,this.stateTimer/.95);return this.bambooPivot.rotation.x=-1.6+Math.sin(r*Math.PI*2)*1.45,this.stateTimer<=0&&(this.state="COOLDOWN",this.stateTimer=8,this.bambooPivot.rotation.x=-.35),n}return this.stateTimer-=t,this.stateTimer<=0&&!i&&(this.state="SLEEPING",this.snoreTimer=1.2,this.applyPose()),n}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t instanceof at?(t.geometry.dispose(),Array.isArray(t.material)||t.material.dispose()):t instanceof Wo&&(t.material.map?.dispose(),t.material.dispose())})}}class I0{scene;active=!1;itemId="key1";pos={x:0,y:0,z:0};vel={x:0,y:0,z:0};mesh=null;age=0;constructor(t){this.scene=t}isActive(){return this.active}launch(t,e,n,i){this.clear();const r=Math.max(.15,Math.min(1,i)),a=Math.hypot(n.x,n.y,n.z)||1,o=n.x/a,l=n.y/a,h=n.z/a,c=5.2+r*7.8;this.itemId=t,this.pos={x:e.x+o*.4,y:e.y-.1+l*.35,z:e.z+h*.4},this.vel={x:o*c,y:l*c+2.4+r*1.4,z:h*c},this.age=0,this.active=!0;const d=ro(t);d.position.set(this.pos.x,this.pos.y,this.pos.z),this.scene.add(d),this.mesh=d}update(t,e,n){if(!this.active)return null;this.age+=t,this.vel.y-=15.5*t;const i=this.pos.x+this.vel.x*t,r=this.pos.y+this.vel.y*t,a=this.pos.z+this.vel.z*t,o=r>=2.2?4:r>=-2?0:-4,l=gi(i,a,.22,o,e);Math.hypot(l.x-i,l.z-a)>.03&&(this.vel.x*=-.32,this.vel.z*=-.32),this.pos.x=l.x,this.pos.z=l.z,this.pos.y=r;const h=dc(this.pos.x,this.pos.z,o,n),c=Math.max(-4,h)+.14;if(this.pos.y<=c||this.age>=2.2){const d={x:this.pos.x,y:Math.max(-4,h),z:this.pos.z},p=this.itemId;return this.clear(),{itemId:p,pos:d}}return this.mesh&&(this.mesh.position.set(this.pos.x,this.pos.y,this.pos.z),this.mesh.rotation.x+=t*7.5,this.mesh.rotation.y+=t*5),null}clear(){this.active=!1,this.mesh&&(this.mesh.removeFromParent(),this.mesh.traverse(t=>{t instanceof at&&(t.geometry.dispose(),Array.isArray(t.material)||t.material.dispose())}),this.mesh=null)}}const L0='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>';class D0{canvasHost=document.getElementById("canvas-host");hudRoot=document.getElementById("hud");joystickZone=document.getElementById("joystick-zone");joystickKnob=document.getElementById("joystick-knob");titleScreen=document.getElementById("title-screen");dayCurtain=document.getElementById("day-curtain");gameoverScreen=document.getElementById("gameover-screen");gameoverReason=document.getElementById("gameover-reason");endingScreen=document.getElementById("ending-screen");endingEyebrow=document.getElementById("ending-eyebrow");endingTitle=document.getElementById("ending-title");endingImg=document.getElementById("ending-img");endingDesc=document.getElementById("ending-desc");cutsceneCaption=document.getElementById("cutscene-caption");dayCurtainLabel=document.getElementById("day-curtain-label");dayCurtainSub=document.getElementById("day-curtain-sub");dayBadge=document.getElementById("day-badge");hpBar=document.getElementById("hp-bar");staminaFill=document.getElementById("stamina-fill");noiseIndicator=document.getElementById("noise-indicator");heatPill=document.getElementById("heat-pill");grannyStatusPill=document.getElementById("granny-status-pill");heldItemName=document.getElementById("held-item-name");btnUseItem=document.getElementById("btn-use-item");needleLabel=document.getElementById("needle-label");btnDrop=document.getElementById("btn-drop");dropChargeBar=document.getElementById("drop-charge-bar");dropLabel=document.getElementById("drop-label");crosshair=document.getElementById("crosshair");interactPrompt=document.getElementById("interact-prompt");toastBanner=document.getElementById("toast-banner");btnSprint=document.getElementById("btn-sprint");sprintLabel=document.getElementById("sprint-label");btnTrap=document.getElementById("btn-trap");trapLabel=document.getElementById("trap-label");btnInteract=document.getElementById("btn-interact");interactLabel=document.getElementById("interact-label");analogOverlay=document.getElementById("analog-overlay");dangerVignette=document.getElementById("danger-vignette");damageFlash=document.getElementById("damage-flash");hideOverlay=document.getElementById("hide-overlay");jumpscareOverlay=document.getElementById("jumpscare-overlay");jumpscareImg=document.getElementById("jumpscare-img");controlsDialog=document.getElementById("controls-dialog");noteDialog=document.getElementById("note-dialog");iosFullscreenHint=document.getElementById("ios-fullscreen-hint");callbacks;heartElements=[];toastTimer=null;flashTimer=null;dropPointerId=null;constructor(t){this.callbacks=t,this.initHpHearts(3),this.bindAntiZoomGuards(),this.bindEvents()}bindAntiZoomGuards(){const t=n=>{n.preventDefault()};document.addEventListener("gesturestart",t,{passive:!1}),document.addEventListener("gesturechange",t,{passive:!1}),document.addEventListener("gestureend",t,{passive:!1}),document.addEventListener("dblclick",t,{passive:!1});let e=0;document.addEventListener("touchend",n=>{const i=Date.now();i-e<=320&&!(n.target instanceof HTMLInputElement)&&n.preventDefault(),e=i},{passive:!1})}initHpHearts(t){this.hpBar.innerHTML="",this.heartElements=[];for(let e=0;e<t;e++){const n=document.createElement("span");n.className="hp-heart",n.innerHTML=L0,this.hpBar.appendChild(n),this.heartElements.push(n)}}requestFullscreenLandscape(){if(!(navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<=540))return;const e=document.documentElement;try{const n=e.requestFullscreen?.()??e.webkitRequestFullscreen?.();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}try{window.scrollTo(0,1)}catch{}try{const i=screen.orientation?.lock?.("landscape");i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}bindActionButton(t,e){t.addEventListener("pointerdown",n=>{t.disabled||(n.preventDefault(),n.stopPropagation(),e())}),t.addEventListener("click",n=>{t.disabled||n.detail!==0||(n.preventDefault(),e())})}bindEvents(){document.getElementById("btn-start")?.addEventListener("click",()=>{this.requestFullscreenLandscape(),this.callbacks.onStartGame()}),document.getElementById("btn-restart")?.addEventListener("click",()=>{this.requestFullscreenLandscape(),this.callbacks.onRestartGame()}),document.getElementById("btn-ending-restart")?.addEventListener("click",()=>{this.requestFullscreenLandscape(),this.callbacks.onRestartGame()}),document.getElementById("btn-controls-open")?.addEventListener("click",()=>{this.openDialog(this.controlsDialog)}),document.getElementById("btn-menu")?.addEventListener("click",()=>{this.callbacks.onMenuOpen(),this.openDialog(this.controlsDialog)}),this.bindActionButton(this.btnInteract,()=>this.callbacks.onInteractClick()),this.bindActionButton(this.btnSprint,()=>this.callbacks.onSprintToggleClick()),this.bindActionButton(this.btnTrap,()=>this.callbacks.onTrapClick()),this.bindActionButton(this.btnUseItem,()=>this.callbacks.onUseItemClick()),this.btnDrop.addEventListener("pointerdown",o=>{if(!(this.btnDrop.hidden||this.btnDrop.disabled)){o.preventDefault(),o.stopPropagation(),this.dropPointerId=o.pointerId;try{this.btnDrop.setPointerCapture(o.pointerId)}catch{}this.callbacks.onDropHoldStart()}});const a=o=>{o.pointerId===this.dropPointerId&&(this.dropPointerId=null,this.callbacks.onDropHoldEnd())};this.btnDrop.addEventListener("pointerup",a),this.btnDrop.addEventListener("pointercancel",a),this.btnDrop.addEventListener("click",o=>{o.detail!==0||this.btnDrop.hidden||(this.callbacks.onDropHoldStart(),this.callbacks.onDropHoldEnd())});for(const o of[this.controlsDialog,this.noteDialog])o.addEventListener("close",()=>{o.returnValue="",this.callbacks.onDialogClose()})}openDialog(t){document.pointerLockElement&&document.exitPointerLock(),t.open||t.showModal()}isModalOpen(){return document.querySelector("dialog[open]")!==null}openDeskNote(){this.openDialog(this.noteDialog)}showTitle(){if(this.titleScreen.hidden=!1,this.gameoverScreen.hidden=!0,this.endingScreen.hidden=!0,this.cutsceneCaption.hidden=!0,this.dayCurtain.hidden=!0,this.hudRoot.hidden=!0,this.analogOverlay.classList.remove("active"),this.dangerVignette.style.opacity="0",this.hideOverlay.dataset.mode="none",this.jumpscareOverlay.hidden=!0,this.iosFullscreenHint){const t=/iP(ad|hone|od)/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,e=window.matchMedia("(display-mode: standalone)").matches||window.matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===!0;this.iosFullscreenHint.hidden=!(t&&!e)}}showDayIntro(t,e){this.titleScreen.hidden=!0,this.gameoverScreen.hidden=!0,this.endingScreen.hidden=!0,this.cutsceneCaption.hidden=!0,this.hudRoot.hidden=!1,this.dayCurtainLabel.textContent=`DAY ${t}`,this.dayCurtainSub.textContent=e,this.dayCurtain.classList.remove("fading"),this.dayCurtain.hidden=!1}hideDayIntro(){this.dayCurtain.classList.add("fading"),window.setTimeout(()=>{this.dayCurtain.hidden=!0},350)}showGameOver(t){this.hudRoot.hidden=!0,this.dayCurtain.hidden=!0,this.cutsceneCaption.hidden=!0,this.jumpscareOverlay.hidden=!0,this.gameoverReason.textContent=t,this.gameoverScreen.hidden=!1}startCutsceneUi(t){this.titleScreen.hidden=!0,this.gameoverScreen.hidden=!0,this.endingScreen.hidden=!0,this.dayCurtain.hidden=!0,this.hudRoot.hidden=!0,this.jumpscareOverlay.hidden=!0,this.dangerVignette.style.opacity="0",this.analogOverlay.classList.remove("active"),this.hideOverlay.dataset.mode="none",this.cutsceneCaption.textContent=t,this.cutsceneCaption.hidden=!1}setCutsceneCaption(t){this.cutsceneCaption.textContent=t}showEnding(t,e,n,i){this.cutsceneCaption.hidden=!0,this.hudRoot.hidden=!0,this.endingEyebrow.textContent=`ENDING ${t}`,this.endingTitle.textContent=e,this.endingDesc.textContent=n,this.endingImg.src=i,this.endingScreen.hidden=!1}setJumpscareImageSrc(t){this.jumpscareImg.src=t}showJumpscare(t){this.jumpscareOverlay.hidden=!t}flashDamage(){this.damageFlash.classList.add("active"),this.flashTimer!==null&&window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>{this.damageFlash.classList.remove("active")},240)}showToast(t,e=2600){this.toastBanner.textContent=t,this.toastBanner.hidden=!1,this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastBanner.hidden=!0},e)}update(t){this.dayBadge.textContent=`DAY ${t.day}`,this.heartElements.length!==t.maxHp&&this.initHpHearts(t.maxHp);for(let n=0;n<this.heartElements.length;n++)this.heartElements[n].classList.toggle("lost",n>=t.hp);this.hpBar.setAttribute("aria-label",`체력 ${t.maxHp}칸 중 ${t.hp}칸`),this.staminaFill.style.width=`${Math.round(t.stamina)}%`,this.staminaFill.classList.toggle("exhausted",t.exhausted),this.noiseIndicator.dataset.level=t.noiseLevel,t.heatTimerSec>0?(this.heatPill.hidden=!1,this.heatPill.textContent=`69°C · ${Math.ceil(t.heatTimerSec)}초`):this.heatPill.hidden=!0,t.grannyStunSec>0?(this.grannyStatusPill.hidden=!1,this.grannyStatusPill.classList.remove("is-trapped"),this.grannyStatusPill.textContent=`기절 ${Math.ceil(t.grannyStunSec)}초`):t.grannyTrapSec>0?(this.grannyStatusPill.hidden=!1,this.grannyStatusPill.classList.add("is-trapped"),this.grannyStatusPill.textContent=`덫 ${Math.ceil(t.grannyTrapSec)}초`):this.grannyStatusPill.hidden=!0,this.heldItemName.textContent=t.heldItemLabel??"빈 손",this.btnDrop.hidden=!t.hasHeldItem||t.hidingMode!=="none";const e=Math.max(0,Math.min(100,Math.round(t.throwCharge*100)));if(this.dropChargeBar.style.width=`${e}%`,this.dropLabel.textContent=t.throwCharge>.05?`던지기 ${e}%`:"놓기/던지기",t.heldItem==="needle"&&t.hidingMode==="none")if(this.btnUseItem.hidden=!1,t.needleCooldownSec>0){const n=Math.ceil(t.needleCooldownSec),i=Math.floor(n/60),r=String(n%60).padStart(2,"0");this.needleLabel.textContent=`바늘 ${i}:${r}`,this.btnUseItem.disabled=!0,this.btnUseItem.classList.add("is-cooldown")}else this.needleLabel.textContent="바늘 쏘기",this.btnUseItem.disabled=!t.canFireNeedle,this.btnUseItem.classList.remove("is-cooldown");else this.btnUseItem.hidden=!0;this.analogOverlay.classList.toggle("active",t.inBloodyBathroom),this.dangerVignette.style.opacity=String(t.grannyDanger),this.hideOverlay.dataset.mode=t.hidingMode==="bed"?"bed":"none",this.joystickZone.classList.toggle("is-hiding-mode",t.hidingMode!=="none"),this.btnSprint.setAttribute("aria-pressed",String(t.sprintSelected)),this.sprintLabel.textContent=t.exhausted?"탈진":"달리기",this.trapLabel.textContent=`덫 ${t.trapsRemaining}/${t.maxTraps}`,this.btnTrap.disabled=t.trapsRemaining<=0||t.hidingMode!=="none",t.hidingMode!=="none"?(this.btnInteract.disabled=!1,this.btnInteract.classList.add("is-hiding"),this.interactLabel.textContent="나가기",this.crosshair.classList.remove("active"),this.interactPrompt.hidden=!0):t.interactLabel?(this.btnInteract.disabled=!1,this.btnInteract.classList.remove("is-hiding"),this.interactLabel.textContent=t.interactLabel,this.crosshair.classList.add("active"),this.interactPrompt.textContent=t.interactLabel,this.interactPrompt.hidden=!1):(this.btnInteract.disabled=!0,this.btnInteract.classList.remove("is-hiding"),this.interactLabel.textContent="상호작용",this.crosshair.classList.remove("active"),this.interactPrompt.hidden=!0)}}class U0{dialog=document.getElementById("keypad-dialog");display=document.getElementById("keypad-display");statusText=document.getElementById("keypad-status");grid=document.getElementById("keypad-grid");btnClear=document.getElementById("btn-keypad-clear");btnSubmit=document.getElementById("btn-keypad-submit");digits="";onDigitTap;onSubmit;constructor(t,e,n){this.onDigitTap=t,this.onSubmit=e,this.grid.addEventListener("pointerdown",i=>{const r=i.target.closest("button[data-digit]");if(!(r instanceof HTMLButtonElement))return;i.preventDefault(),i.stopPropagation();const a=r.dataset.digit;!a||this.digits.length>=3||(this.digits+=a,this.statusText.textContent="",this.onDigitTap(),this.render())}),this.btnClear.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),this.digits="",this.statusText.textContent="",this.onDigitTap(),this.render()}),this.btnSubmit.addEventListener("pointerdown",i=>{if(i.preventDefault(),i.stopPropagation(),this.digits.length<3){this.statusText.textContent="3자리 숫자를 모두 입력하세요.";return}this.onSubmit(this.digits)?this.dialog.close("unlocked"):(this.digits="",this.statusText.textContent="비밀번호가 틀렸습니다.",this.render())}),this.dialog.addEventListener("close",()=>{this.dialog.returnValue="",n()}),this.render()}render(){const t=[0,1,2].map(e=>this.digits[e]??"_");this.display.textContent=t.join(" "),this.btnSubmit.disabled=this.digits.length<3}open(){document.pointerLockElement&&document.exitPointerLock(),this.digits="",this.statusText.textContent="",this.render(),this.dialog.showModal()}isOpen(){return this.dialog.open}}class N0{dialog=document.getElementById("thermostat-dialog");readout=document.getElementById("thermostat-readout");slider=document.getElementById("thermostat-slider");btnDown=document.getElementById("btn-temp-down");btnUp=document.getElementById("btn-temp-up");btnApply=document.getElementById("btn-temp-apply");currentTemp=36;constructor(t,e){this.slider.addEventListener("input",()=>{this.setTemp(Number(this.slider.value))}),this.btnDown.addEventListener("click",()=>{this.setTemp(this.currentTemp-1)}),this.btnUp.addEventListener("click",()=>{this.setTemp(this.currentTemp+1)}),this.btnApply.addEventListener("click",()=>{const n=this.currentTemp;this.dialog.close("apply"),t(n)}),this.dialog.addEventListener("close",()=>{this.dialog.returnValue="",e()}),this.setTemp(36)}setTemp(t){const e=Math.max(30,Math.min(80,Math.round(t)));this.currentTemp=e,this.slider.value=String(e),this.readout.textContent=`${e}°C`,this.readout.classList.toggle("is-69",e===69)}open(){document.pointerLockElement&&document.exitPointerLock(),this.dialog.showModal()}isOpen(){return this.dialog.open}}class F0{joystickZone;joystickBase;joystickKnob;canvasHost;callbacks;joyPointerId=null;joyOriginX=0;joyOriginY=0;joyVecX=0;joyVecY=0;lookPointerId=null;lastLookX=0;lastLookY=0;keys=new Set;touchSprintToggle=!1;enabled=!1;constructor(t,e,n,i){this.joystickZone=t,this.joystickBase=t.querySelector("#joystick-base"),this.joystickKnob=e,this.canvasHost=n,this.callbacks=i,this.bindJoystick(),this.bindLookSurface(),this.bindKeyboard()}setEnabled(t){this.enabled=t,t?document.activeElement instanceof HTMLElement&&document.activeElement.blur():(this.resetJoystick(),this.lookPointerId=null,this.keys.clear(),document.pointerLockElement===this.canvasHost&&document.exitPointerLock())}isTouchSprintToggled(){return this.touchSprintToggle}isFastWalkWanted(){return this.touchSprintToggle||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}toggleSprintMode(){return this.touchSprintToggle=!this.touchSprintToggle,this.touchSprintToggle}setTouchSprintMode(t){this.touchSprintToggle=t}getKeyboardTurnInput(){let t=0;return this.keys.has("ArrowLeft")&&(t+=1),this.keys.has("ArrowRight")&&(t-=1),t}getMovementInput(){let t=-this.joyVecY,e=this.joyVecX;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),this.keys.has("KeyD")&&(e+=1),this.keys.has("KeyA")&&(e-=1),t=Math.max(-1,Math.min(1,t)),e=Math.max(-1,Math.min(1,e));const n=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");return{forward:t,strafe:e,wantFast:this.touchSprintToggle||n}}resetJoystick(){this.joyPointerId=null,this.joyVecX=0,this.joyVecY=0,this.joystickZone.classList.remove("active"),this.joystickKnob.style.transform="translate3d(0px, 0px, 0px)",this.joystickBase&&(this.joystickBase.style.left="",this.joystickBase.style.top="",this.joystickBase.style.bottom="",this.joystickBase.style.transform="")}bindJoystick(){const e=(i,r)=>{const a=i-this.joyOriginX,o=r-this.joyOriginY,l=Math.hypot(a,o),h=Math.min(l,30),c=Math.atan2(o,a),d=Math.cos(c)*h,p=Math.sin(c)*h;this.joyVecX=h<4?0:d/30,this.joyVecY=h<4?0:p/30,this.joystickKnob.style.transform=`translate3d(${d}px, ${p}px, 0px)`};this.joystickZone.addEventListener("pointerdown",i=>{if(i.preventDefault(),i.stopPropagation(),this.callbacks.onUserGesture(),i.pointerType==="touch"&&document.body.classList.add("force-touch-ui"),!this.enabled||this.joyPointerId!==null)return;this.joyPointerId=i.pointerId;const r=this.joystickZone.getBoundingClientRect(),a=44,o=Math.max(a,Math.min(Math.max(a,r.width-a),i.clientX-r.left)),l=Math.max(a,Math.min(Math.max(a,r.height-a),i.clientY-r.top));this.joystickBase&&(this.joystickBase.style.left=`${o}px`,this.joystickBase.style.top=`${l}px`,this.joystickBase.style.bottom="auto",this.joystickBase.style.transform="translate(-50%, -50%)"),this.joyOriginX=r.left+o,this.joyOriginY=r.top+l,this.joystickZone.classList.add("active");try{this.joystickZone.setPointerCapture(i.pointerId)}catch{}e(i.clientX,i.clientY)}),this.joystickZone.addEventListener("pointermove",i=>{i.pointerId===this.joyPointerId&&(i.preventDefault(),e(i.clientX,i.clientY))});const n=i=>{i.pointerId===this.joyPointerId&&this.resetJoystick()};this.joystickZone.addEventListener("pointerup",n),this.joystickZone.addEventListener("pointercancel",n)}bindLookSurface(){this.canvasHost.addEventListener("pointerdown",e=>{if(this.callbacks.onUserGesture(),!!this.enabled){if(e.pointerType==="touch")document.body.classList.add("force-touch-ui");else if(e.pointerType==="mouse"&&document.pointerLockElement!==this.canvasHost&&this.canvasHost.requestPointerLock)try{const n=this.canvasHost.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}if(this.lookPointerId===null){this.lookPointerId=e.pointerId,this.lastLookX=e.clientX,this.lastLookY=e.clientY;try{this.canvasHost.setPointerCapture(e.pointerId)}catch{}}}}),this.canvasHost.addEventListener("pointermove",e=>{if(!this.enabled)return;if(document.pointerLockElement===this.canvasHost){if(Math.abs(e.movementX)>120||Math.abs(e.movementY)>120)return;const a=.0025;this.callbacks.onLookDelta(-e.movementX*a,-e.movementY*a);return}if(e.pointerId!==this.lookPointerId)return;const n=e.clientX-this.lastLookX,i=e.clientY-this.lastLookY;this.lastLookX=e.clientX,this.lastLookY=e.clientY;const r=e.pointerType==="touch"?.0086:.0044;this.callbacks.onLookDelta(-n*r,-i*r)});const t=e=>{e.pointerId===this.lookPointerId&&(this.lookPointerId=null)};this.canvasHost.addEventListener("pointerup",t),this.canvasHost.addEventListener("pointercancel",t)}bindKeyboard(){window.addEventListener("keydown",t=>{!this.enabled||t.repeat||(this.keys.add(t.code),t.code==="KeyE"?(t.preventDefault(),this.callbacks.onInteract()):t.code==="KeyQ"?(t.preventDefault(),this.callbacks.onTrap()):t.code==="KeyG"?(t.preventDefault(),this.callbacks.onDropHoldStart()):t.code==="KeyR"?(t.preventDefault(),this.callbacks.onQuickThrow()):t.code==="KeyF"&&(t.preventDefault(),this.callbacks.onUseItem()))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),t.code==="KeyG"&&this.enabled&&this.callbacks.onDropHoldEnd()}),window.addEventListener("blur",()=>{this.keys.clear(),this.resetJoystick(),this.lookPointerId=null})}}class B0{active=null;elapsed=0;stageFlags=new Set;startEnding1(t,e,n){this.active="ENDING_1",this.elapsed=0,this.stageFlags.clear(),t.setCutsceneFloorMode("ENDING_1"),t.carHeadlightMat.color.setHex(16777172),t.carTrunkPivot.rotation.z=0,e.root.visible=!0,e.setStuckNeedleVisible(!1),e.update(0,{x:3.5,y:Te,z:-5.4},-Math.PI/2,"CHASE",0),n.playCarIgnition()}startEnding2(t,e,n){this.active="ENDING_2",this.elapsed=0,this.stageFlags.clear(),t.setCutsceneFloorMode("ENDING_2"),e.root.visible=!0,e.setStuckNeedleVisible(!1),e.update(0,{x:-13,y:Qe,z:-3.4},-Math.PI/2,"CHASE",0),n.playItemDrop()}reset(){this.active=null,this.elapsed=0,this.stageFlags.clear()}update(t,e,n,i,r){return this.active?(this.elapsed+=t,this.active==="ENDING_1"?this.updateEnding1(t,e,n,i,r):this.updateEnding2(t,e,n,i,r)):{finished:null}}updateEnding1(t,e,n,i,r){const a=this.elapsed;let o;a>=.3&&!this.stageFlags.has("shutter")&&(this.stageFlags.add("shutter"),r.playGarageDoorOpen(),o="지하실 차고 문이 열렸다!");const l=Math.max(0,Math.min(1,(a-.3)/1.2));n.garageShutter.position.y=Te+1.45+l*2.85;const h=Math.max(0,a-1.3),c=-4-(3.8*h+.72*h*h);n.carGroup.position.x=c,a>=1.9&&!this.stageFlags.has("granny_chase")&&(this.stageFlags.add("granny_chase"),o="형진할매가 뒤에서 쫓아온다!");const d=Math.max(0,a-1.1),p=Math.max(c+4.8,3.5-d*4.7);return i.update(t,{x:p,y:Te,z:-5.4},-Math.PI/2,"CHASE",3.6),a<1.9?(e.position.set(c-.5,Te+1.55,-4.6),e.lookAt(c-10,Te+1.15,-5.4)):(e.position.set(c+.2,Te+2.05,-2.9),e.lookAt(p-.6,Te+1.1,-5.4)),a>=6?(this.active=null,{finished:"ENDING_1"}):{finished:null,toast:o}}updateEnding2(t,e,n,i,r){const a=this.elapsed;let o;if(a>=.3&&!this.stageFlags.has("throw")&&(this.stageFlags.add("throw"),o="할매가 씽크대 소리를 듣고 온다!"),e.position.set(-16.2,Qe+1.55,-2.2),e.lookAt(-19.8,Qe+1,-3.6),a<1.4){const l=Math.min(1,a/1.4),h=-13+l*(-19.15- -13),c=-3.4+l*(-3.6- -3.4);i.update(t,{x:h,y:Qe,z:c},Math.atan2(-20.5-h,-3.6-c),"CHASE",3.2)}else if(a<3.4){this.stageFlags.has("smash1")||(this.stageFlags.add("smash1"),r.playSinkSmash(),o="씽크대를 마구 부수고 있다!"),a>=2.05&&!this.stageFlags.has("smash2")&&(this.stageFlags.add("smash2"),r.playSinkSmash()),a>=2.75&&!this.stageFlags.has("smash3")&&(this.stageFlags.add("smash3"),r.playSinkSmash());const l=Math.sin(a*36)*.05;n.kitchenSinkGroup.position.set(-20.5+l,Qe-.06,-3.6),n.kitchenSinkGroup.rotation.z=-.14+Math.sin(a*28)*.06,i.update(t,{x:-19.15,y:Qe,z:-3.6},-Math.PI/2,"CHASE",4.2)}else this.stageFlags.has("hurt")||(this.stageFlags.add("hurt"),r.playGrannyHurt(),o="씽크대에 손을 다쳐 쓰러졌다!"),n.kitchenSinkGroup.position.set(-20.5,Qe-.09,-3.6),n.kitchenSinkGroup.rotation.z=-.18,i.update(t,{x:-18.5,y:Qe,z:-3.6},-Math.PI/2,"STUNNED",0);return a>=5.3?(this.active=null,{finished:"ENDING_2"}):{finished:null,toast:o}}}const O0=5,vs=3,k0=45,z0=90;class Rl{day=1;hp=vs;heldItem=null;prisonPassword;clueSinkIndex;safeTubIndex;dresserOpened=!1;prisonBridgeLocked=!1;vaseBroken=!1;teddyPushed=!1;lockboxKey1=!1;lockboxKey2=!1;carKeySpawned=!1;carKeyInserted=!1;waterLoaded=!1;tvActive=!1;tvCooldownSec=0;electricBlanketTimerSec=0;needleCooldownSec=0;lastDeathReason="";constructor(t,e,n){this.prisonPassword=t??[Math.floor(Math.random()*10),Math.floor(Math.random()*10),Math.floor(Math.random()*10)],this.clueSinkIndex=e??Math.floor(Math.random()*3),this.safeTubIndex=n??(Math.random()<.5?0:1)}checkPrisonPassword(t){return t===this.prisonPassword.join("")?(this.prisonBridgeLocked=!0,!0):!1}tickTimers(t){let e=!1;return this.electricBlanketTimerSec>0&&(this.electricBlanketTimerSec=Math.max(0,this.electricBlanketTimerSec-t),this.electricBlanketTimerSec===0&&(e=!0)),this.tvCooldownSec>0&&(this.tvCooldownSec=Math.max(0,this.tvCooldownSec-t)),this.needleCooldownSec>0&&(this.needleCooldownSec=Math.max(0,this.needleCooldownSec-t)),e}startNeedleRecoveryCooldown(){this.needleCooldownSec=z0}isGrannyRoomHeated(){return this.electricBlanketTimerSec>0}applyDamage(t){return this.hp=Math.max(0,this.hp-t),{died:this.hp<=0}}dropHeldItem(t,e){if(!this.heldItem)return{droppedItem:null};const n=this.heldItem,i=e.find(r=>r.id===n);return i&&(i.x=t.x,i.y=t.y+.14,i.z=t.z,i.pickedUp=!1,i.visible=!0),this.heldItem=null,{droppedItem:n}}pickupItem(t,e,n){const i=n.find(a=>a.id===t);if(!i||!i.visible||i.pickedUp)return{picked:!1,swappedFrom:null};let r=null;return this.heldItem&&this.heldItem!==t&&(r=this.dropHeldItem(e,n).droppedItem),i.pickedUp=!0,i.visible=!1,this.heldItem=t,{picked:!0,swappedFrom:r}}setElectricBlanketTemp(t){return t===69?(this.electricBlanketTimerSec=k0,"ACTIVATED"):t>69?"OVERHEAT":"TOO_COOL"}tryInsertLockboxKey(t){return this.carKeySpawned?{status:"ALREADY_DONE"}:this.heldItem==="key1"&&!this.lockboxKey1?(this.lockboxKey1=!0,this.heldItem=null,this.lockboxKey2?(this.spawnCarKey(t),{status:"UNLOCKED_CAR_KEY",insertedKey:"key1"}):{status:"INSERTED_ONE",insertedKey:"key1"}):this.heldItem==="key2"&&!this.lockboxKey2?(this.lockboxKey2=!0,this.heldItem=null,this.lockboxKey1?(this.spawnCarKey(t),{status:"UNLOCKED_CAR_KEY",insertedKey:"key2"}):{status:"INSERTED_ONE",insertedKey:"key2"}):{status:"WRONG_ITEM"}}spawnCarKey(t){this.carKeySpawned=!0;const e=t.find(n=>n.id==="car_key");e&&(e.visible=!0,e.pickedUp=!1)}advanceDayOrGameOver(t,e,n){return this.lastDeathReason=t,this.dropHeldItem(e,n),this.tvActive=!1,this.day>=O0?"GAME_OVER":(this.day+=1,this.hp=vs,this.needleCooldownSec=0,"NEXT_DAY")}getHeldItemLabel(){return this.heldItem?vn[this.heldItem]:null}}class G0{renderer;scene;camera;flashlight;flashTarget;nearLight;sound=new l0;world;builtScene;player;state;granny=new _0;grannyVisual;heldItemView;thrownItem;needleProjectile;knifeGauntlet;teacherPark;cutscene=new B0;hud;keypad;thermostat;input;phase="TITLE";activeTarget=null;rafId=0;lastTime=0;elapsed=0;renderAccumulator=0;isSoftwareRenderer=!1;dayIntroTimer=null;lastSafePos={...xs};customJumpscareAudioUrl;customTeacherAudioUrl;customEnding1AudioUrl;customEnding2AudioUrl;ending1ImageSrc="";ending2ImageSrc="";madeLoudNoiseInStorage=!1;bambooShakeTimer=0;lastGruntTime=-10;pendingNeedleCooldownOnPickup=!1;throwHoldActive=!1;throwHoldElapsed=0;teacherKnockback=null;deathSeq=null;dresserTargetZ=0;teddyTargetX=-2.8;constructor(){this.world=Ml(),this.state=new Rl,this.player=new P0(xs),this.scene=new Lh,this.scene.background=new Zt(1183758),this.scene.fog=new ja(1183758,.032);const t=window.innerWidth,e=window.innerHeight;this.camera=new Ye(this.computeVerticalFov(t,e),t/e,.08,60),this.camera.rotation.order="YXZ",this.flashlight=new Wh(16770754,5.2,25,Math.PI/3,.68,1.05),this.flashTarget=new be,this.flashTarget.position.set(0,0,-4),this.camera.add(this.flashlight),this.camera.add(this.flashTarget),this.flashlight.target=this.flashTarget,this.nearLight=new Se(15390390,1.1,8,1.3),this.camera.add(this.nearLight),this.scene.add(this.camera),this.heldItemView=new S0(this.camera),this.thrownItem=new I0(this.scene),this.builtScene=Al(this.scene,this.world.doors,this.world.items),this.builtScene.applyRunClues(this.state.prisonPassword,this.state.clueSinkIndex,this.state.safeTubIndex),this.grannyVisual=new x0(this.scene),this.grannyVisual.root.visible=!1,this.needleProjectile=new T0(this.scene),this.knifeGauntlet=new M0(this.scene),this.knifeGauntlet.setVisible(!1),this.teacherPark=new C0(this.scene),this.teacherPark.setVisible(!1),this.hud=new D0({onStartGame:()=>this.startNewRun(),onRestartGame:()=>this.startNewRun(),onInteractClick:()=>this.handleInteract(),onSprintToggleClick:()=>{this.sound.unlock(),this.sound.playUiTap(),this.input.toggleSprintMode()},onTrapClick:()=>this.handlePlaceTrap(),onDropHoldStart:()=>this.handleDropHoldStart(),onDropHoldEnd:()=>this.handleDropHoldEnd(),onUseItemClick:()=>this.handleUseNeedle(),onMenuOpen:()=>{this.sound.unlock(),this.sound.playUiTap(),this.input.setEnabled(!1)},onDialogClose:()=>{this.sound.playUiTap(),(this.phase==="PLAYING"||this.phase==="HIDING")&&this.input.setEnabled(!0)}}),this.keypad=new U0(()=>{this.sound.unlock(),this.sound.playUiTap()},n=>{const i=this.state.checkPrisonPassword(n);if(this.sound.playKeypadBeep(i),i){const r=this.world.interactables.find(a=>a.id==="interact_prison_keypad");return r&&(r.active=!1),this.builtScene.prisonButtonLedMat.color.setHex(3855454),this.builtScene.prisonSupportBeams.visible=!0,this.hud.showToast("감옥 바닥 지지대가 고정됐다.",3e3),!0}return this.alertGrannyNoise({x:11.82,y:Je,z:-1.75},22),!1},()=>{this.phase==="PLAYING"&&this.input.setEnabled(!0)}),this.thermostat=new N0(n=>this.applyElectricBlanketTemp(n),()=>{this.phase==="PLAYING"&&this.input.setEnabled(!0)}),this.input=new F0(this.hud.joystickZone,this.hud.joystickKnob,this.hud.canvasHost,{onLookDelta:(n,i)=>this.player.applyLookDelta(n,i),onInteract:()=>this.handleInteract(),onTrap:()=>this.handlePlaceTrap(),onDropHoldStart:()=>this.handleDropHoldStart(),onDropHoldEnd:()=>this.handleDropHoldEnd(),onQuickThrow:()=>this.launchHeldItemThrow(.8),onUseItem:()=>this.handleUseNeedle(),onUserGesture:()=>this.sound.unlock()}),this.renderer=new Im({antialias:!0,powerPreference:"high-performance"}),this.isSoftwareRenderer=this.detectSoftwareWebGL(),this.renderer.setPixelRatio(this.isSoftwareRenderer?.65:Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(t,e),this.renderer.toneMapping=Cl,this.renderer.toneMappingExposure=1.52,this.hud.canvasHost.appendChild(this.renderer.domElement),window.addEventListener("resize",()=>this.handleResize()),window.addEventListener("orientationchange",()=>{window.setTimeout(()=>this.handleResize(),120)}),this.hud.dayCurtain.addEventListener("pointerdown",()=>{this.phase==="DAY_INTRO"&&this.finishDayIntro()}),this.syncCameraToPlayer(),this.initCustomMedia(),this.hud.showTitle(),this.lastTime=performance.now(),this.loop(this.lastTime)}detectSoftwareWebGL(){try{const t=this.renderer.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");if(e){const n=String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)??"");return/SwiftShader|llvmpipe|Software/i.test(n)}}catch{}return!1}async initCustomMedia(){this.hud.setJumpscareImageSrc(Km()),this.ending1ImageSrc=Jm(),this.ending2ImageSrc=Qm();const t=await lc(),e=t.images.tv_static_photo;if(e){const o=new Image;o.crossOrigin="anonymous",o.onload=()=>this.builtScene.tvStatic.setStaticPhoto(o),o.src=Cn(e)}const n=t.images.granny_jumpscare??t.images.granny_face;n&&this.hud.setJumpscareImageSrc(Cn(n));const i=t.images.granny_ending1??t.images.granny_face;i&&(this.ending1ImageSrc=Cn(i));const r=t.images.granny_ending2??t.images.granny_face;r&&(this.ending2ImageSrc=Cn(r));const a=t.audio.granny_jumpscare;a&&(this.customJumpscareAudioUrl=Cn(a)),t.audio.teacher_wake&&(this.customTeacherAudioUrl=Cn(t.audio.teacher_wake)),t.audio.ending_1&&(this.customEnding1AudioUrl=Cn(t.audio.ending_1)),t.audio.ending_2&&(this.customEnding2AudioUrl=Cn(t.audio.ending_2))}computeVerticalFov(t,e){const n=Math.max(.35,t/Math.max(1,e));if(n>=1)return 68;const i=62*Math.PI/180,r=2*Math.atan(Math.tan(i/2)/n);return Math.max(68,Math.min(94,r*180/Math.PI))}handleResize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.camera.fov=this.computeVerticalFov(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.isSoftwareRenderer?.65:Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(t,e)}startNewRun(){this.sound.unlock(),this.sound.playUiTap(),this.builtScene.dispose(),this.world=Ml(),this.state=new Rl,this.builtScene=Al(this.scene,this.world.doors,this.world.items),this.builtScene.applyRunClues(this.state.prisonPassword,this.state.clueSinkIndex,this.state.safeTubIndex),this.initCustomMedia(),this.cutscene.reset(),this.builtScene.setCutsceneFloorMode("NONE"),this.knifeGauntlet.reset(),this.teacherPark.reset(),this.madeLoudNoiseInStorage=!1,this.bambooShakeTimer=0,this.teacherKnockback=null,this.throwHoldActive=!1,this.throwHoldElapsed=0,this.pendingNeedleCooldownOnPickup=!1,this.lastGruntTime=-10,this.camera.rotation.z=0,this.dresserTargetZ=0,this.teddyTargetX=-2.8,this.deathSeq=null,this.needleProjectile.clear(),this.thrownItem.clear(),this.heldItemView.setHeldItem(null),this.player.trapsRemaining=Hi,this.player.placedTraps=[],this.lastSafePos={...xs},this.beginDayIntro("문이 열리면 발소리가 깨어난다.")}beginDayIntro(t){this.phase="DAY_INTRO",this.input.setEnabled(!1),this.input.setTouchSprintMode(!1),this.sound.setTvStaticVolume(!1),this.builtScene.tvStatic.setActive(!1),this.needleProjectile.clear(),this.thrownItem.clear(),this.throwHoldActive=!1,this.throwHoldElapsed=0,this.teacherKnockback=null,this.hud.showJumpscare(!1),this.builtScene.trapsGroup.clear(),this.player.placedTraps=[],this.player.trapsRemaining=Hi,this.cutscene.reset(),this.builtScene.setCutsceneFloorMode("NONE"),this.knifeGauntlet.reset(),this.teacherPark.reset(),this.madeLoudNoiseInStorage=!1,this.bambooShakeTimer=0,this.camera.rotation.z=0,this.granny.resetForNewDay(!0),this.grannyVisual.root.visible=!1,this.grannyVisual.setStuckNeedleVisible(!1),this.heldItemView.setHeldItem(this.state.heldItem),this.builtScene.kitchenSinkGroup.position.set(-20.5,Qe,-3.6),this.builtScene.kitchenSinkGroup.rotation.set(0,0,0),this.builtScene.carGroup.position.set(-4,Te,-5.4),this.builtScene.garageShutter.position.y=Te+1.45,this.builtScene.emptyRoomLight.intensity=0,this.builtScene.emptyBulbMat.color.setHex(2236445),this.builtScene.spiderRig.position.set(3.2,3.25,7.4);const e=this.world.interactables.find(r=>r.id==="interact_empty_switch");e&&(e.active=!0);const n=this.state.safeTubIndex===0?9.3:5.5;this.builtScene.bathWater.visible=!1,this.builtScene.bathWater.position.set(10.75,Je+.14,n),this.builtScene.prisonPlanks.rotation.set(0,0,0),this.builtScene.prisonPlanks.position.set(16.3,Je-.04,0);const i=this.builtScene.doorVisuals.get("start_room_door");if(i){i.def.isOpen=!1,i.targetAngle=0,i.currentAngle=0,i.pivot.rotation.y=0;const r=this.world.walls.find(o=>o.id===i.def.wallId);r&&(r.solid=!0);const a=this.world.interactables.find(o=>o.doorId==="start_room_door");a&&(a.label=`${i.def.label} 열기`)}this.player.hp=this.state.hp,this.player.stamina=100,this.player.exhausted=!1,this.player.hasExitedStartRoom=!1,this.player.resetPosition(xs),this.lastSafePos={...xs},this.syncCameraToPlayer(),this.hud.showDayIntro(this.state.day,t),this.dayIntroTimer!==null&&window.clearTimeout(this.dayIntroTimer),this.dayIntroTimer=window.setTimeout(()=>{this.finishDayIntro()},1500)}finishDayIntro(){this.phase==="DAY_INTRO"&&(this.dayIntroTimer!==null&&(window.clearTimeout(this.dayIntroTimer),this.dayIntroTimer=null),this.phase="PLAYING",this.hud.hideDayIntro(),this.input.setEnabled(!0),this.syncWorldItemsVisuals(),this.hud.showToast(this.state.day===1?"문을 열면 형진할매가 깨어난다.":`DAY ${this.state.day}`,2800))}syncWorldItemsVisuals(){for(const t of this.world.items){const e=this.builtScene.itemMeshes.get(t.id);e&&(e.position.set(t.x,t.y,t.z),e.visible=t.visible&&!t.pickedUp);const n=this.world.interactables.find(i=>i.id===`pickup_${t.id}`);n&&(n.worldPos={x:t.x,y:t.y,z:t.z},n.active=t.visible&&!t.pickedUp)}}getSafeDropPosition(){const t=-Math.sin(this.player.yaw),e=-Math.cos(this.player.yaw),n=this.player.pos.x+t*.55,i=this.player.pos.z+e*.55,r=gi(n,i,.24,this.player.pos.y,this.world.walls);return{x:r.x,y:this.player.pos.y,z:r.z}}getNavOptions(){return{blockGrannyBedroom:this.state.isGrannyRoomHeated(),allowPrisonBridge:this.state.prisonBridgeLocked}}alertGrannyNoise(t,e){this.granny.hearNoise(t,e,this.getNavOptions())&&this.elapsed-this.lastGruntTime>=2.2&&(this.lastGruntTime=this.elapsed,this.sound.playGrannyAlertGrunt())}handleDropHoldStart(){this.phase!=="PLAYING"||this.hud.isModalOpen()||!this.state.heldItem||this.thrownItem.isActive()||(this.sound.unlock(),this.throwHoldActive=!0,this.throwHoldElapsed=0)}handleDropHoldEnd(){if(!this.throwHoldActive)return;const t=this.throwHoldElapsed;if(this.throwHoldActive=!1,this.throwHoldElapsed=0,t<.22){this.handleDropItem();return}const e=Math.min(1,.25+(t-.22)/.78);this.launchHeldItemThrow(e)}handleDropItem(){if(this.phase!=="PLAYING"||this.hud.isModalOpen())return;this.sound.unlock();const t=this.getSafeDropPosition(),e=this.state.dropHeldItem(t,this.world.items);e.droppedItem&&(this.heldItemView.setHeldItem(null),this.sound.playItemDrop(),this.alertGrannyNoise(t,10),this.teacherPark.isPlayerInsideStorage(t)&&(this.madeLoudNoiseInStorage=!0),this.syncWorldItemsVisuals(),this.hud.showToast(`${vn[e.droppedItem]} 내려놓음`,1800))}launchHeldItemThrow(t){if(this.phase!=="PLAYING"||this.hud.isModalOpen()||!this.state.heldItem||this.thrownItem.isActive())return;this.sound.unlock();const e=this.state.heldItem;this.state.heldItem=null,this.heldItemView.setHeldItem(null);const n=new B(0,0,-1).applyQuaternion(this.camera.quaternion);this.thrownItem.launch(e,{x:this.camera.position.x,y:this.camera.position.y,z:this.camera.position.z},{x:n.x,y:n.y,z:n.z},t),this.sound.playItemThrow()}handleUseNeedle(){if(this.phase!=="PLAYING"||this.hud.isModalOpen()||this.state.heldItem!=="needle"||this.needleProjectile.isActive())return;if(this.state.needleCooldownSec>0){this.sound.playUiTap(),this.hud.showToast("바늘 재사용 대기 중입니다.",1800);return}this.sound.unlock(),this.sound.playNeedleShoot(),this.teacherPark.isPlayerInsideStorage(this.player.pos)&&(this.madeLoudNoiseInStorage=!0),this.state.heldItem=null,this.heldItemView.setHeldItem(null);const t=new B(0,0,-1).applyQuaternion(this.camera.quaternion);this.needleProjectile.fire({x:this.camera.position.x,y:this.camera.position.y-.06,z:this.camera.position.z},{x:t.x,y:t.y,z:t.z})}handlePlaceTrap(){if(this.phase!=="PLAYING"||this.hud.isModalOpen())return;this.sound.unlock();const t=this.player.placeTrap(this.world.walls);if(!t){this.hud.showToast("더 이상 덫이 없다.",1800);return}const e=v0(this.builtScene.textures);e.position.set(t.x,t.y,t.z),this.builtScene.trapsGroup.add(e),this.sound.playTrapPlace(),this.hud.showToast(`덫 설치 (${this.player.trapsRemaining}/${Hi})`,1800)}applyElectricBlanketTemp(t){const e=this.state.setElectricBlanketTemp(t);this.sound.playThermostatConfirm(e==="ACTIVATED"),e==="ACTIVATED"?this.hud.showToast("69°C 설정 — 45초간 할머니 접근 차단",3200):e==="OVERHEAT"?this.hud.showToast(`${t}°C 과열로 차단되었다.`,2400):this.hud.showToast(`${t}°C — 온도가 부족하다.`,2200)}beginDeathSequence(t,e,n){this.phase==="DYING"||this.phase==="GAME_OVER"||(this.phase="DYING",this.throwHoldActive=!1,this.throwHoldElapsed=0,this.teacherKnockback=null,this.input.setEnabled(!1),this.deathSeq={kind:t,elapsed:0,duration:e,cause:n})}completeDeathSequence(t){this.deathSeq=null,this.hud.showJumpscare(!1);const e=this.state.advanceDayOrGameOver(t,this.lastSafePos,this.world.items);if(this.pendingNeedleCooldownOnPickup=!1,this.syncWorldItemsVisuals(),e==="GAME_OVER"){this.phase="GAME_OVER",this.hud.showGameOver(t);return}this.beginDayIntro(t)}openDoorById(t,e=!1){const n=this.builtScene.doorVisuals.get(t);if(!n||n.def.isOpen)return;n.def.isOpen=!0,n.targetAngle=n.def.openDir*(Math.PI*.48);const i=this.world.walls.find(a=>a.id===n.def.wallId);i&&(i.solid=!1);const r=this.world.interactables.find(a=>a.doorId===t);r&&(r.label=`${n.def.label} 닫기`),e||this.sound.playDoorCreak(!0)}handleInteract(){if(this.hud.isModalOpen())return;if(this.sound.unlock(),this.phase==="HIDING"){this.player.exitHiding(),this.granny.notifyPlayerExitedHide(),this.phase="PLAYING",this.sound.playHide(!1),this.hud.showToast("은신처에서 나왔다.",1600);return}if(this.phase!=="PLAYING"||!this.activeTarget||this.teacherKnockback)return;const t=this.activeTarget;if(t.kind==="door"&&t.doorId){const e=this.builtScene.doorVisuals.get(t.doorId);if(!e)return;e.def.isOpen=!e.def.isOpen,e.targetAngle=e.def.isOpen?e.def.openDir*(Math.PI*.48):0;const n=this.world.walls.find(r=>r.id===e.def.wallId);n&&(n.solid=!e.def.isOpen);const i=e.def.label;t.label=e.def.isOpen?`${i} 닫기`:`${i} 열기`,this.sound.playDoorCreak(e.def.isOpen);return}if(t.kind==="hide"&&t.hidingSpotId){if(t.hidingSpotId==="bath_tub_0"||t.hidingSpotId==="bath_tub_1"){const i=t.hidingSpotId==="bath_tub_0"?0:1;if(i!==this.state.safeTubIndex){const r=i===0?5.5:9.3;this.sound.playWaterFill(),this.builtScene.bathWater.visible=!0,this.builtScene.bathWater.position.set(10.75,Je+.14,r),this.hud.showToast("검은 핏물이 차오른다...!",2e3),this.beginDeathSequence("drown",2,"핏물이 차오른 욕조에 빠졌다.");return}}const e=this.world.hidingSpots.find(i=>i.id===t.hidingSpotId);if(!e)return;const n=this.granny.notifyPlayerEnteredHide(e.id,this.player.pos,this.world.walls);this.player.enterHiding(e),this.input.setTouchSprintMode(!1),this.throwHoldActive=!1,this.throwHoldElapsed=0,this.phase="HIDING",this.sound.playHide(!0),this.hud.showToast(n?"들킨 채로 숨었다!":e.type==="bed"?"침대 아래에 숨었다.":e.type==="tub"?"욕조 안에 몸을 숙였다.":"문 틈 사이로 밖을 살핀다.",2400);return}if(t.kind==="note"){this.sound.playUiTap(),this.input.setEnabled(!1),this.hud.openDeskNote();return}if(t.kind==="dresser"){if(this.state.dresserOpened){this.hud.showToast("서랍은 이미 열려 있다.",1800);return}this.state.dresserOpened=!0,this.dresserTargetZ=.34,t.active=!1;const e=this.world.items.find(n=>n.id==="key1");e&&(e.visible=!0,this.syncWorldItemsVisuals()),this.sound.playDoorCreak(!0),this.hud.showToast("[열쇠 1]을 발견했다!",2600);return}if(t.kind==="prison_keypad"){if(this.state.prisonBridgeLocked){this.hud.showToast("이미 해제되어 있다.",1800);return}this.sound.playUiTap(),this.input.setEnabled(!1),this.keypad.open();return}if(t.kind==="vase"){if(this.state.vaseBroken)return;this.state.vaseBroken=!0,t.active=!1,this.builtScene.vaseIntact.visible=!1,this.builtScene.vaseShards.visible=!0;const e=this.world.items.find(n=>n.id==="needle");e&&(e.visible=!0,this.syncWorldItemsVisuals()),this.sound.playVaseShatter(),this.alertGrannyNoise(t.worldPos,20),this.hud.showToast("꽃병이 깨지며 [바늘]이 나왔다!",2800);return}if(t.kind==="recover_needle"){if(this.granny.recoverNeedle()){this.grannyVisual.setStuckNeedleVisible(!1),this.state.heldItem&&this.state.heldItem!=="needle"&&this.state.dropHeldItem(this.getSafeDropPosition(),this.world.items);const e=this.world.items.find(n=>n.id==="needle");e&&(e.pickedUp=!0,e.visible=!1),this.state.heldItem="needle",this.pendingNeedleCooldownOnPickup=!1,this.state.startNeedleRecoveryCooldown(),this.heldItemView.setHeldItem("needle"),this.syncWorldItemsVisuals(),this.sound.playItemPickup(),this.hud.showToast("바늘 회수! (재사용 대기 1분 30초)",3e3)}return}if(t.kind==="kitchen_knife"){this.sound.playKnifeCut(),this.hud.flashDamage();const{died:e}=this.state.applyDamage(1);this.player.hp=this.state.hp,e?this.beginDeathSequence("hp",1.1,"주방 칼에 손을 베여 쓰러졌다."):this.hud.showToast(`식칼에 베였다 (${this.state.hp}/${vs})`,2200);return}if(t.kind==="kitchen_sink"){this.state.heldItem==="key1"?(this.state.heldItem=null,this.heldItemView.setHeldItem(null),this.startEnding2()):(this.sound.playUiTap(),this.hud.showToast("물기가 고인 낡은 씽크대다.",2200));return}if(t.kind==="electric_blanket"){this.sound.playUiTap(),this.input.setEnabled(!1),this.thermostat.open();return}if(t.kind==="light_switch"){t.active=!1,this.builtScene.emptyBulbMat.color.setHex(16774354),this.builtScene.emptyRoomLight.intensity=2.4,this.sound.playButtonClick(),this.sound.playSpiderScreech(),this.hud.showToast("천장에서 거미가 떨어진다!!",1500),this.beginDeathSequence("spider",1.45,"공실 불을 켰다가 떨어진 거미에 당했다.");return}if(t.kind==="crt_tv"){this.state.tvActive=!this.state.tvActive,this.state.tvActive?this.alertGrannyNoise({x:-2,y:0,z:-9.8},24):this.state.tvCooldownSec=6,this.builtScene.tvStatic.setActive(this.state.tvActive),this.sound.setTvStaticVolume(this.state.tvActive,1),this.hud.showToast(this.state.tvActive?"TV가 켜지며 소리가 울린다!":"TV를 껐다.",2200);return}if(t.kind==="teddy_bear"){if(this.state.teddyPushed){this.hud.showToast("이미 확인한 자리다.",1800);return}this.state.teddyPushed=!0,t.active=!1,this.teddyTargetX=-1.75;const e=this.world.items.find(n=>n.id==="key2");e&&(e.visible=!0,this.syncWorldItemsVisuals()),this.sound.playTeddySlide(),this.hud.showToast("[열쇠 2]를 발견했다!",2600);return}if(t.kind==="lockbox"){const e=this.state.tryInsertLockboxKey(this.world.items);e.status==="INSERTED_ONE"?(this.heldItemView.setHeldItem(this.state.heldItem),this.sound.playLockboxUnlock(),this.state.lockboxKey1&&this.builtScene.lockboxLed1Mat.color.setHex(3855454),this.state.lockboxKey2&&this.builtScene.lockboxLed2Mat.color.setHex(3855454),this.hud.showToast(`${vn[e.insertedKey]} 장착 완료`,2400)):e.status==="UNLOCKED_CAR_KEY"?(this.heldItemView.setHeldItem(this.state.heldItem),this.sound.playLockboxUnlock(),this.builtScene.lockboxLed1Mat.color.setHex(3855454),this.builtScene.lockboxLed2Mat.color.setHex(3855454),this.syncWorldItemsVisuals(),this.hud.showToast("[차키]가 나왔다!",2800)):e.status==="ALREADY_DONE"?this.hud.showToast("이미 열려 있다.",1800):(this.sound.playUiTap(),this.hud.showToast("열쇠 1과 열쇠 2가 필요하다.",2200));return}if(t.kind==="car_ignition"){this.state.carKeyInserted?this.state.waterLoaded?this.startEnding1():(this.sound.playUiTap(),this.hud.showToast("트렁크에 [물통]을 실어야 한다.",2200)):this.state.heldItem==="car_key"?(this.state.carKeyInserted=!0,this.state.heldItem=null,this.heldItemView.setHeldItem(null),this.builtScene.carHeadlightMat.color.setHex(16773567),this.sound.playLockboxUnlock(),this.hud.showToast(this.state.waterLoaded?"시동 준비 완료!":"차키 장착 완료 (물통 필요)",2600)):(this.sound.playUiTap(),this.hud.showToast("[차키]가 필요하다.",2e3));return}if(t.kind==="car_trunk"){if(this.state.waterLoaded){this.hud.showToast("물통이 실려 있다.",1800);return}this.state.heldItem==="water_jug"?(this.state.waterLoaded=!0,this.state.heldItem=null,this.heldItemView.setHeldItem(null),this.builtScene.carTrunkPivot.rotation.z=-.68,this.sound.playButtonClick(),this.hud.showToast(this.state.carKeyInserted?"물통 적재 완료! 이제 시동을 켜라.":"물통 적재 완료!",2600)):(this.sound.playUiTap(),this.hud.showToast("[물통]이 필요하다.",2e3));return}if(t.kind==="pickup"&&t.itemId){const e=this.getSafeDropPosition(),n=this.state.pickupItem(t.itemId,e,this.world.items);if(!n.picked)return;this.heldItemView.setHeldItem(this.state.heldItem),t.itemId==="needle"&&this.pendingNeedleCooldownOnPickup&&(this.pendingNeedleCooldownOnPickup=!1,this.state.startNeedleRecoveryCooldown()),n.swappedFrom?(this.sound.playItemDrop(),this.alertGrannyNoise(e,10),this.teacherPark.isPlayerInsideStorage(e)&&(this.madeLoudNoiseInStorage=!0)):this.sound.playItemPickup(),t.itemId==="needle"&&this.state.needleCooldownSec>0?this.hud.showToast("바늘 회수 (재사용 대기 1분 30초)",2600):this.hud.showToast(`[${vn[t.itemId]}] 획득`,2e3),this.syncWorldItemsVisuals()}}findTargetedInteractable(){if(this.phase!=="PLAYING"||this.teacherKnockback)return null;const t=this.camera.position,e=new B(0,0,-1).applyQuaternion(this.camera.quaternion),n=this.world.walls.filter(a=>!a.id?.startsWith("furniture_"));let i=null,r=-1/0;for(const a of this.world.interactables){if(a.active===!1)continue;const o=a.radius??1.75,l=a.worldPos.x-t.x,h=a.worldPos.y-t.y,c=a.worldPos.z-t.z,d=Math.hypot(l,h,c);if(d>o||d<.12)continue;const p=(l*e.x+h*e.y+c*e.z)/d;let g=a.kind==="hide"&&!!a.hidingSpotId?.includes("bed")?d<1.6?.42:.62:d<1.15?.54:.72;if(a.kind==="dresser"){if(e.y>=-.14)continue;g=Math.max(g,.88)}if(p<g)continue;const _=a.doorId?this.builtScene.doorVisuals.get(a.doorId)?.def.wallId:void 0,m=_?n.filter(S=>S.id!==_):n;if(!Zi({x:t.x,y:t.y,z:t.z},a.worldPos,m))continue;const E=a.kind==="door"?.18:0,b=p*2-d*.25+E;b>r&&(r=b,i=a)}if(this.granny.state==="TRAPPED"&&this.granny.hasStuckNeedle){const a={x:this.granny.pos.x,y:this.granny.pos.y+1.25,z:this.granny.pos.z},o=a.x-t.x,l=a.y-t.y,h=a.z-t.z,c=Math.hypot(o,l,h);if(c>=.15&&c<=2.2){const d=(o*e.x+l*e.y+h*e.z)/c;d>=.55&&Zi({x:t.x,y:t.y,z:t.z},a,n)&&d*2.15-c*.2>r&&(i={id:"recover_granny_needle",kind:"recover_needle",label:"바늘 회수",worldPos:a})}}return i&&(i.id==="interact_kitchen_sink"?i.label=this.state.heldItem==="key1"?"열쇠 1 던져넣기":"씽크대 확인":i.id==="interact_car_ignition"?i.label=this.state.carKeyInserted&&this.state.waterLoaded?"시동 켜기":this.state.carKeyInserted?"트렁크 적재 필요":this.state.heldItem==="car_key"?"차키 꽂기":"운전석 확인":i.id==="interact_car_trunk"&&(i.label=this.state.waterLoaded?"트렁크 확인":this.state.heldItem==="water_jug"?"물통 싣기":"트렁크 확인")),i}syncCameraToPlayer(){const t=this.player.getCameraPose();this.camera.position.set(t.pos.x,t.pos.y,t.pos.z),this.camera.rotation.y=t.yaw,this.camera.rotation.x=t.pitch,this.camera.rotation.z=this.bambooShakeTimer>0?Math.sin(this.bambooShakeTimer*44)*.14*(this.bambooShakeTimer/.68):0,this.builtScene.updateVisibilityForPlayer(this.player.pos.x,this.player.pos.y,this.player.pos.z)}updateDoorsAndProps(t){for(const n of this.builtScene.doorVisuals.values()){const i=n.targetAngle-n.currentAngle;Math.abs(i)<.002?n.currentAngle=n.targetAngle:n.currentAngle+=i*Math.min(1,t*7.5),n.pivot.rotation.y=n.currentAngle}this.builtScene.dresserDrawer.position.z+=(this.dresserTargetZ-this.builtScene.dresserDrawer.position.z)*Math.min(1,t*7),this.builtScene.teddyGroup.position.x+=(this.teddyTargetX-this.builtScene.teddyGroup.position.x)*Math.min(1,t*6);for(const n of this.world.items){if(!n.visible||n.pickedUp)continue;const i=this.builtScene.itemMeshes.get(n.id);i&&(i.position.y=n.y+Math.sin(this.elapsed*2.8)*.04,i.rotation.y=this.elapsed*1.1)}this.state.isGrannyRoomHeated()?(this.builtScene.blanketHeatLight.intensity=1.8+Math.sin(this.elapsed*4)*.3,this.builtScene.blanketMat.emissive.setHex(9185288),this.builtScene.blanketMat.emissiveIntensity=.65):(this.builtScene.blanketHeatLight.intensity=.75,this.builtScene.blanketMat.emissive.setHex(0))}updateDeathSequence(t){if(!this.deathSeq)return;this.deathSeq.elapsed+=t;const e=Math.min(1,this.deathSeq.elapsed/this.deathSeq.duration);if(this.deathSeq.kind==="pit")this.builtScene.prisonPlanks.rotation.x=e*.85,this.builtScene.prisonPlanks.position.y=Je-.04-e*2.6,this.camera.position.y=Je+1.62-e*3.1,this.camera.rotation.x=-.35-e*.6;else if(this.deathSeq.kind==="drown"){const n=this.state.safeTubIndex===0?9.3:5.5;this.camera.position.set(10.75,Je+.55-e*.25,n),this.camera.rotation.x=.28,this.builtScene.bathWater.position.y=Je+.14+e*.52}else if(this.deathSeq.kind==="spider"){const n=this.camera.position.y-.1,i=3.25;this.builtScene.spiderRig.position.set(this.camera.position.x,i+(n-i)*Math.min(1,e*1.4),this.camera.position.z-.6),this.camera.rotation.x=.2+Math.sin(e*25)*.06}else this.deathSeq.kind!=="granny"&&(this.camera.rotation.x=-.45*e);this.deathSeq.elapsed>=this.deathSeq.duration&&this.completeDeathSequence(this.deathSeq.cause)}updateLivingRoomTv(t){if(this.builtScene.tvStatic.update(t),this.phase!=="PLAYING")return;const e=Math.hypot(this.player.pos.x- -2,this.player.pos.y-0,this.player.pos.z- -9.8);if(!this.state.tvActive&&this.state.tvCooldownSec<=0&&e<4)this.state.tvActive=!0,this.builtScene.tvStatic.setActive(!0),this.sound.setTvStaticVolume(!0,1),this.alertGrannyNoise({x:-2,y:0,z:-9.8},24),this.hud.showToast("TV가 켜지며 소리가 울린다!",2600);else if(this.state.tvActive){const n=Math.max(0,1-e/14);this.sound.setTvStaticVolume(!0,n)}}updateTeacherKnockback(t){const e=this.teacherKnockback;if(!e)return;e.elapsed+=t;const n=Math.min(1,e.elapsed/e.duration);let i,r;if(n<=.55){const o=n/.55,l=o*o*(3-2*o);i=e.startPos.x+(zi.x-e.startPos.x)*l,r=e.startPos.z+(zi.z-e.startPos.z)*l}else{const o=(n-.55)/.45,l=o*o*(3-2*o);i=zi.x+(Gi.x-zi.x)*l,r=zi.z+(Gi.z-zi.z)*l}this.player.pos={x:i,y:Te,z:r};let a=Math.PI-this.player.yaw;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;this.player.yaw+=a*Math.min(1,t*8),this.player.pitch*=Math.max(0,1-t*8),n>=1&&(this.player.pos={...Gi},this.player.yaw=Math.PI,this.player.pitch=0,this.lastSafePos={...Gi},this.teacherKnockback=null)}renderIfReady(t){if(!this.isSoftwareRenderer){this.renderer.render(this.scene,this.camera);return}this.renderAccumulator+=t,this.renderAccumulator>=.066&&(this.renderAccumulator=0,this.renderer.render(this.scene,this.camera))}loop=t=>{this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.1,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t,this.elapsed+=e;const n=Math.sin(this.elapsed*19)*Math.sin(this.elapsed*7.3)>.9?2.1:2.9;this.builtScene.hallLampLight.intensity=n;const i=Math.sin(this.elapsed*23)>.88?1.9:2.5;if(this.builtScene.bathLight.intensity=i,this.updateDoorsAndProps(e),this.updateLivingRoomTv(e),this.phase==="DYING"){this.updateDeathSequence(e),this.renderIfReady(e);return}if(this.phase==="ENDING_1"||this.phase==="ENDING_2"){const r=this.cutscene.update(e,this.camera,this.builtScene,this.grannyVisual,this.sound);r.toast&&this.hud.setCutsceneCaption(r.toast),r.finished==="ENDING_1"?(this.sound.playEndingStinger(1,this.customEnding1AudioUrl),this.hud.showEnding(1,"탈출 성공... 하지만 끝나지 않았다","지하실 차고 문을 뚫고 달아났지만, 뒤에서 형진할매가 끝까지 쫓아온다!",this.ending1ImageSrc)):r.finished==="ENDING_2"&&(this.sound.playEndingStinger(2,this.customEnding2AudioUrl),this.hud.showEnding(2,"씽크대 엔딩 — 자업자득","열쇠 1을 던지자 분노한 형진할매가 씽크대를 부수다 손을 다쳐 주저앉았다!",this.ending2ImageSrc)),this.renderIfReady(e);return}if((this.phase==="PLAYING"||this.phase==="HIDING")&&!this.hud.isModalOpen()){this.state.tickTimers(e)&&this.hud.showToast("전기장판이 식었다! (69°C 재설정 필요)",2600),this.throwHoldActive&&(!this.state.heldItem||this.phase!=="PLAYING"?(this.throwHoldActive=!1,this.throwHoldElapsed=0):this.throwHoldElapsed=Math.min(1.1,this.throwHoldElapsed+e));const a=this.throwHoldActive&&this.throwHoldElapsed>=.22?Math.min(1,(this.throwHoldElapsed-.22)/.78):0,o=this.input.getKeyboardTurnInput();o!==0&&this.player.applyLookDelta(o*2.1*e,0),this.teacherKnockback&&this.updateTeacherKnockback(e);const l=this.input.getMovementInput(),h=this.teacherKnockback?{forward:0,strafe:0,wantFast:!1}:l,c=this.player.update(e,h,this.world.walls,this.world.ramps),d=this.player.pos.x>=13.8&&this.player.pos.x<=18.8&&Math.abs(this.player.pos.z)<4.2;if(!this.teacherKnockback&&(this.player.pos.y>=3.8&&!d||this.player.pos.y<3.5)&&(this.lastSafePos={...this.player.pos}),this.phase==="PLAYING"&&!this.state.prisonBridgeLocked&&this.player.pos.y>3.5&&this.player.pos.x>14.3&&this.player.pos.x<18.3&&Math.abs(this.player.pos.z)<4){this.sound.playWoodSnap(),this.hud.showToast("바닥 나무가 부러지며 아래로 떨어진다!!",1400),this.beginDeathSequence("pit",1.35,"비밀번호를 입력하지 않아 감옥 앞 부서진 나무 바닥으로 떨어졌다."),this.renderIfReady(e);return}c.stepped&&(c.creakedStairs?(this.sound.playWoodCreak(),this.alertGrannyNoise(this.player.pos,14.5)):(this.sound.playFootstep(c.fastStep),this.alertGrannyNoise(this.player.pos,c.fastStep?16:6))),c.justExitedStartRoom&&(this.sound.playEerieCue(),this.granny.wakeUp({x:0,y:Je,z:0},this.getNavOptions()),this.hud.showToast("아래층에서 발소리가 울리기 시작했다!",3200)),this.bambooShakeTimer>0&&(this.bambooShakeTimer=Math.max(0,this.bambooShakeTimer-e));const p=this.player.pos.y<=.35;this.knifeGauntlet.setVisible(p),this.teacherPark.setVisible(p);const f=this.knifeGauntlet.update(e,this.player.pos,this.phase==="PLAYING"&&!this.teacherKnockback);if(f.whooshed&&this.phase==="PLAYING"&&this.sound.playKnifeWhoosh(),f.hitPlayer&&this.phase==="PLAYING"){this.sound.playKnifeCut(),this.hud.flashDamage();const{died:w}=this.state.applyDamage(1);if(this.player.hp=this.state.hp,w){this.beginDeathSequence("hp",1.1,"지하 칼 방에서 날아오는 칼에 쓰러졌다."),this.renderIfReady(e);return}this.hud.showToast(`칼에 스쳤다 (${this.state.hp}/${vs})`,2200)}const g=this.teacherPark.update(e,{playerPos:this.player.pos,playerSprinting:this.player.sprinting,madeLoudNoiseInStorage:this.madeLoudNoiseInStorage});if(this.madeLoudNoiseInStorage=!1,g.snored&&p){const w=Math.hypot(this.player.pos.x-Wi.x,this.player.pos.z-Wi.z);this.sound.playSnore(Math.max(0,1-w/13))}if(g.justWoke){this.sound.playBambooSlap(this.customTeacherAudioUrl),this.bambooShakeTimer=.68,this.openDoorById("storage_door",!0);let w=!1;if(this.state.heldItem==="water_jug"){const A=this.world.items.find(U=>U.id==="water_jug");A&&(A.x=16.8,A.y=Te+.95,A.z=15.2,A.visible=!0,A.pickedUp=!1),this.state.heldItem=null,this.heldItemView.setHeldItem(null),this.syncWorldItemsVisuals(),w=!0}g.ejectPlayer&&(this.teacherKnockback={elapsed:0,duration:.68,startPos:{...this.player.pos},droppedJug:w},this.input.setTouchSprintMode(!1)),this.granny.state==="DORMANT"?this.granny.wakeUp(Gi,this.getNavOptions()):this.alertGrannyNoise(Gi,40),this.hud.showToast(w?"박연구 선생님이 깨어나 물통을 빼앗기고 밀려났다!":"박연구 선생님이 깨어나 문 밖으로 밀어냈다!",3200)}const _=this.thrownItem.update(e,this.world.walls,this.world.ramps);if(_){const w=this.world.items.find(U=>U.id===_.itemId);w&&(w.x=_.pos.x,w.y=_.pos.y+.14,w.z=_.pos.z,w.visible=!0,w.pickedUp=!1),this.syncWorldItemsVisuals();const A=Math.hypot(_.pos.x-this.player.pos.x,_.pos.y-this.player.pos.y,_.pos.z-this.player.pos.z);this.sound.playItemImpact(Math.max(.25,1-A/20)),this.alertGrannyNoise(_.pos,28),this.teacherPark.isPlayerInsideStorage(_.pos)&&(this.madeLoudNoiseInStorage=!0),this.hud.showToast(`${vn[_.itemId]}이(가) 떨어져 큰 소리가 났다!`,2200)}const m=this.needleProjectile.update(e,this.world.walls,this.granny.pos,this.granny.state!=="DORMANT"&&this.granny.state!=="STUNNED");if(m.outcome==="HIT_GRANNY")this.granny.applyNeedleHit(),this.grannyVisual.setStuckNeedleVisible(!0),this.sound.playNeedleHit(),this.hud.showToast("명중! 형진할매 30초 기절",3e3);else if(m.outcome==="MISSED"){const w=this.world.items.find(A=>A.id==="needle");w&&(w.x=m.impactPos.x,w.y=m.impactPos.y,w.z=m.impactPos.z,w.visible=!0,w.pickedUp=!1),this.pendingNeedleCooldownOnPickup=!0,this.syncWorldItemsVisuals(),this.sound.playNeedleMiss(),this.hud.showToast("빗나갔다! 떨어진 바늘을 다시 주울 수 있다.",2600)}const u=this.granny.update(e,{playerPos:this.player.pos,playerHidingSpotId:this.player.hidingSpot?.id??null,playerHidingPos:this.player.hidingSpot?.interactPos??null,walls:this.world.walls,ramps:this.world.ramps,doors:this.world.doors,traps:this.player.placedTraps,grannyRoomHeated:this.state.isGrannyRoomHeated(),prisonBridgeLocked:this.state.prisonBridgeLocked});u.nearDoorId&&this.openDoorById(u.nearDoorId),u.steppedTrapId&&(this.sound.playTrapSnap(),this.hud.showToast(this.granny.hasStuckNeedle?"형진할매가 덫에 걸렸다! 지금 바늘을 회수할 수 있다!":"형진할매가 덫을 밟았다! (10초)",3200)),u.blockedByHeat&&(this.sound.playGrannyHeatRecoil(),this.hud.showToast("열기 때문에 할머니가 뒷걸음질쳤다!",2600));const E=Math.hypot(this.granny.pos.x-this.player.pos.x,(this.granny.pos.y-this.player.pos.y)*1.4,this.granny.pos.z-this.player.pos.z);if(u.stepped){const w=Math.max(0,1-E/18);this.sound.playGrannyFootstep(w)}if(this.grannyVisual.root.visible=this.granny.state!=="DORMANT"&&Math.abs(this.granny.pos.y-this.player.pos.y)<4.5,this.grannyVisual.setStuckNeedleVisible(this.granny.hasStuckNeedle),this.grannyVisual.update(e,this.granny.pos,this.granny.yaw,this.granny.state,u.currentSpeed),u.caughtPlayer){this.hud.showJumpscare(!0),this.sound.playGrannyJumpscare(this.customJumpscareAudioUrl),this.beginDeathSequence("granny",1.35,"형진할매에게 붙잡혔다."),this.renderIfReady(e);return}this.player.exhausted&&this.input.isTouchSprintToggled()&&this.input.setTouchSprintMode(!1);const b=Math.hypot(h.forward,h.strafe)>.08&&this.phase==="PLAYING";this.heldItemView.setHeldItem(this.phase==="HIDING"?null:this.state.heldItem),this.heldItemView.update(this.player.headBobPhase,b,a),this.sound.updateHidingHeartbeat(e,this.phase==="HIDING"),this.syncCameraToPlayer(),this.activeTarget=this.findTargetedInteractable();const S=d0(this.player.pos),L=this.granny.state==="CHASE"||this.granny.state!=="DORMANT"&&this.granny.state!=="STUNNED"&&this.granny.state!=="TRAPPED"&&E<10.5?Math.max(.18,Math.min(.85,(11-E)/9)):0;this.hud.update({day:this.state.day,hp:this.state.hp,maxHp:vs,stamina:this.player.stamina,sprinting:this.player.sprinting,sprintSelected:this.input.isFastWalkWanted(),exhausted:this.player.exhausted,noiseLevel:c.creakedStairs||this.state.tvActive?"loud":this.player.noiseLevel,heldItem:this.state.heldItem,heldItemLabel:this.state.getHeldItemLabel(),hasHeldItem:this.state.heldItem!==null,throwCharge:a,trapsRemaining:this.player.trapsRemaining,maxTraps:Hi,heatTimerSec:this.state.electricBlanketTimerSec,grannyTrapSec:this.granny.trapTimer,grannyStunSec:this.granny.stunTimer,needleCooldownSec:this.state.needleCooldownSec,grannyDanger:L,canFireNeedle:this.phase==="PLAYING"&&this.state.heldItem==="needle"&&this.state.needleCooldownSec<=0,inBloodyBathroom:S==="bathroom_2f",hidingMode:this.player.hidingSpot?.type??"none",interactLabel:this.activeTarget?.label??null})}else this.phase==="TITLE"&&(this.camera.rotation.y=Math.sin(this.elapsed*.25)*.22,this.camera.rotation.x=-.05+Math.sin(this.elapsed*.18)*.03);this.renderIfReady(e)};startEnding1(){this.phase==="ENDING_1"||this.phase==="ENDING_2"||(this.phase="ENDING_1",this.input.setEnabled(!1),this.input.setTouchSprintMode(!1),this.sound.setTvStaticVolume(!1),this.sound.updateHidingHeartbeat(0,!1),this.needleProjectile.clear(),this.thrownItem.clear(),this.heldItemView.setHeldItem(null),this.hud.showJumpscare(!1),this.knifeGauntlet.setVisible(!1),this.teacherPark.setVisible(!1),this.granny.resetForNewDay(!0),this.cutscene.startEnding1(this.builtScene,this.grannyVisual,this.sound),this.hud.startCutsceneUi("시동을 켰다! 지하실 차고 문이 열리기 시작한다!"))}startEnding2(){this.phase==="ENDING_1"||this.phase==="ENDING_2"||(this.phase="ENDING_2",this.input.setEnabled(!1),this.input.setTouchSprintMode(!1),this.sound.setTvStaticVolume(!1),this.sound.updateHidingHeartbeat(0,!1),this.needleProjectile.clear(),this.thrownItem.clear(),this.heldItemView.setHeldItem(null),this.hud.showJumpscare(!1),this.knifeGauntlet.setVisible(!1),this.teacherPark.setVisible(!1),this.granny.resetForNewDay(!0),this.cutscene.startEnding2(this.builtScene,this.grannyVisual,this.sound),this.hud.startCutsceneUi("열쇠 1을 주방 씽크대에 던져넣었다..."))}applyDevSceneFromUrl(){}destroy(){cancelAnimationFrame(this.rafId),this.needleProjectile.clear(),this.thrownItem.clear(),this.heldItemView.dispose(),this.knifeGauntlet.dispose(),this.teacherPark.dispose(),this.grannyVisual.dispose(),this.builtScene.dispose(),this.renderer.dispose()}}window.addEventListener("DOMContentLoaded",()=>{window.__HJ_GAME__=new G0});
