(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ra="174",kl=0,qa=1,Gl=2,il=1,Vl=2,yn=3,On=0,Ne=1,hn=2,Un=0,wi=1,Za=2,Ka=3,$a=4,Hl=5,Jn=100,Wl=101,Xl=102,Yl=103,ql=104,Zl=200,Kl=201,$l=202,jl=203,kr=204,Gr=205,Jl=206,Ql=207,tc=208,ec=209,nc=210,ic=211,sc=212,rc=213,ac=214,Vr=0,Hr=1,Wr=2,Ci=3,Xr=4,Yr=5,qr=6,Zr=7,Ca=0,oc=1,lc=2,Nn=0,cc=1,hc=2,dc=3,sl=4,uc=5,fc=6,pc=7,rl=300,Pi=301,Ii=302,Kr=303,$r=304,er=306,ss=1e3,ti=1001,jr=1002,on=1003,mc=1004,vs=1005,un=1006,rr=1007,ei=1008,wn=1009,al=1010,ol=1011,rs=1012,Pa=1013,ni=1014,Tn=1015,os=1016,Ia=1017,La=1018,Li=1020,ll=35902,cl=1021,hl=1022,an=1023,dl=1024,ul=1025,Ai=1026,Di=1027,fl=1028,Da=1029,pl=1030,Ua=1031,Na=1033,Hs=33776,Ws=33777,Xs=33778,Ys=33779,Jr=35840,Qr=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,ra=37808,aa=37809,oa=37810,la=37811,ca=37812,ha=37813,da=37814,ua=37815,fa=37816,pa=37817,ma=37818,ga=37819,_a=37820,xa=37821,qs=36492,va=36494,ya=36495,ml=36283,Sa=36284,Ma=36285,Ta=36286,gc=3200,_c=3201,gl=0,xc=1,Dn="",Re="srgb",Ui="srgb-linear",js="linear",ee="srgb",ai=7680,ja=519,vc=512,yc=513,Sc=514,_l=515,Mc=516,Tc=517,Ec=518,bc=519,Ea=35044,Ja="300 es",En=2e3,Js=2001;class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ar=Math.PI/180,Qs=180/Math.PI;function Fn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[i&255]+we[i>>8&255]+we[i>>16&255]+we[i>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function wc(i,t){return(i%t+t)%t}function or(i,t,e){return(1-e)*i+e*t}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,r,a,o,l,h){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],p=n[2],f=n[5],g=n[8],_=s[0],m=s[3],u=s[6],b=s[1],w=s[4],S=s[7],U=s[2],R=s[5],C=s[8];return r[0]=a*_+o*b+l*U,r[3]=a*m+o*w+l*R,r[6]=a*u+o*S+l*C,r[1]=h*_+c*b+d*U,r[4]=h*m+c*w+d*R,r[7]=h*u+c*S+d*C,r[2]=p*_+f*b+g*U,r[5]=p*m+f*w+g*R,r[8]=p*u+f*S+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,p=o*l-c*r,f=h*r-a*l,g=e*d+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*h-c*n)*_,t[2]=(o*n-s*a)*_,t[3]=p*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lr.makeScale(t,e)),this}rotate(t){return this.premultiply(lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lr=new Ot;function xl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function as(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ac(){const i=as("canvas");return i.style.display="block",i}const Qa={};function Kn(i){i in Qa||(Qa[i]=!0,console.warn(i))}function Rc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cc(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pc(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const to=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eo=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ic(){const i={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?js:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ui]:{primaries:t,whitePoint:n,transfer:js,toXYZ:to,fromXYZ:eo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:to,fromXYZ:eo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}const $t=Ic();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ri(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let oi;class Lc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{oi===void 0&&(oi=as("canvas")),oi.width=t.width,oi.height=t.height;const n=oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=oi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=as("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bn(e[n]/255)*255):e[n]=bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Dc=0;class Fa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cr(s[a].image)):r.push(cr(s[a]))}else r=cr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function cr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uc=0;class Ce extends Fi{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,n=ti,s=ti,r=un,a=ei,o=an,l=wn,h=Ce.DEFAULT_ANISOTROPY,c=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uc++}),this.uuid=Fn(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=rl;Ce.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,s=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,h=l[0],c=l[4],d=l[8],p=l[1],f=l[5],g=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(c-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(h+1)/2,S=(f+1)/2,U=(u+1)/2,R=(c+p)/4,C=(d+_)/4,F=(g+m)/4;return w>S&&w>U?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=R/n,r=C/n):S>U?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=F/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=C/r,s=F/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-c)*(p-c));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-_)/b,this.z=(p-c)/b,this.w=Math.acos((h+f+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nc extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ce(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vl extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fc extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3];const p=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==p||h!==f||c!==g){let m=1-o;const u=l*p+h*f+c*g+d*_,b=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){const U=Math.sqrt(w),R=Math.atan2(U,u*b);m=Math.sin(m*R)/U,o=Math.sin(o*R)/U}const S=o*b;if(l=l*m+p*S,h=h*m+f*S,c=c*m+g*S,d=d*m+_*S,m===1-o){const U=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=U,h*=U,c*=U,d*=U}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+c*d+l*f-h*p,t[e+1]=l*g+c*p+h*d-o*f,t[e+2]=h*g+c*f+o*p-l*d,t[e+3]=c*g-o*d-l*p-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),d=o(r/2),p=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*c*d+h*f*g,this._y=h*f*d-p*c*g,this._z=h*c*g+p*f*d,this._w=h*c*d-p*f*g;break;case"YXZ":this._x=p*c*d+h*f*g,this._y=h*f*d-p*c*g,this._z=h*c*g-p*f*d,this._w=h*c*d+p*f*g;break;case"ZXY":this._x=p*c*d-h*f*g,this._y=h*f*d+p*c*g,this._z=h*c*g+p*f*d,this._w=h*c*d-p*f*g;break;case"ZYX":this._x=p*c*d-h*f*g,this._y=h*f*d+p*c*g,this._z=h*c*g-p*f*d,this._w=h*c*d+p*f*g;break;case"YZX":this._x=p*c*d+h*f*g,this._y=h*f*d+p*c*g,this._z=h*c*g-p*f*d,this._w=h*c*d-p*f*g;break;case"XZY":this._x=p*c*d-h*f*g,this._y=h*f*d-p*c*g,this._z=h*c*g+p*f*d,this._w=h*c*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],p=n+o+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(no.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(no.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hr.copy(this).projectOnVector(t),this.sub(hr)}reflect(t){return this.sub(hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hr=new O,no=new ls;class cs{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(t.matrixWorld),this.union(ys)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),Ss.subVectors(this.max,Xi),li.subVectors(t.a,Xi),ci.subVectors(t.b,Xi),hi.subVectors(t.c,Xi),An.subVectors(ci,li),Rn.subVectors(hi,ci),Gn.subVectors(li,hi);let e=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-Gn.z,Gn.y,An.z,0,-An.x,Rn.z,0,-Rn.x,Gn.z,0,-Gn.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-Gn.y,Gn.x,0];return!dr(e,li,ci,hi,Ss)||(e=[1,0,0,0,1,0,0,0,1],!dr(e,li,ci,hi,Ss))?!1:(Ms.crossVectors(An,Rn),e=[Ms.x,Ms.y,Ms.z],dr(e,li,ci,hi,Ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mn=[new O,new O,new O,new O,new O,new O,new O,new O],en=new O,ys=new cs,li=new O,ci=new O,hi=new O,An=new O,Rn=new O,Gn=new O,Xi=new O,Ss=new O,Ms=new O,Vn=new O;function dr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vn.fromArray(i,r);const o=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),l=t.dot(Vn),h=e.dot(Vn),c=n.dot(Vn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Oc=new cs,Yi=new O,ur=new O;class Oa{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Oc.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);const e=Yi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(ur)),this.expandByPoint(Yi.copy(t.center).sub(ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gn=new O,fr=new O,Ts=new O,Cn=new O,pr=new O,Es=new O,mr=new O;class Bc{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fr.copy(t).add(e).multiplyScalar(.5),Ts.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(fr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ts),o=Cn.dot(this.direction),l=-Cn.dot(Ts),h=Cn.lengthSq(),c=Math.abs(1-a*a);let d,p,f,g;if(c>0)if(d=a*l-o,p=a*o-l,g=r*c,d>=0)if(p>=-g)if(p<=g){const _=1/c;d*=_,p*=_,f=d*(d+a*p+2*o)+p*(a*d+p+2*l)+h}else p=r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+h;else p=-r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+h;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+h):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+h):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+h);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fr).addScaledVector(Ts,p),f}intersectSphere(t,e){gn.subVectors(t.center,this.origin);const n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,a=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,a=(t.min.y-p.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,s,r){pr.subVectors(e,t),Es.subVectors(n,t),mr.crossVectors(pr,Es);let a=this.direction.dot(mr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cn.subVectors(this.origin,t);const l=o*this.direction.dot(Es.crossVectors(Cn,Es));if(l<0)return null;const h=o*this.direction.dot(pr.cross(Cn));if(h<0||l+h>a)return null;const c=-o*Cn.dot(mr);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,a,o,l,h,c,d,p,f,g,_,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,d,p,f,g,_,m)}set(t,e,n,s,r,a,o,l,h,c,d,p,f,g,_,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=h,u[6]=c,u[10]=d,u[14]=p,u[3]=f,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/di.setFromMatrixColumn(t,0).length(),r=1/di.setFromMatrixColumn(t,1).length(),a=1/di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const p=a*c,f=a*d,g=o*c,_=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+g*h,e[5]=p-_*h,e[9]=-o*l,e[2]=_-p*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){const p=l*c,f=l*d,g=h*c,_=h*d;e[0]=p+_*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=f*o-g,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*c,f=l*d,g=h*c,_=h*d;e[0]=p-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*c,e[9]=_-p*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*c,f=a*d,g=o*c,_=o*d;e[0]=l*c,e[4]=g*h-f,e[8]=p*h+_,e[1]=l*d,e[5]=_*h+p,e[9]=f*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,f=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=_-p*d,e[8]=g*d+f,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*d+g,e[10]=p-_*d}else if(t.order==="XZY"){const p=a*l,f=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=p*d+_,e[5]=a*c,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*c,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zc,t,kc)}lookAt(t,e,n){const s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Pn.crossVectors(n,Be),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Pn.crossVectors(n,Be)),Pn.normalize(),bs.crossVectors(Be,Pn),s[0]=Pn.x,s[4]=bs.x,s[8]=Be.x,s[1]=Pn.y,s[5]=bs.y,s[9]=Be.y,s[2]=Pn.z,s[6]=bs.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],p=n[9],f=n[13],g=n[2],_=n[6],m=n[10],u=n[14],b=n[3],w=n[7],S=n[11],U=n[15],R=s[0],C=s[4],F=s[8],M=s[12],y=s[1],P=s[5],L=s[9],D=s[13],z=s[2],X=s[6],q=s[10],j=s[14],W=s[3],at=s[7],pt=s[11],yt=s[15];return r[0]=a*R+o*y+l*z+h*W,r[4]=a*C+o*P+l*X+h*at,r[8]=a*F+o*L+l*q+h*pt,r[12]=a*M+o*D+l*j+h*yt,r[1]=c*R+d*y+p*z+f*W,r[5]=c*C+d*P+p*X+f*at,r[9]=c*F+d*L+p*q+f*pt,r[13]=c*M+d*D+p*j+f*yt,r[2]=g*R+_*y+m*z+u*W,r[6]=g*C+_*P+m*X+u*at,r[10]=g*F+_*L+m*q+u*pt,r[14]=g*M+_*D+m*j+u*yt,r[3]=b*R+w*y+S*z+U*W,r[7]=b*C+w*P+S*X+U*at,r[11]=b*F+w*L+S*q+U*pt,r[15]=b*M+w*D+S*j+U*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],p=t[10],f=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+r*l*d-s*h*d-r*o*p+n*h*p+s*o*f-n*l*f)+_*(+e*l*f-e*h*p+r*a*p-s*a*f+s*h*c-r*l*c)+m*(+e*h*d-e*o*f-r*a*d+n*a*f+r*o*c-n*h*c)+u*(-s*o*c-e*l*d+e*o*p+s*a*d-n*a*p+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],p=t[10],f=t[11],g=t[12],_=t[13],m=t[14],u=t[15],b=d*m*h-_*p*h+_*l*f-o*m*f-d*l*u+o*p*u,w=g*p*h-c*m*h-g*l*f+a*m*f+c*l*u-a*p*u,S=c*_*h-g*d*h+g*o*f-a*_*f-c*o*u+a*d*u,U=g*d*l-c*_*l-g*o*p+a*_*p+c*o*m-a*d*m,R=e*b+n*w+s*S+r*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=b*C,t[1]=(_*p*r-d*m*r-_*s*f+n*m*f+d*s*u-n*p*u)*C,t[2]=(o*m*r-_*l*r+_*s*h-n*m*h-o*s*u+n*l*u)*C,t[3]=(d*l*r-o*p*r-d*s*h+n*p*h+o*s*f-n*l*f)*C,t[4]=w*C,t[5]=(c*m*r-g*p*r+g*s*f-e*m*f-c*s*u+e*p*u)*C,t[6]=(g*l*r-a*m*r-g*s*h+e*m*h+a*s*u-e*l*u)*C,t[7]=(a*p*r-c*l*r+c*s*h-e*p*h-a*s*f+e*l*f)*C,t[8]=S*C,t[9]=(g*d*r-c*_*r-g*n*f+e*_*f+c*n*u-e*d*u)*C,t[10]=(a*_*r-g*o*r+g*n*h-e*_*h-a*n*u+e*o*u)*C,t[11]=(c*o*r-a*d*r-c*n*h+e*d*h+a*n*f-e*o*f)*C,t[12]=U*C,t[13]=(c*_*s-g*d*s+g*n*p-e*_*p-c*n*m+e*d*m)*C,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*C,t[15]=(a*d*s-c*o*s+c*n*l-e*d*l-a*n*p+e*o*p)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,p=r*h,f=r*c,g=r*d,_=a*c,m=a*d,u=o*d,b=l*h,w=l*c,S=l*d,U=n.x,R=n.y,C=n.z;return s[0]=(1-(_+u))*U,s[1]=(f+S)*U,s[2]=(g-w)*U,s[3]=0,s[4]=(f-S)*R,s[5]=(1-(p+u))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+w)*C,s[9]=(m-b)*C,s[10]=(1-(p+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=di.set(s[0],s[1],s[2]).length();const a=di.set(s[4],s[5],s[6]).length(),o=di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);const h=1/r,c=1/a,d=1/o;return nn.elements[0]*=h,nn.elements[1]*=h,nn.elements[2]*=h,nn.elements[4]*=c,nn.elements[5]*=c,nn.elements[6]*=c,nn.elements[8]*=d,nn.elements[9]*=d,nn.elements[10]*=d,e.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=En){const l=this.elements,h=2*r/(e-t),c=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let f,g;if(o===En)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Js)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En){const l=this.elements,h=1/(e-t),c=1/(n-s),d=1/(a-r),p=(e+t)*h,f=(n+s)*c;let g,_;if(o===En)g=(a+r)*d,_=-2*d;else if(o===Js)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const di=new O,nn=new ce,zc=new O(0,0,0),kc=new O(1,1,1),Pn=new O,bs=new O,Be=new O,io=new ce,so=new ls;class pn{constructor(t=0,e=0,n=0,s=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return io.makeRotationFromQuaternion(t),this.setFromRotationMatrix(io,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return so.setFromEuler(this),this.setFromQuaternion(so,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class yl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gc=0;const ro=new O,ui=new ls,_n=new ce,ws=new O,qi=new O,Vc=new O,Hc=new ls,ao=new O(1,0,0),oo=new O(0,1,0),lo=new O(0,0,1),co={type:"added"},Wc={type:"removed"},fi={type:"childadded",child:null},gr={type:"childremoved",child:null};class _e extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new O,e=new pn,n=new ls,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ot}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(ao,t)}rotateY(t){return this.rotateOnAxis(oo,t)}rotateZ(t){return this.rotateOnAxis(lo,t)}translateOnAxis(t,e){return ro.copy(t).applyQuaternion(this.quaternion),this.position.add(ro.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ao,t)}translateY(t){return this.translateOnAxis(oo,t)}translateZ(t){return this.translateOnAxis(lo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ws.copy(t):ws.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(qi,ws,this.up):_n.lookAt(ws,qi,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(_n),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(co),fi.child=t,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wc),gr.child=t,this.dispatchEvent(gr),gr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(co),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,Vc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Hc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new O(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sn=new O,xn=new O,_r=new O,vn=new O,pi=new O,mi=new O,ho=new O,xr=new O,vr=new O,yr=new O,Sr=new ie,Mr=new ie,Tr=new ie;class Ke{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),xn.subVectors(n,e),_r.subVectors(t,e);const a=sn.dot(sn),o=sn.dot(xn),l=sn.dot(_r),h=xn.dot(xn),c=xn.dot(_r),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;const p=1/d,f=(h*l-o*c)*p,g=(a*c-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sr.setScalar(0),Mr.setScalar(0),Tr.setScalar(0),Sr.fromBufferAttribute(t,e),Mr.fromBufferAttribute(t,n),Tr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sr,r.x),a.addScaledVector(Mr,r.y),a.addScaledVector(Tr,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),xn.subVectors(t,e),sn.cross(xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),sn.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ke.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;pi.subVectors(s,n),mi.subVectors(r,n),xr.subVectors(t,n);const l=pi.dot(xr),h=mi.dot(xr);if(l<=0&&h<=0)return e.copy(n);vr.subVectors(t,s);const c=pi.dot(vr),d=mi.dot(vr);if(c>=0&&d<=c)return e.copy(s);const p=l*d-c*h;if(p<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(pi,a);yr.subVectors(t,r);const f=pi.dot(yr),g=mi.dot(yr);if(g>=0&&f<=g)return e.copy(r);const _=f*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(mi,o);const m=c*g-f*d;if(m<=0&&d-c>=0&&f-g>=0)return ho.subVectors(r,s),o=(d-c)/(d-c+(f-g)),e.copy(s).addScaledVector(ho,o);const u=1/(m+_+p);return a=_*u,o=p*u,e.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},As={h:0,s:0,l:0};function Er(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=wc(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Er(a,r,t+1/3),this.g=Er(a,r,t),this.b=Er(a,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=Sl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return $t.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Yt(Ae.r*255,0,255))*65536+Math.round(Yt(Ae.g*255,0,255))*256+Math.round(Yt(Ae.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ae.copy(this),e);const n=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Re){$t.fromWorkingColorSpace(Ae.copy(this),t);const e=Ae.r,n=Ae.g,s=Ae.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(As);const n=or(In.h,As.h,e),s=or(In.s,As.s,e),r=or(In.l,As.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new Ht;Ht.NAMES=Sl;let Xc=0;class Oi extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xc++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=wi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kr,this.blendDst=Gr,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kr&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ja&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class me extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new O,Rs=new zt;let Yc=0;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ea,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rs.fromBufferAttribute(this,e),Rs.applyMatrix3(t),this.setXY(e,Rs.x,Rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ea&&(t.usage=this.usage),t}}class Ml extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tl extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qc=0;const Ye=new ce,br=new _e,gi=new O,ze=new cs,Zi=new cs,Me=new O;class He extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xl(t)?Tl:Ml)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return br.lookAt(t),br.updateMatrix(),this.applyMatrix4(br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(ze.min,Zi.min),ze.expandByPoint(Me),Me.addVectors(ze.max,Zi.max),ze.expandByPoint(Me)):(ze.expandByPoint(Zi.min),ze.expandByPoint(Zi.max))}ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Me.fromBufferAttribute(o,h),l&&(gi.fromBufferAttribute(t,h),Me.add(gi)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<n.count;F++)o[F]=new O,l[F]=new O;const h=new O,c=new O,d=new O,p=new zt,f=new zt,g=new zt,_=new O,m=new O;function u(F,M,y){h.fromBufferAttribute(n,F),c.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),p.fromBufferAttribute(r,F),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),c.sub(h),d.sub(h),f.sub(p),g.sub(p);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(P),o[F].add(_),o[M].add(_),o[y].add(_),l[F].add(m),l[M].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,M=b.length;F<M;++F){const y=b[F],P=y.start,L=y.count;for(let D=P,z=P+L;D<z;D+=3)u(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const w=new O,S=new O,U=new O,R=new O;function C(F){U.fromBufferAttribute(s,F),R.copy(U);const M=o[F];w.copy(M),w.sub(U.multiplyScalar(U.dot(M))).normalize(),S.crossVectors(R,M);const P=S.dot(l[F])<0?-1:1;a.setXYZW(F,w.x,w.y,w.z,P)}for(let F=0,M=b.length;F<M;++F){const y=b[F],P=y.start,L=y.count;for(let D=P,z=P+L;D<z;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,h=new O,c=new O,d=new O;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,d=o.normalized,p=new h.constructor(l.length*c);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*c;for(let u=0;u<c;u++)p[g++]=h[f++]}return new $e(p,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){const p=h[c],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,p=h.length;d<p;d++){const f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],d=r[h];for(let p=0,f=d.length;p<f;p++)c.push(d[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uo=new ce,Hn=new Bc,Cs=new Oa,fo=new O,Ps=new O,Is=new O,Ls=new O,wr=new O,Ds=new O,po=new O,Us=new O;class _t extends _e{constructor(t=new He,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ds.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],d=r[l];c!==0&&(wr.fromBufferAttribute(d,t),a?Ds.addScaledVector(wr,c):Ds.addScaledVector(wr.sub(e),c))}e.add(Ds)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),Hn.copy(t.ray).recast(t.near),!(Cs.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(Cs,fo)===null||Hn.origin.distanceToSquared(fo)>(t.far-t.near)**2))&&(uo.copy(r).invert(),Hn.copy(t.ray).applyMatrix4(uo),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],u=a[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,U=w;S<U;S+=3){const R=o.getX(S),C=o.getX(S+1),F=o.getX(S+2);s=Ns(this,u,t,n,h,c,d,R,C,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const b=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=Ns(this,a,t,n,h,c,d,b,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],u=a[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,U=w;S<U;S+=3){const R=S,C=S+1,F=S+2;s=Ns(this,u,t,n,h,c,d,R,C,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const b=m,w=m+1,S=m+2;s=Ns(this,a,t,n,h,c,d,b,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Zc(i,t,e,n,s,r,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===On,o),l===null)return null;Us.copy(o),Us.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Us);return h<e.near||h>e.far?null:{distance:h,point:Us.clone(),object:i}}function Ns(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,Ps),i.getVertexPosition(l,Is),i.getVertexPosition(h,Ls);const c=Zc(i,t,e,n,Ps,Is,Ls,po);if(c){const d=new O;Ke.getBarycoord(po,Ps,Is,Ls,d),s&&(c.uv=Ke.getInterpolatedAttribute(s,o,l,h,d,new zt)),r&&(c.uv1=Ke.getInterpolatedAttribute(r,o,l,h,d,new zt)),a&&(c.normal=Ke.getInterpolatedAttribute(a,o,l,h,d,new O),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const p={a:o,b:l,c:h,normal:new O,materialIndex:0};Ke.getNormal(Ps,Is,Ls,p.normal),c.face=p,c.barycoord=d}return c}class he extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],d=[];let p=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(d,2));function g(_,m,u,b,w,S,U,R,C,F,M){const y=S/C,P=U/F,L=S/2,D=U/2,z=R/2,X=C+1,q=F+1;let j=0,W=0;const at=new O;for(let pt=0;pt<q;pt++){const yt=pt*P-D;for(let Nt=0;Nt<X;Nt++){const jt=Nt*y-L;at[_]=jt*b,at[m]=yt*w,at[u]=z,h.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[u]=R>0?1:-1,c.push(at.x,at.y,at.z),d.push(Nt/C),d.push(1-pt/F),j+=1}}for(let pt=0;pt<F;pt++)for(let yt=0;yt<C;yt++){const Nt=p+yt+X*pt,jt=p+yt+X*(pt+1),Z=p+(yt+1)+X*(pt+1),nt=p+(yt+1)+X*pt;l.push(Nt,jt,nt),l.push(jt,Z,nt),W+=6}o.addGroup(f,W,M),f+=W,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ni(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){const t={};for(let e=0;e<i.length;e++){const n=Ni(i[e]);for(const s in n)t[s]=n[s]}return t}function Kc(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function El(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const $c={clone:Ni,merge:Le};var jc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jc,this.fragmentShader=Jc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=Kc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class bl extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new O,mo=new zt,go=new zt;class Ue extends bl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,mo,go),e.subVectors(go,mo)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _i=-90,xi=1;class Qc extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ue(_i,xi,t,e);s.layers=this.layers,this.add(s);const r=new Ue(_i,xi,t,e);r.layers=this.layers,this.add(r);const a=new Ue(_i,xi,t,e);a.layers=this.layers,this.add(a);const o=new Ue(_i,xi,t,e);o.layers=this.layers,this.add(o);const l=new Ue(_i,xi,t,e);l.layers=this.layers,this.add(l);const h=new Ue(_i,xi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(d,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wl extends Ce{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class th extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new he(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Un});r.uniforms.tEquirect.value=e;const a=new _t(s,r),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=un),new Qc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Gt extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eh={type:"move"};class Ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),u=this._getHandJoint(h,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&p>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ba{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new Ba(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nh extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ih{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ea,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ie=new O;class tr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Al extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vi;const Ki=new O,yi=new O,Si=new O,Mi=new zt,$i=new zt,Rl=new ce,Fs=new O,ji=new O,Os=new O,_o=new zt,Rr=new zt,xo=new zt;class vo extends _e{constructor(t=new Al){if(super(),this.isSprite=!0,this.type="Sprite",vi===void 0){vi=new He;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ih(e,5);vi.setIndex([0,1,2,0,2,3]),vi.setAttribute("position",new tr(n,3,0,!1)),vi.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=vi,this.material=t,this.center=new zt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yi.setFromMatrixScale(this.matrixWorld),Rl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Si.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yi.multiplyScalar(-Si.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Bs(Fs.set(-.5,-.5,0),Si,a,yi,s,r),Bs(ji.set(.5,-.5,0),Si,a,yi,s,r),Bs(Os.set(.5,.5,0),Si,a,yi,s,r),_o.set(0,0),Rr.set(1,0),xo.set(1,1);let o=t.ray.intersectTriangle(Fs,ji,Os,!1,Ki);if(o===null&&(Bs(ji.set(-.5,.5,0),Si,a,yi,s,r),Rr.set(0,1),o=t.ray.intersectTriangle(Fs,Os,ji,!1,Ki),o===null))return;const l=t.ray.origin.distanceTo(Ki);l<t.near||l>t.far||e.push({distance:l,point:Ki.clone(),uv:Ke.getInterpolation(Ki,Fs,ji,Os,_o,Rr,xo,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Bs(i,t,e,n,s,r){Mi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($i.x=r*Mi.x-s*Mi.y,$i.y=s*Mi.x+r*Mi.y):$i.copy(Mi),i.copy(t),i.x+=$i.x,i.y+=$i.y,i.applyMatrix4(Rl)}const Cr=new O,sh=new O,rh=new Ot;class $n{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Cr.subVectors(n,e).cross(sh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Cr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rh.getNormalMatrix(t),s=this.coplanarPoint(Cr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wn=new Oa,zs=new O;class za{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],p=s[7],f=s[8],g=s[9],_=s[10],m=s[11],u=s[12],b=s[13],w=s[14],S=s[15];if(n[0].setComponents(l-r,p-h,m-f,S-u).normalize(),n[1].setComponents(l+r,p+h,m+f,S+u).normalize(),n[2].setComponents(l+a,p+c,m+g,S+b).normalize(),n[3].setComponents(l-a,p-c,m-g,S-b).normalize(),n[4].setComponents(l-o,p-d,m-_,S-w).normalize(),e===En)n[5].setComponents(l+o,p+d,m+_,S+w).normalize();else if(e===Js)n[5].setComponents(o,d,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){return Wn.center.set(0,0,0),Wn.radius=.7071067811865476,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(zs.x=s.normal.x>0?t.max.x:t.min.x,zs.y=s.normal.y>0?t.max.y:t.min.y,zs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ka extends Ce{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cl extends Ce{constructor(t,e,n,s,r,a,o,l,h,c=Ai){if(c!==Ai&&c!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Ai&&(n=ni),n===void 0&&c===Di&&(n=Li),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fe extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],d=[],p=[],f=[];let g=0;const _=[],m=n/2;let u=0;b(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(f,2));function b(){const S=new O,U=new O;let R=0;const C=(e-t)/n;for(let F=0;F<=r;F++){const M=[],y=F/r,P=y*(e-t)+t;for(let L=0;L<=s;L++){const D=L/s,z=D*l+o,X=Math.sin(z),q=Math.cos(z);U.x=P*X,U.y=-y*n+m,U.z=P*q,d.push(U.x,U.y,U.z),S.set(X,C,q).normalize(),p.push(S.x,S.y,S.z),f.push(D,1-y),M.push(g++)}_.push(M)}for(let F=0;F<s;F++)for(let M=0;M<r;M++){const y=_[M][F],P=_[M+1][F],L=_[M+1][F+1],D=_[M][F+1];(t>0||M!==0)&&(c.push(y,P,D),R+=3),(e>0||M!==r-1)&&(c.push(P,L,D),R+=3)}h.addGroup(u,R,0),u+=R}function w(S){const U=g,R=new zt,C=new O;let F=0;const M=S===!0?t:e,y=S===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*y,0),p.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let L=0;L<=s;L++){const z=L/s*l+o,X=Math.cos(z),q=Math.sin(z);C.x=M*q,C.y=m*y,C.z=M*X,d.push(C.x,C.y,C.z),p.push(0,y,0),R.x=X*.5+.5,R.y=q*.5*y+.5,f.push(R.x,R.y),g++}for(let L=0;L<s;L++){const D=U+L,z=P+L;S===!0?c.push(z,z+1,D):c.push(z+1,z,D),F+=3}h.addGroup(u,F,S===!0?1:2),u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hs extends Fe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new hs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fn extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,d=t/o,p=e/l,f=[],g=[],_=[],m=[];for(let u=0;u<c;u++){const b=u*p-a;for(let w=0;w<h;w++){const S=w*d-r;g.push(S,-b,0),_.push(0,0,1),m.push(w/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){const w=b+h*u,S=b+h*(u+1),U=b+1+h*(u+1),R=b+1+h*u;f.push(w,S,R),f.push(S,U,R)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ga extends He{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],h=[],c=[];let d=t;const p=(e-t)/s,f=new O,g=new zt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const u=r+m/n*a;f.x=d*Math.cos(u),f.y=d*Math.sin(u),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}d+=p}for(let _=0;_<s;_++){const m=_*(n+1);for(let u=0;u<n;u++){const b=u+m,w=b,S=b+n+1,U=b+n+2,R=b+1;o.push(w,S,R),o.push(S,U,R)}}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ge extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],d=new O,p=new O,f=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){const b=[],w=u/n;let S=0;u===0&&a===0?S=.5/e:u===n&&l===Math.PI&&(S=-.5/e);for(let U=0;U<=e;U++){const R=U/e;d.x=-t*Math.cos(s+R*r)*Math.sin(a+w*o),d.y=t*Math.cos(a+w*o),d.z=t*Math.sin(s+R*r)*Math.sin(a+w*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(R+S,1-w),b.push(h++)}c.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){const w=c[u][b+1],S=c[u][b],U=c[u+1][b],R=c[u+1][b+1];(u!==0||a>0)&&f.push(w,S,R),(u!==n-1||l<Math.PI)&&f.push(S,U,R)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class nr extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],h=[],c=new O,d=new O,p=new O;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),p.subVectors(d,c).normalize(),l.push(p.x,p.y,p.z),h.push(g/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,u=(s+1)*(f-1)+g,b=(s+1)*f+g;a.push(_,m,b),a.push(m,u,b)}this.setIndex(a),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ut extends Oi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ah extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class oh extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const yo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class lh{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){const d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,p=h.length;d<p;d+=2){const f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}}const ch=new lh;class Va{constructor(t){this.manager=t!==void 0?t:ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Va.DEFAULT_MATERIAL_NAME="__DEFAULT";class hh extends Va{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=yo.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=as("img");function l(){c(),yo.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(d){c(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class dh extends Va{constructor(t){super(t)}load(t,e,n,s){const r=new Ce,a=new hh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ha extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class uh extends Ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pr=new ce,So=new O,Mo=new O;class Pl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;So.setFromMatrixPosition(t.matrixWorld),e.position.copy(So),Mo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mo),e.updateMatrixWorld(),Pr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fh extends Pl{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Qs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ph extends Ha{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new fh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const To=new ce,Ji=new O,Ir=new O;class mh extends Pl{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ji.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ji),Ir.copy(n.position),Ir.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ir),n.updateMatrixWorld(),s.makeTranslation(-Ji.x,-Ji.y,-Ji.z),To.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To)}}class qe extends Ha{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gh extends bl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _h extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Eo(i,t,e,n){const s=xh(n);switch(e){case cl:return i*t;case dl:return i*t;case ul:return i*t*2;case fl:return i*t/s.components*s.byteLength;case Da:return i*t/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case Ua:return i*t*2/s.components*s.byteLength;case hl:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case Na:return i*t*4/s.components*s.byteLength;case Hs:case Ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qr:case ea:return Math.max(i,16)*Math.max(t,8)/4;case Jr:case ta:return Math.max(i,8)*Math.max(t,8)/2;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qs:case va:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ml:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xh(i){switch(i){case wn:case al:return{byteLength:1,components:1};case rs:case ol:case os:return{byteLength:2,components:1};case Ia:case La:return{byteLength:2,components:4};case ni:case Pa:case Tn:return{byteLength:4,components:1};case ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ra}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ra);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Il(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vh(i){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){const c=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,c);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){const g=d[p],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sh=`#ifdef USE_ALPHAHASH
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
#endif`,Mh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wh=`#ifdef USE_AOMAP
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
#endif`,Ah=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rh=`#ifdef USE_BATCHING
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
#endif`,Ch=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ph=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ih=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dh=`#ifdef USE_IRIDESCENCE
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
#endif`,Uh=`#ifdef USE_BUMPMAP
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
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hh=`#define PI 3.141592653589793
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
} // validated`,Wh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xh=`vec3 transformedNormal = objectNormal;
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
#endif`,Yh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$h="gl_FragColor = linearToOutputTexel( gl_FragColor );",jh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,od=`#ifdef USE_GRADIENTMAP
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
}`,ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dd=`uniform bool receiveShadow;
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
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_d=`PhysicalMaterial material;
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
#endif`,xd=`struct PhysicalMaterial {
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
}`,vd=`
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Md=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cd=`#if defined( USE_POINTS_UV )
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
#endif`,Pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Id=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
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
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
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
#endif`,Hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$d=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,su=`float getShadowMask() {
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
}`,ru=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,au=`#ifdef USE_SKINNING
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
#endif`,ou=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lu=`#ifdef USE_SKINNING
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
#endif`,cu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,du=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fu=`#ifdef USE_TRANSMISSION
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
#endif`,pu=`#ifdef USE_TRANSMISSION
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yu=`uniform sampler2D t2D;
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
}`,Su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bu=`#include <common>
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
}`,wu=`#if DEPTH_PACKING == 3200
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
}`,Au=`#define DISTANCE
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
}`,Ru=`#define DISTANCE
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
}`,Cu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iu=`uniform float scale;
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
}`,Lu=`uniform vec3 diffuse;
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
}`,Du=`#include <common>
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
}`,Uu=`uniform vec3 diffuse;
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
}`,Nu=`#define LAMBERT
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
}`,Fu=`#define LAMBERT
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
}`,Ou=`#define MATCAP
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
}`,Bu=`#define MATCAP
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
}`,zu=`#define NORMAL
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
}`,ku=`#define NORMAL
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
}`,Gu=`#define PHONG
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
}`,Vu=`#define PHONG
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
}`,Hu=`#define STANDARD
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
}`,Wu=`#define STANDARD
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
}`,Xu=`#define TOON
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
}`,Yu=`#define TOON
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
}`,qu=`uniform float size;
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
}`,Zu=`uniform vec3 diffuse;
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
}`,Ku=`#include <common>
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
}`,$u=`uniform vec3 color;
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
}`,ju=`uniform float rotation;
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
}`,Ju=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:yh,alphahash_pars_fragment:Sh,alphamap_fragment:Mh,alphamap_pars_fragment:Th,alphatest_fragment:Eh,alphatest_pars_fragment:bh,aomap_fragment:wh,aomap_pars_fragment:Ah,batching_pars_vertex:Rh,batching_vertex:Ch,begin_vertex:Ph,beginnormal_vertex:Ih,bsdfs:Lh,iridescence_fragment:Dh,bumpmap_pars_fragment:Uh,clipping_planes_fragment:Nh,clipping_planes_pars_fragment:Fh,clipping_planes_pars_vertex:Oh,clipping_planes_vertex:Bh,color_fragment:zh,color_pars_fragment:kh,color_pars_vertex:Gh,color_vertex:Vh,common:Hh,cube_uv_reflection_fragment:Wh,defaultnormal_vertex:Xh,displacementmap_pars_vertex:Yh,displacementmap_vertex:qh,emissivemap_fragment:Zh,emissivemap_pars_fragment:Kh,colorspace_fragment:$h,colorspace_pars_fragment:jh,envmap_fragment:Jh,envmap_common_pars_fragment:Qh,envmap_pars_fragment:td,envmap_pars_vertex:ed,envmap_physical_pars_fragment:ud,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:sd,fog_fragment:rd,fog_pars_fragment:ad,gradientmap_pars_fragment:od,lightmap_pars_fragment:ld,lights_lambert_fragment:cd,lights_lambert_pars_fragment:hd,lights_pars_begin:dd,lights_toon_fragment:fd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:_d,lights_physical_pars_fragment:xd,lights_fragment_begin:vd,lights_fragment_maps:yd,lights_fragment_end:Sd,logdepthbuf_fragment:Md,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:Ed,logdepthbuf_vertex:bd,map_fragment:wd,map_pars_fragment:Ad,map_particle_fragment:Rd,map_particle_pars_fragment:Cd,metalnessmap_fragment:Pd,metalnessmap_pars_fragment:Id,morphinstance_vertex:Ld,morphcolor_vertex:Dd,morphnormal_vertex:Ud,morphtarget_pars_vertex:Nd,morphtarget_vertex:Fd,normal_fragment_begin:Od,normal_fragment_maps:Bd,normal_pars_fragment:zd,normal_pars_vertex:kd,normal_vertex:Gd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Hd,clearcoat_normal_fragment_maps:Wd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:Yd,opaque_fragment:qd,packing:Zd,premultiplied_alpha_fragment:Kd,project_vertex:$d,dithering_fragment:jd,dithering_pars_fragment:Jd,roughnessmap_fragment:Qd,roughnessmap_pars_fragment:tu,shadowmap_pars_fragment:eu,shadowmap_pars_vertex:nu,shadowmap_vertex:iu,shadowmask_pars_fragment:su,skinbase_vertex:ru,skinning_pars_vertex:au,skinning_vertex:ou,skinnormal_vertex:lu,specularmap_fragment:cu,specularmap_pars_fragment:hu,tonemapping_fragment:du,tonemapping_pars_fragment:uu,transmission_fragment:fu,transmission_pars_fragment:pu,uv_pars_fragment:mu,uv_pars_vertex:gu,uv_vertex:_u,worldpos_vertex:xu,background_vert:vu,background_frag:yu,backgroundCube_vert:Su,backgroundCube_frag:Mu,cube_vert:Tu,cube_frag:Eu,depth_vert:bu,depth_frag:wu,distanceRGBA_vert:Au,distanceRGBA_frag:Ru,equirect_vert:Cu,equirect_frag:Pu,linedashed_vert:Iu,linedashed_frag:Lu,meshbasic_vert:Du,meshbasic_frag:Uu,meshlambert_vert:Nu,meshlambert_frag:Fu,meshmatcap_vert:Ou,meshmatcap_frag:Bu,meshnormal_vert:zu,meshnormal_frag:ku,meshphong_vert:Gu,meshphong_frag:Vu,meshphysical_vert:Hu,meshphysical_frag:Wu,meshtoon_vert:Xu,meshtoon_frag:Yu,points_vert:qu,points_frag:Zu,shadow_vert:Ku,shadow_frag:$u,sprite_vert:ju,sprite_frag:Ju},rt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},cn={basic:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Le([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Le([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Le([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Le([rt.points,rt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Le([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Le([rt.common,rt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Le([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Le([rt.sprite,rt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Le([rt.common,rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Le([rt.lights,rt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};cn.physical={uniforms:Le([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const ks={r:0,b:0,g:0},Xn=new pn,Qu=new ce;function tf(i,t,e,n,s,r,a){const o=new Ht(0);let l=r===!0?0:1,h,c,d=null,p=0,f=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function _(w){let S=!1;const U=g(w);U===null?u(o,l):U&&U.isColor&&(u(U,1),S=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,S){const U=g(S);U&&(U.isCubeTexture||U.mapping===er)?(c===void 0&&(c=new _t(new he(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Ni(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Xn.copy(S.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),c.material.uniforms.envMap.value=U,c.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(Xn)),c.material.toneMapped=$t.getTransfer(U.colorSpace)!==ee,(d!==U||p!==U.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=U,p=U.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):U&&U.isTexture&&(h===void 0&&(h=new _t(new fn(2,2),new Bn({name:"BackgroundMaterial",uniforms:Ni(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=U,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=$t.getTransfer(U.colorSpace)!==ee,U.matrixAutoUpdate===!0&&U.updateMatrix(),h.material.uniforms.uvTransform.value.copy(U.matrix),(d!==U||p!==U.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=U,p=U.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function u(w,S){w.getRGB(ks,El(i)),n.buffers.color.setClear(ks.r,ks.g,ks.b,S,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,u(o,l)},render:_,addToRenderList:m,dispose:b}}function ef(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,a=!1;function o(y,P,L,D,z){let X=!1;const q=d(D,L,P);r!==q&&(r=q,h(r.object)),X=f(y,D,L,z),X&&g(y,D,L,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(y,P,L,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function d(y,P,L){const D=L.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let X=z[P.id];X===void 0&&(X={},z[P.id]=X);let q=X[D];return q===void 0&&(q=p(l()),X[D]=q),q}function p(y){const P=[],L=[],D=[];for(let z=0;z<e;z++)P[z]=0,L[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:D,object:y,attributes:{},index:null}}function f(y,P,L,D){const z=r.attributes,X=P.attributes;let q=0;const j=L.getAttributes();for(const W in j)if(j[W].location>=0){const pt=z[W];let yt=X[W];if(yt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),pt===void 0||pt.attribute!==yt||yt&&pt.data!==yt.data)return!0;q++}return r.attributesNum!==q||r.index!==D}function g(y,P,L,D){const z={},X=P.attributes;let q=0;const j=L.getAttributes();for(const W in j)if(j[W].location>=0){let pt=X[W];pt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor));const yt={};yt.attribute=pt,pt&&pt.data&&(yt.data=pt.data),z[W]=yt,q++}r.attributes=z,r.attributesNum=q,r.index=D}function _(){const y=r.newAttributes;for(let P=0,L=y.length;P<L;P++)y[P]=0}function m(y){u(y,0)}function u(y,P){const L=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;L[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),z[y]!==P&&(i.vertexAttribDivisor(y,P),z[y]=P)}function b(){const y=r.newAttributes,P=r.enabledAttributes;for(let L=0,D=P.length;L<D;L++)P[L]!==y[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function w(y,P,L,D,z,X,q){q===!0?i.vertexAttribIPointer(y,P,L,z,X):i.vertexAttribPointer(y,P,L,D,z,X)}function S(y,P,L,D){_();const z=D.attributes,X=L.getAttributes(),q=P.defaultAttributeValues;for(const j in X){const W=X[j];if(W.location>=0){let at=z[j];if(at===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const pt=at.normalized,yt=at.itemSize,Nt=t.get(at);if(Nt===void 0)continue;const jt=Nt.buffer,Z=Nt.type,nt=Nt.bytesPerElement,xt=Z===i.INT||Z===i.UNSIGNED_INT||at.gpuType===Pa;if(at.isInterleavedBufferAttribute){const st=at.data,Tt=st.stride,Wt=at.offset;if(st.isInstancedInterleavedBuffer){for(let Rt=0;Rt<W.locationSize;Rt++)u(W.location+Rt,st.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)m(W.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Rt=0;Rt<W.locationSize;Rt++)w(W.location+Rt,yt/W.locationSize,Z,pt,Tt*nt,(Wt+yt/W.locationSize*Rt)*nt,xt)}else{if(at.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)u(W.location+st,at.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let st=0;st<W.locationSize;st++)m(W.location+st);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let st=0;st<W.locationSize;st++)w(W.location+st,yt/W.locationSize,Z,pt,yt*nt,yt/W.locationSize*st*nt,xt)}}else if(q!==void 0){const pt=q[j];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(W.location,pt);break;case 3:i.vertexAttrib3fv(W.location,pt);break;case 4:i.vertexAttrib4fv(W.location,pt);break;default:i.vertexAttrib1fv(W.location,pt)}}}}b()}function U(){F();for(const y in n){const P=n[y];for(const L in P){const D=P[L];for(const z in D)c(D[z].object),delete D[z];delete P[L]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const L in P){const D=P[L];for(const z in D)c(D[z].object),delete D[z];delete P[L]}delete n[y.id]}function C(y){for(const P in n){const L=n[P];if(L[y.id]===void 0)continue;const D=L[y.id];for(const z in D)c(D[z].object),delete D[z];delete L[y.id]}}function F(){M(),a=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function nf(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];e.update(f,n,1)}function l(h,c,d,p){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=c[_]*p[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==an&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const F=C===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Tn&&!F)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:U,maxSamples:R}}function rf(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new $n,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=c(d,p,0)},this.setState=function(d,p,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{const b=r?0:n,w=b*4;let S=u.clippingState||null;l.value=S,S=c(g,p,w,f);for(let U=0;U!==w;++U)S[U]=e[U];u.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,p,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const u=f+_*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let w=0,S=f;w!==_;++w,S+=4)a.copy(d[w]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function af(i){let t=new WeakMap;function e(a,o){return o===Kr?a.mapping=Pi:o===$r&&(a.mapping=Ii),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Kr||o===$r)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new th(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const bi=4,bo=[.125,.215,.35,.446,.526,.582],Qn=20,Lr=new gh,wo=new Ht;let Dr=null,Ur=0,Nr=0,Fr=!1;const jn=(1+Math.sqrt(5))/2,Ti=1/jn,Ao=[new O(-jn,Ti,0),new O(jn,Ti,0),new O(-Ti,0,jn),new O(Ti,0,jn),new O(0,jn,-Ti),new O(0,jn,Ti),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],of=new O;class Ro{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=of}=r;Dr=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Io(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Po(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dr,Ur,Nr),this._renderer.xr.enabled=Fr,t.scissorTest=!1,Gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Ii?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dr=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:os,format:an,colorSpace:Ui,depthBuffer:!1},s=Co(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Co(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lf(r)),this._blurMaterial=cf(r,t,e)}return s}_compileMaterial(t){const e=new _t(this._lodPlanes[0],t);this._renderer.compile(e,Lr)}_sceneToCubeUV(t,e,n,s,r){const l=new Ue(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(wo),d.toneMapping=Nn,d.autoClear=!1;const g=new me({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),_=new _t(new he,g);let m=!1;const u=t.background;u?u.isColor&&(g.color.copy(u),t.background=null,m=!0):(g.color.copy(wo),m=!0);for(let b=0;b<6;b++){const w=b%3;w===0?(l.up.set(0,h[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[b],r.y,r.z)):w===1?(l.up.set(0,0,h[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[b],r.z)):(l.up.set(0,h[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[b]));const S=this._cubeSize;Gs(s,w*S,b>2?S:0,S,S),d.setRenderTarget(s),m&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=u}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Pi||t.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Io()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Po());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new _t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Gs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Lr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ao[(s-r-1)%Ao.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new _t(this._lodPlanes[s],h),p=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qn-1),_=r/g,m=isFinite(r)?1+Math.floor(c*_):Qn;m>Qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qn}`);const u=[];let b=0;for(let C=0;C<Qn;++C){const F=C/_,M=Math.exp(-F*F/2);u.push(M),C===0?b+=M:C<m&&(b+=2*M)}for(let C=0;C<u.length;C++)u[C]=u[C]/b;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:w}=this;p.dTheta.value=g,p.mipInt.value=w-n;const S=this._sizeLods[s],U=3*S*(s>w-bi?s-w+bi:0),R=4*(this._cubeSize-S);Gs(e,U,R,3*S,2*S),l.setRenderTarget(e),l.render(d,Lr)}}function lf(i){const t=[],e=[],n=[];let s=i;const r=i-bi+1+bo.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-bi?l=bo[a-i+bi-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,d=1+h,p=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,_=3,m=2,u=1,b=new Float32Array(_*g*f),w=new Float32Array(m*g*f),S=new Float32Array(u*g*f);for(let R=0;R<f;R++){const C=R%3*2/3-1,F=R>2?0:-1,M=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];b.set(M,_*g*R),w.set(p,m*g*R);const y=[R,R,R,R,R,R];S.set(y,u*g*R)}const U=new He;U.setAttribute("position",new $e(b,_)),U.setAttribute("uv",new $e(w,m)),U.setAttribute("faceIndex",new $e(S,u)),t.push(U),s>bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Co(i,t,e){const n=new ii(i,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cf(i,t,e){const n=new Float32Array(Qn),s=new O(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wa(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Po(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wa(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Io(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Wa(){return`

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
	`}function hf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Kr||l===$r,c=l===Pi||l===Ii;if(h||c){let d=t.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Ro(i)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new Ro(i)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function df(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Kn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function uf(i,t,e,n){const s={},r=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];const f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const f in p)t.update(p[f],i.ARRAY_BUFFER)}function h(d){const p=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let w=0,S=b.length;w<S;w+=3){const U=b[w+0],R=b[w+1],C=b[w+2];p.push(U,R,R,C,C,U)}}else if(g!==void 0){const b=g.array;_=g.version;for(let w=0,S=b.length/3-1;w<S;w+=3){const U=w+0,R=w+1,C=w+2;p.push(U,R,R,C,C,U)}}else return;const m=new(xl(p)?Tl:Ml)(p,1);m.version=_;const u=r.get(d);u&&t.remove(u),r.set(d,m)}function c(d){const p=r.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function ff(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function h(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*a,g),e.update(f,n,g))}function c(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=f[u];e.update(m,n,1)}function d(p,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)h(p[u]/a,f[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,_,0,g);let u=0;for(let b=0;b<g;b++)u+=f[b]*_[b];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function pf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mf(i,t,e){const n=new WeakMap,s=new ie;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let p=n.get(o);if(p===void 0||p.count!==d){let y=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var f=y;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let U=o.attributes.position.count*S,R=1;U>t.maxTextureSize&&(R=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const C=new Float32Array(U*R*4*d),F=new vl(C,U,R,d);F.type=Tn,F.needsUpdate=!0;const M=S*4;for(let P=0;P<d;P++){const L=u[P],D=b[P],z=w[P],X=U*R*4*P;for(let q=0;q<L.count;q++){const j=q*M;g===!0&&(s.fromBufferAttribute(L,q),C[X+j+0]=s.x,C[X+j+1]=s.y,C[X+j+2]=s.z,C[X+j+3]=0),_===!0&&(s.fromBufferAttribute(D,q),C[X+j+4]=s.x,C[X+j+5]=s.y,C[X+j+6]=s.z,C[X+j+7]=0),m===!0&&(s.fromBufferAttribute(z,q),C[X+j+8]=s.x,C[X+j+9]=s.y,C[X+j+10]=s.z,C[X+j+11]=z.itemSize===4?s.w:1)}}p={count:d,texture:F,size:new zt(U,R)},n.set(o,p),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function gf(i,t,e,n){let s=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function a(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const Ll=new Ce,Lo=new Cl(1,1),Dl=new vl,Ul=new Fc,Nl=new wl,Do=[],Uo=[],No=new Float32Array(16),Fo=new Float32Array(9),Oo=new Float32Array(4);function Bi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Do[s];if(r===void 0&&(r=new Float32Array(s),Do[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ir(i,t){let e=Uo[t];e===void 0&&(e=new Int32Array(t),Uo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _f(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function vf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function yf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Sf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Oo.set(n),i.uniformMatrix2fv(this.addr,!1,Oo),ye(e,n)}}function Mf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Fo.set(n),i.uniformMatrix3fv(this.addr,!1,Fo),ye(e,n)}}function Tf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;No.set(n),i.uniformMatrix4fv(this.addr,!1,No),ye(e,n)}}function Ef(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function wf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Af(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Rf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function Pf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function If(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function Lf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lo.compareFunction=_l,r=Lo):r=Ll,e.setTexture2D(t||r,s)}function Df(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ul,s)}function Uf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nl,s)}function Nf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dl,s)}function Ff(i){switch(i){case 5126:return _f;case 35664:return xf;case 35665:return vf;case 35666:return yf;case 35674:return Sf;case 35675:return Mf;case 35676:return Tf;case 5124:case 35670:return Ef;case 35667:case 35671:return bf;case 35668:case 35672:return wf;case 35669:case 35673:return Af;case 5125:return Rf;case 36294:return Cf;case 36295:return Pf;case 36296:return If;case 35678:case 36198:case 36298:case 36306:case 35682:return Lf;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return Uf;case 36289:case 36303:case 36311:case 36292:return Nf}}function Of(i,t){i.uniform1fv(this.addr,t)}function Bf(i,t){const e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function zf(i,t){const e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function kf(i,t){const e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function Gf(i,t){const e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vf(i,t){const e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hf(i,t){const e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wf(i,t){i.uniform1iv(this.addr,t)}function Xf(i,t){i.uniform2iv(this.addr,t)}function Yf(i,t){i.uniform3iv(this.addr,t)}function qf(i,t){i.uniform4iv(this.addr,t)}function Zf(i,t){i.uniform1uiv(this.addr,t)}function Kf(i,t){i.uniform2uiv(this.addr,t)}function $f(i,t){i.uniform3uiv(this.addr,t)}function jf(i,t){i.uniform4uiv(this.addr,t)}function Jf(i,t,e){const n=this.cache,s=t.length,r=ir(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ll,r[a])}function Qf(i,t,e){const n=this.cache,s=t.length,r=ir(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ul,r[a])}function tp(i,t,e){const n=this.cache,s=t.length,r=ir(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Nl,r[a])}function ep(i,t,e){const n=this.cache,s=t.length,r=ir(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dl,r[a])}function np(i){switch(i){case 5126:return Of;case 35664:return Bf;case 35665:return zf;case 35666:return kf;case 35674:return Gf;case 35675:return Vf;case 35676:return Hf;case 5124:case 35670:return Wf;case 35667:case 35671:return Xf;case 35668:case 35672:return Yf;case 35669:case 35673:return qf;case 5125:return Zf;case 36294:return Kf;case 36295:return $f;case 36296:return jf;case 35678:case 36198:case 36298:case 36306:case 35682:return Jf;case 35679:case 36299:case 36307:return Qf;case 35680:case 36300:case 36308:case 36293:return tp;case 36289:case 36303:case 36311:case 36292:return ep}}class ip{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ff(e.type)}}class sp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=np(e.type)}}class rp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Or=/(\w+)(\])?(\[|\.)?/g;function Bo(i,t){i.seq.push(t),i.map[t.id]=t}function ap(i,t,e){const n=i.name,s=n.length;for(Or.lastIndex=0;;){const r=Or.exec(n),a=Or.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Bo(e,h===void 0?new ip(o,i,t):new sp(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new rp(o),Bo(e,d)),e=d}}}class Zs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ap(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function zo(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const op=37297;let lp=0;function cp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ko=new Ot;function hp(i){$t._getMatrix(ko,$t.workingColorSpace,i);const t=`mat3( ${ko.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case js:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Go(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cp(i.getShaderSource(t),a)}else return s}function dp(i,t){const e=hp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function up(i,t){let e;switch(t){case cc:e="Linear";break;case hc:e="Reinhard";break;case dc:e="Cineon";break;case sl:e="ACESFilmic";break;case fc:e="AgX";break;case pc:e="Neutral";break;case uc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vs=new O;function fp(){$t.getLuminanceCoefficients(Vs);const i=Vs.x.toFixed(4),t=Vs.y.toFixed(4),e=Vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function mp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function es(i){return i!==""}function Vo(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ho(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _p=/^[ \t]*#include +<([\w\d./]+)>/gm;function ba(i){return i.replace(_p,vp)}const xp=new Map;function vp(i,t){let e=Bt[t];if(e===void 0){const n=xp.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ba(e)}const yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wo(i){return i.replace(yp,Sp)}function Sp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xo(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Mp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===il?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case Ii:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ep(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ii:t="ENVMAP_MODE_REFRACTION";break}return t}function bp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ca:t="ENVMAP_BLENDING_MULTIPLY";break;case oc:t="ENVMAP_BLENDING_MIX";break;case lc:t="ENVMAP_BLENDING_ADD";break}return t}function wp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ap(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Mp(e),h=Tp(e),c=Ep(e),d=bp(e),p=wp(e),f=pp(e),g=mp(r),_=s.createProgram();let m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(es).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(es).join(`
`),u.length>0&&(u+=`
`)):(m=[Xo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),u=[Xo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?up("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,dp("linearToOutputTexel",e.outputColorSpace),fp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),a=ba(a),a=Vo(a,e),a=Ho(a,e),o=ba(o),o=Vo(o,e),o=Ho(o,e),a=Wo(a),o=Wo(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const w=b+m+a,S=b+u+o,U=zo(s,s.VERTEX_SHADER,w),R=zo(s,s.FRAGMENT_SHADER,S);s.attachShader(_,U),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(P){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(U).trim(),z=s.getShaderInfoLog(R).trim();let X=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,U,R);else{const j=Go(s,U,"vertex"),W=Go(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+j+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||z==="")&&(q=!1);q&&(P.diagnostics={runnable:X,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:z,prefix:u}})}s.deleteShader(U),s.deleteShader(R),F=new Zs(s,_),M=gp(s,_)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,op)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=R,this}let Rp=0;class Cp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Pp(t),e.set(t,n)),n}}class Pp{constructor(t){this.id=Rp++,this.code=t,this.usedTimes=0}}function Ip(i,t,e,n,s,r,a){const o=new yl,l=new Cp,h=new Set,c=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return h.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,L,D){const z=L.fog,X=D.geometry,q=M.isMeshStandardMaterial?L.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),W=j&&j.mapping===er?j.image.height:null,at=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,yt=pt!==void 0?pt.length:0;let Nt=0;X.morphAttributes.position!==void 0&&(Nt=1),X.morphAttributes.normal!==void 0&&(Nt=2),X.morphAttributes.color!==void 0&&(Nt=3);let jt,Z,nt,xt;if(at){const qt=cn[at];jt=qt.vertexShader,Z=qt.fragmentShader}else jt=M.vertexShader,Z=M.fragmentShader,l.update(M),nt=l.getVertexShaderID(M),xt=l.getFragmentShaderID(M);const st=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Wt=D.isInstancedMesh===!0,Rt=D.isBatchedMesh===!0,se=!!M.map,re=!!M.matcap,it=!!j,A=!!M.aoMap,Xt=!!M.lightMap,Ct=!!M.bumpMap,Ft=!!M.normalMap,Mt=!!M.displacementMap,te=!!M.emissiveMap,St=!!M.metalnessMap,T=!!M.roughnessMap,x=M.anisotropy>0,B=M.clearcoat>0,$=M.dispersion>0,J=M.iridescence>0,Y=M.sheen>0,vt=M.transmission>0,ot=x&&!!M.anisotropyMap,mt=B&&!!M.clearcoatMap,Vt=B&&!!M.clearcoatNormalMap,Q=B&&!!M.clearcoatRoughnessMap,gt=J&&!!M.iridescenceMap,wt=J&&!!M.iridescenceThicknessMap,It=Y&&!!M.sheenColorMap,ft=Y&&!!M.sheenRoughnessMap,kt=!!M.specularMap,ct=!!M.specularColorMap,Et=!!M.specularIntensityMap,I=vt&&!!M.transmissionMap,tt=vt&&!!M.thicknessMap,V=!!M.gradientMap,K=!!M.alphaMap,dt=M.alphaTest>0,ht=!!M.alphaHash,Dt=!!M.extensions;let oe=Nn;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(oe=i.toneMapping);const ge={shaderID:at,shaderType:M.type,shaderName:M.name,vertexShader:jt,fragmentShader:Z,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Rt,batchingColor:Rt&&D._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&D.instanceColor!==null,instancingMorph:Wt&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ui,alphaToCoverage:!!M.alphaToCoverage,map:se,matcap:re,envMap:it,envMapMode:it&&j.mapping,envMapCubeUVHeight:W,aoMap:A,lightMap:Xt,bumpMap:Ct,normalMap:Ft,displacementMap:p&&Mt,emissiveMap:te,normalMapObjectSpace:Ft&&M.normalMapType===xc,normalMapTangentSpace:Ft&&M.normalMapType===gl,metalnessMap:St,roughnessMap:T,anisotropy:x,anisotropyMap:ot,clearcoat:B,clearcoatMap:mt,clearcoatNormalMap:Vt,clearcoatRoughnessMap:Q,dispersion:$,iridescence:J,iridescenceMap:gt,iridescenceThicknessMap:wt,sheen:Y,sheenColorMap:It,sheenRoughnessMap:ft,specularMap:kt,specularColorMap:ct,specularIntensityMap:Et,transmission:vt,transmissionMap:I,thicknessMap:tt,gradientMap:V,opaque:M.transparent===!1&&M.blending===wi&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:dt,alphaHash:ht,combine:M.combine,mapUv:se&&_(M.map.channel),aoMapUv:A&&_(M.aoMap.channel),lightMapUv:Xt&&_(M.lightMap.channel),bumpMapUv:Ct&&_(M.bumpMap.channel),normalMapUv:Ft&&_(M.normalMap.channel),displacementMapUv:Mt&&_(M.displacementMap.channel),emissiveMapUv:te&&_(M.emissiveMap.channel),metalnessMapUv:St&&_(M.metalnessMap.channel),roughnessMapUv:T&&_(M.roughnessMap.channel),anisotropyMapUv:ot&&_(M.anisotropyMap.channel),clearcoatMapUv:mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ft&&_(M.sheenRoughnessMap.channel),specularMapUv:kt&&_(M.specularMap.channel),specularColorMapUv:ct&&_(M.specularColorMap.channel),specularIntensityMapUv:Et&&_(M.specularIntensityMap.channel),transmissionMapUv:I&&_(M.transmissionMap.channel),thicknessMapUv:tt&&_(M.thicknessMap.channel),alphaMapUv:K&&_(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ft||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(se||K),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Tt,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Nt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:se&&M.map.isVideoTexture===!0&&$t.getTransfer(M.map.colorSpace)===ee,decodeVideoTextureEmissive:te&&M.emissiveMap.isVideoTexture===!0&&$t.getTransfer(M.emissiveMap.colorSpace)===ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===hn,flipSided:M.side===Ne,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Dt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&M.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ge.vertexUv1s=h.has(1),ge.vertexUv2s=h.has(2),ge.vertexUv3s=h.has(3),h.clear(),ge}function u(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(b(y,M),w(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function w(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){const y=g[M.type];let P;if(y){const L=cn[y];P=$c.clone(L.uniforms)}else P=M.uniforms;return P}function U(M,y){let P;for(let L=0,D=c.length;L<D;L++){const z=c[L];if(z.cacheKey===y){P=z,++P.usedTimes;break}}return P===void 0&&(P=new Ap(i,y,M,r),c.push(P)),P}function R(M){if(--M.usedTimes===0){const y=c.indexOf(M);c[y]=c[c.length-1],c.pop(),M.destroy()}}function C(M){l.remove(M)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:S,acquireProgram:U,releaseProgram:R,releaseShaderCache:C,programs:c,dispose:F}}function Lp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yo(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qo(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,f,g,_,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=m),t++,u}function o(d,p,f,g,_,m){const u=a(d,p,f,g,_,m);f.transmission>0?n.push(u):f.transparent===!0?s.push(u):e.push(u)}function l(d,p,f,g,_,m){const u=a(d,p,f,g,_,m);f.transmission>0?n.unshift(u):f.transparent===!0?s.unshift(u):e.unshift(u)}function h(d,p){e.length>1&&e.sort(d||Dp),n.length>1&&n.sort(p||Yo),s.length>1&&s.sort(p||Yo)}function c(){for(let d=t,p=i.length;d<p;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function Up(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new qo,i.set(n,[a])):s>=r.length?(a=new qo,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Np(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ht};break;case"SpotLight":e={position:new O,direction:new O,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Fp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Op=0;function Bp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zp(i){const t=new Np,e=Fp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new O);const s=new O,r=new ce,a=new ce;function o(h){let c=0,d=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,u=0,b=0,w=0,S=0,U=0,R=0,C=0;h.sort(Bp);for(let M=0,y=h.length;M<y;M++){const P=h[M],L=P.color,D=P.intensity,z=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=L.r*D,d+=L.g*D,p+=L.b*D;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],D);C++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=P.shadow.matrix,b++}n.directional[f]=q,f++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(L).multiplyScalar(D),q.distance=z,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[_]=q;const j=P.shadow;if(P.map&&(n.spotLightMap[U]=P.map,U++,j.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=j.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=X,S++}_++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(L).multiplyScalar(D),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(D),q.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[u]=q,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=p;const F=n.hash;(F.directionalLength!==f||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==m||F.hemiLength!==u||F.numDirectionalShadows!==b||F.numPointShadows!==w||F.numSpotShadows!==S||F.numSpotMaps!==U||F.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=S+U-R,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,F.directionalLength=f,F.pointLength=g,F.spotLength=_,F.rectAreaLength=m,F.hemiLength=u,F.numDirectionalShadows=b,F.numPointShadows=w,F.numSpotShadows=S,F.numSpotMaps=U,F.numLightProbes=C,n.version=Op++)}function l(h,c){let d=0,p=0,f=0,g=0,_=0;const m=c.matrixWorldInverse;for(let u=0,b=h.length;u<b;u++){const w=h[u];if(w.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(w.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(w.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const S=n.point[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Zo(i){const t=new zp(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kp(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Zo(i),t.set(s,[o])):r>=a.length?(o=new Zo(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Gp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vp=`uniform sampler2D shadow_pass;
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
}`;function Hp(i,t,e){let n=new za;const s=new zt,r=new zt,a=new ie,o=new ah({depthPacking:_c}),l=new oh,h={},c=e.maxTextureSize,d={[On]:Ne,[Ne]:On,[hn]:hn},p=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Gp,fragmentShader:Vp}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new He;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new _t(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let u=this.type;this.render=function(R,C,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Un),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=u!==yn&&this.type===yn,z=u===yn&&this.type!==yn;for(let X=0,q=R.length;X<q;X++){const j=R[X],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const at=W.getFrameExtents();if(s.multiply(at),r.copy(W.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/at.x),s.x=r.x*at.x,W.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/at.y),s.y=r.y*at.y,W.mapSize.y=r.y)),W.map===null||D===!0||z===!0){const yt=this.type!==yn?{minFilter:on,magFilter:on}:{};W.map!==null&&W.map.dispose(),W.map=new ii(s.x,s.y,yt),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const pt=W.getViewportCount();for(let yt=0;yt<pt;yt++){const Nt=W.getViewport(yt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),L.viewport(a),W.updateMatrices(j,yt),n=W.getFrustum(),S(C,F,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===yn&&b(W,F),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,P)};function b(R,C){const F=t.update(_);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ii(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,F,p,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,F,f,_,null)}function w(R,C,F,M){let y=null;const P=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)y=P;else if(y=F.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const L=y.uuid,D=C.uuid;let z=h[L];z===void 0&&(z={},h[L]=z);let X=z[D];X===void 0&&(X=y.clone(),z[D]=X,C.addEventListener("dispose",U)),y=X}if(y.visible=C.visible,y.wireframe=C.wireframe,M===yn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=i.properties.get(y);L.light=F}return y}function S(R,C,F,M,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===yn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);const D=t.update(R),z=R.material;if(Array.isArray(z)){const X=D.groups;for(let q=0,j=X.length;q<j;q++){const W=X[q],at=z[W.materialIndex];if(at&&at.visible){const pt=w(R,at,M,y);R.onBeforeShadow(i,R,C,F,D,pt,W),i.renderBufferDirect(F,null,D,pt,R,W),R.onAfterShadow(i,R,C,F,D,pt,W)}}}else if(z.visible){const X=w(R,z,M,y);R.onBeforeShadow(i,R,C,F,D,X,null),i.renderBufferDirect(F,null,D,X,R,null),R.onAfterShadow(i,R,C,F,D,X,null)}}const L=R.children;for(let D=0,z=L.length;D<z;D++)S(L[D],C,F,M,y)}function U(R){R.target.removeEventListener("dispose",U);for(const F in h){const M=h[F],y=R.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const Wp={[Vr]:Hr,[Wr]:qr,[Xr]:Zr,[Ci]:Yr,[Hr]:Vr,[qr]:Wr,[Zr]:Xr,[Yr]:Ci};function Xp(i,t){function e(){let I=!1;const tt=new ie;let V=null;const K=new ie(0,0,0,0);return{setMask:function(dt){V!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),V=dt)},setLocked:function(dt){I=dt},setClear:function(dt,ht,Dt,oe,ge){ge===!0&&(dt*=oe,ht*=oe,Dt*=oe),tt.set(dt,ht,Dt,oe),K.equals(tt)===!1&&(i.clearColor(dt,ht,Dt,oe),K.copy(tt))},reset:function(){I=!1,V=null,K.set(-1,0,0,0)}}}function n(){let I=!1,tt=!1,V=null,K=null,dt=null;return{setReversed:function(ht){if(tt!==ht){const Dt=t.get("EXT_clip_control");tt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const oe=dt;dt=null,this.setClear(oe)}tt=ht},getReversed:function(){return tt},setTest:function(ht){ht?st(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(ht){V!==ht&&!I&&(i.depthMask(ht),V=ht)},setFunc:function(ht){if(tt&&(ht=Wp[ht]),K!==ht){switch(ht){case Vr:i.depthFunc(i.NEVER);break;case Hr:i.depthFunc(i.ALWAYS);break;case Wr:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case Xr:i.depthFunc(i.EQUAL);break;case Yr:i.depthFunc(i.GEQUAL);break;case qr:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=ht}},setLocked:function(ht){I=ht},setClear:function(ht){dt!==ht&&(tt&&(ht=1-ht),i.clearDepth(ht),dt=ht)},reset:function(){I=!1,V=null,K=null,dt=null,tt=!1}}}function s(){let I=!1,tt=null,V=null,K=null,dt=null,ht=null,Dt=null,oe=null,ge=null;return{setTest:function(qt){I||(qt?st(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(qt){tt!==qt&&!I&&(i.stencilMask(qt),tt=qt)},setFunc:function(qt,Se,Je){(V!==qt||K!==Se||dt!==Je)&&(i.stencilFunc(qt,Se,Je),V=qt,K=Se,dt=Je)},setOp:function(qt,Se,Je){(ht!==qt||Dt!==Se||oe!==Je)&&(i.stencilOp(qt,Se,Je),ht=qt,Dt=Se,oe=Je)},setLocked:function(qt){I=qt},setClear:function(qt){ge!==qt&&(i.clearStencil(qt),ge=qt)},reset:function(){I=!1,tt=null,V=null,K=null,dt=null,ht=null,Dt=null,oe=null,ge=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap;let c={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,u=null,b=null,w=null,S=null,U=null,R=null,C=new Ht(0,0,0),F=0,M=!1,y=null,P=null,L=null,D=null,z=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,j=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=j>=2);let at=null,pt={};const yt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),jt=new ie().fromArray(yt),Z=new ie().fromArray(Nt);function nt(I,tt,V,K){const dt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(I,ht),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<V;Dt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(tt+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ht}const xt={};xt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Ci),Ct(!1),Ft(qa),st(i.CULL_FACE),A(Un);function st(I){c[I]!==!0&&(i.enable(I),c[I]=!0)}function Tt(I){c[I]!==!1&&(i.disable(I),c[I]=!1)}function Wt(I,tt){return d[I]!==tt?(i.bindFramebuffer(I,tt),d[I]=tt,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Rt(I,tt){let V=f,K=!1;if(I){V=p.get(tt),V===void 0&&(V=[],p.set(tt,V));const dt=I.textures;if(V.length!==dt.length||V[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Dt=dt.length;ht<Dt;ht++)V[ht]=i.COLOR_ATTACHMENT0+ht;V.length=dt.length,K=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,K=!0);K&&i.drawBuffers(V)}function se(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const re={[Jn]:i.FUNC_ADD,[Wl]:i.FUNC_SUBTRACT,[Xl]:i.FUNC_REVERSE_SUBTRACT};re[Yl]=i.MIN,re[ql]=i.MAX;const it={[Zl]:i.ZERO,[Kl]:i.ONE,[$l]:i.SRC_COLOR,[kr]:i.SRC_ALPHA,[nc]:i.SRC_ALPHA_SATURATE,[tc]:i.DST_COLOR,[Jl]:i.DST_ALPHA,[jl]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[ec]:i.ONE_MINUS_DST_COLOR,[Ql]:i.ONE_MINUS_DST_ALPHA,[ic]:i.CONSTANT_COLOR,[sc]:i.ONE_MINUS_CONSTANT_COLOR,[rc]:i.CONSTANT_ALPHA,[ac]:i.ONE_MINUS_CONSTANT_ALPHA};function A(I,tt,V,K,dt,ht,Dt,oe,ge,qt){if(I===Un){_===!0&&(Tt(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),I!==Hl){if(I!==m||qt!==M){if((u!==Jn||S!==Jn)&&(i.blendEquation(i.FUNC_ADD),u=Jn,S=Jn),qt)switch(I){case wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFunc(i.ONE,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,w=null,U=null,R=null,C.set(0,0,0),F=0,m=I,M=qt}return}dt=dt||tt,ht=ht||V,Dt=Dt||K,(tt!==u||dt!==S)&&(i.blendEquationSeparate(re[tt],re[dt]),u=tt,S=dt),(V!==b||K!==w||ht!==U||Dt!==R)&&(i.blendFuncSeparate(it[V],it[K],it[ht],it[Dt]),b=V,w=K,U=ht,R=Dt),(oe.equals(C)===!1||ge!==F)&&(i.blendColor(oe.r,oe.g,oe.b,ge),C.copy(oe),F=ge),m=I,M=!1}function Xt(I,tt){I.side===hn?Tt(i.CULL_FACE):st(i.CULL_FACE);let V=I.side===Ne;tt&&(V=!V),Ct(V),I.blending===wi&&I.transparent===!1?A(Un):A(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const K=I.stencilWrite;o.setTest(K),K&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),te(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function Ft(I){I!==kl?(st(i.CULL_FACE),I!==P&&(I===qa?i.cullFace(i.BACK):I===Gl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),P=I}function Mt(I){I!==L&&(q&&i.lineWidth(I),L=I)}function te(I,tt,V){I?(st(i.POLYGON_OFFSET_FILL),(D!==tt||z!==V)&&(i.polygonOffset(tt,V),D=tt,z=V)):Tt(i.POLYGON_OFFSET_FILL)}function St(I){I?st(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function T(I){I===void 0&&(I=i.TEXTURE0+X-1),at!==I&&(i.activeTexture(I),at=I)}function x(I,tt,V){V===void 0&&(at===null?V=i.TEXTURE0+X-1:V=at);let K=pt[V];K===void 0&&(K={type:void 0,texture:void 0},pt[V]=K),(K.type!==I||K.texture!==tt)&&(at!==V&&(i.activeTexture(V),at=V),i.bindTexture(I,tt||xt[I]),K.type=I,K.texture=tt)}function B(){const I=pt[at];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Vt(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(I){jt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),jt.copy(I))}function ft(I){Z.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function kt(I,tt){let V=h.get(tt);V===void 0&&(V=new WeakMap,h.set(tt,V));let K=V.get(I);K===void 0&&(K=i.getUniformBlockIndex(tt,I.name),V.set(I,K))}function ct(I,tt){const K=h.get(tt).get(I);l.get(tt)!==K&&(i.uniformBlockBinding(tt,K,I.__bindingPointIndex),l.set(tt,K))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},at=null,pt={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,u=null,b=null,w=null,S=null,U=null,R=null,C=new Ht(0,0,0),F=0,M=!1,y=null,P=null,L=null,D=null,z=null,jt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Tt,bindFramebuffer:Wt,drawBuffers:Rt,useProgram:se,setBlending:A,setMaterial:Xt,setFlipSided:Ct,setCullFace:Ft,setLineWidth:Mt,setPolygonOffset:te,setScissorTest:St,activeTexture:T,bindTexture:x,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:gt,texImage3D:wt,updateUBOMapping:kt,uniformBlockBinding:ct,texStorage2D:Vt,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:vt,compressedTexSubImage2D:ot,compressedTexSubImage3D:mt,scissor:It,viewport:ft,reset:Et}}function Yp(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new zt,c=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return f?new OffscreenCanvas(T,x):as("canvas")}function _(T,x,B){let $=1;const J=St(T);if((J.width>B||J.height>B)&&($=B/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor($*J.width),vt=Math.floor($*J.height);d===void 0&&(d=g(Y,vt));const ot=x?g(Y,vt):d;return ot.width=Y,ot.height=vt,ot.getContext("2d").drawImage(T,0,0,Y,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+vt+")."),ot}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function u(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,x,B,$,J=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=x;if(x===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),x===i.RGBA){const vt=J?js:$t.getTransfer($);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=vt===ee?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function S(T,x){let B;return T?x===null||x===ni||x===Li?B=i.DEPTH24_STENCIL8:x===Tn?B=i.DEPTH32F_STENCIL8:x===rs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ni||x===Li?B=i.DEPTH_COMPONENT24:x===Tn?B=i.DEPTH_COMPONENT32F:x===rs&&(B=i.DEPTH_COMPONENT16),B}function U(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==on&&T.minFilter!==un?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function R(T){const x=T.target;x.removeEventListener("dispose",R),F(x),x.isVideoTexture&&c.delete(x)}function C(T){const x=T.target;x.removeEventListener("dispose",C),y(x)}function F(T){const x=n.get(T);if(x.__webglInit===void 0)return;const B=T.source,$=p.get(B);if($){const J=$[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(T),Object.keys($).length===0&&p.delete(B)}n.remove(T)}function M(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const B=T.source,$=p.get(B);delete $[x.__cacheKey],a.memory.textures--}function y(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let J=0;J<x.__webglFramebuffer[$].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[$][J]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=T.textures;for(let $=0,J=B.length;$<J;$++){const Y=n.get(B[$]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(T)}let P=0;function L(){P=0}function D(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function z(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function X(T,x){const B=n.get(T);if(T.isVideoTexture&&Mt(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,T,x);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function q(T,x){const B=n.get(T);if(T.version>0&&B.__version!==T.version){Z(B,T,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function j(T,x){const B=n.get(T);if(T.version>0&&B.__version!==T.version){Z(B,T,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function W(T,x){const B=n.get(T);if(T.version>0&&B.__version!==T.version){nt(B,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}const at={[ss]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},pt={[on]:i.NEAREST,[mc]:i.NEAREST_MIPMAP_NEAREST,[vs]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[rr]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},yt={[vc]:i.NEVER,[bc]:i.ALWAYS,[yc]:i.LESS,[_l]:i.LEQUAL,[Sc]:i.EQUAL,[Ec]:i.GEQUAL,[Mc]:i.GREATER,[Tc]:i.NOTEQUAL};function Nt(T,x){if(x.type===Tn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===un||x.magFilter===rr||x.magFilter===vs||x.magFilter===ei||x.minFilter===un||x.minFilter===rr||x.minFilter===vs||x.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,at[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,at[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,at[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,pt[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,pt[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===on||x.minFilter!==vs&&x.minFilter!==ei||x.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function jt(T,x){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",R));const $=x.source;let J=p.get($);J===void 0&&(J={},p.set($,J));const Y=z(x);if(Y!==T.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[Y].usedTimes++;const vt=J[T.__cacheKey];vt!==void 0&&(J[T.__cacheKey].usedTimes--,vt.usedTimes===0&&M(x)),T.__cacheKey=Y,T.__webglTexture=J[Y].texture}return B}function Z(T,x,B){let $=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=i.TEXTURE_3D);const J=jt(T,x),Y=x.source;e.bindTexture($,T.__webglTexture,i.TEXTURE0+B);const vt=n.get(Y);if(Y.version!==vt.__version||J===!0){e.activeTexture(i.TEXTURE0+B);const ot=$t.getPrimaries($t.workingColorSpace),mt=x.colorSpace===Dn?null:$t.getPrimaries(x.colorSpace),Vt=x.colorSpace===Dn||ot===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Q=_(x.image,!1,s.maxTextureSize);Q=te(x,Q);const gt=r.convert(x.format,x.colorSpace),wt=r.convert(x.type);let It=w(x.internalFormat,gt,wt,x.colorSpace,x.isVideoTexture);Nt($,x);let ft;const kt=x.mipmaps,ct=x.isVideoTexture!==!0,Et=vt.__version===void 0||J===!0,I=Y.dataReady,tt=U(x,Q);if(x.isDepthTexture)It=S(x.format===Di,x.type),Et&&(ct?e.texStorage2D(i.TEXTURE_2D,1,It,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,It,Q.width,Q.height,0,gt,wt,null));else if(x.isDataTexture)if(kt.length>0){ct&&Et&&e.texStorage2D(i.TEXTURE_2D,tt,It,kt[0].width,kt[0].height);for(let V=0,K=kt.length;V<K;V++)ft=kt[V],ct?I&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,ft.width,ft.height,gt,wt,ft.data):e.texImage2D(i.TEXTURE_2D,V,It,ft.width,ft.height,0,gt,wt,ft.data);x.generateMipmaps=!1}else ct?(Et&&e.texStorage2D(i.TEXTURE_2D,tt,It,Q.width,Q.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,gt,wt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,It,Q.width,Q.height,0,gt,wt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ct&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,It,kt[0].width,kt[0].height,Q.depth);for(let V=0,K=kt.length;V<K;V++)if(ft=kt[V],x.format!==an)if(gt!==null)if(ct){if(I)if(x.layerUpdates.size>0){const dt=Eo(ft.width,ft.height,x.format,x.type);for(const ht of x.layerUpdates){const Dt=ft.data.subarray(ht*dt/ft.data.BYTES_PER_ELEMENT,(ht+1)*dt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,ht,ft.width,ft.height,1,gt,Dt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,ft.width,ft.height,Q.depth,gt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,It,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,ft.width,ft.height,Q.depth,gt,wt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,It,ft.width,ft.height,Q.depth,0,gt,wt,ft.data)}else{ct&&Et&&e.texStorage2D(i.TEXTURE_2D,tt,It,kt[0].width,kt[0].height);for(let V=0,K=kt.length;V<K;V++)ft=kt[V],x.format!==an?gt!==null?ct?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,ft.width,ft.height,gt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,V,It,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?I&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,ft.width,ft.height,gt,wt,ft.data):e.texImage2D(i.TEXTURE_2D,V,It,ft.width,ft.height,0,gt,wt,ft.data)}else if(x.isDataArrayTexture)if(ct){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,It,Q.width,Q.height,Q.depth),I)if(x.layerUpdates.size>0){const V=Eo(Q.width,Q.height,x.format,x.type);for(const K of x.layerUpdates){const dt=Q.data.subarray(K*V/Q.data.BYTES_PER_ELEMENT,(K+1)*V/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,gt,wt,dt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,wt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,Q.width,Q.height,Q.depth,0,gt,wt,Q.data);else if(x.isData3DTexture)ct?(Et&&e.texStorage3D(i.TEXTURE_3D,tt,It,Q.width,Q.height,Q.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,wt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,It,Q.width,Q.height,Q.depth,0,gt,wt,Q.data);else if(x.isFramebufferTexture){if(Et)if(ct)e.texStorage2D(i.TEXTURE_2D,tt,It,Q.width,Q.height);else{let V=Q.width,K=Q.height;for(let dt=0;dt<tt;dt++)e.texImage2D(i.TEXTURE_2D,dt,It,V,K,0,gt,wt,null),V>>=1,K>>=1}}else if(kt.length>0){if(ct&&Et){const V=St(kt[0]);e.texStorage2D(i.TEXTURE_2D,tt,It,V.width,V.height)}for(let V=0,K=kt.length;V<K;V++)ft=kt[V],ct?I&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,gt,wt,ft):e.texImage2D(i.TEXTURE_2D,V,It,gt,wt,ft);x.generateMipmaps=!1}else if(ct){if(Et){const V=St(Q);e.texStorage2D(i.TEXTURE_2D,tt,It,V.width,V.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,wt,Q)}else e.texImage2D(i.TEXTURE_2D,0,It,gt,wt,Q);m(x)&&u($),vt.__version=Y.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function nt(T,x,B){if(x.image.length!==6)return;const $=jt(T,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);const Y=n.get(J);if(J.version!==Y.__version||$===!0){e.activeTexture(i.TEXTURE0+B);const vt=$t.getPrimaries($t.workingColorSpace),ot=x.colorSpace===Dn?null:$t.getPrimaries(x.colorSpace),mt=x.colorSpace===Dn||vt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Vt=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!Vt&&!Q?gt[K]=_(x.image[K],!0,s.maxCubemapSize):gt[K]=Q?x.image[K].image:x.image[K],gt[K]=te(x,gt[K]);const wt=gt[0],It=r.convert(x.format,x.colorSpace),ft=r.convert(x.type),kt=w(x.internalFormat,It,ft,x.colorSpace),ct=x.isVideoTexture!==!0,Et=Y.__version===void 0||$===!0,I=J.dataReady;let tt=U(x,wt);Nt(i.TEXTURE_CUBE_MAP,x);let V;if(Vt){ct&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,kt,wt.width,wt.height);for(let K=0;K<6;K++){V=gt[K].mipmaps;for(let dt=0;dt<V.length;dt++){const ht=V[dt];x.format!==an?It!==null?ct?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ht.width,ht.height,It,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,kt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ht.width,ht.height,It,ft,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,kt,ht.width,ht.height,0,It,ft,ht.data)}}}else{if(V=x.mipmaps,ct&&Et){V.length>0&&tt++;const K=St(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,kt,K.width,K.height)}for(let K=0;K<6;K++)if(Q){ct?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,It,ft,gt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,kt,gt[K].width,gt[K].height,0,It,ft,gt[K].data);for(let dt=0;dt<V.length;dt++){const Dt=V[dt].image[K].image;ct?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,Dt.width,Dt.height,It,ft,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,kt,Dt.width,Dt.height,0,It,ft,Dt.data)}}else{ct?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,It,ft,gt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,kt,It,ft,gt[K]);for(let dt=0;dt<V.length;dt++){const ht=V[dt];ct?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,It,ft,ht.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,kt,It,ft,ht.image[K])}}}m(x)&&u(i.TEXTURE_CUBE_MAP),Y.__version=J.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function xt(T,x,B,$,J,Y){const vt=r.convert(B.format,B.colorSpace),ot=r.convert(B.type),mt=w(B.internalFormat,vt,ot,B.colorSpace),Vt=n.get(x),Q=n.get(B);if(Q.__renderTarget=x,!Vt.__hasExternalTextures){const gt=Math.max(1,x.width>>Y),wt=Math.max(1,x.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,mt,gt,wt,x.depth,0,vt,ot,null):e.texImage2D(J,Y,mt,gt,wt,0,vt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,J,Q.__webglTexture,0,Ct(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,J,Q.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(T,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const $=x.depthTexture,J=$&&$.isDepthTexture?$.type:null,Y=S(x.stencilBuffer,J),vt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Ct(x);Ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Y,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,T)}else{const $=x.textures;for(let J=0;J<$.length;J++){const Y=$[J],vt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),mt=w(Y.internalFormat,vt,ot,Y.colorSpace),Vt=Ct(x);B&&Ft(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,mt,x.width,x.height):Ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt,mt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,mt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const J=$.__webglTexture,Y=Ct(x);if(x.depthTexture.format===Ai)Ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===Di)Ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Wt(T){const x=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=$}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Tt(x.__webglFramebuffer,T)}else if(B){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=i.createRenderbuffer(),st(x.__webglDepthbuffer[$],T,!1);else{const J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),st(x.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(T,x,B){const $=n.get(T);x!==void 0&&xt($.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Wt(T)}function se(T){const x=T.texture,B=n.get(T),$=n.get(x);T.addEventListener("dispose",C);const J=T.textures,Y=T.isWebGLCubeRenderTarget===!0,vt=J.length>1;if(vt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=x.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[ot]=[];for(let mt=0;mt<x.mipmaps.length;mt++)B.__webglFramebuffer[ot][mt]=i.createFramebuffer()}else B.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ot=0;ot<x.mipmaps.length;ot++)B.__webglFramebuffer[ot]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ot=0,mt=J.length;ot<mt;ot++){const Vt=n.get(J[ot]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ft(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){const mt=J[ot];B.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ot]);const Vt=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),gt=w(mt.internalFormat,Vt,Q,mt.colorSpace,T.isXRRenderTarget===!0),wt=Ct(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,B.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),st(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,x);for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0)for(let mt=0;mt<x.mipmaps.length;mt++)xt(B.__webglFramebuffer[ot][mt],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,mt);else xt(B.__webglFramebuffer[ot],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(x)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ot=0,mt=J.length;ot<mt;ot++){const Vt=J[ot],Q=n.get(Vt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Nt(i.TEXTURE_2D,Vt),xt(B.__webglFramebuffer,T,Vt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),m(Vt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),Nt(ot,x),x.mipmaps&&x.mipmaps.length>0)for(let mt=0;mt<x.mipmaps.length;mt++)xt(B.__webglFramebuffer[mt],T,x,i.COLOR_ATTACHMENT0,ot,mt);else xt(B.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,ot,0);m(x)&&u(ot),e.unbindTexture()}T.depthBuffer&&Wt(T)}function re(T){const x=T.textures;for(let B=0,$=x.length;B<$;B++){const J=x[B];if(m(J)){const Y=b(T),vt=n.get(J).__webglTexture;e.bindTexture(Y,vt),u(Y),e.unbindTexture()}}}const it=[],A=[];function Xt(T){if(T.samples>0){if(Ft(T)===!1){const x=T.textures,B=T.width,$=T.height;let J=i.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(T),ot=x.length>1;if(ot)for(let mt=0;mt<x.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);const Vt=n.get(x[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Vt,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,J,i.NEAREST),l===!0&&(it.length=0,A.length=0,it.push(i.COLOR_ATTACHMENT0+mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(it.push(Y),A.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let mt=0;mt<x.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);const Vt=n.get(x[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ct(T){return Math.min(s.maxSamples,T.samples)}function Ft(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Mt(T){const x=a.render.frame;c.get(T)!==x&&(c.set(T,x),T.update())}function te(T,x){const B=T.colorSpace,$=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==Ui&&B!==Dn&&($t.getTransfer(B)===ee?($!==an||J!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function St(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Rt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Ft}function qp(i,t){function e(n,s=Dn){let r;const a=$t.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===al)return i.BYTE;if(n===ol)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===cl)return i.ALPHA;if(n===hl)return i.RGB;if(n===an)return i.RGBA;if(n===dl)return i.LUMINANCE;if(n===ul)return i.LUMINANCE_ALPHA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===pl)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===Hs||n===Ws||n===Xs||n===Ys)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jr||n===Qr||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===da||n===ua||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===da)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qs||n===va||n===ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qs)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===Sa||n===Ma||n===Ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Zp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kp=`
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

}`;class $p{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ce,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bn({vertexShader:Zp,fragmentShader:Kp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _t(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jp extends Fi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,p=null,f=null,g=null;const _=new $p,m=e.getContextAttributes();let u=null,b=null;const w=[],S=[],U=new zt;let R=null;const C=new Ue;C.viewport=new ie;const F=new Ue;F.viewport=new ie;const M=[C,F],y=new _h;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=w[Z];return nt===void 0&&(nt=new Ar,w[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=w[Z];return nt===void 0&&(nt=new Ar,w[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=w[Z];return nt===void 0&&(nt=new Ar,w[Z]=nt),nt.getHandSpace()};function D(Z){const nt=S.indexOf(Z.inputSource);if(nt===-1)return;const xt=w[nt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,h||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<w.length;Z++){const nt=S[Z];nt!==null&&(S[Z]=null,w[Z].disconnect(nt))}P=null,L=null,_.reset(),t.setRenderTarget(u),f=null,p=null,d=null,s=null,b=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,st=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?Di:Ai,st=m.stencil?Li:ni);const Wt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Wt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new ii(p.textureWidth,p.textureHeight,{format:an,type:wn,depthTexture:new Cl(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ii(f.framebufferWidth,f.framebufferHeight,{format:an,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(Z){for(let nt=0;nt<Z.removed.length;nt++){const xt=Z.removed[nt],st=S.indexOf(xt);st>=0&&(S[st]=null,w[st].disconnect(xt))}for(let nt=0;nt<Z.added.length;nt++){const xt=Z.added[nt];let st=S.indexOf(xt);if(st===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=S.length){S.push(xt),st=Wt;break}else if(S[Wt]===null){S[Wt]=xt,st=Wt;break}if(st===-1)break}const Tt=w[st];Tt&&Tt.connect(xt)}}const q=new O,j=new O;function W(Z,nt,xt){q.setFromMatrixPosition(nt.matrixWorld),j.setFromMatrixPosition(xt.matrixWorld);const st=q.distanceTo(j),Tt=nt.projectionMatrix.elements,Wt=xt.projectionMatrix.elements,Rt=Tt[14]/(Tt[10]-1),se=Tt[14]/(Tt[10]+1),re=(Tt[9]+1)/Tt[5],it=(Tt[9]-1)/Tt[5],A=(Tt[8]-1)/Tt[0],Xt=(Wt[8]+1)/Wt[0],Ct=Rt*A,Ft=Rt*Xt,Mt=st/(-A+Xt),te=Mt*-A;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(te),Z.translateZ(Mt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Tt[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const St=Rt+Mt,T=se+Mt,x=Ct-te,B=Ft+(st-te),$=re*se/T*St,J=it*se/T*St;Z.projectionMatrix.makePerspective(x,B,$,J,St,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let nt=Z.near,xt=Z.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),y.near=F.near=C.near=nt,y.far=F.far=C.far=xt,(P!==y.near||L!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,L=y.far),C.layers.mask=Z.layers.mask|2,F.layers.mask=Z.layers.mask|4,y.layers.mask=C.layers.mask|F.layers.mask;const st=Z.parent,Tt=y.cameras;at(y,st);for(let Wt=0;Wt<Tt.length;Wt++)at(Tt[Wt],st);Tt.length===2?W(y,C,F):y.projectionMatrix.copy(C.projectionMatrix),pt(Z,y,st)};function pt(Z,nt,xt){xt===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let yt=null;function Nt(Z,nt){if(c=nt.getViewerPose(h||a),g=nt,c!==null){const xt=c.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let st=!1;xt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Rt=0;Rt<xt.length;Rt++){const se=xt[Rt];let re=null;if(f!==null)re=f.getViewport(se);else{const A=d.getViewSubImage(p,se);re=A.viewport,Rt===0&&(t.setRenderTargetTextures(b,A.colorTexture,p.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(b))}let it=M[Rt];it===void 0&&(it=new Ue,it.layers.enable(Rt),it.viewport=new ie,M[Rt]=it),it.matrix.fromArray(se.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(se.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(re.x,re.y,re.width,re.height),Rt===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(it)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Rt=d.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(t,Rt,s.renderState)}}for(let xt=0;xt<w.length;xt++){const st=S[xt],Tt=w[xt];st!==null&&Tt!==void 0&&Tt.update(st,nt,h||a)}yt&&yt(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const jt=new Il;jt.setAnimationLoop(Nt),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}}const Yn=new pn,Jp=new ce;function Qp(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,El(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,w,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),c(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,S)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,b,w):u.isSpriteMaterial?h(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ne&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ne&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const b=t.get(u),w=b.envMap,S=b.envMapRotation;w&&(m.envMap.value=w,Yn.copy(S),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(Yn)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,w){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=w*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ne&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tm(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){const S=w.program;n.uniformBlockBinding(b,S)}function h(b,w){let S=s[b.id];S===void 0&&(g(b),S=c(b),s[b.id]=S,b.addEventListener("dispose",m));const U=w.program;n.updateUBOMapping(b,U);const R=t.render.frame;r[b.id]!==R&&(p(b),r[b.id]=R)}function c(b){const w=d();b.__bindingPointIndex=w;const S=i.createBuffer(),U=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,U,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){const w=s[b.id],S=b.uniforms,U=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,C=S.length;R<C;R++){const F=Array.isArray(S[R])?S[R]:[S[R]];for(let M=0,y=F.length;M<y;M++){const P=F[M];if(f(P,R,M,U)===!0){const L=P.__offset,D=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let X=0;X<D.length;X++){const q=D[X],j=_(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,L+z,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,w,S,U){const R=b.value,C=w+"_"+S;if(U[C]===void 0)return typeof R=="number"||typeof R=="boolean"?U[C]=R:U[C]=R.clone(),!0;{const F=U[C];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return U[C]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function g(b){const w=b.uniforms;let S=0;const U=16;for(let C=0,F=w.length;C<F;C++){const M=Array.isArray(w[C])?w[C]:[w[C]];for(let y=0,P=M.length;y<P;y++){const L=M[y],D=Array.isArray(L.value)?L.value:[L.value];for(let z=0,X=D.length;z<X;z++){const q=D[z],j=_(q),W=S%U,at=W%j.boundary,pt=W+at;S+=at,pt!==0&&U-pt<j.storage&&(S+=U-pt),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=j.storage}}}const R=S%U;return R>0&&(S+=U-R),b.__size=S,b.__cache={},this}function _(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){const w=b.target;w.removeEventListener("dispose",m);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:h,dispose:u}}class em{constructor(t={}){const{canvas:e=Ac(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=Nn,this.toneMappingExposure=1;const S=this;let U=!1,R=0,C=0,F=null,M=-1,y=null;const P=new ie,L=new ie;let D=null;const z=new Ht(0);let X=0,q=e.width,j=e.height,W=1,at=null,pt=null;const yt=new ie(0,0,q,j),Nt=new ie(0,0,q,j);let jt=!1;const Z=new za;let nt=!1,xt=!1;this.transmissionResolutionScale=1;const st=new ce,Tt=new ce,Wt=new O,Rt=new ie,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function it(){return F===null?W:1}let A=n;function Xt(v,N){return e.getContext(v,N)}try{const v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ra}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),A===null){const N="webgl2";if(A=Xt(N,v),A===null)throw Xt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ct,Ft,Mt,te,St,T,x,B,$,J,Y,vt,ot,mt,Vt,Q,gt,wt,It,ft,kt,ct,Et,I;function tt(){Ct=new df(A),Ct.init(),ct=new qp(A,Ct),Ft=new sf(A,Ct,t,ct),Mt=new Xp(A,Ct),Ft.reverseDepthBuffer&&p&&Mt.buffers.depth.setReversed(!0),te=new pf(A),St=new Lp,T=new Yp(A,Ct,Mt,St,Ft,ct,te),x=new af(S),B=new hf(S),$=new vh(A),Et=new ef(A,$),J=new uf(A,$,te,Et),Y=new gf(A,J,$,te),It=new mf(A,Ft,T),Q=new rf(St),vt=new Ip(S,x,B,Ct,Ft,Et,Q),ot=new Qp(S,St),mt=new Up,Vt=new kp(Ct),wt=new tf(S,x,B,Mt,Y,f,l),gt=new Hp(S,Y,Ft),I=new tm(A,te,Ft,Mt),ft=new nf(A,Ct,te),kt=new ff(A,Ct,te),te.programs=vt.programs,S.capabilities=Ft,S.extensions=Ct,S.properties=St,S.renderLists=mt,S.shadowMap=gt,S.state=Mt,S.info=te}tt();const V=new jp(S,A);this.xr=V,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const v=Ct.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Ct.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(v){v!==void 0&&(W=v,this.setSize(q,j,!1))},this.getSize=function(v){return v.set(q,j)},this.setSize=function(v,N,k=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=v,j=N,e.width=Math.floor(v*W),e.height=Math.floor(N*W),k===!0&&(e.style.width=v+"px",e.style.height=N+"px"),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(q*W,j*W).floor()},this.setDrawingBufferSize=function(v,N,k){q=v,j=N,W=k,e.width=Math.floor(v*k),e.height=Math.floor(N*k),this.setViewport(0,0,v,N)},this.getCurrentViewport=function(v){return v.copy(P)},this.getViewport=function(v){return v.copy(yt)},this.setViewport=function(v,N,k,G){v.isVector4?yt.set(v.x,v.y,v.z,v.w):yt.set(v,N,k,G),Mt.viewport(P.copy(yt).multiplyScalar(W).round())},this.getScissor=function(v){return v.copy(Nt)},this.setScissor=function(v,N,k,G){v.isVector4?Nt.set(v.x,v.y,v.z,v.w):Nt.set(v,N,k,G),Mt.scissor(L.copy(Nt).multiplyScalar(W).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(v){Mt.setScissorTest(jt=v)},this.setOpaqueSort=function(v){at=v},this.setTransparentSort=function(v){pt=v},this.getClearColor=function(v){return v.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,k=!0){let G=0;if(v){let E=!1;if(F!==null){const H=F.texture.format;E=H===Na||H===Ua||H===Da}if(E){const H=F.texture.type,et=H===wn||H===ni||H===rs||H===Li||H===Ia||H===La,lt=wt.getClearColor(),ut=wt.getClearAlpha(),Lt=lt.r,Pt=lt.g,bt=lt.b;et?(g[0]=Lt,g[1]=Pt,g[2]=bt,g[3]=ut,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Lt,_[1]=Pt,_[2]=bt,_[3]=ut,A.clearBufferiv(A.COLOR,0,_))}else G|=A.COLOR_BUFFER_BIT}N&&(G|=A.DEPTH_BUFFER_BIT),k&&(G|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),wt.dispose(),mt.dispose(),Vt.dispose(),St.dispose(),x.dispose(),B.dispose(),Y.dispose(),Et.dispose(),I.dispose(),vt.dispose(),V.dispose(),V.removeEventListener("sessionstart",ds),V.removeEventListener("sessionend",us),ln.stop()};function K(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const v=te.autoReset,N=gt.enabled,k=gt.autoUpdate,G=gt.needsUpdate,E=gt.type;tt(),te.autoReset=v,gt.enabled=N,gt.autoUpdate=k,gt.needsUpdate=G,gt.type=E}function ht(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Dt(v){const N=v.target;N.removeEventListener("dispose",Dt),oe(N)}function oe(v){ge(v),St.remove(v)}function ge(v){const N=St.get(v).programs;N!==void 0&&(N.forEach(function(k){vt.releaseProgram(k)}),v.isShaderMaterial&&vt.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,k,G,E,H){N===null&&(N=se);const et=E.isMesh&&E.matrixWorld.determinant()<0,lt=fs(v,N,k,G,E);Mt.setMaterial(G,et);let ut=k.index,Lt=1;if(G.wireframe===!0){if(ut=J.getWireframeAttribute(k),ut===void 0)return;Lt=2}const Pt=k.drawRange,bt=k.attributes.position;let Zt=Pt.start*Lt,Jt=(Pt.start+Pt.count)*Lt;H!==null&&(Zt=Math.max(Zt,H.start*Lt),Jt=Math.min(Jt,(H.start+H.count)*Lt)),ut!==null?(Zt=Math.max(Zt,0),Jt=Math.min(Jt,ut.count)):bt!=null&&(Zt=Math.max(Zt,0),Jt=Math.min(Jt,bt.count));const fe=Jt-Zt;if(fe<0||fe===1/0)return;Et.setup(E,G,lt,k,ut);let de,Kt=ft;if(ut!==null&&(de=$.get(ut),Kt=kt,Kt.setIndex(de)),E.isMesh)G.wireframe===!0?(Mt.setLineWidth(G.wireframeLinewidth*it()),Kt.setMode(A.LINES)):Kt.setMode(A.TRIANGLES);else if(E.isLine){let At=G.linewidth;At===void 0&&(At=1),Mt.setLineWidth(At*it()),E.isLineSegments?Kt.setMode(A.LINES):E.isLineLoop?Kt.setMode(A.LINE_LOOP):Kt.setMode(A.LINE_STRIP)}else E.isPoints?Kt.setMode(A.POINTS):E.isSprite&&Kt.setMode(A.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)Kn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Kt.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))Kt.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{const At=E._multiDrawStarts,Ee=E._multiDrawCounts,Qt=E._multiDrawCount,tn=ut?$.get(ut).bytesPerElement:1,ri=St.get(G).currentProgram.getUniforms();for(let Oe=0;Oe<Qt;Oe++)ri.setValue(A,"_gl_DrawID",Oe),Kt.render(At[Oe]/tn,Ee[Oe])}else if(E.isInstancedMesh)Kt.renderInstances(Zt,fe,E.count);else if(k.isInstancedBufferGeometry){const At=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ee=Math.min(k.instanceCount,At);Kt.renderInstances(Zt,fe,Ee)}else Kt.render(Zt,fe)};function qt(v,N,k){v.transparent===!0&&v.side===hn&&v.forceSinglePass===!1?(v.side=Ne,v.needsUpdate=!0,Qe(v,N,k),v.side=On,v.needsUpdate=!0,Qe(v,N,k),v.side=hn):Qe(v,N,k)}this.compile=function(v,N,k=null){k===null&&(k=v),u=Vt.get(k),u.init(N),w.push(u),k.traverseVisible(function(E){E.isLight&&E.layers.test(N.layers)&&(u.pushLight(E),E.castShadow&&u.pushShadow(E))}),v!==k&&v.traverseVisible(function(E){E.isLight&&E.layers.test(N.layers)&&(u.pushLight(E),E.castShadow&&u.pushShadow(E))}),u.setupLights();const G=new Set;return v.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;const H=E.material;if(H)if(Array.isArray(H))for(let et=0;et<H.length;et++){const lt=H[et];qt(lt,k,E),G.add(lt)}else qt(H,k,E),G.add(H)}),u=w.pop(),G},this.compileAsync=function(v,N,k=null){const G=this.compile(v,N,k);return new Promise(E=>{function H(){if(G.forEach(function(et){St.get(et).currentProgram.isReady()&&G.delete(et)}),G.size===0){E(v);return}setTimeout(H,10)}Ct.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let Se=null;function Je(v){Se&&Se(v)}function ds(){ln.stop()}function us(){ln.start()}const ln=new Il;ln.setAnimationLoop(Je),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(v){Se=v,V.setAnimationLoop(v),v===null?ln.stop():ln.start()},V.addEventListener("sessionstart",ds),V.addEventListener("sessionend",us),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(N),N=V.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,N,F),u=Vt.get(v,w.length),u.init(N),w.push(u),Tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(Tt),xt=this.localClippingEnabled,nt=Q.init(this.clippingPlanes,xt),m=mt.get(v,b.length),m.init(),b.push(m),V.enabled===!0&&V.isPresenting===!0){const H=S.xr.getDepthSensingMesh();H!==null&&zi(H,N,-1/0,S.sortObjects)}zi(v,N,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(at,pt),re=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,re&&wt.addToRenderList(m,v),this.info.render.frame++,nt===!0&&Q.beginShadows();const k=u.state.shadowsArray;gt.render(k,v,N),nt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,E=m.transmissive;if(u.setupLights(),N.isArrayCamera){const H=N.cameras;if(E.length>0)for(let et=0,lt=H.length;et<lt;et++){const ut=H[et];Gi(G,E,v,ut)}re&&wt.render(v);for(let et=0,lt=H.length;et<lt;et++){const ut=H[et];ki(m,v,ut,ut.viewport)}}else E.length>0&&Gi(G,E,v,N),re&&wt.render(v),ki(m,v,N);F!==null&&C===0&&(T.updateMultisampleRenderTarget(F),T.updateRenderTargetMipmap(F)),v.isScene===!0&&v.onAfterRender(S,v,N),Et.resetDefaultState(),M=-1,y=null,w.pop(),w.length>0?(u=w[w.length-1],nt===!0&&Q.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function zi(v,N,k,G){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)u.pushLight(v),v.castShadow&&u.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Z.intersectsSprite(v)){G&&Rt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Tt);const et=Y.update(v),lt=v.material;lt.visible&&m.push(v,et,lt,k,Rt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Z.intersectsObject(v))){const et=Y.update(v),lt=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Rt.copy(v.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),Rt.copy(et.boundingSphere.center)),Rt.applyMatrix4(v.matrixWorld).applyMatrix4(Tt)),Array.isArray(lt)){const ut=et.groups;for(let Lt=0,Pt=ut.length;Lt<Pt;Lt++){const bt=ut[Lt],Zt=lt[bt.materialIndex];Zt&&Zt.visible&&m.push(v,et,Zt,k,Rt.z,bt)}}else lt.visible&&m.push(v,et,lt,k,Rt.z,null)}}const H=v.children;for(let et=0,lt=H.length;et<lt;et++)zi(H[et],N,k,G)}function ki(v,N,k,G){const E=v.opaque,H=v.transmissive,et=v.transparent;u.setupLightsView(k),nt===!0&&Q.setGlobalState(S.clippingPlanes,k),G&&Mt.viewport(P.copy(G)),E.length>0&&zn(E,N,k),H.length>0&&zn(H,N,k),et.length>0&&zn(et,N,k),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Gi(v,N,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new ii(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?os:wn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const H=u.state.transmissionRenderTarget[G.id],et=G.viewport||P;H.setSize(et.z*S.transmissionResolutionScale,et.w*S.transmissionResolutionScale);const lt=S.getRenderTarget();S.setRenderTarget(H),S.getClearColor(z),X=S.getClearAlpha(),X<1&&S.setClearColor(16777215,.5),S.clear(),re&&wt.render(k);const ut=S.toneMapping;S.toneMapping=Nn;const Lt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),nt===!0&&Q.setGlobalState(S.clippingPlanes,G),zn(v,k,G),T.updateMultisampleRenderTarget(H),T.updateRenderTargetMipmap(H),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let bt=0,Zt=N.length;bt<Zt;bt++){const Jt=N[bt],fe=Jt.object,de=Jt.geometry,Kt=Jt.material,At=Jt.group;if(Kt.side===hn&&fe.layers.test(G.layers)){const Ee=Kt.side;Kt.side=Ne,Kt.needsUpdate=!0,Vi(fe,k,G,de,Kt,At),Kt.side=Ee,Kt.needsUpdate=!0,Pt=!0}}Pt===!0&&(T.updateMultisampleRenderTarget(H),T.updateRenderTargetMipmap(H))}S.setRenderTarget(lt),S.setClearColor(z,X),Lt!==void 0&&(G.viewport=Lt),S.toneMapping=ut}function zn(v,N,k){const G=N.isScene===!0?N.overrideMaterial:null;for(let E=0,H=v.length;E<H;E++){const et=v[E],lt=et.object,ut=et.geometry,Lt=G===null?et.material:G,Pt=et.group;lt.layers.test(k.layers)&&Vi(lt,N,k,ut,Lt,Pt)}}function Vi(v,N,k,G,E,H){v.onBeforeRender(S,N,k,G,E,H),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),E.onBeforeRender(S,N,k,G,v,H),E.transparent===!0&&E.side===hn&&E.forceSinglePass===!1?(E.side=Ne,E.needsUpdate=!0,S.renderBufferDirect(k,N,G,E,v,H),E.side=On,E.needsUpdate=!0,S.renderBufferDirect(k,N,G,E,v,H),E.side=hn):S.renderBufferDirect(k,N,G,E,v,H),v.onAfterRender(S,N,k,G,E,H)}function Qe(v,N,k){N.isScene!==!0&&(N=se);const G=St.get(v),E=u.state.lights,H=u.state.shadowsArray,et=E.state.version,lt=vt.getParameters(v,E.state,H,N,k),ut=vt.getProgramCacheKey(lt);let Lt=G.programs;G.environment=v.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(v.isMeshStandardMaterial?B:x).get(v.envMap||G.environment),G.envMapRotation=G.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Lt===void 0&&(v.addEventListener("dispose",Dt),Lt=new Map,G.programs=Lt);let Pt=Lt.get(ut);if(Pt!==void 0){if(G.currentProgram===Pt&&G.lightsStateVersion===et)return Hi(v,lt),Pt}else lt.uniforms=vt.getUniforms(v),v.onBeforeCompile(lt,S),Pt=vt.acquireProgram(lt,ut),Lt.set(ut,Pt),G.uniforms=lt.uniforms;const bt=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(bt.clippingPlanes=Q.uniform),Hi(v,lt),G.needsLights=ms(v),G.lightsStateVersion=et,G.needsLights&&(bt.ambientLightColor.value=E.state.ambient,bt.lightProbe.value=E.state.probe,bt.directionalLights.value=E.state.directional,bt.directionalLightShadows.value=E.state.directionalShadow,bt.spotLights.value=E.state.spot,bt.spotLightShadows.value=E.state.spotShadow,bt.rectAreaLights.value=E.state.rectArea,bt.ltc_1.value=E.state.rectAreaLTC1,bt.ltc_2.value=E.state.rectAreaLTC2,bt.pointLights.value=E.state.point,bt.pointLightShadows.value=E.state.pointShadow,bt.hemisphereLights.value=E.state.hemi,bt.directionalShadowMap.value=E.state.directionalShadowMap,bt.directionalShadowMatrix.value=E.state.directionalShadowMatrix,bt.spotShadowMap.value=E.state.spotShadowMap,bt.spotLightMatrix.value=E.state.spotLightMatrix,bt.spotLightMap.value=E.state.spotLightMap,bt.pointShadowMap.value=E.state.pointShadowMap,bt.pointShadowMatrix.value=E.state.pointShadowMatrix),G.currentProgram=Pt,G.uniformsList=null,Pt}function si(v){if(v.uniformsList===null){const N=v.currentProgram.getUniforms();v.uniformsList=Zs.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function Hi(v,N){const k=St.get(v);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function fs(v,N,k,G,E){N.isScene!==!0&&(N=se),T.resetTextureUnits();const H=N.fog,et=G.isMeshStandardMaterial?N.environment:null,lt=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ui,ut=(G.isMeshStandardMaterial?B:x).get(G.envMap||et),Lt=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Pt=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),bt=!!k.morphAttributes.position,Zt=!!k.morphAttributes.normal,Jt=!!k.morphAttributes.color;let fe=Nn;G.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(fe=S.toneMapping);const de=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Kt=de!==void 0?de.length:0,At=St.get(G),Ee=u.state.lights;if(nt===!0&&(xt===!0||v!==y)){const Pe=v===y&&G.id===M;Q.setState(G,v,Pe)}let Qt=!1;G.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Ee.state.version||At.outputColorSpace!==lt||E.isBatchedMesh&&At.batching===!1||!E.isBatchedMesh&&At.batching===!0||E.isBatchedMesh&&At.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&At.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&At.instancing===!1||!E.isInstancedMesh&&At.instancing===!0||E.isSkinnedMesh&&At.skinning===!1||!E.isSkinnedMesh&&At.skinning===!0||E.isInstancedMesh&&At.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&At.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&At.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&At.instancingMorph===!1&&E.morphTexture!==null||At.envMap!==ut||G.fog===!0&&At.fog!==H||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==Lt||At.vertexTangents!==Pt||At.morphTargets!==bt||At.morphNormals!==Zt||At.morphColors!==Jt||At.toneMapping!==fe||At.morphTargetsCount!==Kt)&&(Qt=!0):(Qt=!0,At.__version=G.version);let tn=At.currentProgram;Qt===!0&&(tn=Qe(G,N,E));let ri=!1,Oe=!1,Wi=!1;const le=tn.getUniforms(),We=At.uniforms;if(Mt.useProgram(tn.program)&&(ri=!0,Oe=!0,Wi=!0),G.id!==M&&(M=G.id,Oe=!0),ri||y!==v){Mt.buffers.depth.getReversed()?(st.copy(v.projectionMatrix),Cc(st),Pc(st),le.setValue(A,"projectionMatrix",st)):le.setValue(A,"projectionMatrix",v.projectionMatrix),le.setValue(A,"viewMatrix",v.matrixWorldInverse);const De=le.map.cameraPosition;De!==void 0&&De.setValue(A,Wt.setFromMatrixPosition(v.matrixWorld)),Ft.logarithmicDepthBuffer&&le.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&le.setValue(A,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,Oe=!0,Wi=!0)}if(E.isSkinnedMesh){le.setOptional(A,E,"bindMatrix"),le.setOptional(A,E,"bindMatrixInverse");const Pe=E.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),le.setValue(A,"boneTexture",Pe.boneTexture,T))}E.isBatchedMesh&&(le.setOptional(A,E,"batchingTexture"),le.setValue(A,"batchingTexture",E._matricesTexture,T),le.setOptional(A,E,"batchingIdTexture"),le.setValue(A,"batchingIdTexture",E._indirectTexture,T),le.setOptional(A,E,"batchingColorTexture"),E._colorsTexture!==null&&le.setValue(A,"batchingColorTexture",E._colorsTexture,T));const Xe=k.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&It.update(E,k,tn),(Oe||At.receiveShadow!==E.receiveShadow)&&(At.receiveShadow=E.receiveShadow,le.setValue(A,"receiveShadow",E.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(We.envMap.value=ut,We.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(We.envMapIntensity.value=N.environmentIntensity),Oe&&(le.setValue(A,"toneMappingExposure",S.toneMappingExposure),At.needsLights&&ps(We,Wi),H&&G.fog===!0&&ot.refreshFogUniforms(We,H),ot.refreshMaterialUniforms(We,G,W,j,u.state.transmissionRenderTarget[v.id]),Zs.upload(A,si(At),We,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Zs.upload(A,si(At),We,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&le.setValue(A,"center",E.center),le.setValue(A,"modelViewMatrix",E.modelViewMatrix),le.setValue(A,"normalMatrix",E.normalMatrix),le.setValue(A,"modelMatrix",E.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Pe=G.uniformsGroups;for(let De=0,sr=Pe.length;De<sr;De++){const kn=Pe[De];I.update(kn,tn),I.bind(kn,tn)}}return tn}function ps(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function ms(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,N,k){St.get(v.texture).__webglTexture=N,St.get(v.depthTexture).__webglTexture=k;const G=St.get(v);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=k===void 0,G.__autoAllocateDepthBuffer||Ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,N){const k=St.get(v);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const gs=A.createFramebuffer();this.setRenderTarget=function(v,N=0,k=0){F=v,R=N,C=k;let G=!0,E=null,H=!1,et=!1;if(v){const ut=St.get(v);if(ut.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(A.FRAMEBUFFER,null),G=!1;else if(ut.__webglFramebuffer===void 0)T.setupRenderTarget(v);else if(ut.__hasExternalTextures)T.rebindTextures(v,St.get(v.texture).__webglTexture,St.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const bt=v.depthTexture;if(ut.__boundDepthTexture!==bt){if(bt!==null&&St.has(bt)&&(v.width!==bt.image.width||v.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(v)}}const Lt=v.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(et=!0);const Pt=St.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Pt[N])?E=Pt[N][k]:E=Pt[N],H=!0):v.samples>0&&T.useMultisampledRTT(v)===!1?E=St.get(v).__webglMultisampledFramebuffer:Array.isArray(Pt)?E=Pt[k]:E=Pt,P.copy(v.viewport),L.copy(v.scissor),D=v.scissorTest}else P.copy(yt).multiplyScalar(W).floor(),L.copy(Nt).multiplyScalar(W).floor(),D=jt;if(k!==0&&(E=gs),Mt.bindFramebuffer(A.FRAMEBUFFER,E)&&G&&Mt.drawBuffers(v,E),Mt.viewport(P),Mt.scissor(L),Mt.setScissorTest(D),H){const ut=St.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,k)}else if(et){const ut=St.get(v.texture),Lt=N;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,ut.__webglTexture,k,Lt)}else if(v!==null&&k!==0){const ut=St.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ut.__webglTexture,k)}M=-1},this.readRenderTargetPixels=function(v,N,k,G,E,H,et){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=St.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&et!==void 0&&(lt=lt[et]),lt){Mt.bindFramebuffer(A.FRAMEBUFFER,lt);try{const ut=v.texture,Lt=ut.format,Pt=ut.type;if(!Ft.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-G&&k>=0&&k<=v.height-E&&A.readPixels(N,k,G,E,ct.convert(Lt),ct.convert(Pt),H)}finally{const ut=F!==null?St.get(F).__webglFramebuffer:null;Mt.bindFramebuffer(A.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(v,N,k,G,E,H,et){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=St.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&et!==void 0&&(lt=lt[et]),lt){const ut=v.texture,Lt=ut.format,Pt=ut.type;if(!Ft.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=v.width-G&&k>=0&&k<=v.height-E){Mt.bindFramebuffer(A.FRAMEBUFFER,lt);const bt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,bt),A.bufferData(A.PIXEL_PACK_BUFFER,H.byteLength,A.STREAM_READ),A.readPixels(N,k,G,E,ct.convert(Lt),ct.convert(Pt),0);const Zt=F!==null?St.get(F).__webglFramebuffer:null;Mt.bindFramebuffer(A.FRAMEBUFFER,Zt);const Jt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Rc(A,Jt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,bt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,H),A.deleteBuffer(bt),A.deleteSync(Jt),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,N=null,k=0){v.isTexture!==!0&&(Kn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,v=arguments[1]);const G=Math.pow(2,-k),E=Math.floor(v.image.width*G),H=Math.floor(v.image.height*G),et=N!==null?N.x:0,lt=N!==null?N.y:0;T.setTexture2D(v,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,et,lt,E,H),Mt.unbindTexture()};const _s=A.createFramebuffer(),xs=A.createFramebuffer();this.copyTextureToTexture=function(v,N,k=null,G=null,E=0,H=null){v.isTexture!==!0&&(Kn("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,v=arguments[1],N=arguments[2],H=arguments[3]||0,k=null),H===null&&(E!==0?(Kn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),H=E,E=0):H=0);let et,lt,ut,Lt,Pt,bt,Zt,Jt,fe;const de=v.isCompressedTexture?v.mipmaps[H]:v.image;if(k!==null)et=k.max.x-k.min.x,lt=k.max.y-k.min.y,ut=k.isBox3?k.max.z-k.min.z:1,Lt=k.min.x,Pt=k.min.y,bt=k.isBox3?k.min.z:0;else{const Xe=Math.pow(2,-E);et=Math.floor(de.width*Xe),lt=Math.floor(de.height*Xe),v.isDataArrayTexture?ut=de.depth:v.isData3DTexture?ut=Math.floor(de.depth*Xe):ut=1,Lt=0,Pt=0,bt=0}G!==null?(Zt=G.x,Jt=G.y,fe=G.z):(Zt=0,Jt=0,fe=0);const Kt=ct.convert(N.format),At=ct.convert(N.type);let Ee;N.isData3DTexture?(T.setTexture3D(N,0),Ee=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Ee=A.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Ee=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);const Qt=A.getParameter(A.UNPACK_ROW_LENGTH),tn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ri=A.getParameter(A.UNPACK_SKIP_PIXELS),Oe=A.getParameter(A.UNPACK_SKIP_ROWS),Wi=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,de.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,de.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Lt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Pt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,bt);const le=v.isDataArrayTexture||v.isData3DTexture,We=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){const Xe=St.get(v),Pe=St.get(N),De=St.get(Xe.__renderTarget),sr=St.get(Pe.__renderTarget);Mt.bindFramebuffer(A.READ_FRAMEBUFFER,De.__webglFramebuffer),Mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,sr.__webglFramebuffer);for(let kn=0;kn<ut;kn++)le&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,St.get(v).__webglTexture,E,bt+kn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,St.get(N).__webglTexture,H,fe+kn)),A.blitFramebuffer(Lt,Pt,et,lt,Zt,Jt,et,lt,A.DEPTH_BUFFER_BIT,A.NEAREST);Mt.bindFramebuffer(A.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(E!==0||v.isRenderTargetTexture||St.has(v)){const Xe=St.get(v),Pe=St.get(N);Mt.bindFramebuffer(A.READ_FRAMEBUFFER,_s),Mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,xs);for(let De=0;De<ut;De++)le?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Xe.__webglTexture,E,bt+De):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Xe.__webglTexture,E),We?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Pe.__webglTexture,H,fe+De):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Pe.__webglTexture,H),E!==0?A.blitFramebuffer(Lt,Pt,et,lt,Zt,Jt,et,lt,A.COLOR_BUFFER_BIT,A.NEAREST):We?A.copyTexSubImage3D(Ee,H,Zt,Jt,fe+De,Lt,Pt,et,lt):A.copyTexSubImage2D(Ee,H,Zt,Jt,Lt,Pt,et,lt);Mt.bindFramebuffer(A.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else We?v.isDataTexture||v.isData3DTexture?A.texSubImage3D(Ee,H,Zt,Jt,fe,et,lt,ut,Kt,At,de.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(Ee,H,Zt,Jt,fe,et,lt,ut,Kt,de.data):A.texSubImage3D(Ee,H,Zt,Jt,fe,et,lt,ut,Kt,At,de):v.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,H,Zt,Jt,et,lt,Kt,At,de.data):v.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,H,Zt,Jt,de.width,de.height,Kt,de.data):A.texSubImage2D(A.TEXTURE_2D,H,Zt,Jt,et,lt,Kt,At,de);A.pixelStorei(A.UNPACK_ROW_LENGTH,Qt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,tn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ri),A.pixelStorei(A.UNPACK_SKIP_ROWS,Oe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Wi),H===0&&N.generateMipmaps&&A.generateMipmap(Ee),Mt.unbindTexture()},this.copyTextureToTexture3D=function(v,N,k=null,G=null,E=0){return v.isTexture!==!0&&(Kn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,G=arguments[1]||null,v=arguments[2],N=arguments[3],E=arguments[4]||0),Kn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,N,k,G,E)},this.initRenderTarget=function(v){St.get(v).__webglFramebuffer===void 0&&T.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?T.setTextureCube(v,0):v.isData3DTexture?T.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?T.setTexture2DArray(v,0):T.setTexture2D(v,0),Mt.unbindTexture()},this.resetState=function(){R=0,C=0,F=null,Mt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}let qn=null;const nm=new dh;async function Fl(){if(qn)return qn;const i="/hjdodge/preview/assets/custom/manifest.json";try{const t=await fetch(i,{cache:"no-cache"});if(!t.ok)return qn={images:{},audio:{}},qn;const e=await t.json();qn={images:e.images??{},audio:e.audio??{},generatedAt:e.generatedAt}}catch{qn={images:{},audio:{}}}return qn}function Sn(i){return`/hjdodge/preview/${i.replace(/^\/+/,"")}`}async function Xa(i,t){const n=(await Fl()).images[i];return n?new Promise(s=>{nm.load(Sn(n),r=>{r.colorSpace=Re,s(r)},void 0,()=>s(t()))}):t()}function je(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ue(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("2D canvas context unavailable");return[e,n]}function be(i,t=1,e=1){const n=new ka(i);return n.wrapS=ss,n.wrapT=ss,n.repeat.set(t,e),n.colorSpace=Re,n.needsUpdate=!0,n}function im(){const[i,t]=ue(512,512),e=je(101);t.fillStyle="#2c2017",t.fillRect(0,0,512,512);const n=8,s=512/n;for(let r=0;r<n;r++){const a=r*s,o=Math.floor((e()-.5)*18);t.fillStyle=`rgb(${54+o}, ${38+Math.floor(o*.7)}, ${26+Math.floor(o*.5)})`,t.fillRect(0,a+1,512,s-2);for(let h=0;h<26;h++){const c=a+2+e()*(s-4);t.strokeStyle=e()>.5?"rgba(20, 13, 8, 0.35)":"rgba(90, 65, 44, 0.2)",t.lineWidth=1+e()*1.4,t.beginPath(),t.moveTo(0,c),t.bezierCurveTo(170,c+(e()-.5)*5,340,c+(e()-.5)*5,512,c),t.stroke()}t.fillStyle="#140d09",t.fillRect(0,a,512,2);const l=Math.floor((r*193+80)%440+32);t.fillRect(l,a,2,s),t.fillStyle="#1b1410",t.fillRect(l-6,a+10,3,3),t.fillRect(l-6,a+s-13,3,3)}for(let r=0;r<900;r++)t.fillStyle=`rgba(12, 9, 7, ${.08+e()*.14})`,t.fillRect(e()*512,e()*512,1+e()*3,1+e()*3);return be(i,3,3)}function sm(){const[i,t]=ue(512,512),e=je(202),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#2b251f"),n.addColorStop(.2,"#4a4134"),n.addColorStop(.78,"#41382c"),n.addColorStop(1,"#221c16"),t.fillStyle=n,t.fillRect(0,0,512,512);for(let s=0;s<512;s+=32)t.fillStyle=s%64===0?"rgba(28, 22, 17, 0.25)":"rgba(95, 82, 65, 0.1)",t.fillRect(s,0,14,512);for(let s=0;s<18;s++){const r=e()*512,a=60+e()*420,o=18+e()*44,l=t.createRadialGradient(r,a,4,r,a,o);l.addColorStop(0,"rgba(22, 16, 12, 0.36)"),l.addColorStop(1,"rgba(22, 16, 12, 0)"),t.fillStyle=l,t.beginPath(),t.arc(r,a,o,0,Math.PI*2),t.fill()}for(let s=0;s<1e3;s++)t.fillStyle=`rgba(18, 14, 11, ${.06+e()*.1})`,t.fillRect(e()*512,e()*512,2,2);return be(i,2,1)}function rm(){const[i,t]=ue(512,512),e=je(303);t.fillStyle="#2d2823",t.fillRect(0,0,512,512);for(let n=0;n<45;n++)t.fillStyle=`rgba(18, 15, 12, ${.12+e()*.2})`,t.beginPath(),t.arc(e()*512,e()*512,12+e()*38,0,Math.PI*2),t.fill();t.strokeStyle="rgba(14, 11, 9, 0.55)",t.lineWidth=1.4;for(let n=0;n<6;n++){let s=e()*512,r=e()*512;t.beginPath(),t.moveTo(s,r);for(let a=0;a<8;a++)s+=(e()-.5)*60,r+=(e()-.5)*60,t.lineTo(s,r);t.stroke()}return be(i,2,2)}function am(){const[i,t]=ue(256,256),e=je(404);t.fillStyle="#3b2619",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=3)t.fillStyle=e()>.5?"rgba(22, 13, 8, 0.28)":"rgba(84, 55, 36, 0.16)",t.fillRect(0,n,256,2);return be(i,1,1)}function om(){const[i,t]=ue(256,256),e=je(505);t.fillStyle="#4e3531",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)t.fillStyle="rgba(24, 14, 13, 0.2)",t.fillRect(n,0,1,256),t.fillRect(0,n,256,1);for(let n=0;n<400;n++)t.fillStyle=`rgba(18, 11, 10, ${.12+e()*.18})`,t.fillRect(e()*256,e()*256,2,2);return be(i,2,2)}function lm(){const[i,t]=ue(128,128),e=je(606);t.fillStyle="#4a4c4e",t.fillRect(0,0,128,128);for(let n=0;n<160;n++)t.fillStyle=e()>.4?"rgba(110, 52, 24, 0.35)":"rgba(25, 25, 27, 0.35)",t.fillRect(e()*128,e()*128,2+e()*6,2+e()*6);return be(i,1,1)}function cm(){const[i,t]=ue(256,256),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#1e2c3f"),e.addColorStop(.65,"#131d2b"),e.addColorStop(1,"#090e15"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=t.createRadialGradient(175,68,6,175,68,72);return n.addColorStop(0,"rgba(195, 218, 245, 0.72)"),n.addColorStop(1,"rgba(195, 218, 245, 0)"),t.fillStyle=n,t.fillRect(0,0,256,256),be(i,1,1)}function hm(){const[i,t]=ue(128,128);t.fillStyle="#cbb998",t.fillRect(0,0,128,128),t.fillStyle="#3b2b20";for(let e=22;e<=98;e+=14)t.fillRect(16,e,68+e*13%28,3);return be(i,1,1)}function dm(){const[i,t]=ue(512,512),e=je(707);t.fillStyle="#5c5a55",t.fillRect(0,0,512,512);const n=64;for(let s=0;s<512;s+=n)for(let r=0;r<512;r+=n){const a=Math.floor(78+(e()-.5)*18);t.fillStyle=`rgb(${a}, ${a-3}, ${a-8})`,t.fillRect(r+2,s+2,n-4,n-4)}t.strokeStyle="#1f1b19",t.lineWidth=3;for(let s=0;s<=512;s+=n)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<22;s++){const r=30+e()*452,a=40+e()*410,o=12+e()*38,l=t.createRadialGradient(r,a,2,r,a,o);l.addColorStop(0,"rgba(92, 11, 11, 0.85)"),l.addColorStop(.6,"rgba(64, 8, 8, 0.55)"),l.addColorStop(1,"rgba(64, 8, 8, 0)"),t.fillStyle=l,t.beginPath(),t.arc(r,a,o,0,Math.PI*2),t.fill(),t.fillStyle="rgba(78, 9, 9, 0.72)";const h=1+Math.floor(e()*3);for(let c=0;c<h;c++){const d=r+(e()-.5)*o,p=18+e()*90;t.fillRect(d,a,2+e()*3,Math.min(p,510-a))}}return be(i,2,2)}function Ko(i,t,e){const[n,s]=ue(512,512),r=je(i);s.fillStyle=`rgb(${t}, ${t-2}, ${t-5})`,s.fillRect(0,0,512,512);for(let a=0;a<65;a++){const o=r()*512,l=r()*512,h=16+r()*55,c=s.createRadialGradient(o,l,4,o,l,h),d=r()>.45?18:65;c.addColorStop(0,`rgba(${d}, ${d}, ${d}, 0.22)`),c.addColorStop(1,`rgba(${d}, ${d}, ${d}, 0)`),s.fillStyle=c,s.beginPath(),s.arc(o,l,h,0,Math.PI*2),s.fill()}s.strokeStyle="rgba(12, 11, 10, 0.48)",s.lineWidth=1.5;for(let a=0;a<7;a++){let o=r()*512,l=r()*512;s.beginPath(),s.moveTo(o,l);for(let h=0;h<10;h++)o+=(r()-.5)*48,l+=(r()-.5)*48,s.lineTo(o,l);s.stroke()}for(let a=0;a<1600;a++)s.fillStyle=`rgba(10, 10, 10, ${.07+r()*.14})`,s.fillRect(r()*512,r()*512,2,2);return be(n,e,e)}function um(){const[i,t]=ue(256,256),e=je(808),n=32;for(let s=0;s<256;s+=n)for(let r=0;r<256;r+=n){const o=(r+s)/n%2===0?78:42,l=Math.floor((e()-.5)*10);t.fillStyle=`rgb(${o+l}, ${o-4+l}, ${o-10+l})`,t.fillRect(r,s,n,n)}for(let s=0;s<350;s++)t.fillStyle=`rgba(16, 12, 9, ${.08+e()*.16})`,t.fillRect(e()*256,e()*256,2,2);return be(i,3,3)}function fm(){const[i,t]=ue(256,256),e=je(909);t.fillStyle="#471e1c",t.fillRect(0,0,256,256),t.strokeStyle="#7b5b32",t.lineWidth=8,t.strokeRect(14,14,228,228),t.lineWidth=2,t.strokeRect(28,28,200,200);for(let n=0;n<600;n++)t.fillStyle=`rgba(15, 8, 8, ${.12+e()*.2})`,t.fillRect(e()*256,e()*256,2,2);return be(i,1,1)}function pm(){const[i,t]=ue(512,512),e=je(1010);t.fillStyle="#252627",t.fillRect(0,0,512,512);const n=8,s=512/n;for(let r=0;r<n;r++){const a=r%2*64;for(let o=-64;o<512;o+=128){const l=Math.floor(42+(e()-.5)*14);t.fillStyle=`rgb(${l}, ${l+1}, ${l+3})`,t.fillRect(o+a+3,r*s+3,122,s-6)}}for(let r=0;r<1e3;r++)t.fillStyle=`rgba(10, 10, 12, ${.1+e()*.16})`,t.fillRect(e()*512,e()*512,2,2);return be(i,2,1)}function mm(){const[i,t]=ue(256,256),e=je(1111);t.fillStyle="#383b3e",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)t.fillStyle="rgba(20, 22, 24, 0.55)",t.fillRect(0,n,256,4),t.fillStyle="rgba(92, 96, 100, 0.25)",t.fillRect(0,n+4,256,3);for(let n=0;n<250;n++)t.fillStyle=`rgba(88, 42, 20, ${.1+e()*.22})`,t.fillRect(e()*256,e()*256,3+e()*6,3);return be(i,1,1)}function gm(){const[i,t]=ue(256,256),e=t.createRadialGradient(128,110,10,128,128,145);return e.addColorStop(0,"#3a2c24"),e.addColorStop(1,"#120d0b"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#090706",t.beginPath(),t.ellipse(128,96,42,52,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(128,215,76,68,0,Math.PI,0,!1),t.fill(),t.fillStyle="#c8b28e",t.beginPath(),t.arc(112,92,4,0,Math.PI*2),t.arc(144,92,4,0,Math.PI*2),t.fill(),be(i,1,1)}class _m{canvas;texture;ctx;photoImage=null;active=!1;timer=0;constructor(){[this.canvas,this.ctx]=ue(128,96),this.texture=new ka(this.canvas),this.texture.colorSpace=Re,this.drawOff()}setStaticPhoto(t){this.photoImage=t}setActive(t){this.active=t,t||this.drawOff()}drawOff(){this.ctx.fillStyle="#0c0e0e",this.ctx.fillRect(0,0,128,96),this.texture.needsUpdate=!0}update(t){if(!this.active||(this.timer+=t,this.timer<.06))return;this.timer=0;const e=this.ctx.createImageData(128,96),n=e.data;for(let s=0;s<n.length;s+=4){const r=Math.floor(Math.random()*215);n[s]=r,n[s+1]=r,n[s+2]=Math.min(255,r+12),n[s+3]=255}this.ctx.putImageData(e,0,0),this.ctx.fillStyle="rgba(220, 235, 240, 0.45)",this.ctx.fillRect(0,Math.floor(Math.random()*90),128,5),this.photoImage&&Math.random()>.78&&(this.ctx.save(),this.ctx.globalAlpha=.55,this.ctx.drawImage(this.photoImage,16,4,96,88),this.ctx.restore()),this.texture.needsUpdate=!0}}function Ol(i,t,e,n){const s=i.createRadialGradient(t*.5,e*.45,8,t*.5,e*.5,t*.6);s.addColorStop(0,n?"#c9bfa8":"#b7ad98"),s.addColorStop(.7,n?"#6e5e50":"#736558"),s.addColorStop(1,"#1a1412"),i.fillStyle=s,i.fillRect(0,0,t,e),i.strokeStyle="rgba(30, 18, 15, 0.55)",i.lineWidth=n?3:2;for(let a=0;a<6;a++){const o=e*(.24+a*.045);i.beginPath(),i.moveTo(t*.25,o),i.quadraticCurveTo(t*.5,o+(a%2===0?5:-3),t*.75,o),i.stroke()}for(const a of[t*.34,t*.66])i.fillStyle="#0e0909",i.beginPath(),i.ellipse(a,e*.42,t*.11,e*.09,0,0,Math.PI*2),i.fill(),i.fillStyle=n?"#e32626":"#f0eadb",i.beginPath(),i.arc(a,e*.42,n?t*.042:t*.032,0,Math.PI*2),i.fill(),i.fillStyle="#050505",i.beginPath(),i.arc(a,e*.42,t*.015,0,Math.PI*2),i.fill();i.fillStyle="rgba(25, 16, 14, 0.65)",i.beginPath(),i.moveTo(t*.5,e*.44),i.lineTo(t*.45,e*.6),i.lineTo(t*.55,e*.6),i.closePath(),i.fill(),i.fillStyle="#120707",i.beginPath(),i.ellipse(t*.5,e*.76,t*(n?.24:.16),e*(n?.14:.075),0,0,Math.PI*2),i.fill(),i.fillStyle="#d4cab4";const r=6;for(let a=0;a<r;a++){const o=t*(.37+a*.048);i.fillRect(o,e*.69,t*.028,e*.045),i.fillRect(o+2,e*.8,t*.024,e*.04)}}function xm(){const[i,t]=ue(256,256);return Ol(t,256,256,!1),be(i,1,1)}function vm(){const[i,t]=ue(512,512);return Ol(t,512,512,!0),i.toDataURL("image/png")}function ym(){const[i,t]=ue(256,256);return t.fillStyle="#d3b89c",t.fillRect(0,0,256,256),t.fillStyle="#292421",t.fillRect(0,0,256,46),t.strokeStyle="#1f1d1b",t.lineWidth=6,t.beginPath(),t.arc(82,118,30,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(174,118,30,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(112,118),t.lineTo(144,118),t.stroke(),t.lineWidth=5,t.beginPath(),t.arc(82,120,14,.15*Math.PI,.85*Math.PI),t.stroke(),t.beginPath(),t.arc(174,120,14,.15*Math.PI,.85*Math.PI),t.stroke(),t.fillStyle="#b49272",t.fillRect(120,128,16,28),t.fillStyle="#2f2925",t.fillRect(98,170,60,8),t.fillStyle="#5c3b36",t.beginPath(),t.ellipse(128,194,12,8,0,0,Math.PI*2),t.fill(),be(i,1,1)}function Sm(){const[i,t]=ue(256,128);t.clearRect(0,0,256,128),t.font="bold 54px Georgia, serif",t.textAlign="center",t.fillStyle="#d7e2ec",t.strokeStyle="#12151a",t.lineWidth=6,t.strokeText("Zzz...",128,82),t.fillText("Zzz...",128,82);const e=new ka(i);return e.colorSpace=Re,e.needsUpdate=!0,e}function Mm(){const[i,t]=ue(640,360),e=t.createLinearGradient(0,0,0,360);return e.addColorStop(0,"#090b10"),e.addColorStop(.6,"#14171f"),e.addColorStop(1,"#1c1816"),t.fillStyle=e,t.fillRect(0,0,640,360),t.fillStyle="#c8d6e6",t.beginPath(),t.arc(520,72,26,0,Math.PI*2),t.fill(),t.fillStyle="#141313",t.beginPath(),t.moveTo(220,175),t.lineTo(420,175),t.lineTo(640,360),t.lineTo(0,360),t.closePath(),t.fill(),t.fillStyle="#8b794a",t.fillRect(316,195,8,22),t.fillRect(314,240,12,34),t.fillRect(311,298,18,50),t.fillStyle="#2d3730",t.fillRect(235,165,170,56),t.fillRect(262,134,116,36),t.fillStyle="#e62c2c",t.fillRect(245,182,24,12),t.fillRect(371,182,24,12),t.fillStyle="#181110",t.fillRect(298,244,44,72),t.fillStyle="#cfc3ad",t.beginPath(),t.arc(320,228,20,0,Math.PI*2),t.fill(),t.fillStyle="#d92828",t.fillRect(311,222,5,5),t.fillRect(324,222,5,5),t.strokeStyle="#4e311d",t.lineWidth=7,t.beginPath(),t.moveTo(342,262),t.lineTo(372,222),t.stroke(),i.toDataURL("image/png")}function Tm(){const[i,t]=ue(640,360);return t.fillStyle="#171310",t.fillRect(0,0,640,360),t.fillStyle="#2c251f",t.fillRect(0,250,640,110),t.fillStyle="#5c6066",t.fillRect(90,180,190,115),t.fillStyle="#3d4146",t.fillRect(104,192,162,42),t.strokeStyle="#9ea6b0",t.lineWidth=4,t.beginPath(),t.moveTo(130,190),t.lineTo(155,222),t.lineTo(205,208),t.stroke(),t.fillStyle="#2a1f1c",t.fillRect(350,140,96,175),t.fillStyle="#cfc3ad",t.beginPath(),t.arc(398,108,38,0,Math.PI*2),t.fill(),t.fillStyle="#110a0a",t.beginPath(),t.arc(384,102,5,0,Math.PI*2),t.arc(412,102,5,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(398,128,14,9,0,0,Math.PI*2),t.fill(),t.fillStyle="#c92626",t.beginPath(),t.arc(335,210,18,0,Math.PI*2),t.fill(),t.fillStyle="#d9b594",t.fillRect(324,196,22,28),i.toDataURL("image/png")}function Em(){return{woodFloor:im(),wallpaper:sm(),ceiling:rm(),walnutWood:am(),fabric:om(),rustedMetal:lm(),windowGlass:cm(),paperNote:hm(),bloodTile:dm(),concreteFloor:Ko(1201,44,4),concreteWall:Ko(1202,54,2),kitchenTile:um(),carpet:fm(),prisonStone:pm(),garageShutter:mm(),portraitFallback:gm()}}class bm{ctx=null;ambienceStarted=!1;heartbeatTimer=0;tvGain=null;tvActive=!1;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t}this.ctx.state==="suspended"&&this.ctx.resume(),this.ambienceStarted||(this.startRoomAmbience(),this.setupTvStaticLoop(),this.ambienceStarted=!0)}startRoomAmbience(){if(!this.ctx)return;const t=this.ctx,e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);let r=0;for(let h=0;h<e;h++){const c=Math.random()*2-1;s[h]=(r+.02*c)/1.02,r=s[h]}const a=t.createBufferSource();a.buffer=n,a.loop=!0;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=115;const l=t.createGain();l.gain.value=.055,a.connect(o),o.connect(l),l.connect(t.destination),a.start()}setupTvStaticLoop(){if(!this.ctx)return;const t=this.ctx,e=t.sampleRate,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let l=0;l<e;l++)s[l]=Math.random()*2-1;const r=t.createBufferSource();r.buffer=n,r.loop=!0;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1450,a.Q.value=.9;const o=t.createGain();o.gain.value=0,r.connect(a),a.connect(o),o.connect(t.destination),r.start(),this.tvGain=o}setTvStaticVolume(t,e=1){if(!this.ctx||!this.tvGain)return;const n=t?Math.max(.01,Math.min(.11,.11*e)):0;this.tvGain.gain.setTargetAtTime(n,this.ctx.currentTime,.08),t&&!this.tvActive&&this.playButtonClick(),this.tvActive=t}playUiTap(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(220,t),e.frequency.exponentialRampToValueAtTime(110,t+.06),n.gain.setValueAtTime(.08,t),n.gain.exponentialRampToValueAtTime(.001,t+.065),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.07)}playFootstep(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine";const r=t?112+Math.random()*22:76+Math.random()*14;n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(34,e+.08),s.gain.setValueAtTime(t?.16:.07,e),s.gain.exponentialRampToValueAtTime(.001,e+.09),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.095)}playWoodCreak(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(240+Math.random()*45,t),e.frequency.linearRampToValueAtTime(170,t+.16),e.frequency.linearRampToValueAtTime(295,t+.28),n.type="bandpass",n.frequency.value=620,n.Q.value=5.5,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.085,t+.04),s.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.32)}playDoorCreak(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),r=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(t?145:210,e),n.frequency.linearRampToValueAtTime(t?260:120,e+.28),n.frequency.linearRampToValueAtTime(t?190:98,e+.45),s.type="bandpass",s.frequency.value=420,s.Q.value=4,r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.07,e+.05),r.gain.exponentialRampToValueAtTime(.001,e+.48),n.connect(s),s.connect(r),r.connect(this.ctx.destination),n.start(e),n.stop(e+.5)}playHide(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(t?160:110,e),n.frequency.exponentialRampToValueAtTime(t?72:165,e+.14),s.gain.setValueAtTime(.1,e),s.gain.exponentialRampToValueAtTime(.001,e+.15),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.16)}updateHidingHeartbeat(t,e){if(!e||!this.ctx){this.heartbeatTimer=0;return}this.heartbeatTimer-=t,this.heartbeatTimer<=0&&(this.heartbeatTimer=.95,this.playHeartbeat())}playHeartbeat(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const e of[0,.18]){const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(58,t+e),n.frequency.exponentialRampToValueAtTime(28,t+e+.12),s.gain.setValueAtTime(.09,t+e),s.gain.exponentialRampToValueAtTime(.001,t+e+.13),n.connect(s),s.connect(this.ctx.destination),n.start(t+e),n.stop(t+e+.14)}}playTrapPlace(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(540,t),e.frequency.exponentialRampToValueAtTime(140,t+.11),n.gain.setValueAtTime(.11,t),n.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.13)}playItemPickup(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(360,t),e.frequency.exponentialRampToValueAtTime(680,t+.09),n.gain.setValueAtTime(.1,t),n.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.12)}playItemDrop(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[[0,310],[.06,210]]){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(n,t+e),s.frequency.exponentialRampToValueAtTime(78,t+e+.08),r.gain.setValueAtTime(.14,t+e),r.gain.exponentialRampToValueAtTime(.001,t+e+.09),s.connect(r),r.connect(this.ctx.destination),s.start(t+e),s.stop(t+e+.1)}}playButtonClick(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(420,t),e.frequency.exponentialRampToValueAtTime(160,t+.09),n.gain.setValueAtTime(.11,t),n.gain.exponentialRampToValueAtTime(.001,t+.1),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.11)}playWoodSnap(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(195,t),e.frequency.exponentialRampToValueAtTime(38,t+.25),n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.3)}playVaseShatter(){if(!this.ctx)return;const t=this.ctx.currentTime;[1100,1650,2240,890].forEach((n,s)=>{if(!this.ctx)return;const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t+s*.02),r.frequency.exponentialRampToValueAtTime(320,t+.16+s*.02),a.gain.setValueAtTime(.09,t+s*.02),a.gain.exponentialRampToValueAtTime(.001,t+.18+s*.02),r.connect(a),a.connect(this.ctx.destination),r.start(t+s*.02),r.stop(t+.2+s*.02)})}playWaterFill(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(95,t),e.frequency.linearRampToValueAtTime(240,t+1.8),n.gain.setValueAtTime(.03,t),n.gain.linearRampToValueAtTime(.16,t+1.5),n.gain.exponentialRampToValueAtTime(.001,t+2.1),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+2.15)}playKnifeCut(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(760,t),e.frequency.exponentialRampToValueAtTime(90,t+.18),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.21)}playSpiderScreech(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(940,t),e.frequency.exponentialRampToValueAtTime(190,t+.45),n.gain.setValueAtTime(.2,t),n.gain.exponentialRampToValueAtTime(.001,t+.5),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.52)}playThermostatConfirm(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",t?(n.frequency.setValueAtTime(520,e),n.frequency.setValueAtTime(780,e+.08)):(n.frequency.setValueAtTime(190,e),n.frequency.setValueAtTime(135,e+.09)),s.gain.setValueAtTime(.11,e),s.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.25)}playTeddySlide(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(135,t),e.frequency.exponentialRampToValueAtTime(65,t+.22),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.24),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.25)}playLockboxUnlock(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[[0,480],[.12,720]]){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(n,t+e),r.gain.setValueAtTime(.12,t+e),r.gain.exponentialRampToValueAtTime(.001,t+e+.14),s.connect(r),r.connect(this.ctx.destination),s.start(t+e),s.stop(t+e+.15)}}playEerieCue(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(92,t),e.frequency.exponentialRampToValueAtTime(52,t+.95),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+1),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+1.05)}playGrannyFootstep(t){if(!this.ctx||t<=.02)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(64+Math.random()*10,e),n.frequency.exponentialRampToValueAtTime(28,e+.11);const r=Math.min(.24,.22*t);s.gain.setValueAtTime(r,e),s.gain.exponentialRampToValueAtTime(.001,e+.12),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.13)}playTrapSnap(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[[0,780],[.03,320]]){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(n,t+e),s.frequency.exponentialRampToValueAtTime(95,t+e+.14),r.gain.setValueAtTime(.18,t+e),r.gain.exponentialRampToValueAtTime(.001,t+e+.16),s.connect(r),r.connect(this.ctx.destination),s.start(t+e),s.stop(t+e+.17)}}playNeedleShoot(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(980,t),e.frequency.exponentialRampToValueAtTime(240,t+.12),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.13),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.14)}playNeedleHit(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[[0,260],[.07,130]]){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(n,t+e),s.frequency.exponentialRampToValueAtTime(48,t+e+.35),r.gain.setValueAtTime(.18,t+e),r.gain.exponentialRampToValueAtTime(.001,t+e+.38),s.connect(r),r.connect(this.ctx.destination),s.start(t+e),s.stop(t+e+.4)}}playNeedleMiss(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(640,t),e.frequency.exponentialRampToValueAtTime(220,t+.08),n.gain.setValueAtTime(.09,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.1)}playGrannyHeatRecoil(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(210,t),e.frequency.linearRampToValueAtTime(115,t+.45),n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.48),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.5)}playGrannyJumpscare(t){if(t)try{const n=new Audio(t);n.volume=.85,n.play().catch(()=>{})}catch{}if(!this.ctx)return;const e=this.ctx.currentTime;for(const n of[195,290,415,760]){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(n,e),s.frequency.linearRampToValueAtTime(n*.72,e+.85),r.gain.setValueAtTime(.11,e),r.gain.exponentialRampToValueAtTime(.001,e+.92),s.connect(r),r.connect(this.ctx.destination),s.start(e),s.stop(e+.95)}}playKnifeWhoosh(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(620,t),e.frequency.exponentialRampToValueAtTime(190,t+.12),n.gain.setValueAtTime(.06,t),n.gain.exponentialRampToValueAtTime(.001,t+.13),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.14)}playSnore(t){if(!this.ctx||t<=.05)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(92,e),n.frequency.linearRampToValueAtTime(68,e+.45),s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(.055*t,e+.14),s.gain.exponentialRampToValueAtTime(.001,e+.48),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.5)}playBambooSlap(t){if(t)try{const o=new Audio(t);o.volume=.85,o.play().catch(()=>{})}catch{}if(!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(920,e),n.frequency.exponentialRampToValueAtTime(140,e+.09),s.gain.setValueAtTime(.24,e),s.gain.exponentialRampToValueAtTime(.001,e+.11),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.12);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(240,e+.04),r.frequency.linearRampToValueAtTime(175,e+.36),a.gain.setValueAtTime(.11,e+.04),a.gain.exponentialRampToValueAtTime(.001,e+.38),r.connect(a),a.connect(this.ctx.destination),r.start(e+.04),r.stop(e+.4)}playCarIgnition(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const s of[0,.22,.44]){const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(95,t+s),r.frequency.linearRampToValueAtTime(145,t+s+.14),a.gain.setValueAtTime(.12,t+s),a.gain.exponentialRampToValueAtTime(.001,t+s+.17),r.connect(a),a.connect(this.ctx.destination),r.start(t+s),r.stop(t+s+.18)}const e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(64,t+.62),e.frequency.linearRampToValueAtTime(92,t+2.5),n.gain.setValueAtTime(.16,t+.62),n.gain.exponentialRampToValueAtTime(.001,t+3.2),e.connect(n),n.connect(this.ctx.destination),e.start(t+.62),e.stop(t+3.25)}playGarageDoorOpen(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(58,t),e.frequency.linearRampToValueAtTime(84,t+1.2),n.gain.setValueAtTime(.1,t),n.gain.exponentialRampToValueAtTime(.001,t+1.3),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+1.35)}playSinkSmash(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="square",e.frequency.setValueAtTime(420,t),e.frequency.exponentialRampToValueAtTime(68,t+.16),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.18),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.19)}playGrannyHurt(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(560,t),e.frequency.exponentialRampToValueAtTime(165,t+.55),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.6),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.62)}playEndingStinger(t,e){if(e)try{const r=new Audio(e);r.volume=.85,r.play().catch(()=>{})}catch{}if(!this.ctx)return;const n=this.ctx.currentTime;(t===1?[146.8,174.6,220,293.6]:[130.8,164.8,196,261.6]).forEach((r,a)=>{if(!this.ctx)return;const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(r,n+a*.12),l.gain.setValueAtTime(.08,n+a*.12),l.gain.exponentialRampToValueAtTime(.001,n+1.8),o.connect(l),l.connect(this.ctx.destination),o.start(n+a*.12),o.stop(n+1.85)})}}function wa(i,t,e,n,s){let r=i,a=t;const o=n+.15,l=n+1.65;for(let h=0;h<2;h++)for(const c of s){if(!c.solid||c.maxY<=o||c.minY>=l)continue;const d=Math.max(c.minX,Math.min(r,c.maxX)),p=Math.max(c.minZ,Math.min(a,c.maxZ)),f=r-d,g=a-p,_=f*f+g*g;if(!(_>=e*e))if(_>1e-8){const m=Math.sqrt(_),u=e-m;r+=f/m*u,a+=g/m*u}else{const m=Math.abs(r-c.minX),u=Math.abs(c.maxX-r),b=Math.abs(a-c.minZ),w=Math.abs(c.maxZ-a),S=Math.min(m,u,b,w);S===m?r=c.minX-e:S===u?r=c.maxX+e:S===b?a=c.minZ-e:a=c.maxZ+e}}return{x:r,z:a}}function Bl(i,t,e,n){for(const s of n){if(i<s.minX||i>s.maxX||t<s.minZ||t>s.maxZ)continue;const r=Math.min(s.startY,s.endY)-.65,a=Math.max(s.startY,s.endY)+.65;if(e<r||e>a)continue;const o=s.axis==="x"?i:t,l=s.endPos-s.startPos;if(Math.abs(l)<1e-5)return{y:s.startY,rampId:s.id,creaky:!!s.creaky};const h=Math.max(0,Math.min(1,(o-s.startPos)/l));return{y:s.startY+(s.endY-s.startY)*h,rampId:s.id,creaky:!!s.creaky}}return{y:e,rampId:null,creaky:!1}}function wm(i,t,e,n){return Bl(i,t,e,n).y}function Am(i,t,e,n){let s=0,r=e;const a=[[i.x,t.x,n.minX,n.maxX],[i.y,t.y,n.minY,n.maxY],[i.z,t.z,n.minZ,n.maxZ]];for(const[o,l,h,c]of a)if(Math.abs(l)<1e-8){if(o<h||o>c)return!1}else{const d=1/l;let p=(h-o)*d,f=(c-o)*d;if(p>f){const g=p;p=f,f=g}if(s=Math.max(s,p),r=Math.min(r,f),s>r)return!1}return!0}function Ya(i,t,e){const n=t.x-i.x,s=t.y-i.y,r=t.z-i.z,a=Math.hypot(n,s,r);if(a<1e-4)return!0;const o={x:n/a,y:s/a,z:r/a};for(const l of e)if(l.solid&&Am(i,o,a-.05,l))return!1;return!0}const rn={key1:"열쇠 1",key2:"열쇠 2",needle:"바늘",water_jug:"물통",car_key:"차키"},Ze=4,Ei=7.4,Ve=0,ke=3.6,Te=-4,Mn=-.4,Rm=.24,Qi={x:0,y:Ze,z:5.5};function Cm(i){return i>=2.2?{id:"2F",label:"2층"}:i>=-2?{id:"1F",label:"1층"}:{id:"B1",label:"지하"}}function Pm(i){const{x:t,y:e,z:n}=i;return e>=2.2?t>=-3.1&&t<=3.1&&n>=2?"start_room":t<-9?"master_bedroom":t>9?"prison":t>=4&&t<=9&&n>=2?"bathroom_2f":"hallway_2f":e>=-2?t<-8?"kitchen":n>=2&&t<-.3?"granny_bedroom":n>=2&&t>=-.3?"empty_room":"living_room":n>=4&&t<=3.2?"knife_room":n>=4&&t>=4.8?"storage_room":"basement_hall"}function $o(){const i=Rm/2,t=Ze,e=Ei,n=Ve,s=ke,r=Te,a=Mn,o=[{id:"start_south_wall",minX:-3.12,maxX:3.12,minZ:8-i,maxZ:8+i,minY:t,maxY:e,solid:!0},{id:"start_west_wall",minX:-3-i,maxX:-3+i,minZ:2,maxZ:8.12,minY:t,maxY:e,solid:!0},{id:"start_east_wall",minX:3-i,maxX:3+i,minZ:2,maxZ:8.12,minY:t,maxY:e,solid:!0},{id:"start_north_left",minX:-3.12,maxX:-.65,minZ:2-i,maxZ:2+i,minY:t,maxY:e,solid:!0},{id:"start_north_right",minX:.65,maxX:3.12,minZ:2-i,maxZ:2+i,minY:t,maxY:e,solid:!0},{id:"door_wall_start",minX:-.65,maxX:.65,minZ:2-i,maxZ:2+i,minY:t,maxY:t+2.35,solid:!0},{id:"furniture_start_bed",minX:-2.85,maxX:-1.35,minZ:4.9,maxZ:6.95,minY:t,maxY:t+1,solid:!0},{id:"furniture_start_locker",minX:2.05,maxX:2.86,minZ:5,maxZ:6.3,minY:t,maxY:t+2.15,solid:!0},{id:"furniture_start_desk",minX:-2.86,maxX:-1.55,minZ:2.45,maxZ:3.9,minY:t,maxY:t+1.1,solid:!0},{id:"hall2_west_n",minX:-9-i,maxX:-9+i,minZ:-3.62,maxZ:-.65,minY:t,maxY:e,solid:!0},{id:"hall2_west_s",minX:-9-i,maxX:-9+i,minZ:.65,maxZ:3.62,minY:t,maxY:e,solid:!0},{id:"door_wall_master",minX:-9-i,maxX:-9+i,minZ:-.65,maxZ:.65,minY:t,maxY:t+2.35,solid:!0},{id:"hall2_east_n",minX:9-i,maxX:9+i,minZ:-3.12,maxZ:-.65,minY:t,maxY:e,solid:!0},{id:"hall2_east_s",minX:9-i,maxX:9+i,minZ:.65,maxZ:3.12,minY:t,maxY:e,solid:!0},{id:"door_wall_prison",minX:9-i,maxX:9+i,minZ:-.65,maxZ:.65,minY:t,maxY:t+2.35,solid:!0},{id:"hall2_north_left",minX:-9.12,maxX:5.2,minZ:-2-i,maxZ:-2+i,minY:t,maxY:e,solid:!0},{id:"hall2_north_right",minX:7.6,maxX:9.12,minZ:-2-i,maxZ:-2+i,minY:t,maxY:e,solid:!0},{id:"hall2_south_w",minX:-9.12,maxX:-3,minZ:2-i,maxZ:2+i,minY:t,maxY:e,solid:!0},{id:"hall2_south_m",minX:3,maxX:5.75,minZ:2-i,maxZ:2+i,minY:t,maxY:e,solid:!0},{id:"hall2_south_e",minX:7.05,maxX:9.12,minZ:2-i,maxZ:2+i,minY:t,maxY:e,solid:!0},{id:"door_wall_bath",minX:5.75,maxX:7.05,minZ:2-i,maxZ:2+i,minY:t,maxY:t+2.35,solid:!0},{id:"master_west",minX:-16-i,maxX:-16+i,minZ:-3.62,maxZ:3.62,minY:t,maxY:e,solid:!0},{id:"master_north",minX:-16.12,maxX:-8.88,minZ:-3.5-i,maxZ:-3.5+i,minY:t,maxY:e,solid:!0},{id:"master_south",minX:-16.12,maxX:-8.88,minZ:3.5-i,maxZ:3.5+i,minY:t,maxY:e,solid:!0},{id:"furniture_master_bed",minX:-15.4,maxX:-13.1,minZ:-2.6,maxZ:-.6,minY:t,maxY:t+1.1,solid:!0},{id:"furniture_master_locker",minX:-15.4,maxX:-14.4,minZ:1.65,maxZ:3,minY:t,maxY:t+2.15,solid:!0},{id:"furniture_master_dresser",minX:-12.6,maxX:-11,minZ:-3.3,maxZ:-2.45,minY:t,maxY:t+1.2,solid:!0},{id:"prison_east",minX:19-i,maxX:19+i,minZ:-3.12,maxZ:3.12,minY:t,maxY:e,solid:!0},{id:"prison_north",minX:8.88,maxX:19.12,minZ:-3-i,maxZ:-3+i,minY:t,maxY:e,solid:!0},{id:"prison_south",minX:8.88,maxX:19.12,minZ:3-i,maxZ:3+i,minY:t,maxY:e,solid:!0},{id:"furniture_prison_pedestal",minX:17.2,maxX:18.1,minZ:-.45,maxZ:.45,minY:t,maxY:t+1.2,solid:!0},{id:"bath_west",minX:4-i,maxX:4+i,minZ:2,maxZ:8.12,minY:t,maxY:e,solid:!0},{id:"bath_east",minX:9-i,maxX:9+i,minZ:2,maxZ:8.12,minY:t,maxY:e,solid:!0},{id:"bath_south",minX:3.88,maxX:9.12,minZ:8-i,maxZ:8+i,minY:t,maxY:e,solid:!0},{id:"furniture_bath_tub",minX:7.25,maxX:8.78,minZ:4.15,maxZ:6.85,minY:t,maxY:t+.85,solid:!0},{id:"furniture_bath_sink",minX:4.2,maxX:4.9,minZ:3.85,maxZ:5.05,minY:t,maxY:t+1,solid:!0},{id:"stair21_west",minX:5.2-i,maxX:5.2+i,minZ:-10,maxZ:-2,minY:n,maxY:e,solid:!0},{id:"stair21_east",minX:7.6-i,maxX:7.6+i,minZ:-10,maxZ:-2,minY:n,maxY:e,solid:!0},{id:"f1_north_wall",minX:-8.12,maxX:8.62,minZ:-12.5-i,maxZ:-12.5+i,minY:n,maxY:s,solid:!0},{id:"f1_east_main",minX:5.2-i,maxX:5.2+i,minZ:-10,maxZ:2.12,minY:n,maxY:s,solid:!0},{id:"f1_landing_south",minX:7.48,maxX:8.62,minZ:-9.8-i,maxZ:-9.8+i,minY:n,maxY:s,solid:!0},{id:"f1_landing_east_n",minX:8.5-i,maxX:8.5+i,minZ:-12.62,maxZ:-12.2,minY:n,maxY:s,solid:!0},{id:"f1_west_n",minX:-8-i,maxX:-8+i,minZ:-12.62,maxZ:-6.15,minY:n,maxY:s,solid:!0},{id:"f1_west_m",minX:-8-i,maxX:-8+i,minZ:-4.85,maxZ:2.12,minY:n,maxY:s,solid:!0},{id:"door_wall_kitchen",minX:-8-i,maxX:-8+i,minZ:-6.15,maxZ:-4.85,minY:n,maxY:n+2.35,solid:!0},{id:"f1_south_w",minX:-8.12,maxX:-4.9,minZ:2-i,maxZ:2+i,minY:n,maxY:s,solid:!0},{id:"door_wall_granny",minX:-4.9,maxX:-3.6,minZ:2-i,maxZ:2+i,minY:n,maxY:n+2.35,solid:!0},{id:"f1_south_m",minX:-3.6,maxX:1.85,minZ:2-i,maxZ:2+i,minY:n,maxY:s,solid:!0},{id:"door_wall_empty",minX:1.85,maxX:3.15,minZ:2-i,maxZ:2+i,minY:n,maxY:n+2.35,solid:!0},{id:"f1_south_e",minX:3.15,maxX:5.32,minZ:2-i,maxZ:2+i,minY:n,maxY:s,solid:!0},{id:"furniture_f1_sofa",minX:-2.8,maxX:-.2,minZ:-3.2,maxZ:-2.1,minY:n,maxY:n+1,solid:!0},{id:"furniture_f1_tv",minX:-2.25,maxX:-.75,minZ:-8.15,maxZ:-7.15,minY:n,maxY:n+1.35,solid:!0},{id:"kitchen_west",minX:-16-i,maxX:-16+i,minZ:-10.62,maxZ:-.88,minY:n,maxY:s,solid:!0},{id:"kitchen_north",minX:-16.12,maxX:-7.88,minZ:-10.5-i,maxZ:-10.5+i,minY:n,maxY:s,solid:!0},{id:"kitchen_south",minX:-16.12,maxX:-7.88,minZ:-1-i,maxZ:-1+i,minY:n,maxY:s,solid:!0},{id:"furniture_kitchen_table",minX:-12.9,maxX:-11.1,minZ:-6.4,maxZ:-4.8,minY:n,maxY:n+.95,solid:!0},{id:"furniture_kitchen_counter",minX:-15.85,maxX:-14.85,minZ:-9.5,maxZ:-2,minY:n,maxY:n+1.05,solid:!0},{id:"granny_west",minX:-8-i,maxX:-8+i,minZ:2,maxZ:9.12,minY:n,maxY:s,solid:!0},{id:"granny_east",minX:-.35-i,maxX:-.35+i,minZ:2,maxZ:9.12,minY:n,maxY:s,solid:!0},{id:"granny_south",minX:-8.12,maxX:5.32,minZ:9-i,maxZ:9+i,minY:n,maxY:s,solid:!0},{id:"furniture_granny_bed",minX:-7.35,maxX:-5.15,minZ:5.5,maxZ:7.7,minY:n,maxY:n+1.05,solid:!0},{id:"empty_east",minX:5.2-i,maxX:5.2+i,minZ:2,maxZ:9.12,minY:n,maxY:s,solid:!0},{id:"stair1b_north",minX:8.5,maxX:18.62,minZ:-12.2-i,maxZ:-12.2+i,minY:r,maxY:s,solid:!0},{id:"stair1b_south",minX:8.5,maxX:16.5,minZ:-9.8-i,maxZ:-9.8+i,minY:r,maxY:s,solid:!0},{id:"b1_west",minX:-8-i,maxX:-8+i,minZ:-9.92,maxZ:4.12,minY:r,maxY:a,solid:!0},{id:"b1_east",minX:18.5-i,maxX:18.5+i,minZ:-12.32,maxZ:4.12,minY:r,maxY:a,solid:!0},{id:"b1_north_hall",minX:-8.12,maxX:8.62,minZ:-9.8-i,maxZ:-9.8+i,minY:r,maxY:a,solid:!0},{id:"b1_south_1",minX:-8.12,maxX:-2.65,minZ:4-i,maxZ:4+i,minY:r,maxY:a,solid:!0},{id:"door_wall_knife",minX:-2.65,maxX:-1.35,minZ:4-i,maxZ:4+i,minY:r,maxY:r+2.35,solid:!0},{id:"b1_south_2",minX:-1.35,maxX:9.35,minZ:4-i,maxZ:4+i,minY:r,maxY:a,solid:!0},{id:"door_wall_storage",minX:9.35,maxX:10.65,minZ:4-i,maxZ:4+i,minY:r,maxY:r+2.35,solid:!0},{id:"b1_south_3",minX:10.65,maxX:18.62,minZ:4-i,maxZ:4+i,minY:r,maxY:a,solid:!0},{id:"furniture_escape_car",minX:-5.3,maxX:.1,minZ:-5.4,maxZ:-3,minY:r,maxY:r+1.5,solid:!0},{id:"knife_west",minX:-7-i,maxX:-7+i,minZ:4,maxZ:14.12,minY:r,maxY:a,solid:!0},{id:"knife_east",minX:3-i,maxX:3+i,minZ:4,maxZ:14.12,minY:r,maxY:a,solid:!0},{id:"knife_south",minX:-7.12,maxX:3.12,minZ:14-i,maxZ:14+i,minY:r,maxY:a,solid:!0},{id:"furniture_teddy",minX:-2.6,maxX:-1.4,minZ:12.1,maxZ:13.1,minY:r,maxY:r+1.1,solid:!0},{id:"storage_west",minX:5-i,maxX:5+i,minZ:4,maxZ:13.12,minY:r,maxY:a,solid:!0},{id:"storage_east",minX:15-i,maxX:15+i,minZ:4,maxZ:13.12,minY:r,maxY:a,solid:!0},{id:"storage_south",minX:4.88,maxX:15.12,minZ:13-i,maxZ:13+i,minY:r,maxY:a,solid:!0},{id:"furniture_storage_cot",minX:6.2,maxX:8.6,minZ:8.2,maxZ:9.6,minY:r,maxY:r+.9,solid:!0},{id:"furniture_storage_crate",minX:12.4,maxX:14.1,minZ:10.6,maxZ:12.1,minY:r,maxY:r+.9,solid:!0}],l=[{id:"stairs_2f_1f",axis:"z",minX:5.2,maxX:7.6,minZ:-10.15,maxZ:-1.85,startPos:-2,endPos:-10,startY:t,endY:n,creaky:!0},{id:"stairs_1f_b1",axis:"x",minX:8.35,maxX:16.65,minZ:-12.2,maxZ:-9.8,startPos:8.5,endPos:16.5,startY:n,endY:r,creaky:!1}],h=[{id:"start_room_door",label:"방문",hingePos:{x:-.64,y:t,z:2},width:1.28,height:2.32,axis:"x",openDir:1,isOpen:!1,wallId:"door_wall_start"},{id:"master_door",label:"안방 문",hingePos:{x:-9,y:t,z:-.64},width:1.28,height:2.32,axis:"z",openDir:-1,isOpen:!1,wallId:"door_wall_master"},{id:"prison_door",label:"감옥 철문",hingePos:{x:9,y:t,z:-.64},width:1.28,height:2.32,axis:"z",openDir:1,isOpen:!1,wallId:"door_wall_prison"},{id:"bathroom_door",label:"화장실 문",hingePos:{x:5.76,y:t,z:2},width:1.28,height:2.32,axis:"x",openDir:-1,isOpen:!1,wallId:"door_wall_bath"},{id:"kitchen_door",label:"주방 문",hingePos:{x:-8,y:n,z:-6.14},width:1.28,height:2.32,axis:"z",openDir:-1,isOpen:!1,wallId:"door_wall_kitchen"},{id:"granny_door",label:"할머니 침실 문",hingePos:{x:-4.89,y:n,z:2},width:1.28,height:2.32,axis:"x",openDir:-1,isOpen:!1,wallId:"door_wall_granny"},{id:"empty_door",label:"공실 문",hingePos:{x:1.86,y:n,z:2},width:1.28,height:2.32,axis:"x",openDir:-1,isOpen:!1,wallId:"door_wall_empty"},{id:"knife_door",label:"지하 칼 방 문",hingePos:{x:-2.64,y:r,z:4},width:1.28,height:2.32,axis:"x",openDir:1,isOpen:!1,wallId:"door_wall_knife"},{id:"storage_door",label:"지하 창고 문",hingePos:{x:9.36,y:r,z:4},width:1.28,height:2.32,axis:"x",openDir:1,isOpen:!1,wallId:"door_wall_storage"}],c=[{id:"start_bed",type:"bed",label:"침대 아래 숨기",floorY:t,interactPos:{x:-1.45,y:t+.55,z:5.9},hideCameraPos:{x:-2,y:t+.36,z:5.9},hideLookTarget:{x:.2,y:t+.65,z:3.4},exitPos:{x:-.9,y:t,z:5.9}},{id:"start_locker",type:"locker",label:"사물함에 숨기",floorY:t,interactPos:{x:2.05,y:t+1.25,z:5.65},hideCameraPos:{x:2.42,y:t+1.52,z:5.65},hideLookTarget:{x:-.2,y:t+1.35,z:4.5},exitPos:{x:1.48,y:t,z:5.65}},{id:"master_bed",type:"bed",label:"큰 침대 아래 숨기",floorY:t,interactPos:{x:-13.1,y:t+.55,z:-1.6},hideCameraPos:{x:-14.1,y:t+.36,z:-1.6},hideLookTarget:{x:-9.5,y:t+.7,z:-.3},exitPos:{x:-12.4,y:t,z:-1.6}},{id:"master_locker",type:"locker",label:"안방 사물함에 숨기",floorY:t,interactPos:{x:-14.4,y:t+1.25,z:2.35},hideCameraPos:{x:-14.9,y:t+1.52,z:2.35},hideLookTarget:{x:-10,y:t+1.35,z:.2},exitPos:{x:-13.7,y:t,z:2.35}}],d=[{id:"key1",label:rn.key1,x:-11.8,y:t+.94,z:-2.42,visible:!1,pickedUp:!1},{id:"needle",label:rn.needle,x:17.55,y:t+.96,z:0,visible:!1,pickedUp:!1},{id:"key2",label:rn.key2,x:-2,y:r+.32,z:13.35,visible:!1,pickedUp:!1},{id:"water_jug",label:rn.water_jug,x:13.2,y:r+.95,z:11.35,visible:!0,pickedUp:!1},{id:"car_key",label:rn.car_key,x:5.8,y:r+1.25,z:-9.35,visible:!1,pickedUp:!1}],p=[{id:"interact_start_door",kind:"door",label:"방문 열기",worldPos:{x:0,y:t+1.45,z:2},radius:2.6,doorId:"start_room_door"},{id:"interact_master_door",kind:"door",label:"안방 문 열기",worldPos:{x:-9,y:t+1.45,z:0},radius:2.6,doorId:"master_door"},{id:"interact_prison_door",kind:"door",label:"감옥 문 열기",worldPos:{x:9,y:t+1.45,z:0},radius:2.6,doorId:"prison_door"},{id:"interact_bath_door",kind:"door",label:"화장실 문 열기",worldPos:{x:6.4,y:t+1.45,z:2},radius:2.6,doorId:"bathroom_door"},{id:"interact_kitchen_door",kind:"door",label:"주방 문 열기",worldPos:{x:-8,y:n+1.45,z:-5.5},radius:2.6,doorId:"kitchen_door"},{id:"interact_granny_door",kind:"door",label:"할머니 침실 문 열기",worldPos:{x:-4.25,y:n+1.45,z:2},radius:2.6,doorId:"granny_door"},{id:"interact_empty_door",kind:"door",label:"공실 문 열기",worldPos:{x:2.5,y:n+1.45,z:2},radius:2.6,doorId:"empty_door"},{id:"interact_knife_door",kind:"door",label:"칼 방 문 열기",worldPos:{x:-2,y:r+1.45,z:4},radius:2.6,doorId:"knife_door"},{id:"interact_storage_door",kind:"door",label:"창고 문 열기",worldPos:{x:10,y:r+1.45,z:4},radius:2.6,doorId:"storage_door"},{id:"interact_start_bed",kind:"hide",label:"침대 아래 숨기",worldPos:{x:-1.45,y:t+.55,z:5.9},radius:2.6,hidingSpotId:"start_bed"},{id:"interact_start_locker",kind:"hide",label:"사물함에 숨기",worldPos:{x:2.05,y:t+1.25,z:5.65},radius:2.6,hidingSpotId:"start_locker"},{id:"interact_master_bed",kind:"hide",label:"큰 침대 아래 숨기",worldPos:{x:-13.1,y:t+.55,z:-1.6},radius:2.7,hidingSpotId:"master_bed"},{id:"interact_master_locker",kind:"hide",label:"안방 사물함에 숨기",worldPos:{x:-14.4,y:t+1.25,z:2.35},radius:2.7,hidingSpotId:"master_locker"},{id:"interact_start_note",kind:"note",label:"책상 위 낡은 메모 읽기",worldPos:{x:-2.05,y:t+.92,z:3.15},radius:2.5},{id:"interact_master_dresser",kind:"dresser",label:"화장대 서랍 열기",worldPos:{x:-11.8,y:t+1,z:-2.5},radius:2.7,active:!0},{id:"interact_prison_button",kind:"prison_button",label:"감옥 안전 버튼 누르기",worldPos:{x:8.8,y:t+1.35,z:-1.35},radius:2.7,active:!0},{id:"interact_prison_vase",kind:"vase",label:"꽃병 깨뜨리기",worldPos:{x:17.55,y:t+1.1,z:0},radius:2.6,active:!0},{id:"interact_bath_tub",kind:"bathtub",label:"욕조 안에 숨기",worldPos:{x:7.35,y:t+.75,z:5.5},radius:2.6,active:!0},{id:"interact_kitchen_knife",kind:"kitchen_knife",label:"식칼 집어보기",worldPos:{x:-11.8,y:n+.95,z:-5.4},radius:2.5,active:!0},{id:"interact_kitchen_sink",kind:"kitchen_sink",label:"주방 씽크대 확인",worldPos:{x:-15.1,y:n+1,z:-3.2},radius:2.6,active:!0},{id:"interact_electric_blanket",kind:"electric_blanket",label:"전기장판 온도 조절",worldPos:{x:-5.25,y:n+.9,z:6.4},radius:2.7,active:!0},{id:"interact_empty_switch",kind:"light_switch",label:"전등 스위치 켜기",worldPos:{x:1.48,y:n+1.35,z:2.2},radius:2.6,active:!0},{id:"interact_crt_tv",kind:"crt_tv",label:"오래된 TV 전원 누르기",worldPos:{x:-1.5,y:n+1.1,z:-7.2},radius:2.8,active:!0},{id:"interact_teddy_bear",kind:"teddy_bear",label:"곰인형 밀어보기",worldPos:{x:-2,y:r+.8,z:12.3},radius:2.7,active:!0},{id:"interact_lockbox",kind:"lockbox",label:"열쇠 꽂는 장치 사용하기",worldPos:{x:5.8,y:r+1.35,z:-9.5},radius:2.7,active:!0},{id:"interact_car_ignition",kind:"car_ignition",label:"자동차 운전석 확인",worldPos:{x:-2.5,y:r+1.1,z:-3},radius:2.8,active:!0},{id:"interact_car_trunk",kind:"car_trunk",label:"자동차 트렁크 열기",worldPos:{x:.25,y:r+1,z:-4.2},radius:2.8,active:!0},...d.map(f=>({id:`pickup_${f.id}`,kind:"pickup",label:`${f.label} 줍기`,worldPos:{x:f.x,y:f.y,z:f.z},radius:2.5,itemId:f.id,active:f.visible}))];return{walls:o,ramps:l,doors:h,hidingSpots:c,interactables:p,items:d}}const Aa=[{id:"start_in",x:0,y:4,z:4.2,room:"start_room",neighbors:["start_door"]},{id:"start_door",x:0,y:4,z:2,room:"start_room",neighbors:["start_in","hall_c"]},{id:"hall_c",x:0,y:4,z:0,room:"hallway_2f",neighbors:["start_door","hall_w","hall_e"]},{id:"hall_w",x:-5,y:4,z:0,room:"hallway_2f",neighbors:["hall_c","master_door"]},{id:"master_door",x:-9,y:4,z:0,room:"master_bedroom",neighbors:["hall_w","master_in"]},{id:"master_in",x:-11.4,y:4,z:0,room:"master_bedroom",neighbors:["master_door"]},{id:"hall_e",x:6.4,y:4,z:0,room:"hallway_2f",neighbors:["hall_c","prison_door","bath_door","s21_top"]},{id:"prison_door",x:9,y:4,z:0,room:"prison",neighbors:["hall_e","prison_pre"]},{id:"prison_pre",x:10.1,y:4,z:0,room:"prison",neighbors:["prison_door","prison_far"]},{id:"prison_far",x:15.5,y:4,z:0,room:"prison",neighbors:["prison_pre"]},{id:"bath_door",x:6.4,y:4,z:2,room:"bathroom_2f",neighbors:["hall_e","bath_in"]},{id:"bath_in",x:6,y:4,z:4.5,room:"bathroom_2f",neighbors:["bath_door"]},{id:"s21_top",x:6.4,y:4,z:-2,room:"hallway_2f",neighbors:["hall_e","s21_mid"]},{id:"s21_mid",x:6.4,y:2,z:-6,room:"hallway_2f",neighbors:["s21_top","s21_bot"]},{id:"s21_bot",x:6.4,y:0,z:-10.4,room:"living_room",neighbors:["s21_mid","f1_land"]},{id:"f1_land",x:6.4,y:0,z:-11,room:"living_room",neighbors:["s21_bot","f1_ne","s1b_top"]},{id:"f1_ne",x:3.2,y:0,z:-10.8,room:"living_room",neighbors:["f1_land","f1_living_n","f1_living_e"]},{id:"f1_living_n",x:-1.5,y:0,z:-10.2,room:"living_room",neighbors:["f1_ne","f1_living_w","f1_living_e"]},{id:"f1_living_w",x:-5.5,y:0,z:-5.5,room:"living_room",neighbors:["f1_living_n","f1_living_s","kitchen_door"]},{id:"f1_living_e",x:2.6,y:0,z:-5,room:"living_room",neighbors:["f1_ne","f1_living_n","f1_living_s"]},{id:"f1_living_s",x:-1.5,y:0,z:.2,room:"living_room",neighbors:["f1_living_w","f1_living_e","granny_out","empty_out"]},{id:"kitchen_door",x:-8,y:0,z:-5.5,room:"kitchen",neighbors:["f1_living_w","kitchen_in"]},{id:"kitchen_in",x:-9.8,y:0,z:-5.5,room:"kitchen",neighbors:["kitchen_door","kitchen_n"]},{id:"kitchen_n",x:-11.8,y:0,z:-2.8,room:"kitchen",neighbors:["kitchen_in","kitchen_sink"]},{id:"kitchen_sink",x:-13.8,y:0,z:-3.2,room:"kitchen",neighbors:["kitchen_n"]},{id:"granny_out",x:-4.25,y:0,z:.8,room:"living_room",neighbors:["f1_living_s","granny_door"]},{id:"granny_door",x:-4.25,y:0,z:2,room:"granny_bedroom",neighbors:["granny_out","granny_in"]},{id:"granny_in",x:-3.8,y:0,z:5.2,room:"granny_bedroom",neighbors:["granny_door"]},{id:"empty_out",x:2.5,y:0,z:.8,room:"living_room",neighbors:["f1_living_s","empty_door"]},{id:"empty_door",x:2.5,y:0,z:2,room:"empty_room",neighbors:["empty_out","empty_in"]},{id:"empty_in",x:2.5,y:0,z:5,room:"empty_room",neighbors:["empty_door"]},{id:"s1b_top",x:8.5,y:0,z:-11,room:"living_room",neighbors:["f1_land","s1b_mid"]},{id:"s1b_mid",x:12.5,y:-2,z:-11,room:"basement_hall",neighbors:["s1b_top","s1b_bot"]},{id:"s1b_bot",x:16.8,y:-4,z:-11,room:"basement_hall",neighbors:["s1b_mid","b1_e"]},{id:"b1_e",x:16.8,y:-4,z:-4.5,room:"basement_hall",neighbors:["s1b_bot","b1_c"]},{id:"b1_c",x:8,y:-4,z:-4.5,room:"basement_hall",neighbors:["b1_e","b1_garage","b1_south_e"]},{id:"b1_garage",x:2.2,y:-4,z:-4.2,room:"basement_hall",neighbors:["b1_c","b1_south_w"]},{id:"b1_south_e",x:10,y:-4,z:1.5,room:"basement_hall",neighbors:["b1_c","b1_south_w","b1_storage_door"]},{id:"b1_south_w",x:-2,y:-4,z:1.5,room:"basement_hall",neighbors:["b1_garage","b1_south_e","b1_knife_door"]},{id:"b1_knife_door",x:-2,y:-4,z:4,room:"knife_room",neighbors:["b1_south_w","b1_knife_in"]},{id:"b1_knife_in",x:-2,y:-4,z:7.5,room:"knife_room",neighbors:["b1_knife_door"]},{id:"b1_storage_door",x:10,y:-4,z:4,room:"storage_room",neighbors:["b1_south_e","b1_storage_in"]},{id:"b1_storage_in",x:10,y:-4,z:7.2,room:"storage_room",neighbors:["b1_storage_door"]}],Ks=new Map(Aa.map(i=>[i.id,i])),Br=["hall_c","master_in","hall_e","f1_living_n","kitchen_in","f1_living_s","b1_c","b1_garage","b1_storage_in"];function zl(i,t){return!(t.blockGrannyBedroom&&i.room==="granny_bedroom"||!t.allowPrisonBridge&&i.id==="prison_far")}function $s(i,t){return Math.hypot(i.x-t.x,(i.y-t.y)*1.4,i.z-t.z)}function jo(i,t={}){let e=Aa[0],n=1/0;for(const s of Aa){if(!zl(s,t))continue;const r=$s(i,s);r<n&&(n=r,e=s)}return e}function ts(i,t,e={}){const n=jo(i,e),s=jo(t,e);if(n.id===s.id)return[{x:s.x,y:s.y,z:s.z}];const r=new Set([n.id]),a=new Map,o=new Map([[n.id,0]]),l=new Map([[n.id,$s(n,s)]]);for(;r.size>0;){let h="",c=1/0;for(const p of r){const f=l.get(p)??1/0;f<c&&(c=f,h=p)}if(!h)break;if(h===s.id){const p=[];let f=h;for(;f;){const g=Ks.get(f);g&&p.unshift({x:g.x,y:g.y,z:g.z}),f=a.get(f)}return p}r.delete(h);const d=Ks.get(h);if(d)for(const p of d.neighbors){const f=Ks.get(p);if(!f||!zl(f,e))continue;const g=(o.get(h)??1/0)+$s(d,f);g<(o.get(p)??1/0)&&(a.set(p,h),o.set(p,g),l.set(p,g+$s(f,s)),r.add(p))}}return[{x:s.x,y:s.y,z:s.z}]}const Jo={x:-1.5,y:Ve,z:-5.2},Im=1.85,Lm=2.35,Dm=2.85,Um=10,Nm=30;class Fm{pos={...Jo};yaw=0;state="DORMANT";trapTimer=0;stunTimer=0;heatRecoilTimer=0;sawPlayerHide=!1;spottedHideSpotId=null;currentPath=[];patrolIndex=0;pathRecalcTimer=0;stepAccumulator=0;investigateHoldTimer=0;resetForNewDay(t=!0){this.pos={...Jo},this.yaw=0,this.state=t?"DORMANT":"PATROL",this.trapTimer=0,this.stunTimer=0,this.heatRecoilTimer=0,this.sawPlayerHide=!1,this.spottedHideSpotId=null,this.currentPath=[],this.pathRecalcTimer=0,this.stepAccumulator=0,this.investigateHoldTimer=0}wakeUp(t,e={}){this.state==="DORMANT"&&(this.state="INVESTIGATE",this.investigateHoldTimer=8,this.currentPath=ts(this.pos,t,e))}hearNoise(t,e,n={}){return this.state==="DORMANT"||this.state==="TRAPPED"||this.state==="STUNNED"||this.state==="CHASE"||Math.hypot(t.x-this.pos.x,(t.y-this.pos.y)*1.35,t.z-this.pos.z)>e?!1:(this.state="INVESTIGATE",this.investigateHoldTimer=7,this.currentPath=ts(this.pos,t,n),!0)}applyNeedleHit(){this.state="STUNNED",this.stunTimer=Nm,this.trapTimer=0,this.sawPlayerHide=!1,this.spottedHideSpotId=null,this.currentPath=[]}canSeePosition(t,e){if(Math.abs(t.y-this.pos.y)>2.2)return!1;const n=t.x-this.pos.x,s=t.z-this.pos.z,r=Math.hypot(n,s);if(r>14.5)return!1;if(r>2.8){const o=Math.sin(this.yaw),l=Math.cos(this.yaw);if((n*o+s*l)/r<.18)return!1}const a=e.filter(o=>!o.id?.startsWith("furniture_"));return Ya({x:this.pos.x,y:this.pos.y+1.45,z:this.pos.z},{x:t.x,y:t.y+1.35,z:t.z},a)}notifyPlayerEnteredHide(t,e,n){return this.state==="CHASE"||this.state!=="DORMANT"&&this.state!=="STUNNED"&&this.state!=="TRAPPED"&&this.canSeePosition(e,n)?(this.sawPlayerHide=!0,this.spottedHideSpotId=t,!0):(this.sawPlayerHide=!1,this.spottedHideSpotId=null,this.state==="CHASE"&&(this.state="PATROL",this.currentPath=[]),!1)}notifyPlayerExitedHide(){this.sawPlayerHide=!1,this.spottedHideSpotId=null}pickNextPatrolPath(t){const e=Br[this.patrolIndex%Br.length];this.patrolIndex=(this.patrolIndex+1)%Br.length;const n=Ks.get(e);n&&(this.currentPath=ts(this.pos,{x:n.x,y:n.y,z:n.z},t))}isInsideGrannyBedroomZone(t){return t.y>=-.6&&t.y<=2.2&&t.x>=-8.1&&t.x<=-.3&&t.z>=1.65&&t.z<=9.1}update(t,e){const n={caughtPlayer:!1,stepped:!1,steppedTrapId:null,blockedByHeat:!1,nearDoorId:null,currentSpeed:0};if(this.state==="DORMANT")return n;if(this.state==="STUNNED")return this.stunTimer=Math.max(0,this.stunTimer-t),this.stunTimer<=0&&(this.state="PATROL",this.currentPath=[]),n;if(this.state==="TRAPPED")return this.trapTimer=Math.max(0,this.trapTimer-t),this.trapTimer<=0&&(this.state="PATROL",this.currentPath=[]),n;if(this.state==="HEAT_BLOCKED")return this.heatRecoilTimer=Math.max(0,this.heatRecoilTimer-t),this.heatRecoilTimer<=0&&(this.state="PATROL",this.currentPath=[]),n;for(const c of e.traps){if(c.triggered)continue;if(Math.hypot(c.x-this.pos.x,c.z-this.pos.z)<.72&&Math.abs(c.y-this.pos.y)<.9)return c.triggered=!0,this.state="TRAPPED",this.trapTimer=Um,this.currentPath=[],n.steppedTrapId=c.id,n}const s={blockGrannyBedroom:e.grannyRoomHeated,allowPrisonBridge:e.prisonBridgeLocked},r=e.playerHidingSpotId!==null;if(!r&&this.canSeePosition(e.playerPos,e.walls))if(e.grannyRoomHeated&&this.isInsideGrannyBedroomZone(e.playerPos)){if(this.isInsideGrannyBedroomZone(this.pos)||Math.hypot(this.pos.x- -4.25,this.pos.z-1.7)<1.3)return this.pos.z=1.45,this.state="HEAT_BLOCKED",this.heatRecoilTimer=2.4,this.currentPath=[],n.blockedByHeat=!0,n}else this.state="CHASE";else r&&this.sawPlayerHide?this.state="CHASE":this.state==="CHASE"&&(this.state="INVESTIGATE",this.investigateHoldTimer=5,this.currentPath=ts(this.pos,e.playerPos,s));this.state==="INVESTIGATE"&&(this.investigateHoldTimer-=t,this.investigateHoldTimer<=0&&this.currentPath.length===0&&(this.state="PATROL"));const o=this.state==="CHASE"?Dm:this.state==="INVESTIGATE"?Lm:Im;n.currentSpeed=o;let l=null;const h=r&&this.sawPlayerHide&&e.playerHidingPos?e.playerHidingPos:e.playerPos;if(this.state==="CHASE"){const c=Math.abs(h.y-this.pos.y)<1.3,d=this.canSeePosition(h,e.walls);c&&d?(l=h,this.currentPath=[]):(this.pathRecalcTimer-=t,(this.pathRecalcTimer<=0||this.currentPath.length===0)&&(this.pathRecalcTimer=.65,this.currentPath=ts(this.pos,h,s)),l=this.currentPath[0]??h)}else this.currentPath.length===0&&(this.state==="INVESTIGATE"&&(this.state="PATROL"),this.pickNextPatrolPath(s)),l=this.currentPath[0]??null;if(l){const c=l.x-this.pos.x,d=l.y-this.pos.y,p=l.z-this.pos.z,f=Math.hypot(c,p);if(f>.02){let m=Math.atan2(c,p)-this.yaw;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;this.yaw+=m*Math.min(1,t*8)}const g=Math.min(f,o*t);if(f>.001){const _=this.pos.x+c/f*g,m=this.pos.z+p/f*g,u=Math.abs(d)>.01&&f>.01?this.pos.y+d/f*g:this.pos.y;if(e.grannyRoomHeated&&this.isInsideGrannyBedroomZone({x:_,y:u,z:m}))return this.pos.z=1.42,this.state="HEAT_BLOCKED",this.heatRecoilTimer=2.4,this.currentPath=[],n.blockedByHeat=!0,n;this.pos.x=_,this.pos.z=m;const b=wm(this.pos.x,this.pos.z,u,e.ramps);this.pos.y=Math.abs(b-u)<.8?b:u,this.stepAccumulator+=g,this.stepAccumulator>=.82&&(this.stepAccumulator-=.82,n.stepped=!0)}this.currentPath.length>0&&f<.35&&Math.abs(d)<.6&&this.currentPath.shift()}for(const c of e.doors){if(c.isOpen||Math.abs(c.hingePos.y-this.pos.y)>1.5)continue;const d=c.axis==="x"?c.hingePos.x+c.width/2:c.hingePos.x,p=c.axis==="z"?c.hingePos.z+c.width/2:c.hingePos.z;if(Math.hypot(d-this.pos.x,p-this.pos.z)<1.35){n.nearDoorId=c.id;break}}return r?this.sawPlayerHide&&e.playerHidingPos&&Math.hypot(e.playerHidingPos.x-this.pos.x,e.playerHidingPos.z-this.pos.z)<1.55&&Math.abs(e.playerHidingPos.y-this.pos.y)<1.35&&(n.caughtPlayer=!0):Math.hypot(e.playerPos.x-this.pos.x,e.playerPos.z-this.pos.z)<1.05&&Math.abs(e.playerPos.y-this.pos.y)<1.35&&(n.caughtPlayer=!0),n}}class Om{root=new Gt;bodyPivot=new Gt;headGroup=new Gt;leftArm=new Gt;rightArm=new Gt;leftLeg=new Gt;rightLeg=new Gt;statusRingMat;statusRing;walkPhase=0;constructor(t){const e=new Ut({color:3877926,shininess:6}),n=new Ut({color:2497562,shininess:4}),s=new Ut({color:10918790,shininess:10}),r=new Ut({color:8223348,shininess:8}),a=new Ut({color:4927260,shininess:18});this.root.add(this.bodyPivot);for(const[b,w]of[[this.leftLeg,-.13],[this.rightLeg,.13]]){b.position.set(w,.65,0);const S=new _t(new he(.14,.62,.15),n);S.position.y=-.32,b.add(S),this.bodyPivot.add(b)}const o=new _t(new Fe(.22,.34,.72,10),e);o.position.y=.62,this.bodyPivot.add(o);const l=new _t(new he(.46,.56,.28),n);l.position.set(0,1.15,.04),l.rotation.x=.14,this.bodyPivot.add(l),this.leftArm.position.set(-.29,1.36,.04);const h=new _t(new he(.11,.56,.11),s);h.position.y=-.26,this.leftArm.add(h),this.bodyPivot.add(this.leftArm),this.rightArm.position.set(.29,1.36,.04);const c=new _t(new he(.11,.56,.11),s);c.position.y=-.26,this.rightArm.add(c);const d=new _t(new Fe(.038,.022,.68,8),a);d.rotation.x=Math.PI/2.2,d.position.set(0,-.5,.26),this.rightArm.add(d),this.bodyPivot.add(this.rightArm),this.headGroup.position.set(0,1.58,.1);const p=new _t(new he(.32,.36,.32),s);this.headGroup.add(p);const f=new _t(new Ge(.11,8,8),r);f.position.set(0,.08,-.18),this.headGroup.add(f);const g=new _t(new he(.34,.11,.34),r);g.position.set(0,.16,-.01),this.headGroup.add(g);const _=xm(),m=new me({map:_}),u=new _t(new fn(.3,.34),m);u.position.set(0,0,.164),this.headGroup.add(u),Xa("granny_face",()=>_).then(b=>{m.map=b,m.needsUpdate=!0}),this.bodyPivot.add(this.headGroup),this.statusRingMat=new me({color:14262587,transparent:!0,opacity:.75,side:hn}),this.statusRing=new _t(new Ga(.45,.56,20),this.statusRingMat),this.statusRing.rotation.x=-Math.PI/2,this.statusRing.position.y=.03,this.statusRing.visible=!1,this.root.add(this.statusRing),t.add(this.root)}update(t,e,n,s,r){if(this.root.position.set(e.x,e.y,e.z),this.root.rotation.y=n,s==="STUNNED"){this.bodyPivot.rotation.x=Math.PI/2.1,this.bodyPivot.position.set(0,.24,-.4),this.statusRing.visible=!0,this.statusRingMat.color.setHex(4699601);return}if(this.bodyPivot.position.set(0,0,0),s==="TRAPPED"){this.walkPhase+=t*16,this.bodyPivot.rotation.x=.08,this.bodyPivot.rotation.z=Math.sin(this.walkPhase)*.08,this.leftArm.rotation.x=-.8+Math.sin(this.walkPhase)*.25,this.rightArm.rotation.x=-.9-Math.sin(this.walkPhase)*.25,this.statusRing.visible=!0,this.statusRingMat.color.setHex(13187642);return}if(this.statusRing.visible=!1,this.bodyPivot.rotation.x=0,this.bodyPivot.rotation.z=0,s==="HEAT_BLOCKED"){this.walkPhase+=t*10,this.rightArm.rotation.x=-1.2+Math.sin(this.walkPhase)*.35,this.leftArm.rotation.x=-.9;return}if(s==="DORMANT"){this.leftLeg.rotation.x=0,this.rightLeg.rotation.x=0,this.leftArm.rotation.x=0,this.rightArm.rotation.x=-.2;return}this.walkPhase+=t*r*4.2;const a=Math.sin(this.walkPhase)*.55;this.leftLeg.rotation.x=a,this.rightLeg.rotation.x=-a,this.leftArm.rotation.x=-a*.65,this.rightArm.rotation.x=s==="CHASE"?-1.05+Math.sin(this.walkPhase*1.3)*.28:-.35+a*.4,this.bodyPivot.position.y=Math.abs(Math.sin(this.walkPhase))*.045}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t instanceof _t&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}class Bm{root=new Gt;blades=[];elapsed=0;hitCooldownSec=0;whooshCooldownSec=0;constructor(t){const e=new Ut({color:14410730,emissive:2822674,emissiveIntensity:.25,shininess:95}),n=new Ut({color:4532248,shininess:18}),s=[[6.5,2.05,0],[8.8,2.35,2.1],[11,2.2,4.2]];for(const[r,a,o]of s){const l=new Gt,h=new _t(new he(.18,.05,.05),n);h.position.x=-.18,l.add(h);const c=new _t(new he(.42,.08,.02),e);c.position.x=.12,l.add(c);const d=new _t(new hs(.045,.14,4),e);d.rotation.z=-Math.PI/2,d.position.x=.39,l.add(d);const p=Te+1.15;l.position.set(-2,p,r),this.root.add(l),this.blades.push({z:r,y:p,speed:a,phase:o,x:-2,dir:1,mesh:l})}t.add(this.root)}reset(){this.elapsed=0,this.hitCooldownSec=0,this.whooshCooldownSec=0}setVisible(t){this.root.visible=t}update(t,e,n){this.elapsed+=t,this.hitCooldownSec>0&&(this.hitCooldownSec=Math.max(0,this.hitCooldownSec-t)),this.whooshCooldownSec>0&&(this.whooshCooldownSec=Math.max(0,this.whooshCooldownSec-t));let s=!1,r=!1;const a=e.y<-2&&e.x>=-7&&e.x<=3&&e.z>=4.2&&e.z<=13.8;for(const o of this.blades){const l=this.elapsed*o.speed+o.phase;if(o.x=-2+Math.sin(l)*4.35,o.dir=Math.cos(l)>=0?1:-1,o.mesh.position.x=o.x,o.mesh.rotation.y=o.dir===1?0:Math.PI,o.mesh.rotation.x+=t*4,!a)continue;const h=Math.abs(e.z-o.z),c=Math.abs(e.x-o.x);h<1.1&&c<1.3&&this.whooshCooldownSec<=0&&(r=!0,this.whooshCooldownSec=.75),n&&this.hitCooldownSec<=0&&h<.56&&c<.52&&(this.hitCooldownSec=1.15,s=!0)}return{hitPlayer:s,whooshed:r}}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t instanceof _t&&(t.geometry.dispose(),Array.isArray(t.material)||t.material.dispose())})}}class zm{scene;mesh=null;pos={x:0,y:0,z:0};dir={x:0,y:0,z:-1};traveled=0;active=!1;speed=19;maxDist=22;constructor(t){this.scene=t}isActive(){return this.active}fire(t,e){this.clear();const n=Math.hypot(e.x,e.y,e.z)||1;this.dir={x:e.x/n,y:e.y/n,z:e.z/n},this.pos={x:t.x+this.dir.x*.45,y:t.y+this.dir.y*.45,z:t.z+this.dir.z*.45},this.traveled=0,this.active=!0;const s=new Gt,r=new me({color:11462389}),a=new _t(new Fe(.016,.016,.28,6),r);a.rotation.x=Math.PI/2,s.add(a),s.position.set(this.pos.x,this.pos.y,this.pos.z),s.lookAt(this.pos.x+this.dir.x,this.pos.y+this.dir.y,this.pos.z+this.dir.z),this.scene.add(s),this.mesh=s}update(t,e,n,s){if(!this.active)return"IDLE";const r=this.speed*t,a={x:this.pos.x+this.dir.x*r,y:this.pos.y+this.dir.y*r,z:this.pos.z+this.dir.z*r};if(s)for(const l of[.33,.66,1]){const h=this.pos.x+(a.x-this.pos.x)*l,c=this.pos.y+(a.y-this.pos.y)*l,d=this.pos.z+(a.z-this.pos.z)*l;if(Math.hypot(h-n.x,d-n.z)<.62&&c>=n.y+.05&&c<=n.y+1.85)return this.clear(),"HIT_GRANNY"}const o=e.filter(l=>!l.id?.startsWith("furniture_"));return Ya(this.pos,a,o)?(this.pos=a,this.traveled+=r,this.mesh&&this.mesh.position.set(this.pos.x,this.pos.y,this.pos.z),this.traveled>=this.maxDist?(this.clear(),"MISSED"):"FLYING"):(this.clear(),"MISSED")}clear(){this.active=!1,this.mesh&&(this.mesh.removeFromParent(),this.mesh.traverse(t=>{t instanceof _t&&(t.geometry.dispose(),Array.isArray(t.material)||t.material.dispose())}),this.mesh=null)}}const km=.34,Gm=1.62,Vm=2.45,Hm=4.35,zr=100,Wm=5,ns=2;class Xm{pos;yaw=0;pitch=0;hp=Wm;stamina=zr;exhausted=!1;sprinting=!1;noiseLevel="quiet";heldItem=null;trapsRemaining=ns;placedTraps=[];hidingSpot=null;hasExitedStartRoom=!1;headBobPhase=0;stepAccumulator=0;constructor(t){this.pos={...t}}resetPosition(t){this.pos={...t},this.yaw=0,this.pitch=0,this.hidingSpot=null,this.headBobPhase=0,this.stepAccumulator=0}applyLookDelta(t,e){this.yaw+=t;const n=this.hidingSpot?.45:1.25;this.pitch=Math.max(-n,Math.min(n,this.pitch+e))}enterHiding(t){this.hidingSpot=t,this.sprinting=!1,this.noiseLevel="quiet";const e=t.hideLookTarget.x-t.hideCameraPos.x,n=t.hideLookTarget.z-t.hideCameraPos.z;this.yaw=Math.atan2(-e,-n),this.pitch=0}exitHiding(){if(!this.hidingSpot)return;const t=this.hidingSpot;this.pos={...t.exitPos},this.hidingSpot=null,this.pitch=0}placeTrap(t){if(this.hidingSpot||this.trapsRemaining<=0)return null;const e=-Math.sin(this.yaw),n=-Math.cos(this.yaw),s=this.pos.x+e*.95,r=this.pos.z+n*.95,a=wa(s,r,.26,this.pos.y,t);this.trapsRemaining-=1;const o={id:`trap_${ns-this.trapsRemaining}`,x:a.x,y:this.pos.y,z:a.z,triggered:!1};return this.placedTraps.push(o),o}update(t,e,n,s){if(this.hidingSpot)return this.stamina=Math.min(zr,this.stamina+20*t),this.stamina>=20&&(this.exhausted=!1),this.sprinting=!1,this.noiseLevel="quiet",{stepped:!1,fastStep:!1,creakedStairs:!1,justExitedStartRoom:!1};const r=Math.hypot(e.forward,e.strafe),a=r>.05,o=a?e.forward/Math.max(1,r):0,l=a?e.strafe/Math.max(1,r):0;if(e.wantFast&&a&&!this.exhausted&&this.stamina>0)this.sprinting=!0,this.stamina=Math.max(0,this.stamina-26*t),this.stamina<=.5&&(this.stamina=0,this.exhausted=!0,this.sprinting=!1);else{this.sprinting=!1;const C=a?15:24;this.stamina=Math.min(zr,this.stamina+C*t),this.exhausted&&this.stamina>=22&&(this.exhausted=!1)}if(!a)return this.noiseLevel="quiet",this.headBobPhase=0,{stepped:!1,fastStep:!1,creakedStairs:!1,justExitedStartRoom:!1};const h=this.sprinting?Hm:Vm;this.noiseLevel=this.sprinting?"loud":"quiet";const c=-Math.sin(this.yaw),d=-Math.cos(this.yaw),p=Math.cos(this.yaw),f=-Math.sin(this.yaw),g=(c*o+p*l)*h*t,_=(d*o+f*l)*h*t,m=wa(this.pos.x+g,this.pos.z+_,km,this.pos.y,n),u=Math.hypot(m.x-this.pos.x,m.z-this.pos.z);this.pos.x=m.x,this.pos.z=m.z;const b=Bl(this.pos.x,this.pos.z,this.pos.y,s);this.pos.y=b.y;let w=!1,S=!1,U=!1;if(u>.001){this.headBobPhase+=u*(this.sprinting?3.5:2.8),this.stepAccumulator+=u;const C=this.sprinting?1.15:1.05;this.stepAccumulator>=C&&(this.stepAccumulator-=C,w=!0,S=this.sprinting,U=b.creaky)}let R=!1;return!this.hasExitedStartRoom&&this.pos.z<1.65&&this.pos.y>=3.5&&(this.hasExitedStartRoom=!0,R=!0),{stepped:w,fastStep:S,creakedStairs:U,justExitedStartRoom:R}}getCameraPose(){if(this.hidingSpot)return{pos:{...this.hidingSpot.hideCameraPos},yaw:this.yaw,pitch:this.pitch};const t=Math.sin(this.headBobPhase)*.032;return{pos:{x:this.pos.x,y:this.pos.y+Gm+t,z:this.pos.z},yaw:this.yaw,pitch:this.pitch}}}const Qo={x:10,y:Te,z:2.55};class Ym{root=new Gt;state="SLEEPING";bodyPivot=new Gt;bambooPivot=new Gt;zzzSprite;stateTimer=0;snoreTimer=1.2;elapsed=0;constructor(t){const e=new Ut({color:3886398,shininess:8}),n=new Ut({color:2763566,shininess:5}),s=new Ut({color:13742997,shininess:10}),r=new Ut({color:12034138,shininess:22}),a=new Ut({color:7232555,shininess:14});this.root.position.set(7.4,Te,8.9),this.root.add(this.bodyPivot);const o=new _t(new he(.42,.72,.22),n);o.position.set(0,.36,0),this.bodyPivot.add(o);const l=new _t(new he(.48,.62,.26),e);l.position.set(0,1.02,0),this.bodyPivot.add(l);const h=new _t(new he(.32,.34,.32),s);h.position.set(0,1.52,0),this.bodyPivot.add(h);const c=typeof document<"u",d=c?ym():null,p=new me(d?{map:d}:{color:13742997}),f=new _t(new fn(.3,.32),p);f.position.set(0,1.52,.164),this.bodyPivot.add(f),c&&d&&Xa("teacher_park",()=>d).then(b=>{p.map=b,p.needsUpdate=!0}),this.bambooPivot.position.set(.3,1.24,.04);const g=new _t(new he(.11,.45,.11),e);g.position.y=-.2,this.bambooPivot.add(g);const _=new _t(new Fe(.025,.03,1.15,8),r);_.rotation.x=Math.PI/2.3,_.position.set(0,-.42,.46),this.bambooPivot.add(_);for(const b of[.22,.48,.74]){const w=new _t(new Fe(.033,.033,.03,8),a);w.rotation.x=Math.PI/2.3,w.position.set(0,-.42+(.46-b)*.2,b),this.bambooPivot.add(w)}this.bodyPivot.add(this.bambooPivot);const m=c?Sm():null,u=new Al(m?{map:m,transparent:!0}:{transparent:!0});this.zzzSprite=new vo(u),this.zzzSprite.scale.set(.75,.38,1),this.zzzSprite.position.set(-.65,1.18,.05),this.root.add(this.zzzSprite),this.applyPose(),t.add(this.root)}reset(){this.state="SLEEPING",this.stateTimer=0,this.snoreTimer=1.2,this.applyPose()}setVisible(t){this.root.visible=t}isPlayerInsideStorage(t){return t.y<-2&&t.x>=5.1&&t.x<=14.9&&t.z>=4.2&&t.z<=12.9}applyPose(){if(this.state==="SLEEPING"){this.bodyPivot.rotation.set(-Math.PI/2,0,Math.PI/2),this.bodyPivot.position.set(.82,.72,0),this.bambooPivot.position.set(.3,1.24,.38),this.bambooPivot.rotation.set(Math.PI-Math.PI/2.3,0,0),this.zzzSprite.visible=!0;return}this.bodyPivot.rotation.set(0,.8,0),this.bodyPivot.position.set(.2,0,1.05),this.bambooPivot.position.set(.3,1.24,.04),this.bambooPivot.rotation.set(0,0,0),this.zzzSprite.visible=!1}update(t,e){this.elapsed+=t;const n={justWoke:!1,ejectPlayer:!1,snored:!1},s=this.isPlayerInsideStorage(e.playerPos);if(this.state==="SLEEPING"){if(this.zzzSprite.position.y=1.18+Math.sin(this.elapsed*2.2)*.1,this.snoreTimer-=t,this.snoreTimer<=0&&(this.snoreTimer=2.6,n.snored=!0),s){const r=Math.hypot(e.playerPos.x-7.4,e.playerPos.z-8.9);if(e.playerSprinting||e.madeLoudNoiseInStorage||r<1.35)return this.state="SWINGING",this.stateTimer=.9,this.applyPose(),n.justWoke=!0,n.ejectPlayer=!0,n}return n}if(this.state==="SWINGING"){this.stateTimer-=t;const r=1-Math.max(0,this.stateTimer/.9);return this.bambooPivot.rotation.x=-1.6+Math.sin(r*Math.PI*2)*1.4,this.stateTimer<=0&&(this.state="COOLDOWN",this.stateTimer=8,this.bambooPivot.rotation.x=-.35),n}return this.stateTimer-=t,this.stateTimer<=0&&!s&&(this.state="SLEEPING",this.snoreTimer=1.2,this.applyPose()),n}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t instanceof _t?(t.geometry.dispose(),Array.isArray(t.material)||t.material.dispose()):t instanceof vo&&(t.material.map?.dispose(),t.material.dispose())})}}const qm=`
<svg class="hp-heart" viewBox="0 0 24 24" aria-hidden="true">
  <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
</svg>
`;class Zm{titleScreen=document.getElementById("title-screen");gameoverScreen=document.getElementById("gameover-screen");gameoverReason=document.getElementById("gameover-reason");endingScreen=document.getElementById("ending-screen");endingEyebrow=document.getElementById("ending-eyebrow");endingTitle=document.getElementById("ending-title");endingImg=document.getElementById("ending-img");endingDesc=document.getElementById("ending-desc");cutsceneCaption=document.getElementById("cutscene-caption");dayCurtain=document.getElementById("day-curtain");dayCurtainLabel=document.getElementById("day-curtain-label");dayCurtainSub=document.getElementById("day-curtain-sub");hudRoot=document.getElementById("hud");hideOverlay=document.getElementById("hide-overlay");analogOverlay=document.getElementById("analog-overlay");dangerVignette=document.getElementById("danger-vignette");damageFlash=document.getElementById("damage-flash");jumpscareOverlay=document.getElementById("jumpscare-overlay");jumpscareImg=document.getElementById("jumpscare-img");joystickZone=document.getElementById("joystick-zone");joystickKnob=document.getElementById("joystick-knob");canvasHost=document.getElementById("canvas-host");dayBadge=document.getElementById("day-badge");floorBadge=document.getElementById("floor-badge");heatPill=document.getElementById("heat-pill");grannyStatusPill=document.getElementById("granny-status-pill");hpBar=document.getElementById("hp-bar");staminaFill=document.getElementById("stamina-fill");noiseIndicator=document.getElementById("noise-indicator");heldName=document.getElementById("held-item-name");btnDrop=document.getElementById("btn-drop");crosshair=document.getElementById("crosshair");interactPrompt=document.getElementById("interact-prompt");toastBanner=document.getElementById("toast-banner");btnInteract=document.getElementById("btn-interact");interactLabel=document.getElementById("interact-label");btnSprint=document.getElementById("btn-sprint");sprintLabel=document.getElementById("sprint-label");btnTrap=document.getElementById("btn-trap");trapLabel=document.getElementById("trap-label");btnUseItem=document.getElementById("btn-use-item");controlsDialog=document.getElementById("controls-dialog");noteDialog=document.getElementById("note-dialog");thermostatDialog=document.getElementById("thermostat-dialog");toastTimer=null;damageTimer=null;heartElements=[];constructor(t){this.buildHpHearts(5);const e=document.getElementById("btn-start"),n=document.getElementById("btn-restart"),s=document.getElementById("btn-ending-restart"),r=document.getElementById("btn-controls-open"),a=document.getElementById("btn-menu");e.addEventListener("click",()=>t.onStartGame()),n.addEventListener("click",()=>t.onRestartGame()),s.addEventListener("click",()=>t.onRestartGame()),r.addEventListener("click",()=>{t.onMenuOpen(),this.controlsDialog.showModal()}),a.addEventListener("click",l=>{l.stopPropagation(),document.pointerLockElement&&document.exitPointerLock(),t.onMenuOpen(),this.controlsDialog.showModal()}),this.btnInteract.addEventListener("click",l=>{l.stopPropagation(),t.onInteractClick()}),this.btnSprint.addEventListener("click",l=>{l.stopPropagation(),t.onSprintToggleClick()}),this.btnTrap.addEventListener("click",l=>{l.stopPropagation(),t.onTrapClick()}),this.btnDrop.addEventListener("click",l=>{l.stopPropagation(),t.onDropClick()}),this.btnUseItem.addEventListener("click",l=>{l.stopPropagation(),t.onUseItemClick()});const o=l=>{l.returnValue="",t.onDialogClose()};this.controlsDialog.addEventListener("close",()=>o(this.controlsDialog)),this.noteDialog.addEventListener("close",()=>o(this.noteDialog))}buildHpHearts(t){this.hpBar.innerHTML="",this.heartElements=[];for(let e=0;e<t;e++){const n=document.createElement("span");n.innerHTML=qm.trim();const s=n.firstElementChild;this.hpBar.appendChild(s),this.heartElements.push(s)}}setJumpscareImageSrc(t){this.jumpscareImg.src=t}showJumpscare(t){this.jumpscareOverlay.hidden=!t}showTitle(){this.titleScreen.hidden=!1,this.gameoverScreen.hidden=!0,this.endingScreen.hidden=!0,this.hudRoot.hidden=!0,this.dayCurtain.hidden=!0,this.jumpscareOverlay.hidden=!0,this.cutsceneCaption.hidden=!0}showGameOver(t){this.titleScreen.hidden=!0,this.endingScreen.hidden=!0,this.hudRoot.hidden=!0,this.dayCurtain.hidden=!0,this.jumpscareOverlay.hidden=!0,this.cutsceneCaption.hidden=!0,this.analogOverlay.classList.remove("active"),this.dangerVignette.style.opacity="0",this.hideOverlay.dataset.mode="none",this.gameoverReason.textContent=t,this.gameoverScreen.hidden=!1}startCutsceneUi(t){this.titleScreen.hidden=!0,this.gameoverScreen.hidden=!0,this.endingScreen.hidden=!0,this.hudRoot.hidden=!0,this.dayCurtain.hidden=!0,this.jumpscareOverlay.hidden=!0,this.analogOverlay.classList.remove("active"),this.dangerVignette.style.opacity="0",this.hideOverlay.dataset.mode="none",this.cutsceneCaption.textContent=t,this.cutsceneCaption.hidden=!1}setCutsceneCaption(t){this.cutsceneCaption.textContent=t,this.cutsceneCaption.hidden=!1}showEnding(t,e,n,s){this.hudRoot.hidden=!0,this.cutsceneCaption.hidden=!0,this.endingEyebrow.textContent=t===1?"ENDING 1 · 차량 탈출":"ENDING 2 · 씽크대 엔딩",this.endingTitle.textContent=e,this.endingDesc.textContent=n,this.endingImg.src=s,this.endingScreen.hidden=!1}showDayIntro(t,e){this.titleScreen.hidden=!0,this.gameoverScreen.hidden=!0,this.endingScreen.hidden=!0,this.hudRoot.hidden=!0,this.jumpscareOverlay.hidden=!0,this.cutsceneCaption.hidden=!0,this.dangerVignette.style.opacity="0",this.dayCurtain.classList.remove("fading"),this.dayCurtain.hidden=!1,this.dayCurtainLabel.textContent=`DAY ${t}`,this.dayCurtainSub.textContent=e}hideDayIntro(){this.dayCurtain.classList.add("fading"),this.hudRoot.hidden=!1,window.setTimeout(()=>{this.dayCurtain.hidden=!0},550)}openDeskNote(){document.pointerLockElement&&document.exitPointerLock(),this.noteDialog.showModal()}isModalOpen(){return this.controlsDialog.open||this.noteDialog.open||this.thermostatDialog.open}flashDamage(){this.damageFlash.classList.add("active"),this.damageTimer!==null&&window.clearTimeout(this.damageTimer),this.damageTimer=window.setTimeout(()=>{this.damageFlash.classList.remove("active"),this.damageTimer=null},240)}showToast(t,e=3800){this.toastBanner.textContent=t,this.toastBanner.hidden=!1,this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastBanner.hidden=!0,this.toastTimer=null},e)}update(t){this.dayBadge.textContent=`DAY ${t.day}`,this.floorBadge.textContent=t.floorLabel,t.heatTimerSec>0?(this.heatPill.hidden=!1,this.heatPill.textContent=`전기장판 69°C · ${Math.ceil(t.heatTimerSec)}초`):this.heatPill.hidden=!0,t.grannyStunSec>0?(this.grannyStatusPill.hidden=!1,this.grannyStatusPill.classList.remove("is-trapped"),this.grannyStatusPill.textContent=`할머니 기절 · ${Math.ceil(t.grannyStunSec)}초`):t.grannyTrapSec>0?(this.grannyStatusPill.hidden=!1,this.grannyStatusPill.classList.add("is-trapped"),this.grannyStatusPill.textContent=`할머니 덫 속박 · ${Math.ceil(t.grannyTrapSec)}초`):this.grannyStatusPill.hidden=!0,this.analogOverlay.classList.toggle("active",t.inBloodyBathroom),this.dangerVignette.style.opacity=String(Math.max(0,Math.min(.85,t.grannyDanger))),this.hpBar.setAttribute("aria-label",`체력 ${t.maxHp}칸 중 ${t.hp}칸`),this.heartElements.forEach((e,n)=>{e.classList.toggle("lost",n>=t.hp)}),this.staminaFill.style.width=`${Math.round(t.stamina)}%`,this.staminaFill.classList.toggle("exhausted",t.exhausted),this.noiseIndicator.dataset.level=t.noiseLevel,this.noiseIndicator.setAttribute("aria-label",t.noiseLevel==="loud"?"소음 상태: 큼":"소음 상태: 조용함"),this.heldName.textContent=t.heldItemLabel??"빈 손",this.btnDrop.hidden=t.heldItem===null,this.btnUseItem.hidden=!t.canFireNeedle,this.hideOverlay.dataset.mode=t.hidingMode,this.btnSprint.setAttribute("aria-pressed",String(t.sprintSelected)),this.sprintLabel.textContent=t.sprintSelected?"빠르게":"적당히",this.trapLabel.textContent=`덫 ${t.trapsRemaining}/${t.maxTraps}`,this.btnTrap.disabled=t.trapsRemaining<=0||t.hidingMode!=="none",t.hidingMode!=="none"?(this.btnInteract.disabled=!1,this.btnInteract.classList.add("is-hiding"),this.interactLabel.textContent="나오기",this.crosshair.classList.remove("active"),this.interactPrompt.hidden=!1,this.interactPrompt.textContent="숨는 중 — [나오기]로 밖으로 나갑니다"):t.interactLabel?(this.btnInteract.disabled=!1,this.btnInteract.classList.remove("is-hiding"),t.interactLabel.includes("숨기")?this.interactLabel.textContent="숨기":t.interactLabel.includes("문")?this.interactLabel.textContent=t.interactLabel.includes("닫기")?"문 닫기":"문 열기":t.interactLabel.includes("줍기")?this.interactLabel.textContent="줍기":this.interactLabel.textContent="확인",this.crosshair.classList.add("active"),this.interactPrompt.hidden=!1,this.interactPrompt.textContent=t.interactLabel):(this.btnInteract.disabled=!0,this.btnInteract.classList.remove("is-hiding"),this.interactLabel.textContent="상호작용",this.crosshair.classList.remove("active"),this.interactPrompt.hidden=!0)}}class Km{dialog=document.getElementById("thermostat-dialog");readout=document.getElementById("thermostat-readout");slider=document.getElementById("thermostat-slider");btnDown=document.getElementById("btn-temp-down");btnUp=document.getElementById("btn-temp-up");btnApply=document.getElementById("btn-temp-apply");currentTemp=36;constructor(t,e){this.slider.addEventListener("input",()=>{this.setTemp(Number(this.slider.value))}),this.btnDown.addEventListener("click",()=>{this.setTemp(this.currentTemp-1)}),this.btnUp.addEventListener("click",()=>{this.setTemp(this.currentTemp+1)}),this.btnApply.addEventListener("click",()=>{const n=this.currentTemp;this.dialog.close("apply"),t(n)}),this.dialog.addEventListener("close",()=>{this.dialog.returnValue="",e()}),this.setTemp(36)}setTemp(t){const e=Math.max(30,Math.min(80,Math.round(t)));this.currentTemp=e,this.slider.value=String(e),this.readout.textContent=`${e}°C`,this.readout.classList.toggle("is-69",e===69)}open(){document.pointerLockElement&&document.exitPointerLock(),this.dialog.showModal()}isOpen(){return this.dialog.open}}class $m{joystickZone;joystickKnob;canvasHost;callbacks;joyPointerId=null;joyOriginX=0;joyOriginY=0;joyVecX=0;joyVecY=0;lookPointerId=null;lastLookX=0;lastLookY=0;keys=new Set;touchSprintToggle=!1;enabled=!1;constructor(t,e,n,s){this.joystickZone=t,this.joystickKnob=e,this.canvasHost=n,this.callbacks=s,this.bindJoystick(),this.bindLookSurface(),this.bindKeyboard()}setEnabled(t){this.enabled=t,t?document.activeElement instanceof HTMLElement&&document.activeElement.blur():(this.resetJoystick(),this.lookPointerId=null,this.keys.clear(),document.pointerLockElement===this.canvasHost&&document.exitPointerLock())}isTouchSprintToggled(){return this.touchSprintToggle}isFastWalkWanted(){return this.touchSprintToggle||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}toggleSprintMode(){return this.touchSprintToggle=!this.touchSprintToggle,this.touchSprintToggle}setTouchSprintMode(t){this.touchSprintToggle=t}getKeyboardTurnInput(){let t=0;return this.keys.has("ArrowLeft")&&(t+=1),this.keys.has("ArrowRight")&&(t-=1),t}getMovementInput(){let t=-this.joyVecY,e=this.joyVecX;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),this.keys.has("KeyD")&&(e+=1),this.keys.has("KeyA")&&(e-=1),t=Math.max(-1,Math.min(1,t)),e=Math.max(-1,Math.min(1,e));const n=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");return{forward:t,strafe:e,wantFast:this.touchSprintToggle||n}}resetJoystick(){this.joyPointerId=null,this.joyVecX=0,this.joyVecY=0,this.joystickZone.classList.remove("active"),this.joystickKnob.style.transform="translate3d(0px, 0px, 0px)"}bindJoystick(){const e=(s,r)=>{const a=s-this.joyOriginX,o=r-this.joyOriginY,l=Math.hypot(a,o),h=Math.min(l,38),c=Math.atan2(o,a),d=Math.cos(c)*h,p=Math.sin(c)*h;this.joyVecX=h<5?0:d/38,this.joyVecY=h<5?0:p/38,this.joystickKnob.style.transform=`translate3d(${d}px, ${p}px, 0px)`};this.joystickZone.addEventListener("pointerdown",s=>{if(s.preventDefault(),s.stopPropagation(),this.callbacks.onUserGesture(),s.pointerType==="touch"&&document.body.classList.add("force-touch-ui"),!this.enabled||this.joyPointerId!==null)return;this.joyPointerId=s.pointerId;const r=this.joystickZone.getBoundingClientRect();this.joyOriginX=r.left+r.width/2,this.joyOriginY=r.top+r.height/2,this.joystickZone.classList.add("active"),this.joystickZone.setPointerCapture(s.pointerId),e(s.clientX,s.clientY)}),this.joystickZone.addEventListener("pointermove",s=>{s.pointerId===this.joyPointerId&&(s.preventDefault(),e(s.clientX,s.clientY))});const n=s=>{s.pointerId===this.joyPointerId&&this.resetJoystick()};this.joystickZone.addEventListener("pointerup",n),this.joystickZone.addEventListener("pointercancel",n)}bindLookSurface(){this.canvasHost.addEventListener("pointerdown",e=>{if(this.callbacks.onUserGesture(),!!this.enabled){if(e.pointerType==="touch")document.body.classList.add("force-touch-ui");else if(e.pointerType==="mouse"&&document.pointerLockElement!==this.canvasHost&&this.canvasHost.requestPointerLock)try{const n=this.canvasHost.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}if(this.lookPointerId===null){this.lookPointerId=e.pointerId,this.lastLookX=e.clientX,this.lastLookY=e.clientY;try{this.canvasHost.setPointerCapture(e.pointerId)}catch{}}}}),this.canvasHost.addEventListener("pointermove",e=>{if(!this.enabled)return;if(document.pointerLockElement===this.canvasHost){if(Math.abs(e.movementX)>120||Math.abs(e.movementY)>120)return;const a=.0024;this.callbacks.onLookDelta(-e.movementX*a,-e.movementY*a);return}if(e.pointerId!==this.lookPointerId)return;const n=e.clientX-this.lastLookX,s=e.clientY-this.lastLookY;this.lastLookX=e.clientX,this.lastLookY=e.clientY;const r=e.pointerType==="touch"?.0052:.0038;this.callbacks.onLookDelta(-n*r,-s*r)});const t=e=>{e.pointerId===this.lookPointerId&&(this.lookPointerId=null)};this.canvasHost.addEventListener("pointerup",t),this.canvasHost.addEventListener("pointercancel",t)}bindKeyboard(){window.addEventListener("keydown",t=>{this.enabled&&(this.keys.add(t.code),t.code==="KeyE"?(t.preventDefault(),this.callbacks.onInteract()):t.code==="KeyQ"?(t.preventDefault(),this.callbacks.onTrap()):t.code==="KeyG"?(t.preventDefault(),this.callbacks.onDrop()):t.code==="KeyF"&&(t.preventDefault(),this.callbacks.onUseItem()))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.resetJoystick(),this.lookPointerId=null})}}function jm(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new He;let h=0;for(let c=0;c<i.length;++c){const d=i[c];let p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0;const d=[];for(let p=0;p<i.length;++p){const f=i[p].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+c);c+=i[p].attributes.position.count}l.setIndex(d)}for(const c in r){const d=tl(r[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in a){const d=a[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<d;++p){const f=[];for(let _=0;_<a[c].length;++_)f.push(a[c][_][p]);const g=tl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function tl(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){const c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const a=new t(r),o=new $e(a,e,n);let l=0;for(let h=0;h<i.length;++h){const c=i[h];if(c.isInterleavedBufferAttribute){const d=l/e;for(let p=0,f=c.count;p<f;p++)for(let g=0;g<e;g++){const _=c.getComponent(p,g);o.setComponent(p+d,g,_)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}class Zn{buckets=new Map;addBox(t,e,n,s,r,a,o,l=0,h=0,c=0){const d=new he(t,e,n);l!==0&&d.rotateX(l),h!==0&&d.rotateY(h),c!==0&&d.rotateZ(c),d.translate(s,r,a);let p=this.buckets.get(o);p||(p=[],this.buckets.set(o,p)),p.push(d)}addDoorFrame(t,e,n,s,r){const a=[[.1,2.38,.28,-.7,1.19,0],[.1,2.38,.28,.7,1.19,0],[1.5,.1,.28,0,2.38,0]],o=Math.cos(s),l=Math.sin(s);for(const[h,c,d,p,f,g]of a){const _=t+p*o+g*l,m=n-p*l+g*o;this.addBox(h,c,d,_,e+f,m,r,0,s,0)}}addBed(t,e,n,s,r,a,o,l,h){const c=[[.11,.44,.11,-.68,.22,-.92,a],[.11,.44,.11,.68,.22,-.92,a],[.11,.44,.11,-.68,.22,.92,a],[.11,.44,.11,.68,.22,.92,a],[1.5,.12,2.02,0,.46,0,a],[1.52,.72,.1,0,.78,.98,a],[1.38,.2,1.86,0,.62,-.02,o],[1.42,.12,1.25,0,.68,-.32,l],[.92,.11,.42,0,.76,.68,h]],d=Math.cos(s),p=Math.sin(s);for(const[f,g,_,m,u,b,w]of c){const S=m*r,U=t+S*d+b*p,R=n-S*p+b*d;this.addBox(f*r,g,_,U,e+u,R,w,0,s,0)}}addLocker(t,e,n,s,r,a){const o=[[.08,2.15,1.22,.36,1.075,0,r],[.82,.08,1.24,0,2.11,0,r],[.82,.08,1.24,0,.04,0,r],[.8,2.06,.08,0,1.075,-.57,r],[.8,2.06,.08,0,1.075,.57,r],[.05,1.98,.5,-.37,1.075,-.28,r],[.05,1.98,.5,-.37,1.075,.28,r],[.04,.18,.03,-.41,1.05,-.08,a],[.04,.18,.03,-.41,1.05,.08,a]];for(let c=0;c<4;c++)o.push([.06,.04,.28,-.38,1.48+c*.1,-.28,a]),o.push([.06,.04,.28,-.38,1.48+c*.1,.28,a]);const l=Math.cos(s),h=Math.sin(s);for(const[c,d,p,f,g,_,m]of o){const u=t+f*l+_*h,b=n-f*h+_*l;this.addBox(c,d,p,u,e+g,b,m,0,s,0)}}flushInto(t){for(const[e,n]of this.buckets.entries()){if(n.length===0)continue;const s=n.length===1?n[0]:jm(n,!1);if(s){const r=new _t(s,e);t.add(r)}if(n.length>1)for(const r of n)r.dispose()}this.buckets.clear()}}function ae(i,t,e,n,s,r,a,o){const l=new _t(new he(t,e,n),o);return l.position.set(s,r,a),i.add(l),l}function Jm(i){const t=new Gt,e=new Ut({map:i.rustedMetal,shininess:35}),n=new _t(new nr(.24,.032,6,14),e);n.rotation.x=Math.PI/2,n.position.y=.035,t.add(n);const s=new _t(new Fe(.11,.12,.03,10),e);s.position.y=.02,t.add(s);const r=new hs(.022,.07,4);for(let a=0;a<6;a++){const o=a/6*Math.PI*2,l=new _t(r,e);l.position.set(Math.cos(o)*.22,.07,Math.sin(o)*.22),t.add(l)}return t}function Qm(i){const t=new Gt;if(i==="key1"||i==="key2"||i==="car_key"){const s=i==="key1"?14264138:i==="key2"?10137284:13187642,r=new Ut({color:s,emissive:s,emissiveIntensity:.3,shininess:65}),a=new _t(new nr(.065,.018,6,12),r);return a.rotation.x=Math.PI/2,a.position.z=-.07,t.add(a),ae(t,.025,.02,.16,0,0,.03,r),ae(t,.045,.02,.025,.025,0,.09,r),ae(t,.035,.02,.022,.02,0,.055,r),t}if(i==="needle"){const s=new Ut({color:13689578,emissive:3894914,emissiveIntensity:.4,shininess:80}),r=new _t(new Fe(.022,.022,.22,8),s);r.rotation.z=Math.PI/2,t.add(r);const a=new _t(new hs(.01,.09,6),s);return a.rotation.z=-Math.PI/2,a.position.x=.15,t.add(a),t}const e=new Ut({color:3964853,emissive:1456212,emissiveIntensity:.3,shininess:40});ae(t,.24,.34,.18,0,.17,0,e);const n=new _t(new Fe(.045,.045,.06,8),new Ut({color:15130836,shininess:30}));return n.position.set(.04,.36,0),t.add(n),t}function el(i,t,e){const n=Em(),s=new _m,r=new Gt;i.add(r);const a=new Gt,o=new Gt,l=new Gt,h=new Gt,c=new Gt,d=new Gt;d.visible=!1,r.add(a,o,l,h,c,d);const p=new Ut({map:n.woodFloor,shininess:14}),f=new Ut({map:n.wallpaper,shininess:6}),g=new Ut({map:n.ceiling,shininess:4}),_=new Ut({map:n.walnutWood,shininess:20}),m=new Ut({map:n.fabric,shininess:4}),u=new Ut({map:n.rustedMetal,shininess:55}),b=new Ut({map:n.bloodTile,shininess:26}),w=new Ut({map:n.prisonStone,shininess:8}),S=new Ut({map:n.kitchenTile,shininess:22}),U=new Ut({map:n.concreteFloor,shininess:6}),R=new Ut({map:n.concreteWall,shininess:5}),C=new Ut({map:n.carpet,shininess:3}),F=new Ut({color:3876900,shininess:4}),M=new Ut({color:4727338,shininess:4}),y=new Ut({color:10194555,shininess:5}),P=new Ut({color:10196879,shininess:40});r.add(new uh(7629406,1906708,.95));const L=new Zn,D=Ze,z=Ei-D,X=D+z/2;L.addBox(6.24,.14,6.24,0,D-.07,5,p),L.addBox(18.24,.14,4.24,0,D-.07,0,p),L.addBox(7.24,.14,7.24,-12.5,D-.07,0,p),L.addBox(5.24,.14,6.24,6.5,D-.07,5,b),L.addBox(1.7,.14,6.24,9.8,D-.07,0,w),L.addBox(5.4,.14,6.24,16.4,D-.07,0,w),L.addBox(36,.16,17,1.5,Ei+.08,.5,g),L.addBox(6.24,z,.24,0,X,8,f),L.addBox(.24,z,6.12,-3,X,5,f),L.addBox(.24,z,6.12,3,X,5,f),L.addBox(2.47,z,.24,-1.885,X,2,f),L.addBox(2.47,z,.24,1.885,X,2,f),L.addBox(1.32,z-2.34,.24,0,D+2.34+(z-2.34)/2,2,f),L.addDoorFrame(0,D,2,0,_),L.addBox(1.44,.14,.05,.75,D+1.98,7.77,_,0,0,.07),L.addBox(1.44,.14,.05,.75,D+1.52,7.77,_,0,0,-.05),L.addBed(-2.1,D,5.9,0,1,_,m,F,y),L.addLocker(2.44,D,5.65,0,_,u),L.addBox(.86,.07,1.38,-2.2,D+.78,3.18,_);for(const[E,H]of[[-.36,-.62],[.36,-.62],[-.36,.62],[.36,.62]])L.addBox(.07,.76,.07,-2.2+E,D+.38,3.18+H,_);L.addBox(.18,.04,.18,-2.35,D+.84,2.74,u),L.addBox(.04,.32,.04,-2.35,D+1,2.74,u),L.addBox(14.32,z,.24,-1.96,X,-2,f),L.addBox(1.64,z,.24,8.36,X,-2,f),L.addBox(6.12,z,.24,-6.06,X,2,f),L.addBox(2.75,z,.24,4.375,X,2,f),L.addBox(2.07,z,.24,8.085,X,2,f),L.addBox(1.32,z-2.34,.24,6.4,D+2.34+(z-2.34)/2,2,f),L.addDoorFrame(6.4,D,2,0,_),L.addBox(.24,z,2.97,-9,X,-2.135,f),L.addBox(.24,z,2.97,-9,X,2.135,f),L.addBox(.24,z-2.34,1.32,-9,D+2.34+(z-2.34)/2,0,f),L.addDoorFrame(-9,D,0,Math.PI/2,_),L.addBox(.24,z,2.47,9,X,-1.885,f),L.addBox(.24,z,2.47,9,X,1.885,f),L.addBox(.24,z-2.34,1.32,9,D+2.34+(z-2.34)/2,0,w),L.addDoorFrame(9,D,0,-Math.PI/2,u),L.addBox(15.6,.015,1.45,0,D+.008,0,C),L.addBox(.24,z,7.24,-16,X,0,f),L.addBox(7.24,z,.24,-12.5,X,-3.5,f),L.addBox(7.24,z,.24,-12.5,X,3.5,f),L.addBed(-14.2,D,-1.6,Math.PI/2,1.15,_,m,M,y),L.addLocker(-14.9,D,2.35,Math.PI,_,u),L.addBox(1.5,.9,.7,-11.8,D+.45,-2.9,_),L.addBox(.95,1.1,.06,-11.8,D+1.45,-3.18,_),L.addBox(.8,.92,.04,-11.8,D+1.45,-3.15,P),L.addBox(.24,z,6.24,19,X,0,w),L.addBox(10.24,z,.24,14,X,-3,w),L.addBox(10.24,z,.24,14,X,3,w);for(let E=-2.4;E<=2.4;E+=.55)Math.abs(E)<.7||L.addBox(.05,z-.3,.05,9.25,D+(z-.3)/2,E,u);L.addBox(.14,.26,.22,8.85,D+1.35,-1.35,u),L.addBox(.8,.9,.8,17.55,D+.45,0,w),L.addBox(.24,z,6.24,4,X,5,b),L.addBox(.24,z,6.24,9,X,5,b),L.addBox(5.24,z,.24,6.5,X,8,b),L.addBox(.65,.82,1.1,4.5,D+.41,4.45,P),L.addBox(.12,.22,.12,4.3,D+.94,4.45,u),L.addBox(1.5,.12,2.7,8,D+.06,5.5,P),L.addBox(.12,.7,2.7,7.3,D+.36,5.5,P),L.addBox(.12,.7,2.7,8.7,D+.36,5.5,P),L.addBox(1.5,.7,.12,8,D+.36,4.2,P),L.addBox(1.5,.7,.12,8,D+.36,6.8,P),L.flushInto(a);const q=new _t(new fn(1.18,1.28),new me({map:n.windowGlass}));q.rotation.y=Math.PI,q.position.set(.75,D+1.75,7.82),a.add(q);const j=new _t(new fn(.34,.42),new me({map:n.paperNote}));j.rotation.x=-Math.PI/2,j.rotation.z=.18,j.position.set(-2.12,D+.822,3.1),a.add(j);const W=new Gt;W.position.set(-11.8,D,-2.9),ae(W,.65,.24,.5,0,.72,.14,_),ae(W,.16,.04,.06,0,.72,.41,u),a.add(W);const at=new me({color:13185072}),pt=new _t(new he(.06,.1,.1),at);pt.position.set(8.77,D+1.35,-1.35),a.add(pt);const yt=new Gt;yt.position.set(12.2,D-.04,0);for(let E=-2.5;E<=2.5;E+=.62)ae(yt,3.2,.08,.52,0,0,E,_);a.add(yt),ae(a,3.25,.1,5.8,12.2,D-2.2,0,new me({color:197379}));const Nt=new Gt;Nt.visible=!1,ae(Nt,3.3,.14,.22,12.2,D-.18,-1.4,u),ae(Nt,3.3,.14,.22,12.2,D-.18,1.4,u),a.add(Nt);const jt=new Ut({color:8080441,shininess:40}),Z=new Gt;Z.position.set(17.55,D+.9,0);const nt=new _t(new Fe(.14,.2,.44,10),jt);nt.position.y=.22,Z.add(nt);const xt=new _t(new Fe(.09,.13,.14,10),jt);xt.position.y=.48,Z.add(xt),a.add(Z);const st=new Gt;st.position.set(17.55,D+.91,0),st.visible=!1;for(let E=0;E<6;E++){const H=ae(st,.12,.03,.09,(E-2.5)*.09,.015,(E*7%3-1)*.12,jt);H.rotation.y=E*.8}a.add(st);const Tt=new _t(new he(1.26,.04,2.44),new Ut({color:4524297,shininess:75}));Tt.position.set(8,D+.14,5.5),Tt.visible=!1,a.add(Tt);const Wt=new qe(16763784,1.6,24,1.35);Wt.position.set(-1,Ei-.35,1.5),a.add(Wt);const Rt=new qe(14233648,1.25,8,1.6);Rt.position.set(6.5,Ei-.45,5),a.add(Rt);const se=new Zn;se.addBox(.24,7.56,8.24,5.2,3.7,-6,f),se.addBox(.24,7.56,8.24,7.6,3.7,-6,f),se.addBox(2.64,.16,8.4,6.4,Ei+.08,-6,g);const re=18;for(let E=0;E<re;E++){const H=(E+.5)/re,et=-2+H*-8,lt=D+H*(Ve-D);se.addBox(2.24,.22,8/re+.06,6.4,lt-.11,et,_)}se.flushInto(h);const it=new Zn,A=Ve,Xt=ke-A,Ct=A+Xt/2;it.addBox(16.74,.14,14.74,.25,A-.07,-5.25,p),it.addBox(8.24,.14,9.74,-12,A-.07,-5.75,S),it.addBox(13.44,.14,7.24,-1.4,A-.07,5.5,p),it.addBox(13.4,.16,14.74,-1.4,ke+.08,-5.25,g),it.addBox(3.6,.16,2.8,6.8,ke+.08,-11.3,g),it.addBox(8.24,.16,9.74,-12,ke+.08,-5.75,g),it.addBox(13.44,.16,7.24,-1.4,ke+.08,5.5,g),it.addBox(16.74,Xt,.24,.25,Ct,-12.5,f),it.addBox(.24,Xt,1.5,8.5,Ct,-12.35,f),it.addBox(1.14,Xt,.24,8.05,Ct,-9.8,f),it.addBox(.24,Xt,6.62,-8,Ct,-9.31,f),it.addBox(.24,Xt,7.12,-8,Ct,-1.29,f),it.addBox(.24,Xt-2.34,1.32,-8,A+2.34+(Xt-2.34)/2,-5.5,f),it.addDoorFrame(-8,A,-5.5,Math.PI/2,_),it.addBox(3.22,Xt,.24,-6.51,Ct,2,f),it.addBox(5.45,Xt,.24,-.875,Ct,2,f),it.addBox(2.17,Xt,.24,4.235,Ct,2,f),it.addBox(1.32,Xt-2.34,.24,-4.25,A+2.34+(Xt-2.34)/2,2,f),it.addBox(1.32,Xt-2.34,.24,2.5,A+2.34+(Xt-2.34)/2,2,f),it.addDoorFrame(-4.25,A,2,0,_),it.addDoorFrame(2.5,A,2,0,_),it.addBox(5.2,.02,5.8,-1.5,A+.01,-5.2,C),it.addBox(2.4,.42,.95,-1.5,A+.21,-2.6,m),it.addBox(2.4,.58,.22,-1.5,A+.65,-2.2,m),it.addBox(.24,.48,.95,-2.6,A+.5,-2.6,m),it.addBox(.24,.48,.95,-.4,A+.5,-2.6,m),it.addBox(1.3,.62,.72,-1.5,A+.31,-7.65,_),it.addBox(.96,.76,.68,-1.5,A+1,-7.65,w),it.addBox(.02,.45,.02,-1.62,A+1.56,-7.65,u,0,0,.4),it.addBox(.02,.45,.02,-1.38,A+1.56,-7.65,u,0,0,-.4),it.addBox(.24,Xt,9.74,-16,Ct,-5.75,f),it.addBox(8.24,Xt,.24,-12,Ct,-10.5,f),it.addBox(8.24,Xt,.24,-12,Ct,-1,f),it.addBox(.95,.9,7.2,-15.35,A+.45,-5.75,_),it.addBox(.88,.95,1.35,-15.35,A+.48,-8.2,w),it.addBox(1.65,.08,1.45,-12,A+.78,-5.6,_);for(const[E,H]of[[-.68,-.58],[.68,-.58],[-.68,.58],[.68,.58]])it.addBox(.08,.76,.08,-12+E,A+.38,-5.6+H,_);it.addBox(.06,.03,.14,-11.75,A+.84,-5.25,_),it.addBox(.04,.02,.24,-11.75,A+.84,-5.45,u),it.addBox(.24,Xt,7.24,-8,Ct,5.5,f),it.addBox(.24,Xt,7.24,-.35,Ct,5.5,f),it.addBox(13.44,Xt,.24,-1.4,Ct,9,f),it.addBox(.24,Xt,7.24,5.2,Ct,5.5,f),it.addBox(.08,1.05,.85,-7.84,A+1.85,5.5,_),it.addBox(.14,.22,.08,1.48,A+1.35,2.15,P),it.addBox(.04,.08,.05,1.48,A+1.35,2.2,u),it.flushInto(o);const Ft=new Gt;Ft.position.set(-15.3,A,-3.2),ae(Ft,.72,.12,1.15,0,.94,0,u),ae(Ft,.06,.26,.06,-.35,1.08,0,u),ae(Ft,.18,.05,.05,-.26,1.2,0,u),o.add(Ft);const Mt=new _t(new fn(.74,.56),new me({map:s.texture}));Mt.position.set(-1.5,A+1.02,-7.3),o.add(Mt),ae(o,.1,.35,.85,-14.9,A+.45,-8.2,new me({color:10040596}));const te=new _t(new Fe(.18,.15,.025,12),P);te.position.set(-12.2,A+.84,-5.85),o.add(te);const St=new Zn,T=new Ut({color:6041122,shininess:6});St.addBed(-6.25,A,6.6,0,1.08,_,m,T,y),St.flushInto(o);const x=new me({map:n.portraitFallback}),B=new _t(new fn(.68,.88),x);B.rotation.y=Math.PI/2,B.position.set(-7.79,A+1.85,5.5),o.add(B),Xa("granny_face",()=>n.portraitFallback).then(E=>{x.map=E,x.needsUpdate=!0});const $=new me({color:2236445}),J=new _t(new Ge(.11,8,8),$);J.position.set(2.5,ke-.15,5.5),o.add(J);const Y=new Gt;Y.position.set(2.5,ke-.35,5.2);const vt=new Ut({color:1117710,shininess:18}),ot=new me({color:15083817}),mt=new _t(new Ge(.32,10,10),vt);mt.position.set(0,.05,-.25),Y.add(mt);const Vt=new _t(new Ge(.2,8,8),vt);Vt.position.set(0,0,.18),Y.add(Vt);for(const E of[-.07,.07]){const H=new _t(new Ge(.035,6,6),ot);H.position.set(E,.03,.35),Y.add(H)}for(const E of[-1,1])for(let H=0;H<4;H++){const et=ae(Y,.58,.045,.045,E*.38,-.05,-.2+H*.14,vt);et.rotation.z=E*-.45,et.rotation.y=E*(H-1.5)*.28}o.add(Y);const Q=new qe(16763788,1.3,15,1.4);Q.position.set(-3,ke-.45,-5.2),o.add(Q);const gt=new qe(16766110,1.45,11.5,1.3);gt.position.set(-12.2,ke-.35,-4.5),o.add(gt);const wt=new qe(16742184,.7,7.5,1.6);wt.position.set(-4.6,ke-.5,5.5),o.add(wt);const It=new qe(16773580,0,8.5,1.5);It.position.set(2.5,ke-.35,5.5),o.add(It);const ft=new Zn;ft.addBox(10.24,7.6,.24,13.5,-.2,-12.2,R),ft.addBox(8,7.6,.24,12.5,-.2,-9.8,R),ft.addBox(10.4,.16,2.64,13.5,ke+.08,-11,R);const kt=18;for(let E=0;E<kt;E++){const H=(E+.5)/kt,et=8.5+H*8,lt=A+H*(Te-A);ft.addBox(8/kt+.06,.22,2.16,et,lt-.11,-11,R)}ft.flushInto(c);const ct=new Zn,Et=Te,I=Mn-Et,tt=Et+I/2;ct.addBox(26.8,.14,14.2,5.25,Et-.07,-2.9,U),ct.addBox(2.2,.14,2.6,17.5,Et-.07,-11,U),ct.addBox(10.24,.14,10.24,-2,Et-.07,9,U),ct.addBox(10.24,.14,9.24,10,Et-.07,8.5,U),ct.addBox(26.8,.16,14.2,5.25,Mn+.08,-2.9,R),ct.addBox(2.2,.16,2.6,17.5,Mn+.08,-11,R),ct.addBox(10.24,.16,10.24,-2,Mn+.08,9,R),ct.addBox(10.24,.16,9.24,10,Mn+.08,8.5,R),ct.addBox(.24,I,3.52,-8,tt,-8.26,R),ct.addBox(.24,I,6.12,-8,tt,1.16,R),ct.addBox(.24,I-2.9,4.6,-8,Et+2.9+(I-2.9)/2,-4.2,R),ct.addBox(.24,I,16.44,18.5,tt,-4.1,R),ct.addBox(16.74,I,.24,.25,tt,-9.8,R),ct.addBox(5.59,I,.24,-5.325,tt,4,R),ct.addBox(10.7,I,.24,4,tt,4,R),ct.addBox(8.09,I,.24,14.58,tt,4,R),ct.addBox(1.32,I-2.34,.24,-2,Et+2.34+(I-2.34)/2,4,R),ct.addBox(1.32,I-2.34,.24,10,Et+2.34+(I-2.34)/2,4,R),ct.addDoorFrame(-2,Et,4,0,_),ct.addDoorFrame(10,Et,4,0,_),ct.addBox(.9,.65,.22,5.8,Et+1.35,-9.64,u),ct.addBox(.24,I,10.24,-7,tt,9,R),ct.addBox(.24,I,10.24,3,tt,9,R),ct.addBox(10.24,I,.24,-2,tt,14,R),ct.addBox(.24,I,9.24,5,tt,8.5,R),ct.addBox(.24,I,9.24,15,tt,8.5,R),ct.addBox(10.24,I,.24,10,tt,13,R),ct.addBox(2.1,.45,1,7.4,Et+.23,8.9,_),ct.addBox(1.95,.12,.9,7.4,Et+.5,8.9,m),ct.addBox(1.3,.78,1.2,13.2,Et+.39,11.35,_),ct.flushInto(l);const V=new Gt;V.position.set(-2.6,Et,-4.2);const K=new Ut({color:4937805,shininess:48}),dt=new Ut({color:2239539,shininess:80}),ht=new Ut({color:1381653,shininess:5});ae(V,4.9,.72,2.08,0,.58,0,K),ae(V,2.35,.62,1.88,.15,1.24,0,K),ae(V,2.42,.44,1.72,.15,1.24,0,dt);for(const[E,H]of[[-1.55,-.96],[-1.55,.96],[1.55,-.96],[1.55,.96]])ae(V,.68,.68,.24,E,.34,H,ht);const Dt=new me({color:6051912});ae(V,.06,.18,.28,-2.47,.64,-.7,Dt),ae(V,.06,.18,.28,-2.47,.64,.7,Dt);const oe=new me({color:12067362});ae(V,.06,.16,.3,2.47,.64,-.72,oe),ae(V,.06,.16,.3,2.47,.64,.72,oe);const ge=new qe(14234150,2.4,11.5,1.35);ge.position.set(2.8,.85,0),V.add(ge);const qt=new Gt;qt.position.set(1.32,.94,0),ae(qt,1.15,.08,1.98,.58,.04,0,K),V.add(qt),l.add(V);const Se=new Zn,Je=new Ut({color:1447706,shininess:10}),ds=new Ut({color:1251858,shininess:3}),us=new me({color:9337933});Se.addBox(34,.14,6.4,-25,Et-.07,-4.2,Je),Se.addBox(34,.12,16,-25,Et-.09,-4.2,ds);for(let E=-10.5;E>=-38;E-=3.2)Se.addBox(1.5,.02,.18,E,Et+.01,-4.2,us),Se.addBox(.14,1.2,.14,E,Et+.6,-7.6,_),Se.addBox(.14,1.2,.14,E,Et+.6,-.8,_);Se.flushInto(d);const ln=new qe(10533088,2.4,46,.9);ln.position.set(-18,Et+6.5,-4.2),d.add(ln);const zi=ae(l,.1,2.9,4.6,-7.82,Et+1.45,-4.2,new Ut({map:n.garageShutter,shininess:30})),ki=new me({color:12068904}),Gi=new me({color:12068904}),zn=new _t(new Ge(.045,8,8),ki);zn.position.set(5.6,Et+1.48,-9.52),l.add(zn);const Vi=new _t(new Ge(.045,8,8),Gi);Vi.position.set(6,Et+1.48,-9.52),l.add(Vi);const Qe=new Gt;Qe.position.set(-2,Et,12.6);const si=new Ut({color:7227950,shininess:4}),Hi=new _t(new Ge(.38,10,10),si);Hi.position.y=.42,Qe.add(Hi);const fs=new _t(new Ge(.27,10,10),si);fs.position.y=.92,Qe.add(fs);for(const E of[-.2,.2]){const H=new _t(new Ge(.1,6,6),si);H.position.set(E,1.15,0),Qe.add(H)}l.add(Qe);const ps=new qe(12766392,1.2,18,1.4);ps.position.set(2.5,Mn-.35,-3.5),l.add(ps);const ms=new qe(14271139,1.45,14.5,1.25);ms.position.set(-2,Mn-.35,9.2),l.add(ms);const gs=new qe(14467730,1.5,14.5,1.25);gs.position.set(9.8,Mn-.35,8.8),l.add(gs);const _s=new Map;for(const E of t){const H=new Gt;H.position.set(E.hingePos.x,E.hingePos.y,E.hingePos.z);const et=E.id==="prison_door"?u:_,lt=new _t(E.axis==="x"?new he(E.width,E.height,.07):new he(.07,E.height,E.width),et);E.axis==="x"?lt.position.set(E.width/2,E.height/2,0):lt.position.set(0,E.height/2,E.width/2),H.add(lt);const ut=new _t(new Ge(.05,6,6),u);if(E.axis==="x"){ut.position.set(E.width-.15,1.05,.055),H.add(ut);const Pt=ut.clone();Pt.position.z=-.055,H.add(Pt)}else{ut.position.set(.055,1.05,E.width-.15),H.add(ut);const Pt=ut.clone();Pt.position.x=-.055,H.add(Pt)}(E.hingePos.y>=2.2?a:E.hingePos.y>=-2?o:l).add(H),_s.set(E.id,{def:E,pivot:H,currentAngle:0,targetAngle:0})}const xs=new Map;for(const E of e){const H=Qm(E.id);H.position.set(E.x,E.y,E.z),H.visible=E.visible&&!E.pickedUp,r.add(H),xs.set(E.id,H)}const v=new Gt;r.add(v);let N="NONE";const k=E=>{N=E,E==="ENDING_1"?(a.visible=!1,o.visible=!1,l.visible=!0,h.visible=!1,c.visible=!1,d.visible=!0):(E==="ENDING_2"&&(a.visible=!1,o.visible=!0,l.visible=!1,h.visible=!1,c.visible=!1),d.visible=!1)},G=(E,H,et)=>{N==="NONE"&&(a.visible=H>=1.6,o.visible=H>=-2.6&&H<=3.92||H>3.92&&E>3.5&&et<0,l.visible=H<=.35,h.visible=H>=-.8,c.visible=H<=1.2,d.visible=!1)};return G(0,Ze,5.5),{textures:n,tvStatic:s,doorVisuals:_s,itemMeshes:xs,trapsGroup:v,hallLampLight:Wt,bathLight:Rt,emptyRoomLight:It,emptyBulbMat:$,blanketHeatLight:wt,blanketMat:T,dresserDrawer:W,prisonButtonLedMat:at,prisonSupportBeams:Nt,prisonPlanks:yt,vaseIntact:Z,vaseShards:st,bathWater:Tt,spiderRig:Y,teddyGroup:Qe,lockboxLed1Mat:ki,lockboxLed2Mat:Gi,carGroup:V,drivewayGroup:d,kitchenSinkGroup:Ft,carTrunkPivot:qt,carHeadlightMat:Dt,garageShutter:zi,updateVisibilityForPlayer:G,setCutsceneFloorMode:k,dispose:()=>{r.removeFromParent(),r.traverse(E=>{E instanceof _t&&(E.geometry.dispose(),Array.isArray(E.material)?E.material.forEach(H=>H.dispose()):E.material.dispose())}),Object.values(n).forEach(E=>E.dispose()),s.texture.dispose()}}}class t0{active=null;elapsed=0;stageFlags=new Set;startEnding1(t,e,n){this.active="ENDING_1",this.elapsed=0,this.stageFlags.clear(),t.setCutsceneFloorMode("ENDING_1"),t.carHeadlightMat.color.setHex(16777172),t.carTrunkPivot.rotation.z=0,e.root.visible=!0,e.update(0,{x:2.8,y:Te,z:-4.2},-Math.PI/2,"CHASE",0),n.playCarIgnition()}startEnding2(t,e,n){this.active="ENDING_2",this.elapsed=0,this.stageFlags.clear(),t.setCutsceneFloorMode("ENDING_2"),e.root.visible=!0,e.update(0,{x:-9.5,y:Ve,z:-3.4},-Math.PI/2,"CHASE",0),n.playItemDrop()}reset(){this.active=null,this.elapsed=0,this.stageFlags.clear()}update(t,e,n,s,r){return this.active?(this.elapsed+=t,this.active==="ENDING_1"?this.updateEnding1(t,e,n,s,r):this.updateEnding2(t,e,n,s,r)):{finished:null}}updateEnding1(t,e,n,s,r){const a=this.elapsed;let o;a>=.3&&!this.stageFlags.has("shutter")&&(this.stageFlags.add("shutter"),r.playGarageDoorOpen(),o="시동이 걸리며 지하실 차고 문이 열렸다!");const l=Math.max(0,Math.min(1,(a-.3)/1.2));n.garageShutter.position.y=Te+1.45+l*2.85;const h=Math.max(0,a-1.3),c=-2.6-(3.6*h+.72*h*h);n.carGroup.position.x=c,a>=1.9&&!this.stageFlags.has("granny_chase")&&(this.stageFlags.add("granny_chase"),o="차를 타고 탈출하는 순간, 형진할매가 뒤에서 미친 듯이 뛰어 따라온다!!");const d=Math.max(0,a-1.1),p=Math.max(c+4.8,2.8-d*4.5);return s.update(t,{x:p,y:Te,z:-4.2},-Math.PI/2,"CHASE",3.5),a<1.9?(e.position.set(c-.5,Te+1.55,-3.6),e.lookAt(c-10,Te+1.15,-4.2)):(e.position.set(c+1.35,Te+1.95,-2.55),e.lookAt(p,Te+1.15,-4.2)),a>=6?(this.active=null,{finished:"ENDING_1"}):{finished:null,toast:o}}updateEnding2(t,e,n,s,r){const a=this.elapsed;let o;if(a>=.3&&!this.stageFlags.has("throw")&&(this.stageFlags.add("throw"),o="열쇠 1을 씽크대에 던지자 형진할매가 소리를 듣고 달려온다!"),e.position.set(-11.8,Ve+1.55,-2.1),e.lookAt(-14.7,Ve+1,-3.35),a<1.4){const l=Math.min(1,a/1.4),h=-9.5+l*(-14.15- -9.5),c=-3.4+l*(-3.2- -3.4);s.update(t,{x:h,y:Ve,z:c},Math.atan2(-15.3-h,-3.2-c),"CHASE",3.2)}else if(a<3.4){this.stageFlags.has("smash1")||(this.stageFlags.add("smash1"),r.playSinkSmash(),o="형진할매가 씽크대를 마구 부수기 시작했다!"),a>=2.05&&!this.stageFlags.has("smash2")&&(this.stageFlags.add("smash2"),r.playSinkSmash()),a>=2.75&&!this.stageFlags.has("smash3")&&(this.stageFlags.add("smash3"),r.playSinkSmash());const l=Math.sin(a*36)*.05;n.kitchenSinkGroup.position.set(-15.3+l,Ve-.06,-3.2),n.kitchenSinkGroup.rotation.z=-.14+Math.sin(a*28)*.06,s.update(t,{x:-14.15,y:Ve,z:-3.2},-Math.PI/2,"CHASE",4.2)}else this.stageFlags.has("hurt")||(this.stageFlags.add("hurt"),r.playGrannyHurt(),o="으악!! 씽크대에 손을 크게 다친 형진할매가 쓰러졌다!"),n.kitchenSinkGroup.position.set(-15.3,Ve-.09,-3.2),n.kitchenSinkGroup.rotation.z=-.18,s.update(t,{x:-13.6,y:Ve,z:-3.2},-Math.PI/2,"STUNNED",0);return a>=5.3?(this.active=null,{finished:"ENDING_2"}):{finished:null,toast:o}}}const e0=5,is=5,n0=45;class nl{day=1;hp=is;heldItem=null;dresserOpened=!1;prisonBridgeLocked=!1;vaseBroken=!1;teddyPushed=!1;lockboxKey1=!1;lockboxKey2=!1;carKeySpawned=!1;carKeyInserted=!1;waterLoaded=!1;tvActive=!1;tvCooldownSec=0;electricBlanketTimerSec=0;lastDeathReason="";tickTimers(t){let e=!1;return this.electricBlanketTimerSec>0&&(this.electricBlanketTimerSec=Math.max(0,this.electricBlanketTimerSec-t),this.electricBlanketTimerSec===0&&(e=!0)),this.tvCooldownSec>0&&(this.tvCooldownSec=Math.max(0,this.tvCooldownSec-t)),e}isGrannyRoomHeated(){return this.electricBlanketTimerSec>0}applyDamage(t){return this.hp=Math.max(0,this.hp-t),{died:this.hp<=0}}dropHeldItem(t,e){if(!this.heldItem)return{droppedItem:null};const n=this.heldItem,s=e.find(r=>r.id===n);return s&&(s.x=t.x,s.y=t.y+.14,s.z=t.z,s.pickedUp=!1,s.visible=!0),this.heldItem=null,{droppedItem:n}}pickupItem(t,e,n){const s=n.find(a=>a.id===t);if(!s||!s.visible||s.pickedUp)return{picked:!1,swappedFrom:null};let r=null;return this.heldItem&&this.heldItem!==t&&(r=this.dropHeldItem(e,n).droppedItem),s.pickedUp=!0,s.visible=!1,this.heldItem=t,{picked:!0,swappedFrom:r}}setElectricBlanketTemp(t){return t===69?(this.electricBlanketTimerSec=n0,"ACTIVATED"):t>69?"OVERHEAT":"TOO_COOL"}tryInsertLockboxKey(t){return this.carKeySpawned?{status:"ALREADY_DONE"}:this.heldItem==="key1"&&!this.lockboxKey1?(this.lockboxKey1=!0,this.heldItem=null,this.lockboxKey2?(this.spawnCarKey(t),{status:"UNLOCKED_CAR_KEY",insertedKey:"key1"}):{status:"INSERTED_ONE",insertedKey:"key1"}):this.heldItem==="key2"&&!this.lockboxKey2?(this.lockboxKey2=!0,this.heldItem=null,this.lockboxKey1?(this.spawnCarKey(t),{status:"UNLOCKED_CAR_KEY",insertedKey:"key2"}):{status:"INSERTED_ONE",insertedKey:"key2"}):{status:"WRONG_ITEM"}}spawnCarKey(t){this.carKeySpawned=!0;const e=t.find(n=>n.id==="car_key");e&&(e.visible=!0,e.pickedUp=!1)}advanceDayOrGameOver(t,e,n){return this.lastDeathReason=t,this.dropHeldItem(e,n),this.tvActive=!1,this.day>=e0?"GAME_OVER":(this.day+=1,this.hp=is,"NEXT_DAY")}getHeldItemLabel(){return this.heldItem?rn[this.heldItem]:null}}class i0{renderer;scene;camera;flashlight;flashTarget;nearLight;sound=new bm;world;builtScene;player;state;granny=new Fm;grannyVisual;needleProjectile;knifeGauntlet;teacherPark;cutscene=new t0;hud;thermostat;input;phase="TITLE";activeTarget=null;rafId=0;lastTime=0;elapsed=0;renderAccumulator=0;isSoftwareRenderer=!1;dayIntroTimer=null;lastSafePos={...Qi};customJumpscareAudioUrl;customTeacherAudioUrl;customEnding1AudioUrl;customEnding2AudioUrl;ending1ImageSrc="";ending2ImageSrc="";madeLoudNoiseInStorage=!1;bambooShakeTimer=0;deathSeq=null;dresserTargetZ=0;teddyTargetX=-2;constructor(){this.world=$o(),this.state=new nl,this.player=new Xm(Qi),this.scene=new nh,this.scene.background=new Ht(591879),this.scene.fog=new Ba(591879,.058);const t=window.innerWidth,e=window.innerHeight;this.camera=new Ue(this.computeVerticalFov(t,e),t/e,.08,55),this.camera.rotation.order="YXZ",this.flashlight=new ph(16770236,4.6,22,Math.PI/3.1,.65,1.15),this.flashTarget=new _e,this.flashTarget.position.set(0,0,-4),this.camera.add(this.flashlight),this.camera.add(this.flashTarget),this.flashlight.target=this.flashTarget,this.nearLight=new qe(14732200,.85,6.5,1.5),this.camera.add(this.nearLight),this.scene.add(this.camera),this.builtScene=el(this.scene,this.world.doors,this.world.items),this.grannyVisual=new Om(this.scene),this.grannyVisual.root.visible=!1,this.needleProjectile=new zm(this.scene),this.knifeGauntlet=new Bm(this.scene),this.knifeGauntlet.setVisible(!1),this.teacherPark=new Ym(this.scene),this.teacherPark.setVisible(!1),this.hud=new Zm({onStartGame:()=>this.startNewRun(),onRestartGame:()=>this.startNewRun(),onInteractClick:()=>this.handleInteract(),onSprintToggleClick:()=>{this.sound.unlock(),this.sound.playUiTap(),this.input.toggleSprintMode()},onTrapClick:()=>this.handlePlaceTrap(),onDropClick:()=>this.handleDropItem(),onUseItemClick:()=>this.handleUseNeedle(),onMenuOpen:()=>{this.sound.unlock(),this.sound.playUiTap(),this.input.setEnabled(!1)},onDialogClose:()=>{this.sound.playUiTap(),(this.phase==="PLAYING"||this.phase==="HIDING")&&this.input.setEnabled(!0)}}),this.thermostat=new Km(n=>this.applyElectricBlanketTemp(n),()=>{this.phase==="PLAYING"&&this.input.setEnabled(!0)}),this.input=new $m(this.hud.joystickZone,this.hud.joystickKnob,this.hud.canvasHost,{onLookDelta:(n,s)=>this.player.applyLookDelta(n,s),onInteract:()=>this.handleInteract(),onTrap:()=>this.handlePlaceTrap(),onDrop:()=>this.handleDropItem(),onUseItem:()=>this.handleUseNeedle(),onUserGesture:()=>this.sound.unlock()}),this.renderer=new em({antialias:!0,powerPreference:"high-performance"}),this.isSoftwareRenderer=this.detectSoftwareWebGL(),this.renderer.setPixelRatio(this.isSoftwareRenderer?.65:Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(t,e),this.renderer.toneMapping=sl,this.renderer.toneMappingExposure=1.28,this.hud.canvasHost.appendChild(this.renderer.domElement),window.addEventListener("resize",()=>this.handleResize()),window.addEventListener("orientationchange",()=>{window.setTimeout(()=>this.handleResize(),120)}),this.hud.dayCurtain.addEventListener("pointerdown",()=>{this.phase==="DAY_INTRO"&&this.finishDayIntro()}),this.syncCameraToPlayer(),this.initCustomMedia(),this.hud.showTitle(),this.lastTime=performance.now(),this.loop(this.lastTime)}detectSoftwareWebGL(){try{const t=this.renderer.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");if(e){const n=String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)??"");return/SwiftShader|llvmpipe|Software/i.test(n)}}catch{}return!1}async initCustomMedia(){this.hud.setJumpscareImageSrc(vm()),this.ending1ImageSrc=Mm(),this.ending2ImageSrc=Tm();const t=await Fl(),e=t.images.tv_static_photo;if(e){const o=new Image;o.crossOrigin="anonymous",o.onload=()=>this.builtScene.tvStatic.setStaticPhoto(o),o.src=Sn(e)}const n=t.images.granny_jumpscare??t.images.granny_face;n&&this.hud.setJumpscareImageSrc(Sn(n));const s=t.images.granny_ending1??t.images.granny_face;s&&(this.ending1ImageSrc=Sn(s));const r=t.images.granny_ending2??t.images.granny_face;r&&(this.ending2ImageSrc=Sn(r));const a=t.audio.granny_jumpscare;a&&(this.customJumpscareAudioUrl=Sn(a)),t.audio.teacher_wake&&(this.customTeacherAudioUrl=Sn(t.audio.teacher_wake)),t.audio.ending_1&&(this.customEnding1AudioUrl=Sn(t.audio.ending_1)),t.audio.ending_2&&(this.customEnding2AudioUrl=Sn(t.audio.ending_2))}computeVerticalFov(t,e){const n=Math.max(.35,t/Math.max(1,e));if(n>=1)return 68;const s=62*Math.PI/180,r=2*Math.atan(Math.tan(s/2)/n);return Math.max(68,Math.min(94,r*180/Math.PI))}handleResize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.camera.fov=this.computeVerticalFov(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.isSoftwareRenderer?.65:Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(t,e)}startNewRun(){this.sound.unlock(),this.sound.playUiTap(),this.builtScene.dispose(),this.world=$o(),this.state=new nl,this.builtScene=el(this.scene,this.world.doors,this.world.items),this.initCustomMedia(),this.cutscene.reset(),this.builtScene.setCutsceneFloorMode("NONE"),this.knifeGauntlet.reset(),this.teacherPark.reset(),this.madeLoudNoiseInStorage=!1,this.bambooShakeTimer=0,this.camera.rotation.z=0,this.dresserTargetZ=0,this.teddyTargetX=-2,this.deathSeq=null,this.needleProjectile.clear(),this.player.trapsRemaining=ns,this.player.placedTraps=[],this.lastSafePos={...Qi},this.beginDayIntro("2층 낡은 방에서 눈을 떴다. 문 밖에는 형진할매가 기다린다.")}beginDayIntro(t){this.phase="DAY_INTRO",this.input.setEnabled(!1),this.input.setTouchSprintMode(!1),this.sound.setTvStaticVolume(!1),this.builtScene.tvStatic.setActive(!1),this.needleProjectile.clear(),this.hud.showJumpscare(!1),this.cutscene.reset(),this.builtScene.setCutsceneFloorMode("NONE"),this.knifeGauntlet.reset(),this.teacherPark.reset(),this.madeLoudNoiseInStorage=!1,this.bambooShakeTimer=0,this.camera.rotation.z=0,this.granny.resetForNewDay(!0),this.grannyVisual.root.visible=!1,this.builtScene.kitchenSinkGroup.position.set(-15.3,Ve,-3.2),this.builtScene.kitchenSinkGroup.rotation.set(0,0,0),this.builtScene.carGroup.position.set(-2.6,Te,-4.2),this.builtScene.garageShutter.position.y=Te+1.45,this.builtScene.emptyRoomLight.intensity=0,this.builtScene.emptyBulbMat.color.setHex(2236445),this.builtScene.spiderRig.position.set(2.5,3.25,5.2);const e=this.world.interactables.find(s=>s.id==="interact_empty_switch");e&&(e.active=!0),this.builtScene.bathWater.visible=!1,this.builtScene.bathWater.position.y=Ze+.14,this.builtScene.prisonPlanks.rotation.set(0,0,0),this.builtScene.prisonPlanks.position.y=Ze-.04;const n=this.builtScene.doorVisuals.get("start_room_door");if(n){n.def.isOpen=!1,n.targetAngle=0,n.currentAngle=0,n.pivot.rotation.y=0;const s=this.world.walls.find(a=>a.id===n.def.wallId);s&&(s.solid=!0);const r=this.world.interactables.find(a=>a.doorId==="start_room_door");r&&(r.label=`${n.def.label} 열기`)}this.player.hp=this.state.hp,this.player.stamina=100,this.player.exhausted=!1,this.player.hasExitedStartRoom=!1,this.player.resetPosition(Qi),this.lastSafePos={...Qi},this.syncCameraToPlayer(),this.hud.showDayIntro(this.state.day,t),this.dayIntroTimer!==null&&window.clearTimeout(this.dayIntroTimer),this.dayIntroTimer=window.setTimeout(()=>{this.finishDayIntro()},1800)}finishDayIntro(){this.phase==="DAY_INTRO"&&(this.dayIntroTimer!==null&&(window.clearTimeout(this.dayIntroTimer),this.dayIntroTimer=null),this.phase="PLAYING",this.hud.hideDayIntro(),this.input.setEnabled(!0),this.syncWorldItemsVisuals(),this.hud.showToast(this.state.day===1?"2층 방에서 깨어났다. 문을 열면 형진할매가 쫓아오기 시작한다.":`DAY ${this.state.day} 시작. 이전에 열어둔 장치들은 그대로 유지됩니다.`,4e3))}syncWorldItemsVisuals(){for(const t of this.world.items){const e=this.builtScene.itemMeshes.get(t.id);e&&(e.position.set(t.x,t.y,t.z),e.visible=t.visible&&!t.pickedUp);const n=this.world.interactables.find(s=>s.id===`pickup_${t.id}`);n&&(n.worldPos={x:t.x,y:t.y,z:t.z},n.active=t.visible&&!t.pickedUp)}}getSafeDropPosition(){const t=-Math.sin(this.player.yaw),e=-Math.cos(this.player.yaw),n=this.player.pos.x+t*.55,s=this.player.pos.z+e*.55,r=wa(n,s,.24,this.player.pos.y,this.world.walls);return{x:r.x,y:this.player.pos.y,z:r.z}}getNavOptions(){return{blockGrannyBedroom:this.state.isGrannyRoomHeated(),allowPrisonBridge:this.state.prisonBridgeLocked}}handleDropItem(){if(this.phase!=="PLAYING"||this.hud.isModalOpen())return;this.sound.unlock();const t=this.getSafeDropPosition(),e=this.state.dropHeldItem(t,this.world.items);e.droppedItem&&(this.sound.playItemDrop(),this.granny.hearNoise(t,16,this.getNavOptions()),this.teacherPark.isPlayerInsideStorage(t)&&(this.madeLoudNoiseInStorage=!0),this.syncWorldItemsVisuals(),this.hud.showToast(`${rn[e.droppedItem]}을(를) 바닥에 떨어뜨렸다! (큰 소음 발생)`,2500))}handleUseNeedle(){if(this.phase!=="PLAYING"||this.hud.isModalOpen()||this.state.heldItem!=="needle"||this.needleProjectile.isActive())return;this.sound.unlock(),this.sound.playNeedleShoot(),this.teacherPark.isPlayerInsideStorage(this.player.pos)&&(this.madeLoudNoiseInStorage=!0),this.state.heldItem=null;const t=new O(0,0,-1).applyQuaternion(this.camera.quaternion);this.needleProjectile.fire({x:this.camera.position.x,y:this.camera.position.y-.06,z:this.camera.position.z},{x:t.x,y:t.y,z:t.z})}handlePlaceTrap(){if(this.phase!=="PLAYING"||this.hud.isModalOpen())return;this.sound.unlock();const t=this.player.placeTrap(this.world.walls);if(!t){this.hud.showToast("더 이상 남은 덫이 없습니다.",2200);return}const e=Jm(this.builtScene.textures);e.position.set(t.x,t.y,t.z),this.builtScene.trapsGroup.add(e),this.sound.playTrapPlace(),this.hud.showToast(`바닥에 덫을 설치했습니다. (남은 덫 ${this.player.trapsRemaining}/${ns})`,2600)}applyElectricBlanketTemp(t){const e=this.state.setElectricBlanketTemp(t);this.sound.playThermostatConfirm(e==="ACTIVATED"),e==="ACTIVATED"?this.hud.showToast("전기장판을 69°C로 맞췄다! 45초간 할머니가 침실에 들어오지 못한다.",4e3):e==="OVERHEAT"?this.hud.showToast(`${t}°C는 너무 높아 전원이 차단됐다! 정확히 69°C에 맞춰야 한다.`,3500):this.hud.showToast(`${t}°C는 아직 미지근하다. 정확히 69°C에 맞춰야 한다.`,3200)}beginDeathSequence(t,e,n){this.phase==="DYING"||this.phase==="GAME_OVER"||(this.phase="DYING",this.input.setEnabled(!1),this.deathSeq={kind:t,elapsed:0,duration:e,cause:n})}completeDeathSequence(t){this.deathSeq=null,this.hud.showJumpscare(!1);const e=this.state.advanceDayOrGameOver(t,this.lastSafePos,this.world.items);if(this.syncWorldItemsVisuals(),e==="GAME_OVER"){this.phase="GAME_OVER",this.hud.showGameOver(t);return}this.beginDayIntro(`${t} (다음 날로 넘어갑니다...)`)}openDoorById(t,e=!1){const n=this.builtScene.doorVisuals.get(t);if(!n||n.def.isOpen)return;n.def.isOpen=!0,n.targetAngle=n.def.openDir*(Math.PI*.48);const s=this.world.walls.find(a=>a.id===n.def.wallId);s&&(s.solid=!1);const r=this.world.interactables.find(a=>a.doorId===t);r&&(r.label=`${n.def.label} 닫기`),e||this.sound.playDoorCreak(!0)}handleInteract(){if(this.hud.isModalOpen())return;if(this.sound.unlock(),this.phase==="HIDING"){this.player.exitHiding(),this.granny.notifyPlayerExitedHide(),this.phase="PLAYING",this.sound.playHide(!1),this.hud.showToast("은신처에서 조용히 나왔습니다.",1800);return}if(this.phase!=="PLAYING"||!this.activeTarget)return;const t=this.activeTarget;if(t.kind==="door"&&t.doorId){const e=this.builtScene.doorVisuals.get(t.doorId);if(!e)return;e.def.isOpen=!e.def.isOpen,e.targetAngle=e.def.isOpen?e.def.openDir*(Math.PI*.48):0;const n=this.world.walls.find(r=>r.id===e.def.wallId);n&&(n.solid=!e.def.isOpen);const s=e.def.label;t.label=e.def.isOpen?`${s} 닫기`:`${s} 열기`,this.sound.playDoorCreak(e.def.isOpen);return}if(t.kind==="hide"&&t.hidingSpotId){const e=this.world.hidingSpots.find(s=>s.id===t.hidingSpotId);if(!e)return;const n=this.granny.notifyPlayerEnteredHide(e.id,this.player.pos,this.world.walls);this.player.enterHiding(e),this.input.setTouchSprintMode(!1),this.phase="HIDING",this.sound.playHide(!0),this.hud.showToast(n?"들킨 채로 숨었다...! 형진할매가 이쪽으로 다가온다!":e.type==="bed"?"침대 아래에 숨었습니다. 들키지 않았다면 지나칠 겁니다.":"사물함 안에 숨었습니다. 숨을 죽이세요.",3e3);return}if(t.kind==="note"){this.sound.playUiTap(),this.input.setEnabled(!1),this.hud.openDeskNote();return}if(t.kind==="dresser"){if(this.state.dresserOpened){this.hud.showToast("서랍은 이미 열려 있습니다.",2e3);return}this.state.dresserOpened=!0,this.dresserTargetZ=.34,t.active=!1;const e=this.world.items.find(n=>n.id==="key1");e&&(e.visible=!0,this.syncWorldItemsVisuals()),this.sound.playDoorCreak(!0),this.hud.showToast("안방 화장대 서랍에서 [열쇠 1]을 발견했다!",3200);return}if(t.kind==="prison_button"){if(this.state.prisonBridgeLocked){this.hud.showToast("감옥 바닥 지지대가 이미 고정되어 있습니다.",2200);return}this.state.prisonBridgeLocked=!0,t.active=!1,this.builtScene.prisonButtonLedMat.color.setHex(3855454),this.builtScene.prisonSupportBeams.visible=!0,this.sound.playButtonClick(),this.hud.showToast("감옥 앞 안전 버튼 작동! 바닥 나무판자가 튼튼하게 고정되었다.",3600);return}if(t.kind==="vase"){if(this.state.vaseBroken)return;this.state.vaseBroken=!0,t.active=!1,this.builtScene.vaseIntact.visible=!1,this.builtScene.vaseShards.visible=!0;const e=this.world.items.find(n=>n.id==="needle");e&&(e.visible=!0,this.syncWorldItemsVisuals()),this.sound.playVaseShatter(),this.granny.hearNoise(t.worldPos,20,this.getNavOptions()),this.hud.showToast("꽃병이 깨지며 [바늘]이 나왔다! (1회용, 할머니 명중 시 30초 기절)",3800);return}if(t.kind==="bathtub"){this.sound.playWaterFill(),this.builtScene.bathWater.visible=!0,this.builtScene.bathWater.position.y=Ze+.14,this.hud.showToast("욕조에 숨자 검은 핏물이 무섭게 차오른다...!",2100),this.beginDeathSequence("drown",2.1,"2층 화장실 욕조에 물이 차올라 빠져나오지 못했다.");return}if(t.kind==="kitchen_knife"){this.sound.playKnifeCut(),this.hud.flashDamage();const{died:e}=this.state.applyDamage(1);this.player.hp=this.state.hp,e?this.beginDeathSequence("hp",1.1,"주방 칼에 손을 베여 체력을 모두 잃었다."):this.hud.showToast(`주방 칼날에 손을 베였다! (체력 -1, 남은 체력 ${this.state.hp}/${is})`,3e3);return}if(t.kind==="kitchen_sink"){this.state.heldItem==="key1"?(this.state.heldItem=null,this.startEnding2()):(this.sound.playUiTap(),this.hud.showToast("낡은 주방 씽크대다. [열쇠 1]을 들고 와서 던져넣을 수 있을 것 같다.",3200));return}if(t.kind==="electric_blanket"){this.sound.playUiTap(),this.input.setEnabled(!1),this.thermostat.open();return}if(t.kind==="light_switch"){t.active=!1,this.builtScene.emptyBulbMat.color.setHex(16774354),this.builtScene.emptyRoomLight.intensity=2.4,this.sound.playButtonClick(),this.sound.playSpiderScreech(),this.hud.showToast("불을 켜자 천장에서 거대한 거미가 떨어진다!!",1600),this.beginDeathSequence("spider",1.45,"1층 공실 불을 켰다가 천장에서 떨어진 거미의 충격으로 쓰러졌다.");return}if(t.kind==="crt_tv"){this.state.tvActive=!this.state.tvActive,this.state.tvActive?this.granny.hearNoise({x:-1.5,y:0,z:-7.5},24,this.getNavOptions()):this.state.tvCooldownSec=6,this.builtScene.tvStatic.setActive(this.state.tvActive),this.sound.setTvStaticVolume(this.state.tvActive,1),this.hud.showToast(this.state.tvActive?"오래된 TV 노이즈 소리에 형진할매가 거실로 오기 시작했다!":"TV 전원을 껐습니다.",2600);return}if(t.kind==="teddy_bear"){if(this.state.teddyPushed){this.hud.showToast("곰인형 뒤에서 열쇠 2를 이미 찾았습니다.",2200);return}this.state.teddyPushed=!0,t.active=!1,this.teddyTargetX=-1.05;const e=this.world.items.find(n=>n.id==="key2");e&&(e.visible=!0,this.syncWorldItemsVisuals()),this.sound.playTeddySlide(),this.hud.showToast("곰인형을 밀어내자 뒤에서 [열쇠 2]가 나왔다!",3200);return}if(t.kind==="lockbox"){const e=this.state.tryInsertLockboxKey(this.world.items);e.status==="INSERTED_ONE"?(this.sound.playLockboxUnlock(),this.state.lockboxKey1&&this.builtScene.lockboxLed1Mat.color.setHex(3855454),this.state.lockboxKey2&&this.builtScene.lockboxLed2Mat.color.setHex(3855454),this.hud.showToast(`${rn[e.insertedKey]}을(를) 꽂았습니다. 나머지 열쇠 하나가 더 필요합니다!`,3400)):e.status==="UNLOCKED_CAR_KEY"?(this.sound.playLockboxUnlock(),this.builtScene.lockboxLed1Mat.color.setHex(3855454),this.builtScene.lockboxLed2Mat.color.setHex(3855454),this.syncWorldItemsVisuals(),this.hud.showToast("열쇠 1·2를 모두 꽂아 [차키]가 나왔다! 주워서 지하실 차에 꽂으세요.",3800)):e.status==="ALREADY_DONE"?this.hud.showToast("열쇠 장치는 이미 열려 있습니다.",2e3):(this.sound.playUiTap(),this.hud.showToast("열쇠 1과 열쇠 2를 손에 들고 이 장치에 하나씩 꽂아야 합니다.",3200));return}if(t.kind==="car_ignition"){this.state.carKeyInserted?this.state.waterLoaded?this.startEnding1():(this.sound.playUiTap(),this.hud.showToast("차키는 꽂혀 있습니다. 차 뒤편 트렁크에 [물통]을 실어야 출발할 수 있습니다.",3400)):this.state.heldItem==="car_key"?(this.state.carKeyInserted=!0,this.state.heldItem=null,this.builtScene.carHeadlightMat.color.setHex(16773567),this.sound.playLockboxUnlock(),this.hud.showToast(this.state.waterLoaded?"차키를 꽂았다! 이제 다시 눌러 시동을 켜면 탈출입니다!":"차에 [차키]를 꽂았습니다! 이제 트렁크에 [물통]을 실어주세요.",3600)):(this.sound.playUiTap(),this.hud.showToast("시동을 걸려면 먼저 [차키]가 필요합니다.",2800));return}if(t.kind==="car_trunk"){if(this.state.waterLoaded){this.hud.showToast("트렁크에 물통이 이미 실려 있습니다.",2200);return}this.state.heldItem==="water_jug"?(this.state.waterLoaded=!0,this.state.heldItem=null,this.builtScene.carTrunkPivot.rotation.z=-.68,this.sound.playButtonClick(),this.hud.showToast(this.state.carKeyInserted?"트렁크에 [물통]을 실었다! 이제 운전석 시동을 켜면 탈출입니다!":"트렁크에 [물통]을 실었습니다! 이제 [차키]를 운전석에 꽂아주세요.",3600)):(this.sound.playUiTap(),this.hud.showToast("지하 창고에서 가져온 [물통]을 트렁크에 실어야 합니다.",3e3));return}if(t.kind==="pickup"&&t.itemId){const e=this.getSafeDropPosition(),n=this.state.pickupItem(t.itemId,e,this.world.items);if(!n.picked)return;n.swappedFrom?(this.sound.playItemDrop(),this.granny.hearNoise(e,16,this.getNavOptions()),this.teacherPark.isPlayerInsideStorage(e)&&(this.madeLoudNoiseInStorage=!0),this.hud.showToast(`${rn[n.swappedFrom]}을(를) 떨어뜨리고 [${rn[t.itemId]}]을(를) 들었다.`,2800)):(this.sound.playItemPickup(),this.hud.showToast(t.itemId==="needle"?"[바늘]을 들었다! 할머니를 향해 [바늘 쏘기]로 30초간 기절시킬 수 있다.":`[${rn[t.itemId]}]을(를) 손에 들었습니다.`,2800)),this.syncWorldItemsVisuals()}}findTargetedInteractable(){if(this.phase!=="PLAYING")return null;const t=this.camera.position,e=new O(0,0,-1).applyQuaternion(this.camera.quaternion),n=this.world.walls.filter(a=>!a.id?.startsWith("furniture_"));let s=null,r=-1/0;for(const a of this.world.interactables){if(a.active===!1)continue;const o=a.radius??2.6,l=a.worldPos.x-t.x,h=a.worldPos.y-t.y,c=a.worldPos.z-t.z,d=Math.hypot(l,h,c);if(d>o||d<.12)continue;const p=(l*e.x+h*e.y+c*e.z)/d,f=d<1.35?.52:.72;if(p<f)continue;const g=a.doorId?this.builtScene.doorVisuals.get(a.doorId)?.def.wallId:void 0,_=g?n.filter(b=>b.id!==g):n;if(!Ya({x:t.x,y:t.y,z:t.z},a.worldPos,_))continue;const u=p*2-d*.25;u>r&&(r=u,s=a)}return s&&(s.id==="interact_kitchen_sink"?s.label=this.state.heldItem==="key1"?"열쇠 1을 씽크대에 던지기":"주방 씽크대 확인":s.id==="interact_car_ignition"?s.label=this.state.carKeyInserted&&this.state.waterLoaded?"시동 켜기 (탈출!)":this.state.carKeyInserted?"시동 확인 (트렁크에 물통 필요)":this.state.heldItem==="car_key"?"자동차에 차키 꽂기":"자동차 운전석 확인":s.id==="interact_car_trunk"&&(s.label=this.state.waterLoaded?"트렁크 확인 (물통 적재됨)":this.state.heldItem==="water_jug"?"트렁크에 물통 싣기":"자동차 트렁크 열기")),s}syncCameraToPlayer(){const t=this.player.getCameraPose();this.camera.position.set(t.pos.x,t.pos.y,t.pos.z),this.camera.rotation.y=t.yaw,this.camera.rotation.x=t.pitch,this.camera.rotation.z=this.bambooShakeTimer>0?Math.sin(this.bambooShakeTimer*48)*.14*(this.bambooShakeTimer/.45):0,this.builtScene.updateVisibilityForPlayer(this.player.pos.x,this.player.pos.y,this.player.pos.z)}updateDoorsAndProps(t){for(const n of this.builtScene.doorVisuals.values()){const s=n.targetAngle-n.currentAngle;Math.abs(s)<.002?n.currentAngle=n.targetAngle:n.currentAngle+=s*Math.min(1,t*7.5),n.pivot.rotation.y=n.currentAngle}this.builtScene.dresserDrawer.position.z+=(this.dresserTargetZ-this.builtScene.dresserDrawer.position.z)*Math.min(1,t*7),this.builtScene.teddyGroup.position.x+=(this.teddyTargetX-this.builtScene.teddyGroup.position.x)*Math.min(1,t*6);for(const n of this.world.items){if(!n.visible||n.pickedUp)continue;const s=this.builtScene.itemMeshes.get(n.id);s&&(s.position.y=n.y+Math.sin(this.elapsed*2.8)*.04,s.rotation.y=this.elapsed*1.1)}this.state.isGrannyRoomHeated()?(this.builtScene.blanketHeatLight.intensity=1.8+Math.sin(this.elapsed*4)*.3,this.builtScene.blanketMat.emissive.setHex(9185288),this.builtScene.blanketMat.emissiveIntensity=.65):(this.builtScene.blanketHeatLight.intensity=.65,this.builtScene.blanketMat.emissive.setHex(0))}updateDeathSequence(t){if(!this.deathSeq)return;this.deathSeq.elapsed+=t;const e=Math.min(1,this.deathSeq.elapsed/this.deathSeq.duration);if(this.deathSeq.kind==="pit")this.builtScene.prisonPlanks.rotation.x=e*.85,this.builtScene.prisonPlanks.position.y=Ze-.04-e*2.6,this.camera.position.y=Ze+1.62-e*3.1,this.camera.rotation.x=-.35-e*.6;else if(this.deathSeq.kind==="drown")this.camera.position.set(8,Ze+.55-e*.25,5.5),this.camera.rotation.x=.28,this.builtScene.bathWater.position.y=Ze+.14+e*.52;else if(this.deathSeq.kind==="spider"){const n=this.camera.position.y-.1,s=3.25;this.builtScene.spiderRig.position.set(this.camera.position.x,s+(n-s)*Math.min(1,e*1.4),this.camera.position.z-.6),this.camera.rotation.x=.2+Math.sin(e*25)*.06}else this.deathSeq.kind!=="granny"&&(this.camera.rotation.x=-.45*e);this.deathSeq.elapsed>=this.deathSeq.duration&&this.completeDeathSequence(this.deathSeq.cause)}updateLivingRoomTv(t){if(this.builtScene.tvStatic.update(t),this.phase!=="PLAYING")return;const e=Math.hypot(this.player.pos.x- -1.5,this.player.pos.y-0,this.player.pos.z- -7.5);if(!this.state.tvActive&&this.state.tvCooldownSec<=0&&e<3.6)this.state.tvActive=!0,this.builtScene.tvStatic.setActive(!0),this.sound.setTvStaticVolume(!0,1),this.granny.hearNoise({x:-1.5,y:0,z:-7.5},24,this.getNavOptions()),this.hud.showToast("거실의 오래된 TV가 저절로 켜지며 지직거린다! 할머니가 소리를 듣고 온다!",3400);else if(this.state.tvActive){const n=Math.max(0,1-e/14);this.sound.setTvStaticVolume(!0,n)}}renderIfReady(t){if(!this.isSoftwareRenderer){this.renderer.render(this.scene,this.camera);return}this.renderAccumulator+=t,this.renderAccumulator>=.066&&(this.renderAccumulator=0,this.renderer.render(this.scene,this.camera))}loop=t=>{this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.1,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t,this.elapsed+=e;const n=Math.sin(this.elapsed*19)*Math.sin(this.elapsed*7.3)>.86?.45:1.6;this.builtScene.hallLampLight.intensity=n;const s=Math.sin(this.elapsed*23)>.82?.35:1.3;if(this.builtScene.bathLight.intensity=s,this.updateDoorsAndProps(e),this.updateLivingRoomTv(e),this.phase==="DYING"){this.updateDeathSequence(e),this.renderIfReady(e);return}if(this.phase==="ENDING_1"||this.phase==="ENDING_2"){const r=this.cutscene.update(e,this.camera,this.builtScene,this.grannyVisual,this.sound);r.toast&&this.hud.setCutsceneCaption(r.toast),r.finished==="ENDING_1"?(this.sound.playEndingStinger(1,this.customEnding1AudioUrl),this.hud.showEnding(1,"탈출 성공... 하지만 끝나지 않았다","지하실 차고 문을 뚫고 차를 몰아 달아났지만, 백미러 너머로 형진할매가 무서운 속도로 끝까지 쫓아오고 있다!",this.ending1ImageSrc)):r.finished==="ENDING_2"&&(this.sound.playEndingStinger(2,this.customEnding2AudioUrl),this.hud.showEnding(2,"씽크대 엔딩 — 자업자득","열쇠 1을 주방 씽크대에 던지자, 분노한 형진할매가 씽크대를 마구 부수다 손을 크게 다쳐 그대로 주저앉고 말았다!",this.ending2ImageSrc)),this.renderIfReady(e);return}if((this.phase==="PLAYING"||this.phase==="HIDING")&&!this.hud.isModalOpen()){this.state.tickTimers(e)&&this.hud.showToast("할머니 방 전기장판이 식어버렸다! 다시 69°C로 맞춰야 한다.",3400);const a=this.input.getKeyboardTurnInput();a!==0&&this.player.applyLookDelta(a*2.1*e,0);const o=this.input.getMovementInput(),l=this.player.update(e,o,this.world.walls,this.world.ramps);if(this.player.pos.y>=3.8&&!(this.player.pos.x>=10.4&&this.player.pos.x<=14&&Math.abs(this.player.pos.z)<3.2)?this.lastSafePos={...this.player.pos}:this.player.pos.y<3.5&&(this.lastSafePos={...this.player.pos}),this.phase==="PLAYING"&&!this.state.prisonBridgeLocked&&this.player.pos.y>3.5&&this.player.pos.x>10.75&&this.player.pos.x<13.7&&Math.abs(this.player.pos.z)<3){this.sound.playWoodSnap(),this.hud.showToast("바닥 나무가 부러지며 아래로 떨어진다!!",1400),this.beginDeathSequence("pit",1.35,"감옥 앞 안전 버튼을 누르지 않아 부서진 나무 바닥 아래로 떨어졌다."),this.renderIfReady(e);return}l.stepped&&(l.creakedStairs?(this.sound.playWoodCreak(),this.granny.hearNoise(this.player.pos,13.5,this.getNavOptions())):(this.sound.playFootstep(l.fastStep),l.fastStep&&this.granny.hearNoise(this.player.pos,9.5,this.getNavOptions()))),l.justExitedStartRoom&&(this.sound.playEerieCue(),this.granny.wakeUp({x:0,y:Ze,z:0},this.getNavOptions()),this.hud.showToast("방을 나섰다! 아래층에서 형진할매의 발소리가 울리기 시작했다!",4200)),this.bambooShakeTimer>0&&(this.bambooShakeTimer=Math.max(0,this.bambooShakeTimer-e));const h=this.player.pos.y<=.35;this.knifeGauntlet.setVisible(h),this.teacherPark.setVisible(h);const c=this.knifeGauntlet.update(e,this.player.pos,this.phase==="PLAYING");if(c.whooshed&&this.phase==="PLAYING"&&this.sound.playKnifeWhoosh(),c.hitPlayer&&this.phase==="PLAYING"){this.sound.playKnifeCut(),this.hud.flashDamage();const{died:b}=this.state.applyDamage(1);if(this.player.hp=this.state.hp,b){this.beginDeathSequence("hp",1.1,"지하 칼 방에서 날아오는 칼에 맞아 체력을 모두 잃었다."),this.renderIfReady(e);return}this.hud.showToast(`날아오는 칼에 스쳤다! (체력 -1, 남은 체력 ${this.state.hp}/${is})`,2800)}const d=this.teacherPark.update(e,{playerPos:this.player.pos,playerSprinting:this.player.sprinting,madeLoudNoiseInStorage:this.madeLoudNoiseInStorage});if(this.madeLoudNoiseInStorage=!1,d.snored&&h){const b=Math.hypot(this.player.pos.x-7.4,this.player.pos.z-8.9);this.sound.playSnore(Math.max(0,1-b/12))}if(d.justWoke){this.sound.playBambooSlap(this.customTeacherAudioUrl),this.bambooShakeTimer=.45,this.openDoorById("storage_door",!0);let b=!1;if(this.state.heldItem==="water_jug"){const w=this.world.items.find(S=>S.id==="water_jug");w&&(w.x=13.2,w.y=Te+.95,w.z=11.35,w.visible=!0,w.pickedUp=!1),this.state.heldItem=null,this.syncWorldItemsVisuals(),b=!0}d.ejectPlayer&&(this.player.pos={...Qo},this.player.yaw=Math.PI,this.player.pitch=0,this.input.setTouchSprintMode(!1),this.lastSafePos={...Qo}),this.granny.state==="DORMANT"?this.granny.wakeUp({x:10,y:Te,z:3.5},this.getNavOptions()):this.granny.hearNoise({x:10,y:Te,z:3.5},40,this.getNavOptions()),this.hud.showToast(b?"박연구 선생님이 깨어났다! 물통을 빼앗기고 대나무 막대기에 맞아 쫓겨났다! (할머니 경보)":"박연구 선생님이 깨어났다! 대나무 막대기에 맞아 쫓겨나고 할머니에게 들켰다!",4200)}const p=this.needleProjectile.update(e,this.world.walls,this.granny.pos,this.granny.state!=="DORMANT"&&this.granny.state!=="STUNNED");p==="HIT_GRANNY"?(this.granny.applyNeedleHit(),this.sound.playNeedleHit(),this.hud.showToast("바늘이 명중했다! 형진할매가 30초 동안 기절했다!",4e3)):p==="MISSED"&&(this.sound.playNeedleMiss(),this.hud.showToast("바늘이 빗나갔다... (1회용이라 다시 쓸 수 없다)",3200));const f=this.granny.update(e,{playerPos:this.player.pos,playerHidingSpotId:this.player.hidingSpot?.id??null,playerHidingPos:this.player.hidingSpot?.interactPos??null,walls:this.world.walls,ramps:this.world.ramps,doors:this.world.doors,traps:this.player.placedTraps,grannyRoomHeated:this.state.isGrannyRoomHeated(),prisonBridgeLocked:this.state.prisonBridgeLocked});f.nearDoorId&&this.openDoorById(f.nearDoorId),f.steppedTrapId&&(this.sound.playTrapSnap(),this.hud.showToast("형진할매가 덫을 밟았다! 10초 동안 발이 묶였다!",3800)),f.blockedByHeat&&(this.sound.playGrannyHeatRecoil(),this.hud.showToast("전기장판의 뜨거운 열기 때문에 할머니가 문 앞에서 뒷걸음질쳤다!",3400));const g=Math.hypot(this.granny.pos.x-this.player.pos.x,(this.granny.pos.y-this.player.pos.y)*1.4,this.granny.pos.z-this.player.pos.z);if(f.stepped){const b=Math.max(0,1-g/16);this.sound.playGrannyFootstep(b)}if(this.grannyVisual.root.visible=this.granny.state!=="DORMANT"&&Math.abs(this.granny.pos.y-this.player.pos.y)<4.5,this.grannyVisual.update(e,this.granny.pos,this.granny.yaw,this.granny.state,f.currentSpeed),f.caughtPlayer){this.hud.showJumpscare(!0),this.sound.playGrannyJumpscare(this.customJumpscareAudioUrl),this.beginDeathSequence("granny",1.35,"형진할매에게 붙잡혔다."),this.renderIfReady(e);return}this.player.exhausted&&this.input.isTouchSprintToggled()&&this.input.setTouchSprintMode(!1),this.sound.updateHidingHeartbeat(e,this.phase==="HIDING"),this.syncCameraToPlayer(),this.activeTarget=this.findTargetedInteractable();const _=Pm(this.player.pos),m=Cm(this.player.pos.y),u=this.granny.state==="CHASE"||this.granny.state!=="DORMANT"&&this.granny.state!=="STUNNED"&&this.granny.state!=="TRAPPED"&&g<9.5?Math.max(.18,Math.min(.85,(10-g)/8.5)):0;this.hud.update({day:this.state.day,floorLabel:m.label,hp:this.state.hp,maxHp:is,stamina:this.player.stamina,sprinting:this.player.sprinting,sprintSelected:this.input.isFastWalkWanted(),exhausted:this.player.exhausted,noiseLevel:l.creakedStairs||this.state.tvActive?"loud":this.player.noiseLevel,heldItem:this.state.heldItem,heldItemLabel:this.state.getHeldItemLabel(),trapsRemaining:this.player.trapsRemaining,maxTraps:ns,heatTimerSec:this.state.electricBlanketTimerSec,grannyTrapSec:this.granny.trapTimer,grannyStunSec:this.granny.stunTimer,grannyDanger:u,canFireNeedle:this.phase==="PLAYING"&&this.state.heldItem==="needle",inBloodyBathroom:_==="bathroom_2f",hidingMode:this.player.hidingSpot?.type??"none",interactLabel:this.activeTarget?.label??null})}else this.phase==="TITLE"&&(this.camera.rotation.y=Math.sin(this.elapsed*.25)*.22,this.camera.rotation.x=-.05+Math.sin(this.elapsed*.18)*.03);this.renderIfReady(e)};startEnding1(){this.phase==="ENDING_1"||this.phase==="ENDING_2"||(this.phase="ENDING_1",this.input.setEnabled(!1),this.input.setTouchSprintMode(!1),this.sound.setTvStaticVolume(!1),this.sound.updateHidingHeartbeat(0,!1),this.needleProjectile.clear(),this.hud.showJumpscare(!1),this.knifeGauntlet.setVisible(!1),this.teacherPark.setVisible(!1),this.granny.resetForNewDay(!0),this.cutscene.startEnding1(this.builtScene,this.grannyVisual,this.sound),this.hud.startCutsceneUi("시동을 켰다! 지하실 차고 문이 열리기 시작한다!"))}startEnding2(){this.phase==="ENDING_1"||this.phase==="ENDING_2"||(this.phase="ENDING_2",this.input.setEnabled(!1),this.input.setTouchSprintMode(!1),this.sound.setTvStaticVolume(!1),this.sound.updateHidingHeartbeat(0,!1),this.needleProjectile.clear(),this.hud.showJumpscare(!1),this.knifeGauntlet.setVisible(!1),this.teacherPark.setVisible(!1),this.granny.resetForNewDay(!0),this.cutscene.startEnding2(this.builtScene,this.grannyVisual,this.sound),this.hud.startCutsceneUi("열쇠 1을 주방 씽크대에 깊숙이 던져넣었다..."))}applyDevSceneFromUrl(){}destroy(){cancelAnimationFrame(this.rafId),this.needleProjectile.clear(),this.knifeGauntlet.dispose(),this.teacherPark.dispose(),this.grannyVisual.dispose(),this.builtScene.dispose(),this.renderer.dispose()}}window.addEventListener("DOMContentLoaded",()=>{window.__HJ_GAME__=new i0});
